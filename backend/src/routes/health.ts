import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({ status: 'ok', commit: process.env.COMMIT_SHA ?? null });
});
