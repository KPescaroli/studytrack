import { createApp } from './app';
import { env } from './config/env';
import { prisma } from './lib/prisma';

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`StudyTrack API rodando em http://localhost:${env.port}`);
  console.log(`Documentação Swagger em http://localhost:${env.port}/api/docs`);
});

async function shutdown(signal: string) {
  console.log(`\n${signal} recebido, encerrando servidor...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
