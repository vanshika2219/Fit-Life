import { Router } from 'express';
import * as controller from './exercise.controller.js';
import { addSchema } from './exercise.validation.js';
import { auth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';

const router = Router();
router.post('/', auth, validate(addSchema), controller.add);
router.get('/', auth, controller.getDay);

export default router;