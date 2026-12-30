import mongoose from 'mongoose';

const BlogCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80, unique: true },
  slug: { type: String, required: true, lowercase: true, unique: true, maxlength: 90 },
  active: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 100 },
}, { timestamps: true });

export default mongoose.models.BlogCategory || mongoose.model('BlogCategory', BlogCategorySchema);
