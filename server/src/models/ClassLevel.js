import mongoose from 'mongoose';

const classSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },        // "9th Class"
    slug: { type: String, required: true, unique: true }, // "class-9"
    shortName: String,                             // "9th"
    board: { type: String, default: 'FBISE' },
    description: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('ClassLevel', classSchema);
