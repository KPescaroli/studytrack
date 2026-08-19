import { useState } from 'react';
import { Plus, Search, BookOpen } from 'lucide-react';
import { useSubjects, useCreateSubject, useUpdateSubject, useDeleteSubject } from '../../hooks/useSubjects';
import { SubjectCard } from '../../components/SubjectCard';
import { SubjectFormModal, SubjectFormValues } from '../../components/subjects/SubjectFormModal';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { CardSkeleton } from '../../components/ui/LoadingState';
import { Subject } from '../../types/models';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';

export function SubjectsPage() {
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);
  const { showToast } = useToast();

  const { data, isLoading } = useSubjects({ search: search || undefined });
  const createMutation = useCreateSubject();
  const updateMutation = useUpdateSubject();
  const deleteMutation = useDeleteSubject();

  function openCreateModal() {
    setEditingSubject(null);
    setModalOpen(true);
  }

  function openEditModal(subject: Subject) {
    setEditingSubject(subject);
    setModalOpen(true);
  }

  async function handleSubmit(values: SubjectFormValues) {
    try {
      if (editingSubject) {
        await updateMutation.mutateAsync({ id: editingSubject.id, input: values });
        showToast('Matéria atualizada.', 'success');
      } else {
        await createMutation.mutateAsync(values);
        showToast('Matéria criada.', 'success');
      }
      setModalOpen(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingSubject) return;
    try {
      await deleteMutation.mutateAsync(deletingSubject.id);
      showToast('Matéria removida.', 'success');
      setDeletingSubject(null);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  const subjects = data?.data ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary">Matérias</h1>
          <p className="mt-1 text-sm text-secondary">Organize as matérias que você está estudando.</p>
        </div>
        <Button onClick={openCreateModal} className="sm:w-auto">
          <Plus className="h-4 w-4" /> Nova matéria
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tertiary" />
        <Input placeholder="Buscar matéria…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={search ? 'Nenhuma matéria encontrada.' : 'Nenhuma matéria cadastrada.'}
          description={search ? 'Tente buscar por outro termo.' : 'Cadastre sua primeira matéria para começar.'}
          action={
            !search && (
              <Button onClick={openCreateModal} size="sm">
                + Nova matéria
              </Button>
            )
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} onEdit={() => openEditModal(subject)} onDelete={() => setDeletingSubject(subject)} />
          ))}
        </div>
      )}

      <SubjectFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        initialData={editingSubject}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingSubject)}
        title="Excluir matéria"
        description={`Tem certeza que deseja excluir "${deletingSubject?.name}"? As tarefas vinculadas deixarão de ter matéria associada.`}
        confirmLabel="Excluir"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingSubject(null)}
      />
    </div>
  );
}
