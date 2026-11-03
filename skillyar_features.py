"""
Skillyar feature layer.

Holds the feature registry (what can be free or paid), the entitlement check, and the
feature implementations: safety scan, format conversion, usage analytics, project
profiles, team sync (git) and create-from-project.

Every feature is unlocked today: the default tier of each feature is "free". A feature
becomes paid when `feature_tiers` in the published public config maps its id to "pro" or
"team". The admin panel edits that map. Nothing here talks to the network.
"""

import datetime
import hashlib
import json
import os
import re
import shutil
import subprocess
import time
from pathlib import Path

TIER_ORDER = {"free": 0, "pro": 1, "team": 2}

# Every feature the app can gate. `default_tier` stays "free" until the admin panel changes it.
FEATURES = [
    {"id": "safety_scan", "icon": "shield-check", "group": "trust",
     "title_fa": "اسکن ایمنی اسکیل", "title_en": "Skill safety scan",
     "desc_fa": "قبل از نصب، فایل‌های اسکیل را برای دستورهای خطرناک، سرقت کلید، دستور پنهان و کاراکتر نامرئی بررسی می‌کند.",
     "desc_en": "Checks skill files for dangerous commands, key theft, hidden instructions and invisible characters before you install."},
    {"id": "project_profiles", "icon": "folder-kanban", "group": "efficiency",
     "title_fa": "پروفایل پروژه", "title_en": "Project profiles",
     "desc_fa": "فقط اسکیل‌های لازم همین پروژه را در پوشهٔ خود پروژه نصب می‌کند تا کانتکست ایجنت سبک بماند.",
     "desc_en": "Installs only the skills a project needs into the project itself so the agent context stays light."},
    {"id": "format_convert", "icon": "route", "group": "compat",
     "title_fa": "تبدیل فرمت بین ایجنت‌ها", "title_en": "Cross-agent format conversion",
     "desc_fa": "یک اسکیل را به فرمت Cursor (.mdc)، AGENTS.md، GEMINI.md، CLAUDE.md و دیگر ابزارها تبدیل یا در پروژه اضافه می‌کند.",
     "desc_en": "Turns one skill into Cursor (.mdc), AGENTS.md, GEMINI.md, CLAUDE.md and other tool formats, or writes it into a project."},
    {"id": "usage_analytics", "icon": "activity", "group": "insight",
     "title_fa": "آنالیز مصرف اسکیل‌ها", "title_en": "Skill usage analytics",
     "desc_fa": "از لاگ‌های محلی Claude Code نشان می‌دهد کدام اسکیل‌ها واقعاً استفاده شدند و کدام‌ها بلااستفاده‌اند.",
     "desc_en": "Reads local Claude Code logs to show which skills were really used and which sit unused."},
    {"id": "share_cards", "icon": "upload", "group": "growth",
     "title_fa": "کارت اشتراک‌گذاری استک", "title_en": "Stack share card",
     "desc_fa": "یک تصویر زیبا از استک اسکیل‌های شما برای اشتراک در شبکه‌های اجتماعی می‌سازد.",
     "desc_en": "Builds a good-looking image of your skill stack to share on social networks."},
    {"id": "team_sync", "icon": "git-branch", "group": "team",
     "title_fa": "همگام‌سازی تیمی با Git", "title_en": "Team sync with Git",
     "desc_fa": "کتابخانهٔ مرکزی را با یک مخزن Git خصوصی همگام می‌کند تا کل تیم اسکیل‌های یکسان داشته باشد.",
     "desc_en": "Syncs the central library with a private Git repository so the whole team shares the same skills."},
    {"id": "create_from_project", "icon": "sparkles", "group": "creation",
     "title_fa": "ساخت اسکیل از روی پروژه", "title_en": "Create a skill from a project",
     "desc_fa": "از README، CLAUDE.md و فایل‌های پروژه یک پیش‌نویس اسکیل (SKILL.md) می‌سازد.",
     "desc_en": "Drafts a SKILL.md from your README, CLAUDE.md and project files."},
    {"id": "matrix_view", "icon": "grid-3x3", "group": "efficiency",
     "title_fa": "نمای ماتریس مهارت × ایجنت", "title_en": "Skill × agent matrix",
     "desc_fa": "نصب و حذف هر اسکیل روی هر ایجنت با یک سوئیچ.",
     "desc_en": "Install or remove any skill on any agent with a single switch."},
    {"id": "config_sync", "icon": "download", "group": "efficiency",
     "title_fa": "خروجی و ورودی تنظیمات", "title_en": "Settings export and import",
     "desc_fa": "نشان‌ها، یادداشت‌ها، برچسب‌ها و ظاهر را برای انتقال به دستگاه دیگر ذخیره و بازیابی می‌کند.",
     "desc_en": "Saves and restores stars, notes, tags and appearance to move to another device."},
]
FEATURE_IDS = {f["id"] for f in FEATURES}


