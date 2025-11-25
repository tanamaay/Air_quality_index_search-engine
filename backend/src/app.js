import express from 'express';
import cors from 'cors';
import airQualityRoutes from './routes/airQualityRoutes.js';
import config from './config.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    cache: config.cache,
    timestamp: new Date().toISOString()
  });
});

app.use('/api/air-quality', airQualityRoutes);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const message =
    status === 500 ? 'Internal server error. Please try again later.' : err.message;

  res.status(status).json({
    error: message
  });
});

export default app;

