import { Link } from 'react-router-dom';
import { MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Card } from './ui/Card';
import { ProgressBar } from './ui/ProgressBar';
import { Subject } from '../types/models';
import { formatDuration } from '../utils/format';

interface SubjectCardProps {
  subject: Subject;
  onEdit: () => void;
  onDelete: () => void;
}

export function SubjectCard({ subject, onEdit, onDelete }: SubjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: subject.color }} />
          <Link to={`/tasks?subjectId=${subject.id}`} className="font-display text-sm font-semibold text-primary hover:text-accent">
            {subject.name}
          </Link>
        </div>
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-md p-1 text-tertiary hover:bg-surface-raised hover:text-primary"
            aria-label="Mais opções"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 w-36 rounded-lg border border-default bg-surface-raised p-1 shadow-card">
              <button
                onClick={() => { setMenuOpen(false); onEdit(); }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-secondary hover:bg-surface hover:text-primary"
              >
                <Pencil className="h-3.5 w-3.5" /> Editar
              </button>
              <button
                onClick={() => { setMenuOpen(false); onDelete(); }}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-[rgb(var(--color-danger))] hover:bg-surface"
              >
                <Trash2 className="h-3.5 w-3.5" /> Excluir
              </button>
            </div>
          )}
        </div>
      </div>

      {subject.professor && <p className="mt-1 text-xs text-tertiary">{subject.professor}</p>}

      <div className="mt-4 flex items-center justify-between text-xs text-secondary">
        <span>{subject.stats.progress}% concluído</span>
        <span>
          {subject.stats.completedTasks}/{subject.stats.totalTasks} tarefas
        </span>
      </div>
      <ProgressBar value={subject.stats.progress} color={subject.color} className="mt-2" />

      <p className="mt-3 text-xs text-tertiary">{formatDuration(subject.stats.studiedSeconds)} estudadas</p>
    </Card>
  );
}
