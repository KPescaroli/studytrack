import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: false,
    include: ['tests/**/*.test.ts'],
    testTimeout: 15000,
    hookTimeout: 20000,
    fileParallelism: false, // tests share one Postgres test database
    setupFiles: ['./tests/setup.ts'],
  },
});
