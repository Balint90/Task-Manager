import express, { Response } from "express";
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import dotenv from 'dotenv';

import { PrismaClient } from './generated/prisma';

import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

import middleware from 'i18next-http-middleware';
import i18next from './i18n';

import bcrypt from 'bcrypt';

import jwt from 'jsonwebtoken';

import { authenticate, AuthRequest } from './middleware/auth';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const environment = process.env.NODE_ENV || 'development';

// Adatbázis kapcsolat kiépítése az adapterrel
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// FONTOS: Ez teszi lehetővé, hogy az Express olvassa a JSON formátumú kéréseket (POST body)
app.use(express.json());
// i18next middleware
app.use(middleware.handle(i18next));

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
    // Ez mondja meg a Swaggernek, hogy JWT tokeneket használunk
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  // Set the location of JSDoc comments for Swagger
  apis: ['./src/index.ts'],
};

// Only in dev env: Generate docs based on the config and make it available on the /api-docs path
if (environment === 'development') {
  const swaggerSpec = swaggerJsdoc(swaggerOptions);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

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

/**
 * @openapi
 * /users:
 *   post:
 *     summary: Új felhasználó létrehozása (Regisztráció)
 *     description: Létrehoz egy új felhasználót az adatbázisban.
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *         description: A válasz nyelve (pl. en, hu)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *             properties:
 *               userName:
 *                 type: string
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Felhasználó sikeresen létrehozva
 *       400:
 *         description: Validációs hiba vagy a felhasználó már létezik
 */
app.post('/users', async (req, res) => {
  try {
    const { userName, firstName, lastName, email, password } = req.body;

    // 1. Egyszerű validáció: ellenőrizzük, hogy minden kötelező adat megérkezett-e
    if (!userName || !firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: req.t('errors.requiredFields') });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 2. Felhasználó elmentése a Prismán keresztül
    const newUser = await prisma.user.create({
      data: {
        userName,
        firstName,
        lastName,
        email,
        password: hashedPassword,
      },
    });

    // 3. Sikeres válasz (a jelszót biztonsági okokból nem küldjük vissza!)
    res.status(201).json({
      id: newUser.id,
      userName: newUser.userName,
      email: newUser.email,
      createdAt: newUser.createdAt
    });

  } catch (error: any) {
    // P2002 a Prisma hibakódja arra, ha a @unique megszorítás elbukik (pl. foglalt email)
    if (error.code === 'P2002') {
      return res.status(400).json({ error: req.t('errors.duplicateUser') });
    }

    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

/**
 * @openapi
 * /login:
 *   post:
 *     summary: Bejelentkezés (Login)
 *     description: Ellenőrzi a hitelesítő adatokat és visszaad egy JWT tokent.
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *         description: A válasz nyelve (pl. en, hu)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Sikeres bejelentkezés (Token visszaadva)
 *       400:
 *         description: Hiányzó adatok
 *       401:
 *         description: Hibás hitelesítő adatok
 */
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: req.t('errors.requiredFields') });
    }

    // 1. Felhasználó megkeresése email alapján
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: req.t('errors.invalidCredentials') });
    }

    // 2. Jelszó ellenőrzése bcrypt-tel (összehasonlítja a beírt nyers jelszót a hash-sel)
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: req.t('errors.invalidCredentials') });
    }

    // 3. JWT token generálása (a payload-ba csak az ID-t rakjuk, érzékeny adatot SOHA)
    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET!,
      { expiresIn: '1d' } // A token 1 nap után lejár
    );

    // 4. Utolsó bejelentkezés idejének frissítése a te saját Prisma modelled alapján!
    await prisma.user.update({
      where: { id: user.id },
      data: { loggedIn: new Date() }
    });

    // 5. Válasz visszaküldése a kliensnek
    res.status(200).json({
      token,
      user: {
        id: user.id,
        userName: user.userName,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

/**
 * @openapi
 * /me:
 *   get:
 *     summary: Saját profil lekérdezése
 *     description: Visszaadja a bejelentkezett felhasználó adatait. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: header
 *         name: Accept-Language
 *         schema:
 *           type: string
 *           default: hu
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 *       401:
 *         description: Nincs vagy érvénytelen token
 */
// Figyeld meg: app.get(útvonal, MIDDLEWARE, végpont_logika)
app.get('/me', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    // A req.userId-t az authenticate middleware tette rá a kérésre!
    const user = await prisma.user.findUnique({
      where: { id: req.userId! },
      // A select-tel biztosítjuk, hogy a jelszót soha ne küldjük vissza!
      select: {
        id: true,
        userName: true,
        firstName: true,
        lastName: true,
        email: true,
        createdAt: true,
      }
    });

    if (!user) {
      // Ha valamiért törölték volna a felhasználót a token kiadása óta
      return res.status(401).json({ error: req.t('errors.invalidToken') });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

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
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Projekt sikeresen létrehozva
 */
app.post('/projects', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: req.t('errors.requiredFields') });
    }

    const newProject = await prisma.project.create({
      data: { name, description },
    });

    res.status(201).json(newProject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Új feladat létrehozása
 *     description: Létrehoz egy új feladatot egy meglévő projekthez. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - projectId
 *             properties:
 *               title:
 *                 type: string
 *               projectId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Feladat sikeresen létrehozva
 */
app.post('/tasks', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { title, projectId } = req.body;

    if (!title || !projectId) {
      return res.status(400).json({ error: req.t('errors.requiredFields') });
    }

    // Ellenőrizzük, hogy létezik-e a megadott projekt
    const projectExists = await prisma.project.findUnique({
      where: { id: projectId }
    });

    if (!projectExists) {
      return res.status(404).json({ error: req.t('errors.projectNotFound') });
    }

    // Feladat létrehozása. A userId-t a tokenből (middleware) kapjuk, 
    // így automatikusan a beküldőhöz rendeljük (assignee) a feladatot!
    const newTask = await prisma.task.create({
      data: {
        title,
        projectId,
        userId: req.userId,
        status: 'TODO' // Az Enum alapértelmezett értéke
      },
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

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
 */
app.get('/projects', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      // Itt a Prisma varázslat: behúzza a kapcsolódó tábla adatait is!
      include: {
        tasks: true
      }
    });

    res.status(200).json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Saját feladatok listázása
 *     description: Visszaadja a bejelentkezett felhasználóhoz rendelt feladatokat, a projekt adataival együtt. (ZÁRT VÉGPONT)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sikeres lekérdezés
 */
app.get('/tasks', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await prisma.task.findMany({
      where: {
        userId: req.userId // Csak a belépett felhasználó feladatait kérjük le!
      },
      include: {
        project: true // Itt pedig visszafelé működik az include: betölti a projektet, amihez a feladat tartozik
      }
    });

    res.status(200).json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: req.t('errors.internalError') });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`[Server] Running in ${environment} mode at http://localhost:${port}`);
  if (environment === 'development') {
    console.log(`[Swagger] Documentation available at http://localhost:${port}/api-docs`);
  }
});
