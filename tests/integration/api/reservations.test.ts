import '../../setup';
import request from 'supertest';
import express from 'express';
import reservationsRouter from '@/api/reservations';

const app = express();
app.use(express.json());
app.use('/api/reservations', reservationsRouter);

describe('Reservations API', () => {
  it('GET /api/reservations returns user reservations', async () => {
    const res = await request(app).get('/api/reservations');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('reservations');
    expect(Array.isArray(res.body.reservations)).toBe(true);
  });

  it('POST /api/reservations creates a new reservation', async () => {
    const res = await request(app)
      .post('/api/reservations')
      .send({
        courtId: 'court_1',
        date: '2023-12-01',
        startTime: '10:00',
        duration: 1
      });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
  });
});
