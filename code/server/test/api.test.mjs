import app from '../index.js';
import request from 'supertest';
import { expect } from 'chai';

describe('API Endpoints', () => {
  it('should return status 200 and a message from /api/tests endpoint', async () => {
    const response = await request(app).get('/api/tests');
    expect(response.status).to.equal(200);
    expect(response.body.message).to.equal('Back-end Test Successful');
  });

  it('should return status 404 for non-existent endpoint', async () => {
    const response = await request(app).get('/non-existent');
    expect(response.status).to.equal(404);
  });
});
