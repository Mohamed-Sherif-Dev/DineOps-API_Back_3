import request from 'supertest';

import app from '../src/app';

describe('Menu APIs', () => {
  let token: string;

  beforeAll(async () => {
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Admin Menu',
        email: 'menu@test.com',
        password: '123456',
        role: 'ADMIN',
      });

    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'menu@test.com',
        password: '123456',
      });

    token = loginResponse.body.data.token;
  });

  it('should create menu item', async () => {
    const response = await request(app)
      .post('/api/menu')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Pizza',
        description: 'Italian Pizza',
        price: 200,
        category: 'Main Course',
      });

    expect(response.status).toBe(201);

    expect(response.body.success).toBe(true);
  });

  it('should get all menu items', async () => {
    const response = await request(app)
      .get('/api/menu')
      .set('Authorization', `Bearer ${token}`);

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);
  });
});