import progressRoutes from './modules/progress/progress.routes.js';
import stepRoutes from './modules/steps/step.routes.js';
import exerciseRoutes from './modules/exercise/exercise.routes.js';
import hydrationRoutes from './modules/hydration/hydration.routes.js';
import dietRoutes from './modules/diet/diet.routes.js';
import userRoutes from './modules/users/user.routes.js';
import { Router } from 'express';
import authRoutes from './modules/auth/auth.routes.js';

const router = Router();
router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/auth', authRoutes);

router.use('/progress', progressRoutes);
router.use('/users', userRoutes);
router.use('/hydration', hydrationRoutes);
router.use('/exercise', exerciseRoutes);
router.use('/steps', stepRoutes);
router.use('/diet', dietRoutes);
export default router;