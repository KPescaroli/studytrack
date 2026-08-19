import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-default bg-surface/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-[rgb(var(--color-accent-contrast))]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-semibold text-primary">StudyTrack</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-secondary hover:text-primary sm:inline-flex"
          >
            Entrar
          </Link>
          <Link
            to="/register"
            className="inline-flex h-9 items-center rounded-lg bg-accent px-4 text-sm font-medium text-[rgb(var(--color-accent-contrast))] hover:bg-[rgb(var(--color-accent-hover))]"
          >
            Começar agora
          </Link>
        </div>
      </div>
    </header>
  );
}
