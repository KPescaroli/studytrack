import { z } from 'zod';

export const createGoalSchema = z.object({
  type: z.enum(['HOURS', 'TASKS']),
  period: z.enum(['WEEKLY', 'MONTHLY']).optional(),
  target: z.number().int().min(1, 'A meta precisa ser maior que zero.'),
  startDate: z.coerce.date().optional(),
});

export const updateGoalSchema = createGoalSchema.partial();

export const goalIdParamSchema = z.object({
  id: z.string().uuid('Id de meta inválido.'),
});

export type CreateGoalInput = z.infer<typeof createGoalSchema>;
export type UpdateGoalInput = z.infer<typeof updateGoalSchema>;
