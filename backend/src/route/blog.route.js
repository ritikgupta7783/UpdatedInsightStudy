import express from 'express';
import multer from 'multer';
import { protectroute } from '../middleware/auth.middleware.js';
import { requireAdmin } from '../middleware/admin.middleware.js';
import { rateLimit } from '../middleware/rateLimit.middleware.js';
import { createCategory, createPost, deletePost, getCategories, getPost, listAdminPosts, listPosts, publishPost, unpublishPost, updatePost, uploadCover } from '../controller/blog.controller.js';

const router = express.Router();
const limit = (max) => rateLimit({ windowMs: 15 * 60 * 1000, max });
const imageTypes = new Map([['image/jpeg', 'jpg'], ['image/png', 'png'], ['image/webp', 'webp']]);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => imageTypes.has(file.mimetype) ? callback(null, true) : callback(new Error('Only JPG, PNG and WebP images are allowed.')),
});

router.get('/', limit(120), listPosts);
router.get('/categories', limit(120), getCategories);
router.get('/admin', protectroute, requireAdmin, limit(60), listAdminPosts);
router.post('/admin/categories', protectroute, requireAdmin, limit(20), createCategory);
router.post('/admin', protectroute, requireAdmin, limit(30), createPost);
router.put('/admin/:id', protectroute, requireAdmin, limit(60), updatePost);
router.post('/admin/:id/publish', protectroute, requireAdmin, limit(30), publishPost);
router.post('/admin/:id/unpublish', protectroute, requireAdmin, limit(30), unpublishPost);
router.delete('/admin/:id', protectroute, requireAdmin, limit(30), deletePost);
router.post('/admin/upload', protectroute, requireAdmin, limit(20), upload.single('image'), uploadCover);
router.get('/:slug', limit(120), getPost);

export default router;
