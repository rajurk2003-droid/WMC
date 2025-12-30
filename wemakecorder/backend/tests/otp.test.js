// Example test for OTP email sending
import request from 'supertest';
import app from '../src/app.js';

describe('POST /auth/login/otp', () => {
  it('should return 200 for valid request', async () => {
    const res = await request(app)
      .post('/auth/login/otp')
      .send({ email: 'test@example.com', otp: '123456' });
    expect(res.statusCode).toBe(200);
  });
});
