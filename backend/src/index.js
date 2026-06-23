import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import analyzeRoutes from './routes/analyze.js';
import reportRoutes from './routes/report.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'GitInsight AI' });
});

app.use('/api/auth', authRoutes);
app.use('/api/analyze', analyzeRoutes);
app.use('/api/report', reportRoutes);

async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.warn('MongoDB unavailable, running without persistence:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`GitInsight AI API running on http://localhost:${PORT}`);
  });
}

start();
