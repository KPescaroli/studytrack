import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';
import * as authService from '../../services/auth.service';

const schema = z.object({
  name: z.string().min(2, 'Informe seu nome.'),
  email: z.string().min(1, 'Informe seu email.').email('Informe um email válido.'),
});

type FormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const { user, setUser } = useAuth();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name ?? '', email: user?.email ?? '' },
  });

  async function onSubmit(values: FormValues) {
    try {
      const updated = await authService.updateProfile(values);
      setUser(updated);
      showToast('Perfil atualizado.', 'success');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perfil</CardTitle>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
          <Input label="Nome" error={errors.name?.message} {...register('name')} />
          <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
          <div>
            <Button type="submit" isLoading={isSubmitting} disabled={!isDirty}>
              Salvar alterações
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
}
