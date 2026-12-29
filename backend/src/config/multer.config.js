import multer from 'multer';
import path from 'path';

const allowedExtensions = ['.png', '.jpg', '.jpeg'];
const allowedTypes = ['image/png', 'image/jpeg'];

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExtensions.includes(ext) && allowedTypes.includes(file.mimetype)) return cb(null, true);
    cb(new Error('Invalid file type'), false);
};

// Images are only needed for OCR, so they stay in memory and are never written to disk.
export const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024, files: 1 }
});
