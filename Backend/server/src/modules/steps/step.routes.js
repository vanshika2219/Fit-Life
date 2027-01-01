import { Router } from 'express';
import * as controller from './step.controller.js';
import { saveSchema } from './step.validation.js';
import { auth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';

const router = Router();
router.put('/', auth, validate(saveSchema), controller.save);
router.get('/', auth, controller.getDay);

export default router;