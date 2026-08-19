import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import * as studySessionService from '../services/studySession.service';
import { parsePagination } from '../utils/pagination';

export const list = asyncHandler(async (req: Request, res: Response) => {
  const pagination = parsePagination(req.query as Record<string, unknown>);
  const q = req.query as Record<string, string | undefined>;
  const result = await studySessionService.listStudySessions(req.user!.id, {
    ...pagination,
    subjectId: q.subjectId,
    from: q.from,
    to: q.to,
  });
  res.status(200).json({ success: true, ...result });
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const session = await studySessionService.createStudySession(req.user!.id, req.body);
  res.status(201).json({ success: true, data: session });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await studySessionService.deleteStudySession(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: { id: req.params.id } });
});
