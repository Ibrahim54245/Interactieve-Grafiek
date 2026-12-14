import 'dotenv/config';
import { timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createPool } from 'mysql2/promise';
import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import { validateQuickscan } from './validation.js';

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(express.json({ limit: '16kb' }));

let pool;
let configuration;

function getConfiguration() {
  const requiredNames = [
    'MYSQLHOST',
    'MYSQLUSER',
    'MYSQLPASSWORD',
    'MYSQLDATABASE',
    'ADMIN_EMAIL',
    'ADMIN_PASSWORD',
    'JWT_SECRET',
    'FRONTEND_ORIGIN'
  ];
  const missing = requiredNames.filter(name => !process.env[name]?.trim());
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (Buffer.byteLength(jwtSecret) < 32) {
    throw new Error('JWT_SECRET must contain at least 32 bytes.');
  }
  if (process.env.ADMIN_PASSWORD.length < 12) {
    throw new Error('ADMIN_PASSWORD must contain at least 12 characters.');
  }

  const frontendOrigin = new URL(process.env.FRONTEND_ORIGIN).origin;
  return {
    mysql: {
      host: process.env.MYSQLHOST,
      port: Number(process.env.MYSQLPORT || 3306),
      user: process.env.MYSQLUSER,
      password: process.env.MYSQLPASSWORD,
      database: process.env.MYSQLDATABASE,
      waitForConnections: true,
      connectionLimit: 5,
      charset: 'utf8mb4'
    },
    adminEmail: process.env.ADMIN_EMAIL.trim().toLowerCase(),
    adminPassword: process.env.ADMIN_PASSWORD,
    jwtSecret,
    frontendOrigin
  };
}

async function initializeDatabase() {
  const schema = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
  const statements = schema
    .split(/;\s*(?:\r?\n|$)/)
    .map(statement => statement.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await pool.query(statement);
  }
}

function constantTimeEqual(left, right) {
  const leftBytes = Buffer.from(left);
  const rightBytes = Buffer.from(right);
  return leftBytes.length === rightBytes.length &&
    timingSafeEqual(leftBytes, rightBytes);
}

function requireAuthentication(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer ([A-Za-z0-9._-]+)$/);
  if (!match) {
    return res.status(401).json({ error: 'Meld je aan om op te slaan.' });
  }

  try {
    const claims = jwt.verify(match[1], configuration.jwtSecret, {
      algorithms: ['HS256'],
      issuer: 'quickscan-api',
      audience: 'quickscan-site'
    });
    if (typeof claims === 'string' || typeof claims.sub !== 'string') {
      return res.status(401).json({ error: 'Sessie is ongeldig. Meld je opnieuw aan.' });
    }
    req.userEmail = claims.sub;
    return next();
  } catch {
    return res.status(401).json({ error: 'Sessie is verlopen. Meld je opnieuw aan.' });
  }
}

app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || origin === configuration.frontendOrigin);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
}));

app.get('/healthz', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ status: 'ok' });
  } catch (error) {
    console.error('Database health check failed:', error);
    return res.status(503).json({ status: 'unavailable' });
  }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Te veel inlogpogingen. Probeer het later opnieuw.' }
});

app.post('/api/session', loginLimiter, (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const validEmail = constantTimeEqual(email, configuration.adminEmail);
  const validPassword = constantTimeEqual(password, configuration.adminPassword);

  if (!validEmail || !validPassword) {
    return res.status(401).json({ error: 'E-mailadres of wachtwoord is onjuist.' });
  }

  const token = jwt.sign({ sub: configuration.adminEmail }, configuration.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: '2h',
    issuer: 'quickscan-api',
    audience: 'quickscan-site'
  });
  return res.json({ token, expiresInSeconds: 7200 });
});

app.post('/api/quickscans', requireAuthentication, async (req, res) => {
  const validation = validateQuickscan(req.body);
  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();
    const [submission] = await connection.execute(
      'INSERT INTO quickscans (hora_reference, process_name, submitted_by) VALUES (?, ?, ?)',
      [validation.value.horaReference, validation.value.processName, req.userEmail]
    );

    for (const item of validation.value.items) {
      await connection.execute(
        'INSERT INTO quickscan_answers (quickscan_id, topic_id, chance, consequence) VALUES (?, ?, ?, ?)',
        [submission.insertId, item.topicId, item.chance, item.consequence]
      );
    }

    await connection.commit();
    return res.status(201).json({ id: submission.insertId });
  } catch (error) {
    if (connection) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error('Quickscan transaction rollback failed:', rollbackError);
      }
    }
    console.error('Quickscan could not be saved:', error);
    return res.status(500).json({ error: 'Opslaan in de database is mislukt.' });
  } finally {
    connection?.release();
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint niet gevonden.' });
});

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'De inzending is te groot.' });
  }
  console.error('API request failed:', error);
  return res.status(400).json({ error: 'Ongeldig API-verzoek.' });
});

async function start() {
  configuration = getConfiguration();
  pool = createPool(configuration.mysql);
  await initializeDatabase();
  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Quickscan API listening on port ${port}.`);
  });
}

start().catch(async error => {
  console.error('Quickscan API startup failed:', error);
  if (pool) await pool.end();
  process.exitCode = 1;
});
