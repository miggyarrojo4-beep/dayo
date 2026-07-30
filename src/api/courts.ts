import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, adminOnly, AuthRequest, logAction } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const courtSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  hourlyRate: z.number().min(0),
  isActive: z.boolean().default(true),
  amenities: z.array(z.string()).default([])
});

router.get('/', async (req, res) => {
  try {
    const snap = await db.collection('courts').get();
    let courts = snap.docs.map(d => ({ id: d.id, ...d.data() }));

    if (courts.length === 0) {
      const defaultCourts = [
        {
          name: "Pickleball Court 1 (Covered)",
          type: "Indoor Pickleball",
          hourlyRate: 350,
          basePrice: 350,
          description: "Premium cushioned acrylic surface, tournament LED lighting, and USA Pickleball regulation nets.",
          location: "Brgy. Mulay, Calauag, Quezon",
          image: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          imageUrl: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          isActive: true,
          amenities: ["Covered Court", "LED Floodlights", "Cushioned Acrylic Floor", "Pro Net"]
        },
        {
          name: "Pickleball Court 2 (Covered)",
          type: "Indoor Pickleball",
          hourlyRate: 350,
          basePrice: 350,
          description: "High-traction cushioned surface, shaded environment, professional boundary lines.",
          location: "Brgy. Mulay, Calauag, Quezon",
          image: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          imageUrl: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          isActive: true,
          amenities: ["Covered Court", "LED Floodlights", "Pro Net", "Seating Area"]
        },
        {
          name: "Pickleball Court 3 (Open Air)",
          type: "Outdoor Pickleball",
          hourlyRate: 300,
          basePrice: 300,
          description: "Scenic open-air court with high-grip outdoor surface and evening floodlights.",
          location: "Brgy. Mulay, Calauag, Quezon",
          image: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          imageUrl: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          isActive: true,
          amenities: ["Open Air", "Evening Lighting", "Heavy Duty Net", "Fresh Breeze"]
        },
        {
          name: "Pickleball VIP Arena",
          type: "VIP Pickleball",
          hourlyRate: 450,
          basePrice: 450,
          description: "Climate-controlled court featuring a private lounge, acoustic dampening, and spectator balcony.",
          location: "Brgy. Mulay, Calauag, Quezon",
          image: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          imageUrl: "https://images.unsplash.com/photo-1544105072-82362c648766?q=80&w=2070&auto=format&fit=crop",
          isActive: true,
          amenities: ["Private Lounge", "Air Conditioned", "Spectator Deck", "Premium Equipment"]
        }
      ];

      for (const court of defaultCourts) {
        const ref = await db.collection('courts').add({
          ...court,
          createdAt: FieldValue.serverTimestamp()
        });
        courts.push({ id: ref.id, ...court });
      }
    }

    res.json({ courts });
  } catch (error) {
    console.error('Error fetching courts:', error);
    res.status(500).json({ error: 'Failed to fetch courts', details: error instanceof Error ? error.message : 'Unknown error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('courts').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Court not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, adminOnly, async (req: AuthRequest, res) => {
  try {
    const data = courtSchema.parse(req.body);
    const docRef = await db.collection('courts').add({
      ...data,
      createdAt: FieldValue.serverTimestamp()
    });
    await logAction(req.user.id, 'CREATE', 'Court', docRef.id, `Created court ${data.name}`);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (error) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

router.put('/:id', auth, adminOnly, async (req: AuthRequest, res) => {
  try {
    const data = courtSchema.partial().parse(req.body);
    await db.collection('courts').doc(req.params.id).update(data);
    await logAction(req.user.id, 'UPDATE', 'Court', req.params.id, 'Updated court details');
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: 'Update failed' });
  }
});

router.delete('/:id', auth, adminOnly, async (req: AuthRequest, res) => {
  try {
    await db.collection('courts').doc(req.params.id).delete();
    await logAction(req.user.id, 'DELETE', 'Court', req.params.id, 'Deleted court');
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

export default router;
