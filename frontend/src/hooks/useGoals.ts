import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as goalService from '../services/goal.service';

export function useGoals() {
  return useQuery({ queryKey: ['goals'], queryFn: goalService.listGoals });
}

function useInvalidateGoals() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ['goals'] });
}

export function useCreateGoal() {
  const invalidate = useInvalidateGoals();
  return useMutation({ mutationFn: goalService.createGoal, onSuccess: invalidate });
}

export function useUpdateGoal() {
  const invalidate = useInvalidateGoals();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Parameters<typeof goalService.updateGoal>[1] }) =>
      goalService.updateGoal(id, input),
    onSuccess: invalidate,
  });
}

export function useDeleteGoal() {
  const invalidate = useInvalidateGoals();
  return useMutation({ mutationFn: goalService.deleteGoal, onSuccess: invalidate });
}
