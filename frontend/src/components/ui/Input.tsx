import { InputHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, label, hint, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'h-10 rounded-lg border bg-surface px-3 text-sm text-primary placeholder:text-tertiary',
            'transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent)/0.35)]',
            error ? 'border-[rgb(var(--color-danger))]' : 'border-default focus:border-strong',
            className,
          )}
          aria-invalid={Boolean(error)}
          {...props}
        />
        {hint && !error && <span className="text-xs text-tertiary">{hint}</span>}
        {error && <span className="text-xs text-[rgb(var(--color-danger))]">{error}</span>}
      </div>
    );
  },
);
Input.displayName = 'Input';
