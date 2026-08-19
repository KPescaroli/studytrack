import { beforeAll, afterAll } from 'vitest';
import 'dotenv/config';

// Tests run against DATABASE_URL as configured in the environment (see
// package.json "test" script / README, which point it at a dedicated
// studytrack_test database so `npm test` never touches development data).
process.env.NODE_ENV = 'test';

beforeAll(() => {
  if (!process.env.DATABASE_URL?.includes('test')) {
    console.warn(
      '\n⚠️  DATABASE_URL does not look like a test database. ' +
        'Set it to a *_test database before running tests to avoid touching real data.\n',
    );
  }
});

afterAll(() => {
  // Individual test files close their own Prisma connections.
});
