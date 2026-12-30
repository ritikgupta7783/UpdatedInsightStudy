import Blog from '../model/Blog.models.js';

export const publishScheduledPosts = async () => {
  const now = new Date();
  const result = await Blog.updateMany(
    { status: 'draft', scheduledAt: { $ne: null, $lte: now } },
    [{ $set: { status: 'published', publishedAt: { $ifNull: ['$publishedAt', '$scheduledAt'] }, scheduledAt: null } }],
  );
  return result.modifiedCount || 0;
};

export const startBlogScheduler = () => {
  const run = () => publishScheduledPosts().catch((error) => console.error('Blog scheduler failed:', error.message));
  run();
  const timer = setInterval(run, 60 * 1000);
  timer.unref?.();
  return timer;
};
