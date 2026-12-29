import { createWorker } from 'tesseract.js';

let workerPromise; // Shared worker, created on first use

const getWorker = () => {
    workerPromise ??= createWorker('eng').catch((error) => {
        workerPromise = undefined; // allow a retry on the next request
        throw error;
    });
    return workerPromise;
};

export const performOCR = async (image) => {
    try {
        const worker = await getWorker();
        const { data: { text } } = await worker.recognize(image);
        return text;
    } catch (error) {
        console.error("OCR processing failed", error);
        throw new Error("OCR processing error");
    }
};
