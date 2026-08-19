import { z } from 'zod';

const priority = z.enum(['LOW', 'MEDIUM', 'HIGH']);
const status = z.enum(['PENDING', 'IN_PROGRESS', 'DONE']);

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'A tarefa precisa ter um título.').max(200),
  description: z.string().trim().max(2000).optional(),
  subjectId: z.string().uuid().optional().nullable(),
  priority: priority.optional(),
  status: status.optional(),
  dueDate: z.coerce.date().optional().nullable(),
  category: z.string().trim().max(80).optional(),
});

export const updateTaskSchema = createTaskSchema.partial();

export const taskIdParamSchema = z.object({
  id: z.string().uuid('Id de tarefa inválido.'),
});

export const listTasksQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'DONE', 'OVERDUE']).optional(),
  priority: priority.optional(),
  subjectId: z.string().uuid().optional(),
  search: z.string().trim().optional(),
  dueDate: z.string().optional(),
  dueDateFrom: z.string().optional(),
  dueDateTo: z.string().optional(),
  sortBy: z.enum(['dueDate', 'priority', 'createdAt', 'title']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
