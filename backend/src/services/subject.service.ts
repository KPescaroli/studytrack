import { prisma } from '../lib/prisma';
import { AppError } from '../utils/AppError';
import { CreateSubjectInput, UpdateSubjectInput } from '../schemas/subject.schema';
import { parsePagination, buildPaginationMeta } from '../utils/pagination';

async function assertOwnership(userId: string, subjectId: string) {
  const subject = await prisma.subject.findFirst({ where: { id: subjectId, userId } });
  if (!subject) {
    throw AppError.notFound('Matéria não encontrada.');
  }
  return subject;
}

// Attaches computed stats (task counts, progress %, hours studied) to a subject.
async function withStats<T extends { id: string }>(userId: string, subject: T) {
  const [totalTasks, completedTasks, sessions] = await Promise.all([
    prisma.task.count({ where: { userId, subjectId: subject.id } }),
    prisma.task.count({ where: { userId, subjectId: subject.id, status: 'DONE' } }),
    prisma.studySession.aggregate({
      where: { userId, subjectId: subject.id },
      _sum: { durationSec: true },
    }),
  ]);

  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const studiedSeconds = sessions._sum.durationSec ?? 0;

  return {
    ...subject,
    stats: {
      totalTasks,
      completedTasks,
      progress,
      studiedSeconds,
    },
  };
}

export async function listSubjects(userId: string, params: { search?: string; page: number; limit: number }) {
  const where = {
    userId,
    ...(params.search
      ? { name: { contains: params.search, mode: 'insensitive' as const } }
      : {}),
  };

  const [subjects, total] = await Promise.all([
    prisma.subject.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
    }),
    prisma.subject.count({ where }),
  ]);

  const data = await Promise.all(subjects.map((s: (typeof subjects)[number]) => withStats(userId, s)));

  return { data, meta: buildPaginationMeta(total, params) };
}

export async function getSubject(userId: string, subjectId: string) {
  const subject = await assertOwnership(userId, subjectId);
  return withStats(userId, subject);
}

export async function createSubject(userId: string, input: CreateSubjectInput) {
  const subject = await prisma.subject.create({
    data: { ...input, userId },
  });
  return withStats(userId, subject);
}

export async function updateSubject(userId: string, subjectId: string, input: UpdateSubjectInput) {
  await assertOwnership(userId, subjectId);
  const subject = await prisma.subject.update({
    where: { id: subjectId },
    data: input,
  });
  return withStats(userId, subject);
}

export async function deleteSubject(userId: string, subjectId: string) {
  await assertOwnership(userId, subjectId);
  await prisma.subject.delete({ where: { id: subjectId } });
  return { success: true };
}

export { parsePagination };
