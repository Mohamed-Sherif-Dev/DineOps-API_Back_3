import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

import {
  createTable,
  deleteTable,
  getAllTables,
  updateTable,
} from '../services/table.service';

import {
  createTableSchema,
  updateTableSchema,
} from '../validations/table.validation';

export const create = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      createTableSchema.parse(req.body);

    const table = await createTable(validatedData);

    res.status(201).json({
      success: true,
      data: table,
    });
  }
);

export const getAll = asyncHandler(
  async (_req: Request, res: Response) => {
    const tables = await getAllTables();

    res.status(200).json({
      success: true,
      data: tables,
    });
  }
);

export const update = asyncHandler(
  async (req: Request, res: Response) => {
    const validatedData =
      updateTableSchema.parse(req.body);

    const table = await updateTable(
      req.params.id as string,
      validatedData
    );

    res.status(200).json({
      success: true,
      data: table,
    });
  }
);

export const remove = asyncHandler(
  async (req: Request, res: Response) => {
    await deleteTable(req.params.id as string); ;

    res.status(200).json({
      success: true,
      message: 'Table deleted successfully',
    });
  }
);