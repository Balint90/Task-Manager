import { Router } from 'express';

import { authenticate } from '../../middleware/auth.middleware';
import { asyncHandler } from '../../shared/http/asyncHandler';
import { usersController } from './users.controller';

export const usersRouter = Router();

/**
 * @openapi
 * /users:
 *   post:
 *     summary: Új felhasználó létrehozása (Regisztráció)
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *     responses:
 *       201:
 *         description: Felhasználó sikeresen létrehozva
 *       400:
 *         description: Validációs hiba vagy a felhasználó már létezik
 */
usersRouter.post('/users', asyncHandler(usersController.register));

/**
 * @openapi
 * /me:
 *   get:
 *     summary: Saját profil lekérdezése
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 *       401:
 *         description: Nincs vagy érvénytelen token
 */
usersRouter.get('/me', authenticate, asyncHandler(usersController.getMe));
