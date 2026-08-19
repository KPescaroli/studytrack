import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { User } from '../types/models';
import { clearToken, getToken, setToken as persistToken } from '../lib/api';
import * as authService from '../services/auth.service';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, confirmPassword: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      const token = getToken();
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const me = await authService.getMe();
        setUser(me);
      } catch {
        clearToken();
      } finally {
        setIsLoading(false);
      }
    }
    bootstrap();
  }, []);

  async function login(email: string, password: string) {
    const result = await authService.login({ email, password });
    persistToken(result.token);
    setUser(result.user);
  }

  async function register(name: string, email: string, password: string, confirmPassword: string) {
    const result = await authService.register({ name, email, password, confirmPassword });
    persistToken(result.token);
    setUser(result.user);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  async function refreshUser() {
    const me = await authService.getMe();
    setUser(me);
  }

  const value = useMemo(
    () => ({ user, isLoading, isAuthenticated: Boolean(user), login, register, logout, refreshUser, setUser }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de um AuthProvider.');
  return ctx;
}
