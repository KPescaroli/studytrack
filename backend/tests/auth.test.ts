import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';
import { app, registerAndLogin, cleanupDatabase } from './helpers';
import { prisma } from '../src/lib/prisma';

describe('Auth', () => {
  afterAll(async () => {
    await cleanupDatabase();
    await prisma.$disconnect();
  });

  it('registers a new user and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Nova Pessoa',
      email: `nova.${Date.now()}@studytrack.test`,
      password: 'SenhaForte123',
      confirmPassword: 'SenhaForte123',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toEqual(expect.any(String));
    expect(res.body.data.user.name).toBe('Nova Pessoa');
    expect(res.body.data.user).not.toHaveProperty('passwordHash');
  });

  it('rejects registration with mismatched passwords', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Pessoa',
      email: `mismatch.${Date.now()}@studytrack.test`,
      password: 'SenhaForte123',
      confirmPassword: 'Diferente123',
    });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('rejects registration with a duplicate email', async () => {
    const { email } = await registerAndLogin();

    const res = await request(app).post('/api/auth/register').send({
      name: 'Outra Pessoa',
      email,
      password: 'SenhaForte123',
      confirmPassword: 'SenhaForte123',
    });

    expect(res.status).toBe(409);
  });

  it('logs in with correct credentials', async () => {
    const { email, password } = await registerAndLogin();

    const res = await request(app).post('/api/auth/login').send({ email, password });

    expect(res.status).toBe(200);
    expect(res.body.data.token).toEqual(expect.any(String));
  });

  it('rejects login with an incorrect password', async () => {
    const { email } = await registerAndLogin();

    const res = await request(app).post('/api/auth/login').send({ email, password: 'SenhaErrada123' });

    expect(res.status).toBe(401);
  });

  it('rejects access to a protected route without a token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  it('returns the authenticated user for a valid token', async () => {
    const { token, user } = await registerAndLogin();

    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(user.id);
  });
});
