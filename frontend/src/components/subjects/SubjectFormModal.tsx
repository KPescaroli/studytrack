import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { Subject } from '../../types/models';

const COLOR_OPTIONS = ['#177d6a', '#2563EB', '#9333EA', '#D97706', '#DC2626', '#0EA5E9', '#65A30D', '#DB2777'];

const schema = z.object({
  name: z.string().min(1, 'Informe o nome da matéria.').max(120),
  description: z.string().max(500).optional(),
  professor: z.string().max(120).optional(),
  color: z.string(),
});

export type SubjectFormValues = z.infer<typeof schema>;

interface SubjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: SubjectFormValues) => void;
  isSubmitting: boolean;
  initialData?: Subject | null;
}

export function SubjectFormModal({ isOpen, onClose, onSubmit, isSubmitting, initialData }: SubjectFormModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<SubjectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', description: '', professor: '', color: COLOR_OPTIONS[0] },
  });

  const selectedColor = watch('color');

  useEffect(() => {
    if (isOpen) {
      reset({
        name: initialData?.name ?? '',
        description: initialData?.description ?? '',
        professor: initialData?.professor ?? '',
        color: initialData?.color ?? COLOR_OPTIONS[0],
      });
    }
  }, [isOpen, initialData, reset]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Editar matéria' : 'Nova matéria'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input label="Nome" placeholder="Ex: Banco de Dados" error={errors.name?.message} {...register('name')} />
        <Input label="Professor (opcional)" placeholder="Ex: Prof. João" error={errors.professor?.message} {...register('professor')} />
        <Textarea label="Descrição (opcional)" placeholder="Sobre o que é essa matéria" error={errors.description?.message} {...register('description')} />

        <div>
          <span className="text-sm font-medium text-primary">Cor</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {COLOR_OPTIONS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setValue('color', color)}
                className="h-7 w-7 rounded-full ring-offset-2 ring-offset-[rgb(var(--color-surface-raised))] transition-shadow"
                style={{ backgroundColor: color, boxShadow: selectedColor === color ? `0 0 0 2px ${color}` : 'none' }}
                aria-label={`Selecionar cor ${color}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Salvar alterações' : 'Criar matéria'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
