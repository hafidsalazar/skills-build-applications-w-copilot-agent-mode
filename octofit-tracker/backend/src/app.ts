import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/database';
import apiRouter from './routes/api';

dotenv.config();

export function createApp() {
  const app = express();
  const port = Number(process.env.PORT || 8000);

  app.use(cors());
  app.use(express.json());

  app.get('/', (_req, res) => {
    const codespaceName = process.env.CODESPACE_NAME?.trim();
    const apiBaseUrl = codespaceName
      ? `https://${codespaceName}-8000.app.github.dev/api`
      : `http://localhost:${port}/api`;

    res.json({
      message: 'Octofit backend is running',
      apiBaseUrl,
    });
  });

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      database: db.readyState === 1 ? 'connected' : 'disconnected',
    });
  });

  app.use('/api', apiRouter);

  return { app, port };
}

export const { app, port } = createApp();
