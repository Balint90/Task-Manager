import { ApiError } from '../../shared/errors/ApiError';

export type LoginInput = {
  email: string;
  password: string;
};

export const validateLoginInput = (body: Partial<LoginInput>) => {
  const { email, password } = body;

  if (!email || !password) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  return { email, password };
};
