import { extractResumeWithAI, improveTextWithAI } from '../services/geminiService.js';
import { validateAndSanitizeResumeData } from '../schemas/resumeSchema.js';

/**
 * Controller to extract structured resume JSON using AI or heuristic parser.
 */
export async function extractStructuredResume(req, res, next) {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Resume text is required for structured extraction.'
      });
    }

    const { data, source, message } = await extractResumeWithAI(text);

    res.status(200).json({
      success: true,
      data,
      source,
      message
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Controller to improve or polish specific resume text sections (summary, bullet point).
 */
export async function improveResumeText(req, res, next) {
  try {
    const { text, type, tone, context } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Text to improve is required.'
      });
    }

    const result = await improveTextWithAI({ text, type, tone, context });

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Controller to validate user-edited resume data.
 */
export async function validateResumeJson(req, res, next) {
  try {
    const validated = validateAndSanitizeResumeData(req.body);
    res.status(200).json({
      success: true,
      data: validated
    });
  } catch (error) {
    next(error);
  }
}
