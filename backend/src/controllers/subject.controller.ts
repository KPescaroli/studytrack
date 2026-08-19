import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import * as subjectService from '../services/subject.service';
import { parsePagination } from '../utils/pagination';

export const list = asyncHandler(async (req: Request, res: Response) => {
  const pagination = parsePagination(req.query as Record<string, unknown>);
  const result = await subjectService.listSubjects(req.user!.id, {
    search: req.query.search as string | undefined,
    ...pagination,
  });
  res.status(200).json({ success: true, ...result });
});

export const getOne = asyncHandler(async (req: Request, res: Response) => {
  const subject = await subjectService.getSubject(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: subject });
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const subject = await subjectService.createSubject(req.user!.id, req.body);
  res.status(201).json({ success: true, data: subject });
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const subject = await subjectService.updateSubject(req.user!.id, req.params.id, req.body);
  res.status(200).json({ success: true, data: subject });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await subjectService.deleteSubject(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: { id: req.params.id } });
});
