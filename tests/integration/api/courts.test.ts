import request from 'supertest';
import express from 'express';
import courtsRouter from '@/api/courts';

const app = express();
app.use(express.json());
app.use('/api/courts', courtsRouter);

describe('Courts API', () => {
  it('GET /api/courts returns all courts', async () => {
    const res = await request(app).get('/api/courts');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('courts');
    expect(Array.isArray(res.body.courts)).toBe(true);
    expect(res.body.courts[0]).toHaveProperty('name', 'Court A');
  });

  it('GET /api/courts/:id returns a single court', async () => {
    const res = await request(app).get('/api/courts/1');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('name', 'Court A');
  });
});
