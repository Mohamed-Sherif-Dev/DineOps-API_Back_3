import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/role.middleware';

import {
  create,
  getAll,
  remove,
  update,
} from '../controllers/table.controller';

const router = Router();

router.get(
  '/',
  authMiddleware,
  getAll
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