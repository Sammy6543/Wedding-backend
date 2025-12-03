import { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger';

export interface ApiError extends Error {
  statusCode?: number;
}

export function errorHandler(err: ApiError, _req: Request, res: Response, _next: NextFunction) {
  const statusCode = err.statusCode ?? 500;
  const message = err.message ?? 'Internal server error';

  if (statusCode >= 500) {
    logger.error(message, err);
  } else {
    logger.warn(message);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
}

