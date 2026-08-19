import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import * as taskService from '../services/task.service';
import { parsePagination } from '../utils/pagination';

export const list = asyncHandler(async (req: Request, res: Response) => {
  const pagination = parsePagination(req.query as Record<string, unknown>);
  const q = req.query as Record<string, string | undefined>;
  const result = await taskService.listTasks(req.user!.id, {
    ...pagination,
    status: q.status as never,
    priority: q.priority as never,
    subjectId: q.subjectId,
    search: q.search,
    dueDate: q.dueDate,
    dueDateFrom: q.dueDateFrom,
    dueDateTo: q.dueDateTo,
    sortBy: q.sortBy as never,
    sortOrder: q.sortOrder as never,
  });
  res.status(200).json({ success: true, ...result });
});

export const getOne = asyncHandler(async (req: Request, res: Response) => {
  const task = await taskService.getTask(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: task });
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const task = await taskService.createTask(req.user!.id, req.body);
  res.status(201).json({ success: true, data: task });
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const task = await taskService.updateTask(req.user!.id, req.params.id, req.body);
  res.status(200).json({ success: true, data: task });
});

export const complete = asyncHandler(async (req: Request, res: Response) => {
  const task = await taskService.completeTask(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: task });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await taskService.deleteTask(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: { id: req.params.id } });
});
