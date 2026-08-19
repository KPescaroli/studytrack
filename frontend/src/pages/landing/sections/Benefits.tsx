import { Check } from 'lucide-react';

const BENEFITS = [
  'Menos tempo organizando, mais tempo estudando',
  'Visão clara do que está pendente e do que já foi feito',
  'Dados reais sobre onde seu tempo de estudo está indo',
  'Metas simples que ajudam a manter o ritmo',
];

export function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
        {BENEFITS.map((benefit) => (
          <div key={benefit} className="flex items-start gap-3 rounded-xl border border-default bg-surface p-4">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Check className="h-3 w-3" />
            </span>
            <p className="text-sm text-primary">{benefit}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
