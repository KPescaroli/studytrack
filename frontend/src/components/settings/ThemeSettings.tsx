import { Sun, Moon, Monitor } from 'lucide-react';
import clsx from 'clsx';
import { Card, CardBody, CardHeader, CardTitle } from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';
import { Theme } from '../../types/models';

const OPTIONS: Array<{ value: Theme; label: string; icon: typeof Sun }> = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor },
];

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Aparência</CardTitle>
      </CardHeader>
      <CardBody>
        <div className="grid grid-cols-3 gap-3">
          {OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={clsx(
                'flex flex-col items-center gap-2 rounded-xl border px-4 py-4 text-sm transition-colors',
                theme === option.value ? 'border-accent bg-accent-soft text-accent' : 'border-default text-secondary hover:bg-surface-raised',
              )}
            >
              <option.icon className="h-5 w-5" />
              {option.label}
            </button>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
