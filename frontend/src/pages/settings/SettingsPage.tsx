import { ProfileForm } from '../../components/settings/ProfileForm';
import { PasswordForm } from '../../components/settings/PasswordForm';
import { ThemeSettings } from '../../components/settings/ThemeSettings';
import { Card, CardBody, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { formatFullDate } from '../../utils/format';

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold text-primary">Configurações</h1>
        <p className="mt-1 text-sm text-secondary">Gerencie sua conta e preferências.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sobre sua conta</CardTitle>
        </CardHeader>
        <CardBody className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-tertiary">Membro desde</p>
            <p className="mt-1 text-primary">{user ? formatFullDate(user.createdAt) : '—'}</p>
          </div>
          <div>
            <p className="text-tertiary">ID da conta</p>
            <p className="mt-1 truncate text-primary" title={user?.id}>
              {user?.id.slice(0, 8)}…
            </p>
          </div>
        </CardBody>
      </Card>

      <ThemeSettings />
      <ProfileForm />
      <PasswordForm />
    </div>
  );
}
