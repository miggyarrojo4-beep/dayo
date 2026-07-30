import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, adminOnly } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const maintenanceSchema = z.object({
  courtId: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  reason: z.string()
});

router.get('/:courtId', async (req, res) => {
  try {
    const snap = await db.collection('courts').doc(req.params.courtId).collection('maintenance').get();
    const maintenance = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ maintenance });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const data = maintenanceSchema.parse(req.body);
    const docRef = await db.collection('courts').doc(data.courtId).collection('maintenance').add({
      ...data,
      createdAt: FieldValue.serverTimestamp()
    });
    res.status(201).json({ id: docRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;
