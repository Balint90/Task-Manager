import express from 'express';
import middleware from 'i18next-http-middleware';
import swaggerUi from 'swagger-ui-express';

import { isDevelopment } from './config/env';
import { swaggerSpec } from './config/swagger';
import i18next from './i18n';
import { authRouter } from './modules/auth/auth.routes';
import { projectsRouter } from './modules/projects/projects.routes';
import { tasksRouter } from './modules/tasks/tasks.routes';
import { usersRouter } from './modules/users/users.routes';
import { errorMiddleware } from './shared/errors/error.middleware';

const app = express();

app.use(express.json());
app.use(middleware.handle(i18next));

if (isDevelopment) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

/**
 * @openapi
 * /:
 *   get:
 *     summary: API státusz ellenőrzése (Health check)
 *     description: Visszaad egy egyszerű üzenetet, ami igazolja, hogy az API fut.
 *     responses:
 *       200:
 *         description: Sikeres válasz
 *         content:
 *           text/html:
 *             schema:
 *               type: string
 *               example: Task Manager API is running perfectly! 🚀
 */
app.get('/', (req, res) => {
  res.send('Task Manager API is running perfectly! 🚀');
});

app.use(usersRouter);
app.use(authRouter);
app.use('/projects', projectsRouter);
app.use('/tasks', tasksRouter);

app.use(errorMiddleware);

export default app;