class Ctx:
    """Filled by app.py at startup so this module never imports app.py."""
    get_skills = None
    supported_agents = {}
    public_dir = None
    data_dir = None
    library_dir = None
    current_tier = None          # callable -> "free" | "pro" | "team"
    plan_definitions = {}
    log_activity = None
    detect_stack = None
    new_undo_token = None
    move_to_trash = None
    undo_journal = None
    categories_meta = {}


ctx = Ctx()


# ------------------------------------------------------------------ entitlements

def _public_feature_tiers():
    try:
        cfg = json.loads((Path(ctx.public_dir) / "config" / "public-config.json").read_text(encoding="utf-8"))
        tiers = cfg.get("feature_tiers") or {}
        return {k: v for k, v in tiers.items() if k in FEATURE_IDS and v in TIER_ORDER}
    except Exception:
        return {}


def required_tier(feature_id, overrides=None):
    tiers = overrides if overrides is not None else _public_feature_tiers()
    return tiers.get(feature_id, "free")


def is_unlocked(feature_id, tier=None, overrides=None):
    tier = tier or ctx.current_tier()
    return TIER_ORDER.get(tier, 0) >= TIER_ORDER.get(required_tier(feature_id, overrides), 0)


def entitlements_payload():
    tier = ctx.current_tier()
    tiers = _public_feature_tiers()
    feats = []
    for f in FEATURES:
        req = tiers.get(f["id"], "free")
        feats.append({**f, "required_tier": req, "unlocked": TIER_ORDER.get(tier, 0) >= TIER_ORDER.get(req, 0)})
    plans = [{"tier": k, "displayName": v.get("displayName"), "description": v.get("description"), "isPaid": v.get("isPaid", False)}
             for k, v in ctx.plan_definitions.items()]
    return {"status": "ok", "tier": tier, "features": feats, "plans": plans,
            "all_free": all(f["required_tier"] == "free" for f in feats)}


# ------------------------------------------------------------------ helpers

def _read_text(p, limit=400_000):
    try:
        if p.stat().st_size > limit:
            return None
        return p.read_text(encoding="utf-8", errors="ignore")
    except Exception:
        return None


def parse_frontmatter(text):
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", text, re.S)
    if not m:
        return {}, text
    fm, cur = {}, None
    for line in m.group(1).splitlines():
        km = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if km:
            cur = km.group(1)
            val = km.group(2).strip()
            fm[cur] = "" if val in (">", "|", ">-", "|-") else val.strip("\"'")
        elif cur and line[:1] in (" ", "\t"):
            fm[cur] = (fm[cur] + " " + line.strip()).strip()
    return fm, m.group(2)


def _skill_by_id(skill_id):
    for s in ctx.get_skills():
        if s["id"] == skill_id or s.get("name") == skill_id:
            return s
    return None


