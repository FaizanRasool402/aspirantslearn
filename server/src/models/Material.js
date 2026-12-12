import mongoose from 'mongoose';

export const MATERIAL_TYPES = {
  notes: 'Notes',
  'test-series': 'Test Series',
  mcqs: 'MCQs',
  'important-questions': 'Important Questions',
  'past-papers': 'Past Papers',
  other: 'Other Material',
};

const materialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    classLevel: { type: mongoose.Schema.Types.ObjectId, ref: 'ClassLevel', required: true },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
    type: { type: String, enum: Object.keys(MATERIAL_TYPES), default: 'notes' },
    chapter: String,
    description: String,                         // short summary (used for SEO meta)
    content: String,                             // full text (from PDF or typed) - helps Google
    language: { type: String, enum: ['en', 'ur'], default: 'en' },
    pdf: {
      fileName: String,                          // stored file name in /uploads
      originalName: String,
      size: Number,
    },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);
materialSchema.index(
  { title: 'text', chapter: 'text', description: 'text', content: 'text' },
  { weights: { title: 10, chapter: 5, description: 3, content: 1 }, default_language: 'none', language_override: 'textSearchLanguage' }
);

export default mongoose.model('Material', materialSchema);
