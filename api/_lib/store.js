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
const DB_FILE = process.env.DB_FILE || (process.env.DATA_FILE ? process.env.DATA_FILE.replace(/\.json$/,'') + '.db' : path.join(process.cwd(), '.data', 'zerocost.db'));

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
let _sql = null;
let _sqlTried = false;

function hasBlob() {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
}

async function getSqlite() {
  if (_sqlTried) return _sql;
  _sqlTried = true;
  try {
    const mod = await import('node:sqlite');
    const DatabaseSync = mod.DatabaseSync;
    if (!DatabaseSync) { _sql = null; return null; }
    await mkdir(path.dirname(DB_FILE), { recursive: true });
    const db = new DatabaseSync(DB_FILE);
    db.exec(`CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL)`);
    _sql = db;
    return _sql;
  } catch {
    _sql = null;
    return null;
  }
}

async function readFromSqlite() {
  const db = await getSqlite();
  if (!db) return null;
  try {
    const row = db.prepare('SELECT value FROM kv WHERE key = ?').get('site_data');
    if (!row || !row.value) return null;
    return JSON.parse(row.value);
  } catch {
    return null;
  }
}

async function writeToSqlite(clean) {
  const db = await getSqlite();
  if (!db) return false;
  try {
    db.prepare(`INSERT INTO kv(key, value, updated_at) VALUES(?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at`)
      .run('site_data', JSON.stringify(clean), new Date().toISOString());
    return true;
  } catch {
    return false;
  }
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

  // Real DB (SQLite on persistent disk) when available
  const sqlData = await readFromSqlite();
  if (sqlData) {
    memoryData = { ...DEFAULT_DATA, ...sqlData };
    return { ...memoryData, _storage: 'sqlite' };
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

  // Prefer real SQLite DB on persistent disk
  const wroteSql = await writeToSqlite(clean);
  if (wroteSql) return clean;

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

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || process.env.ADMIN_PASS || 'zerocost2026';
}

export function getAdminUsername() {
  return String(process.env.ADMIN_USERNAME || process.env.ADMIN_USER || 'admin').trim() || 'admin';
}

export function getTokenSecret() {
  return process.env.ADMIN_TOKEN_SECRET || getAdminPassword() || 'zerocost-secret';
}

export function makeToken(password) {
  const payload = Buffer.from(JSON.stringify({ t: Date.now(), p: password.slice(0, 3) })).toString('base64url');
  const sig = Buffer.from(getTokenSecret() + '|' + payload).toString('base64url').slice(0, 32);
  return payload + '.' + sig;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  const expected = Buffer.from(getTokenSecret() + '|' + payload).toString('base64url').slice(0, 32);
  return sig === expected;
}

export function requireAdmin(req, res) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!verifyToken(token)) {
    res.status(401).json({ ok: false, error: 'Unauthorized' });
    return false;
  }
  return true;
}

export function json(res, status, payload) {
  res.status(status).json(payload);
}
