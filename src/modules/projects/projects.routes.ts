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
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Projekt sikeresen létrehozva
 */
projectsRouter.post('/projects', authenticate, asyncHandler(projectsController.create));

/**
 * @openapi
 * /projects:
 *   get:
 *     summary: Projektek listázása
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 */
projectsRouter.get('/projects', authenticate, asyncHandler(projectsController.list));
