import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ListTodo,
  BookOpen,
  Timer,
  CalendarDays,
  TrendingUp,
  Target,
  Settings,
  GraduationCap,
  X,
} from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tarefas', icon: ListTodo },
  { to: '/subjects', label: 'Matérias', icon: BookOpen },
  { to: '/study', label: 'Estudos', icon: Timer },
  { to: '/calendar', label: 'Calendário', icon: CalendarDays },
  { to: '/progress', label: 'Progresso', icon: TrendingUp },
  { to: '/goals', label: 'Metas', icon: Target },
  { to: '/settings', label: 'Configurações', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-default bg-surface transition-transform lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <a href="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-[rgb(var(--color-accent-contrast))]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-display text-base font-semibold text-primary">StudyTrack</span>
          </a>
          <button onClick={onClose} className="rounded-md p-1 text-tertiary hover:text-primary lg:hidden" aria-label="Fechar menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2 scrollbar-thin">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive ? 'bg-accent-soft text-accent' : 'text-secondary hover:bg-surface-raised hover:text-primary',
                )
              }
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-default p-4 text-xs text-tertiary">StudyTrack v1.0</div>
      </aside>
    </>
  );
}
