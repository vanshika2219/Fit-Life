import { Router } from 'express';
import * as controller from './user.controller.js';
import { updateSchema } from './user.validation.js';
import { auth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';

const router = Router();
router.get('/me', auth, controller.getMe);
router.patch('/me', auth, validate(updateSchema), controller.updateMe);

export default router;