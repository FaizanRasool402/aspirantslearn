import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { connectDB } from './db.js';
import { ensureSeed } from './seed.js';
import publicRoutes from './routes/public.js';
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import seoRoutes, { serveClient } from './routes/seo.js';

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing in server/.env');
  process.exit(1);
}
fs.mkdirSync(path.resolve('uploads'), { recursive: true });

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || true }));
app.use(express.json({ limit: '2mb' }));

app.use('/api', publicRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use(seoRoutes);
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));

const servingClient = serveClient(app);

// errors (multer, bad ids, etc.)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.name === 'CastError' ? 400 : err.code === 'LIMIT_FILE_SIZE' ? 413 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
});

const PORT = process.env.PORT || 5000;
await connectDB();
await ensureSeed();
app.listen(PORT, () => console.log(`✓ API running on http://localhost:${PORT}${servingClient ? ' (serving React build)' : ''}`));
