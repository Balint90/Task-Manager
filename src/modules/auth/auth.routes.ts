import { Router } from 'express';

import { asyncHandler } from '../../shared/http/asyncHandler';
import { authController } from './auth.controller';

export const authRouter = Router();

/**
 * @openapi
 * /login:
 *   post:
 *     summary: Bejelentkezés (Login)
 *     description: Ellenőrzi a hitelesítő adatokat és visszaad egy JWT tokent.
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *         description: A válasz nyelve (pl. en, hu)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Sikeres bejelentkezés (Token visszaadva)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Hiányzó adatok
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Hibás hitelesítő adatok
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
authRouter.post('/login', asyncHandler(authController.login));
