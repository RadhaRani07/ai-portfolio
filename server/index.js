import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRouter from './routes/api.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

// CORS configuration supporting dynamic production frontend URLs
const corsOrigin = process.env.CORS_ORIGIN || process.env.CLIENT_URL || '*';
const allowedOrigins = corsOrigin === '*' ? '*' : corsOrigin.split(',').map(s => s.trim());

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsers with 10MB limit for rich resume documents
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Mount API Routes
app.use('/api', apiRouter);

// Root health ping
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'AI Portfolio Generator Backend API',
    endpoints: {
      health: '/api/health',
      parseResume: '/api/resume/parse',
      extractAI: '/api/ai/extract',
      improveText: '/api/ai/improve',
      preview: '/api/portfolio/preview',
      exportZip: '/api/portfolio/export-zip'
    }
  });
});

// Global Error Handler
app.use(errorHandler);

// Start server if not running in automated test mode
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, HOST, () => {
    console.log(`🚀 AI Portfolio Generator API Server running on http://${HOST}:${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔑 Gemini AI Status: ${process.env.GEMINI_API_KEY ? 'Configured ✅' : 'Running in Heuristic Fallback Mode ⚙️'}`);
    console.log(`🌐 CORS Allowed Origins: ${Array.isArray(allowedOrigins) ? allowedOrigins.join(', ') : allowedOrigins}`);
  });
}

export default app;
