import express from "express";
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

const app = express();
const port = 3000;

// Swagger config
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API',
      version: '1.0.0',
      description: 'A modern, Node.js-based REST API for managing tasks, projects, and teams.',
    },
    servers: [
      {
        url: `http://localhost:${port}`,
      },
    ],
  },
  // Set the location of JSDoc comments for Swagger
  apis: ['./src/index.ts'],
};

// Generate docs based on the config and make it available on the /api-docs path
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Simple API endpoint for test purposes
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
app.get("/", (req, res) => {
  res.send("Task Manager API is running perfectly! 🚀");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
