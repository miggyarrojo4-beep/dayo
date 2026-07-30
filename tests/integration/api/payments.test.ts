import '../../setup';
import request from 'supertest';
import express from 'express';
import paymentsRouter from '@/api/payments';

const app = express();
app.use(express.json());
app.use('/api/payments', paymentsRouter);

describe('Payments API', () => {
  it('POST /api/payments/submit-proof submits a payment proof', async () => {
    const res = await request(app)
      .post('/api/payments/submit-proof')
      .send({
        reservationId: 'res_123',
        referenceNo: 'REF-123',
        proofImageUrl: 'https://example.com/proof.jpg'
      });
    
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('success', true);
    expect(res.body).toHaveProperty('paymentId');
  });
});
