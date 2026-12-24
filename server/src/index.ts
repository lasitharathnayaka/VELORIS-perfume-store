import 'dotenv/config';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { connectDatabase } from './config/db.js';
import { seedDatabase } from './seed/seedData.js';
import { createExpressApp } from './app.js';

const PORT = Number(process.env.PORT) || 5000;
const ALLOWED_ORIGINS = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

async function bootstrap() {
  await connectDatabase();
  await seedDatabase(false);

  const app = createExpressApp();
  const server = http.createServer(app);

  const io = new SocketIOServer(server, {
    cors: {
      origin: ALLOWED_ORIGINS,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    },
  });

  app.set('io', io);

  io.on('connection', (socket) => {
    console.log(`[VELORIS SOCKET] Client connected: ${socket.id}`);
    socket.on('disconnect', () => {
      console.log(`[VELORIS SOCKET] Client disconnected: ${socket.id}`);
    });
  });

  server.listen(PORT, () => {
    console.log(`[VELORIS API] Running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('[VELORIS API] Fatal startup error:', err);
  process.exit(1);
});
