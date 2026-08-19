import { LucideIcon } from 'lucide-react';
import { Card } from './ui/Card';
import clsx from 'clsx';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
  trend?: { value: string; positive?: boolean };
}

export function StatCard({ label, value, icon: Icon, hint, trend }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm text-secondary">{label}</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold text-primary">{value}</p>
      {(hint || trend) && (
        <p className="mt-1 text-xs text-tertiary">
          {trend && (
            <span className={clsx('mr-1 font-medium', trend.positive ? 'text-[rgb(var(--color-success))]' : 'text-secondary')}>
              {trend.value}
            </span>
          )}
          {hint}
        </p>
      )}
    </Card>
  );
}
