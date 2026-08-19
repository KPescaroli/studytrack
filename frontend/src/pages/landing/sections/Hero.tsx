import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-default bg-surface px-3 py-1 text-xs font-medium text-secondary">
          Feito para a rotina de quem estuda de verdade
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          Organize seus estudos.
          <br />
          Acompanhe sua evolução.
        </h1>
        <p className="mt-5 text-base text-secondary sm:text-lg">
          O StudyTrack reúne matérias, tarefas, sessões de estudo e metas em um só lugar — para você
          saber exatamente onde está o seu tempo e o quanto já avançou.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/register"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-medium text-[rgb(var(--color-accent-contrast))] hover:bg-[rgb(var(--color-accent-hover))] sm:w-auto"
          >
            Começar agora <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#funcionalidades"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-default px-6 text-sm font-medium text-primary hover:bg-surface-raised sm:w-auto"
          >
            Conhecer a plataforma
          </a>
        </div>
      </div>
    </section>
  );
}
