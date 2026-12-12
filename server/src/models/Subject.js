import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    classLevel: { type: mongoose.Schema.Types.ObjectId, ref: 'ClassLevel', required: true },
    group: { type: String, default: 'Compulsory' }, // Compulsory / Science / I.Com / Arts
    icon: { type: String, default: '📘' },
    description: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);
subjectSchema.index({ classLevel: 1, slug: 1 }, { unique: true });

export default mongoose.model('Subject', subjectSchema);
