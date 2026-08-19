import { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { useGoals, useCreateGoal, useUpdateGoal, useDeleteGoal } from '../../hooks/useGoals';
import { GoalCard } from '../../components/goals/GoalCard';
import { GoalFormModal, GoalFormValues } from '../../components/goals/GoalFormModal';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { CardSkeleton } from '../../components/ui/LoadingState';
import { Goal } from '../../types/models';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';

export function GoalsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [deletingGoal, setDeletingGoal] = useState<Goal | null>(null);
  const { showToast } = useToast();

  const { data: goals, isLoading } = useGoals();
  const createMutation = useCreateGoal();
  const updateMutation = useUpdateGoal();
  const deleteMutation = useDeleteGoal();

  function openCreateModal() {
    setEditingGoal(null);
    setModalOpen(true);
  }

  function openEditModal(goal: Goal) {
    setEditingGoal(goal);
    setModalOpen(true);
  }

  async function handleSubmit(values: GoalFormValues) {
    const target = values.type === 'HOURS' ? Math.round(values.targetValue * 60) : Math.round(values.targetValue);
    try {
      if (editingGoal) {
        await updateMutation.mutateAsync({ id: editingGoal.id, input: { type: values.type, period: values.period, target } });
        showToast('Meta atualizada.', 'success');
      } else {
        await createMutation.mutateAsync({ type: values.type, period: values.period, target });
        showToast('Meta criada.', 'success');
      }
      setModalOpen(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingGoal) return;
    try {
      await deleteMutation.mutateAsync(deletingGoal.id);
      showToast('Meta removida.', 'success');
      setDeletingGoal(null);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary">Metas</h1>
          <p className="mt-1 text-sm text-secondary">Defina metas de horas de estudo ou tarefas concluídas.</p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus className="h-4 w-4" /> Nova meta
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : !goals || goals.length === 0 ? (
        <EmptyState
          icon={Target}
          title="Nenhuma meta definida."
          description="Crie uma meta semanal ou mensal para acompanhar seu progresso."
          action={
            <Button onClick={openCreateModal} size="sm">
              + Nova meta
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} onEdit={() => openEditModal(goal)} onDelete={() => setDeletingGoal(goal)} />
          ))}
        </div>
      )}

      <GoalFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        initialData={editingGoal}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingGoal)}
        title="Excluir meta"
        description="Tem certeza que deseja excluir esta meta?"
        confirmLabel="Excluir"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingGoal(null)}
      />
    </div>
  );
}
