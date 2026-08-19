import { Clock, CheckCircle2, Flame, BookOpen } from 'lucide-react';
import { useStatistics } from '../../hooks/useDashboard';
import { StatCard } from '../../components/StatCard';
import { HoursPerDayChart } from '../../components/progress/HoursPerDayChart';
import { TasksPerWeekChart } from '../../components/progress/TasksPerWeekChart';
import { HoursBySubjectChart } from '../../components/progress/HoursBySubjectChart';
import { WeeklyEvolutionChart } from '../../components/progress/WeeklyEvolutionChart';
import { CardSkeleton, Skeleton } from '../../components/ui/LoadingState';
import { formatDuration } from '../../utils/format';

export function ProgressPage() {
  const { data, isLoading } = useStatistics();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary">Progresso</h1>
        <p className="mt-1 text-sm text-secondary">Estatísticas detalhadas sobre sua evolução nos estudos.</p>
      </div>

      {isLoading || !data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Horas totais" value={formatDuration(data.totals.totalSec)} icon={Clock} hint={`${formatDuration(data.totals.weekSec)} esta semana`} />
          <StatCard label="Taxa de conclusão" value={`${data.completionRate}%`} icon={CheckCircle2} hint={`${data.tasksDone}/${data.totalTasks} tarefas`} />
          <StatCard label="Sequência de estudos" value={`${data.streak.currentStreak} dias`} icon={Flame} hint={`Recorde: ${data.streak.longestStreak} dias`} />
          <StatCard label="Matéria mais estudada" value={data.mostStudiedSubject?.name ?? '—'} icon={BookOpen} hint={`${data.streak.daysStudied} dias com estudo`} />
        </div>
      )}

      {isLoading || !data ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-72 w-full rounded-xl" />
          <Skeleton className="h-72 w-full rounded-xl" />
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <HoursPerDayChart data={data.charts.hoursPerDay} />
          <TasksPerWeekChart data={data.charts.tasksPerWeek} />
          <HoursBySubjectChart data={data.charts.hoursBySubject} />
          <WeeklyEvolutionChart data={data.charts.weeklyEvolution} />
        </div>
      )}
    </div>
  );
}
