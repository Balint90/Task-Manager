import { ApiError } from '../errors/ApiError';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const parseRequiredString = (value: unknown) => {
  if (typeof value !== 'string') {
    throw new ApiError(400, 'errors.requiredFields');
  }

  const trimmed = value.trim();

  if (!trimmed) {
    throw new ApiError(400, 'errors.requiredFields');
  }

  return trimmed;
};

export const parseOptionalString = (value: unknown) => {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new ApiError(400, 'errors.invalidFields');
  }

  const trimmed = value.trim();

  return trimmed || undefined;
};

export const parseRequiredUuid = (value: unknown) => {
  const parsed = parseRequiredString(value);

  if (!UUID_REGEX.test(parsed)) {
    throw new ApiError(400, 'errors.invalidId');
  }

  return parsed;
};
