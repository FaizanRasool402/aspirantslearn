import slugify from 'slugify';
import Material from '../models/Material.js';

export const toSlug = (s) => slugify(String(s || ''), { lower: true, strict: true }) || 'item';

export async function uniqueMaterialSlug(base, ignoreId) {
  let slug = toSlug(base);
  let n = 1;
  // eslint-disable-next-line no-await-in-loop
  while (await Material.exists({ slug, ...(ignoreId ? { _id: { $ne: ignoreId } } : {}) })) {
    n += 1;
    slug = `${toSlug(base)}-${n}`;
  }
  return slug;
}
