import { Response } from 'express';

import { ApiError } from '../../shared/errors/ApiError';
import { AuthRequest } from '../../shared/types/auth-request';
import { tasksService } from './tasks.service';
import { validateCreateTaskInput, validateUpdateTaskStatusInput } from './tasks.validation';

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

  async updateStatus(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new ApiError(401, 'errors.unauthorized');
    }

    const { id } = req.params;
    const taskId = Array.isArray(id) ? id[0] : id;

    if (!taskId) {
      throw new ApiError(400, 'errors.requiredFields');
    }

    const input = validateUpdateTaskStatusInput(req.body);
    const task = await tasksService.updateStatus(taskId, req.userId, input);

    return res.status(200).json(task);
  },
};
