import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';

interface Props {
  data: Array<{ weekStart: string; completed: number }>;
}

export function TasksPerWeekChart({ data }: Props) {
  const chartData = data.map((d) => ({
    label: new Date(`${d.weekStart}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    completed: d.completed,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tarefas concluídas por semana</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: 'rgb(var(--color-surface-raised))', border: '1px solid rgb(var(--color-border))', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="completed" name="Concluídas" fill="rgb(var(--color-accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
