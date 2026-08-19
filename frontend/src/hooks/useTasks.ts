import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as taskService from '../services/task.service';
import { ListTasksParams } from '../services/task.service';

export function useTasks(params?: ListTasksParams) {
  return useQuery({
    queryKey: ['tasks', params],
    queryFn: () => taskService.listTasks(params),
  });
}

function useInvalidateTasks() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
    queryClient.invalidateQueries({ queryKey: ['subjects'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    queryClient.invalidateQueries({ queryKey: ['statistics'] });
  };
}

export function useCreateTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({ mutationFn: taskService.createTask, onSuccess: invalidate });
}

export function useUpdateTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Parameters<typeof taskService.updateTask>[1] }) =>
      taskService.updateTask(id, input),
    onSuccess: invalidate,
  });
}

export function useCompleteTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({ mutationFn: taskService.completeTask, onSuccess: invalidate });
}

export function useDeleteTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({ mutationFn: taskService.deleteTask, onSuccess: invalidate });
}
