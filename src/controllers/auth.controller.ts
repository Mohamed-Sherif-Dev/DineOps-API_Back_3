import { Request, Response, NextFunction } from 'express';
import asyncHandler from 'express-async-handler';

import {
  loginUser,
  registerUser,
} from '../services/auth.service';

import {
  loginSchema,
  registerSchema,
} from '../validations/auth.validation';

export const register = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const validatedData = registerSchema.parse(req.body);

    const user = await registerUser(validatedData);

    res.status(201).json({
      success: true,
      data: user,
    });
  }
);

export const login = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const validatedData = loginSchema.parse(req.body);

    const result = await loginUser(
      validatedData.email,
      validatedData.password
    );

    res.status(200).json({
      success: true,
      data: result,
    });
  }
);