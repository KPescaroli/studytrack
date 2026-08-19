import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { getStatistics } from '../services/statistics.service';

export const getStatisticsData = asyncHandler(async (req: Request, res: Response) => {
  const data = await getStatistics(req.user!.id);
  res.status(200).json({ success: true, data });
});
