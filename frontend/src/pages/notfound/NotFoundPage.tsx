import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-app px-4 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Compass className="h-5 w-5" />
      </span>
      <div>
        <h1 className="font-display text-xl font-semibold text-primary">Página não encontrada</h1>
        <p className="mt-1 text-sm text-secondary">O endereço que você acessou não existe ou foi movido.</p>
      </div>
      <Link to="/">
        <Button variant="secondary">Voltar para o início</Button>
      </Link>
    </div>
  );
}
