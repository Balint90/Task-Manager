# Task Manager API

Node.js, Express.js, TypeScript and Prisma based REST API for managing users, projects and tasks.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Swagger UI

## Requirements

- Node.js
- Docker Desktop

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

3. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

4. Run database migrations:

   ```bash
   npx prisma migrate dev
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:3000`.

In development, Swagger UI is available at `http://localhost:3000/api-docs`.

## Useful Scripts

```bash
npm run dev
npm test
npm run typecheck
```

## Current Endpoints

- `GET /`
- `POST /users`
- `POST /login`
- `GET /me`
- `POST /projects`
- `GET /projects`
- `POST /tasks`
- `GET /tasks`
- `PATCH /tasks/{id}/status`

## Architecture

The backend uses a modular Express structure:

- `src/app.ts` wires middleware, Swagger and routers together.
- `src/index.ts` starts the HTTP server.
- `src/config` contains environment and Swagger configuration.
- `src/db` contains the Prisma client setup.
- `src/middleware` contains Express middleware.
- `src/modules` contains feature modules.
- `src/shared` contains cross-cutting helpers, errors and shared types.

Feature modules are organized by responsibility:

- `*.routes.ts` maps HTTP routes to controllers.
- `*.controller.ts` handles request/response concerns.
- `*.service.ts` contains business rules.
- `*.repository.ts` talks to Prisma.
- `*.validation.ts` validates incoming input.
