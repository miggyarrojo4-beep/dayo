import { Router } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { auth, adminOnly, AuthRequest, handlePagination, logAction } from './utils';
import { adminDb as db } from '../lib/firebase-admin';
import { isConfiguredAdminEmail, isConfiguredDemoEmail } from '../lib/serverConfig';

const router = Router();

const userUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  role: z.enum(['user', 'admin', 'staff']).optional(),
  isVerified: z.boolean().optional(),
  membershipId: z.string().optional()
});

// List Users (Admin)
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const { pageSize, offset } = handlePagination(req);
    const role = req.query.role as string;
    
    let query: any = db.collection('users');
    if (role) query = query.where('role', '==', role);
    
    // Manual pagination for simplicity in Firestore Lite/Small datasets
    // In production with huge data, use startAfter
    const snap = await query.get();
    const users = snap.docs.slice(offset, offset + pageSize).map((d: any) => ({ id: d.id, ...d.data() }));
    
    res.json({ 
      users,
      total: snap.size,
      page: parseInt(req.query.page as string) || 1,
      pageSize 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get Current User
router.get('/me', auth, async (req: AuthRequest, res) => {
  res.json({ user: req.user });
});

// Update User
router.put('/:id', auth, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const validatedData = userUpdateSchema.parse(req.body);
    
    // Only admins can change roles
    if (validatedData.role && req.user.role !== 'admin') {
      delete validatedData.role;
    }

    await db.collection('users').doc(id).update({
      ...validatedData,
      updatedAt: FieldValue.serverTimestamp()
    });

    await logAction(req.user.id, 'UPDATE', 'User', id, 'Updated user profile');
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: 'Update failed' });
  }
});

// Sync User (Public/Auth)
router.post('/sync', async (req, res) => {
  const { uid, email, name, photoURL, phone, password } = req.body;
  if (!uid || !email) {
    return res.status(400).json({ error: 'Missing required fields (uid, email)' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanName = name ? name.trim() : cleanEmail.split('@')[0];

  console.log('Syncing user:', { uid, cleanEmail });
  const isAdminEmail = isConfiguredAdminEmail(cleanEmail);
  const nowISO = new Date().toISOString();

  const fallbackUser = {
    id: uid,
    uid,
    email: cleanEmail,
    name: cleanName,
    photoURL: photoURL || '',
    phone: phone || '',
    role: isAdminEmail ? 'admin' : 'user',
    isVerified: true,
    createdAt: nowISO,
    updatedAt: nowISO
  };

  try {
    const userRef = db.collection('users').doc(uid);
    const userSnap = await userRef.get();
    
    if (userSnap.exists) {
      const existing = userSnap.data() || {};
      const updates: any = { updatedAt: FieldValue.serverTimestamp() };
      if (cleanName && cleanName !== existing.name) updates.name = cleanName;
      if (photoURL && photoURL !== existing.photoURL) updates.photoURL = photoURL;
      if (phone && phone !== existing.phone) updates.phone = phone;
      if (password && !existing.password) updates.password = password;

      await userRef.update(updates).catch(() => {});
      const updatedSnap = await userRef.get().catch(() => null);
      const updatedData = updatedSnap?.data() || existing;
      
      const returnedUser = {
        id: uid,
        uid,
        ...updatedData,
        role: isAdminEmail ? 'admin' : (updatedData.role || 'user'),
        createdAt: updatedData.createdAt?.toDate ? updatedData.createdAt.toDate().toISOString() : (updatedData.createdAt || nowISO),
        updatedAt: nowISO
      };

      return res.json({ user: returnedUser });
    }

    const newUser = {
      uid,
      email: cleanEmail,
      name: cleanName,
      photoURL: photoURL || '',
      phone: phone || '',
      password: password || '',
      role: isAdminEmail ? 'admin' : 'user',
      isVerified: true,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };
    
    await userRef.set(newUser);
    logAction(uid, 'REGISTER', 'User', uid, `User registered with email ${cleanEmail}`).catch(() => {});

    return res.json({ user: fallbackUser });
  } catch (error: any) {
    console.warn('User sync DB warning, proceeding with session:', error?.message);
    return res.json({ user: fallbackUser });
  }
});

// Fallback direct login endpoint
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });

  const cleanEmail = email.trim().toLowerCase();

  try {
    const usersSnap = await db.collection('users').where('email', '==', cleanEmail).get();
    const isAdminEmail = isConfiguredAdminEmail(cleanEmail);
    const nowISO = new Date().toISOString();
    
    if (usersSnap.empty) {
      // Auto-create user if logging in first time
      const uid = 'user_' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
      const newUser = {
        uid,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        photoURL: '',
        password: password || '',
        role: isAdminEmail ? 'admin' : 'user',
        isVerified: true,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      };

      await db.collection('users').doc(uid).set(newUser);
      
      const returnedUser = {
        id: uid,
        uid,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        photoURL: '',
        role: isAdminEmail ? 'admin' : 'user',
        isVerified: true,
        createdAt: nowISO,
        updatedAt: nowISO
      };

      return res.json({ user: returnedUser });
    }

    const userDoc = usersSnap.docs[0];
    const userData = userDoc.data();

    // Allow demo accounts or check password
    const isDemo = isConfiguredDemoEmail(cleanEmail);
    
    if (!isDemo && userData.password && password && userData.password !== password) {
      return res.status(401).json({ error: 'Incorrect password. Please try again.' });
    }

    // Ensure admin emails have admin role
    if (isAdminEmail && userData.role !== 'admin') {
      await userDoc.ref.update({ role: 'admin' });
      userData.role = 'admin';
    }

    const returnedUser = {
      id: userDoc.id,
      uid: userDoc.id,
      ...userData,
      createdAt: userData.createdAt?.toDate ? userData.createdAt.toDate().toISOString() : (userData.createdAt || nowISO),
      updatedAt: userData.updatedAt?.toDate ? userData.updatedAt.toDate().toISOString() : (userData.updatedAt || nowISO)
    };

    res.json({ user: returnedUser });
  } catch (error: any) {
    console.warn('Login DB warning, returning standard session:', error?.message);
    const isAdminEmail = isConfiguredAdminEmail(cleanEmail);
    const uid = 'user_' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
    const nowISO = new Date().toISOString();
    return res.json({
      user: {
        id: uid,
        uid,
        email: cleanEmail,
        name: cleanEmail.split('@')[0],
        photoURL: '',
        role: isAdminEmail ? 'admin' : 'user',
        isVerified: true,
        createdAt: nowISO,
        updatedAt: nowISO
      }
    });
  }
});

export default router;

