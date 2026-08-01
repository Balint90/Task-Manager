# Task Manager API 🚀

Egy modern, Node.js alapú REST API feladatok, projektek és csapatok kezelésére.

## 🛠️ Használt Technológiák

- **Környezet:** Node.js
- **Keretrendszer:** Express.js
- **Nyelv:** TypeScript
- **Adatbázis:** PostgreSQL (Docker)
- **ORM:** Prisma

## ⚙️ Telepítés és Futtatás

### Előfeltételek

- Node.js telepítve
- Docker Desktop telepítve és fut

### Lépések

1. **Függőségek telepítése:**

   ```bash
   npm install
   ```

2. **Adatbázis indítása:**

   Bash
   docker compose up -d

3. **Környezeti változók beállítása:**
   Másold a `.env.example` fájlt az `.env` fájlba és töltsd ki az adatbázis hitelesítő adatait:

   bash
   cp .env.example .env

4. **Adatbázis migrációk futtatása:**

   Bash
   npx prisma migrate dev

5. **Fejlesztői szerver indítása:**

   Bash
   npm run dev

   A szerver a http://localhost:3000 címen lesz elérhető.

# Task Manager API 🚀

A modern, Node.js-based REST API for managing tasks, projects, and teams.

## 🛠️ Tech Stack

- **Environment:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL (Docker)
- **ORM:** Prisma

## ⚙️ Installation and Setup

### Prerequisites

- Node.js installed
- Docker Desktop installed and running

### Steps to Run

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the database:**

   Bash
   docker compose up -d

3. **Configure environment variables:**
   Copy the `.env.example` file to `.env` and fill in your database credentials:

   ```bash
   cp .env.example .env
   ```

4. **Run database migrations:**

   Bash
   npx prisma migrate dev

5. **Start the development server:**

   Bash
   npm run dev

   The server will be available at http://localhost:3000.
