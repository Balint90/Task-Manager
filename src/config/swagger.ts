import swaggerJsdoc from 'swagger-jsdoc';

import { env } from './env';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Task Manager API',
      version: '1.0.0',
      description: 'A modern, Node.js-based REST API for managing tasks, projects, and teams.',
    },
    servers: [
      {
        url: `http://localhost:${env.port}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
            },
          },
        },
        UserRegistrationInput: {
          type: 'object',
          required: ['userName', 'firstName', 'lastName', 'email', 'password'],
          properties: {
            userName: {
              type: 'string',
              example: 'balint',
            },
            firstName: {
              type: 'string',
              example: 'Balint',
            },
            lastName: {
              type: 'string',
              example: 'Csertan',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'balint@example.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'strong-password',
            },
          },
        },
        UserRegistrationResponse: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            userName: {
              type: 'string',
            },
            email: {
              type: 'string',
              format: 'email',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'balint@example.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'strong-password',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
            },
            user: {
              type: 'object',
              properties: {
                id: {
                  type: 'string',
                  format: 'uuid',
                },
                userName: {
                  type: 'string',
                },
                email: {
                  type: 'string',
                  format: 'email',
                },
              },
            },
          },
        },
        UserProfile: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            userName: {
              type: 'string',
            },
            firstName: {
              type: 'string',
            },
            lastName: {
              type: 'string',
            },
            email: {
              type: 'string',
              format: 'email',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        CreateProjectInput: {
          type: 'object',
          required: ['name'],
          properties: {
            name: {
              type: 'string',
              example: 'Website redesign',
            },
            description: {
              type: 'string',
              example: 'Public site refresh and launch tasks',
            },
          },
        },
        Project: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            name: {
              type: 'string',
            },
            description: {
              type: 'string',
              nullable: true,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        ProjectWithTasks: {
          allOf: [
            {
              $ref: '#/components/schemas/Project',
            },
            {
              type: 'object',
              properties: {
                tasks: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Task',
                  },
                },
              },
            },
          ],
        },
        CreateTaskInput: {
          type: 'object',
          required: ['title', 'projectId'],
          properties: {
            title: {
              type: 'string',
              example: 'Create login screen',
            },
            projectId: {
              type: 'string',
              format: 'uuid',
            },
          },
        },
        UpdateTaskStatusInput: {
          type: 'object',
          required: ['status'],
          properties: {
            status: {
              type: 'string',
              enum: ['TODO', 'IN_PROGRESS', 'DONE'],
              example: 'IN_PROGRESS',
            },
          },
        },
        Task: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
            },
            title: {
              type: 'string',
            },
            status: {
              type: 'string',
              enum: ['TODO', 'IN_PROGRESS', 'DONE'],
            },
            projectId: {
              type: 'string',
              format: 'uuid',
            },
            userId: {
              type: 'string',
              format: 'uuid',
              nullable: true,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        TaskWithProject: {
          allOf: [
            {
              $ref: '#/components/schemas/Task',
            },
            {
              type: 'object',
              properties: {
                project: {
                  $ref: '#/components/schemas/Project',
                },
              },
            },
          ],
        },
      },
    },
  },
  apis: ['./src/app.ts', './src/modules/**/*.routes.ts'],
});
