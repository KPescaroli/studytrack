import { Router } from 'express';
import * as goalController from '../controllers/goal.controller';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { createGoalSchema, updateGoalSchema, goalIdParamSchema } from '../schemas/goal.schema';

const router = Router();
router.use(authenticate);

router.get('/', goalController.list);
router.post('/', validate({ body: createGoalSchema }), goalController.create);
router.put('/:id', validate({ params: goalIdParamSchema, body: updateGoalSchema }), goalController.update);
router.delete('/:id', validate({ params: goalIdParamSchema }), goalController.remove);

export default router;
