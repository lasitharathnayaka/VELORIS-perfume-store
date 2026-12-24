import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import perfumeRoutes from './routes/perfumeRoutes.js';
import collectionRoutes from './routes/collectionRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import customerRoutes from './routes/customerRoutes.js';
import supportRoutes from './routes/supportRoutes.js';
import journalRoutes from './routes/journalRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';

export function createExpressApp() {
  const app = express();

  const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) {
          callback(null, true);
          return;
        }
        const clean = origin.replace(/\/+$/, '');
        if (
          allowedOrigins.includes(clean) ||
          allowedOrigins.includes('*') ||
          clean.endsWith('.vercel.app')
        ) {
          callback(null, true);
        } else {
          callback(null, true);
        }
      },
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

  return app;
}
