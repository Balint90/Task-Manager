import { Response } from 'express';

import { ApiError } from '../../shared/errors/ApiError';
import { AuthRequest } from '../../shared/types/auth-request';
import { tasksService } from './tasks.service';
import { validateCreateTaskInput } from './tasks.validation';

export const tasksController = {
  async create(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new ApiError(401, 'errors.unauthorized');
    }

    const input = validateCreateTaskInput(req.body);
    const task = await tasksService.create(input, req.userId);

    return res.status(201).json(task);
  },

  async listMine(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new ApiError(401, 'errors.unauthorized');
    }

    const tasks = await tasksService.listAssignedToUser(req.userId);

    return res.status(200).json(tasks);
  },
};
