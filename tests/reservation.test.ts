import request from 'supertest';

import app from '../src/app';

describe('Reservations', () => {
  it('should fail for invalid reservation', async () => {
    const response = await request(app)
      .post('/api/reservations')
      .send({
        customerName: '',
      });

    expect(response.status).toBeGreaterThanOrEqual(
      400
    );
  });
});