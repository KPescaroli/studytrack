export function DashboardPreview() {
  return (
    <section className="border-y border-default bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">Um painel que mostra o que importa</h2>
          <p className="mt-3 text-secondary">Horas estudadas, tarefas pendentes e seu progresso — tudo em uma tela, sem ruído.</p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-default bg-app shadow-card">
          <div className="flex items-center gap-1.5 border-b border-default px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[rgb(var(--color-danger))]/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgb(var(--color-warning))]/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgb(var(--color-success))]/50" />
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-3">
            {[
              { label: 'Horas esta semana', value: '7h 30min' },
              { label: 'Tarefas concluídas', value: '18' },
              { label: 'Sequência de estudos', value: '5 dias' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-default bg-surface p-4">
                <p className="text-xs text-secondary">{stat.label}</p>
                <p className="mt-2 font-display text-xl font-semibold text-primary">{stat.value}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 px-5 pb-5">
            {[
              { name: 'Banco de Dados', value: 80 },
              { name: 'Programação', value: 62 },
              { name: 'Estrutura de Dados', value: 45 },
            ].map((subject) => (
              <div key={subject.name} className="flex items-center gap-3 rounded-lg border border-default bg-surface p-3">
                <span className="flex-1 text-sm text-primary">{subject.name}</span>
                <div className="h-1.5 w-28 overflow-hidden rounded-full bg-surface-raised">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${subject.value}%` }} />
                </div>
                <span className="w-9 text-right text-xs text-secondary">{subject.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
