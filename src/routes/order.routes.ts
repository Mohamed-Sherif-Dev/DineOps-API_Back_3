import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';

import {
  create,
 getAll,
  updateStatus,
} from '../controllers/order.controller';

const router = Router();

router.get(
  '/',
  authMiddleware,
  getAll
);

router.post(
  '/',
  authMiddleware,
  create
);

router.patch(
  '/:id/status',
  authMiddleware,
  updateStatus
);

export default router;