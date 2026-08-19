import { ListTodo, BookOpen, Timer, TrendingUp, Target, CalendarDays } from 'lucide-react';

const FEATURES = [
  { icon: ListTodo, title: 'Tarefas com prioridade e prazo', description: 'Organize o que precisa ser feito por matéria, prioridade e data de entrega.' },
  { icon: BookOpen, title: 'Matérias com progresso real', description: 'Cada matéria mostra tarefas concluídas, horas estudadas e percentual de avanço.' },
  { icon: Timer, title: 'Timer de sessões de estudo', description: 'Inicie, pause e finalize sessões — a duração é salva automaticamente.' },
  { icon: CalendarDays, title: 'Calendário integrado', description: 'Veja tarefas, prazos e sessões de estudo organizados por dia, semana ou mês.' },
  { icon: TrendingUp, title: 'Estatísticas detalhadas', description: 'Gráficos de horas por dia, tarefas por semana e distribuição por matéria.' },
  { icon: Target, title: 'Metas semanais', description: 'Defina metas de horas ou tarefas concluídas e acompanhe o progresso.' },
];

export function Features() {
  return (
    <section id="funcionalidades" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">Tudo o que você precisa para estudar melhor</h2>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-default bg-surface p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <feature.icon className="h-4.5 w-4 h-4" />
            </span>
            <h3 className="mt-4 font-display text-sm font-semibold text-primary">{feature.title}</h3>
            <p className="mt-1.5 text-sm text-secondary">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
