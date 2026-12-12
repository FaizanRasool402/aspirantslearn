import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import ClassLevel from '../models/ClassLevel.js';
import Subject from '../models/Subject.js';
import Material, { MATERIAL_TYPES } from '../models/Material.js';
import Admission from '../models/Admission.js';

const r = Router();
const LIST_FIELDS = '-content';

// All classes with subject + material counts
r.get('/classes', async (req, res) => {
  const classes = await ClassLevel.find().sort('order').lean();
  const subjCounts = await Subject.aggregate([{ $group: { _id: '$classLevel', n: { $sum: 1 } } }]);
  const matCounts = await Material.aggregate([{ $match: { published: true } }, { $group: { _id: '$classLevel', n: { $sum: 1 } } }]);
  const sc = Object.fromEntries(subjCounts.map((x) => [String(x._id), x.n]));
  const mc = Object.fromEntries(matCounts.map((x) => [String(x._id), x.n]));
  res.json(classes.map((c) => ({ ...c, subjectCount: sc[c._id] || 0, materialCount: mc[c._id] || 0 })));
});

// One class with its subjects
r.get('/classes/:slug', async (req, res) => {
  const cls = await ClassLevel.findOne({ slug: req.params.slug }).lean();
  if (!cls) return res.status(404).json({ message: 'Class not found' });
  const subjects = await Subject.find({ classLevel: cls._id }).sort('order').lean();
  const counts = await Material.aggregate([
    { $match: { classLevel: cls._id, published: true } },
    { $group: { _id: '$subject', n: { $sum: 1 } } },
  ]);
  const mc = Object.fromEntries(counts.map((x) => [String(x._id), x.n]));
  res.json({ ...cls, subjects: subjects.map((s) => ({ ...s, materialCount: mc[s._id] || 0 })) });
});

// One subject with its materials
r.get('/classes/:classSlug/:subjectSlug', async (req, res) => {
  const cls = await ClassLevel.findOne({ slug: req.params.classSlug }).lean();
  if (!cls) return res.status(404).json({ message: 'Class not found' });
  const subject = await Subject.findOne({ classLevel: cls._id, slug: req.params.subjectSlug }).lean();
  if (!subject) return res.status(404).json({ message: 'Subject not found' });
  const materials = await Material.find({ subject: subject._id, published: true })
    .select(LIST_FIELDS).sort({ chapter: 1, createdAt: -1 }).lean();
  res.json({ classLevel: cls, subject, materials, types: MATERIAL_TYPES });
});

// List / search materials
r.get('/materials', async (req, res) => {
  const { q, type, limit = 12, sort = 'latest' } = req.query;
  const filter = { published: true };
  if (type) filter.type = type;
  if (req.query.class) {
    const cls = await ClassLevel.findOne({ slug: req.query.class });
    if (cls) filter.classLevel = cls._id;
  }
  let query;
  if (q && q.trim()) {
    // text search first, then fall back to a simple "contains" search (works better for Urdu)
    const text = await Material.find({ ...filter, $text: { $search: q } }, { score: { $meta: 'textScore' } })
      .select(LIST_FIELDS).sort({ score: { $meta: 'textScore' } }).limit(50)
      .populate('classLevel', 'name slug').populate('subject', 'name slug').lean();
    if (text.length) return res.json(text);
    const rx = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query = Material.find({ ...filter, $or: [{ title: rx }, { description: rx }, { content: rx }, { chapter: rx }] }).limit(50);
  } else {
    query = Material.find(filter).limit(Math.min(Number(limit) || 12, 50));
  }
  const list = await query.select(LIST_FIELDS)
    .sort(sort === 'popular' ? { views: -1 } : { createdAt: -1 })
    .populate('classLevel', 'name slug').populate('subject', 'name slug').lean();
  res.json(list);
});

// Single material (counts a view)
r.get('/materials/:slug', async (req, res) => {
  const m = await Material.findOneAndUpdate({ slug: req.params.slug, published: true }, { $inc: { views: 1 } }, { new: true })
    .populate('classLevel', 'name slug shortName').populate('subject', 'name slug').lean();
  if (!m) return res.status(404).json({ message: 'Not found' });
  const related = await Material.find({ subject: m.subject._id, _id: { $ne: m._id }, published: true })
    .select('title slug type chapter language').limit(6).lean();
  res.json({ ...m, related, typeLabel: MATERIAL_TYPES[m.type] });
});

// View PDF inline (?download=1 to download)
r.get('/materials/:slug/pdf', async (req, res) => {
  const m = await Material.findOne({ slug: req.params.slug, published: true });
  if (!m?.pdf?.fileName) return res.status(404).json({ message: 'PDF not found' });
  const file = path.resolve('uploads', m.pdf.fileName);
  if (!fs.existsSync(file)) return res.status(404).json({ message: 'PDF file missing' });
  const nice = `${m.slug}-aspirant-academy.pdf`;
  if (req.query.download) {
    await Material.updateOne({ _id: m._id }, { $inc: { downloads: 1 } });
    return res.download(file, nice);
  }
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${nice}"`);
  fs.createReadStream(file).pipe(res);
});

// Admission / contact form
r.post('/admissions', async (req, res) => {
  const b = req.body || {};
  const clean = (v, n = 300) => (typeof v === 'string' ? v.trim().slice(0, n) : undefined);
  if (b.website) return res.json({ ok: true }); // honeypot for bots
  const data = {
    studentName: clean(b.studentName, 100), parentName: clean(b.parentName, 100),
    phone: clean(b.phone, 30), email: clean(b.email, 100), country: clean(b.country, 60),
    city: clean(b.city, 60), classLevel: clean(b.classLevel, 60), board: clean(b.board, 60),
    subjects: clean(b.subjects, 200), mode: ['online', 'home', 'group'].includes(b.mode) ? b.mode : 'online',
    preferredTime: clean(b.preferredTime, 60), message: clean(b.message, 1500),
    kind: b.kind === 'contact' ? 'contact' : 'admission',
  };
  if (!data.studentName || !data.phone) return res.status(400).json({ message: 'Name and WhatsApp number are required' });
  if (!data.classLevel) data.classLevel = data.kind === 'contact' ? '-' : '';
  if (!data.classLevel) return res.status(400).json({ message: 'Please select a class' });
  await Admission.create(data);
  res.status(201).json({ ok: true });
});

r.get('/stats', async (req, res) => {
  const [materials, subjects, downloads] = await Promise.all([
    Material.countDocuments({ published: true }),
    Subject.countDocuments(),
    Material.aggregate([{ $group: { _id: null, d: { $sum: '$downloads' }, v: { $sum: '$views' } } }]),
  ]);
  res.json({ materials, subjects, downloads: downloads[0]?.d || 0, views: downloads[0]?.v || 0 });
});

export default r;
