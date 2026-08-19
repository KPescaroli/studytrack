import { Router } from 'express';
import * as statisticsController from '../controllers/statistics.controller';
import { authenticate } from '../middlewares/auth';

const router = Router();
router.get('/', authenticate, statisticsController.getStatisticsData);

export default router;
