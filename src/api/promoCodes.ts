import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, adminOnly, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const promoSchema = z.object({
  code: z.string().min(3),
  discountType: z.enum(['percentage', 'fixed']),
  value: z.number().min(0),
  expiryDate: z.string(),
  usageLimit: z.number().int().min(1)
});

router.get('/', auth, async (req, res) => {
  try {
    const snap = await db.collection('promoCodes').get();
    const codes = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ codes });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, adminOnly, async (req: AuthRequest, res) => {
  try {
    const data = promoSchema.parse(req.body);
    const docRef = await db.collection('promoCodes').add({
      ...data,
      currentUsage: 0,
      createdAt: FieldValue.serverTimestamp()
    });
    res.status(201).json({ id: docRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

router.post('/validate', auth, async (req, res) => {
  const { code } = req.body;
  try {
    const snap = await db.collection('promoCodes').where('code', '==', code).get();
    if (snap.empty) return res.status(404).json({ error: 'Invalid code' });
    
    const data = snap.docs[0].data();
    const now = new Date();
    if (new Date(data.expiryDate) < now) return res.status(400).json({ error: 'Code expired' });
    if (data.currentUsage >= data.usageLimit) return res.status(400).json({ error: 'Usage limit reached' });
    
    res.json({ id: snap.docs[0].id, ...data });
  } catch (error) {
    res.status(500).json({ error: 'Validation failed' });
  }
});

export default router;
