import { Request, Response } from 'express';

import { authService } from './auth.service';
import { validateLoginInput } from './auth.validation';

export const authController = {
  async login(req: Request, res: Response) {
    const input = validateLoginInput(req.body);
    const result = await authService.login(input);

    return res.status(200).json(result);
  },
};
