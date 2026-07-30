import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, AuthRequest, logAction, staffOnly } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

const proofSchema = z.object({
  reservationId: z.string(),
  referenceNo: z.string().min(1),
  proofImageUrl: z.string().url()
});

// User submits payment proof
router.post('/submit-proof', auth, async (req: AuthRequest, res) => {
  try {
    const { reservationId, referenceNo, proofImageUrl } = proofSchema.parse(req.body);
    
    const resDoc = await db.collection('reservations').doc(reservationId).get();
    if (!resDoc.exists) return res.status(404).json({ error: 'Reservation not found' });
    
    const resData = resDoc.data()!;
    if (resData.userId !== req.user.id) return res.status(403).json({ error: 'Unauthorized' });

    const paymentRef = db.collection('payments').doc();
    await paymentRef.set({
      reservationId,
      userId: req.user.id,
      amount: resData.totalPrice,
      referenceNo,
      proofImageUrl,
      status: 'pending_verification',
      createdAt: FieldValue.serverTimestamp()
    });

    await resDoc.ref.update({
      status: 'pending_verification',
      paymentId: paymentRef.id,
      updatedAt: FieldValue.serverTimestamp()
    });

    await logAction(req.user.id, 'PAYMENT_PROOF_SUBMIT', 'Payment', paymentRef.id, `Submitted GCash proof for ${reservationId}`);
    
    res.json({ success: true, paymentId: paymentRef.id });
  } catch (error) {
    res.status(400).json({ error: 'Failed to submit proof' });
  }
});

// Admin approves payment
router.post('/approve/:paymentId', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const payDoc = await db.collection('payments').doc(req.params.paymentId).get();
    if (!payDoc.exists) return res.status(404).json({ error: 'Payment not found' });
    
    const payData = payDoc.data()!;
    const resRef = db.collection('reservations').doc(payData.reservationId);

    await db.runTransaction(async (transaction) => {
      transaction.update(payDoc.ref, { 
        status: 'verified',
        verifiedBy: req.user.id,
        verifiedAt: FieldValue.serverTimestamp()
      });

      transaction.update(resRef, {
        status: 'confirmed',
        updatedAt: FieldValue.serverTimestamp()
      });
    });

    // Notify user
    await db.collection('users').doc(payData.userId).collection('notifications').add({
      title: 'Payment Verified',
      message: 'Your reservation has been confirmed. See you at the court!',
      type: 'payment',
      isRead: false,
      createdAt: FieldValue.serverTimestamp()
    });

    await logAction(req.user.id, 'PAYMENT_APPROVE', 'Payment', req.params.paymentId, `Verified payment for ${payData.reservationId}`);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Approval failed' });
  }
});

// Admin rejects payment
router.post('/reject/:paymentId', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const { reason } = req.body;
    const payDoc = await db.collection('payments').doc(req.params.paymentId).get();
    if (!payDoc.exists) return res.status(404).json({ error: 'Payment not found' });
    
    const payData = payDoc.data()!;

    await db.runTransaction(async (transaction) => {
      transaction.update(payDoc.ref, { 
        status: 'rejected',
        rejectionReason: reason,
        verifiedBy: req.user.id,
        verifiedAt: FieldValue.serverTimestamp()
      });

      transaction.update(db.collection('reservations').doc(payData.reservationId), {
        status: 'pending', // Allow user to try again
        updatedAt: FieldValue.serverTimestamp()
      });
    });

    await logAction(req.user.id, 'PAYMENT_REJECT', 'Payment', req.params.paymentId, `Rejected payment: ${reason}`);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Rejection failed' });
  }
});

export default router;
