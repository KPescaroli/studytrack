import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';
import { Button } from '../ui/Button';
import { Subject } from '../../types/models';

const schema = z.object({
  subjectId: z.string().optional(),
  hours: z.coerce.number().min(0).max(24),
  minutes: z.coerce.number().min(0).max(59),
  date: z.string().min(1, 'Informe a data.'),
  notes: z.string().max(1000).optional(),
});

export type ManualSessionFormValues = z.infer<typeof schema>;

interface ManualSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (durationSec: number, subjectId: string | null, date: string, notes?: string) => void;
  isSubmitting: boolean;
  subjects: Subject[];
}

export function ManualSessionModal({ isOpen, onClose, onSubmit, isSubmitting, subjects }: ManualSessionModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ManualSessionFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { hours: 1, minutes: 0, date: new Date().toISOString().slice(0, 10) },
  });

  function submit(values: ManualSessionFormValues) {
    const durationSec = values.hours * 3600 + values.minutes * 60;
    onSubmit(durationSec, values.subjectId || null, values.date, values.notes);
    reset({ hours: 1, minutes: 0, date: new Date().toISOString().slice(0, 10), notes: '', subjectId: '' });
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Registrar sessão manualmente">
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4" noValidate>
        <Select label="Matéria (opcional)" {...register('subjectId')}>
          <option value="">Sem matéria específica</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Horas" type="number" min={0} max={24} error={errors.hours?.message} {...register('hours')} />
          <Input label="Minutos" type="number" min={0} max={59} error={errors.minutes?.message} {...register('minutes')} />
        </div>

        <Input label="Data" type="date" error={errors.date?.message} {...register('date')} />
        <Textarea label="Observação (opcional)" placeholder="O que você estudou?" {...register('notes')} />

        <div className="mt-1 flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Registrar sessão
          </Button>
        </div>
      </form>
    </Modal>
  );
}
