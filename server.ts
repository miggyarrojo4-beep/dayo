import express, { Request, Response, NextFunction } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import rateLimit from 'express-rate-limit';
import { adminDb as db } from './src/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { serverConfig } from './src/lib/serverConfig';

const app = express();
const PORT = serverConfig.port;

app.set('trust proxy', 1);

app.use(express.json());

// --- Security Middleware ---
app.use((req, res, next) => {
  res.header('X-Content-Type-Options', 'nosniff');
  res.header('X-Frame-Options', 'DENY');
  res.header('X-XSS-Protection', '1; mode=block');
  next();
});

// --- Rate Limiting ---
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: serverConfig.nodeEnv === 'test' ? 1000 : 100, // higher limit for tests
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' }
});

// Apply rate limiting to all API routes
app.use('/api/', apiLimiter);

// --- Expiration Cleanup Task ---
async function cleanupExpiredReservations() {
  try {
    const now = new Date().toISOString();
    const snap = await db.collection('reservations')
      .where('status', '==', 'pending')
      .where('paymentExpiresAt', '<=', now)
      .get();
    
    if (snap.empty) return;

    const batch = db.batch();
    snap.docs.forEach(doc => {
      batch.update(doc.ref, { 
        status: 'cancelled', 
        cancelReason: 'Payment expired',
        updatedAt: FieldValue.serverTimestamp()
      });
    });
    
    await batch.commit();
    console.log(`Cleaned up ${snap.size} expired reservations`);
  } catch (err) {
    console.error('Cleanup failed:', err);
  }
}

// Run cleanup every 5 minutes
setInterval(cleanupExpiredReservations, 5 * 60 * 1000);

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'dayos-kitchen-pickleball-court' });
});

// --- API Routes ---
import usersRouter from './src/api/users';
import courtsRouter from './src/api/courts';
import reservationsRouter from './src/api/reservations';
import paymentsRouter from './src/api/payments';
import promoCodesRouter from './src/api/promoCodes';
import reviewsRouter from './src/api/reviews';
import notificationsRouter from './src/api/notifications';
import favoritesRouter from './src/api/favorites';
import invoicesRouter from './src/api/invoices';
import membershipsRouter from './src/api/memberships';
import operatingHoursRouter from './src/api/operatingHours';
import maintenanceRouter from './src/api/maintenance';
import adminRouter from './src/api/admin';

app.use('/api/users', usersRouter);
app.use('/api/courts', courtsRouter);
app.use('/api/reservations', reservationsRouter);
app.use('/api/payments', paymentsRouter);
app.use('/api/promo-codes', promoCodesRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/invoices', invoicesRouter);
app.use('/api/memberships', membershipsRouter);
app.use('/api/operating-hours', operatingHoursRouter);
app.use('/api/maintenance', maintenanceRouter);
app.use('/api/admin', adminRouter);

async function startServer() {
  if (serverConfig.nodeEnv !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();


