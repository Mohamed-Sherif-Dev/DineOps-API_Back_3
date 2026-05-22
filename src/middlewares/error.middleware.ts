import { Request, Response, NextFunction } from 'express';

import AppError from '../utils/appError';

import logger from '../utils/logger';

const errorMiddleware = (
  err: AppError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;

  logger.error({
    message: err.message,
    statusCode,
    method: req.method,
    url: req.originalUrl,
    stack: err.stack,
  });

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

export default errorMiddleware;