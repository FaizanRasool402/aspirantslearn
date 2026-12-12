import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true },
    parentName: String,
    phone: { type: String, required: true },      // WhatsApp number
    email: String,
    country: { type: String, default: 'Pakistan' },
    city: String,
    classLevel: { type: String, required: true },
    board: String,
    subjects: String,
    mode: { type: String, enum: ['online', 'home', 'group'], default: 'online' },
    preferredTime: String,
    message: String,
    kind: { type: String, enum: ['admission', 'contact'], default: 'admission' },
    status: { type: String, enum: ['new', 'contacted', 'enrolled', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Admission', admissionSchema);
