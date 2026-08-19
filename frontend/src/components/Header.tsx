import { useState, useRef, useEffect } from 'react';
import { Menu, Moon, Sun, Monitor, LogOut, Settings, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { initials } from '../utils/format';

const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor };

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
}

export function Header({ onMenuClick, title }: HeaderProps) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const ThemeIcon = THEME_ICONS[theme];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function cycleTheme() {
    const order: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-default bg-surface/90 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-md p-1.5 text-secondary hover:bg-surface-raised lg:hidden" aria-label="Abrir menu">
          <Menu className="h-5 w-5" />
        </button>
        {title && <h1 className="font-display text-lg font-semibold text-primary">{title}</h1>}
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={cycleTheme}
          className="rounded-md p-2 text-secondary hover:bg-surface-raised hover:text-primary"
          aria-label={`Tema atual: ${theme}. Clique para alternar.`}
          title={`Tema: ${theme === 'light' ? 'claro' : theme === 'dark' ? 'escuro' : 'sistema'}`}
        >
          <ThemeIcon className="h-4.5 w-4 h-4" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 hover:bg-surface-raised"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
              {user ? initials(user.name) : '—'}
            </span>
            <span className="hidden text-sm font-medium text-primary sm:inline">{user?.name.split(' ')[0]}</span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-tertiary sm:inline" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 animate-slide-up rounded-xl border border-default bg-surface-raised p-1.5 shadow-card">
              <div className="px-2.5 py-2">
                <p className="truncate text-sm font-medium text-primary">{user?.name}</p>
                <p className="truncate text-xs text-tertiary">{user?.email}</p>
              </div>
              <div className="my-1 border-t border-default" />
              <Link
                to="/settings"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-secondary hover:bg-surface hover:text-primary"
              >
                <Settings className="h-4 w-4" /> Configurações
              </Link>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-secondary hover:bg-surface hover:text-primary"
              >
                <LogOut className="h-4 w-4" /> Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
