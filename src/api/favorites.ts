import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

router.get('/', auth, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('users').doc(req.user.id).collection('favorites').get();
    const favorites = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ favorites });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/:courtId', auth, async (req: AuthRequest, res) => {
  try {
    const { courtId } = req.params;
    await db.collection('users').doc(req.user.id).collection('favorites').doc(courtId).set({
      courtId,
      createdAt: FieldValue.serverTimestamp()
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

router.delete('/:courtId', auth, async (req: AuthRequest, res) => {
  try {
    const { courtId } = req.params;
    await db.collection('users').doc(req.user.id).collection('favorites').doc(courtId).delete();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

export default router;
