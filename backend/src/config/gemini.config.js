import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from "dotenv"
dotenv.config()

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDv_kjoPf5_IDE5jZBDcKn3VUd0QkIE7vw");

export const getModel = () => {
    return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
};