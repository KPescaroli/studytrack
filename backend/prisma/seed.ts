import { PrismaClient, Priority, TaskStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const DEMO_EMAIL = 'demo@studytrack.app';
const DEMO_PASSWORD = 'StudyTrack123!';

function daysFromNow(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
}

function daysAgo(n: number): Date {
  return daysFromNow(-n);
}

async function main() {
  console.log('Limpando dados existentes do usuário demo (se houver)...');
  const existing = await prisma.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (existing) {
    await prisma.user.delete({ where: { id: existing.id } });
  }

  console.log('Criando usuário demo...');
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const user = await prisma.user.create({
    data: {
      name: 'Kauã Pescaroli',
      email: DEMO_EMAIL,
      passwordHash,
      theme: 'system',
    },
  });

  console.log('Criando matérias...');
  const subjectsData = [
    { name: 'Programação', color: '#0F766E', professor: 'Profa. Marina Costa', description: 'Lógica, estruturas de dados e boas práticas de código.' },
    { name: 'Banco de Dados', color: '#2563EB', professor: 'Prof. Rafael Nunes', description: 'Modelagem relacional, SQL e normalização.' },
    { name: 'Engenharia de Software', color: '#9333EA', professor: 'Profa. Luiza Andrade', description: 'Processos, arquitetura e qualidade de software.' },
    { name: 'Estrutura de Dados', color: '#D97706', professor: null, description: 'Listas, árvores, grafos e complexidade de algoritmos.' },
  ];

  const subjects = [];
  for (const data of subjectsData) {
    const subject = await prisma.subject.create({ data: { ...data, userId: user.id } });
    subjects.push(subject);
  }
  const [programacao, bancoDeDados, engSoftware, estruturaDados] = subjects;

  console.log('Criando tarefas...');
  const tasksData = [
    { title: 'Resolver lista de exercícios de recursão', subjectId: estruturaDados.id, priority: Priority.HIGH, status: TaskStatus.PENDING, dueDate: daysFromNow(1), category: 'Exercícios' },
    { title: 'Revisar consultas com JOIN', subjectId: bancoDeDados.id, priority: Priority.HIGH, status: TaskStatus.IN_PROGRESS, dueDate: daysFromNow(2), category: 'Revisão' },
    { title: 'Ler capítulo sobre arquitetura em camadas', subjectId: engSoftware.id, priority: Priority.MEDIUM, status: TaskStatus.PENDING, dueDate: daysFromNow(4), category: 'Leitura' },
    { title: 'Implementar CRUD de exemplo em API REST', subjectId: programacao.id, priority: Priority.MEDIUM, status: TaskStatus.DONE, dueDate: daysAgo(2), category: 'Projeto' },
    { title: 'Estudar índices e normalização', subjectId: bancoDeDados.id, priority: Priority.MEDIUM, status: TaskStatus.DONE, dueDate: daysAgo(4), category: 'Estudo' },
    { title: 'Implementar árvore binária de busca', subjectId: estruturaDados.id, priority: Priority.HIGH, status: TaskStatus.DONE, dueDate: daysAgo(6), category: 'Projeto' },
    { title: 'Entregar trabalho de requisitos de software', subjectId: engSoftware.id, priority: Priority.HIGH, status: TaskStatus.PENDING, dueDate: daysAgo(1), category: 'Trabalho' }, // overdue
    { title: 'Praticar exercícios de laços em JavaScript', subjectId: programacao.id, priority: Priority.LOW, status: TaskStatus.PENDING, dueDate: daysFromNow(6), category: 'Exercícios' },
    { title: 'Modelar banco de dados do projeto final', subjectId: bancoDeDados.id, priority: Priority.HIGH, status: TaskStatus.PENDING, dueDate: daysFromNow(3), category: 'Projeto' },
    { title: 'Assistir aula sobre complexidade de algoritmos', subjectId: estruturaDados.id, priority: Priority.LOW, status: TaskStatus.DONE, dueDate: daysAgo(8), category: 'Aula' },
    { title: 'Configurar ambiente de testes automatizados', subjectId: programacao.id, priority: Priority.MEDIUM, status: TaskStatus.IN_PROGRESS, dueDate: daysFromNow(5), category: 'Projeto' },
    { title: 'Escrever relatório de metodologia ágil', subjectId: engSoftware.id, priority: Priority.MEDIUM, status: TaskStatus.DONE, dueDate: daysAgo(10), category: 'Trabalho' },
  ];

  for (const data of tasksData) {
    await prisma.task.create({ data: { ...data, userId: user.id } });
  }

  console.log('Criando sessões de estudo...');
  const sessionSubjects = [programacao, bancoDeDados, engSoftware, estruturaDados];
  const sessionNotes = [
    'Revisei os conceitos principais e resolvi exercícios.',
    'Assisti à aula gravada e fiz anotações.',
    'Pratiquei exercícios de fixação.',
    'Estudei relacionamentos e consultas SQL.',
    'Revisão geral antes da prova.',
    null,
  ];

  // Spread sessions across the last 12 days (with a couple of gaps) so the
  // dashboard, streak and charts all have real, varied data to show.
  const sessionPlan: Array<{ daysBack: number; minutes: number; subjectIndex: number }> = [
    { daysBack: 0, minutes: 45, subjectIndex: 0 },
    { daysBack: 1, minutes: 90, subjectIndex: 1 },
    { daysBack: 1, minutes: 30, subjectIndex: 3 },
    { daysBack: 2, minutes: 60, subjectIndex: 2 },
    { daysBack: 3, minutes: 50, subjectIndex: 0 },
    { daysBack: 4, minutes: 75, subjectIndex: 1 },
    { daysBack: 5, minutes: 40, subjectIndex: 3 },
    // gap on day 6 (missed day, breaks a potential longer streak)
    { daysBack: 7, minutes: 65, subjectIndex: 2 },
    { daysBack: 8, minutes: 55, subjectIndex: 1 },
    { daysBack: 9, minutes: 35, subjectIndex: 0 },
    { daysBack: 10, minutes: 80, subjectIndex: 3 },
    { daysBack: 11, minutes: 45, subjectIndex: 2 },
  ];

  for (let i = 0; i < sessionPlan.length; i++) {
    const plan = sessionPlan[i];
    const date = daysAgo(plan.daysBack);
    date.setHours(19, 30, 0, 0);
    await prisma.studySession.create({
      data: {
        userId: user.id,
        subjectId: sessionSubjects[plan.subjectIndex].id,
        durationSec: plan.minutes * 60,
        date,
        notes: sessionNotes[i % sessionNotes.length] ?? undefined,
      },
    });
  }

  console.log('Criando metas...');
  await prisma.goal.create({
    data: { userId: user.id, type: 'HOURS', period: 'WEEKLY', target: 10 * 60 }, // 10h in minutes
  });
  await prisma.goal.create({
    data: { userId: user.id, type: 'TASKS', period: 'WEEKLY', target: 8 },
  });

  console.log('\nSeed concluída com sucesso.');
  console.log('----------------------------------------');
  console.log(`Email: ${DEMO_EMAIL}`);
  console.log(`Senha: ${DEMO_PASSWORD}`);
  console.log('----------------------------------------');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });



