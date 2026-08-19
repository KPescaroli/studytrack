import { Pencil, Trash2, Target } from 'lucide-react';
import { Card } from '../ui/Card';
import { ProgressBar } from '../ui/ProgressBar';
import { Goal } from '../../types/models';
import { formatDuration } from '../../utils/format';

interface GoalCardProps {
  goal: Goal;
  onEdit: () => void;
  onDelete: () => void;
}

export function GoalCard({ goal, onEdit, onDelete }: GoalCardProps) {
  const isHours = goal.type === 'HOURS';
  const currentLabel = isHours ? formatDuration(goal.progress.current * 60) : `${goal.progress.current} tarefas`;
  const targetLabel = isHours ? formatDuration(goal.target * 60) : `${goal.target} tarefas`;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
            <Target className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-primary">
              {isHours ? 'Meta de horas' : 'Meta de tarefas'}
            </p>
            <p className="text-xs text-tertiary">{goal.period === 'WEEKLY' ? 'Semanal' : 'Mensal'}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onEdit} className="rounded-md p-1.5 text-tertiary hover:bg-surface-raised hover:text-primary" aria-label="Editar meta">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button onClick={onDelete} className="rounded-md p-1.5 text-tertiary hover:bg-surface-raised hover:text-[rgb(var(--color-danger))]" aria-label="Excluir meta">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-end justify-between">
          <span className="text-lg font-semibold text-primary">{currentLabel}</span>
          <span className="text-sm text-secondary">de {targetLabel}</span>
        </div>
        <ProgressBar value={goal.progress.percentage} />
        <p className="mt-1.5 text-xs text-tertiary">{goal.progress.percentage}% concluído</p>
      </div>
    </Card>
  );
}
