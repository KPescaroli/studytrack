import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { formatDuration } from '../../utils/format';

interface Props {
  data: Array<{ weekStart: string; minutes: number }>;
}

export function WeeklyEvolutionChart({ data }: Props) {
  const chartData = data.map((d) => ({
    label: new Date(`${d.weekStart}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    minutes: d.minutes,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Evolução semanal</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} width={36} />
              <Tooltip
                formatter={(value: number) => formatDuration(value * 60)}
                contentStyle={{ backgroundColor: 'rgb(var(--color-surface-raised))', border: '1px solid rgb(var(--color-border))', borderRadius: 8, fontSize: 12 }}
              />
              <Line type="monotone" dataKey="minutes" stroke="rgb(var(--color-accent))" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
