import jwt, { type SignOptions } from 'jsonwebtoken';
import { JwtPayload } from '../types';
import { SECRETS } from '../config/secrets';

export const generateToken = (payload: JwtPayload): string => {
  const secret = SECRETS.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const signOptions: SignOptions = {
    expiresIn: (SECRETS.JWT_EXPIRES_IN ?? '7d') as SignOptions['expiresIn'],
  };

  return jwt.sign(payload, secret, signOptions);
};
