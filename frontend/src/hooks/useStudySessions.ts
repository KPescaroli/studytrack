import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as studySessionService from '../services/studySession.service';

export function useStudySessions(params?: Parameters<typeof studySessionService.listStudySessions>[0]) {
  return useQuery({
    queryKey: ['study-sessions', params],
    queryFn: () => studySessionService.listStudySessions(params),
  });
}

function useInvalidateStudy() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['study-sessions'] });
    queryClient.invalidateQueries({ queryKey: ['subjects'] });
    queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    queryClient.invalidateQueries({ queryKey: ['statistics'] });
    queryClient.invalidateQueries({ queryKey: ['goals'] });
  };
}

export function useCreateStudySession() {
  const invalidate = useInvalidateStudy();
  return useMutation({ mutationFn: studySessionService.createStudySession, onSuccess: invalidate });
}

export function useDeleteStudySession() {
  const invalidate = useInvalidateStudy();
  return useMutation({ mutationFn: studySessionService.deleteStudySession, onSuccess: invalidate });
}
