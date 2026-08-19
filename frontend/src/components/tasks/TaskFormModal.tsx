import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Subject, Task } from '../../types/models';

const schema = z.object({
  title: z.string().min(1, 'Informe o título da tarefa.').max(200),
  description: z.string().max(2000).optional(),
  subjectId: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
  status: z.enum(['PENDING', 'IN_PROGRESS', 'DONE']),
  dueDate: z.string().optional(),
  category: z.string().max(80).optional(),
});

export type TaskFormValues = z.infer<typeof schema>;

interface TaskFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: TaskFormValues) => void;
  isSubmitting: boolean;
  subjects: Subject[];
  initialData?: Task | null;
  defaultSubjectId?: string;
}

function toDateInputValue(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  return new Date(dateStr).toISOString().slice(0, 10);
}

export function TaskFormModal({ isOpen, onClose, onSubmit, isSubmitting, subjects, initialData, defaultSubjectId }: TaskFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { priority: 'MEDIUM', status: 'PENDING' },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: initialData?.title ?? '',
        description: initialData?.description ?? '',
        subjectId: initialData?.subject?.id ?? defaultSubjectId ?? '',
        priority: initialData?.priority ?? 'MEDIUM',
        status: initialData?.status ?? 'PENDING',
        dueDate: toDateInputValue(initialData?.dueDate),
        category: initialData?.category ?? '',
      });
    }
  }, [isOpen, initialData, defaultSubjectId, reset]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? 'Editar tarefa' : 'Nova tarefa'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input label="Título" placeholder="Ex: Resolver lista de exercícios" error={errors.title?.message} {...register('title')} />
        <Textarea label="Descrição (opcional)" placeholder="Detalhes da tarefa" error={errors.description?.message} {...register('description')} />

        <div className="grid grid-cols-2 gap-4">
          <Select label="Matéria" {...register('subjectId')}>
            <option value="">Sem matéria</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </Select>
          <Input label="Categoria (opcional)" placeholder="Ex: Exercícios" error={errors.category?.message} {...register('category')} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select label="Prioridade" {...register('priority')}>
            <option value="LOW">Baixa</option>
            <option value="MEDIUM">Média</option>
            <option value="HIGH">Alta</option>
          </Select>
          <Select label="Status" {...register('status')}>
            <option value="PENDING">Pendente</option>
            <option value="IN_PROGRESS">Em andamento</option>
            <option value="DONE">Concluída</option>
          </Select>
        </div>

        <Input label="Prazo (opcional)" type="date" error={errors.dueDate?.message} {...register('dueDate')} />

        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {initialData ? 'Salvar alterações' : 'Criar tarefa'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
