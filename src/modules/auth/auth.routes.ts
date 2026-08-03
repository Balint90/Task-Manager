import { Router } from 'express';

import { asyncHandler } from '../../shared/http/asyncHandler';
import { authController } from './auth.controller';

export const authRouter = Router();

/**
 * @openapi
 * /login:
 *   post:
 *     summary: Bejelentkezés (Login)
 *     responses:
 *       200:
 *         description: Sikeres bejelentkezés (Token visszaadva)
 *       400:
 *         description: Hiányzó adatok
 *       401:
 *         description: Hibás hitelesítő adatok
 */
authRouter.post('/login', asyncHandler(authController.login));
