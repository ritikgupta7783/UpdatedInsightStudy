import { redisConfig, Worker } from "../config/redis.js";
import User from "../model/User.models.js";

// Deletes accounts that are still unverified when their job fires.
export const startUserDeletionWorker = () => {
  if (!redisConfig) {
    console.warn("REDIS_HOST is not set: user deletion worker disabled.");
    return null;
  }

  const worker = new Worker(
    "userDeletionQueue",
    async (job) => {
      await User.findOneAndDelete({ _id: job.data.userId, isVerified: false });
    },
    redisConfig
  );
  worker.on("error", (error) => console.error("Deletion worker error:", error.message));
  return worker;
};
