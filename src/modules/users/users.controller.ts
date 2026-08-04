import { Request, Response } from 'express';

import { getAuthenticatedUserId } from '../../shared/http/auth';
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
    const userId = getAuthenticatedUserId(req);
    const user = await usersService.getProfile(userId);

    return res.status(200).json(user);
  },
};
