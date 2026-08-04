import { ApiError } from '../errors/ApiError';
import { AuthRequest } from '../types/auth-request';

export const getAuthenticatedUserId = (req: AuthRequest) => {
  if (!req.userId) {
    throw new ApiError(401, 'errors.unauthorized');
  }

  return req.userId;
};
