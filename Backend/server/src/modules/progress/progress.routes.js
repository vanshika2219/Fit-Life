import { Router } from 'express';
import * as controller from './progress.controller.js';
import { auth } from '../../middleware/auth.js';

const router = Router();
router.get('/', auth, controller.getProgress);

export default router;