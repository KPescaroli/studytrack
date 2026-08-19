import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import * as goalService from '../services/goal.service';

export const list = asyncHandler(async (req: Request, res: Response) => {
  const goals = await goalService.listGoals(req.user!.id);
  res.status(200).json({ success: true, data: goals });
});

export const create = asyncHandler(async (req: Request, res: Response) => {
  const goal = await goalService.createGoal(req.user!.id, req.body);
  res.status(201).json({ success: true, data: goal });
});

export const update = asyncHandler(async (req: Request, res: Response) => {
  const goal = await goalService.updateGoal(req.user!.id, req.params.id, req.body);
  res.status(200).json({ success: true, data: goal });
});

export const remove = asyncHandler(async (req: Request, res: Response) => {
  await goalService.deleteGoal(req.user!.id, req.params.id);
  res.status(200).json({ success: true, data: { id: req.params.id } });
});
