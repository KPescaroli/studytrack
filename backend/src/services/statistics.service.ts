import { prisma } from '../lib/prisma';
import { getStreak } from './streak.service';
import { getHoursBySubject, getStudyTotals } from './studySession.service';
import { daysAgo, startOfDay, endOfDay, startOfWeek, endOfWeek } from '../utils/dateRanges';

export async function getStatistics(userId: string) {
  const now = new Date();

  const [totals, streak, hoursBySubject, tasksDone, totalTasks, mostStudiedSubject] = await Promise.all([
    getStudyTotals(userId, now),
    getStreak(userId),
    getHoursBySubject(userId),
    prisma.task.count({ where: { userId, status: 'DONE' } }),
    prisma.task.count({ where: { userId } }),
    prisma.studySession.groupBy({
      by: ['subjectId'],
      where: { userId, subjectId: { not: null } },
      _sum: { durationSec: true },
      orderBy: { _sum: { durationSec: 'desc' } },
      take: 1,
    }),
  ]);

  let topSubject = null;
  if (mostStudiedSubject[0]?.subjectId) {
    topSubject = await prisma.subject.findUnique({ where: { id: mostStudiedSubject[0].subjectId } });
  }

  // 1. Hours studied per day, last 14 days
  const hoursPerDay = await Promise.all(
    Array.from({ length: 14 }).map(async (_, i) => {
      const day = daysAgo(13 - i, now);
      const sum = await prisma.studySession.aggregate({
        where: { userId, date: { gte: startOfDay(day), lte: endOfDay(day) } },
        _sum: { durationSec: true },
      });
      return { date: day.toISOString().slice(0, 10), seconds: sum._sum.durationSec ?? 0 };
    }),
  );

  // 2. Tasks completed per week, last 6 weeks
  const tasksPerWeek = await Promise.all(
    Array.from({ length: 6 }).map(async (_, i) => {
      const weekAnchor = daysAgo(7 * (5 - i), now);
      const gte = startOfWeek(weekAnchor);
      const lte = endOfWeek(weekAnchor);
      const count = await prisma.task.count({
        where: { userId, status: 'DONE', updatedAt: { gte, lte } },
      });
      return { weekStart: gte.toISOString().slice(0, 10), completed: count };
    }),
  );

  // 3. Distribution of hours by subject (already computed)
  // 4. Weekly evolution of total study minutes, last 8 weeks
  const weeklyEvolution = await Promise.all(
    Array.from({ length: 8 }).map(async (_, i) => {
      const weekAnchor = daysAgo(7 * (7 - i), now);
      const gte = startOfWeek(weekAnchor);
      const lte = endOfWeek(weekAnchor);
      const sum = await prisma.studySession.aggregate({
        where: { userId, date: { gte, lte } },
        _sum: { durationSec: true },
      });
      return { weekStart: gte.toISOString().slice(0, 10), minutes: Math.round((sum._sum.durationSec ?? 0) / 60) };
    }),
  );

  return {
    totals,
    streak,
    completionRate: totalTasks > 0 ? Math.round((tasksDone / totalTasks) * 100) : 0,
    tasksDone,
    totalTasks,
    mostStudiedSubject: topSubject,
    hoursBySubject,
    charts: {
      hoursPerDay,
      tasksPerWeek,
      hoursBySubject,
      weeklyEvolution,
    },
  };
}
