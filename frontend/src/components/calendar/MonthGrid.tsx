import clsx from 'clsx';
import { Task, StudySession } from '../../types/models';
import { getMonthGridDays, toISODate, isSameMonth, isToday, WEEKDAY_SHORT } from '../../utils/calendar';

interface MonthGridProps {
  year: number;
  month: number;
  tasksByDay: Map<string, Task[]>;
  sessionsByDay: Map<string, StudySession[]>;
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
}

export function MonthGrid({ year, month, tasksByDay, sessionsByDay, selectedDate, onSelectDate }: MonthGridProps) {
  const days = getMonthGridDays(year, month);

  return (
    <div className="overflow-hidden rounded-xl border border-default">
      <div className="grid grid-cols-7 border-b border-default bg-surface-raised text-center text-xs font-medium text-secondary">
        {WEEKDAY_SHORT.map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const iso = toISODate(day);
          const dayTasks = tasksByDay.get(iso) ?? [];
          const daySessions = sessionsByDay.get(iso) ?? [];
          const hasOverdue = dayTasks.some((t) => t.isOverdue);
          const inMonth = isSameMonth(day, year, month);

          return (
            <button
              key={iso}
              onClick={() => onSelectDate(iso)}
              className={clsx(
                'flex min-h-[76px] flex-col items-start gap-1 border-b border-r border-default p-2 text-left transition-colors last:border-r-0',
                !inMonth && 'bg-surface-raised/40 text-tertiary',
                selectedDate === iso && 'bg-accent-soft',
                'hover:bg-surface-raised',
              )}
            >
              <span
                className={clsx(
                  'flex h-6 w-6 items-center justify-center rounded-full text-xs',
                  isToday(day) ? 'bg-accent text-[rgb(var(--color-accent-contrast))]' : inMonth ? 'text-primary' : 'text-tertiary',
                )}
              >
                {day.getDate()}
              </span>
              <div className="flex flex-wrap gap-1">
                {dayTasks.slice(0, 3).map((task) => (
                  <span
                    key={task.id}
                    className={clsx(
                      'h-1.5 w-1.5 rounded-full',
                      task.status === 'DONE' ? 'bg-[rgb(var(--color-success))]' : hasOverdue ? 'bg-[rgb(var(--color-danger))]' : 'bg-accent',
                    )}
                  />
                ))}
                {daySessions.length > 0 && <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-warning))]" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
