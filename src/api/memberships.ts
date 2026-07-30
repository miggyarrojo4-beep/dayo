import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, adminOnly, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const membershipSchema = z.object({
  name: z.string().min(2),
  price: z.number().min(0),
  benefits: z.array(z.string()),
  durationMonths: z.number().int().min(1)
});

router.get('/', async (req, res) => {
  try {
    const snap = await db.collection('memberships').get();
    const memberships = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ memberships });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const data = membershipSchema.parse(req.body);
    const docRef = await db.collection('memberships').add({
      ...data,
      createdAt: FieldValue.serverTimestamp()
    });
    res.status(201).json({ id: docRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;
