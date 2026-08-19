import { z } from 'zod';

export const createStudySessionSchema = z.object({
  subjectId: z.string().uuid().optional().nullable(),
  durationSec: z.number().int('A duração precisa ser um número inteiro de segundos.').min(1, 'A sessão precisa durar pelo menos 1 segundo.').max(60 * 60 * 24, 'Sessão muito longa.'),
  date: z.coerce.date().optional(),
  notes: z.string().trim().max(1000).optional(),
});

export const studySessionIdParamSchema = z.object({
  id: z.string().uuid('Id de sessão inválido.'),
});

export const listStudySessionsQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  subjectId: z.string().uuid().optional(),
  from: z.string().optional(),
  to: z.string().optional(),
});

export type CreateStudySessionInput = z.infer<typeof createStudySessionSchema>;
