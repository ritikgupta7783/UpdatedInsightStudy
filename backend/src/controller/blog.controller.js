import Blog from '../model/Blog.models.js';
import BlogCategory from '../model/BlogCategory.models.js';
import { v2 as cloudinary } from 'cloudinary';
import { renderMarkdown, readingTime } from '../lib/blogMarkdown.js';
import { publicBlogFilter } from '../lib/blogFilters.js';

const cleanSlug = value => String(value || '').toLowerCase().trim()
  .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 180);
const isPlain = value => value && typeof value === 'object' && !Array.isArray(value);
const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
const validUrl = value => {
  if (!value) return true;
  try { const url = new URL(value); return url.protocol === 'https:' && url.hostname === 'res.cloudinary.com'; } catch { return false; }
};
const validId = value => /^[a-f\d]{24}$/i.test(String(value || ''));

const validate = body => {
  if (!isPlain(body)) return 'Invalid post payload.';
  for (const [key, max] of [['title', 180], ['excerpt', 320], ['category', 80], ['markdown', 200000], ['author', 100]]) {
    if (!text(body[key], max)) return 'Invalid ' + key + '.';
  }
  if (!validUrl(body.coverImage)) return 'Cover image must be uploaded to Cloudinary through the editor.';
  if (body.coverImageAlt !== undefined && (typeof body.coverImageAlt !== 'string' || body.coverImageAlt.length > 180)) return 'Invalid cover image alt text.';
  if (body.coverImage && !text(body.coverImageAlt, 180)) return 'Add descriptive alt text for the cover image.';
  if (body.tags !== undefined && (!Array.isArray(body.tags) || body.tags.length > 20 || body.tags.some(tag => typeof tag !== 'string' || tag.length > 40))) return 'Invalid tags.';
  if (body.scheduledAt && Number.isNaN(Date.parse(body.scheduledAt))) return 'Invalid schedule date.';
  if (body.seoTitle !== undefined && (typeof body.seoTitle !== 'string' || body.seoTitle.length > 180)) return 'Invalid SEO title.';
  if (body.seoDescription !== undefined && (typeof body.seoDescription !== 'string' || body.seoDescription.length > 320)) return 'Invalid SEO description.';
  if (body.slug && (typeof body.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug))) return 'Slug must contain lowercase letters, numbers and hyphens.';
  return null;
};

const pickPostFields = body => ({
  title: body.title.trim(),
  slug: cleanSlug(body.slug || body.title),
  excerpt: body.excerpt.trim(),
  category: body.category,
  tags: (body.tags || []).map(tag => tag.trim()),
  coverImage: body.coverImage || '',
  coverImageAlt: body.coverImageAlt || '',
  markdown: body.markdown,
  author: body.author.trim(),
  seoTitle: body.seoTitle || '',
  seoDescription: body.seoDescription || '',
  scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : null,
});

const serialize = post => ({
  _id: post._id, title: post.title, slug: post.slug, excerpt: post.excerpt,
  category: post.category, tags: post.tags, coverImage: post.coverImage,
  coverImageAlt: post.coverImageAlt, author: post.author, status: post.status,
  publishedAt: post.publishedAt, scheduledAt: post.scheduledAt,
  updatedAt: post.updatedAt, createdAt: post.createdAt, readingTime: post.readingTime,
  seoTitle: post.seoTitle, seoDescription: post.seoDescription,
  markdown: post.markdown, html: post.html,
});

export const listPosts = async (req, res) => {
  try {
    const page = Math.max(1, Math.min(10000, Number.parseInt(req.query.page, 10) || 1));
    const filter = { ...publicBlogFilter() };
    if (typeof req.query.category === 'string' && req.query.category.length <= 80) filter.category = req.query.category;
    if (typeof req.query.tag === 'string' && req.query.tag.length <= 40) filter.tags = req.query.tag;
    if (typeof req.query.search === 'string' && req.query.search.trim()) {
      let term = req.query.search.trim().slice(0, 80);
      for (const char of ['\\', '.', '*', '+', '?', '^', '$', '{', '}', '(', ')', '|', '[', ']']) term = term.split(char).join('\\' + char);
      filter.$or = [
        { title: { $regex: term, $options: 'i' } },
        { excerpt: { $regex: term, $options: 'i' } },
        { tags: { $regex: term, $options: 'i' } },
      ];
    }
    const limit = 10;
    const [posts, total] = await Promise.all([
      Blog.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).select('-markdown -html'),
      Blog.countDocuments(filter),
    ]);
    return res.json({ posts, page, limit, total, pages: Math.ceil(total / limit) });
  } catch {
    return res.status(500).json({ message: 'Unable to load posts.' });
  }
};

