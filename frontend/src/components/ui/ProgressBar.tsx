import clsx from 'clsx';

interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  color?: string;
  trackClassName?: string;
}

export function ProgressBar({ value, className, color, trackClassName }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={clsx('h-1.5 w-full overflow-hidden rounded-full bg-surface-raised', trackClassName)}>
      <div
        className={clsx('h-full rounded-full transition-[width] duration-300 ease-out', !color && 'bg-accent', className)}
        style={{ width: `${clamped}%`, ...(color ? { backgroundColor: color } : {}) }}
      />
    </div>
  );
}
