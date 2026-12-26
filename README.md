# Task Manager API

A REST API for managing projects and tasks, built with Node.js, Express and TypeScript.

## Features

- User registration with bcrypt password hashing
- Login with JWT tokens that expire after one day
- Protected endpoints for projects and tasks, including task status updates
- Central input validation and error handling
- Hungarian and English responses, selected with the `Accept-Language` header
- Interactive API documentation with Swagger UI in development mode

## Tech stack

- Node.js, Express 5, TypeScript
- PostgreSQL 15 in Docker
- Prisma ORM
- JSON Web Tokens, bcrypt
- i18next, Swagger UI

## Getting started

You need Node.js and Docker Desktop.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file, then fill in the database password and a JWT secret:

   ```bash
   cp .env.example .env
   ```

3. Start the database:

   ```bash
   docker compose up -d
   ```

4. Run the migrations and generate the Prisma client:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:3000`, and the Swagger documentation is at `http://localhost:3000/api-docs`.

## Endpoints

| Method | Path | Login required | Description |
| --- | --- | --- | --- |
| GET | `/` | No | Health check |
| POST | `/users` | No | Register a user |
| POST | `/login` | No | Log in and get a token |
| GET | `/me` | Yes | Current user |
| POST | `/projects` | Yes | Create a project |
| GET | `/projects` | Yes | List projects |
| POST | `/tasks` | Yes | Create a task |
| GET | `/tasks` | Yes | List tasks |
| PATCH | `/tasks/{id}/status` | Yes | Update a task status (`TODO`, `IN_PROGRESS` or `DONE`) |

Send the token in the `Authorization: Bearer <token>` header.

## Tests

```bash
npm test
npm run typecheck
```

## Project structure

```text
src/
  app.ts      middleware, Swagger and routes
  index.ts    starts the server
  config/     environment and Swagger settings
  db/         Prisma client
  middleware/ authentication
  modules/    auth, users, projects and tasks
  shared/     errors, validation and helpers
```

Each module separates routes, controllers, services and validation.

## Status

Work in progress. Next steps:

- Endpoints for team management (the database schema already has teams)
- More tests
