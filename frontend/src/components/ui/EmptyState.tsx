import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-default px-6 py-12 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-raised">
        <Icon className="h-5 w-5 text-tertiary" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-primary">{title}</p>
        {description && <p className="text-sm text-secondary">{description}</p>}
      </div>
      {action}
    </div>
  );
}
