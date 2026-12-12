import 'dotenv/config';
import bcrypt from 'bcryptjs';
import ClassLevel from './models/ClassLevel.js';
import Subject from './models/Subject.js';
import Material from './models/Material.js';
import Admin from './models/Admin.js';
import { CLASSES, SAMPLE_MATERIALS } from './seedData.js';
import { toSlug, uniqueMaterialSlug } from './utils/slug.js';

// Runs on every server start: only adds what is missing.
export async function ensureSeed() {
  for (const c of CLASSES) {
    const cls = await ClassLevel.findOneAndUpdate(
      { slug: c.slug },
      { $setOnInsert: { name: c.name, shortName: c.shortName, slug: c.slug, order: c.order, description: c.description } },
      { upsert: true, new: true }
    );
    let i = 0;
    for (const [name, group, icon] of c.subjects) {
      i += 1;
      await Subject.updateOne(
        { classLevel: cls._id, slug: toSlug(name) },
        { $setOnInsert: { name, group, icon, order: i, classLevel: cls._id, slug: toSlug(name) } },
        { upsert: true }
      );
    }
  }

  if ((await Material.estimatedDocumentCount()) === 0) {
    for (const m of SAMPLE_MATERIALS) {
      const cls = await ClassLevel.findOne({ slug: m.classSlug });
      const sub = await Subject.findOne({ classLevel: cls._id, slug: m.subjectSlug });
      if (!sub) continue;
      const { classSlug, subjectSlug, ...rest } = m;
      await Material.create({ ...rest, classLevel: cls._id, subject: sub._id, slug: await uniqueMaterialSlug(m.title) });
    }
    console.log('✓ Sample materials added');
  }

  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD && !(await Admin.exists({ email: ADMIN_EMAIL.toLowerCase() }))) {
    await Admin.create({ email: ADMIN_EMAIL, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10) });
    console.log('✓ Admin account created for', ADMIN_EMAIL);
  }
}

// `npm run seed` -> run seeding alone
if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  const { connectDB } = await import('./db.js');
  await connectDB();
  await ensureSeed();
  console.log('Seed done');
  process.exit(0);
}
