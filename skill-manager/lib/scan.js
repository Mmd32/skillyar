// Reads every skill folder on this Mac and turns it into one catalog.
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const HOME = os.homedir();
const DATA_DIR = process.env.SKILL_MANAGER_DATA || path.join(HOME, 'Library', 'Application Support', 'Skill Manager');
const CATALOG = JSON.parse(fs.readFileSync(path.join(__dirname, 'catalog.json'), 'utf8'));

const DEFAULT_ROOTS = [
  { id: 'claude', label: 'Claude Code', dir: path.join(HOME, '.claude', 'skills') },
  { id: 'agents', label: 'Agents', dir: path.join(HOME, '.agents', 'skills') },
  { id: 'codex', label: 'Codex', dir: path.join(HOME, '.codex', 'skills') },
  { id: 'freemilk', label: 'FreeMilk', dir: path.join(HOME, 'Library', 'Application Support', 'FreeMilk', 'PCSkills') },
];

// Optional extra folders: config.json next to the data, {"extraRoots":[{"id":"x","label":"X","dir":"~/x/skills"}]}
function roots() {
  const list = [...DEFAULT_ROOTS];
  const cfg = path.join(DATA_DIR, 'config.json');
  if (fs.existsSync(cfg)) {
    try {
      const extra = JSON.parse(fs.readFileSync(cfg, 'utf8')).extraRoots || [];
      for (const r of extra) list.push({ ...r, dir: r.dir.replace(/^~/, HOME) });
    } catch { /* a broken config only loses the extra roots */ }
  }
  return list;
}

function unquote(v) {
  v = v.trim();
  if (v.length >= 2 && v[0] === '"' && v.endsWith('"')) return v.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  if (v.length >= 2 && v[0] === "'" && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

function fold(lines) {
  const out = [];
  let cur = [];
  for (const l of lines) {
    if (l.trim() === '') { if (cur.length) out.push(cur.join(' ')); cur = []; }
    else cur.push(l.trim());
  }
  if (cur.length) out.push(cur.join(' '));
  return out.join('\n');
}

// Enough YAML for SKILL.md front matter: scalars, quoted strings, > and | blocks, lists, one level of maps.
function parseFrontmatter(text) {
  const m = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/);
  if (!m) return { meta: {}, body: text, hasFrontmatter: false };
  const lines = m[1].split(/\r?\n/);
  const meta = {};
  for (let i = 0; i < lines.length; i++) {
    const km = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!km) continue;
    const key = km[1];
    const raw = km[2].trim();
    const block = [];
    while (i + 1 < lines.length && (/^\s+\S/.test(lines[i + 1]) || lines[i + 1].trim() === '')) block.push(lines[++i]);
    while (block.length && block[block.length - 1].trim() === '') block.pop();
    let val;
    if (/^[>|][+-]?$/.test(raw)) {
      const ls = block.map(l => l.replace(/^\s+/, ''));
      val = raw[0] === '>' ? fold(ls) : ls.join('\n').trim();
    } else if (raw === '' && block.length) {
      const items = block.filter(l => /^\s*-\s+/.test(l)).map(l => unquote(l.replace(/^\s*-\s+/, '')));
      if (items.length) val = items;
      else {
        val = {};
        for (const l of block) {
          const mm = l.match(/^\s+([A-Za-z0-9_-]+):\s*(.*)$/);
          if (mm) val[mm[1]] = unquote(mm[2]);
        }
      }
    } else if (/^\[.*\]$/.test(raw)) {
      val = raw.slice(1, -1).split(',').map(unquote).filter(Boolean);
    } else {
      val = unquote(raw);
      if (block.length) val = (val + ' ' + block.map(s => s.trim()).join(' ')).trim();
    }
    meta[key] = val;
  }
  return { meta, body: text.slice(m[0].length), hasFrontmatter: true };
}

