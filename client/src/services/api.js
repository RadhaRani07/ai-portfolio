/**
 * Frontend API Service
 * Secure communication layer for resume parsing, AI extraction, improvement, and ZIP export.
 */

// Configurable API base URL: Uses VITE_API_URL in production or defaults to /api (local Vite proxy)
const customApiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_BASE = customApiUrl ? `${customApiUrl}/api` : '/api';

export async function checkServerHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    return await res.json();
  } catch (err) {
    console.error('Failed to reach backend server:', err);
    return { status: 'error', message: err.message };
  }
}

/**
 * Uploads a resume file (PDF or DOCX) to the backend for text extraction.
 * @param {File} file 
 * @returns {Promise<{ success: boolean, text: string, fileInfo: object }>}
 */
export async function uploadAndParseResumeFile(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch(`${API_BASE}/resume/parse`, {
    method: 'POST',
    body: formData
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to parse resume file.');
  }

  return data;
}

/**
 * Sends raw resume text to Gemini AI for structured JSON extraction.
 * @param {string} text 
 * @returns {Promise<{ success: boolean, data: any, source: string, message?: string }>}
 */
export async function extractStructuredResume(text) {
  const res = await fetch(`${API_BASE}/ai/extract`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to extract structured data from resume.');
  }

  return data;
}

/**
 * Requests AI improvement for specific text content (grounded in facts).
 * @param {object} params
 * @param {string} params.text
 * @param {string} params.type
 * @param {string} params.tone
 * @param {string} [params.context]
 * @returns {Promise<{ success: boolean, improvedText: string, changesMade: string, aiAssisted: boolean }>}
 */
export async function improveResumeText({ text, type = 'bullet', tone = 'action-oriented', context = '' }) {
  const res = await fetch(`${API_BASE}/ai/improve`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text, type, tone, context })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to improve text with AI.');
  }

  return data;
}

/**
 * Requests HTML preview for current resume state and template.
 * @param {object} resumeData 
 * @param {string} template 
 * @returns {Promise<{ success: boolean, html: string, css: string, js: string }>}
 */
export async function fetchPortfolioPreview(resumeData, template) {
  const res = await fetch(`${API_BASE}/portfolio/preview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ resumeData, template })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to generate preview.');
  }

  return data;
}

/**
 * Downloads deployable ZIP archive containing all static assets.
 * Validates non-zero content and handles binary download reliably.
 * @param {object} resumeData 
 * @param {string} template 
 */
export async function downloadPortfolioZip(resumeData, template) {
  const res = await fetch(`${API_BASE}/portfolio/export-zip`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ resumeData, template })
  });

  // Check HTTP response status
  if (!res.ok) {
    let errorMessage = 'Failed to download portfolio ZIP.';
    try {
      const errorData = await res.json();
      if (errorData?.error) errorMessage = errorData.error;
    } catch {
      errorMessage = `Server error (${res.status}: ${res.statusText})`;
    }
    throw new Error(errorMessage);
  }

  // Receive response as ArrayBuffer to ensure binary data is intact
  const arrayBuffer = await res.arrayBuffer();
  if (!arrayBuffer || arrayBuffer.byteLength === 0) {
    throw new Error('Downloaded portfolio archive is empty (0 bytes). Please try again.');
  }

  // Parse filename from Content-Disposition header if present
  let filename = '';
  const disposition = res.headers.get('content-disposition');
  if (disposition && disposition.includes('filename=')) {
    const match = disposition.match(/filename="?([^"]+)"?/);
    if (match && match[1]) {
      filename = match[1];
    }
  }

  if (!filename) {
    const userName = (resumeData?.personal?.fullName || 'portfolio')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'developer';
    filename = `${userName}-portfolio.zip`;
  }

  // Create binary Blob with exact ZIP MIME type
  const blob = new Blob([arrayBuffer], { type: 'application/zip' });
  if (blob.size === 0) {
    throw new Error('Created ZIP blob has 0 bytes.');
  }

  const downloadUrl = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  // Cleanup after trigger
  setTimeout(() => {
    window.URL.revokeObjectURL(downloadUrl);
    a.remove();
  }, 200);

  return { filename, size: blob.size };
}
