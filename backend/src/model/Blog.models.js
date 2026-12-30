import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 180 },
  slug: { type: String, required: true, trim: true, lowercase: true },
  oldSlugs: { type: [String], default: [] },
  excerpt: { type: String, required: true, maxlength: 320 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  tags: { type: [String], default: [] },
  coverImage: { type: String, default: '' },
  coverImageAlt: { type: String, default: '', maxlength: 180 },
  markdown: { type: String, required: true, maxlength: 200000 },
  html: { type: String, default: '' },
  author: { type: String, required: true, maxlength: 100 },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  publishedAt: { type: Date, default: null },
  scheduledAt: { type: Date, default: null },
  seoTitle: { type: String, maxlength: 180, default: '' },
  seoDescription: { type: String, maxlength: 320, default: '' },
  readingTime: { type: Number, default: 1 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

BlogSchema.index({ slug: 1 }, { unique: true });
BlogSchema.index({ category: 1, status: 1, publishedAt: -1 });
BlogSchema.index({ publishedAt: -1, status: 1 });
BlogSchema.index({ scheduledAt: 1, status: 1 });
BlogSchema.index({ tags: 1, status: 1 });

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
