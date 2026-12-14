import { readFile, writeFile, mkdir } from 'fs/promises';
import path from 'path';

let _blob = null;
async function getBlob() {
  if (_blob) return _blob;
  _blob = await import('@vercel/blob');
  return _blob;
}

const BLOB_NAME = 'zerocost-data.json';
const TMP_FILE = '/tmp/zerocost-data.json';
const LOCAL_FILE = process.env.DATA_FILE || path.join(process.cwd(), '.data', 'zerocost-data.json');

const DEFAULT_DATA = {
  customTools: [],
  pendingSubmissions: [],
  moderationLog: [],
  hiddenToolIds: [],
  featuredToolIds: [],
  toolOverrides: {},
  siteSettings: {
    announcement: 'THE FREE INTERNET INDEX',
    spotlightEnabled: true,
    spotlightTitle: 'Free Apps & Games — legal sources only',
    spotlightText: "Find genuinely free, useful apps and legal free-to-play/open-source games. We don’t list pirated software, cracks, or torrent downloads — only safe, legitimate sources."
  }
};

let memoryData = null;

function hasBlob() {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

export async function readData() {
  if (hasBlob()) {
    try {
      const { list } = await getBlob();
      const { blobs } = await list({ prefix: BLOB_NAME, limit: 1, token: process.env.BLOB_READ_WRITE_TOKEN });
      const blob = blobs.find(b => b.pathname === BLOB_NAME);
      if (!blob) return { ...DEFAULT_DATA, _storage: 'blob' };
      const res = await fetch(blob.url, { cache: 'no-store' });
      if (!res.ok) return { ...DEFAULT_DATA, _storage: 'blob' };
      const data = await res.json();
      return { ...DEFAULT_DATA, ...data, _storage: 'blob' };
    } catch (e) {
      return { ...DEFAULT_DATA, _storage: 'blob', _error: String(e.message || e) };
    }
  }

  // Fallback: local file (persistent on normal Node hosts), then /tmp, then memory.
  for (const file of [LOCAL_FILE, TMP_FILE]) {
    try {
      const raw = await readFile(file, 'utf8');
      const data = JSON.parse(raw);
      memoryData = { ...DEFAULT_DATA, ...data };
      return { ...memoryData, _storage: file === LOCAL_FILE ? 'file' : 'tmp' };
    } catch {}
  }
  if (memoryData) return { ...memoryData, _storage: 'memory' };
  return { ...DEFAULT_DATA, _storage: 'memory' };
}

export async function writeData(data) {
  const clean = { ...DEFAULT_DATA, ...data };
  delete clean._storage;
  delete clean._error;

  if (hasBlob()) {
    const { put } = await getBlob();
    await put(BLOB_NAME, JSON.stringify(clean), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      token: process.env.BLOB_READ_WRITE_TOKEN
    });
    return clean;
  }

  memoryData = clean;
  // Try persistent local file first (works on ITC-HOST/normal Node), then /tmp.
  try {
    await mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await writeFile(LOCAL_FILE, JSON.stringify(clean), 'utf8');
    return clean;
  } catch {}
  try {
    await writeFile(TMP_FILE, JSON.stringify(clean), 'utf8');
  } catch {
    // memory-only fallback
  }
  return clean;
}

export function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'zerocost2026';
}

export function makeToken(password) {
  // simple signed-ish token for demo; for production use a real secret
  const secret = process.env.ADMIN_TOKEN_SECRET || getAdminPassword();
  const payload = Buffer.from(JSON.stringify({ role: 'admin', ts: Date.now() })).toString('base64url');
  const sig = Buffer.from(secret + '.' + payload).toString('base64url').slice(0, 48);
  return payload + '.' + sig;
}

export function verifyToken(req) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : (req.query?.token || '');
  if (!token) return false;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const secret = process.env.ADMIN_TOKEN_SECRET || getAdminPassword();
  const expected = Buffer.from(secret + '.' + payload).toString('base64url').slice(0, 48);
  if (sig !== expected) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data && data.role === 'admin';
  } catch {
    return false;
  }
}

export function requireAdmin(req, res) {
  if (!verifyToken(req)) {
    json(res, 401, { ok: false, error: 'Unauthorized' });
    return false;
  }
  return true;
}
