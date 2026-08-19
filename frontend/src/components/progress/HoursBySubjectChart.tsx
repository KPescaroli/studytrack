import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { PieChart as PieIcon } from 'lucide-react';
import { formatDuration } from '../../utils/format';
import { TaskSubjectRef } from '../../types/models';

interface Props {
  data: Array<{ subject: TaskSubjectRef | null; durationSec: number }>;
}

const FALLBACK_COLOR = '#9CA3AF';

export function HoursBySubjectChart({ data }: Props) {
  const chartData = data
    .filter((d) => d.durationSec > 0)
    .map((d) => ({
      name: d.subject?.name ?? 'Sem matéria',
      value: d.durationSec,
      color: d.subject?.color ?? FALLBACK_COLOR,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Distribuição de horas por matéria</CardTitle>
      </CardHeader>
      <CardBody>
        {chartData.length === 0 ? (
          <EmptyState icon={PieIcon} title="Sem dados suficientes ainda" description="Registre sessões de estudo para ver a distribuição." />
        ) : (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatDuration(value)}
                  contentStyle={{ backgroundColor: 'rgb(var(--color-surface-raised))', border: '1px solid rgb(var(--color-border))', borderRadius: 8, fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
