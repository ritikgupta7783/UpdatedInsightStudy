import express from 'express';
import { upload } from '../config/multer.config.js';
import { uploadImage, chat } from '../controller/chatbot.controllers.js';

const router = express.Router();


router.post('/upload', upload.single('image'), uploadImage);
// router.post('/upload',uploadImage);
router.post('/chat', chat);




export default router;