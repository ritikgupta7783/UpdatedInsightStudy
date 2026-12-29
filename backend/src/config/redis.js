import { Queue, Worker } from "bullmq";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

const { REDIS_HOST, REDIS_PORT, REDIS_USERNAME, REDIS_PASSWORD, REDIS_TLS } = process.env;

// Redis is optional: without it the server still runs, and stale unverified
// accounts are cleared when the same email signs up again.
const redisConfig = REDIS_HOST
  ? {
      connection: {
        host: REDIS_HOST,
        port: Number(REDIS_PORT) || 6379,
        username: REDIS_USERNAME || "default",
        password: REDIS_PASSWORD,
        ...(REDIS_TLS === "true" && {
          tls: {
            ca: [fs.readFileSync(fileURLToPath(new URL("../../redis_ca.pem", import.meta.url)))],
          },
        }),
      },
    }
  : null;

export { redisConfig, Queue, Worker };
