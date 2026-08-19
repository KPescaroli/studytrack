import { Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { Timer } from 'lucide-react';
import { StudySession } from '../../types/models';
import { formatDateTime, formatDuration } from '../../utils/format';

interface SessionsListProps {
  sessions: StudySession[];
  onDelete: (session: StudySession) => void;
}

export function SessionsList({ sessions, onDelete }: SessionsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sessões recentes</CardTitle>
      </CardHeader>
      {sessions.length === 0 ? (
        <div className="p-2 pb-5">
          <EmptyState icon={Timer} title="Nenhuma sessão registrada ainda." description="Use o timer acima ou registre uma sessão manualmente." />
        </div>
      ) : (
        <div>
          {sessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between gap-3 border-t border-default px-5 py-3 first:border-t-0">
              <div className="min-w-0">
                <p className="text-sm font-medium text-primary">{formatDuration(session.durationSec)}</p>
                <p className="truncate text-xs text-tertiary">
                  {session.subject ? `${session.subject.name} · ` : ''}
                  {formatDateTime(session.date)}
                </p>
                {session.notes && <p className="mt-0.5 truncate text-xs text-secondary">{session.notes}</p>}
              </div>
              <button
                onClick={() => onDelete(session)}
                className="shrink-0 rounded-md p-1.5 text-tertiary hover:bg-surface-raised hover:text-[rgb(var(--color-danger))]"
                aria-label="Excluir sessão"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
