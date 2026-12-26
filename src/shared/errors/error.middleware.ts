import { NextFunction, Request, Response } from 'express';

import { ApiError } from './ApiError';

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({ error: req.t(error.translationKey) });
  }

  console.error(error);

  return res.status(500).json({ error: req.t('errors.internalError') });
};
