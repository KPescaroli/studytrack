import { SelectHTMLAttributes, forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, id, className, children, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-primary">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={inputId}
            className={clsx(
              'h-10 w-full appearance-none rounded-lg border bg-surface pl-3 pr-9 text-sm text-primary',
              'transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent)/0.35)]',
              error ? 'border-[rgb(var(--color-danger))]' : 'border-default focus:border-strong',
              className,
            )}
            {...props}
          >
            {children}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tertiary" />
        </div>
        {error && <span className="text-xs text-[rgb(var(--color-danger))]">{error}</span>}
      </div>
    );
  },
);
Select.displayName = 'Select';
