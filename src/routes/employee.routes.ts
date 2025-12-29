
import { Router } from 'express';
import { EmployeeController } from '../controllers/EmployeeController';
import { AuthMiddleware } from '../middlewares/auth.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();
const controller = new EmployeeController();

router.use(AuthMiddleware);
router.get('/', asyncHandler(controller.list));

export default router;
