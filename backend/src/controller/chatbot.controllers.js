import { performOCR } from '../services/ocr.services.js';
import { generateAIResponse } from '../services/ai.service.js';

const MAX_MESSAGE_LENGTH = 8000;

const readText = (value) => (typeof value === 'string' ? value.trim().slice(0, MAX_MESSAGE_LENGTH) : '');
const readSessionId = (value) => readText(value).slice(0, 100);

export const uploadImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, error: 'No image uploaded' });
        }

        const question = readText(req.body?.message);
        const sessionId = readSessionId(req.body?.sessionId);
        const text = await performOCR(req.file.buffer);
        const prompt = [question, `[Image content]: ${text}`].filter(Boolean).join('\n\n');
        const reply = await generateAIResponse(sessionId, prompt);

        res.json({ success: true, reply, sessionId, includesQuestion: true });
    } catch (error) {
        next(error);
    }
};

export const chat = async (req, res, next) => {
    try {
        const message = readText(req.body?.message);
        if (!message) {
            return res.status(400).json({ success: false, error: 'Message is required' });
        }

        const sessionId = readSessionId(req.body?.sessionId);
        const reply = await generateAIResponse(sessionId, message);

        res.json({ success: true, reply, sessionId });
    } catch (error) {
        next(error);
    }
};
