// import { recognize } from 'node-tesseract-ocr';
// import config from '../config/tesseract.config.js';
// import fs from 'fs/promises';

// // Windows-specific setup
// if (process.platform === 'win32') {
//     process.env.PATH += ';C:\\Program Files\\Tesseract-OCR';
//     process.env.TESSDATA_PREFIX = 'C:\\Program Files\\Tesseract-OCR\\tessdata';
// }

// export const performOCR = async (imagePath) => {
//     try {
//         const text = await recognize(imagePath, {
//             ...config,
//             // Escape spaces in file paths for Windows
//             input: imagePath.replace(/ /g, '\\ ')
//         });
        
//         await fs.unlink(imagePath);
//         return text;
//     } catch (error) {
//         await fs.unlink(imagePath).catch(() => {});
//         throw error;
//     }
// };
import { createWorker } from 'tesseract.js';
import fs from 'fs/promises';

let worker; // Singleton worker instance

const initializeWorker = async () => {
    if (!worker) {
        worker = await createWorker('eng'); // Preload worker once
        console.log("OCR Worker initialized ✅");
    }
};

export const performOCR = async (imagePath) => {
    try {
        if (!worker) await initializeWorker(); // Ensure worker is ready
        
        const { data: { text } } = await worker.recognize(imagePath);
        
        // Attempt to delete the image, but don't crash if it fails
        try {
            await fs.unlink(imagePath);
        } catch (fsError) {
            console.warn(`Failed to delete image: ${imagePath}`, fsError);
        }

        return text;
    } catch (error) {
        console.error("OCR processing failed ❌", error);
        throw new Error("OCR processing error");
    }
};

// Shutdown function for cleanup (use when server stops)
export const shutdownOCRWorker = async () => {
    if (worker) {
        await worker.terminate();
        console.log("OCR Worker terminated 🔄");
    }
};
