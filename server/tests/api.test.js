import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../index.js';

describe('AI Portfolio Server API Endpoints', () => {
  it('GET /api/health should return 200 OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('AI Portfolio Generator Backend');
  });

  it('POST /api/ai/extract should extract structured JSON from raw text', async () => {
    const res = await request(app)
      .post('/api/ai/extract')
      .send({
        text: 'Alice Johnson\nFrontend Engineer\nalice@example.com\nSkills: React, JavaScript, Tailwind CSS'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.personal.fullName).toBe('Alice Johnson');
    expect(res.body.data.personal.email).toBe('alice@example.com');
  }, 15000);

  it('POST /api/portfolio/preview should generate HTML preview', async () => {
    const res = await request(app)
      .post('/api/portfolio/preview')
      .send({
        resumeData: {
          personal: {
            fullName: 'Bob Developer',
            title: 'Backend Engineer'
          }
        },
        template: 'modern-developer'
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.html).toContain('Bob Developer');
    expect(res.body.html).toContain('Backend Engineer');
  });

  it('POST /api/portfolio/export-zip should stream a valid zip archive', async () => {
    const res = await request(app)
      .post('/api/portfolio/export-zip')
      .send({
        resumeData: {
          personal: {
            fullName: 'Test User',
            title: 'Full Stack Engineer'
          }
        },
        template: 'modern-developer'
      });

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('application/zip');
    expect(res.headers['content-disposition']).toContain('attachment');
  });
});