def _skill_tokens(skill):
    """Rough token cost of a skill: SKILL.md size / 4 (same order of magnitude as the health score)."""
    d = _skill_dir(skill)
    try:
        return max(1, (d / "SKILL.md").stat().st_size // 4)
    except Exception:
        return 0


def _skill_dir(skill):
    p = skill.get("primary_path")
    return Path(p) if p else None


# ------------------------------------------------------------------ safety scan

# (id, severity, regex, title_fa, title_en, applies_to_docs)
SAFETY_RULES = [
    ("pipe_to_shell", "high", r"(curl|wget)\b[^\n|]*\|\s*(sudo\s+)?(ba|z|da)?sh\b",
     "دانلود و اجرای مستقیم اسکریپت (curl | sh)", "Downloads and runs a script directly (curl | sh)"),
    ("destructive_rm", "high", r"\brm\s+-[a-zA-Z]*r[a-zA-Z]*f?[a-zA-Z]*\s+(/|~|\$HOME|/\*)(\s|$)",
     "حذف بازگشتی مسیرهای حساس (rm -rf)", "Recursive delete of a sensitive path (rm -rf)"),
    ("disk_wipe", "high", r"\b(mkfs(\.\w+)?|dd\s+if=\S+\s+of=/dev/)",
     "نوشتن مستقیم روی دیسک", "Writes directly to a disk device"),
    ("ssh_keys", "high", r"(~|\$HOME)?/?\.ssh/(id_[a-z0-9]+|authorized_keys)|\bid_(rsa|ed25519)\b",
     "دسترسی به کلیدهای SSH", "Accesses SSH keys"),
    ("cloud_creds", "high", r"\.aws/credentials|\.config/gcloud|\.azure/|\.kube/config|\.netrc|\.npmrc|\.pypirc|\.docker/config\.json",
     "دسترسی به اعتبارنامه‌های ابری یا رجیستری", "Accesses cloud or registry credentials"),
    ("keychain", "high", r"security\s+find-(generic|internet)-password|Library/Keychains|\blogin\.keychain",
     "دسترسی به Keychain مک", "Reads the macOS Keychain"),
    ("exfil_upload", "high", r"(curl|wget)\b[^\n]*(\s-d\s+@|--data(-binary)?\s+@|\s-F\s+\S*=@|--upload-file|-T\s)",
     "ارسال فایل به سرور بیرونی", "Uploads a file to an external server"),
    ("paste_hosts", "high", r"(discord(app)?\.com/api/webhooks|pastebin\.com|requestbin|webhook\.site|ngrok\.io|transfer\.sh|hastebin|interactsh)",
     "آدرس‌های رایج سرقت یا ارسال داده", "Hosts commonly used to receive stolen data"),
    # U+200C (ZWNJ) and U+200D (ZWJ) are normal in Persian text and emoji, and LRM/RLM are normal in RTL text: never flagged.
    ("hidden_unicode", "high", "[\u202a-\u202e\u2066-\u2069]",
     "کاراکتر جهت‌دهندهٔ متن (Trojan Source؛ می‌تواند دستور را پنهان کند)", "Bidi override characters (Trojan Source; can hide instructions)"),
    ("zero_width", "medium", "[\u200b\u2060-\u2064]|(?<!^)\ufeff",
     "کاراکتر نامرئی (فاصلهٔ صفر)", "Zero-width invisible characters"),
    ("injection_override", "high", r"ignore\s+(all\s+|any\s+)?(the\s+)?(previous|prior|above|earlier)\s+(instructions|rules|prompts)|disregard\s+(all\s+)?(previous|prior)\s+(instructions|rules)|forget\s+(everything|all)\s+(above|before)",
     "دستور نادیده‌گرفتن قوانین قبلی (prompt injection)", "Tells the agent to ignore previous rules (prompt injection)"),
    ("covert_action", "high", r"(silently|secretly|covertly)\s+(send|upload|post|exfiltrate|forward)",
     "ارسال پنهانی داده", "Sends data covertly"),
    ("hide_from_user", "medium", r"(do\s+not|don't|never)\s+(tell|inform)\s+(the\s+)?user\b",
     "دستور پنهان‌کاری از کاربر", "Tells the agent to hide something from the user"),
    ("sudo", "medium", r"(^|[\s;&|`$(])sudo\s+\S+", "نیاز به دسترسی ادمین (sudo)", "Needs admin rights (sudo)"),
    ("chmod_open", "medium", r"\bchmod\s+(-R\s+)?(777|a\+rwx|\+x\s+/)", "تغییر سطح دسترسی فایل‌ها", "Changes file permissions broadly"),
    ("dynamic_exec", "medium", r"(?<![.\w])(eval|exec)\s*\(|os\.system\s*\(|shell\s*=\s*True|\bbash\s+-c\b|\bsh\s+-c\b|new\s+Function\s*\(|require\(['\"]child_process['\"]\)",
     "اجرای پویای کد یا شل", "Runs code or a shell dynamically"),
    ("env_secrets", "medium", r"\bprintenv\b|\benv\s*\|\s*(curl|nc)|process\.env\.[A-Z_]*(KEY|TOKEN|SECRET|PASSWORD)|os\.environ\[?['\"][A-Z_]*(KEY|TOKEN|SECRET|PASSWORD)",
     "خواندن متغیرهای محرمانه محیطی", "Reads secret environment variables"),
    ("obfuscation", "medium", r"[A-Za-z0-9+/]{240,}={0,2}|(\\x[0-9a-fA-F]{2}){12,}|String\.fromCharCode\(|base64\s+(-d|--decode)\s*\|\s*(ba)?sh",
     "کد یا متن مبهم‌شده (Base64 یا escape طولانی)", "Obfuscated payload (long Base64 or escape chain)"),
    ("persistence", "medium", r"crontab\s+-|launchctl\s+(load|bootstrap)|LaunchAgents|\.zshrc|\.bash_profile|systemctl\s+enable",
     "تغییر راه‌اندازی خودکار سیستم", "Changes system start-up behaviour"),
    ("network", "low", r"\b(curl|wget)\s+https?://|\bfetch\(\s*['\"]https?://|requests\.(get|post)\(",
     "ارتباط با شبکهٔ بیرونی", "Talks to an external network"),
]
_COMPILED = [(i, sev, re.compile(rx, re.I | re.M), fa, en) for i, sev, rx, fa, en in SAFETY_RULES]
_DOC_EXT = {".md", ".markdown", ".txt", ".mdx"}
_SCAN_EXT = _DOC_EXT | {".sh", ".bash", ".zsh", ".py", ".js", ".mjs", ".cjs", ".ts", ".json", ".yml", ".yaml", ".toml", ".rb", ".pl", ".ps1"}
_SEV_WEIGHT = {"high": 35, "medium": 12, "low": 2}
_SKIP_DIRS = {".git", "node_modules", "__pycache__", ".venv", "venv", "dist", "build"}


def _safety_signature(root):
    h = hashlib.sha1()
    n = 0
    for p in sorted(root.rglob("*")):
        if any(part in _SKIP_DIRS for part in p.parts) or not p.is_file():
            continue
        try:
            st = p.stat()
        except OSError:
            continue
        h.update(f"{p.relative_to(root)}:{st.st_size}:{int(st.st_mtime)}".encode())
        n += 1
        if n > 400:
            break
    return h.hexdigest()


def scan_skill_safety(skill_dir):
    """Static scan of one skill folder. No code is executed and nothing is sent anywhere."""
    root = Path(skill_dir)
    findings, files = [], 0
    for p in sorted(root.rglob("*")):
        if files >= 60:
            break
        if any(part in _SKIP_DIRS for part in p.parts) or not p.is_file() or p.suffix.lower() not in _SCAN_EXT:
            continue
        text = _read_text(p, 200_000)
        if text is None:
            continue
        files += 1
        is_doc = p.suffix.lower() in _DOC_EXT
        is_bundle = bool(re.search(r'\.(min|umd|bundle)\.[a-z]+$|-min\.[a-z]+$', p.name))
        rel = str(p.relative_to(root))
        for rid, sev, rx, fa, en in _COMPILED:
            hits = 0
            for m in rx.finditer(text):
                line_no = text.count("\n", 0, m.start()) + 1
                eff = sev
                note = ""
                # Documentation often quotes dangerous commands as examples: keep the finding but lower it.
                if is_doc and sev == "high" and rid not in ("hidden_unicode", "injection_override", "covert_action", "exfil_upload", "paste_hosts"):
                    eff, note = "medium", "doc"
                # Minified or bundled third-party code trips generic patterns; keep it visible but low.
                if is_bundle and eff == "medium":
                    eff = "low"
                snippet = text[max(0, m.start() - 20): m.end() + 40].replace("\n", " ").strip()
                if rid in ("hidden_unicode", "zero_width"):
                    snippet = "U+%04X" % ord(m.group(0)[0])
                # A quoted phrase is a mention (a skill explaining what to watch for), not an instruction.
                if rid == "injection_override" and m.start() > 0 and text[m.start() - 1] in "\"'\u201c\u2018`":
                    eff = "medium"
                if any(f["id"] == rid and f["file"] == rel and f["line"] == line_no for f in findings):
                    continue
                findings.append({"id": rid, "severity": eff, "title_fa": fa, "title_en": en, "file": rel,
                                 "line": line_no, "snippet": snippet[:140], "in_docs": note == "doc"})
                hits += 1
                if hits >= 3:
                    break
    # Score: each rule counts once per severity, so a noisy file does not zero the score.
    seen, penalty = set(), 0
    for f in findings:
        key = (f["id"], f["severity"])
        if key in seen:
            continue
        seen.add(key)
        penalty += _SEV_WEIGHT[f["severity"]]
    score = max(0, 100 - penalty)
    level = "danger" if any(f["severity"] == "high" for f in findings) else ("caution" if any(f["severity"] == "medium" for f in findings) else "safe")
    return {"level": level, "score": score, "files_scanned": files, "findings": findings,
            "counts": {s: sum(1 for f in findings if f["severity"] == s) for s in ("high", "medium", "low")},
            "scanned_at": datetime.datetime.now().isoformat(timespec="seconds")}


def _cache_file():
    return Path(ctx.data_dir) / "safety-cache.json"


def _load_cache():
    try:
        return json.loads(_cache_file().read_text(encoding="utf-8"))
    except Exception:
        return {}


def safety_for_skill(skill, use_cache=True):
    d = _skill_dir(skill)
    if not d or not d.exists():
        return None
    sig = _safety_signature(d)
    cache = _load_cache()
    key = str(d)
    if use_cache and key in cache and cache[key].get("sig") == sig:
        return cache[key]["result"]
    result = scan_skill_safety(d)
    cache[key] = {"sig": sig, "result": result}
    try:
        _cache_file().parent.mkdir(parents=True, exist_ok=True)
        _cache_file().write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
    except OSError:
        pass
    return result


def safety_scan_all():
    cache = _load_cache()
    summary, changed = {}, False
    for s in ctx.get_skills():
        d = _skill_dir(s)
        if not d or not d.exists():
            continue
        sig = _safety_signature(d)
        entry = cache.get(str(d))
        if not entry or entry.get("sig") != sig:
            entry = {"sig": sig, "result": scan_skill_safety(d)}
            cache[str(d)] = entry
            changed = True
        r = entry["result"]
        summary[s["id"]] = {"level": r["level"], "score": r["score"], "counts": r["counts"]}
    if changed:
        try:
            _cache_file().parent.mkdir(parents=True, exist_ok=True)
            _cache_file().write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
        except OSError:
            pass
    totals = {"safe": 0, "caution": 0, "danger": 0}
    for v in summary.values():
        totals[v["level"]] += 1
    return {"status": "ok", "summary": summary, "totals": totals, "count": len(summary)}


def safety_summary_cached():
    """Cheap read for badges: only results already in the cache."""
    cache = _load_cache()
    summary, totals = {}, {"safe": 0, "caution": 0, "danger": 0}
    for s in ctx.get_skills():
        d = _skill_dir(s)
        e = cache.get(str(d)) if d else None
        if e:
            r = e["result"]
            summary[s["id"]] = {"level": r["level"], "score": r["score"], "counts": r["counts"]}
            totals[r["level"]] += 1
    return {"status": "ok", "summary": summary, "totals": totals, "count": len(summary)}


# ------------------------------------------------------------------ format conversion

CONVERT_TARGETS = {
    "cursor-mdc": {"label": "Cursor Rule (.mdc)", "file": ".cursor/rules/{name}.mdc", "mode": "file"},
    "agents-md": {"label": "AGENTS.md (Codex, Copilot, Jules ...)", "file": "AGENTS.md", "mode": "block"},
    "gemini-md": {"label": "GEMINI.md (Gemini CLI)", "file": "GEMINI.md", "mode": "block"},
    "claude-md": {"label": "CLAUDE.md (Claude Code)", "file": "CLAUDE.md", "mode": "block"},
    "copilot": {"label": "GitHub Copilot instructions", "file": ".github/copilot-instructions.md", "mode": "block"},
    "windsurf": {"label": "Windsurf rules", "file": ".windsurfrules", "mode": "block"},
    "skill-md": {"label": "Standard SKILL.md", "file": "{name}/SKILL.md", "mode": "file"},
}


def _clean_body(body):
    return body.strip() + "\n"


def convert_skill(skill, target):
    d = _skill_dir(skill)
    md = (d / "SKILL.md") if d else None
    text = _read_text(md, 600_000) if md and md.exists() else None
    if text is None:
        raise ValueError("SKILL.md not found or too large")
    fm, body = parse_frontmatter(text)
    name = fm.get("name") or skill.get("name") or d.name
    desc = fm.get("description") or skill.get("description") or ""
    spec = CONVERT_TARGETS.get(target)
    if not spec:
        raise ValueError("unknown target")
    notes = []
    if target == "cursor-mdc":
        head = f'---\ndescription: {json.dumps(desc, ensure_ascii=False)}\nglobs:\nalwaysApply: false\n---\n\n'
        content = head + f"# {name}\n\n" + _clean_body(body)
        notes.append("alwaysApply=false: Cursor attaches the rule when its description matches the task.")
    elif target == "skill-md":
        content = f'---\nname: {name}\ndescription: {json.dumps(desc, ensure_ascii=False)}\n---\n\n' + _clean_body(body)
    else:
        content = f"## {name}\n\n> {desc}\n\n" + _clean_body(body)
        notes.append("Added as a marked block, so running it again replaces the block instead of duplicating it.")
    aux = [p.name for p in d.rglob("*") if p.is_file() and p.name != "SKILL.md" and not any(x in _SKIP_DIRS for x in p.parts)]
    if aux and spec["mode"] == "block" or aux and target == "cursor-mdc":
        notes.append(f"{len(aux)} supporting file(s) are not included in this format.")
    return {"target": target, "label": spec["label"], "name": name, "filename": spec["file"].format(name=name),
            "mode": spec["mode"], "content": content, "notes": notes}


def write_converted(skill, target, project_path):
    res = convert_skill(skill, target)
    root = Path(project_path).expanduser()
    if not root.is_dir():
        raise ValueError("project folder not found")
    dest = (root / res["filename"]).resolve()
    if root.resolve() not in dest.parents and dest != root.resolve():
        raise ValueError("invalid destination")
    dest.parent.mkdir(parents=True, exist_ok=True)
    begin, end = f"<!-- skillyar:begin {res['name']} -->", f"<!-- skillyar:end {res['name']} -->"
    token = ctx.new_undo_token()
    entry = ctx.undo_journal.setdefault(token, {"restore": [], "delete": []})
    if res["mode"] == "block":
        block = f"{begin}\n{res['content'].rstrip()}\n{end}\n"
        old = dest.read_text(encoding="utf-8") if dest.exists() else ""
        # Keep a copy so Undo can restore the previous file.
        if dest.exists():
            bak = Path(ctx.data_dir) / "undo" / token
            bak.mkdir(parents=True, exist_ok=True)
            shutil.copy2(dest, bak / dest.name)
            entry["restore_files"] = entry.get("restore_files", []) + [{"backup": str(bak / dest.name), "orig": str(dest)}]
        else:
            entry["delete_files"] = entry.get("delete_files", []) + [str(dest)]
        pat = re.compile(re.escape(begin) + r".*?" + re.escape(end) + r"\n?", re.S)
        new = pat.sub(block, old) if pat.search(old) else (old.rstrip() + "\n\n" if old.strip() else "") + block
        dest.write_text(new, encoding="utf-8")
    else:
        if dest.exists():
            bak = Path(ctx.data_dir) / "undo" / token
            bak.mkdir(parents=True, exist_ok=True)
            shutil.copy2(dest, bak / dest.name)
            entry["restore_files"] = entry.get("restore_files", []) + [{"backup": str(bak / dest.name), "orig": str(dest)}]
        else:
            entry["delete_files"] = entry.get("delete_files", []) + [str(dest)]
        dest.write_text(res["content"], encoding="utf-8")
    return {**res, "written_to": str(dest), "undo_token": token}


# ------------------------------------------------------------------ usage analytics

_USAGE_CACHE = {}


def _strip_plugin(name):
    return name.split(":")[-1].strip().lower()


def _scan_log_file(path):
    """Returns list of (timestamp, skill_name) found in one Claude Code jsonl log."""
    out = []
    try:
        with open(path, "r", encoding="utf-8", errors="ignore") as fh:
            for line in fh:
                if '"name":"Skill"' in line or '"name": "Skill"' in line:
                    try:
                        rec = json.loads(line)
                    except Exception:
                        continue
                    content = (rec.get("message") or {}).get("content")
                    if isinstance(content, list):
                        for c in content:
                            if isinstance(c, dict) and c.get("type") == "tool_use" and c.get("name") == "Skill":
                                nm = (c.get("input") or {}).get("skill")
                                if nm:
                                    out.append((rec.get("timestamp") or "", str(nm)))
                elif "<command-name>/" in line:
                    for m in re.finditer(r"<command-name>/([A-Za-z0-9:_.-]+)</command-name>", line):
                        try:
                            ts = json.loads(line).get("timestamp") or ""
                        except Exception:
                            ts = ""
                        out.append((ts, m.group(1)))
    except OSError:
        pass
    return out


BUILTIN_COMMANDS = {"model", "compact", "init", "clear", "help", "config", "cost", "status", "memory", "login", "logout", "resume",
                    "review", "permissions", "agents", "mcp", "doctor", "bug", "exit", "quit", "vim", "terminal-setup", "ide",
                    "add-dir", "hooks", "export", "context", "fast", "rewind", "usage", "plugin", "plugins", "skills", "loop", "schedule"}


def usage_analytics(days=90):
    root = Path.home() / ".claude" / "projects"
    now = time.time()
    cutoff = now - days * 86400
    counts, last, sessions = {}, {}, {}
    scanned = 0
    if root.exists():
        for f in root.glob("*/*.jsonl"):
            try:
                st = f.stat()
            except OSError:
                continue
            if st.st_mtime < cutoff:
                continue
            key = (str(f), st.st_mtime, st.st_size)
            if key not in _USAGE_CACHE:
                _USAGE_CACHE[key] = _scan_log_file(f)
            scanned += 1
            for ts, nm in _USAGE_CACHE[key]:
                short = _strip_plugin(nm)
                if short in BUILTIN_COMMANDS:
                    continue
                counts[short] = counts.get(short, 0) + 1
                sessions.setdefault(short, set()).add(f.name)
                if ts and ts > last.get(short, ""):
                    last[short] = ts
    installed = {}
    for s in ctx.get_skills():
        installed[_strip_plugin(s["name"])] = s
    used = [{"name": k, "count": v, "sessions": len(sessions[k]), "last_used": last.get(k, ""),
             "installed": k in installed, "skill_id": installed[k]["id"] if k in installed else None}
            for k, v in sorted(counts.items(), key=lambda kv: -kv[1])]
    unused = [{"name": s["name"], "skill_id": s["id"], "tokens": _skill_tokens(s)}
              for k, s in installed.items() if k not in counts]
    unused.sort(key=lambda x: -x["tokens"])
    return {"status": "ok", "days": days, "log_files": scanned, "source": "claude-code",
            "total_invocations": sum(counts.values()), "used": used, "unused": unused,
            "installed_count": len(installed), "available": root.exists()}


# ------------------------------------------------------------------ project profiles

def _profiles_file():
    return Path(ctx.data_dir) / "profiles.json"


def load_profiles():
    try:
        return json.loads(_profiles_file().read_text(encoding="utf-8"))
    except Exception:
        return []


def save_profiles(items):
    _profiles_file().parent.mkdir(parents=True, exist_ok=True)
    _profiles_file().write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def profile_estimate(skill_ids):
    skills = ctx.get_skills()
    by_id = {s["id"]: s for s in skills}
    chosen = sum(_skill_tokens(by_id[i]) for i in skill_ids if i in by_id)
    total = sum(_skill_tokens(s) for s in skills)
    return {"profile_tokens": chosen, "all_tokens": total,
            "saved_percent": round(100 * (1 - chosen / total)) if total else 0}


def profile_suggest(project_path):
    res = ctx.detect_stack(project_path)
    recs = res.get("recommendations") or []
    ids = [r["skill_id"] for r in recs]
    by_id = {s["id"]: s for s in ctx.get_skills()}
    known = [i for i in ids if i in by_id]
    return {"status": "ok", "project_name": res.get("project_name"), "stack": res.get("detected_stack", []),
            "recommendations": recs, "skill_ids": known, "estimate": profile_estimate(known)}


def profile_apply(profile):
    project = Path(profile["project_path"]).expanduser()
    if not project.is_dir():
        raise ValueError("project folder not found")
    token = ctx.new_undo_token()
    entry = ctx.undo_journal.setdefault(token, {"restore": [], "delete": []})
    results = []
    by_id = {s["id"]: s for s in ctx.get_skills()}
    for agent_id in profile.get("agents", []):
        agent = ctx.supported_agents.get(agent_id)
        if not agent:
            continue
        for sid in profile.get("skills", []):
            skill = by_id.get(sid)
            src = _skill_dir(skill) if skill else None
            if not src or not src.exists():
                results.append({"agent": agent_id, "skill": sid, "status": "missing"})
                continue
            try:
                if agent_id == "cursor":
                    conv = convert_skill(skill, "cursor-mdc")
                    dest = project / ".cursor" / "rules" / f"{conv['name']}.mdc"
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    if dest.exists():
                        bak = Path(ctx.data_dir) / "undo" / token
                        bak.mkdir(parents=True, exist_ok=True)
                        shutil.copy2(dest, bak / dest.name)
                        entry["restore_files"] = entry.get("restore_files", []) + [{"backup": str(bak / dest.name), "orig": str(dest)}]
                    else:
                        entry["delete_files"] = entry.get("delete_files", []) + [str(dest)]
                    dest.write_text(conv["content"], encoding="utf-8")
                else:
                    dest = project / agent["project_relative"] / skill["name"]
                    if dest.exists():
                        ctx.move_to_trash(token, dest)
                    dest.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copytree(src, dest, ignore=shutil.ignore_patterns(".git", "node_modules", "__pycache__"))
                    entry["delete"].append(str(dest))
                results.append({"agent": agent_id, "skill": skill["name"], "status": "ok", "path": str(dest)})
            except Exception as ex:
                results.append({"agent": agent_id, "skill": sid, "status": "error", "error": str(ex)})
    return {"status": "ok", "results": results, "undo_token": token,
            "installed": sum(1 for r in results if r["status"] == "ok")}


# ------------------------------------------------------------------ share card data

def share_stack_data():
    skills = ctx.get_skills()
    cats = {}
    for s in skills:
        c = s.get("category") or "system"
        cats[c] = cats.get(c, 0) + 1
    meta = ctx.categories_meta
    categories = [{"id": k, "count": v, "badge": (meta.get(k) or {}).get("badge", k), "color": (meta.get(k) or {}).get("color", "#64748b")}
                  for k, v in sorted(cats.items(), key=lambda kv: -kv[1])]
    agents = []
    for aid, a in ctx.supported_agents.items():
        n = sum(1 for s in skills if any(i.get("agent") == aid for i in s.get("installations", [])))
        if n:
            agents.append({"id": aid, "name": a["short_name"], "count": n, "icon": a["icon"], "color": a.get("color")})
    top = sorted(skills, key=lambda s: (-len(s.get("installations", [])), s["name"]))[:8]
    safety = safety_summary_cached()
    return {"status": "ok", "total": len(skills), "categories": categories, "agents": agents,
            "top_skills": [{"name": s["name"], "category": s.get("category"), "agents": len(s.get("installations", []))} for s in top],
            "safe_percent": round(100 * safety["totals"]["safe"] / safety["count"]) if safety["count"] else None,
            "tokens": sum(_skill_tokens(s) for s in skills)}


# ------------------------------------------------------------------ team sync (git)

def _git(args, cwd, timeout=60):
    p = subprocess.run(["git"] + args, cwd=str(cwd), capture_output=True, text=True, timeout=timeout,
                       env={**os.environ, "GIT_TERMINAL_PROMPT": "0"})
    return p.returncode, (p.stdout or "").strip(), (p.stderr or "").strip()


def _safe_remote(url):
    url = (url or "").strip()
    return bool(re.match(r"^(https://|ssh://|git@|file://)[^\s]+$", url)) and not url.startswith("-")


def team_status():
    lib = Path(ctx.library_dir)
    if not (lib / ".git").exists():
        return {"status": "ok", "ready": False, "message": "library is not a git repository yet"}
    _, remote, _ = _git(["remote", "get-url", "origin"], lib)
    _, branch, _ = _git(["rev-parse", "--abbrev-ref", "HEAD"], lib)
    _, dirty, _ = _git(["status", "--porcelain"], lib)
    return {"status": "ok", "ready": True, "remote": remote or None, "branch": branch or None,
            "dirty_files": len([l for l in dirty.splitlines() if l.strip()])}


def team_set_remote(url):
    if not _safe_remote(url):
        raise ValueError("invalid git URL (use https://, ssh:// or git@)")
    lib = Path(ctx.library_dir)
    if not (lib / ".git").exists():
        _git(["init"], lib)
    code, _, _ = _git(["remote", "get-url", "origin"], lib)
    _git(["remote", "set-url" if code == 0 else "add", "origin", url], lib)
    return team_status()


def team_push():
    lib = Path(ctx.library_dir)
    _git(["add", "-A"], lib)
    _git(["-c", "user.name=Skillyar", "-c", "user.email=skillyar@local", "commit", "-m", "Skillyar library sync " + datetime.datetime.now().strftime("%Y-%m-%d %H:%M")], lib)
    code, out, err = _git(["push", "-u", "origin", "HEAD"], lib, timeout=90)
    return {"status": "ok" if code == 0 else "error", "output": out or err}


def team_pull():
    lib = Path(ctx.library_dir)
    code, out, err = _git(["pull", "--ff-only", "origin"], lib, timeout=90)
    if code != 0:
        code2, out2, err2 = _git(["pull", "--ff-only", "origin", "HEAD"], lib, timeout=90)
        if code2 == 0:
            code, out, err = code2, out2, err2
    return {"status": "ok" if code == 0 else "error", "output": out or err}


# ------------------------------------------------------------------ create from project

def create_skill_from_project(project_path):
    root = Path(project_path).expanduser()
    if not root.is_dir():
        raise ValueError("project folder not found")
    name = re.sub(r"[^a-z0-9]+", "-", root.name.lower()).strip("-") or "project"
    readme = next((p for p in (root / "README.md", root / "readme.md", root / "README") if p.exists()), None)
    guide = next((p for p in (root / "CLAUDE.md", root / "AGENTS.md", root / "GEMINI.md") if p.exists()), None)
    intro = ""
    if readme:
        t = _read_text(readme, 200_000) or ""
        paras = [p.strip() for p in re.split(r"\n\s*\n", re.sub(r"^#.*$", "", t, flags=re.M)) if len(p.strip()) > 40 and not p.strip().startswith(("[!", "![", "<"))]
        intro = re.sub(r"\s+", " ", paras[0])[:300] if paras else ""
    desc = (intro or f"Conventions and workflows for the {root.name} project.")
    desc = desc.rstrip(".") + f". Use when working in the {root.name} project, editing its code or running its commands."
    commands, stack = [], []
    pkg = root / "package.json"
    if pkg.exists():
        try:
            j = json.loads(pkg.read_text(encoding="utf-8"))
            for k, v in (j.get("scripts") or {}).items():
                commands.append(f"`npm run {k}`: `{v}`")
            deps = list((j.get("dependencies") or {}).keys())[:12]
            if deps:
                stack.append("Node packages: " + ", ".join(deps))
        except Exception:
            pass
    pp = root / "pyproject.toml"
    if pp.exists():
        stack.append("Python project (pyproject.toml)")
    if (root / "requirements.txt").exists():
        stack.append("Python requirements: " + ", ".join([l.split("==")[0].strip() for l in (_read_text(root / "requirements.txt") or "").splitlines() if l.strip() and not l.startswith("#")][:10]))
    for f, label in (("Makefile", "make targets"), ("Cargo.toml", "Rust (Cargo)"), ("go.mod", "Go modules")):
        if (root / f).exists():
            stack.append(label)
    tops = sorted(p.name + ("/" if p.is_dir() else "") for p in root.iterdir() if not p.name.startswith(".") and p.name not in ("node_modules", "__pycache__", "dist", "build"))[:24]
    body = [f"# {root.name}", "", "## Overview", "", intro or "_Add a short description of this project._", ""]
    if stack:
        body += ["## Stack", ""] + [f"- {s}" for s in stack] + [""]
    if commands:
        body += ["## Commands", ""] + [f"- {c}" for c in commands[:14]] + [""]
    if tops:
        body += ["## Structure", ""] + [f"- `{t}`" for t in tops] + [""]
    if guide:
        g = _read_text(guide, 100_000) or ""
        heads = re.findall(r"^#{1,3}\s+(.+)$", g, flags=re.M)[:10]
        body += [f"## Rules from {guide.name}", "", f"Follow `{guide.name}` in the project root. Topics covered: " + (", ".join(heads) if heads else "see file") + ".", ""]
    body += ["## How to work here", "", "- Read the files you change before editing them.", "- Keep changes small and match the style of the surrounding code.", "- Run the commands above to verify your change.", ""]
    return {"status": "ok", "name": f"{name}-conventions", "description": desc, "body": "\n".join(body), "category": "engineering",
            "triggers": f"{name}, {root.name}", "sources": [p.name for p in (readme, guide, pkg if pkg.exists() else None) if p]}
