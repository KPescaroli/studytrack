import { api } from '../lib/api';
import { DashboardData } from '../types/models';

export async function getDashboard() {
  const res = await api.get<{ success: true; data: DashboardData }>('/dashboard');
  return res.data.data;
}
