import { Router } from 'express';
import * as studySessionController from '../controllers/studySession.controller';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createStudySessionSchema, studySessionIdParamSchema } from '../schemas/studySession.schema';

const router = Router();
router.use(authenticate);

router.get('/', studySessionController.list);
router.post('/', validate({ body: createStudySessionSchema }), studySessionController.create);
router.delete('/:id', validate({ params: studySessionIdParamSchema }), studySessionController.remove);

export default router;
