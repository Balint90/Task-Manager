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
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Feladat sikeresen létrehozva
 *       404:
 *         description: A megadott projekt nem található
 */
tasksRouter.post('/tasks', authenticate, asyncHandler(tasksController.create));

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Saját feladatok listázása
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 */
tasksRouter.get('/tasks', authenticate, asyncHandler(tasksController.listMine));
