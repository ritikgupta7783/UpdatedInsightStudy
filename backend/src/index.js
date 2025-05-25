import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './lib/db.js';
import authroute from './route/auth.route.js';
import chatbotRoutes from './route/chatbot.route.js';
import errorHandler from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import { userDeletionWorker } from './workers/workers.js';
import { fileURLToPath } from 'url';
import path from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


app.use(cors({
    origin:process.env.NODE_ENV==="development"?process.env.CORS_ORIGIN_LOCAL:process.env.CORS_ORIGIN_PROD,
    credentials: true,
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// app.use(express.static(path.join(__dirname, '../frontend/public')));

// Serve Vite frontend build
app.use(express.static(path.join(__dirname, '../frontend/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});



// API Routes only
app.use('/api/v1/bot', chatbotRoutes);

app.use('/api/v1/auth', authroute);

app.use(errorHandler);

app.listen(process.env.PORT||5000, () => {
  console.log('Server is running on http://localhost:5003');
  connectDB();
  userDeletionWorker;
});