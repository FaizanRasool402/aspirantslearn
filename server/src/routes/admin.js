import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { requireAdmin } from '../middleware/auth.js';
import ClassLevel from '../models/ClassLevel.js';
import Subject from '../models/Subject.js';
import Material, { MATERIAL_TYPES } from '../models/Material.js';
import Admission from '../models/Admission.js';
import { toSlug, uniqueMaterialSlug } from '../utils/slug.js';
import { extractPdfText } from '../utils/pdfText.js';

const r = Router();
r.use(requireAdmin);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.resolve('uploads')),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}.pdf`),
  }),
  limits: { fileSize: 40 * 1024 * 1024 }, // 40 MB
  fileFilter: (req, file, cb) =>
    file.mimetype === 'application/pdf' ? cb(null, true) : cb(new Error('Only PDF files are allowed')),
});
const removeFile = (name) => name && fs.rm(path.resolve('uploads', name), { force: true }, () => {});

// Dashboard numbers
r.get('/stats', async (req, res) => {
  const [materials, admissionsNew, admissions, agg] = await Promise.all([
    Material.countDocuments(), Admission.countDocuments({ status: 'new' }), Admission.countDocuments(),
    Material.aggregate([{ $group: { _id: null, d: { $sum: '$downloads' }, v: { $sum: '$views' } } }]),
  ]);
  res.json({ materials, admissionsNew, admissions, downloads: agg[0]?.d || 0, views: agg[0]?.v || 0 });
});

// ---------- Subjects ----------
r.get('/subjects', async (req, res) => {
  res.json(await Subject.find().populate('classLevel', 'name slug order').sort('order').lean());
});
r.post('/subjects', async (req, res) => {
  const { classLevel, name, group, icon } = req.body || {};
  if (!classLevel || !name) return res.status(400).json({ message: 'Class and subject name are required' });
  if (!(await ClassLevel.exists({ _id: classLevel }))) return res.status(400).json({ message: 'Class not found' });
  const slug = toSlug(name);
  if (await Subject.exists({ classLevel, slug })) return res.status(400).json({ message: 'Subject already exists in this class' });
  const order = (await Subject.countDocuments({ classLevel })) + 1;
  res.status(201).json(await Subject.create({ classLevel, name, slug, group: group || 'Compulsory', icon: icon || '📘', order }));
});
r.delete('/subjects/:id', async (req, res) => {
  if (await Material.exists({ subject: req.params.id }))
    return res.status(400).json({ message: 'Delete the materials of this subject first' });
  await Subject.deleteOne({ _id: req.params.id });
  res.json({ ok: true });
});

// ---------- Materials ----------
r.get('/materials', async (req, res) => {
  const filter = {};
  if (req.query.classLevel) filter.classLevel = req.query.classLevel;
  if (req.query.subject) filter.subject = req.query.subject;
  res.json(await Material.find(filter).select('-content').sort({ createdAt: -1 })
    .populate('classLevel', 'name slug').populate('subject', 'name slug').lean());
});
r.get('/materials/:id', async (req, res) => {
  const m = await Material.findById(req.params.id).lean();
  if (!m) return res.status(404).json({ message: 'Not found' });
  res.json(m);
});

// Extract text from a PDF without saving (preview for admin)
r.post('/extract-text', upload.single('pdf'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'PDF required' });
  const text = await extractPdfText(req.file.path);
  removeFile(req.file.filename);
  res.json({ text });
});

function pickBody(b) {
  const out = {};
  for (const k of ['title', 'chapter', 'description', 'content', 'language', 'type', 'classLevel', 'subject'])
    if (b[k] !== undefined) out[k] = typeof b[k] === 'string' ? b[k].trim() : b[k];
  if (b.published !== undefined) out.published = b.published === true || b.published === 'true';
  if (out.type && !MATERIAL_TYPES[out.type]) delete out.type;
  return out;
}

r.post('/materials', upload.single('pdf'), async (req, res) => {
  const data = pickBody(req.body);
  if (!data.title || !data.classLevel || !data.subject) {
    if (req.file) removeFile(req.file.filename);
    return res.status(400).json({ message: 'Title, class and subject are required' });
  }
  const sub = await Subject.findOne({ _id: data.subject, classLevel: data.classLevel });
  if (!sub) { if (req.file) removeFile(req.file.filename); return res.status(400).json({ message: 'Subject does not belong to this class' }); }
  if (req.file) {
    data.pdf = { fileName: req.file.filename, originalName: req.file.originalname, size: req.file.size };
    if (!data.content && req.body.autoExtract === 'true') data.content = await extractPdfText(req.file.path);
  }
  if (!data.pdf && !data.content) return res.status(400).json({ message: 'Upload a PDF or write the text content' });
  if (!data.description && data.content) data.description = data.content.replace(/\s+/g, ' ').slice(0, 155);
  data.slug = await uniqueMaterialSlug(req.body.slug || data.title);
  res.status(201).json(await Material.create(data));
});

r.put('/materials/:id', upload.single('pdf'), async (req, res) => {
  const m = await Material.findById(req.params.id);
  if (!m) { if (req.file) removeFile(req.file.filename); return res.status(404).json({ message: 'Not found' }); }
  const data = pickBody(req.body);
  if (req.file) {
    removeFile(m.pdf?.fileName);
    data.pdf = { fileName: req.file.filename, originalName: req.file.originalname, size: req.file.size };
    if (!data.content && req.body.autoExtract === 'true') data.content = await extractPdfText(req.file.path);
  }
  if (req.body.removePdf === 'true' && !req.file) { removeFile(m.pdf?.fileName); data.pdf = undefined; m.pdf = undefined; }
  if (req.body.slug && toSlug(req.body.slug) !== m.slug) data.slug = await uniqueMaterialSlug(req.body.slug, m._id);
  Object.assign(m, data);
  await m.save();
  res.json(m);
});

r.delete('/materials/:id', async (req, res) => {
  const m = await Material.findByIdAndDelete(req.params.id);
  if (m) removeFile(m.pdf?.fileName);
  res.json({ ok: true });
});

// ---------- Admissions / enquiries ----------
r.get('/admissions', async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  res.json(await Admission.find(filter).sort({ createdAt: -1 }).limit(500).lean());
});
r.patch('/admissions/:id', async (req, res) => {
  const { status } = req.body || {};
  if (!['new', 'contacted', 'enrolled', 'closed'].includes(status)) return res.status(400).json({ message: 'Bad status' });
  res.json(await Admission.findByIdAndUpdate(req.params.id, { status }, { new: true }));
});
r.delete('/admissions/:id', async (req, res) => {
  await Admission.deleteOne({ _id: req.params.id });
  res.json({ ok: true });
});

export default r;
