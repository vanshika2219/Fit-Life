import { Router } from 'express';
import * as controller from './diet.controller.js';
import { planSchema } from './diet.validation.js';
import { auth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';

const router = Router();
router.post('/', auth, validate(planSchema), controller.createPlan);

export default router;