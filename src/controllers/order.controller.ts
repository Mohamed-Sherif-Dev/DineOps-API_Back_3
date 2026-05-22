import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

import {
  createOrder,
  getOrders,
  updateOrderStatus,
} from '../services/order.service';

import {
  createOrderSchema,
} from '../validations/order.validation';

export const create = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      createOrderSchema.parse(req.body);

    const order = await createOrder(
      validatedData
    );

    res.status(201).json({
      success: true,
      data: order,
    });
  }
);

export const getAll = asyncHandler(
  async (_req: Request, res: Response) => {
    const orders = await getOrders();

    res.status(200).json({
      success: true,
      data: orders,
    });
  }
);

export const updateStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const order = await updateOrderStatus(
      req.params.id as string,
      req.body.status
    );

    res.status(200).json({
      success: true,
      data: order,
    });
  }
);