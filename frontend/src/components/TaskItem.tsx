import { Check, Trash2, Pencil, Clock } from 'lucide-react';
import clsx from 'clsx';
import { Task } from '../types/models';
import { Badge } from './ui/Badge';
import { priorityLabels, relativeDueLabel } from '../utils/format';

interface TaskItemProps {
  task: Task;
  onComplete: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const priorityVariant: Record<string, 'neutral' | 'warning' | 'danger'> = {
  LOW: 'neutral',
  MEDIUM: 'warning',
  HIGH: 'danger',
};

export function TaskItem({ task, onComplete, onEdit, onDelete }: TaskItemProps) {
  const isDone = task.status === 'DONE';

  return (
    <div className="flex items-start gap-3 border-b border-default px-4 py-3.5 last:border-0 sm:px-5">
      <button
        onClick={onComplete}
        disabled={isDone}
        aria-label={isDone ? 'Tarefa concluída' : 'Marcar como concluída'}
        className={clsx(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
          isDone ? 'border-accent bg-accent text-[rgb(var(--color-accent-contrast))]' : 'border-strong hover:border-accent',
        )}
      >
        {isDone && <Check className="h-3 w-3" />}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className={clsx('text-sm font-medium', isDone ? 'text-tertiary line-through' : 'text-primary')}>{task.title}</p>
          {task.isOverdue && !isDone && <Badge variant="danger">Atrasada</Badge>}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary">
          {task.subject && (
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: task.subject.color }} />
              {task.subject.name}
            </span>
          )}
          {task.dueDate && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {relativeDueLabel(task.dueDate)}
            </span>
          )}
          <Badge variant={priorityVariant[task.priority]}>{priorityLabels[task.priority]}</Badge>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button onClick={onEdit} className="rounded-md p-1.5 text-tertiary hover:bg-surface-raised hover:text-primary" aria-label="Editar tarefa">
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button onClick={onDelete} className="rounded-md p-1.5 text-tertiary hover:bg-surface-raised hover:text-[rgb(var(--color-danger))]" aria-label="Excluir tarefa">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
