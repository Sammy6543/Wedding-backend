import { Router } from 'express';
import { login, register, refresh, me, logout, updateProfile } from '../controllers/auth.controller';
import { authLimiter } from '../middleware/rateLimiter';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.post('/refresh', refresh);
router.get('/me', authenticate, me);
router.patch('/profile', authenticate, updateProfile);
router.post('/logout', authenticate, logout);

export default router;

