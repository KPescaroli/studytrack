import { api } from '../lib/api';
import { Paginated, Subject } from '../types/models';

export async function listSubjects(params?: { search?: string; page?: number; limit?: number }) {
  const res = await api.get<{ success: true } & Paginated<Subject>>('/subjects', { params });
  return res.data;
}

export async function getSubject(id: string) {
  const res = await api.get<{ success: true; data: Subject }>(`/subjects/${id}`);
  return res.data.data;
}

export interface SubjectInput {
  name: string;
  description?: string;
  professor?: string;
  color?: string;
}

export async function createSubject(input: SubjectInput) {
  const res = await api.post<{ success: true; data: Subject }>('/subjects', input);
  return res.data.data;
}

export async function updateSubject(id: string, input: Partial<SubjectInput>) {
  const res = await api.put<{ success: true; data: Subject }>(`/subjects/${id}`, input);
  return res.data.data;
}

export async function deleteSubject(id: string) {
  await api.delete(`/subjects/${id}`);
}
