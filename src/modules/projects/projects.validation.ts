import { ApiError } from '../../shared/errors/ApiError';

export type CreateProjectInput = {
  name: string;
  description?: string;
};

export const validateCreateProjectInput = (body: Partial<CreateProjectInput>) => {
  const { name, description } = body;

  if (!name) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  if (description === undefined) {
    return { name };
  }

  return { name, description };
};
