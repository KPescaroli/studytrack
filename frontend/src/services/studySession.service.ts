import { api } from '../lib/api';
import { Paginated, StudySession } from '../types/models';

export async function listStudySessions(params?: { page?: number; limit?: number; subjectId?: string; from?: string; to?: string }) {
  const res = await api.get<{ success: true } & Paginated<StudySession>>('/study-sessions', { params });
  return res.data;
}

export async function createStudySession(input: { subjectId?: string | null; durationSec: number; date?: string; notes?: string }) {
  const res = await api.post<{ success: true; data: StudySession }>('/study-sessions', input);
  return res.data.data;
}

export async function deleteStudySession(id: string) {
  await api.delete(`/study-sessions/${id}`);
}
