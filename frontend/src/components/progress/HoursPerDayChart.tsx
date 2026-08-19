import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { formatDuration } from '../../utils/format';

interface Props {
  data: Array<{ date: string; seconds: number }>;
}

export function HoursPerDayChart({ data }: Props) {
  const chartData = data.map((d) => ({
    label: new Date(`${d.date}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
    minutes: Math.round(d.seconds / 60),
    seconds: d.seconds,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Horas estudadas por dia (14 dias)</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} interval={1} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} width={36} />
              <Tooltip
                formatter={(_v, _n, item) => [formatDuration(item.payload.seconds), 'Estudado']}
                contentStyle={{ backgroundColor: 'rgb(var(--color-surface-raised))', border: '1px solid rgb(var(--color-border))', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="minutes" fill="rgb(var(--color-accent))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
