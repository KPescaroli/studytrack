import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { app, registerAndLogin, cleanupDatabase } from './helpers';
import { prisma } from '../src/lib/prisma';

describe('Study Sessions', () => {
  afterAll(async () => {
    await cleanupDatabase();
    await prisma.$disconnect();
  });

  it('creates a study session', async () => {
    const { token } = await registerAndLogin();

    const res = await request(app)
      .post('/api/study-sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({ durationSec: 3600, notes: 'Sessão de revisão' });

    expect(res.status).toBe(201);
    expect(res.body.data.durationSec).toBe(3600);
  });

  it('rejects a session with zero duration', async () => {
    const { token } = await registerAndLogin();

    const res = await request(app)
      .post('/api/study-sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({ durationSec: 0 });

    expect(res.status).toBe(400);
  });

  it('correctly sums studied hours into the dashboard totals', async () => {
    const { token } = await registerAndLogin();

    await request(app).post('/api/study-sessions').set('Authorization', `Bearer ${token}`).send({ durationSec: 1800 });
    await request(app).post('/api/study-sessions').set('Authorization', `Bearer ${token}`).send({ durationSec: 1200 });

    const res = await request(app).get('/api/dashboard').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.studyTotals.todaySec).toBe(3000);
  });

  it('deletes a study session', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app)
      .post('/api/study-sessions')
      .set('Authorization', `Bearer ${token}`)
      .send({ durationSec: 900 });

    const res = await request(app)
      .delete(`/api/study-sessions/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
  });

  it('requires authentication', async () => {
    const res = await request(app).post('/api/study-sessions').send({ durationSec: 600 });
    expect(res.status).toBe(401);
  });
});
