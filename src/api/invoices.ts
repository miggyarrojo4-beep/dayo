import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { auth, adminOnly, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

router.get('/', auth, async (req: AuthRequest, res) => {
  try {
    let query = db.collection('invoices');
    if (req.user.role !== 'admin' && req.user.role !== 'staff') {
      query = query.where('userId', '==', req.user.id) as any;
    }
    const snap = await query.get();
    const invoices = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ invoices });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const docRef = await db.collection('invoices').add({
      ...req.body,
      status: 'unpaid',
      issuedAt: FieldValue.serverTimestamp()
    });
    res.status(201).json({ id: docRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;
