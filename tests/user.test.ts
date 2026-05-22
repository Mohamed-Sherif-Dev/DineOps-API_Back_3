import request from 'supertest';

import app from '../src/app';

describe('Protected Routes', () => {
  let token: string;

  beforeAll(async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Protected User',
        email: 'protected@test.com',
        password: '123456',
        role: 'ADMIN',
      });

    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'protected@test.com',
        password: '123456',
      });

    token = loginResponse.body.data.token;
  });

  it('should access protected route', async () => {
    const response = await request(app)
      .get('/api/users/me')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);
  });

  it('should deny unauthorized access', async () => {
    const response = await request(app)
      .get('/api/users/me');

    expect(response.status).toBe(401);
  });
});