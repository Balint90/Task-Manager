import { Response } from 'express';

import { ApiError } from '../../shared/errors/ApiError';
import { getAuthenticatedUserId } from '../../shared/http/auth';
import { AuthRequest } from '../../shared/types/auth-request';
import { tasksService } from './tasks.service';
import { validateCreateTaskInput, validateUpdateTaskStatusInput } from './tasks.validation';

export const tasksController = {
  async create(req: AuthRequest, res: Response) {
    const userId = getAuthenticatedUserId(req);
    const input = validateCreateTaskInput(req.body);
    const task = await tasksService.create(input, userId);

    return res.status(201).json(task);
  },

  async listMine(req: AuthRequest, res: Response) {
    const userId = getAuthenticatedUserId(req);
    const tasks = await tasksService.listAssignedToUser(userId);

    return res.status(200).json(tasks);
  },

  async updateStatus(req: AuthRequest, res: Response) {
    const userId = getAuthenticatedUserId(req);
    const { id } = req.params;
    const taskId = Array.isArray(id) ? id[0] : id;

    if (!taskId) {
      throw new ApiError(400, 'errors.requiredFields');
    }

    const input = validateUpdateTaskStatusInput(req.body);
    const task = await tasksService.updateStatus(taskId, userId, input);

    return res.status(200).json(task);
  },
};
