# Task Manager API

A REST API for managing projects and tasks, built with Node.js, Express and TypeScript.

## Features

- User registration with bcrypt password hashing
- Login with JWT tokens that expire after one day
- Protected endpoints for creating and listing projects and tasks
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

2. Start the database:

   ```bash
   docker compose up -d
   ```

3. Create your local environment file, then fill in the database credentials and a JWT secret:

   ```bash
   cp .env.example .env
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

Send the token in the `Authorization: Bearer <token>` header.

## Status

Work in progress. The modular rewrite, with input validation, a first test and an endpoint for updating task status, is on the `refactor/project-health-check` branch. Team management is in the database schema, but it has no endpoints yet.
