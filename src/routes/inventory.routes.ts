import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';

import roleMiddleware from '../middlewares/role.middleware';

import {
  create,
  getAll,
  lowStock,
  remove,
  update,
} from '../controllers/inventory.controller';

const router = Router();

router.get(
  '/',
  authMiddleware,
  getAll
);

router.get(
  '/low-stock',
  authMiddleware,
  lowStock
);

router.post(
  '/',
  authMiddleware,
  roleMiddleware('ADMIN'),
  create
);

router.patch(
  '/:id',
  authMiddleware,
  roleMiddleware('ADMIN'),
  update
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('ADMIN'),
  remove
);

export default router;