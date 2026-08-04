import { NextFunction, Response } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../config/env';
import { ApiError } from '../shared/errors/ApiError';
import { AuthRequest } from '../shared/types/auth-request';

type AuthTokenPayload = jwt.JwtPayload & {
  userId?: string;
};

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'errors.unauthorized'));
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    return next(new ApiError(401, 'errors.invalidToken'));
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as AuthTokenPayload;

    if (!decoded.userId) {
      return next(new ApiError(401, 'errors.invalidToken'));
    }

    req.userId = decoded.userId;
    return next();
  } catch (error) {
    return next(new ApiError(401, 'errors.invalidToken'));
  }
};
