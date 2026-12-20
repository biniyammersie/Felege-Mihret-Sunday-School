import cors from 'cors';
import express from 'express';
import apiRoutes from './routes/index.js';

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.json({
    name: 'Felege Mihret Sunday School API',
    status: 'running',
    health: '/api/health',
  });
});

app.use('/api', apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

export default app;
