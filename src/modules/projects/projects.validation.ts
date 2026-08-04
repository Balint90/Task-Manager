import { parseOptionalString, parseRequiredString } from '../../shared/validation/strings';

export type CreateProjectInput = {
  name: string;
  description?: string;
};

export const validateCreateProjectInput = (body: Partial<CreateProjectInput>) => {
  const name = parseRequiredString(body.name);
  const description = parseOptionalString(body.description);

  if (description === undefined) {
    return { name };
  }

  return { name, description };
};
