import { TaskStatus } from '../../generated/prisma';
import { ApiError } from '../../shared/errors/ApiError';
import { parseRequiredString, parseRequiredUuid } from '../../shared/validation/strings';

export type CreateTaskInput = {
  title: string;
  projectId: string;
};

export type UpdateTaskStatusInput = {
  status: TaskStatus;
};

export const validateCreateTaskInput = (body: Partial<CreateTaskInput>) => {
  const title = parseRequiredString(body.title);
  const projectId = parseRequiredUuid(body.projectId);

  return { title, projectId };
};

const isTaskStatus = (status: unknown): status is TaskStatus => {
  return Object.values(TaskStatus).includes(status as TaskStatus);
};

export const validateUpdateTaskStatusInput = (body: Partial<UpdateTaskStatusInput>) => {
  const status = parseRequiredString(body.status);

  if (!isTaskStatus(status)) {
    throw new ApiError(400, 'errors.invalidTaskStatus');
  }

  return { status };
};
