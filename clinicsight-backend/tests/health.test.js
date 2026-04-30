const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

describe('Health endpoint', () => {
  test('GET /api/health returns status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });

  afterAll(async () => {
    // Close mongoose connection to allow Jest to exit cleanly
    try {
      await mongoose.disconnect();
    } catch (err) {
      // ignore
    }
  });
});
