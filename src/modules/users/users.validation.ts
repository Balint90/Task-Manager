import { ApiError } from '../../shared/errors/ApiError';

export type RegisterUserInput = {
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export const validateRegisterUserInput = (body: Partial<RegisterUserInput>) => {
  const { userName, firstName, lastName, email, password } = body;

  if (!userName || !firstName || !lastName || !email || !password) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  return { userName, firstName, lastName, email, password };
};
