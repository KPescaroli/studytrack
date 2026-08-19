import { api } from '../lib/api';
import { Goal, GoalPeriod, GoalType } from '../types/models';

export async function listGoals() {
  const res = await api.get<{ success: true; data: Goal[] }>('/goals');
  return res.data.data;
}

export interface GoalInput {
  type: GoalType;
  period?: GoalPeriod;
  target: number;
}

export async function createGoal(input: GoalInput) {
  const res = await api.post<{ success: true; data: Goal }>('/goals', input);
  return res.data.data;
}

export async function updateGoal(id: string, input: Partial<GoalInput>) {
  const res = await api.put<{ success: true; data: Goal }>(`/goals/${id}`, input);
  return res.data.data;
}

export async function deleteGoal(id: string) {
  await api.delete(`/goals/${id}`);
}
