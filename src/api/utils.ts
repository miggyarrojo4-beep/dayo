import { Request, Response, NextFunction } from 'express';
import { FieldValue } from 'firebase-admin/firestore';
import { adminDb as db, adminAuth } from '../lib/firebase-admin';
import { isConfiguredAdminEmail } from '../lib/serverConfig';

export interface AuthRequest extends Request {
  user?: any;
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
  }

  const token = authHeader.split('Bearer ')[1];

  try {
    // Handle fallback email tokens
    if (token.startsWith('email_token_')) {
      const uid = token.replace('email_token_', '');
      const userDoc = await db.collection('users').doc(uid).get();
      if (userDoc.exists) {
        req.user = { id: userDoc.id, ...userDoc.data() };
        return next();
      } else {
        // Search by ID or create placeholder
        return res.status(401).json({ error: 'User session expired or not found' });
      }
    }

    // Verify Firebase ID Token
    let uid = '';
    let email = '';
    let name = '';
    let photoURL = '';

    try {
      const decodedToken = await adminAuth.verifyIdToken(token);
      uid = decodedToken.uid;
      email = decodedToken.email || '';
      name = decodedToken.name || email.split('@')[0] || 'User';
      photoURL = decodedToken.picture || '';
    } catch (tokenErr) {
      console.warn('verifyIdToken failed, checking fallback token verification', tokenErr);
      return res.status(401).json({ error: 'Unauthorized: Invalid session token' });
    }

    let userDoc = await db.collection('users').doc(uid).get();
    
    if (!userDoc.exists) {
      // Auto-provision user profile if token is valid but doc doesn't exist yet
      const newUser = {
        uid,
        email,
        name,
        photoURL,
        role: isConfiguredAdminEmail(email) ? 'admin' : 'user',
        isVerified: true,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp()
      };
      await db.collection('users').doc(uid).set(newUser);
      req.user = { id: uid, ...newUser };
    } else {
      req.user = { id: userDoc.id, ...userDoc.data() };
    }

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid session' });
  }
};

export const adminOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden: Admin access required' });
  next();
};

export const staffOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'staff')) {
    return res.status(403).json({ error: 'Forbidden: Staff access required' });
  }
  next();
};

export async function logAction(userId: string, action: string, entity: string, entityId: string, details: string) {
  try {
    await db.collection('auditLogs').add({
      userId,
      action,
      entity,
      entityId,
      details,
      timestamp: FieldValue.serverTimestamp()
    });
  } catch (error) {
    console.error('Audit log failed:', error);
  }
}

export function handlePagination(req: Request) {
  const page = parseInt(req.query.page as string) || 1;
  const pageSize = Math.min(parseInt(req.query.pageSize as string) || 10, 100);
  const offset = (page - 1) * pageSize;
  return { page, pageSize, offset };
}

