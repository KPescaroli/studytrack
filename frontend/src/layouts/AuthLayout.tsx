import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-app px-4 py-10">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-[rgb(var(--color-accent-contrast))]">
            <GraduationCap className="h-4.5 w-4 h-4" />
          </span>
          <span className="font-display text-lg font-semibold text-primary">StudyTrack</span>
        </Link>

        <div className="rounded-2xl border border-default bg-surface p-6 shadow-card sm:p-7">
          <h1 className="font-display text-xl font-semibold text-primary">{title}</h1>
          <p className="mt-1 text-sm text-secondary">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
