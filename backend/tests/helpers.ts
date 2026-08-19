import request from 'supertest';
import { createApp } from '../src/app';
import { prisma } from '../src/lib/prisma';

export const app = createApp();

let userCounter = 0;

export async function registerAndLogin(overrides: Partial<{ name: string; email: string; password: string }> = {}) {
  userCounter += 1;
  const email = overrides.email ?? `test.user.${Date.now()}.${userCounter}@studytrack.test`;
  const password = overrides.password ?? 'SenhaForte123';

  const res = await request(app).post('/api/auth/register').send({
    name: overrides.name ?? 'Usuário de Teste',
    email,
    password,
    confirmPassword: password,
  });

  return { token: res.body.data.token as string, user: res.body.data.user, email, password, response: res };
}

export async function cleanupDatabase() {
  // Delete in FK-safe order.
  await prisma.studySession.deleteMany({ where: { user: { email: { contains: 'studytrack.test' } } } });
  await prisma.task.deleteMany({ where: { user: { email: { contains: 'studytrack.test' } } } });
  await prisma.goal.deleteMany({ where: { user: { email: { contains: 'studytrack.test' } } } });
  await prisma.subject.deleteMany({ where: { user: { email: { contains: 'studytrack.test' } } } });
  await prisma.user.deleteMany({ where: { email: { contains: 'studytrack.test' } } });
}
