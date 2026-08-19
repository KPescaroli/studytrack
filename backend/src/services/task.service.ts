import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../utils/AppError';
import { CreateTaskInput, UpdateTaskInput } from '../schemas/task.schema';
import { buildPaginationMeta } from '../utils/pagination';

interface ListTasksParams {
  page: number;
  limit: number;
  status?: 'PENDING' | 'IN_PROGRESS' | 'DONE' | 'OVERDUE';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  subjectId?: string;
  search?: string;
  dueDate?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  sortBy?: 'dueDate' | 'priority' | 'createdAt' | 'title';
  sortOrder?: 'asc' | 'desc';
}

async function assertOwnership(userId: string, taskId: string) {
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) {
    throw AppError.notFound('Tarefa não encontrada.');
  }
  return task;
}

function isOverdue(task: { dueDate: Date | null; status: string }): boolean {
  if (!task.dueDate || task.status === 'DONE') return false;
  return task.dueDate.getTime() < Date.now();
}

function withComputed<T extends { dueDate: Date | null; status: string }>(task: T) {
  return { ...task, isOverdue: isOverdue(task) };
}

export async function listTasks(userId: string, params: ListTasksParams) {
  const where: Prisma.TaskWhereInput = { userId };

  if (params.subjectId) where.subjectId = params.subjectId;
  if (params.priority) where.priority = params.priority;
  if (params.search) {
    where.title = { contains: params.search, mode: 'insensitive' };
  }
  if (params.dueDate) {
    const day = new Date(params.dueDate);
    const start = new Date(day.setHours(0, 0, 0, 0));
    const end = new Date(day.setHours(23, 59, 59, 999));
    where.dueDate = { gte: start, lte: end };
  } else if (params.dueDateFrom || params.dueDateTo) {
    where.dueDate = {
      ...(params.dueDateFrom ? { gte: new Date(params.dueDateFrom) } : {}),
      ...(params.dueDateTo ? { lte: new Date(params.dueDateTo) } : {}),
    };
  }

  if (params.status === 'OVERDUE') {
    where.status = { not: 'DONE' };
    where.dueDate = { lt: new Date() };
  } else if (params.status) {
    where.status = params.status;
  }

  const orderBy: Prisma.TaskOrderByWithRelationInput = params.sortBy
    ? { [params.sortBy]: params.sortOrder ?? 'asc' }
    : { createdAt: 'desc' };

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy,
      skip: (params.page - 1) * params.limit,
      take: params.limit,
      include: { subject: { select: { id: true, name: true, color: true } } },
    }),
    prisma.task.count({ where }),
  ]);

  return {
    data: tasks.map(withComputed),
    meta: buildPaginationMeta(total, params),
  };
}

export async function getTask(userId: string, taskId: string) {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId },
    include: { subject: { select: { id: true, name: true, color: true } } },
  });
  if (!task) throw AppError.notFound('Tarefa não encontrada.');
  return withComputed(task);
}

async function assertSubjectOwnership(userId: string, subjectId?: string | null) {
  if (!subjectId) return;
  const subject = await prisma.subject.findFirst({ where: { id: subjectId, userId } });
  if (!subject) {
    throw AppError.badRequest('Matéria informada não existe ou não pertence a você.');
  }
}

export async function createTask(userId: string, input: CreateTaskInput) {
  await assertSubjectOwnership(userId, input.subjectId);

  const task = await prisma.task.create({
    data: {
      title: input.title,
      description: input.description,
      priority: input.priority ?? 'MEDIUM',
      status: input.status ?? 'PENDING',
      dueDate: input.dueDate ?? undefined,
      category: input.category,
      subjectId: input.subjectId ?? undefined,
      userId,
    },
    include: { subject: { select: { id: true, name: true, color: true } } },
  });

  return withComputed(task);
}

export async function updateTask(userId: string, taskId: string, input: UpdateTaskInput) {
  await assertOwnership(userId, taskId);
  if (input.subjectId !== undefined) {
    await assertSubjectOwnership(userId, input.subjectId);
  }

  const task = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...input,
      subjectId: input.subjectId === null ? null : input.subjectId,
    },
    include: { subject: { select: { id: true, name: true, color: true } } },
  });

  return withComputed(task);
}

export async function completeTask(userId: string, taskId: string) {
  await assertOwnership(userId, taskId);
  const task = await prisma.task.update({
    where: { id: taskId },
    data: { status: 'DONE' },
    include: { subject: { select: { id: true, name: true, color: true } } },
  });
  return withComputed(task);
}

export async function deleteTask(userId: string, taskId: string) {
  await assertOwnership(userId, taskId);
  await prisma.task.delete({ where: { id: taskId } });
  return { success: true };
}
