import { TaskStatus } from '../../generated/prisma';
import { ApiError } from '../../shared/errors/ApiError';
import { projectsRepository } from '../projects/projects.repository';
import { tasksRepository } from './tasks.repository';
import { CreateTaskInput, UpdateTaskStatusInput } from './tasks.validation';

export const tasksService = {
  async create(input: CreateTaskInput, userId: string) {
    const projectExists = await projectsRepository.findById(input.projectId);

    if (!projectExists) {
      throw new ApiError(404, 'errors.projectNotFound');
    }

    return tasksRepository.create({
      title: input.title,
      projectId: input.projectId,
      userId,
      status: TaskStatus.TODO,
    });
  },

  listAssignedToUser(userId: string) {
    return tasksRepository.findAssignedToUser(userId);
  },

  async updateStatus(taskId: string, userId: string, input: UpdateTaskStatusInput) {
    const task = await tasksRepository.findByIdAndUserId(taskId, userId);

    if (!task) {
      throw new ApiError(404, 'errors.taskNotFound');
    }

    return tasksRepository.updateStatus(taskId, input.status);
  },
};
