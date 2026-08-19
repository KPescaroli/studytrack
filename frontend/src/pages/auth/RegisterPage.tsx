import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../layouts/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { getApiErrorMessage } from '../../lib/api';

const schema = z
  .object({
    name: z.string().min(2, 'Informe seu nome completo.'),
    email: z.string().min(1, 'Informe seu email.').email('Informe um email válido.'),
    password: z
      .string()
      .min(8, 'A senha precisa ter pelo menos 8 caracteres.')
      .regex(/[a-z]/, 'Inclua uma letra minúscula.')
      .regex(/[A-Z]/, 'Inclua uma letra maiúscula.')
      .regex(/[0-9]/, 'Inclua um número.'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem.',
    path: ['confirmPassword'],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      await registerUser(values.name, values.email, values.password, values.confirmPassword);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Não foi possível criar sua conta.'));
    }
  }

  return (
    <AuthLayout title="Criar conta" subtitle="Comece a organizar seus estudos em minutos.">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input label="Nome" placeholder="Seu nome completo" autoComplete="name" error={errors.name?.message} {...register('name')} />
        <Input label="Email" type="email" placeholder="voce@email.com" autoComplete="email" error={errors.email?.message} {...register('email')} />
        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          hint="Mínimo de 8 caracteres, com letra maiúscula, minúscula e número."
          error={errors.password?.message}
          {...register('password')}
        />
        <Input
          label="Confirmar senha"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        {serverError && <p className="text-sm text-[rgb(var(--color-danger))]">{serverError}</p>}

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Criar conta
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-secondary">
        Já tem uma conta?{' '}
        <Link to="/login" className="font-medium text-accent hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
