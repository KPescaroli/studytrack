import { prisma } from '../lib/prisma';
import { AppError } from '../utils/AppError';
import { CreateGoalInput, UpdateGoalInput } from '../schemas/goal.schema';
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth } from '../utils/dateRanges';

async function computeProgress(userId: string, goal: {
  id: string; type: string; period: string; target: number;
}) {
  const now = new Date();
  const [gte, lte] = goal.period === 'WEEKLY'
    ? [startOfWeek(now), endOfWeek(now)]
    : [startOfMonth(now), endOfMonth(now)];

  let current = 0;

  if (goal.type === 'HOURS') {
    const result = await prisma.studySession.aggregate({
      where: { userId, date: { gte, lte } },
      _sum: { durationSec: true },
    });
    current = Math.round((result._sum.durationSec ?? 0) / 60); // minutes
  } else {
    current = await prisma.task.count({
      where: { userId, status: 'DONE', updatedAt: { gte, lte } },
    });
  }

  const percentage = goal.target > 0 ? Math.min(100, Math.round((current / goal.target) * 100)) : 0;

  return {
    current,
    target: goal.target,
    remaining: Math.max(0, goal.target - current),
    percentage,
    periodEnd: lte,
  };
}

export async function listGoals(userId: string) {
  const goals = await prisma.goal.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  return Promise.all(
    goals.map(async (goal: (typeof goals)[number]) => ({ ...goal, progress: await computeProgress(userId, goal) })),
  );
}

export async function createGoal(userId: string, input: CreateGoalInput) {
  const goal = await prisma.goal.create({
    data: {
      userId,
      type: input.type,
      period: input.period ?? 'WEEKLY',
      target: input.target,
      startDate: input.startDate ?? new Date(),
    },
  });
  return { ...goal, progress: await computeProgress(userId, goal) };
}

async function assertOwnership(userId: string, goalId: string) {
  const goal = await prisma.goal.findFirst({ where: { id: goalId, userId } });
  if (!goal) throw AppError.notFound('Meta não encontrada.');
  return goal;
}

export async function updateGoal(userId: string, goalId: string, input: UpdateGoalInput) {
  await assertOwnership(userId, goalId);
  const goal = await prisma.goal.update({ where: { id: goalId }, data: input });
  return { ...goal, progress: await computeProgress(userId, goal) };
}

export async function deleteGoal(userId: string, goalId: string) {
  await assertOwnership(userId, goalId);
  await prisma.goal.delete({ where: { id: goalId } });
  return { success: true };
}