function headings(body) {
  const out = [];
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue; }
    if (fence) continue;
    const h = line.match(/^(#{1,3})\s+(.+?)\s*#*\s*$/);
    if (h) out.push({ level: h[1].length, text: h[2].replace(/[*_`]/g, '') });
  }
  return out;
}

function countFiles(dir, depth = 0) {
  if (depth > 6) return 0;
  let n = 0;
  try {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === '.DS_Store' || e.name === 'node_modules' || e.name === '.git') continue;
      if (e.isDirectory()) n += countFiles(path.join(dir, e.name), depth + 1);
      else n++;
    }
  } catch { /* unreadable folders count as empty */ }
  return n;
}

function folderContents(dir) {
  const out = [];
  try {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name === 'SKILL.md' || e.name === '.DS_Store') continue;
      const full = path.join(dir, e.name);
      let isDir = e.isDirectory();
      if (e.isSymbolicLink()) { try { isDir = fs.statSync(full).isDirectory(); } catch { continue; } }
      if (isDir && fs.existsSync(path.join(full, 'SKILL.md'))) continue; // sub-skills are listed on their own
      out.push({ name: e.name, dir: isDir, count: isDir ? countFiles(full) : 1 });
    }
  } catch { /* ignore */ }
  return out.sort((a, b) => (b.dir - a.dir) || a.name.localeCompare(b.name));
}

const USAGE_RE = /\b(use (it |this( skill)? |them )?(when|for|whenever|before|after|on|to)\b|always use|activate for|load (always|with)|not for)/i;
function usageFrom(desc) {
  if (!desc) return null;
  const sentences = desc.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/);
  const hits = sentences.filter(s => USAGE_RE.test(s));
  return hits.length ? hits.join(' ') : null;
}

const FALLBACK_RULES = [
  ['security', /strix|pentest|security|vulnerab|owasp/i],
  ['hyperframes', /hyperframes/i],
  ['remotion', /remotion/i],
  ['stitch', /stitch/i],
  ['motion', /animat|motion|gsap|shader|three\.js|transition/i],
  ['writing', /prose|copywrit|writing/i],
  ['quality', /slop|audit|critique|polish/i],
  ['ui', /\bui\b|design|tailwind|css|component|layout|brand/i],
  ['code', /code|refactor|backend|next\.js|test|api/i],
];
function classify(text) {
  for (const [cat, re] of FALLBACK_RULES) if (re.test(text)) return cat;
  return 'other';
}

const hasPersian = s => /[\u0600-\u06FF]/.test(s || '');
const sha = s => crypto.createHash('sha1').update(s).digest('hex');
const faNum = n => Number(n).toLocaleString('fa-IR');

function scanAll() {
  const started = Date.now();
  const byReal = new Map();
  const issues = [];
  const rootInfo = [];

  function add(dir, root, key, parent, isLink) {
    const file = path.join(dir, 'SKILL.md');
    let real;
    try { real = fs.realpathSync(dir); } catch { return; }
    const location = { root: root.id, rootLabel: root.label, path: dir, link: isLink ? real : null };
    if (byReal.has(real)) { byReal.get(real).locations.push(location); return; }

    let text = '';
    try { text = fs.readFileSync(file, 'utf8'); } catch (e) {
      issues.push({ level: 'error', type: 'unreadable', key, path: file, text: '`SKILL.md` خوانده نشد: ' + e.message });
      return;
    }
    const st = fs.statSync(file);
    const { meta, body, hasFrontmatter } = parseFrontmatter(text);
    const folder = path.basename(dir);
    const name = typeof meta.name === 'string' && meta.name ? meta.name : folder;
    const description = typeof meta.description === 'string' ? meta.description : '';
    const cat = CATALOG.skills[key] || CATALOG.skills[folder] || null;
    const version = meta.version || (meta.metadata && meta.metadata.version) || null;

    const skill = {
      id: sha(real).slice(0, 10),
      key,
      folder,
      parent,
      name,
      description,
      fa: cat ? cat.fa : (hasPersian(description) ? description : null),
      category: cat ? cat.cat : classify(name + ' ' + description),
      how: cat ? cat.how : null,
      usage: usageFrom(description),
      version: version ? String(version) : null,
      license: meta.license || null,
      allowedTools: meta['allowed-tools'] || null,
      argumentHint: meta['argument-hint'] || null,
      headings: headings(body),
      contents: folderContents(dir),
      lines: text.split(/\r?\n/).length,
      bytes: Buffer.byteLength(text),
      modified: st.mtime.toISOString(),
      file,
      real,
      hash: sha(text),
      locations: [location],
    };
    byReal.set(real, skill);

    if (!hasFrontmatter) issues.push({ level: 'warn', type: 'no-frontmatter', key, id: skill.id, text: 'سربرگ (front matter) ندارد؛ ایجنت‌ها نام و توضیحش را نمی‌بینند.' });
    else if (!description) issues.push({ level: 'warn', type: 'no-description', key, id: skill.id, text: 'توضیح (description) ندارد؛ ایجنت نمی‌داند کی از آن استفاده کند.' });
    const bareName = name.replace(/^[a-z]+::/, '');
    if (!parent && hasFrontmatter && meta.name && bareName !== folder) {
      issues.push({ level: 'warn', type: 'name-mismatch', key, id: skill.id, text: `نام داخل فایل \`${name}\` است ولی پوشه \`${folder}\` نام دارد؛ گیج‌کننده است.` });
    }
    if (/\b(dummy|placeholder)\b/i.test(description + ' ' + body.slice(0, 300)) || body.trim().length < 120) {
      issues.push({ level: 'info', type: 'tiny', key, id: skill.id, text: 'تقریباً خالی یا آزمایشی است؛ احتمالاً می‌شود حذفش کرد.' });
    }
  }

  for (const root of roots()) {
    const info = { id: root.id, label: root.label, dir: root.dir, exists: fs.existsSync(root.dir), count: 0 };
    rootInfo.push(info);
    if (!info.exists) continue;
    let entries = [];
    try { entries = fs.readdirSync(root.dir, { withFileTypes: true }); } catch { continue; }
    for (const e of entries) {
      if (e.name === '.DS_Store') continue;
      const full = path.join(root.dir, e.name);
      const isLink = e.isSymbolicLink();
      let st;
      try { st = fs.statSync(full); } catch {
        let target = '';
        try { target = fs.readlinkSync(full); } catch { /* ignore */ }
        issues.push({ level: 'error', type: 'broken-link', key: e.name, path: full, text: `لینک شکسته در ${root.label} به \`${target}\` اشاره می‌کند که وجود ندارد.` });
        continue;
      }
      if (!st.isDirectory()) continue;
      const hasSkill = fs.existsSync(path.join(full, 'SKILL.md'));
      let children = [];
      try {
        children = fs.readdirSync(full, { withFileTypes: true })
          .filter(c => c.isDirectory() || c.isSymbolicLink())
          .map(c => c.name)
          .filter(c => fs.existsSync(path.join(full, c, 'SKILL.md')));
      } catch { /* ignore */ }
      if (hasSkill) { add(full, root, e.name, null, isLink); info.count++; }
      for (const c of children) { add(path.join(full, c), root, `${e.name}/${c}`, e.name, isLink); info.count++; }
      if (!hasSkill && !children.length && !e.name.startsWith('.')) {
        issues.push({ level: 'warn', type: 'empty-folder', key: e.name, path: full, text: `پوشه‌ای در ${root.label} که SKILL.md ندارد.` });
      }
    }
  }

  // Same folder name in several places but not linked. Identical copies become one entry with
  // several locations; copies that drifted apart stay separate and are flagged.
  const byKey = new Map();
  for (const s of byReal.values()) {
    if (!byKey.has(s.key)) byKey.set(s.key, []);
    byKey.get(s.key).push(s);
  }
  const skills = [];
  const copied = [];
  for (const [key, group] of byKey) {
    if (group.length === 1) { skills.push(group[0]); continue; }
    const same = group.every(s => s.hash === group[0].hash);
    if (same) {
      const main = group[0];
      for (const s of group.slice(1)) main.locations.push(...s.locations);
      main.copies = group.length;
      skills.push(main);
      if (!main.parent) copied.push(key);
      continue;
    }
    group.forEach((s, i) => {
      s.copiesDiffer = true;
      if (i > 0) s.key = `${key}@${s.locations[0].root}`;
      skills.push(s);
    });
    issues.push({ level: 'warn', type: 'duplicate-differs', key, id: group[0].id, text: `نسخه‌های متفاوت در ${group.map(s => s.locations.map(l => '`' + l.rootLabel + '`').join('، ')).join(' / ')}. هر ایجنت نسخه‌ی متفاوتی می‌بیند.` });
  }
  if (copied.length) {
    issues.push({ level: 'info', type: 'duplicate', key: copied.join('، '), text: `${faNum(copied.length)} اسکیل به‌جای لینک (symlink)، کپی شده‌اند؛ اگر یکی را به‌روز کنی بقیه عقب می‌مانند: ${copied.slice(0, 6).map(k => '`' + k + '`').join('، ')}${copied.length > 6 ? ` و ${faNum(copied.length - 6)} مورد دیگر` : ''}` });
  }
  // One issue per skill even when it sits in several folders.
  const seenIssue = new Set();
  for (let i = issues.length - 1; i >= 0; i--) {
    const k = issues[i].type + '|' + issues[i].key;
    if (seenIssue.has(k)) issues.splice(i, 1); else seenIssue.add(k);
  }

  skills.sort((a, b) => a.key.localeCompare(b.key));
  const changes = diffWithHistory(skills);
  const levels = { error: 0, warn: 1, info: 2 };
  issues.sort((a, b) => levels[a.level] - levels[b.level]);

  const byCategory = {};
  for (const s of skills) byCategory[s.category] = (byCategory[s.category] || 0) + 1;

  return {
    scannedAt: new Date().toISOString(),
    tookMs: Date.now() - started,
    categories: CATALOG.categories,
    roots: rootInfo,
    stats: { total: skills.length, sub: skills.filter(s => s.parent).length, byCategory },
    skills,
    issues,
    changes,
  };
}

function localDate(d = new Date()) {
  return d.toLocaleDateString('sv-SE'); // YYYY-MM-DD in local time
}

// Today's snapshot is compared with the latest one from an earlier day.
function diffWithHistory(skills) {
  const dir = path.join(DATA_DIR, 'history');
  const today = localDate();
  const current = {};
  for (const s of skills) current[s.key] = { name: s.name, hash: s.hash, id: s.id };
  const changes = { since: null, added: [], changed: [], removed: [] };
  try {
    fs.mkdirSync(dir, { recursive: true });
    const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
    const prevFile = files.filter(f => f < `${today}.json`).pop();
    if (prevFile) {
      const prev = JSON.parse(fs.readFileSync(path.join(dir, prevFile), 'utf8'));
      changes.since = prevFile.slice(0, 10);
      for (const [k, v] of Object.entries(current)) {
        if (!prev[k]) changes.added.push({ key: k, id: v.id, name: v.name });
        else if (prev[k].hash !== v.hash) changes.changed.push({ key: k, id: v.id, name: v.name });
      }
      for (const [k, v] of Object.entries(prev)) if (!current[k]) changes.removed.push({ key: k, name: v.name });
    }
    fs.writeFileSync(path.join(dir, `${today}.json`), JSON.stringify(current));
    const all = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
    for (const f of all.slice(0, Math.max(0, all.length - 60))) fs.unlinkSync(path.join(dir, f));
  } catch (e) {
    changes.error = e.message;
  }
  return changes;
}

module.exports = { scanAll, parseFrontmatter, DATA_DIR };
