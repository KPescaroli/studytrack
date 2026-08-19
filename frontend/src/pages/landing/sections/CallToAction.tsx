import { Link } from 'react-router-dom';

export function CallToAction() {
  return (
    <section className="border-t border-default bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">Comece a acompanhar sua evolução hoje</h2>
        <p className="mx-auto mt-3 max-w-md text-secondary">Leva menos de um minuto para criar sua conta e começar a organizar seus estudos.</p>
        <Link
          to="/register"
          className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-accent px-6 text-sm font-medium text-[rgb(var(--color-accent-contrast))] hover:bg-[rgb(var(--color-accent-hover))]"
        >
          Criar minha conta grátis
        </Link>
      </div>
    </section>
  );
}
