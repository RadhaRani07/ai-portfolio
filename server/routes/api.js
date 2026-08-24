import { Router } from 'express';
import { upload } from '../middleware/uploadMiddleware.js';
import { parseResumeFile } from '../controllers/resumeController.js';
import { extractStructuredResume, improveResumeText, validateResumeJson } from '../controllers/aiController.js';
import { generatePortfolioPreview, exportPortfolioZip } from '../controllers/portfolioController.js';

const router = Router();

// Health Check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'AI Portfolio Generator Backend',
    timestamp: new Date().toISOString(),
    aiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== '')
  });
});

// Resume Ingestion Routes
router.post('/resume/parse', upload.single('resume'), parseResumeFile);

// AI & Schema Routes
router.post('/ai/extract', extractStructuredResume);
router.post('/ai/improve', improveResumeText);
router.post('/resume/validate', validateResumeJson);

// Portfolio & Export Routes
router.post('/portfolio/preview', generatePortfolioPreview);
router.post('/portfolio/export-zip', exportPortfolioZip);

export default router;
