import path from 'node:path';
import express from 'express';
import cookieParser from 'cookie-parser';

import { migrate } from '@/db/migrate';
import { healthRouter } from '@/routes/health';
import { analyticsRouter } from '@/routes/analytics';

const port = parseInt(process.env.PORT || '3000', 10);
const staticDir = process.env.STATIC_DIR ?? path.resolve(import.meta.dirname, '../../client/dist');

async function main() {
  await migrate();

  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());

  app.use('/api/health', healthRouter);
  app.use('/api/analytics', analyticsRouter);

  app.use(express.static(staticDir, { index: false, maxAge: '1h' }));
  app.get(/^(?!\/api\/).*/, (_req, res) => {
    res.sendFile(path.join(staticDir, 'index.html'));
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`> CV ready on http://0.0.0.0:${port} (commit ${process.env.COMMIT_SHA ?? 'dev'})`);
  });
}

main().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
