import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { MonthGrid } from '../../components/calendar/MonthGrid';
import { DayDetails } from '../../components/calendar/DayDetails';
import { useTasks } from '../../hooks/useTasks';
import { useStudySessions } from '../../hooks/useStudySessions';
import { Task, StudySession } from '../../types/models';
import { toISODate, MONTH_NAMES } from '../../utils/calendar';

function groupByDueDate(tasks: Task[]): Map<string, Task[]> {
  const map = new Map<string, Task[]>();
  for (const task of tasks) {
    if (!task.dueDate) continue;
    const key = toISODate(new Date(task.dueDate));
    map.set(key, [...(map.get(key) ?? []), task]);
  }
  return map;
}

function groupBySessionDate(sessions: StudySession[]): Map<string, StudySession[]> {
  const map = new Map<string, StudySession[]>();
  for (const session of sessions) {
    const key = toISODate(new Date(session.date));
    map.set(key, [...(map.get(key) ?? []), session]);
  }
  return map;
}

export function CalendarPage() {
  const [cursor, setCursor] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => toISODate(new Date()));

  const year = cursor.getFullYear();
  const month = cursor.getMonth();

  const rangeFrom = useMemo(() => new Date(year, month, 1).toISOString(), [year, month]);
  const rangeTo = useMemo(() => new Date(year, month + 1, 0, 23, 59, 59).toISOString(), [year, month]);

  const { data: tasksData } = useTasks({ limit: 100, dueDateFrom: rangeFrom, dueDateTo: rangeTo });
  const { data: sessionsData } = useStudySessions({ limit: 100, from: rangeFrom, to: rangeTo });

  const tasksByDay = useMemo(() => groupByDueDate(tasksData?.data ?? []), [tasksData]);
  const sessionsByDay = useMemo(() => groupBySessionDate(sessionsData?.data ?? []), [sessionsData]);

  function goToPreviousMonth() {
    setCursor(new Date(year, month - 1, 1));
  }
  function goToNextMonth() {
    setCursor(new Date(year, month + 1, 1));
  }
  function goToToday() {
    const today = new Date();
    setCursor(today);
    setSelectedDate(toISODate(today));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary">Calendário</h1>
          <p className="mt-1 text-sm text-secondary">Veja tarefas, prazos e sessões de estudo organizados por dia.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={goToToday}>
            Hoje
          </Button>
          <Button variant="outline" size="sm" onClick={goToPreviousMonth} aria-label="Mês anterior">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="w-36 text-center text-sm font-medium text-primary">
            {MONTH_NAMES[month]} {year}
          </span>
          <Button variant="outline" size="sm" onClick={goToNextMonth} aria-label="Próximo mês">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MonthGrid
            year={year}
            month={month}
            tasksByDay={tasksByDay}
            sessionsByDay={sessionsByDay}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-secondary">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Tarefa pendente
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-danger))]" /> Atrasada
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-success))]" /> Concluída
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--color-warning))]" /> Sessão de estudo
            </span>
          </div>
        </div>

        <DayDetails isoDate={selectedDate} tasks={tasksByDay.get(selectedDate) ?? []} sessions={sessionsByDay.get(selectedDate) ?? []} />
      </div>
    </div>
  );
}
