import { Router } from 'express';

import authMiddleware from '../middlewares/auth.middleware';
import roleMiddleware from '../middlewares/role.middleware';

import {
  create,
  getAll,
  getOne,
  remove,
  update,
} from '../controllers/menu.controller';

const router = Router();

/**
 * @swagger
 * /api/menu:
 *   get:
 *     summary: Get all menu items
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of menu items
 */
router.get('/', authMiddleware, getAll);

/**
 * @swagger
 * /api/menu/{id}:
 *   get:
 *     summary: Get menu item by ID
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Menu item details
 */
router.get('/:id', authMiddleware, getOne);

/**
 * @swagger
 * /api/menu:
 *   post:
 *     summary: Create menu item
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Menu item created
 */
router.post(
  '/',
  authMiddleware,
  roleMiddleware('ADMIN'),
  create
);

/**
 * @swagger
 * /api/menu/{id}:
 *   patch:
 *     summary: Update menu item
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Menu item updated
 */
router.patch(
  '/:id',
  authMiddleware,
  roleMiddleware('ADMIN'),
  update
);

/**
 * @swagger
 * /api/menu/{id}:
 *   delete:
 *     summary: Delete menu item
 *     tags: [Menu]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Menu item deleted
 */
router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware('ADMIN'),
  remove
);

export default router;