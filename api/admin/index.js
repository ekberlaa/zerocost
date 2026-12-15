import { readData, writeData, json, getAdminPassword, getAdminUsername, makeToken, requireAdmin } from '../_lib/store.js';

function clean(str, max) { return String(str || '').trim().slice(0, max); }
function isValidUrl(url) { try { const u = new URL(url); return u.protocol === 'http:' || u.protocol === 'https:'; } catch { return false; } }
function normalizeUrl(url) { const t = clean(url, 500); if (!t) return ''; if (/^https?:\/\//i.test(t)) return t; return 'https://' + t; }
const CATEGORIES = ['AI & Voice/Image','Web & Hosting','Coding & APIs','Design & 3D','Media & Editing','Learning & Student Perks','Privacy & Utilities','Apps & Games'];
const TIERS = ['100% Free','Free Tier','Freemium'];

function slugify(str){ return String(str).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40) || 'tool'; }
function uniqueId(base, all){ let id = slugify(base); const exists = v => all.some(t=>t.id===v); if(!exists(id)) return id; let i=2; while(exists(id+'-'+i)) i++; return id+'-'+i; }

function runAICheck(tool) {
  const notes = [];
  let score = 100;
  const text = `${tool.name} ${tool.summary} ${tool.catch} ${tool.url}`.toLowerCase();
  const blockedTerms = ['torrent','pirate','pirated','crack','cracked','keygen','warez','nulled','steamunlocked','fitgirl','repack'];
  const matched = blockedTerms.filter(k => text.includes(k));
  if (matched.length) { score -= 80; notes.push(`Blocked by policy: pirated/torrent/crack content is not allowed (${matched.join(', ')}).`); }
  if (!isValidUrl(tool.url)) { score -= 30; notes.push('URL is missing or invalid.'); }
  if ((tool.summary || '').length < 18) { score -= 10; notes.push('Summary is too short.'); }
  if ((tool.catch || '').length < 6) { score -= 10; notes.push('Catch/limit is unclear.'); }
  if (tool.tierLabel === '100% Free' && /trial|credit card|paid only/i.test(tool.catch || '')) { score -= 25; notes.push('“100% Free” claim conflicts with the catch text.'); }
  if (!notes.length) notes.push('Looks clear and safe. Ready for admin review.');
  score = Math.max(0, Math.min(100, score));
  let status = matched.length ? 'blocked' : (score < 60 ? 'review' : (score < 85 ? 'warn' : 'pass'));
  return { score, status, label: status === 'blocked' ? 'Blocked (policy)' : status === 'review' ? 'Needs review' : status === 'warn' ? 'Minor warnings' : 'Looks good', notes, flags: matched, checkedAt: new Date().toISOString() };
}

function sanitizeTool(input, existing) {
  const name = clean(input.name, 40);
  const url = normalizeUrl(input.url);
  const summary = clean(input.summary, 110);
  const category = clean(input.category, 60);
  const tierLabel = clean(input.tierLabel, 30);
  const theCatch = clean(input.catch, 60);
  if (!name || !summary || !theCatch || !isValidUrl(url) || !CATEGORIES.includes(category) || !TIERS.includes(tierLabel)) return null;
  return {
    ...(existing || {}),
    name, url, summary, category, tierLabel,
    freeForever: tierLabel === '100% Free',
    noCC: !!input.noCC,
    openSource: !!input.openSource,
    catch: theCatch,
    upvotes: Number(existing?.upvotes || 0),
    dateAdded: existing?.dateAdded || new Date().toISOString().slice(0,10),
    tags: Array.isArray(existing?.tags) && existing.tags.length ? existing.tags : [category.toLowerCase(), tierLabel.toLowerCase(), 'community', name.toLowerCase()],
    useCase: existing?.useCase || summary,
    replaces: existing?.replaces || 'A paid alternative in the same space',
    limits: Array.isArray(existing?.limits) && existing.limits.length ? existing.limits : [theCatch],
    tips: Array.isArray(existing?.tips) && existing.tips.length ? existing.tips : ['Explore the free plan first — it usually covers more than you think.'],
    related: Array.isArray(existing?.related) ? existing.related : []
  };
}

export default async function handler(req, res) {
  const action = (req.query.action || (req.body && req.body.action) || '').toString();

  if (req.method === 'POST' && action === 'login') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const password = String(body.password || '');
    const username = String(body.username || '').trim();
    const expectedUser = getAdminUsername();
    // accept empty username as default admin for convenience/backward compat
    const userOk = (username || 'admin').toLowerCase() === expectedUser.toLowerCase();
    if (password && password === getAdminPassword() && userOk) {
      return json(res, 200, { ok: true, token: makeToken(password), user: expectedUser });
    }
    return json(res, 401, { ok: false, error: 'Incorrect username or password.' });
  }

  if (!requireAdmin(req, res)) return;

  const data = await readData();
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

  if (req.method === 'GET' && action === 'state') {
    return json(res, 200, { ok: true, storage: data._storage || 'none', ...data, _storage: undefined, _error: undefined });
  }

  if (req.method === 'POST' && action === 'approve') {
    const sub = (data.pendingSubmissions || []).find(s => s.id === body.id && s.status === 'pending');
    if (!sub) return json(res, 404, { ok: false, error: 'Submission not found.' });
    const ai = sub.aiCheck || runAICheck(sub.tool);
    if (ai.status === 'blocked') return json(res, 400, { ok: false, error: 'Blocked by policy.' });
    sub.status = 'approved'; sub.reviewedAt = new Date().toISOString();
    const tool = { ...sub.tool, dateAdded: new Date().toISOString().slice(0,10) };
    tool.id = uniqueId(tool.name, data.customTools || []);
    data.customTools.unshift(tool);
    data.moderationLog.unshift({ action: 'approved', name: tool.name, at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'reject') {
    const sub = (data.pendingSubmissions || []).find(s => s.id === body.id && s.status === 'pending');
    if (!sub) return json(res, 404, { ok: false, error: 'Submission not found.' });
    sub.status = 'rejected'; sub.reviewedAt = new Date().toISOString();
    data.moderationLog.unshift({ action: 'rejected', name: sub.tool?.name || 'Submission', at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'edit-submission') {
    const sub = (data.pendingSubmissions || []).find(s => s.id === body.id && s.status === 'pending');
    if (!sub) return json(res, 404, { ok: false, error: 'Submission not found.' });
    const tool = sanitizeTool(body.tool || {}, sub.tool);
    if (!tool) return json(res, 400, { ok: false, error: 'Invalid tool fields.' });
    sub.tool = { ...sub.tool, ...tool };
    sub.aiCheck = runAICheck(sub.tool);
    await writeData(data);
    return json(res, 200, { ok: true, aiCheck: sub.aiCheck });
  }

  if (req.method === 'POST' && action === 'add-tool') {
    const tool = sanitizeTool(body.tool || {}, null);
    if (!tool) return json(res, 400, { ok: false, error: 'Invalid tool fields.' });
    tool.id = uniqueId(tool.name, data.customTools || []);
    data.customTools.unshift(tool);
    data.moderationLog.unshift({ action: 'published', name: tool.name, at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true, tool });
  }

  if (req.method === 'POST' && action === 'edit-tool') {
    const id = clean(body.id, 80);
    const idx = (data.customTools || []).findIndex(t => t.id === id);
    if (idx >= 0) {
      const tool = sanitizeTool(body.tool || {}, data.customTools[idx]);
      if (!tool) return json(res, 400, { ok: false, error: 'Invalid tool fields.' });
      data.customTools[idx] = { ...data.customTools[idx], ...tool, id };
      data.moderationLog.unshift({ action: 'edited', name: tool.name, at: new Date().toISOString() });
      await writeData(data);
      return json(res, 200, { ok: true });
    }
    // built-in override
    const existing = (data.toolOverrides || {})[id] || {};
    const tool = sanitizeTool(body.tool || {}, existing);
    if (!tool) return json(res, 400, { ok: false, error: 'Invalid tool fields.' });
    data.toolOverrides[id] = { ...(data.toolOverrides[id] || {}), ...tool };
    data.moderationLog.unshift({ action: 'edited', name: tool.name, at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'delete-tool') {
    const id = clean(body.id, 80);
    const idx = (data.customTools || []).findIndex(t => t.id === id);
    if (idx >= 0) {
      const [removed] = data.customTools.splice(idx, 1);
      data.moderationLog.unshift({ action: 'deleted', name: removed.name, at: new Date().toISOString() });
    } else {
      if (!data.hiddenToolIds.includes(id)) data.hiddenToolIds.push(id);
      data.moderationLog.unshift({ action: 'hidden', name: id, at: new Date().toISOString() });
    }
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'toggle-hidden') {
    const id = clean(body.id, 80);
    if (data.hiddenToolIds.includes(id)) data.hiddenToolIds = data.hiddenToolIds.filter(x => x !== id);
    else data.hiddenToolIds.push(id);
    data.moderationLog.unshift({ action: 'visibility', name: id, at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'toggle-featured') {
    const id = clean(body.id, 80);
    if (data.featuredToolIds.includes(id)) data.featuredToolIds = data.featuredToolIds.filter(x => x !== id);
    else data.featuredToolIds.push(id);
    data.moderationLog.unshift({ action: 'featured', name: id, at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'settings') {
    const s = body.settings || {};
    data.siteSettings = {
      ...data.siteSettings,
      announcement: clean(s.announcement, 80) || data.siteSettings.announcement,
      spotlightEnabled: !!s.spotlightEnabled,
      spotlightTitle: clean(s.spotlightTitle, 120) || data.siteSettings.spotlightTitle,
      spotlightText: clean(s.spotlightText, 240) || data.siteSettings.spotlightText
    };
    data.moderationLog.unshift({ action: 'settings updated', name: 'Site settings', at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true, siteSettings: data.siteSettings });
  }

  if (req.method === 'POST' && action === 'import') {
    const incoming = body.data || {};
    if (Array.isArray(incoming.customTools)) data.customTools = incoming.customTools;
    if (Array.isArray(incoming.pendingSubmissions)) data.pendingSubmissions = incoming.pendingSubmissions;
    if (Array.isArray(incoming.moderationLog)) data.moderationLog = incoming.moderationLog;
    if (Array.isArray(incoming.hiddenToolIds)) data.hiddenToolIds = incoming.hiddenToolIds;
    if (Array.isArray(incoming.featuredToolIds)) data.featuredToolIds = incoming.featuredToolIds;
    if (incoming.toolOverrides && typeof incoming.toolOverrides === 'object') data.toolOverrides = incoming.toolOverrides;
    if (incoming.siteSettings && typeof incoming.siteSettings === 'object') data.siteSettings = { ...data.siteSettings, ...incoming.siteSettings };
    data.moderationLog.unshift({ action: 'data imported', name: 'JSON backup', at: new Date().toISOString() });
    await writeData(data);
    return json(res, 200, { ok: true });
  }

  if (req.method === 'POST' && action === 'reset') {
    const fresh = { customTools: [], pendingSubmissions: [], moderationLog: [{ action: 'reset', name: 'Local admin data', at: new Date().toISOString() }], hiddenToolIds: [], featuredToolIds: [], toolOverrides: {}, siteSettings: data.siteSettings };
    await writeData(fresh);
    return json(res, 200, { ok: true });
  }

  return json(res, 400, { ok: false, error: 'Unknown action' });
}
