// import { performOCR } from '../services/ocr.services.js';
// import { generateAIResponse } from '../services/ai.service.js';


// export const uploadImage = async (req, res, next) => {
//     try {
//         if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
//         const text = await performOCR(req.file.path);
//         const sessionId = 1
//         const response = await generateAIResponse(sessionId, text);
//         res.json({ reply: response });
//     } catch (error) {
//         next(error);
//     }
// };

// export const chat = async (req, res, next) => {
//     try {
//         const { message, sessionId } = req.body;
//         if (!message) return res.status(400).json({ error: 'Message is required' });
//         const response = await generateAIResponse(sessionId, message);
//         res.json({ reply: response });
//     } catch (error) {
//         next(error);
//     }
// };

// export const askQuestion = async (req, res, next) => {
//     try {
//         const { question, sessionId } = req.body;
//         const image = req.file;

//         if (!question && !image) {
//             return res.status(400).json({ error: 'Either question or image is required' });
//         }

//         let prompt = question || '';
//         if (image) {
//             const ocrText = await performOCR(image.buffer);
//             prompt += (prompt ? '\n\n' : '') + `[Image content]: ${ocrText}`;
//         }

//         const response = await generateAIResponse(sessionId || 'default-session', prompt);
//         res.json({
//             success: true,
//             reply: response,
//             isImageQuestion: !!image
//         });
//     } catch (error) {
//         next(error);
//     }
// };


import { performOCR } from '../services/ocr.services.js';
import { generateAIResponse } from '../services/ai.service.js';

export const uploadImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ 
                success: false,
                error: 'No image uploaded' 
            });
        }

        const text = await performOCR(req.file.path);
        const sessionId = req.body.sessionId || 'default-session';
        const response = await generateAIResponse(sessionId, text);
        
        res.json({ 
            success: true,
            reply: response,
            sessionId: sessionId
        });
    } catch (error) {
        next(error);
    }
};

export const chat = async (req, res, next) => {
    try {
        const { message, sessionId } = req.body;
        
        if (!message) {
            return res.status(400).json({ 
                success: false,
                error: 'Message is required' 
            });
        }

        const response = await generateAIResponse(sessionId || 'default-session', message);
        
        res.json({ 
            success: true,
            reply: response,
            sessionId: sessionId || 'default-session'
        });
    } catch (error) {
        next(error);
    }
};

export const askQuestion = async (req, res, next) => {
    try {
        const { question, sessionId } = req.body;
        const image = req.file;

        if (!question && !image) {
            return res.status(400).json({ 
                success: false,
                error: 'Either question or image is required' 
            });
        }

        let prompt = question || '';
        if (image) {
            const ocrText = await performOCR(image.path || image.buffer);
            prompt += (prompt ? '\n\n' : '') + `[Image content]: ${ocrText}`;
        }

        const response = await generateAIResponse(sessionId || 'default-session', prompt);
        
        res.json({
            success: true,
            reply: response,
            sessionId: sessionId || 'default-session',
            isImageQuestion: !!image
        });
    } catch (error) {
        next(error);
    }
};
