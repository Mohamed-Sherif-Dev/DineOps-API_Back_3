import { Request, Response } from 'express';

import asyncHandler from 'express-async-handler';

import {
  createInventoryItem,
  deleteInventoryItem,
  getInventory,
  getLowStockItems,
  updateInventoryItem,
} from '../services/inventory.service';

import {
  createInventorySchema,
  updateInventorySchema,
} from '../validations/inventory.validation';

export const create = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      createInventorySchema.parse(req.body);

    const inventory =
      await createInventoryItem(
        validatedData
      );

    res.status(201).json({
      success: true,
      data: inventory,
    });
  }
);

export const getAll = asyncHandler(
  async (_req: Request, res: Response) => {
    const inventory =
      await getInventory();

    res.status(200).json({
      success: true,
      data: inventory,
    });
  }
);

export const update = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      updateInventorySchema.parse(req.body);

    const inventory =
      await updateInventoryItem(
        req.params.id as string,
        validatedData
      );

    res.status(200).json({
      success: true,
      data: inventory,
    });
  }
);

export const remove = asyncHandler(
  async (req: Request, res: Response) => {
    await deleteInventoryItem(
      req.params.id as string
    );

    res.status(200).json({
      success: true,
      message:
        'Inventory item deleted successfully',
    });
  }
);

export const lowStock = asyncHandler(
  async (_req: Request, res: Response) => {
    const items =
      await getLowStockItems();

    res.status(200).json({
      success: true,
      data: items,
    });
  }
);