import { Router } from 'express';
import { z } from 'zod';
import { auth, adminOnly } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const hoursSchema = z.object({
  dayOfWeek: z.number().min(0).max(6),
  openTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/),
  closeTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/),
  isClosed: z.boolean()
});

router.get('/:courtId', async (req, res) => {
  try {
    const snap = await db.collection('courts').doc(req.params.courtId).collection('operatingHours').get();
    const hours = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ hours });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.put('/:courtId/:dayId', auth, adminOnly, async (req, res) => {
  try {
    const data = hoursSchema.parse(req.body);
    await db.collection('courts').doc(req.params.courtId).collection('operatingHours').doc(req.params.dayId).set(data);
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;
