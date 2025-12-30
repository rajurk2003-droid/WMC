// Example test for user endpoints (placeholder)
import request from 'supertest';
import app from '../src/app.js';

describe('GET /', () => {
  it('should return API status', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
