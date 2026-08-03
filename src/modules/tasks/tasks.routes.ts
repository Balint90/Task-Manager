import { Router } from 'express';

import { authenticate } from '../../middleware/auth.middleware';
import { asyncHandler } from '../../shared/http/asyncHandler';
import { tasksController } from './tasks.controller';

export const tasksRouter = Router();

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Új feladat létrehozása
 *     description: Létrehoz egy új feladatot egy meglévő projekthez. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateTaskInput'
 *     responses:
 *       201:
 *         description: Feladat sikeresen létrehozva
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Hiányzó adatok
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: A megadott projekt nem található
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
tasksRouter.post('/tasks', authenticate, asyncHandler(tasksController.create));

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Saját feladatok listázása
 *     description: Visszaadja a bejelentkezett felhasználóhoz rendelt feladatokat, a projekt adataival együtt. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TaskWithProject'
 */
tasksRouter.get('/tasks', authenticate, asyncHandler(tasksController.listMine));
