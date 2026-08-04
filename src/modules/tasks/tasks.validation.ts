import { TaskStatus } from '../../generated/prisma';
import { ApiError } from '../../shared/errors/ApiError';

export type CreateTaskInput = {
  title: string;
  projectId: string;
};

export type UpdateTaskStatusInput = {
  status: TaskStatus;
};

export const validateCreateTaskInput = (body: Partial<CreateTaskInput>) => {
  const { title, projectId } = body;

  if (!title || !projectId) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  return { title, projectId };
};

const isTaskStatus = (status: unknown): status is TaskStatus => {
  return typeof status === 'string' && Object.values(TaskStatus).includes(status as TaskStatus);
};

export const validateUpdateTaskStatusInput = (body: Partial<UpdateTaskStatusInput>) => {
  const { status } = body;

  if (!status) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  if (!isTaskStatus(status)) {
    throw new ApiError(400, 'errors.invalidTaskStatus');
  }

  return { status };
};
