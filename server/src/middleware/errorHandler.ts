import { Request, Response, NextFunction } from 'express';
import { ValidationError } from 'express-validator';
import { AppError } from '../utils/AppError';
import { ApiResponse } from '../types';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response<ApiResponse<null>>,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  if (err.name === 'ValidationError') {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [{ field: 'general', message: err.message }],
    });
    return;
  }

  if (err.name === 'CastError') {
    res.status(400).json({
      success: false,
      message: 'Invalid ID format',
    });
    return;
  }

  if ((err as { code?: number }).code === 11000) {
    res.status(409).json({
      success: false,
      message: 'Duplicate field value',
    });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};

export const notFound = (_req: Request, res: Response<ApiResponse<null>>): void => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
};

export const formatValidationErrors = (
  errors: ValidationError[]
): { field: string; message: string }[] => {
  return errors.map((e) => ({
    field: 'path' in e ? String(e.path) : 'general',
    message: e.msg,
  }));
};
