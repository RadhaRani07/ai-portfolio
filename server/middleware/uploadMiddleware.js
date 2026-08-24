import multer from 'multer';

// Use memory storage so no files are permanently saved to disk (Privacy & Security)
const storage = multer.memoryStorage();

const ALLOWED_MIMETYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'text/plain',
  'text/markdown'
];

const fileFilter = (req, file, cb) => {
  const ext = file.originalname.toLowerCase().split('.').pop();
  if (
    ALLOWED_MIMETYPES.includes(file.mimetype) ||
    ['pdf', 'docx', 'doc', 'txt', 'md'].includes(ext)
  ) {
    cb(null, true);
  } else {
    cb(
      new Error(
        'Invalid file type. Please upload a PDF (.pdf), Word document (.docx/.doc), or Plain Text (.txt) file.'
      ),
      false
    );
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10 MB maximum
  },
  fileFilter
});
