import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import subjectRoutes from './subject.routes';
import taskRoutes from './task.routes';
import studySessionRoutes from './studySession.routes';
import goalRoutes from './goal.routes';
import dashboardRoutes from './dashboard.routes';
import statisticsRoutes from './statistics.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/subjects', subjectRoutes);
router.use('/tasks', taskRoutes);
router.use('/study-sessions', studySessionRoutes);
router.use('/goals', goalRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/statistics', statisticsRoutes);

export default router;
