import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { getApiErrorMessage } from '../../lib/api';

const schema = z.object({
  email: z.string().min(1, 'Informe seu email.').email('Informe um email válido.'),
  password: z.string().min(1, 'Informe sua senha.'),
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      await login(values.email, values.password);
      const redirectTo = (location.state as { from?: string } | null)?.from ?? '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Não foi possível entrar. Verifique seus dados.'));
    }
  }

  return (
    <AuthLayout title="Entrar" subtitle="Acesse sua conta para continuar seus estudos.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input label="Email" type="email" placeholder="voce@email.com" autoComplete="email" error={errors.email?.message} {...register('email')} />
        <Input label="Senha" type="password" placeholder="••••••••" autoComplete="current-password" error={errors.password?.message} {...register('password')} />

        {serverError && <p className="text-sm text-[rgb(var(--color-danger))]">{serverError}</p>}

        <div className="flex items-center justify-end">
          <Link to="/forgot-password" className="text-sm font-medium text-accent hover:underline">
            Esqueceu a senha?
          </Link>
        </div>

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Entrar
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary">
        Ainda não tem conta?{' '}
        <Link to="/register" className="font-medium text-accent hover:underline">
          Criar conta
        </Link>
      </p>

      <div className="mt-5 rounded-lg bg-surface-raised p-3 text-xs text-tertiary">
        Conta de demonstração: <strong className="text-secondary">demo@studytrack.app</strong> / <strong className="text-secondary">StudyTrack123!</strong>
      </div>
    </AuthLayout>
  );
}
