import BlogCategory from '../model/BlogCategory.models.js';
import { DEFAULT_BLOG_CATEGORIES } from '../data/blogCategories.js';

export const seedBlogCategories = async () => {
  await Promise.all(DEFAULT_BLOG_CATEGORIES.map(category => BlogCategory.updateOne(
    { slug: category.slug },
    { $setOnInsert: category },
    { upsert: true },
  )));
};
