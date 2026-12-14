import { readData, writeData, json } from './_lib/store.js';

function isValidUrl(url) {
  try { const u = new URL(url); return u.protocol === 'http:' || u.protocol === 'https:'; } catch { return false; }
}
function clean(str, max) { return String(str || '').trim().slice(0, max); }
const CATEGORIES = ['AI & Voice/Image','Web & Hosting','Coding & APIs','Design & 3D','Media & Editing','Learning & Student Perks','Privacy & Utilities','Apps & Games'];
const TIERS = ['100% Free','Free Tier','Freemium'];

function runAICheck(tool) {
  const notes = [];
  let score = 100;
  const text = `${tool.name} ${tool.summary} ${tool.catch} ${tool.url}`.toLowerCase();
  const blockedTerms = ['torrent','pirate','pirated','crack','cracked','keygen','warez','nulled','steamunlocked','fitgirl','repack'];
  const matched = blockedTerms.filter(k => text.includes(k));
  if (matched.length) {
    score -= 80;
    notes.push(`Blocked by policy: pirated/torrent/crack content is not allowed (${matched.join(', ')}).`);
  }
  if (!isValidUrl(tool.url)) { score -= 30; notes.push('URL is missing or invalid.'); }
  if ((tool.summary || '').length < 18) { score -= 10; notes.push('Summary is too short.'); }
  if ((tool.catch || '').length < 6) { score -= 10; notes.push('Catch/limit is unclear.'); }
  if (tool.tierLabel === '100% Free' && /trial|credit card|paid only/i.test(tool.catch || '')) {
    score -= 25; notes.push('“100% Free” claim conflicts with the catch text.');
  }
  if (!notes.length) notes.push('Looks clear and safe. Ready for admin review.');
  score = Math.max(0, Math.min(100, score));
  let status = 'pass';
  if (matched.length) status = 'blocked';
  else if (score < 60) status = 'review';
  else if (score < 85) status = 'warn';
  return { score, status, label: status === 'blocked' ? 'Blocked (policy)' : status === 'review' ? 'Needs review' : status === 'warn' ? 'Minor warnings' : 'Looks good', notes, flags: matched, checkedAt: new Date().toISOString() };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { ok: false, error: 'Method not allowed' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const tool = {
    id: clean(body.name, 40).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40) || ('tool-' + Date.now()),
    name: clean(body.name, 40),
    summary: clean(body.summary, 110),
    category: clean(body.category, 60),
    tierLabel: clean(body.tierLabel, 30),
    freeForever: clean(body.tierLabel, 30) === '100% Free',
    noCC: !!body.noCC,
    openSource: !!body.openSource,
    catch: clean(body.catch, 60),
    upvotes: 0,
    dateAdded: new Date().toISOString().slice(0,10),
    url: clean(body.url, 500),
    tags: [],
    useCase: clean(body.summary, 110),
    replaces: 'A paid alternative in the same space',
    limits: [clean(body.catch, 60)],
    tips: ['Test the free plan on a real task before committing your workflow to it.'],
    related: []
  };
  if (!tool.name || !tool.summary || !tool.catch || !isValidUrl(tool.url) || !CATEGORIES.includes(tool.category) || !TIERS.includes(tool.tierLabel)) {
    return json(res, 400, { ok: false, error: 'Invalid submission. Please check required fields.' });
  }

  const aiCheck = runAICheck(tool);
  const submission = {
    id: 'sub_' + Date.now() + '_' + Math.random().toString(36).slice(2,8),
    status: 'pending',
    submittedAt: new Date().toISOString(),
    tool,
    aiCheck
  };

  const data = await readData();
  // prevent duplicate pending by URL
  if ((data.pendingSubmissions || []).some(s => s.status === 'pending' && s.tool?.url === tool.url)) {
    return json(res, 409, { ok: false, error: 'This URL is already pending review.' });
  }
  data.pendingSubmissions.unshift(submission);
  data.pendingSubmissions = data.pendingSubmissions.slice(0, 200);
  await writeData(data);

  return json(res, 200, { ok: true, submission: { id: submission.id, status: submission.status, aiCheck: submission.aiCheck } });
}
