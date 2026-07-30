import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { auth, AuthRequest, staffOnly } from './utils';
import { adminDb as db } from '../lib/firebase-admin';

const router = Router();

router.get('/stats', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const [reservations, users, payments] = await Promise.all([
      db.collection('reservations').get(),
      db.collection('users').get(),
      db.collection('payments').where('status', '==', 'verified').get()
    ]);

    const revenue = payments.docs.reduce((acc, doc) => acc + (doc.data().amount || 0), 0);
    const pendingBookings = reservations.docs.filter(d => d.data().status === 'pending_verification').length;

    res.json({
      revenue,
      totalUsers: users.size,
      totalBookings: reservations.size,
      pendingBookings
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/analytics', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const now = new Date();
    const last30Days = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
    
    const [reservations, payments] = await Promise.all([
      db.collection('reservations').where('createdAt', '>=', last30Days).get(),
      db.collection('payments').where('status', '==', 'verified').where('createdAt', '>=', last30Days).get()
    ]);

    // Group by day for charts
    const dailyData: any = {};
    payments.docs.forEach(doc => {
      const date = doc.data().createdAt.toDate().toISOString().split('T')[0];
      dailyData[date] = (dailyData[date] || 0) + doc.data().amount;
    });

    const chartData = Object.entries(dailyData).map(([date, revenue]) => ({ date, revenue }));

    res.json({ chartData });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

router.get('/users', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('users').get();
    const users = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.get('/audit-logs', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('audit_logs').orderBy('timestamp', 'desc').limit(100).get();
    const logs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

// --- User Management ---
router.patch('/users/:id', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    await db.collection('users').doc(id).update({
      ...req.body,
      updatedAt: FieldValue.serverTimestamp()
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

router.delete('/users/:id', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    await db.collection('users').doc(id).delete();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// --- Announcements ---
router.get('/announcements', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('announcements').orderBy('createdAt', 'desc').get();
    res.json(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch announcements' });
  }
});

router.post('/announcements', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const doc = await db.collection('announcements').add({
      ...req.body,
      createdAt: FieldValue.serverTimestamp()
    });
    res.json({ id: doc.id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create announcement' });
  }
});

// --- Pricing & Settings ---
router.get('/settings', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const doc = await db.collection('settings').doc('global').get();
    res.json(doc.data() || {});
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

router.patch('/settings', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    await db.collection('settings').doc('global').set(req.body, { merge: true });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

router.get('/pending-payments', auth, staffOnly, async (req: AuthRequest, res) => {
  try {
    const snap = await db.collection('payments')
      .where('status', '==', 'pending_verification')
      .orderBy('createdAt', 'desc')
      .get();
    
    const payments = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(payments);
  } catch (error) {
    console.error('Pending payments error:', error);
    res.status(500).json({ error: 'Failed to fetch pending payments' });
  }
});

export default router;
