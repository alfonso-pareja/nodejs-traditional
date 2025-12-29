
import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { loginValidator } from '../validators/login.validator';
import { validationMiddleware } from '../middlewares/validation.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();
const controller = new AuthController();

router.post('/login', loginValidator, validationMiddleware, asyncHandler(controller.login));

export default router;
