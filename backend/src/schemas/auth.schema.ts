import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'O nome precisa ter pelo menos 2 caracteres.').max(120),
  email: z.string().trim().toLowerCase().email('Informe um email válido.'),
  password: z
    .string()
    .min(8, 'A senha precisa ter pelo menos 8 caracteres.')
    .max(72, 'A senha pode ter no máximo 72 caracteres.')
    .regex(/[a-z]/, 'A senha precisa conter ao menos uma letra minúscula.')
    .regex(/[A-Z]/, 'A senha precisa conter ao menos uma letra maiúscula.')
    .regex(/[0-9]/, 'A senha precisa conter ao menos um número.'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem.',
  path: ['confirmPassword'],
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Informe um email válido.'),
  password: z.string().min(1, 'Informe sua senha.'),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  email: z.string().trim().toLowerCase().email().optional(),
  theme: z.enum(['light', 'dark', 'system']).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Informe sua senha atual.'),
  newPassword: z
    .string()
    .min(8, 'A nova senha precisa ter pelo menos 8 caracteres.')
    .regex(/[a-z]/, 'A nova senha precisa conter ao menos uma letra minúscula.')
    .regex(/[A-Z]/, 'A nova senha precisa conter ao menos uma letra maiúscula.')
    .regex(/[0-9]/, 'A nova senha precisa conter ao menos um número.'),
  confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: 'As senhas não coincidem.',
  path: ['confirmNewPassword'],
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Informe um email válido.'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
