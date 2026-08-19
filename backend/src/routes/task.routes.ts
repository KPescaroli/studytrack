import { Router } from 'express';
import * as taskController from '../controllers/task.controller';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createTaskSchema, updateTaskSchema, taskIdParamSchema } from '../schemas/task.schema';

const router = Router();
router.use(authenticate);

router.get('/', taskController.list);
router.post('/', validate({ body: createTaskSchema }), taskController.create);
router.get('/:id', validate({ params: taskIdParamSchema }), taskController.getOne);
router.put('/:id', validate({ params: taskIdParamSchema, body: updateTaskSchema }), taskController.update);
router.patch('/:id/complete', validate({ params: taskIdParamSchema }), taskController.complete);
router.delete('/:id', validate({ params: taskIdParamSchema }), taskController.remove);

export default router;
