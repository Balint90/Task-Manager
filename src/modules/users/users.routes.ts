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
 *     description: Létrehoz egy új felhasználót az adatbázisban.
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
 *             $ref: '#/components/schemas/UserRegistrationInput'
 *     responses:
 *       201:
 *         description: Felhasználó sikeresen létrehozva
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserRegistrationResponse'
 *       400:
 *         description: Validációs hiba vagy a felhasználó már létezik
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
usersRouter.post('/users', asyncHandler(usersController.register));

/**
 * @openapi
 * /me:
 *   get:
 *     summary: Saját profil lekérdezése
 *     description: Visszaadja a bejelentkezett felhasználó adatait. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserProfile'
 *       401:
 *         description: Nincs vagy érvénytelen token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
usersRouter.get('/me', authenticate, asyncHandler(usersController.getMe));
