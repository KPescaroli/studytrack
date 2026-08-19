import { useState } from 'react';
import { Plus } from 'lucide-react';
import { TimerCard } from '../../components/study/TimerCard';
import { SessionsList } from '../../components/study/SessionsList';
import { ManualSessionModal } from '../../components/study/ManualSessionModal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Button } from '../../components/ui/Button';
import { useStudySessions, useCreateStudySession, useDeleteStudySession } from '../../hooks/useStudySessions';
import { useSubjects } from '../../hooks/useSubjects';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';
import { StudySession } from '../../types/models';

export function StudyPage() {
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [deletingSession, setDeletingSession] = useState<StudySession | null>(null);
  const { showToast } = useToast();

  const { data: sessionsData } = useStudySessions({ limit: 10 });
  const { data: subjectsData } = useSubjects();
  const subjects = subjectsData?.data ?? [];

  const createMutation = useCreateStudySession();
  const deleteMutation = useDeleteStudySession();

  async function handleFinishTimer(durationSec: number, subjectId: string | null) {
    try {
      await createMutation.mutateAsync({ durationSec, subjectId });
      showToast(`Sessão de ${Math.round(durationSec / 60)}min registrada.`, 'success');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleManualSubmit(durationSec: number, subjectId: string | null, date: string, notes?: string) {
    try {
      await createMutation.mutateAsync({ durationSec, subjectId, date: new Date(date).toISOString(), notes });
      showToast('Sessão registrada.', 'success');
      setManualModalOpen(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingSession) return;
    try {
      await deleteMutation.mutateAsync(deletingSession.id);
      showToast('Sessão removida.', 'success');
      setDeletingSession(null);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary">Estudos</h1>
          <p className="mt-1 text-sm text-secondary">Inicie uma sessão de estudo ou registre uma manualmente.</p>
        </div>
        <Button variant="outline" onClick={() => setManualModalOpen(true)}>
          <Plus className="h-4 w-4" /> Registrar sessão
        </Button>
      </div>

      <TimerCard subjects={subjects} onFinish={handleFinishTimer} isSaving={createMutation.isPending} />

      <SessionsList sessions={sessionsData?.data ?? []} onDelete={setDeletingSession} />

      <ManualSessionModal
        isOpen={manualModalOpen}
        onClose={() => setManualModalOpen(false)}
        onSubmit={handleManualSubmit}
        isSubmitting={createMutation.isPending}
        subjects={subjects}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingSession)}
        title="Excluir sessão"
        description="Tem certeza que deseja excluir esta sessão de estudo?"
        confirmLabel="Excluir"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingSession(null)}
      />
    </div>
  );
}
