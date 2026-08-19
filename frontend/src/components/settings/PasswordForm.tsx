import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';
import * as authService from '../../services/auth.service';

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Informe sua senha atual.'),
    newPassword: z
      .string()
      .min(8, 'A nova senha precisa ter pelo menos 8 caracteres.')
      .regex(/[a-z]/, 'Inclua uma letra minúscula.')
      .regex(/[A-Z]/, 'Inclua uma letra maiúscula.')
      .regex(/[0-9]/, 'Inclua um número.'),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmNewPassword'],
  });

type FormValues = z.infer<typeof schema>;

export function PasswordForm() {
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    try {
      await authService.changePassword(values);
      showToast('Senha alterada com sucesso.', 'success');
      reset();
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alterar senha</CardTitle>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Input label="Senha atual" type="password" error={errors.currentPassword?.message} {...register('currentPassword')} />
          <Input label="Nova senha" type="password" error={errors.newPassword?.message} {...register('newPassword')} />
          <Input label="Confirmar nova senha" type="password" error={errors.confirmNewPassword?.message} {...register('confirmNewPassword')} />
          <div>
            <Button type="submit" isLoading={isSubmitting}>
              Atualizar senha
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
