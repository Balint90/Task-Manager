import { Request, Response } from 'express';

import { ApiError } from '../../shared/errors/ApiError';
import { AuthRequest } from '../../shared/types/auth-request';
import { usersService } from './users.service';
import { validateRegisterUserInput } from './users.validation';

export const usersController = {
  async register(req: Request, res: Response) {
    const input = validateRegisterUserInput(req.body);
    const user = await usersService.register(input);

    return res.status(201).json(user);
  },

  async getMe(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new ApiError(401, 'errors.unauthorized');
    }

    const user = await usersService.getProfile(req.userId);

    return res.status(200).json(user);
  },
};
