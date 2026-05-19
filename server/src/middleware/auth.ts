import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, JwtPayload } from '../types';
import { AppError } from '../utils/AppError';
import { SECRETS } from '../config/secrets';

export const protect = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    next(new AppError('Not authorized, no token', 401));
    return;
  }

  const token = authHeader.split(' ')[1];
  const secret = SECRETS.JWT_SECRET;
  if (!secret) {
    next(new AppError('Server configuration error', 500));
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as JwtPayload;
    req.user = decoded;
    next();
  } catch {
    next(new AppError('Not authorized, invalid token', 401));
  }
};
