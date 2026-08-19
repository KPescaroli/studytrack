import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../utils/AppError';
import { CreateStudySessionInput } from '../schemas/studySession.schema';
import { buildPaginationMeta } from '../utils/pagination';
import { startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from '../utils/dateRanges';

interface ListParams {
  page: number;
  limit: number;
  subjectId?: string;
  from?: string;
  to?: string;
}

export async function listStudySessions(userId: string, params: ListParams) {
  const where: Prisma.StudySessionWhereInput = { userId };
  if (params.subjectId) where.subjectId = params.subjectId;
  if (params.from || params.to) {
    where.date = {
      ...(params.from ? { gte: new Date(params.from) } : {}),
      ...(params.to ? { lte: new Date(params.to) } : {}),
    };
  }

  const [sessions, total] = await Promise.all([
    prisma.studySession.findMany({
      where,
      orderBy: { date: 'desc' },
      skip: (params.page - 1) * params.limit,
      take: params.limit,
      include: { subject: { select: { id: true, name: true, color: true } } },
    }),
    prisma.studySession.count({ where }),
  ]);

  return { data: sessions, meta: buildPaginationMeta(total, params) };
}

async function assertSubjectOwnership(userId: string, subjectId?: string | null) {
  if (!subjectId) return;
  const subject = await prisma.subject.findFirst({ where: { id: subjectId, userId } });
  if (!subject) {
    throw AppError.badRequest('Matéria informada não existe ou não pertence a você.');
  }
}

export async function createStudySession(userId: string, input: CreateStudySessionInput) {
  await assertSubjectOwnership(userId, input.subjectId);

  const session = await prisma.studySession.create({
    data: {
      userId,
      subjectId: input.subjectId ?? undefined,
      durationSec: input.durationSec,
      date: input.date ?? new Date(),
      notes: input.notes,
    },
    include: { subject: { select: { id: true, name: true, color: true } } },
  });

  return session;
}

export async function deleteStudySession(userId: string, sessionId: string) {
  const session = await prisma.studySession.findFirst({ where: { id: sessionId, userId } });
  if (!session) throw AppError.notFound('Sessão de estudo não encontrada.');
  await prisma.studySession.delete({ where: { id: sessionId } });
  return { success: true };
}

async function sumDuration(userId: string, gte: Date, lte: Date): Promise<number> {
  const result = await prisma.studySession.aggregate({
    where: { userId, date: { gte, lte } },
    _sum: { durationSec: true },
  });
  return result._sum.durationSec ?? 0;
}

export async function getStudyTotals(userId: string, now: Date = new Date()) {
  const [today, week, month, allTime] = await Promise.all([
    sumDuration(userId, startOfDay(now), endOfDay(now)),
    sumDuration(userId, startOfWeek(now), endOfWeek(now)),
    sumDuration(userId, startOfMonth(now), endOfMonth(now)),
    prisma.studySession.aggregate({ where: { userId }, _sum: { durationSec: true } }),
  ]);

  return {
    todaySec: today,
    weekSec: week,
    monthSec: month,
    totalSec: allTime._sum.durationSec ?? 0,
  };
}

export async function getHoursBySubject(userId: string) {
  const rows = await prisma.studySession.groupBy({
    by: ['subjectId'],
    where: { userId },
    _sum: { durationSec: true },
  });

  const subjectIds = rows
    .map((r: (typeof rows)[number]) => r.subjectId)
    .filter((id: string | null): id is string => Boolean(id));
  const subjects = await prisma.subject.findMany({
    where: { id: { in: subjectIds } },
    select: { id: true, name: true, color: true },
  });
  const subjectMap = new Map(subjects.map((s: (typeof subjects)[number]) => [s.id, s]));

  return rows
    .map((r: (typeof rows)[number]) => ({
      subject: r.subjectId ? subjectMap.get(r.subjectId) ?? null : null,
      durationSec: r._sum.durationSec ?? 0,
    }))
    .sort((a: { durationSec: number }, b: { durationSec: number }) => b.durationSec - a.durationSec);
}
