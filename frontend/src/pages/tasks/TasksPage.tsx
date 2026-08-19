import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, ListTodo, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTasks, useCreateTask, useUpdateTask, useCompleteTask, useDeleteTask } from '../../hooks/useTasks';
import { useSubjects } from '../../hooks/useSubjects';
import { TaskItem } from '../../components/TaskItem';
import { TaskFilters, TaskFilterValues } from '../../components/tasks/TaskFilters';
import { TaskFormModal, TaskFormValues } from '../../components/tasks/TaskFormModal';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { EmptyState } from '../../components/ui/EmptyState';
import { LoadingState } from '../../components/ui/LoadingState';
import { Task } from '../../types/models';
import { useToast } from '../../contexts/ToastContext';
import { getApiErrorMessage } from '../../lib/api';
import { ListTasksParams } from '../../services/task.service';

export function TasksPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<TaskFilterValues>({
    search: '',
    status: '',
    priority: '',
    subjectId: searchParams.get('subjectId') ?? '',
  });
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const { showToast } = useToast();

  const queryParams: ListTasksParams = useMemo(
    () => ({
      page,
      limit: 10,
      search: filters.search || undefined,
      status: (filters.status || undefined) as ListTasksParams['status'],
      priority: (filters.priority || undefined) as ListTasksParams['priority'],
      subjectId: filters.subjectId || undefined,
    }),
    [page, filters],
  );

  const { data, isLoading } = useTasks(queryParams);
  const { data: subjectsData } = useSubjects();
  const subjects = subjectsData?.data ?? [];

  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();
  const completeMutation = useCompleteTask();
  const deleteMutation = useDeleteTask();

  function handleFiltersChange(next: TaskFilterValues) {
    setFilters(next);
    setPage(1);
  }

  function openCreateModal() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function openEditModal(task: Task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  async function handleSubmit(values: TaskFormValues) {
    const payload = {
      title: values.title,
      description: values.description || undefined,
      subjectId: values.subjectId || null,
      priority: values.priority,
      status: values.status,
      dueDate: values.dueDate || null,
      category: values.category || undefined,
    };
    try {
      if (editingTask) {
        await updateMutation.mutateAsync({ id: editingTask.id, input: payload });
        showToast('Tarefa atualizada.', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Tarefa criada.', 'success');
      }
      setModalOpen(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleComplete(task: Task) {
    try {
      await completeMutation.mutateAsync(task.id);
      showToast('Tarefa concluída.', 'success');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingTask) return;
    try {
      await deleteMutation.mutateAsync(deletingTask.id);
      showToast('Tarefa removida.', 'success');
      setDeletingTask(null);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  }

  const tasks = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-primary">Tarefas</h1>
          <p className="mt-1 text-sm text-secondary">Acompanhe o que precisa ser feito em cada matéria.</p>
        </div>
        <Button onClick={openCreateModal}>
          <Plus className="h-4 w-4" /> Nova tarefa
        </Button>
      </div>

      <TaskFilters value={filters} onChange={handleFiltersChange} subjects={subjects} />

      <Card className="overflow-hidden">
        {isLoading ? (
          <LoadingState label="Carregando tarefas…" />
        ) : tasks.length === 0 ? (
          <div className="p-2">
            <EmptyState
              icon={ListTodo}
              title="Nenhuma tarefa encontrada."
              description="Ajuste os filtros ou crie uma nova tarefa."
              action={
                <Button onClick={openCreateModal} size="sm">
                  + Nova tarefa
                </Button>
              }
            />
          </div>
        ) : (
          <div>
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onComplete={() => handleComplete(task)}
                onEdit={() => openEditModal(task)}
                onDelete={() => setDeletingTask(task)}
              />
            ))}
          </div>
        )}
      </Card>

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-secondary">
          <span>
            Página {meta.page} de {meta.totalPages} — {meta.total} tarefas
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" disabled={page >= meta.totalPages} onClick={() => setPage((p) => p + 1)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <TaskFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        subjects={subjects}
        initialData={editingTask}
        defaultSubjectId={filters.subjectId}
      />

      <ConfirmDialog
        isOpen={Boolean(deletingTask)}
        title="Excluir tarefa"
        description={`Tem certeza que deseja excluir "${deletingTask?.title}"? Essa ação não pode ser desfeita.`}
        confirmLabel="Excluir"
        isLoading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  );
}
