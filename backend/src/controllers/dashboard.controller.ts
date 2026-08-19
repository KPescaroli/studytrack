import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getDashboard } from '../services/dashboard.service';

export const getDashboardData = asyncHandler(async (req: Request, res: Response) => {
  const data = await getDashboard(req.user!.id);
  res.status(200).json({ success: true, data });
});
