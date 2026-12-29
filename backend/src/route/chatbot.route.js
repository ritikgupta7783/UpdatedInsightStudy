import express from 'express';
import { upload } from '../config/multer.config.js';
import { uploadImage, chat } from '../controller/chatbot.controllers.js';
import { rateLimit } from '../middleware/rateLimit.middleware.js';

const router = express.Router();

// The chatbot is public, so cap usage to protect the Gemini quota.
router.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 30 }));

router.post('/upload', upload.single('image'), uploadImage);
router.post('/chat', chat);

export default router;
