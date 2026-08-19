import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { getApiErrorMessage } from '../../lib/api';
import * as authService from '../../services/auth.service';

const schema = z.object({
  email: z.string().min(1, 'Informe seu email.').email('Informe um email válido.'),
});

type FormValues = z.infer<typeof schema>;

export function ForgotPasswordPage() {
  const [sent, setSent] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      const result = await authService.forgotPassword(values.email);
      setSent(result.message);
    } catch (error) {
      setServerError(getApiErrorMessage(error));
    }
  }

  if (sent) {
    return (
      <AuthLayout title="Verifique seu email" subtitle="">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
            <MailCheck className="h-5 w-5" />
          </span>
          <p className="text-sm text-secondary">{sent}</p>
          <Link to="/login" className="mt-2 text-sm font-medium text-accent hover:underline">
            Voltar para o login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Recuperar senha" subtitle="Informe seu email para receber instruções de redefinição.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input label="Email" type="email" placeholder="voce@email.com" autoComplete="email" error={errors.email?.message} {...register('email')} />

        {serverError && <p className="text-sm text-[rgb(var(--color-danger))]">{serverError}</p>}

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Enviar instruções
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary">
        Lembrou a senha?{' '}
        <Link to="/login" className="font-medium text-accent hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
