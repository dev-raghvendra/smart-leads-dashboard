import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User';
import { generateToken } from '../utils/generateToken';
import { AppError } from '../utils/AppError';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../types';

interface RegisterBody {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'sales';
}

interface LoginBody {
  email: string;
  password: string;
}

export const register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { name, email, password, role } = req.body as RegisterBody;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError('Email already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role ?? 'sales',
  });

  const token = generateToken({ userId: user._id.toString(), role: user.role });

  const response: ApiResponse<{
    user: { id: string; name: string; email: string; role: string };
    token: string;
  }> = {
    success: true,
    message: 'Registration successful',
    data: {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    },
  };

  res.status(201).json(response);
});

export const login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body as LoginBody;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = generateToken({ userId: user._id.toString(), role: user.role });

  const response: ApiResponse<{
    user: { id: string; name: string; email: string; role: string };
    token: string;
  }> = {
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    },
  };

  res.status(200).json(response);
});

export const getMe = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const authReq = req as import('../types').AuthRequest;
  const userId = authReq.user?.userId;
  if (!userId) {
    throw new AppError('Not authorized', 401);
  }

  const user = await User.findById(userId).select('-password');
  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.status(200).json({
    success: true,
    data: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});
