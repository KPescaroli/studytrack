import { api } from '../lib/api';
import { StatisticsData } from '../types/models';

export async function getStatistics() {
  const res = await api.get<{ success: true; data: StatisticsData }>('/statistics');
  return res.data.data;
}