export const getPost = async (req, res) => {
  try {
    const slug = String(req.params.slug || '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return res.status(404).json({ message: 'Post not found.' });
    const post = await Blog.findOne({ ...publicBlogFilter(), slug });
    if (post) return res.json({ post: serialize(post) });
    const moved = await Blog.findOne({ ...publicBlogFilter(), oldSlugs: slug }).select('slug');
    if (moved) return res.json({ redirect: '/blog/' + moved.slug });
    return res.status(404).json({ message: 'Post not found.' });
  } catch {
    return res.status(500).json({ message: 'Unable to load post.' });
  }
};

export const getCategories = async (_req, res) => {
  try {
    const [categories, counts] = await Promise.all([
      BlogCategory.find({ active: true }).sort({ sortOrder: 1, name: 1 }).select('name slug sortOrder'),
      Blog.aggregate([
        { $match: publicBlogFilter() },
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
    ]);
    return res.json({ categories: categories.map(category => ({
      ...category.toObject(),
      count: counts.find(item => item._id === category.name)?.count || 0,
    })) });
  } catch {
    return res.status(500).json({ message: 'Unable to load categories.' });
  }
};

export const createCategory = async (req, res) => {
  if (!isPlain(req.body) || !text(req.body.name, 80)) {
    return res.status(400).json({ message: 'Category name is required (maximum 80 characters).' });
  }
  const name = req.body.name.trim();
  const slug = cleanSlug(name);
  if (!slug) return res.status(400).json({ message: 'Enter a valid category name.' });
  try {
    const category = await BlogCategory.create({ name, slug, sortOrder: 100 });
    return res.status(201).json({ category });
  } catch (error) {
    return res.status(error.code === 11000 ? 409 : 500).json({
      message: error.code === 11000 ? 'That category already exists.' : 'Unable to create category.',
    });
  }
};

export const listAdminPosts = async (_req, res) => {
  const posts = await Blog.find({}).sort({ updatedAt: -1 }).limit(300).select('-html');
  return res.json({ posts: posts.map(serialize) });
};

export const createPost = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const fields = pickPostFields(req.body);
    if (!fields.slug) return res.status(400).json({ message: 'A valid slug is required.' });
    if (!await BlogCategory.exists({ name: fields.category, active: true })) return res.status(400).json({ message: 'Choose an active blog category.' });
    const collision = await Blog.findOne({ $or: [{ slug: fields.slug }, { oldSlugs: fields.slug }] }).select('_id');
    if (collision) return res.status(409).json({ message: 'That slug is already in use.' });
    const post = await Blog.create({
      ...fields, html: renderMarkdown(fields.markdown), readingTime: readingTime(fields.markdown),
      createdBy: req.user._id, status: 'draft', publishedAt: null,
    });
    return res.status(201).json({ post: serialize(post) });
  } catch (error) {
    return res.status(error.code === 11000 ? 409 : 500).json({ message: error.code === 11000 ? 'That slug is already in use.' : 'Unable to create post.' });
  }
};

export const updatePost = async (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found.' });
  try {
    const post = await Blog.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    const fields = pickPostFields(req.body);
    if (!fields.slug) return res.status(400).json({ message: 'A valid slug is required.' });
    if (!await BlogCategory.exists({ name: fields.category, active: true })) return res.status(400).json({ message: 'Choose an active blog category.' });
    const collision = await Blog.findOne({ _id: { $ne: post._id }, $or: [{ slug: fields.slug }, { oldSlugs: fields.slug }] }).select('_id');
    if (collision) return res.status(409).json({ message: 'That slug is already in use.' });
    if (fields.slug !== post.slug) post.oldSlugs.addToSet(post.slug);
    Object.assign(post, fields, { html: renderMarkdown(fields.markdown), readingTime: readingTime(fields.markdown) });
    await post.save();
    return res.json({ post: serialize(post) });
  } catch (error) {
    return res.status(error.code === 11000 ? 409 : 500).json({ message: error.code === 11000 ? 'That slug is already in use.' : 'Unable to update post.' });
  }
};

export const publishPost = async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found.' });
  try {
    const post = await Blog.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    if (post.scheduledAt && post.scheduledAt > new Date()) {
      post.status = 'draft';
    } else {
      post.status = 'published';
      post.publishedAt = post.publishedAt || new Date();
      post.scheduledAt = null;
    }
    await post.save();
    return res.json({ post: serialize(post) });
  } catch {
    return res.status(500).json({ message: 'Unable to publish post.' });
  }
};

export const unpublishPost = async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found.' });
  try {
    const post = await Blog.findByIdAndUpdate(req.params.id, { $set: { status: 'draft', scheduledAt: null } }, { new: true });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    return res.json({ post: serialize(post) });
  } catch {
    return res.status(500).json({ message: 'Unable to unpublish post.' });
  }
};

export const deletePost = async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ message: 'Post not found.' });
  try {
    const post = await Blog.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    return res.json({ message: 'Post deleted.' });
  } catch {
    return res.status(500).json({ message: 'Unable to delete post.' });
  }
};

export const uploadCover = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose a JPG, PNG or WebP image up to 2 MB.' });
  const bytes = req.file.buffer;
  const validSignature = (req.file.mimetype === 'image/jpeg' && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    || (req.file.mimetype === 'image/png' && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])))
    || (req.file.mimetype === 'image/webp' && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP');
  if (!validSignature) return res.status(400).json({ message: 'The uploaded file does not match a supported image format.' });
  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return res.status(503).json({ message: 'Image storage is not configured.' });
  }
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'insight-study/blog', resource_type: 'image' }, (err, uploaded) => err ? reject(err) : resolve(uploaded));
      stream.end(req.file.buffer);
    });
    return res.status(201).json({ url: result.secure_url, publicId: result.public_id });
  } catch {
    return res.status(502).json({ message: 'Image upload failed.' });
  }
};
