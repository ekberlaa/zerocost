import { readData, json } from './_lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { ok: false, error: 'Method not allowed' });
  const data = await readData();
  // Public payload only
  return json(res, 200, {
    ok: true,
    storage: data._storage || 'none',
    customTools: data.customTools || [],
    hiddenToolIds: data.hiddenToolIds || [],
    featuredToolIds: data.featuredToolIds || [],
    toolOverrides: data.toolOverrides || {},
    siteSettings: data.siteSettings || {}
  });
}
