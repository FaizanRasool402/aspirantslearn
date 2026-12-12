import express, { Router } from 'express';
import fs from 'fs';
import path from 'path';
import ClassLevel from '../models/ClassLevel.js';
import Subject from '../models/Subject.js';
import Material, { MATERIAL_TYPES } from '../models/Material.js';

const r = Router();
const site = () => (process.env.SITE_URL || 'http://localhost:5000').replace(/\/$/, '');
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

r.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${site()}/sitemap.xml\n`);
});

r.get('/sitemap.xml', async (req, res) => {
  const [classes, subjects, materials] = await Promise.all([
    ClassLevel.find().lean(), Subject.find().populate('classLevel', 'slug').lean(),
    Material.find({ published: true }).select('slug updatedAt').lean(),
  ]);
  const urls = [
    ['/', 1.0], ['/tuition', 0.9], ['/notes', 0.9], ['/admission', 0.8], ['/contact', 0.6],
    ...classes.map((c) => [`/notes/${c.slug}`, 0.8]),
    ...subjects.filter((s) => s.classLevel).map((s) => [`/notes/${s.classLevel.slug}/${s.slug}`, 0.7]),
    ...materials.map((m) => [`/note/${m.slug}`, 0.6, m.updatedAt]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([u, p, d]) => `  <url><loc>${site()}${u}</loc>${d ? `<lastmod>${new Date(d).toISOString()}</lastmod>` : ''}<priority>${p}</priority></url>`)
    .join('\n')}\n</urlset>`;
  res.type('application/xml').send(xml);
});

// ---------- Production: serve React build with page-specific SEO tags ----------
// Google gets the right <title>, description and the note text inside the HTML,
// even before JavaScript runs.
export function serveClient(app) {
  const dist = path.resolve('../client/dist');
  const indexFile = path.join(dist, 'index.html');
  if (!fs.existsSync(indexFile)) return false;
  const template = fs.readFileSync(indexFile, 'utf8');

  const render = (res, { title, description, body = '', jsonLd }) => {
    let html = template
      .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
      .replace('</head>', `<meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(description)}" />${
        jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}</head>`);
    if (body) html = html.replace('<div id="root"></div>', `<div id="root"><div class="seo-prerender">${body}</div></div>`);
    res.send(html);
  };

  app.get('/note/:slug', async (req, res, next) => {
    const m = await Material.findOne({ slug: req.params.slug, published: true })
      .populate('classLevel', 'name').populate('subject', 'name').lean();
    if (!m) return next();
    render(res, {
      title: `${m.title} | Aspirant Academy`,
      description: m.description || m.title,
      body: `<h1>${esc(m.title)}</h1><p>${esc(m.classLevel?.name)} - ${esc(m.subject?.name)} - ${esc(MATERIAL_TYPES[m.type])}</p><article ${m.language === 'ur' ? 'dir="rtl" lang="ur"' : ''}>${esc(m.content || '').replace(/\n/g, '<br/>')}</article>`,
      jsonLd: { '@context': 'https://schema.org', '@type': 'LearningResource', name: m.title, description: m.description,
        educationalLevel: m.classLevel?.name, about: m.subject?.name, inLanguage: m.language, provider: { '@type': 'EducationalOrganization', name: 'Aspirant Academy' } },
    });
  });
  app.get('/notes/:classSlug/:subjectSlug', async (req, res, next) => {
    const cls = await ClassLevel.findOne({ slug: req.params.classSlug }).lean();
    const sub = cls && await Subject.findOne({ classLevel: cls._id, slug: req.params.subjectSlug }).lean();
    if (!sub) return next();
    const mats = await Material.find({ subject: sub._id, published: true }).select('title slug').lean();
    render(res, {
      title: `${cls.name} ${sub.name} Notes, MCQs & Test Series (FBISE) | Aspirant Academy`,
      description: `Free FBISE ${cls.name} ${sub.name} notes, MCQs, important questions and test series. Download PDF or read online.`,
      body: `<h1>${esc(cls.name)} ${esc(sub.name)} Notes</h1><ul>${mats.map((x) => `<li><a href="/note/${x.slug}">${esc(x.title)}</a></li>`).join('')}</ul>`,
    });
  });
  app.get('/notes/:classSlug', async (req, res, next) => {
    const cls = await ClassLevel.findOne({ slug: req.params.classSlug }).lean();
    if (!cls) return next();
    render(res, { title: `${cls.name} Notes All Subjects (FBISE) | Aspirant Academy`, description: cls.description || cls.name });
  });

  app.use(express.static(dist, { index: false, maxAge: '7d' }));
  app.get(/^\/(?!api\/).*/, (req, res) => res.send(template));
  return true;
}

export default r;
