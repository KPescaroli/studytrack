import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, ListTodo, Flame, Plus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useDashboard } from '../../hooks/useDashboard';
import { StatCard } from '../../components/StatCard';
import { WeeklyChart } from '../../components/dashboard/WeeklyChart';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { CardSkeleton, Skeleton } from '../../components/ui/LoadingState';
import { formatDuration, priorityLabels, relativeDueLabel } from '../../utils/format';

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading } = useDashboard();
  const firstName = user?.name.split(' ')[0] ?? '';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary">
          {greeting()}, {firstName}.
        </h1>
        <p className="mt-1 text-sm text-secondary">
          {isLoading
            ? 'Carregando seu resumo…'
            : data && data.tasks.pending + data.tasks.inProgress > 0
              ? `Você tem ${data.tasks.pending + data.tasks.inProgress} tarefa${data.tasks.pending + data.tasks.inProgress > 1 ? 's' : ''} pendente${data.tasks.pending + data.tasks.inProgress > 1 ? 's' : ''}.`
              : 'Nenhuma tarefa pendente por aqui.'}
        </p>
      </div>

      {isLoading || !data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Horas esta semana" value={formatDuration(data.studyTotals.weekSec)} icon={Clock} hint={`${formatDuration(data.studyTotals.todaySec)} hoje`} />
          <StatCard label="Tarefas concluídas" value={String(data.tasks.done)} icon={CheckCircle2} hint={`${data.tasks.total} no total`} />
          <StatCard label="Tarefas pendentes" value={String(data.tasks.pending + data.tasks.inProgress)} icon={ListTodo} hint={data.tasks.overdue > 0 ? `${data.tasks.overdue} atrasada${data.tasks.overdue > 1 ? 's' : ''}` : 'Nenhuma atrasada'} />
          <StatCard label="Sequência de estudos" value={`${data.streak.currentStreak} dia${data.streak.currentStreak !== 1 ? 's' : ''}`} icon={Flame} hint={`Recorde: ${data.streak.longestStreak} dias`} />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {isLoading || !data ? <Skeleton className="h-72 w-full rounded-xl" /> : <WeeklyChart data={data.weeklyChart} />}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Progresso geral</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            {isLoading || !data ? (
              <Skeleton className="h-24 w-full" />
            ) : (
              <>
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-secondary">Tarefas concluídas</span>
                    <span className="font-medium text-primary">{data.tasks.overallProgress}%</span>
                  </div>
                  <ProgressBar value={data.tasks.overallProgress} />
                </div>

                {data.weeklyGoal ? (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="text-secondary">Meta semanal</span>
                      <span className="font-medium text-primary">{data.weeklyGoal.percentage}%</span>
                    </div>
                    <ProgressBar value={data.weeklyGoal.percentage} />
                    <p className="mt-1.5 text-xs text-tertiary">
                      {formatDuration(data.weeklyGoal.currentMinutes * 60)} de {formatDuration(data.weeklyGoal.targetMinutes * 60)}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-default p-3 text-center">
                    <p className="text-xs text-secondary">Você ainda não definiu uma meta semanal.</p>
                    <Link to="/goals" className="mt-1 inline-block text-xs font-medium text-accent hover:underline">
                      Criar meta
                    </Link>
                  </div>
                )}
              </>
            )}
          </CardBody>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Próximas tarefas</CardTitle>
            <Link to="/tasks" className="text-xs font-medium text-accent hover:underline">
              Ver todas
            </Link>
          </CardHeader>
          {isLoading || !data ? (
            <CardBody>
              <Skeleton className="h-32 w-full" />
            </CardBody>
          ) : data.upcomingTasks.length === 0 ? (
            <CardBody>
              <EmptyState icon={ListTodo} title="Nenhuma tarefa pendente" description="Aproveite para adiantar seus estudos." />
            </CardBody>
          ) : (
            <div>
              {data.upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between gap-3 border-t border-default px-5 py-3 first:border-t-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-primary">{task.title}</p>
                    {task.subject && <p className="text-xs text-tertiary">{task.subject.name}</p>}
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant="neutral">{priorityLabels[task.priority]}</Badge>
                    <span className="text-xs text-secondary">{relativeDueLabel(task.dueDate)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matérias</CardTitle>
            <Link to="/subjects" className="text-xs font-medium text-accent hover:underline">
              Ver todas
            </Link>
          </CardHeader>
          {isLoading || !data ? (
            <CardBody>
              <Skeleton className="h-32 w-full" />
            </CardBody>
          ) : data.subjects.length === 0 ? (
            <CardBody>
              <EmptyState
                icon={Plus}
                title="Nenhuma matéria cadastrada"
                description="Cadastre suas matérias para começar a organizar tarefas e sessões de estudo."
                action={
                  <Link to="/subjects" className="text-xs font-medium text-accent hover:underline">
                    + Nova matéria
                  </Link>
                }
              />
            </CardBody>
          ) : (
            <CardBody className="space-y-3">
              {data.subjects.map((subject) => (
                <div key={subject.id}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-primary">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: subject.color }} />
                      {subject.name}
                    </span>
                    <span className="text-xs text-secondary">{subject.progress}%</span>
                  </div>
                  <ProgressBar value={subject.progress} color={subject.color} />
                </div>
              ))}
            </CardBody>
          )}
        </Card>
      </div>
    </div>
  );
}
