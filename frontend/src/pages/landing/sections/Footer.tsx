import { GraduationCap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-default">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-tertiary sm:flex-row sm:px-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4" />
          <span>StudyTrack</span>
        </div>
        <p>StudyTrack — Projeto de portfólio desenvolvido por Kauã Pescaroli.</p>
      </div>
    </footer>
  );
}
