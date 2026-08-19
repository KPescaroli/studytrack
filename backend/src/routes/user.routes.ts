import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticate } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { updateProfileSchema, changePasswordSchema } from '../schemas/auth.schema';

const router = Router();

router.use(authenticate);
router.put('/me', validate({ body: updateProfileSchema }), userController.updateProfile);
router.put('/me/password', validate({ body: changePasswordSchema }), userController.changePassword);

export default router;
