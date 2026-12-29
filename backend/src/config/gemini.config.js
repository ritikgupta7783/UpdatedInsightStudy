import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from "dotenv"
dotenv.config()

export const getModel = () => {
    if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    return genAI.getGenerativeModel({ model: process.env.GEMINI_MODEL || "gemini-3.8-flash" });
};
