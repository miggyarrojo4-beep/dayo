import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, AuthRequest } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const reviewSchema = z.object({
  courtId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().max(500)
});

router.get('/my', auth, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collectionGroup('reviews').where('userId', '==', req.user.id).orderBy('createdAt', 'desc').get();
    const reviews = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ reviews });
  } catch (error) {
    console.error('Fetch my reviews error:', error);
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.get('/court/:courtId', async (req, res) => {
  try {
    const snap = await db.collection('courts').doc(req.params.courtId).collection('reviews').orderBy('createdAt', 'desc').get();
    const reviews = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json({ reviews });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, async (req: AuthRequest, res) => {
  try {
    const data = reviewSchema.parse(req.body);
    const docRef = await db.collection('courts').doc(data.courtId).collection('reviews').add({
      ...data,
      userId: req.user.id,
      userName: req.user.name,
      createdAt: FieldValue.serverTimestamp()
    });
    res.status(201).json({ id: docRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

export default router;
