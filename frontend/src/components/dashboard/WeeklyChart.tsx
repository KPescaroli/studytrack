import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { formatDuration } from '../../utils/format';

interface WeeklyChartProps {
  data: Array<{ date: string; seconds: number }>;
}

const WEEKDAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function WeeklyChart({ data }: WeeklyChartProps) {
  const chartData = data.map((d) => ({
    label: WEEKDAY_LABELS[new Date(`${d.date}T12:00:00`).getDay()],
    minutes: Math.round(d.seconds / 60),
    seconds: d.seconds,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Estudo nos últimos 7 dias</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--color-accent))" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="rgb(var(--color-accent))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: 'rgb(var(--color-text-secondary))' }} axisLine={false} tickLine={false} width={36} />
              <Tooltip
                formatter={(_value, _name, item) => [formatDuration(item.payload.seconds), 'Estudado']}
                contentStyle={{
                  backgroundColor: 'rgb(var(--color-surface-raised))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="minutes" stroke="rgb(var(--color-accent))" strokeWidth={2} fill="url(#colorMinutes)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  );
}
