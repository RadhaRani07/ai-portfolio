/**
 * Global error handler middleware providing clean, user-friendly error messages
 * without exposing internal server stack traces in production.
 */
export function errorHandler(err, req, res, next) {
  console.error('[API Error]:', err.message || err);

  // Multer size or upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      error: 'File size exceeds the 10MB limit. Please upload a smaller resume file.'
    });
  }

  // Zod validation errors
  if (err.name === 'ZodError') {
    return res.status(422).json({
      success: false,
      error: 'Resume data validation failed.',
      details: err.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
    });
  }

  const statusCode = err.statusCode || 500;
  const userMessage = err.userMessage || err.message || 'An unexpected error occurred while processing your request.';

  res.status(statusCode).json({
    success: false,
    error: userMessage
  });
}
