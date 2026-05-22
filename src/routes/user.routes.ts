import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/role.middleware';

import {
  adminOnly,
  getMe,
} from '../controllers/user.controller';

const router = Router();

router.get(
  '/me',
  authMiddleware,
  getMe
);

router.get(
  '/admin',
  authMiddleware,
  roleMiddleware('ADMIN'),
  adminOnly
);

export default router;