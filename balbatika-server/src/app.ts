import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import authRouter from './admin/route/auth.route.js';


const app: Application = express();

// Middleware
app.use(
  cors({
    origin: env.CLIENT_SITE_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use("auth/admin/path", authRouter)
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Balbatika server is running' });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error' });
});

// entry point
export default app;