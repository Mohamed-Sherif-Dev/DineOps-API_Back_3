import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';

import {
  cancel,
  create,
  getAll,
} from '../controllers/reservation.controller';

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
  '/:id/cancel',
  authMiddleware,
  cancel
);

export default router;