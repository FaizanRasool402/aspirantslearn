import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

const r = Router();
const attempts = new Map(); // simple brute-force protection per IP

r.post('/login', async (req, res) => {
  const ip = req.ip;
  const a = attempts.get(ip) || { n: 0, t: Date.now() };
  if (Date.now() - a.t > 15 * 60 * 1000) { a.n = 0; a.t = Date.now(); }
  if (a.n >= 10) return res.status(429).json({ message: 'Too many attempts, try again in 15 minutes' });

  const { email, password } = req.body || {};
  const admin = await Admin.findOne({ email: String(email || '').toLowerCase() });
  if (!admin || !(await bcrypt.compare(String(password || ''), admin.passwordHash))) {
    a.n += 1; attempts.set(ip, a);
    return res.status(401).json({ message: 'Wrong email or password' });
  }
  attempts.delete(ip);
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, admin: { email: admin.email, name: admin.name } });
});

export default r;
