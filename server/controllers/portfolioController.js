import archiver from 'archiver';
import { generatePortfolioBundle } from '../services/templateEngine.js';
import { validateAndSanitizeResumeData } from '../schemas/resumeSchema.js';

/**
 * Generates standalone HTML for previewing.
 */
export async function generatePortfolioPreview(req, res, next) {
  try {
    const resumeData = validateAndSanitizeResumeData(req.body.resumeData || req.body);
    const template = req.body.template || resumeData.meta?.template || 'modern-developer';

    const bundle = generatePortfolioBundle(resumeData, template);

    res.status(200).json({
      success: true,
      html: bundle.html,
      css: bundle.css,
      js: bundle.js,
      template
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Packages the generated portfolio into a complete deployable ZIP archive.
 * Creates a complete in-memory buffer before transmitting to guarantee full integrity
 * and correct Content-Length headers.
 */
export async function exportPortfolioZip(req, res, next) {
  try {
    const resumeData = validateAndSanitizeResumeData(req.body.resumeData || req.body);
    const template = req.body.template || resumeData.meta?.template || 'modern-developer';

    const bundle = generatePortfolioBundle(resumeData, template);
    const userName = (resumeData.personal?.fullName || 'portfolio')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'developer';
    const filename = `${userName}-portfolio.zip`;

    // Generate ZIP into a complete Buffer
    const zipBuffer = await new Promise((resolve, reject) => {
      const archive = archiver('zip', {
        zlib: { level: 9 } // Maximum compression
      });

      const chunks = [];

      archive.on('data', (chunk) => chunks.push(chunk));
      archive.on('end', () => {
        const fullBuffer = Buffer.concat(chunks);
        resolve(fullBuffer);
      });
      archive.on('error', (err) => reject(err));

      // Append generated portfolio files (both root and assets/ directory for maximum compatibility)
      archive.append(bundle.html, { name: 'index.html' });
      archive.append(bundle.css, { name: 'styles.css' });
      archive.append(bundle.js, { name: 'script.js' });
      archive.append(bundle.css, { name: 'assets/styles.css' });
      archive.append(bundle.js, { name: 'assets/script.js' });
      archive.append(bundle.readme, { name: 'README.md' });

      archive.finalize();
    });

    if (!zipBuffer || zipBuffer.length === 0) {
      throw new Error('Failed to generate ZIP content: buffer is empty.');
    }

    // Set complete, unambiguous binary headers
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', zipBuffer.length);
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');

    res.status(200).end(zipBuffer);
  } catch (error) {
    console.error('Error generating portfolio ZIP:', error);
    next(error);
  }
}
