import { CalendarDays, Clock, ListTodo } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { EmptyState } from '../ui/EmptyState';
import { Task, StudySession } from '../../types/models';
import { formatDuration, formatFullDate, priorityLabels, statusLabels } from '../../utils/format';

interface DayDetailsProps {
  isoDate: string;
  tasks: Task[];
  sessions: StudySession[];
}

export function DayDetails({ isoDate, tasks, sessions }: DayDetailsProps) {
  const hasContent = tasks.length > 0 || sessions.length > 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-tertiary" />
          {formatFullDate(`${isoDate}T12:00:00`)}
        </CardTitle>
      </CardHeader>
      <CardBody className="space-y-4">
        {!hasContent && <EmptyState icon={CalendarDays} title="Nada por aqui" description="Nenhuma tarefa ou sessão de estudo nesse dia." />}

        {tasks.length > 0 && (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-tertiary">
              <ListTodo className="h-3.5 w-3.5" /> Tarefas
            </p>
            <div className="space-y-2">
              {tasks.map((task) => (
                <div key={task.id} className="rounded-lg border border-default p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-primary">{task.title}</p>
                    <Badge variant={task.status === 'DONE' ? 'success' : task.isOverdue ? 'danger' : 'neutral'}>
                      {task.isOverdue && task.status !== 'DONE' ? 'Atrasada' : statusLabels[task.status]}
                    </Badge>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-secondary">
                    {task.subject && <span>{task.subject.name}</span>}
                    <span>· {priorityLabels[task.priority]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {sessions.length > 0 && (
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-tertiary">
              <Clock className="h-3.5 w-3.5" /> Sessões de estudo
            </p>
            <div className="space-y-2">
              {sessions.map((session) => (
                <div key={session.id} className="rounded-lg border border-default p-3">
                  <p className="text-sm font-medium text-primary">{formatDuration(session.durationSec)}</p>
                  <p className="text-xs text-secondary">{session.subject?.name ?? 'Sem matéria'}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
