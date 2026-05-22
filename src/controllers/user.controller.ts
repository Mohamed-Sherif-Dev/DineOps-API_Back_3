import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';

export const getMe = asyncHandler(
  async (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      data: req.user,
    });
  }
);

export const adminOnly = asyncHandler(
  async (_req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: 'Welcome Admin',
    });
  }
);