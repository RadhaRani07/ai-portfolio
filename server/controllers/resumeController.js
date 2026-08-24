import { extractTextFromBuffer } from '../services/parserService.js';

/**
 * Controller to handle resume file upload and text extraction.
 */
export async function parseResumeFile(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded. Please upload a PDF or Word (.docx) document.'
      });
    }

    const { buffer, mimetype, originalname, size } = req.file;

    // Extract text safely in memory
    const extractedText = await extractTextFromBuffer(buffer, mimetype, originalname);

    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No readable text could be found in the uploaded resume.'
      });
    }

    res.status(200).json({
      success: true,
      text: extractedText,
      fileInfo: {
        name: originalname,
        size: `${(size / 1024).toFixed(1)} KB`,
        type: mimetype
      }
    });
  } catch (error) {
    next(error);
  }
}
