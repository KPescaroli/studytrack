import { prisma } from '../lib/prisma';
import { getStudyTotals } from './studySession.service';
import { getStreak } from './streak.service';
import { startOfWeek, endOfWeek, daysAgo, startOfDay, endOfDay } from '../utils/dateRanges';

export async function getDashboard(userId: string) {
  const now = new Date();

  const [
    totals,
    streak,
    tasksDone,
    tasksPending,
    tasksInProgress,
    tasksOverdue,
    totalTasks,
    subjectsCount,
    upcomingTasks,
    weeklyGoal,
    subjects,
    dailyHours,
  ] = await Promise.all([
    getStudyTotals(userId, now),
    getStreak(userId),
    prisma.task.count({ where: { userId, status: 'DONE' } }),
    prisma.task.count({ where: { userId, status: 'PENDING' } }),
    prisma.task.count({ where: { userId, status: 'IN_PROGRESS' } }),
    prisma.task.count({ where: { userId, status: { not: 'DONE' }, dueDate: { lt: now } } }),
    prisma.task.count({ where: { userId } }),
    prisma.subject.count({ where: { userId } }),
    prisma.task.findMany({
      where: { userId, status: { not: 'DONE' }, dueDate: { gte: now } },
      orderBy: { dueDate: 'asc' },
      take: 5,
      include: { subject: { select: { id: true, name: true, color: true } } },
    }),
    prisma.goal.findFirst({
      where: { userId, period: 'WEEKLY', type: 'HOURS' },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.subject.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 6 }),
    // last 7 days of study, for the small dashboard chart
    Promise.all(
      Array.from({ length: 7 }).map(async (_, i) => {
        const day = daysAgo(6 - i, now);
        const sum = await prisma.studySession.aggregate({
          where: { userId, date: { gte: startOfDay(day), lte: endOfDay(day) } },
          _sum: { durationSec: true },
        });
        return { date: day.toISOString().slice(0, 10), seconds: sum._sum.durationSec ?? 0 };
      }),
    ),
  ]);

  let weeklyGoalProgress: null | { targetMinutes: number; currentMinutes: number; percentage: number } = null;
  if (weeklyGoal) {
    const weekTotal = await prisma.studySession.aggregate({
      where: { userId, date: { gte: startOfWeek(now), lte: endOfWeek(now) } },
      _sum: { durationSec: true },
    });
    const currentMinutes = Math.round((weekTotal._sum.durationSec ?? 0) / 60);
    weeklyGoalProgress = {
      targetMinutes: weeklyGoal.target,
      currentMinutes,
      percentage: weeklyGoal.target > 0 ? Math.min(100, Math.round((currentMinutes / weeklyGoal.target) * 100)) : 0,
    };
  }

  const subjectsWithProgress = await Promise.all(
    subjects.map(async (subject: (typeof subjects)[number]) => {
      const [total, done] = await Promise.all([
        prisma.task.count({ where: { userId, subjectId: subject.id } }),
        prisma.task.count({ where: { userId, subjectId: subject.id, status: 'DONE' } }),
      ]);
      return {
        id: subject.id,
        name: subject.name,
        color: subject.color,
        progress: total > 0 ? Math.round((done / total) * 100) : 0,
      };
    }),
  );

  return {
    studyTotals: totals,
    streak,
    tasks: {
      done: tasksDone,
      pending: tasksPending,
      inProgress: tasksInProgress,
      overdue: tasksOverdue,
      total: totalTasks,
      overallProgress: totalTasks > 0 ? Math.round((tasksDone / totalTasks) * 100) : 0,
    },
    subjectsCount,
    subjects: subjectsWithProgress,
    upcomingTasks,
    weeklyGoal: weeklyGoalProgress,
    weeklyChart: dailyHours,
  };
}
