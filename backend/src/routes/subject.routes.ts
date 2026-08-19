import { Router } from 'express';
import * as subjectController from '../controllers/subject.controller';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createSubjectSchema, updateSubjectSchema, subjectIdParamSchema } from '../schemas/subject.schema';

const router = Router();
router.use(authenticate);

router.get('/', subjectController.list);
router.post('/', validate({ body: createSubjectSchema }), subjectController.create);
router.get('/:id', validate({ params: subjectIdParamSchema }), subjectController.getOne);
router.put('/:id', validate({ params: subjectIdParamSchema, body: updateSubjectSchema }), subjectController.update);
router.delete('/:id', validate({ params: subjectIdParamSchema }), subjectController.remove);

export default router;
