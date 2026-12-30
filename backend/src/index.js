import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { connectDB } from './lib/db.js';
import authroute from './route/auth.route.js';
import chatbotRoutes from './route/chatbot.route.js';
import blogRoutes from './route/blog.route.js';
import { startBlogScheduler } from './workers/blogScheduler.js';
import { seedBlogCategories } from './workers/seedBlogCategories.js';
import errorHandler from './middleware/error.middleware.js';
import { startUserDeletionWorker } from './workers/workers.js';

dotenv.config();

const missing = ['MONGO_URI', 'JWT_SECRET'].filter((name) => !process.env[name]);
if (missing.length) {
  console.error(`Missing environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5003;

// Behind a hosting proxy, this makes req.ip the real client address.
app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 1));

// Comma-separated list of allowed frontend origins.
const origins = (process.env.NODE_ENV === "development"
  ? process.env.CORS_ORIGIN_LOCAL
  : process.env.CORS_ORIGIN_PROD)
  ?.split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(cors({ origin: origins?.length ? origins : false, credentials: true }));
app.use(express.json({ limit: '250kb' }));
app.use(cookieParser());

app.get('/api/v1/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/v1/bot', chatbotRoutes);
app.use('/api/v1/auth', authroute);
app.use('/api/v1/blog', blogRoutes);
app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use(errorHandler);

connectDB()
  .then(async () => {
    await seedBlogCategories();
    startUserDeletionWorker();
    startBlogScheduler();
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch((error) => {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  });
