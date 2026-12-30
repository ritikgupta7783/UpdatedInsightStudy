export const publicBlogFilter = (now = new Date()) => ({
  status: 'published',
  publishedAt: { $lte: now },
});
