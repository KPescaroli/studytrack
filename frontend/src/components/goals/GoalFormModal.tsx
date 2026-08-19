import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Goal } from '../../types/models';

const schema = z.object({
  type: z.enum(['HOURS', 'TASKS']),
  period: z.enum(['WEEKLY', 'MONTHLY']),
  targetValue: z.coerce.number().min(1, 'Informe um valor maior que zero.'),
});

export type GoalFormValues = z.infer<typeof schema>;

interface GoalFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: GoalFormValues) => void;
  isSubmitting: boolean;
  initialData?: Goal | null;
}

export function GoalFormModal({ isOpen, onClose, onSubmit, isSubmitting, initialData }: GoalFormModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'HOURS', period: 'WEEKLY', targetValue: 10 },
  });

  const type = watch('type');

  useEffect(() => {
    if (isOpen) {
      reset({
        type: initialData?.type ?? 'HOURS',
        period: initialData?.period ?? 'WEEKLY',
        targetValue: initialData ? (initialData.type === 'HOURS' ? initialData.target / 60 : initialData.target) : 10,
      });
    }
  }, [isOpen, initialData, reset]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Editar meta' : 'Nova meta'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Select label="Tipo de meta" {...register('type')}>
          <option value="HOURS">Horas de estudo</option>
          <option value="TASKS">Tarefas concluídas</option>
        </Select>

        <Select label="Período" {...register('period')}>
          <option value="WEEKLY">Semanal</option>
          <option value="MONTHLY">Mensal</option>
        </Select>

        <Input
          label={type === 'HOURS' ? 'Meta (em horas)' : 'Meta (número de tarefas)'}
          type="number"
          min={1}
          step={type === 'HOURS' ? 0.5 : 1}
          error={errors.targetValue?.message}
          {...register('targetValue')}
        />

        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Salvar alterações' : 'Criar meta'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
