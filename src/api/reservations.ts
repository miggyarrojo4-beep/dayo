import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, AuthRequest, handlePagination, logAction, staffOnly } from './utils';
import { adminDb as db } from '../lib/firebase-admin';
import { calculateReservationPrice, checkAvailability } from './reservationEngine';

const router = Router();

const reservationSchema = z.object({
  courtId: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^([01]\d|2[0-3]):?([0-5]\d)$/),
  duration: z.number().int().min(1).max(24),
  promoCodeId: z.string().optional()
});

router.get('/', auth, async (req: AuthRequest, res) => {
  try {
    const { pageSize, offset } = handlePagination(req);
    let query = db.collection('reservations');
    
    if (req.user.role !== 'admin' && req.user.role !== 'staff') {
      query = query.where('userId', '==', req.user.id) as any;
    }

    const snap = await (query as any).orderBy('createdAt', 'desc').get();
    const reservations = snap.docs.slice(offset, offset + pageSize).map((d: any) => ({ id: d.id, ...d.data() }));
    
    res.json({ 
      reservations,
      total: snap.size,
      page: parseInt(req.query.page as string) || 1,
      pageSize
    });
  } catch (error) {
    res.status(500).json({ error: 'Fetch failed' });
  }
});

router.post('/', auth, async (req: AuthRequest, res) => {
  try {
    const data = reservationSchema.parse(req.body);
    
    // 1. Check Availability
    const availability = await checkAvailability(data.courtId, data.date, data.startTime, data.duration);
    if (!availability.available) {
      return res.status(400).json({ error: availability.reason });
    }

    // 2. Calculate Price
    const totalPrice = await calculateReservationPrice(
      req.user.id,
      data.courtId,
      data.date,
      data.startTime,
      data.duration,
      data.promoCodeId
    );

    // 3. Create Reservation
    const newResRef = db.collection('reservations').doc();
    
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15); // 15 mins to pay

    const newRes = {
      ...data,
      userId: req.user.id,
      totalPrice,
      status: 'pending',
      paymentExpiresAt: expiresAt.toISOString(),
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };
    
    await newResRef.set(newRes);
    
    await logAction(req.user.id, 'BOOK', 'Reservation', newResRef.id, `Booked court ${data.courtId} for ${data.date} at ${data.startTime}`);
    
    res.status(201).json({ id: newResRef.id, ...newRes });
  } catch (error) {
    console.error('Booking error:', error);
    res.status(400).json({ error: error instanceof Error ? error.message : 'Booking failed' });
  }
});

router.put('/:id/status', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await db.collection('reservations').doc(req.params.id).update({
      status,
      updatedAt: FieldValue.serverTimestamp()
    });

    await logAction(req.user.id, 'UPDATE_STATUS', 'Reservation', req.params.id, `Status updated to ${status}`);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Update failed' });
  }
});

router.post('/:id/cancel', auth, async (req: AuthRequest, res) => {
  try {
    const resDoc = await db.collection('reservations').doc(req.params.id).get();
    if (!resDoc.exists) return res.status(404).json({ error: 'Reservation not found' });
    
    const data = resDoc.data()!;
    if (data.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Refund logic: check if date is > 24h away
    const resStart = new Date(`${data.date} ${data.startTime}`);
    const now = new Date();
    const hoursDiff = (resStart.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    const refundEligible = hoursDiff >= 24;

    await resDoc.ref.update({
      status: 'cancelled',
      refundStatus: refundEligible ? 'eligible' : 'none',
      updatedAt: FieldValue.serverTimestamp()
    });

    await logAction(req.user.id, 'CANCEL', 'Reservation', req.params.id, `Cancelled booking. Refund: ${refundEligible}`);
    res.json({ success: true, refundEligible });
  } catch (error) {
    res.status(500).json({ error: 'Cancellation failed' });
  }
});

export default router;
