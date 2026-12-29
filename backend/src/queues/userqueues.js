import { Queue, redisConfig } from "../config/redis.js";

// How long an unverified account is kept.
export const UNVERIFIED_TTL_MS = 5 * 60 * 1000;

const userDeletionQueue = redisConfig ? new Queue("userDeletionQueue", redisConfig) : null;
userDeletionQueue?.on("error", (error) => console.error("Deletion queue error:", error.message));

/**
 * Schedule deletion of an unverified user. Never blocks or fails a signup.
 * @param {string} userId
 */
export const scheduleUserDeletion = (userId) => {
  userDeletionQueue
    ?.add("deleteUser", { userId }, { delay: UNVERIFIED_TTL_MS, removeOnComplete: true, removeOnFail: true })
    .catch((error) => console.error("Could not schedule user deletion:", error.message));
};
