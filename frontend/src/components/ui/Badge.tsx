import { HTMLAttributes } from 'react';
import clsx from 'clsx';

type Variant = 'neutral' | 'accent' | 'danger' | 'warning' | 'success';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  neutral: 'bg-surface-raised text-secondary border border-default',
  accent: 'bg-accent-soft text-accent',
  danger: 'bg-[rgb(var(--color-danger-soft))] text-[rgb(var(--color-danger))]',
  warning: 'bg-[rgb(var(--color-warning-soft))] text-[rgb(var(--color-warning))]',
  success: 'bg-[rgb(var(--color-success-soft))] text-[rgb(var(--color-success))]',
};

export function Badge({ variant = 'neutral', className, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
