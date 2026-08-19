import { api } from '../lib/api';
import { Paginated, Priority, Task, TaskStatus } from '../types/models';

export interface ListTasksParams {
  page?: number;
  limit?: number;
  status?: TaskStatus | 'OVERDUE';
  priority?: Priority;
  subjectId?: string;
  search?: string;
  dueDate?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  sortBy?: 'dueDate' | 'priority' | 'createdAt' | 'title';
  sortOrder?: 'asc' | 'desc';
}

export async function listTasks(params?: ListTasksParams) {
  const res = await api.get<{ success: true } & Paginated<Task>>('/tasks', { params });
  return res.data;
}

export interface TaskInput {
  title: string;
  description?: string;
  subjectId?: string | null;
  priority?: Priority;
  status?: TaskStatus;
  dueDate?: string | null;
  category?: string;
}

export async function createTask(input: TaskInput) {
  const res = await api.post<{ success: true; data: Task }>('/tasks', input);
  return res.data.data;
}

export async function updateTask(id: string, input: Partial<TaskInput>) {
  const res = await api.put<{ success: true; data: Task }>(`/tasks/${id}`, input);
  return res.data.data;
}

export async function completeTask(id: string) {
  const res = await api.patch<{ success: true; data: Task }>(`/tasks/${id}/complete`);
  return res.data.data;
}

export async function deleteTask(id: string) {
  await api.delete(`/tasks/${id}`);
}
