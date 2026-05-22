import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

import {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
} from '../services/menu.service';

import {
  createMenuItemSchema,
  updateMenuItemSchema,
} from '../validations/menu.validation';



export const create = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      createMenuItemSchema.parse(req.body);

    const menuItem = await createMenuItem(
      validatedData
    );

    res.status(201).json({
      success: true,
      data: menuItem,
    });
  }
);

export const getAll = asyncHandler(
  async (_req: Request, res: Response) => {
    const menuItems = await getAllMenuItems();

    res.status(200).json({
      success: true,
      data: menuItems,
    });
  }
);

export const getOne = asyncHandler(
  async (req: Request, res: Response) => {
    const menuItem = await getMenuItemById(
      req.params.id as string
    );

    res.status(200).json({
      success: true,
      data: menuItem,
    });
  }
);

export const update = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      updateMenuItemSchema.parse(req.body);

    const menuItem = await updateMenuItem(
      req.params.id as string,
      validatedData
    );

    res.status(200).json({
      success: true,
      data: menuItem,
    });
  }
);

export const remove = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await deleteMenuItem(
      req.params.id as string
    );

    res.status(200).json({
      success: true,
      data: result,
    });
  }
);