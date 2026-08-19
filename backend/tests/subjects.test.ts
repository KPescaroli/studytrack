import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { app, registerAndLogin, cleanupDatabase } from './helpers';
import { prisma } from '../src/lib/prisma';

describe('Subjects', () => {
  afterAll(async () => {
    await cleanupDatabase();
    await prisma.$disconnect();
  });

  it('creates a subject for the authenticated user', async () => {
    const { token } = await registerAndLogin();

    const res = await request(app)
      .post('/api/subjects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Cálculo I', professor: 'Prof. João', color: '#0F766E' });

    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('Cálculo I');
    expect(res.body.data.stats.progress).toBe(0);
  });

  it('rejects creating a subject without a name', async () => {
    const { token } = await registerAndLogin();

    const res = await request(app)
      .post('/api/subjects')
      .set('Authorization', `Bearer ${token}`)
      .send({ professor: 'Prof. João' });

    expect(res.status).toBe(400);
  });

  it('lists only the authenticated user\'s subjects', async () => {
    const userA = await registerAndLogin();
    const userB = await registerAndLogin();

    await request(app).post('/api/subjects').set('Authorization', `Bearer ${userA.token}`).send({ name: 'Matéria de A' });
    await request(app).post('/api/subjects').set('Authorization', `Bearer ${userB.token}`).send({ name: 'Matéria de B' });

    const res = await request(app).get('/api/subjects').set('Authorization', `Bearer ${userA.token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].name).toBe('Matéria de A');
  });

  it('updates a subject owned by the user', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app).post('/api/subjects').set('Authorization', `Bearer ${token}`).send({ name: 'Física' });

    const res = await request(app)
      .put(`/api/subjects/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Física II' });

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Física II');
  });

  it('prevents a user from accessing another user\'s subject', async () => {
    const owner = await registerAndLogin();
    const intruder = await registerAndLogin();

    const created = await request(app)
      .post('/api/subjects')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ name: 'Matéria Privada' });

    const res = await request(app)
      .get(`/api/subjects/${created.body.data.id}`)
      .set('Authorization', `Bearer ${intruder.token}`);

    expect(res.status).toBe(404);
  });

  it('deletes a subject owned by the user', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app).post('/api/subjects').set('Authorization', `Bearer ${token}`).send({ name: 'Química' });

    const res = await request(app)
      .delete(`/api/subjects/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);

    const getRes = await request(app)
      .get(`/api/subjects/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(getRes.status).toBe(404);
  });
});
