import { useQuery } from '@tanstack/react-query';
import { getDashboard } from '../services/dashboard.service';
import { getStatistics } from '../services/statistics.service';

export function useDashboard() {
  return useQuery({ queryKey: ['dashboard'], queryFn: getDashboard });
}

export function useStatistics() {
  return useQuery({ queryKey: ['statistics'], queryFn: getStatistics });
}
