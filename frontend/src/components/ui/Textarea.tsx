import { TextareaHTMLAttributes, forwardRef } from 'react';
import clsx from 'clsx';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ error, label, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-primary">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={clsx(
            'min-h-[88px] rounded-lg border bg-surface px-3 py-2 text-sm text-primary placeholder:text-tertiary',
            'transition-colors focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-accent)/0.35)]',
            error ? 'border-[rgb(var(--color-danger))]' : 'border-default focus:border-strong',
            className,
          )}
          {...props}
        />
        {error && <span className="text-xs text-[rgb(var(--color-danger))]">{error}</span>}
      </div>
    );
  },
);
Textarea.displayName = 'Textarea';
