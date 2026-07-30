import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { auth, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

router.get('/', auth, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('users').doc(req.user.id).collection('notifications')
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();
    const notifications = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.put('/:id/read', auth, async (req: AuthRequest, res) => {
  try {
    await db.collection('users').doc(req.user.id).collection('notifications').doc(req.params.id).update({
      isRead: true
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Update failed' });
  }
});

export default router;
