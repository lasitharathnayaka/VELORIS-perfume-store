import type { IncomingMessage, ServerResponse } from 'node:http';
import { connectDatabase } from '../server/src/config/db.js';
import { seedDatabase } from '../server/src/seed/seedData.js';
import { createExpressApp } from '../server/src/app.js';

const app = createExpressApp();

let readyPromise: Promise<void> | null = null;

async function ensureReady() {
  if (!readyPromise) {
    readyPromise = (async () => {
      await connectDatabase();
      await seedDatabase(false);
    })().catch((err) => {
      readyPromise = null;
      throw err;
    });
  }
  await readyPromise;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  await ensureReady();
  return app(req as Parameters<typeof app>[0], res as Parameters<typeof app>[1]);
}
