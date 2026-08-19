import { PrismaClient } from '@prisma/client';
import { env } from '../config/env';

// A single shared Prisma Client instance for the whole process.
// In development, tools like tsx watch can re-execute this module on every
// reload, so we cache the client on `global` to avoid exhausting the
// database connection pool.
const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: env.isProduction ? ['error', 'warn'] : ['error', 'warn'],
  });

if (!env.isProduction) {
  globalForPrisma.prisma = prisma;
}
