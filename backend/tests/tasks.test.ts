import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { app, registerAndLogin, cleanupDatabase } from './helpers';
import { prisma } from '../src/lib/prisma';

async function createSubject(token: string, name = 'Matéria Teste') {
  const res = await request(app).post('/api/subjects').set('Authorization', `Bearer ${token}`).send({ name });
  return res.body.data;
}

describe('Tasks', () => {
  afterAll(async () => {
    await cleanupDatabase();
    await prisma.$disconnect();
  });

  it('creates a task', async () => {
    const { token } = await registerAndLogin();
    const subject = await createSubject(token);

    const res = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Estudar SQL', subjectId: subject.id, priority: 'HIGH' });

    expect(res.status).toBe(201);
    expect(res.body.data.title).toBe('Estudar SQL');
    expect(res.body.data.status).toBe('PENDING');
  });

  it('rejects a task without a title', async () => {
    const { token } = await registerAndLogin();

    const res = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: '' });

    expect(res.status).toBe(400);
  });

  it('updates a task', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Tarefa original' });

    const res = await request(app)
      .put(`/api/tasks/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Tarefa atualizada', status: 'IN_PROGRESS' });

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Tarefa atualizada');
    expect(res.body.data.status).toBe('IN_PROGRESS');
  });

  it('marks a task as complete', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Finalizar exercícios' });

    const res = await request(app)
      .patch(`/api/tasks/${created.body.data.id}/complete`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('DONE');
  });

  it('deletes a task', async () => {
    const { token } = await registerAndLogin();
    const created = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Tarefa a remover' });

    const res = await request(app)
      .delete(`/api/tasks/${created.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
  });

  it('prevents a user from accessing another user\'s task', async () => {
    const owner = await registerAndLogin();
    const intruder = await registerAndLogin();

    const created = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${owner.token}`)
      .send({ title: 'Tarefa privada' });

    const res = await request(app)
      .get(`/api/tasks/${created.body.data.id}`)
      .set('Authorization', `Bearer ${intruder.token}`);

    expect(res.status).toBe(404);

    const deleteRes = await request(app)
      .delete(`/api/tasks/${created.body.data.id}`)
      .set('Authorization', `Bearer ${intruder.token}`);

    expect(deleteRes.status).toBe(404);
  });

  it('filters tasks by status', async () => {
    const { token } = await registerAndLogin();
    const pending = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Pendente' });
    const done = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`).send({ title: 'Concluída' });
    await request(app).patch(`/api/tasks/${done.body.data.id}/complete`).set('Authorization', `Bearer ${token}`);

    const res = await request(app).get('/api/tasks?status=DONE').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.every((t: { status: string }) => t.status === 'DONE')).toBe(true);
    void pending;
  });
});
