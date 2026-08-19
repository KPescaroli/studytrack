import { z } from 'zod';

const hexColor = z
  .string()
  .regex(/^#([0-9A-Fa-f]{6})$/, 'Informe uma cor hexadecimal válida, ex: #0F766E.');

export const createSubjectSchema = z.object({
  name: z.string().trim().min(1, 'A matéria precisa ter um nome.').max(120),
  description: z.string().trim().max(500).optional(),
  professor: z.string().trim().max(120).optional(),
  color: hexColor.optional(),
});

export const updateSubjectSchema = createSubjectSchema.partial();

export const subjectIdParamSchema = z.object({
  id: z.string().uuid('Id de matéria inválido.'),
});

export const listSubjectsQuerySchema = z.object({
  search: z.string().trim().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
});

export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type UpdateSubjectInput = z.infer<typeof updateSubjectSchema>;
