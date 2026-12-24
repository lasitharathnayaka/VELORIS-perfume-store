import 'dotenv/config';
import http from 'http';
import express from 'express';
import cors from 'cors';
import { Server as SocketIOServer } from 'socket.io';
import { connectDatabase } from './config/db.js';
import { seedDatabase } from './seed/seedData.js';
import authRoutes from './routes/authRoutes.js';
import perfumeRoutes from './routes/perfumeRoutes.js';
import collectionRoutes from './routes/collectionRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import supportRoutes from './routes/supportRoutes.js';
import journalRoutes from './routes/journalRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';

const PORT = Number(process.env.PORT) || 5000;
const ALLOWED_ORIGINS = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

async function bootstrap() {
  await connectDatabase();
  await seedDatabase(false);

  const app = express();
  const server = http.createServer(app);

  const corsOrigin = (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    if (!origin) {
      callback(null, true);
      return;
    }
    const clean = origin.replace(/\/+$/, '');
    if (ALLOWED_ORIGINS.includes(clean) || ALLOWED_ORIGINS.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked for origin: ${origin}`));
    }
  };

  const io = new SocketIOServer(server, {
    cors: {
      origin: ALLOWED_ORIGINS,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    },
  });

  app.set('io', io);

  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    })
  );
  // Allow up to 10MB JSON payloads for bottle image uploads
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'VELORIS MERN API',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/perfumes', perfumeRoutes);
  app.use('/api/collections', collectionRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/customers', customerRoutes);
  app.use('/api/support', supportRoutes);
  app.use('/api/articles', journalRoutes);
  app.use('/api', settingsRoutes);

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
