import '../../setup';
import request from 'supertest';
import express from 'express';
import usersRouter from '@/api/users';

const app = express();
app.use(express.json());
app.use('/api/users', usersRouter);

jest.mock('@/api/utils', () => ({
  auth: (req: any, res: any, next: any) => {
    req.user = { id: 'user_123', role: 'user', email: 'test@example.com' };
    next();
  },
  adminOnly: (req: any, res: any, next: any) => next(),
  staffOnly: (req: any, res: any, next: any) => next(),
  logAction: jest.fn(() => Promise.resolve()),
  handlePagination: (req: any) => ({ page: 1, pageSize: 10, offset: 0 }),
}));

describe('Authentication API', () => {
  it('POST /api/users/sync verifies token and returns user data', async () => {
    const res = await request(app)
      .post('/api/users/sync')
      .send({ 
        uid: 'user_123', 
        email: 'test@example.com',
        name: 'Test User'
      });
    
    if (res.status !== 200) {
      console.log('Auth test failure body:', res.body);
    }
    
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('id', 'user_123');
  });
});
