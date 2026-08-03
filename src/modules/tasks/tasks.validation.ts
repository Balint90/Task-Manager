import { ApiError } from '../../shared/errors/ApiError';

export type CreateTaskInput = {
  title: string;
  projectId: string;
};

export const validateCreateTaskInput = (body: Partial<CreateTaskInput>) => {
  const { title, projectId } = body;

  if (!title || !projectId) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  return { title, projectId };
};
