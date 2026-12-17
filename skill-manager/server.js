// Local web app: http://localhost:4417
// Serves the catalog, rescans on demand, and once a day reads the skills and posts a macOS notification.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { scanAll, DATA_DIR } = require('./lib/scan');

const PORT = Number(process.env.PORT) || 4417;
const DAILY_HOUR = Number(process.env.SKILL_MANAGER_HOUR) || 9;
const PUBLIC = path.join(__dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.json': 'application/manifest+json', '.webmanifest': 'application/manifest+json' };

let cache = null;
let cacheAt = 0;

function scan(fresh) {
  if (!cache || fresh || Date.now() - cacheAt > 5 * 60 * 1000) {
    cache = scanAll();
    cacheAt = Date.now();
  }
  return cache;
}

const fa = n => Number(n).toLocaleString('fa-IR');

function notify(r) {
  const c = r.changes;
  const parts = [`${fa(r.stats.total)} اسکیل`];
  if (c.since) {
    if (c.added.length) parts.push(`${fa(c.added.length)} تازه`);
    if (c.changed.length) parts.push(`${fa(c.changed.length)} تغییر کرده`);
    if (c.removed.length) parts.push(`${fa(c.removed.length)} حذف شده`);
    if (!c.added.length && !c.changed.length && !c.removed.length) parts.push('بدون تغییر از دیروز');
  }
  const problems = r.issues.filter(i => i.level !== 'info').length;
  if (problems) parts.push(`${fa(problems)} مشکل`);
  const body = parts.join(' · ').replace(/"/g, '');
  const script = `display notification "${body}" with title "کتابخانهٔ اسکیل" subtitle "localhost:${PORT}"`;
  execFile('osascript', ['-e', script], () => {});
}

function stateFile() { return path.join(DATA_DIR, 'state.json'); }
function readState() { try { return JSON.parse(fs.readFileSync(stateFile(), 'utf8')); } catch { return {}; } }

function dailyCheck() {
  const now = new Date();
  const today = now.toLocaleDateString('sv-SE');
  const st = readState();
  if (st.lastDaily === today || now.getHours() < DAILY_HOUR) return;
  const r = scan(true);
  notify(r);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(stateFile(), JSON.stringify({ ...st, lastDaily: today }));
}

function send(res, status, body, type = 'application/json; charset=utf-8', cache = 'no-store') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': cache });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

// ---------- Install: put a skill on every agent folder that lacks it ----------
// The default mode is a symlink to the skill's real folder, so one source of truth
// feeds every agent; "copy" duplicates the folder instead.
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 1e6) { reject(new Error('بدنه بزرگ است')); req.destroy(); } });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('بدنه JSON نیست')); } });
    req.on('error', reject);
  });
}

function installInto(skill, root, mode) {
  if (skill.parent) return { root: root.id, status: 'skip', reason: 'زیراسکیل است؛ با پدرش نصب می‌شود.' };
  const dest = path.join(root.dir, skill.folder);
  let cur = null;
  try { cur = fs.lstatSync(dest); } catch { /* absent: good */ }
  if (cur) {
    let same = false;
    if (cur.isSymbolicLink()) { try { same = fs.realpathSync(dest) === skill.real; } catch { /* broken link */ } }
    return same ? { root: root.id, status: 'ok', already: true } : { root: root.id, status: 'exists' };
  }
  fs.mkdirSync(root.dir, { recursive: true });
  if (mode === 'copy') fs.cpSync(skill.real, dest, { recursive: true });
  else fs.symlinkSync(skill.real, dest, 'dir');
  return { root: root.id, status: 'ok' };
}

async function installRoute(req, res) {
  try {
    const body = await readBody(req);
    const s = scan(false);
    const mode = body.mode === 'copy' ? 'copy' : 'link';
    const wanted = Array.isArray(body.roots) && body.roots.length ? new Set(body.roots) : null;
    // One skill, or the whole library: bulk leaves out sub-skills (their parent carries
    // them) and skills that drifted into several versions, where the source is ambiguous.
    let list;
    if (body.id) {
      const sk = s.skills.find(x => x.id === body.id);
      if (!sk) return send(res, 404, { error: 'اسکیل پیدا نشد' });
      list = [sk];
    } else {
      list = s.skills.filter(sk => !sk.parent && !sk.copiesDiffer);
    }
    const results = [];
    for (const sk of list) {
      for (const root of s.roots) {
        if (wanted && !wanted.has(root.id)) continue;
        if (sk.locations.some(l => l.root === root.id)) continue;
        try { results.push(installInto(sk, root, mode)); }
        catch (e) { results.push({ root: root.id, status: 'fail', reason: e.message }); }
      }
    }
    cache = null;
    cacheAt = 0;
    const tally = { ok: 0, already: 0, exists: 0, fail: 0, skip: 0 };
    for (const r of results) {
      if (r.status === 'ok') tally[r.already ? 'already' : 'ok']++;
      else tally[r.status]++;
    }
    return send(res, 200, { mode, tally, results });
  } catch (e) {
    return send(res, 400, { error: e.message });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  try {
    if (url.pathname === '/api/scan' && req.method === 'GET') {
      return send(res, 200, scan(url.searchParams.get('fresh') === '1'));
    }
    if (url.pathname === '/api/raw' && req.method === 'GET') {
      const s = scan(false).skills.find(x => x.id === url.searchParams.get('id'));
      if (!s) return send(res, 404, { error: 'اسکیل پیدا نشد' });
      return send(res, 200, fs.readFileSync(s.file, 'utf8'), 'text/plain; charset=utf-8');
    }
    if (url.pathname === '/api/reveal' && req.method === 'POST') {
      const s = scan(false).skills.find(x => x.id === url.searchParams.get('id'));
      if (!s) return send(res, 404, { error: 'اسکیل پیدا نشد' });
      const loc = s.locations[Number(url.searchParams.get('loc')) || 0] || s.locations[0];
      execFile('open', ['-R', path.join(loc.path, 'SKILL.md')], err => send(res, err ? 500 : 200, { ok: !err }));
      return;
    }
    if (url.pathname === '/api/install' && req.method === 'POST') return installRoute(req, res);
    if (req.method !== 'GET') return send(res, 405, { error: 'method' });
    const file = path.join(PUBLIC, url.pathname === '/' ? 'index.html' : path.normalize(url.pathname).replace(/^(\.\.[/\\])+/, ''));
    if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, 'not found', 'text/plain');
    // Fonts carry ?v=<version> in dastkhat.css, so they can be cached for good; everything else stays fresh.
    const cache = url.pathname.startsWith('/fonts/') ? 'public, max-age=31536000, immutable' : 'no-store';
    send(res, 200, fs.readFileSync(file), TYPES[path.extname(file)] || 'application/octet-stream', cache);
  } catch (e) {
    send(res, 500, { error: e.message });
  }
});

server.on('error', e => {
  // A second copy (the Dock launcher beside the LaunchAgent) steps aside quietly.
  if (e.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already in use; Skill Manager is probably already running.`);
    process.exit(0);
  }
  console.error(e);
  process.exit(1);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Skill Manager: http://localhost:${PORT}`);
  if (!process.env.SKILL_MANAGER_NO_DAILY) {
    dailyCheck();
    setInterval(dailyCheck, 60 * 1000);
  }
});
