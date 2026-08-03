import { Router } from 'express';

import { authenticate } from '../../middleware/auth.middleware';
import { asyncHandler } from '../../shared/http/asyncHandler';
import { projectsController } from './projects.controller';

export const projectsRouter = Router();

/**
 * @openapi
 * /projects:
 *   post:
 *     summary: Új projekt létrehozása
 *     description: Létrehoz egy új projektet. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateProjectInput'
 *     responses:
 *       201:
 *         description: Projekt sikeresen létrehozva
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Project'
 *       400:
 *         description: Hiányzó adatok
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
projectsRouter.post('/projects', authenticate, asyncHandler(projectsController.create));

/**
 * @openapi
 * /projects:
 *   get:
 *     summary: Projektek listázása
 *     description: Visszaadja az összes projektet a hozzájuk tartozó feladatokkal együtt. (ZÁRT VÉGPONT)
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
 *                 $ref: '#/components/schemas/ProjectWithTasks'
 */
projectsRouter.get('/projects', authenticate, asyncHandler(projectsController.list));
