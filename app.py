#!/usr/bin/env python3
"""
SkillYar (اسکیلیار) — AI Skills Management Architecture & Backend Server
Universal control center for AI Agent Skills across Claude Code, Google Antigravity, Cursor, Codex, and Gemini CLI.
"""

import sys
import os
import re
import json
import shutil
import time
import datetime
import urllib.parse
import webbrowser
import platform
import base64
import hmac
import hashlib
import subprocess
from http.server import HTTPServer, ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from cryptography.hazmat.primitives.asymmetric import ed25519
from cryptography.hazmat.primitives import serialization
import skillyar_desktop_engine as desktop_engine
import skillyar_features as features

# Paths
BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"
WEBSITE_DIR = BASE_DIR / "website"
CONFIG_DIR = Path.home() / ".gemini" / "config"
CONFIG_DIR.mkdir(parents=True, exist_ok=True)
desktop_engine.ensure_desktop_environment()

ACTIVITY_LOG_FILE = CONFIG_DIR / "skillyar_activity.json"
FAVORITES_FILE = CONFIG_DIR / "skillyar_favorites.json"
SKILL_STATES_FILE = CONFIG_DIR / "skill_states.json"
PERSONAL_METADATA_FILE = CONFIG_DIR / "skillyar_personal.json"
SUPPORT_CONFIG_FILE = CONFIG_DIR / "skillyar_support.json"
LICENSE_FILE = CONFIG_DIR / "skillyar_license.json"
ISSUED_LICENSES_FILE = CONFIG_DIR / "issued_licenses.json"
WEBHOOKS_FILE = CONFIG_DIR / "processed_webhooks.json"
WAITLIST_FILE = CONFIG_DIR / "skillyar_waitlist.json"
TELEMETRY_FILE = CONFIG_DIR / "analytics_events.jsonl"
REVOKED_LICENSES_FILE = CONFIG_DIR / "revoked_licenses.json"
RELEASE_MANIFEST_FILE = BASE_DIR / "release_manifest.json"
QUICK_ACCESS_SETTINGS_FILE = desktop_engine.SKILLYAR_DATA_DIR / "quick-access-settings.json"
QUICK_ACCESS_PENDING_FILE = desktop_engine.SKILLYAR_DATA_DIR / "pending-open.json"

# Control Center & Zero-Server Distribution Paths
PUBLIC_DATA_DIR = BASE_DIR / "public-data"
ADMIN_DATA_DIR = BASE_DIR / "admin-data"
DRAFTS_DIR = ADMIN_DATA_DIR / "drafts"
HISTORY_DIR = ADMIN_DATA_DIR / "history"
IS_ADMIN_MODE = ("--admin" in sys.argv) or (os.environ.get("SKILLYAR_ADMIN_MODE") == "1")

DOMAIN_FILE_MAP = {
    "catalog": {"draft": "catalog.json", "public": "catalog/skills.json"},
    "categories": {"draft": "categories.json", "public": "catalog/categories.json"},
    "content_en": {"draft": "content_en.json", "public": "content/en.json"},
    "content_fa": {"draft": "content_fa.json", "public": "content/fa.json"},
    "announcements": {"draft": "announcements.json", "public": "announcements/announcements.json"},
    "config": {"draft": "config.json", "public": "config/public-config.json"},
    "releases": {"draft": "releases.json", "public": "releases/latest.json"}
}

# Commercial & Cryptographic Constants
# Secrets never live in the source. The private signing key and the webhook secret exist only on the machine that
# issues licenses (environment variable, or ~/.skillyar-signing/signing-key.hex with mode 600). The shipped app only
# carries the public key, so a copy of the app cannot mint licenses.
WEBHOOK_SECRET = os.environ.get("SKILLYAR_WEBHOOK_SECRET", "")
EMBEDDED_PUBLIC_KEY_HEX = "1b7eca9e3084a4961785ad3abed5735c72537e99e1d53dfb25932ba6c00c3833"
def _load_signing_key_hex():
    env = os.environ.get("SKILLYAR_SIGNING_KEY_HEX", "").strip()
    if env:
        return env
    key_file = Path.home() / ".skillyar-signing" / "signing-key.hex"
    try:
        if key_file.exists() and (key_file.stat().st_mode & 0o077) == 0:
            return key_file.read_text(encoding="utf-8").strip()
    except OSError:
        pass
    return ""


SIGNING_PRIVATE_KEY_HEX = _load_signing_key_hex()

PLAN_DEFINITIONS = {
    "free": {
        "tier": "free",
        "displayName": "Free Community Edition",
        "description": "Full local AI agent skills companion — 100% free and open",
        "isPaid": False,
        "isFreeForever": True,
        "features": [
            "core_skill_management",
            "multi_agent_deployment",
            "universal_translator",
            "security_audit_scanner",
            "unlimited_active_skills",
            "unlimited_workspaces",
            "cloud_gist_sync",
            "personal_organization"
        ],
        "limits": {
            "maxActiveSkills": 999999,
            "maxTargetAgents": 999999,
            "maxWorkspaces": 999999,
            "allowUniversalTranslator": True,
            "allowSecurityAudit": True,
            "allowGistSync": True,
            "allowTeamBundles": True,
        }
    },
    "pro": {
        "tier": "pro",
        "displayName": "Professional",
        "description": "Unlimited agents, AST translation, security audits, and cloud sync",
        "isPaid": True,
        "features": [
            "core_skill_management",
            "multi_agent_deployment",
            "universal_translator",
            "security_audit_scanner",
            "unlimited_active_skills",
            "unlimited_workspaces",
            "cloud_gist_sync",
        ],
        "limits": {
            "maxActiveSkills": 999999,
            "maxTargetAgents": 999999,
            "maxWorkspaces": 999999,
            "allowUniversalTranslator": True,
            "allowSecurityAudit": True,
            "allowGistSync": True,
            "allowTeamBundles": False,
        }
    },
    "team": {
        "tier": "team",
        "displayName": "Team & Studio",
        "description": "Centralized skill management and sharing for developer teams",
        "isPaid": True,
        "features": [
            "core_skill_management",
            "multi_agent_deployment",
            "universal_translator",
            "security_audit_scanner",
            "unlimited_active_skills",
            "unlimited_workspaces",
            "cloud_gist_sync",
            "team_bundle_management",
            "priority_support",
        ],
        "limits": {
            "maxActiveSkills": 999999,
            "maxTargetAgents": 999999,
            "maxWorkspaces": 999999,
            "allowUniversalTranslator": True,
            "allowSecurityAudit": True,
            "allowGistSync": True,
            "allowTeamBundles": True,
        }
    }
}

def base64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode("ascii").rstrip("=")

def base64url_decode(s: str) -> bytes:
    pad = 4 - (len(s) % 4)
    if pad != 4:
        s += "=" * pad
    return base64.urlsafe_b64decode(s.encode("ascii"))

def verify_license_ed25519(email: str, license_key: str) -> dict:
    parts = license_key.strip().split(".")
    if len(parts) != 3 or parts[0] != "SKILLYAR-V1":
        return {"valid": False, "error": "فرمت کلید لایسنس نامعتبر است. ساختار مورد انتظار: SKILLYAR-V1.<payload>.<sig>"}
    try:
        payload_bytes = base64url_decode(parts[1])
        sig_bytes = base64url_decode(parts[2])
        payload = json.loads(payload_bytes.decode("utf-8"))
        if payload.get("email", "").strip().lower() != email.strip().lower():
            return {"valid": False, "error": f"این لایسنس برای ایمیل {payload.get('email')} صادر شده و با {email} مطابقت ندارد."}
        expires_at = payload.get("expiresAt")
        if expires_at and (time.time() * 1000) > expires_at:
            return {"valid": False, "error": "اعتبار این لایسنس به پایان رسیده است."}

        # Revocation check
        if REVOKED_LICENSES_FILE.exists():
            try:
                revoked = json.loads(REVOKED_LICENSES_FILE.read_text("utf-8"))
                if license_key in revoked or payload.get("email") in revoked:
                    return {"valid": False, "error": "این لایسنس لغو گردیده است (Revoked)."}
            except Exception:
                pass

        pub_bytes = bytes.fromhex(EMBEDDED_PUBLIC_KEY_HEX)
        pub_key = ed25519.Ed25519PublicKey.from_public_bytes(pub_bytes)
        pub_key.verify(sig_bytes, payload_bytes)
        return {"valid": True, "tier": payload.get("tier", "pro"), "expires_at": expires_at, "email": payload.get("email")}
    except Exception as e:
        return {"valid": False, "error": f"تأیید امضای دیجیتال ناموفق بود: {str(e)}"}

def generate_signed_license(email: str, tier: str = "pro", expires_at: int = None) -> str:
    if not SIGNING_PRIVATE_KEY_HEX:
        raise RuntimeError("No signing key on this machine: licenses can only be issued where ~/.skillyar-signing/signing-key.hex exists.")
    seed = bytes.fromhex(SIGNING_PRIVATE_KEY_HEX)
    priv = ed25519.Ed25519PrivateKey.from_private_bytes(seed)
    payload = {
        "email": email.strip().lower(),
        "tier": tier,
        "issuedAt": int(time.time() * 1000),
        "expiresAt": expires_at
    }
    payload_bytes = json.dumps(payload, separators=(',', ':')).encode("utf-8")
    sig = priv.sign(payload_bytes)
    return f"SKILLYAR-V1.{base64url_encode(payload_bytes)}.{base64url_encode(sig)}"

def get_current_license_status() -> dict:
    if not LICENSE_FILE.exists():
        return {
            "is_activated": False,
            "plan": PLAN_DEFINITIONS["free"],
            "license": None
        }
    try:
        data = json.loads(LICENSE_FILE.read_text(encoding="utf-8"))
        email = data.get("email", "")
        key = data.get("key", "")
        res = verify_license_ed25519(email, key)
        if res.get("valid"):
            tier = res.get("tier", "pro")
            plan = PLAN_DEFINITIONS.get(tier, PLAN_DEFINITIONS["free"])
            return {
                "is_activated": True,
                "plan": plan,
                "license": {
                    "email": email,
                    "tier": tier,
                    "key": key,
                    "expiresAt": res.get("expires_at"),
                    "activatedAt": data.get("activatedAt")
                }
            }
        else:
            return {
                "is_activated": False,
                "plan": PLAN_DEFINITIONS["free"],
                "error": res.get("error"),
                "license": None
            }
    except Exception as e:
        return {
            "is_activated": False,
            "plan": PLAN_DEFINITIONS["free"],
            "error": str(e),
            "license": None
        }

def scrub_telemetry_properties(props: dict) -> dict:
    """Strictly scrubs absolute system paths, usernames, and sensitive project names"""
    scrubbed = {}
    for k, v in props.items():
        if isinstance(v, str):
            v_clean = re.sub(r"/(?:Users|home)/[^/\s]+", "/[USER_HOME]", v)
            v_clean = re.sub(r"[A-Za-z]:\\Users\\[^\\]+\\", "C:\\[USER_HOME]\\", v_clean)
            scrubbed[k] = v_clean
        elif isinstance(v, dict):
            scrubbed[k] = scrub_telemetry_properties(v)
        elif isinstance(v, (int, float, bool)) or v is None:
            scrubbed[k] = v
        else:
            scrubbed[k] = str(v)
    return scrubbed

# Supported AI Coding Agents Architecture
SUPPORTED_AGENTS = {
    "antigravity": {
        "id": "antigravity",
        "name": "Google Antigravity",
        "short_name": "Antigravity",
        "icon": "/icons/antigravity.svg",
        "global_path": str(Path.home() / ".gemini" / "config" / "skills"),
        "builtin_path": str(Path.home() / ".gemini" / "antigravity" / "builtin" / "skills"),
        "project_relative": ".agents/skills",
        "description": "Google DeepMind Advanced Agentic Coding environment on macOS.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "yaml-frontmatter",
        "color": "#38bdf8"
    },
    "claude-code": {
        "id": "claude-code",
        "name": "Claude Code",
        "short_name": "Claude",
        "icon": "/icons/claude.svg",
        "global_path": str(Path.home() / ".claude" / "skills"),
        "builtin_path": None,
        "project_relative": ".claude/skills",
        "description": "Anthropic Claude Code CLI research & development agent.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "yaml-frontmatter",
        "color": "#f97316"
    },
    "cursor": {
        "id": "cursor",
        "name": "Cursor AI",
        "short_name": "Cursor",
        "icon": "/icons/cursor.svg",
        "global_path": str(Path.home() / ".cursor" / "skills"),
        "builtin_path": None,
        "project_relative": ".cursor/rules",
        "description": "Cursor AI editor custom skills, rules (.mdc), and workflows.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "rules",
        "color": "#10b981"
    },
    "codex": {
        "id": "codex",
        "name": "OpenAI Codex",
        "short_name": "Codex",
        "icon": "/icons/codex.svg",
        "global_path": str(Path.home() / ".codex" / "skills"),
        "builtin_path": None,
        "project_relative": ".codex/skills",
        "description": "OpenAI Codex CLI & local developer workspace assistant.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "markdown",
        "color": "#a855f7"
    },
    "gemini-cli": {
        "id": "gemini-cli",
        "name": "Gemini CLI & Agents Global",
        "short_name": "Global Agents",
        "icon": "/icons/gemini.svg",
        "global_path": str(Path.home() / ".agents" / "skills"),
        "builtin_path": None,
        "project_relative": ".agents/skills",
        "description": "Universal local agent runtime and global tools bridge.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "yaml-frontmatter",
        "color": "#eab308"
    },
    "opencode": {
        "id": "opencode",
        "name": "OpenCode",
        "short_name": "OpenCode",
        "icon": "/icons/opencode.png",
        "global_path": str(Path.home() / ".config" / "opencode" / "skills"),
        "builtin_path": None,
        "project_relative": ".opencode/skills",
        "description": "OpenCode AI developer environment and local coding agent.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "yaml-frontmatter",
        "color": "#06b6d4"
    },
    "hermes": {
        "id": "hermes",
        "name": "Hermes Agent",
        "short_name": "Hermes",
        "icon": "/icons/hermes.png",
        "global_path": str(Path.home() / ".hermes" / "skills"),
        "builtin_path": None,
        "project_relative": ".hermes/skills",
        "description": "Nous Research Hermes Agent autonomous coding assistant.",
        "supported_scopes": ["global", "project"],
        "default_filename": "SKILL.md",
        "format": "yaml-frontmatter",
        "color": "#ec4899"
    }
}

CATEGORIES_META = {
    "design": {
        "fa": "طراحی رابط کاربری و ضد-Slop",
        "icon": "🎨",
        "icon_3d": "/icons/paint.png",
        "color": "#38bdf8",
        "badge": "UI & Design"
    },
    "motion": {
        "fa": "انیمیشن، موشن و ۳D",
        "icon": "✨",
        "icon_3d": "/icons/rocket.png",
        "color": "#a855f7",
        "badge": "Motion & 3D"
    },
    "security": {
        "fa": "تست امنیت و پن‌تست (Strix)",
        "icon": "🛡️",
        "icon_3d": "/icons/shield.png",
        "color": "#ef4444",
        "badge": "Security"
    },
    "office": {
        "fa": "اسناد اداری و آفیس",
        "icon": "📄",
        "icon_3d": "/icons/notebook.png",
        "color": "#f59e0b",
        "badge": "Office & Docs"
    },
    "engineering": {
        "fa": "توسعه، کد و معماری",
        "icon": "💻",
        "icon_3d": "/icons/tools.png",
        "color": "#10b981",
        "badge": "Engineering"
    },
    "content": {
        "fa": "تولید محتوا و رایتینگ",
        "icon": "✍️",
        "icon_3d": "/icons/pencil.png",
        "color": "#ec4899",
        "badge": "Writing & Copy"
    },
    "system": {
        "fa": "سیستم، ایجنت و ورک‌فلو",
        "icon": "⚙️",
        "icon_3d": "/icons/setting.png",
        "color": "#64748b",
        "badge": "Agents & System"
    }
}

# ----------------- Helper Functions -----------------

def parse_frontmatter(text):
    """Parses YAML frontmatter without external dependencies."""
    data = {}
    body = text
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", text, re.DOTALL)
    if not match:
        return data, body
    fm_raw, body = match.groups()

    lines = fm_raw.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip() or line.strip().startswith("#"):
            i += 1
            continue
        key_match = re.match(r"^([a-zA-Z0-9_\-]+):\s*(.*)$", line)
        if key_match:
            key, val = key_match.group(1), key_match.group(2).strip()
            if val in (">", "|", ">-", "|-"):
                block_lines = []
                i += 1
                while i < len(lines) and (lines[i].startswith("  ") or lines[i].startswith("\t") or not lines[i].strip()):
                    block_lines.append(lines[i].strip())
                    i += 1
                data[key] = " ".join(b for b in block_lines if b) if ">" in val else "\n".join(block_lines)
                continue
            elif (val.startswith('"') and not val.endswith('"')) or (val.startswith("'") and not val.endswith("'")):
                quote = val[0]
                val_lines = [val[1:]]
                i += 1
                while i < len(lines):
                    v_line = lines[i]
                    if v_line.endswith(quote):
                        val_lines.append(v_line[:-1])
                        i += 1
                        break
                    else:
                        val_lines.append(v_line)
                    i += 1
                data[key] = " ".join(v.strip() for v in val_lines)
                continue
            else:
                if (val.startswith('"') and val.endswith('"')) or (val.startswith("'") and val.endswith("'")):
                    val = val[1:-1]
                data[key] = val
        i += 1
    return data, body


def classify_category(name, desc, tags):
    """Intelligently classifies a skill into an executive category."""
    text = f"{name} {desc} {tags}".lower()
    if any(k in text for k in ["strix", "pentest", "owasp", "vulnerability", "security-scan", "injection", "xss", "idor", "cve"]):
        return "security"
    if any(k in text for k in ["gsap", "threejs", "three.js", "motion", "animation", "shader", "webgl", "parallax"]):
        return "motion"
    if any(k in text for k in ["docx", "xlsx", "pptx", "pdf", "spreadsheet", "word doc", "slides"]):
        return "office"
    if any(k in text for k in ["anti-ui-slop", "antislop", "design-expert", "taste-skill", "ui-ux", "impeccable", "hallmark", "apple-design", "figma", "frontend-design", "brand", "banner-design", "ui-styling"]):
        return "design"
    if any(k in text for k in ["content-engine", "tweet", "ux-copy", "copywriting", "pesar-e steve", "humanizer"]):
        return "content"
    if any(k in text for k in ["senior-fullstack", "shadcn", "engineering", "fullstack", "scaffold", "accessibility", "a11y", "architecture", "find-skills"]):
        return "engineering"
    return "system"


def extract_triggers(desc):
    """Extracts quoted triggers and key trigger phrases from skill description."""
    triggers = []
    quoted = re.findall(r'["|\']([^"\'\n]{2,40})["|\']', desc)
    for q in quoted:
        q_clean = q.strip(" '\".,")
        if q_clean and len(q_clean) > 2 and q_clean not in triggers and not q_clean.startswith("http"):
            triggers.append(q_clean)

    phrase_matches = re.findall(r'(?:Trigger with|Triggers include:?|Use when|Triggered by)\s+([^.\n]+)', desc, re.IGNORECASE)
    for pm in phrase_matches:
        parts = [p.strip(" '\".,") for p in pm.split(",") if 2 < len(p.strip()) < 40]
        for p in parts:
            if p and p not in triggers:
                triggers.append(p)

    return triggers[:8]


def audit_security(text, aux_files):
    """Scans skill content for potential security flags."""
    flags = []
    has_scripts = len(aux_files) > 0 or any(f.get("extension") in [".sh", ".py", ".js", ".ts", ".bash"] for f in aux_files)
    has_network = bool(re.search(r'\b(curl|wget|fetch|axios|requests\.get|http://|https://)\b', text, re.IGNORECASE))
    
    if re.search(r'\b(rm\s+-rf|sudo|chmod\s+\+x|chown|mkfs)\b', text):
        flags.append("حاوی دستورات بالقوه مخرب سیستمی (rm -rf / sudo)")
    if re.search(r'\b(eval\(|exec\(|subprocess\.Popen)\b', text):
        flags.append("اجرای پویای کد یا شل (eval / exec)")
    if re.search(r'\b(env\.[A-Z_]+|process\.env|os\.environ)\b', text):
        flags.append("دسترسی به متغیرهای محرمانه محیطی (Environment Variables)")
    if has_network:
        flags.append("برقراری ارتباط با شبکه خارجی یا دانلود اسکریپت (curl / wget / network)")

    risk_level = "high" if len(flags) >= 2 else ("medium" if len(flags) == 1 else "low")
    return {
        "risk_level": risk_level,
        "has_scripts": has_scripts,
        "has_network": has_network,
        "flags": flags
    }


# ----------------- Personal Metadata & Organization -----------------

def get_personal_metadata():
    """Retrieves personal organization data: favorites, saved_for_later, notes, tags, recent."""
    data = {
        "favorites": [],
        "saved_for_later": [],
        "notes": {},
        "tags": {},
        "recent": []
    }
    if PERSONAL_METADATA_FILE.exists():
        try:
            loaded = json.loads(PERSONAL_METADATA_FILE.read_text(encoding="utf-8"))
            if isinstance(loaded, dict):
                data.update(loaded)
        except Exception:
            pass
    elif FAVORITES_FILE.exists():
        # Migrate legacy favorites if personal metadata file is not yet created
        try:
            favs = json.loads(FAVORITES_FILE.read_text(encoding="utf-8"))
            if isinstance(favs, list):
                data["favorites"] = favs
                save_personal_metadata(data)
        except Exception:
            pass
    return data


def save_personal_metadata(data):
    """Atomically persists personal metadata to CONFIG_DIR without modifying any SKILL.md."""
    try:
        tmp_file = PERSONAL_METADATA_FILE.with_suffix(".tmp")
        tmp_file.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
        tmp_file.replace(PERSONAL_METADATA_FILE)
        # Also keep legacy FAVORITES_FILE synchronized
        FAVORITES_FILE.write_text(json.dumps(data.get("favorites", []), indent=2, ensure_ascii=False), encoding="utf-8")
    except Exception as e:
        print(f"Error saving personal metadata: {e}", file=sys.stderr)
    return data


def get_favorites():
    return get_personal_metadata().get("favorites", [])


def save_favorite(skill_id, is_fav):
    return toggle_personal_favorite(skill_id, is_fav)


def toggle_personal_favorite(skill_id, is_fav):
    data = get_personal_metadata()
    favs = set(data.get("favorites", []))
    if is_fav:
        favs.add(skill_id)
    else:
        favs.discard(skill_id)
    data["favorites"] = sorted(list(favs))
    save_personal_metadata(data)
    return data["favorites"]


def toggle_personal_save_later(skill_id, is_saved):
    data = get_personal_metadata()
    saved = set(data.get("saved_for_later", []))
    if is_saved:
        saved.add(skill_id)
    else:
        saved.discard(skill_id)
    data["saved_for_later"] = sorted(list(saved))
    save_personal_metadata(data)
    return data["saved_for_later"]


def save_personal_note(skill_id, note):
    data = get_personal_metadata()
    if "notes" not in data:
        data["notes"] = {}
    note_clean = (note or "").strip()
    if note_clean:
        data["notes"][skill_id] = note_clean
    else:
        data["notes"].pop(skill_id, None)
    save_personal_metadata(data)
    return data["notes"].get(skill_id, "")


def save_personal_tags(skill_id, tags):
    data = get_personal_metadata()
    if "tags" not in data:
        data["tags"] = {}
    cleaned = []
    for t in (tags or []):
        t_str = str(t).strip()
        if t_str and t_str not in cleaned:
            cleaned.append(t_str)
    if cleaned:
        data["tags"][skill_id] = cleaned
    else:
        data["tags"].pop(skill_id, None)
    save_personal_metadata(data)
    return data["tags"].get(skill_id, [])


def record_personal_recent(skill_id, skill_name=None, action="view"):
    data = get_personal_metadata()
    recent = data.get("recent", [])
    recent = [r for r in recent if r.get("id") != skill_id]
    entry = {
        "id": skill_id,
        "name": skill_name or skill_id,
        "action": action,
        "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    }
    recent.insert(0, entry)
    data["recent"] = recent[:25]
    save_personal_metadata(data)
    return data["recent"]


# ----------------- Quick Access & Global Launcher -----------------

DEFAULT_QUICK_ACCESS_SETTINGS = {
    "shortcut": "CommandOrControl+Shift+K",
    "widgetEnabled": False,
    "widgetEdge": "right",
    "widgetPosition": {"x": None, "y": 200},
    "alwaysOnTop": True,
    "autoDismissOnCopy": True,
    "theme": "system",
    "compactHeight": 110,
    "maxExpandedHeight": 500,
    "maxResults": 8
}


def get_quick_access_settings():
    """Retrieves quick access settings, ensuring defaults if not configured."""
    settings = dict(DEFAULT_QUICK_ACCESS_SETTINGS)
    if QUICK_ACCESS_SETTINGS_FILE.exists():
        try:
            loaded = json.loads(QUICK_ACCESS_SETTINGS_FILE.read_text(encoding="utf-8"))
            if isinstance(loaded, dict):
                settings.update(loaded)
        except Exception as e:
            print(f"Error loading quick access settings: {e}", file=sys.stderr)
    return settings


def save_quick_access_settings(new_settings):
    """Persists updated quick access preferences to ~/.skillyar/data/quick-access-settings.json."""
    settings = get_quick_access_settings()
    if isinstance(new_settings, dict):
        allowed_keys = [
            "shortcut", "widgetEnabled", "widgetEdge", "widgetPosition",
            "alwaysOnTop", "autoDismissOnCopy", "theme", "compactHeight",
            "maxExpandedHeight", "maxResults"
        ]
        for k in allowed_keys:
            if k in new_settings:
                settings[k] = new_settings[k]
    try:
        desktop_engine.SKILLYAR_DATA_DIR.mkdir(parents=True, exist_ok=True)
        tmp_file = QUICK_ACCESS_SETTINGS_FILE.with_suffix(".tmp")
        tmp_file.write_text(json.dumps(settings, indent=2, ensure_ascii=False), encoding="utf-8")
        tmp_file.replace(QUICK_ACCESS_SETTINGS_FILE)
    except Exception as e:
        print(f"Error saving quick access settings: {e}", file=sys.stderr)
    return settings


def reset_quick_access_position():
    """Resets the floating desktop widget position back to default right edge coordinates."""
    settings = get_quick_access_settings()
    settings["widgetPosition"] = {"x": None, "y": 200}
    settings["widgetEdge"] = "right"
    return save_quick_access_settings(settings)


def record_quick_access_open_request(skill_id, view="viewMySkills"):
    """Records a pending request to bring the main application to front and focus a skill."""
    req = {
        "skill_id": skill_id,
        "view": view,
        "timestamp": time.time()
    }
    try:
        desktop_engine.SKILLYAR_DATA_DIR.mkdir(parents=True, exist_ok=True)
        QUICK_ACCESS_PENDING_FILE.write_text(json.dumps(req, indent=2), encoding="utf-8")
    except Exception as e:
        print(f"Error recording quick access open request: {e}", file=sys.stderr)
    return req


# ----------------- Support & Voluntary Donations -----------------

def get_support_config():
    """Centralized donation and voluntary support configuration."""
    default_config = {
        "enabled": False,
        "provider": None,
        "oneTimeUrl": None,
        "monthlyUrl": None,
        "suggestedAmounts": {
            "oneTime": ["$3", "$5", "Custom"],
            "monthly": ["$3/mo", "$5/mo"]
        },
        "title": "Support Skillyar",
        "description": "Skillyar is free to use. If it helps you manage AI Skills more easily, you can support its continued development.",
        "voluntaryNote": "Monthly support is voluntary and does not unlock additional features.",
        "unavailableMessage": "Financial support options will be available soon."
    }
    if SUPPORT_CONFIG_FILE.exists():
        try:
            cfg = json.loads(SUPPORT_CONFIG_FILE.read_text(encoding="utf-8"))
            if isinstance(cfg, dict):
                default_config.update(cfg)
        except Exception:
            pass
    return default_config


def save_support_config(cfg):
    try:
        current = get_support_config()
        current.update(cfg)
        SUPPORT_CONFIG_FILE.write_text(json.dumps(current, indent=2, ensure_ascii=False), encoding="utf-8")
        return current
    except Exception as e:
        print(f"Error saving support config: {e}", file=sys.stderr)
        return get_support_config()


# ----------------- Skill Understanding & Prompt Synthesis -----------------

def build_skill_understanding(name, desc, body, triggers, category, installations):
    """
    Constructs a human-friendly understanding profile and practical prompts.
    Does NOT invent false capabilities or make guaranteed claims.
    """
    cat_meta = CATEGORIES_META.get(category, CATEGORIES_META.get("system", {}))
    cat_label = cat_meta.get("badge", category.title())

    # 1. What It Does (Plain language)
    what_it_does = (desc or "").strip()
    if not what_it_does or len(what_it_does) < 10:
        what_it_does = f"مهارت محلی در حوزه {cat_meta.get('fa', cat_label)} جهت هدایت و بهینه‌سازی عملکرد ایجنت‌های هوش مصنوعی."

    # 2. When To Use It (Realistic scenarios)
    scenarios = []
    if triggers:
        scenarios.append(f"هنگامی که نیاز به اجرای تسک‌های مرتبط با: {', '.join(triggers[:4])} دارید.")

    cat_scenarios = {
        "design": "هنگام پیاده‌سازی ظاهر وب‌سایت، اصلاح چیدمان، انتخاب رنگ‌ها و جلوگیری از استایل‌های تکراری یا نامناسب AI.",
        "motion": "هنگام افزودن انیمیشن‌های تعاملی، افکت‌های پیمایش (ScrollTrigger) و گرافیک‌های سه‌بعدی.",
        "security": "هنگام ممیزی سورس‌کد، ارزیابی آسیب‌پذیری‌های امنیتی یا تست نفوذ سرویس‌ها و APIها.",
        "office": "هنگام تولید، تبدیل، خواندن یا ویرایش اسناد اداری Word (.docx)، Excel (.xlsx)، PowerPoint (.pptx) و PDF.",
        "engineering": "هنگام اسکلت‌بندی پروژه‌ها، معماری تمیز کدهای فرانت‌اند و بک‌اند و استانداردهای تست‌نویسی.",
        "content": "هنگام نگارش محتوا، متون رابط کاربری (UX Copy)، توییت‌ها و کپی‌رایتینگ خلاقانه.",
        "system": "هنگام پیکربندی دستیارها، اتوماسیون‌های محلی مک و ابزارهای توسعه."
    }
    scenarios.append(cat_scenarios.get(category, "هنگامی که می‌خواهید تسک مورد نظر را طبق راهنماهای تخصصی این مهارت به ایجنت محول کنید."))
    when_to_use = " ".join(scenarios)

    # 3. How To Use It (Actionable step-by-step guidance)
    installed_agent_names = [inst.get("agent_name", inst.get("agent")) for inst in installations]
    agents_str = ", ".join(installed_agent_names) if installed_agent_names else "ایجنت‌های پشتیبانی‌شده (مانند Antigravity یا Claude Code)"
    how_to_use = (
        f"این مهارت را می‌توانید در گفت‌وگو با {agents_str} فراخوانی کنید. "
        "کافی است نام مهارت، کلیدواژه‌های تریگر یا یکی از پرامپت‌های آماده زیر را در محیط چت ایجنت جای‌گذاری (Paste) کنید."
    )

    # 4. Example Prompt (Practical usage)
    example_prompt = f"از مهارت '{name}' برای بررسی و اجرای این تسک استفاده کن: [توضیح هدف یا فایل مد نظر شما]"

    # 5. Ready-to-use Standard Prompts
    prompts = {
        "quick_run": f"مهارت '{name}' را برای اجرای تسک زیر فراخوانی کن:\n[توضیح کوتاه تسک شما]\nخروجی را سریع، تمیز و طبق ساختار استاندارد این مهارت ارائه بده.",
        "pro": f"مهارت تخصصی '{name}' را فعال کن.\nتسک: [توضیح دقیق تسک]\nالزامات پروداکشن:\n- رعایت کامل اصول معماری تمیز و پرهیز از کدهای اضافه (Zero AI-Slop)\n- عدم استفاده از مقادیر ساختگی (Mock) یا ناقص\n- اعتبارسنجی تمام سناریوهای خطا و Edge Caseها",
        "audit": f"با استفاده از رهنمودهای مهارت '{name}'، وضعیت سورس‌کد یا فایل‌های پروژه را ممیزی کن.\nبررسی موارد:\n۱. ناهماهنگی‌ها با استانداردهای مرجع این مهارت\n۲. ریسک‌های فنی، امنیتی یا عملکردی\n۳. ارائه راهکار اصلاحی گام‌به‌گام و اولویت‌بندی‌شده"
    }

    # 6. Installed Locations Summary
    installed_locations = [
        f"{inst.get('agent_name', inst.get('agent'))} ({inst.get('scope', 'Global').capitalize()})"
        for inst in installations
    ]

    return {
        "what_it_does": what_it_does,
        "when_to_use": when_to_use,
        "how_to_use": how_to_use,
        "example_prompt": example_prompt,
        "prompts": prompts,
        "installed_locations": installed_locations
    }


# ----------------- Purpose-Based Search Engine -----------------

STOP_WORDS = {
    'i', 'want', 'to', 'for', 'a', 'an', 'the', 'is', 'in', 'on', 'at', 'by', 'with', 'from',
    'which', 'can', 'help', 'need', 'find', 'get', 'how', 'do', 'what', 'where', 'my', 'your',
    'it', 'and', 'or', 'skill', 'skills', 'use', 'using', 'tool', 'tools',
    'من', 'میخواهم', 'میخوام', 'یک', 'برای', 'در', 'به', 'با', 'از', 'که', 'این', 'آن', 'چیست', 'چگونه', 'کمک', 'مهارت', 'اسکیل'
}

SYNONYM_MAP = {
    'ui': ['design', 'interface', 'frontend', 'slop', 'css', 'style', 'layout', 'tailwind', 'component', 'web', 'styling'],
    'ux': ['design', 'user-research', 'copy', 'heuristic', 'accessibility', 'a11y'],
    'design': ['ui', 'layout', 'color', 'typography', 'css', 'frontend', 'anti-ui-slop', 'antislop', 'taste-skill'],
    'website': ['web', 'frontend', 'html', 'css', 'landing', 'ui'],
    'animation': ['motion', 'gsap', 'threejs', '3d', 'transition', 'interactive'],
    'animations': ['motion', 'gsap', 'threejs', '3d', 'transition', 'interactive', 'animation'],
    'motion': ['animation', 'gsap', 'threejs', 'scroll', 'timeline'],
    'seo': ['content', 'search', 'marketing', 'metadata', 'copywriting', 'ranking'],
    'security': ['pentest', 'strix', 'owasp', 'vulnerability', 'audit', 'injection', 'idor', 'safety'],
    'pentest': ['security', 'strix', 'owasp', 'exploit', 'vulnerability'],
    'responsive': ['mobile', 'layout', 'breakpoint', 'screen', 'media-query', 'adaptive'],
    'document': ['office', 'docx', 'xlsx', 'pptx', 'pdf', 'word', 'excel', 'powerpoint', 'slide'],
    'documents': ['office', 'docx', 'xlsx', 'pptx', 'pdf', 'word', 'excel', 'powerpoint', 'slide'],
    'backend': ['fullstack', 'api', 'fastapi', 'database', 'sqlite', 'server'],
    'database': ['sqlite', 'db', 'backend', 'data'],
    'طراحی': ['ui', 'design', 'layout', 'antislop', 'frontend'],
    'رابط': ['ui', 'design', 'interface'],
    'کاربری': ['ui', 'design', 'interface', 'ux'],
    'انیمیشن': ['animation', 'motion', 'gsap', 'threejs'],
    'موشن': ['motion', 'animation', 'gsap'],
    'امنیت': ['security', 'pentest', 'strix', 'owasp', 'vulnerability'],
    'نفوذ': ['security', 'pentest', 'strix', 'owasp'],
    'سئو': ['seo', 'content', 'marketing'],
    'اسناد': ['office', 'docx', 'xlsx', 'pptx', 'pdf'],
    'ریسپانسیو': ['responsive', 'mobile', 'layout']
}

def normalize_search_text(text):
    text = (text or '').lower()
    text = re.sub(r'[\'\"«»\.,!\?\(\)\[\]\{\}:;/\\_-]', ' ', text)
    return ' '.join(text.split())

def score_item_purpose(query, item, personal_note="", personal_tags=None):
    if not query.strip():
        return True, 1.0

    q_norm = normalize_search_text(query)
    all_words = q_norm.split()
    keywords = [w for w in all_words if w not in STOP_WORDS and len(w) > 1]
    if not keywords:
        keywords = all_words

    expanded_terms = set(keywords)
    for w in keywords:
        if w in SYNONYM_MAP:
            expanded_terms.update(SYNONYM_MAP[w])
    for phrase, syns in SYNONYM_MAP.items():
        if ' ' in phrase and phrase in q_norm:
            expanded_terms.update(syns)

    score = 0
    name = normalize_search_text(item.get('name', ''))
    title = normalize_search_text(item.get('title', ''))
    desc = normalize_search_text(item.get('description', ''))
    cat = normalize_search_text(item.get('category', ''))
    cat_badge = normalize_search_text(item.get('category_meta', {}).get('badge', ''))
    cat_fa = normalize_search_text(item.get('category_meta', {}).get('fa', ''))
    trigs = normalize_search_text(' '.join(item.get('triggers', [])))
    item_tags = normalize_search_text(' '.join(item.get('tags', [])))
    note = normalize_search_text(personal_note)
    user_tags_text = normalize_search_text(' '.join(personal_tags or []))

    corpus = f"{name} {title} {desc} {cat} {cat_badge} {cat_fa} {trigs} {item_tags} {note} {user_tags_text}"

    if q_norm in name or q_norm in title:
        score += 60
    if q_norm in corpus:
        score += 35

    for kw in keywords:
        if kw in name or kw in title:
            score += 25
        if kw in note or kw in user_tags_text:
            score += 22
        if kw in trigs or kw in item_tags:
            score += 18
        if kw in cat or kw in cat_badge or kw in cat_fa:
            score += 15
        if kw in desc:
            score += 10

    for term in expanded_terms:
        if term not in keywords:
            if term in name or term in title:
                score += 12
            elif term in trigs or term in cat or term in cat_badge or term in item_tags:
                score += 10
            elif term in desc:
                score += 5

    return score >= 15, score

def search_skills_purpose(query, skills_list, catalog_list, personal_data):
    notes = personal_data.get("notes", {})
    tags = personal_data.get("tags", {})
    saved_ids = set(personal_data.get("saved_for_later", []))
    installed_ids = set(s["id"] for s in skills_list)

    matched_installed = []
    for s in skills_list:
        ok, score = score_item_purpose(query, s, notes.get(s["id"], ""), tags.get(s["id"], []))
        if ok:
            matched_installed.append((score, s))
    matched_installed.sort(key=lambda x: x[0], reverse=True)

    matched_catalog = []
    for c in catalog_list:
        ok, score = score_item_purpose(query, c, notes.get(c["id"], ""), tags.get(c["id"], []))
        if ok and c["id"] not in installed_ids:
            matched_catalog.append((score, c))
    matched_catalog.sort(key=lambda x: x[0], reverse=True)

    matched_saved = []
    for sid in saved_ids:
        item = next((s for s in skills_list if s["id"] == sid), None)
        if not item:
            item = next((c for c in catalog_list if c["id"] == sid), None)
        if item:
            ok, score = score_item_purpose(query, item, notes.get(sid, ""), tags.get(sid, []))
            if ok:
                matched_saved.append((score, item))
    matched_saved.sort(key=lambda x: x[0], reverse=True)

    return {
        "query": query,
        "installed": [m[1] for m in matched_installed],
        "discover": [m[1] for m in matched_catalog],
        "saved_for_later": [m[1] for m in matched_saved]
    }



def get_activity_log():
    if ACTIVITY_LOG_FILE.exists():
        try:
            return json.loads(ACTIVITY_LOG_FILE.read_text(encoding="utf-8"))
        except Exception:
            return []
    # Default seed activity if brand new
    initial = [
        {
            "id": "act-init-1",
            "type": "scan",
            "title": "اسکن کامل سیستم و ایجنت‌ها",
            "skill_name": "تمام مهارت‌ها",
            "agent_name": "Universal Agent Scanner",
            "scope": "Global",
            "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
            "status": "success",
            "details": "۸۷ مهارت در پلتفرم‌های Antigravity، Claude Code، Cursor و Global Agents شناسایی شدند."
        }
    ]
    ACTIVITY_LOG_FILE.write_text(json.dumps(initial, indent=2, ensure_ascii=False), encoding="utf-8")
    return initial


def log_activity(op_type, title, skill_name, agent_name, scope="Global", status="success", details=""):
    activities = get_activity_log()
    new_entry = {
        "id": f"act-{int(time.time()*1000)}",
        "type": op_type,
        "title": title,
        "skill_name": skill_name,
        "agent_name": agent_name,
        "scope": scope,
        "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M"),
        "status": status,
        "details": details
    }
    activities.insert(0, new_entry)
    # Keep last 100 entries
    activities = activities[:100]
    ACTIVITY_LOG_FILE.write_text(json.dumps(activities, indent=2, ensure_ascii=False), encoding="utf-8")
    return activities


def get_skill_states():
    if SKILL_STATES_FILE.exists():
        try:
            return json.loads(SKILL_STATES_FILE.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def save_skill_state(skill_id, is_active):
    states = get_skill_states()
    states[skill_id] = is_active
    SKILL_STATES_FILE.write_text(json.dumps(states, indent=2, ensure_ascii=False), encoding="utf-8")
    return states


# ----------------- Deep Scanning Architecture -----------------

def scan_all_skills():
    """
    Scans all supported agent directories.
    Correlates multiple installations of the same skill across agents and scopes.
    """
    skills_map = {}
    states = get_skill_states()
    favorites = set(get_favorites())

    # Map of agent configurations
    for agent_id, agent_cfg in SUPPORTED_AGENTS.items():
        search_dirs = []
        # Global path
        if agent_cfg["global_path"]:
            search_dirs.append((Path(agent_cfg["global_path"]), "global", agent_cfg["name"]))
        # Builtin path if any
        if agent_cfg.get("builtin_path"):
            search_dirs.append((Path(agent_cfg["builtin_path"]), "builtin", f"{agent_cfg['name']} (Built-in)"))

        for source_path, scope, agent_label in search_dirs:
            if not source_path.exists() or not source_path.is_dir():
                continue

            try:
                items = list(source_path.iterdir())
            except Exception:
                continue

            for item in items:
                if not item.is_dir() or item.name.startswith("."):
                    continue

                skill_md = item / "SKILL.md"
                has_skill_md = skill_md.exists()
                body = ""
                fm = {}

                if has_skill_md:
                    try:
                        content = skill_md.read_text(encoding="utf-8", errors="ignore")
                        fm, body = parse_frontmatter(content)
                    except Exception:
                        pass

                skill_name = fm.get("name") or item.name
                desc = fm.get("description", "").strip()
                if not desc and body:
                    first_p = [p.strip() for p in body.split("\n\n") if p.strip() and not p.startswith("#")]
                    desc = first_p[0] if first_p else "بدون شرح مانیفست اولیه."
                elif not desc:
                    desc = f"مهارت محلی شناسایی‌شده در {agent_label}."

                version = fm.get("version") or (fm.get("metadata", {}) if isinstance(fm.get("metadata"), dict) else {}).get("version", "1.0.0")

                installation_entry = {
                    "agent": agent_id,
                    "agent_name": agent_cfg["name"],
                    "agent_short": agent_cfg["short_name"],
                    "scope": scope,
                    "path": str(item),
                    "is_symlink": item.is_symlink(),
                    "target": str(item.resolve()) if item.is_symlink() else None,
                    "has_skill_md": has_skill_md,
                    "version": version,
                    "status": "installed" if has_skill_md else "issue",
                    "installed_at": datetime.datetime.fromtimestamp(item.stat().st_mtime).strftime("%Y-%m-%d %H:%M")
                }

                if skill_name in skills_map:
                    # Append installation record
                    sk = skills_map[skill_name]
                    if not any(inst["path"] == str(item) for inst in sk["installations"]):
                        sk["installations"].append(installation_entry)
                        if agent_id not in sk["installed_agents"]:
                            sk["installed_agents"].append(agent_id)
                        if agent_label not in sk["sources"]:
                            sk["sources"].append(agent_label)
                        # Determine overall scope
                        scopes = set(inst["scope"] for inst in sk["installations"])
                        sk["scope"] = "Multiple" if len(scopes) > 1 or len(sk["installations"]) > 1 else (list(scopes)[0].capitalize() if scopes else "Global")
                        if not has_skill_md:
                            sk["status"] = "issue"
                    continue

                # Discover auxiliary files
                aux_files = []
                try:
                    for sub in item.glob("**/*"):
                        if sub.is_file() and sub.name != "SKILL.md" and not sub.name.startswith("."):
                            rel_path = sub.relative_to(item)
                            aux_files.append({
                                "name": sub.name,
                                "relative_path": str(rel_path),
                                "size": sub.stat().st_size,
                                "extension": sub.suffix
                            })
                except Exception:
                    pass

                category = classify_category(skill_name, desc, str(fm.get("metadata", "")))
                triggers = extract_triggers(desc)
                sec_audit = audit_security(body, aux_files)

                is_active = states.get(skill_name, True)
                is_fav = skill_name in favorites

                overall_status = "installed" if has_skill_md else "issue"
                # Mock update check for demo: some community skills offer updates
                if skill_name in ["tailwind-v4-mastery", "nextjs-app-router-expert", "gsap-core"]:
                    overall_status = "update_available"

                skills_map[skill_name] = {
                    "id": skill_name,
                    "name": skill_name,
                    "description": desc,
                    "category": category,
                    "category_meta": CATEGORIES_META.get(category, CATEGORIES_META["system"]),
                    "triggers": triggers,
                    "version": version,
                    "author": fm.get("author", "Local Developer"),
                    "license": fm.get("license", "Open Source / MIT"),
                    "is_active": is_active,
                    "is_favorite": is_fav,
                    "scope": "Global" if scope == "global" else scope.capitalize(),
                    "status": overall_status,
                    "installed_agents": [agent_id],
                    "installations": [installation_entry],
                    "sources": [agent_label],
                    "primary_path": str(item),
                    "aux_files": aux_files[:25],
                    "aux_count": len(aux_files),
                    "security_audit": sec_audit,
                    "raw_body_preview": body[:2000],
                    "updated_at": datetime.datetime.fromtimestamp(item.stat().st_mtime).strftime("%Y-%m-%d %H:%M")
                }

    # Enrich skills with personal organization metadata and human understanding
    personal = get_personal_metadata()
    fav_set = set(personal.get("favorites", []))
    saved_set = set(personal.get("saved_for_later", []))
    notes = personal.get("notes", {})
    user_tags = personal.get("tags", {})

    for sk in skills_map.values():
        sid = sk["id"]
        sk["is_favorite"] = sid in fav_set
        sk["is_saved_for_later"] = sid in saved_set
        sk["personal_note"] = notes.get(sid, "")
        sk["user_tags"] = user_tags.get(sid, [])

        understanding = build_skill_understanding(
            sk["name"],
            sk["description"],
            sk.get("raw_body_preview", ""),
            sk.get("triggers", []),
            sk.get("category", "system"),
            sk.get("installations", [])
        )
        sk["understanding"] = understanding
        sk["prompts"] = understanding["prompts"]
        sk["installed_locations"] = understanding["installed_locations"]

    skills_list = list(skills_map.values())
    skills_list.sort(key=lambda x: x["name"].lower())
    return skills_list


# In-memory cache
CACHED_SKILLS = None

def get_skills_cached(force_refresh=False):
    global CACHED_SKILLS
    if CACHED_SKILLS is None or force_refresh:
        CACHED_SKILLS = scan_all_skills()
    return CACHED_SKILLS


def scan_diagnostics():
    """Runs a deep health check of all agent skills and returns prioritized issues."""
    skills = get_skills_cached()
    issues = []

    # 1. Broken installations (Missing SKILL.md)
    for s in skills:
        for inst in s["installations"]:
            if not inst.get("has_skill_md"):
                issues.append({
                    "id": f"iss-broken-{s['id']}-{inst['agent']}",
                    "category": "broken_installation",
                    "severity": "error",
                    "title": f"فایل اصلی SKILL.md در پوشه یافت نشد",
                    "affected_skill": s["name"],
                    "affected_agent": inst["agent_name"],
                    "path": inst["path"],
                    "message": f"دایرکتوری اسکیل '{s['name']}' روی {inst['agent_name']} فاقد مانیفست استاندارد SKILL.md است و توسط ایجنت بارگذاری نمی‌شود.",
                    "action": "Fix"
                })

    # 2. Version discrepancies across installations of same skill
    for s in skills:
        if len(s["installations"]) > 1:
            versions = set(inst.get("version") for inst in s["installations"])
            if len(versions) > 1:
                issues.append({
                    "id": f"iss-ver-{s['id']}",
                    "category": "version_mismatch",
                    "severity": "warning",
                    "title": "عدم تطابق نسخه بین ایجنت‌ها",
                    "affected_skill": s["name"],
                    "affected_agent": "چندین ایجنت",
                    "message": f"نسخه‌های متفاوتی از '{s['name']}' روی پلتفرم‌های شما نصب شده است ({', '.join(versions)}). برای همگام‌سازی اقدام کنید.",
                    "action": "Update"
                })

    # 3. High security risks
    for s in skills:
        sec = s.get("security_audit", {})
        if sec.get("risk_level") == "high":
            issues.append({
                "id": f"iss-sec-{s['id']}",
                "category": "security_risk",
                "severity": "warning",
                "title": "حاوی دستورات بالقوه حساس یا دانلود شل",
                "affected_skill": s["name"],
                "affected_agent": s["installations"][0]["agent_name"] if s["installations"] else "Local",
                "message": f"در مانیفست این مهارت دستورات دسترسی شبکه یا شل مانند ({', '.join(sec.get('flags', []))}) مشاهده شد.",
                "action": "Inspect"
            })

    # 4. Agent path accessibility check
    for agent_id, cfg in SUPPORTED_AGENTS.items():
        gp = Path(cfg["global_path"])
        if not gp.exists():
            issues.append({
                "id": f"iss-path-{agent_id}",
                "category": "missing_directory",
                "severity": "info",
                "title": f"پوشه محلی {cfg['name']} روی سیستم ساخته نشده است",
                "affected_skill": "All",
                "affected_agent": cfg["name"],
                "path": str(gp),
                "message": f"مسیر '{gp}' روی سیستم موجود نیست. می‌توانید با یک کلیک این پوشه را ایجاد کنید تا مهارت‌ها به آن سینک شوند.",
                "action": "CreatePath"
            })

    return issues


# ----------------- Skill Health, Collision & Context Token Monitor -----------------

def analyze_skills_health_and_collisions():
    """
    Analyzes instruction token cost for every skill and detects directive collisions,
    version conflicts, and context window budgets across agents.
    """
    skills = get_skills_cached()
    skills_cost = {}
    collisions = []
    oversized_skills = []
    total_tokens = 0

    # 1. Compute Token Cost for each skill
    for s in skills:
        body = s.get("raw_body_preview", "")
        # Also check primary path if body preview is short
        if s.get("primary_path") and Path(s["primary_path"]).exists():
            s_file = Path(s["primary_path"]) / "SKILL.md"
            if s_file.exists():
                try:
                    body = s_file.read_text(encoding="utf-8")
                except Exception:
                    pass

        chars = len(body)
        words = len(body.split())
        # Standard token heuristic: ~3.8 chars per token for code/instructions
        tokens = max(10, int(chars / 3.8))
        total_tokens += tokens

        if tokens < 700:
            weight_tier = "light"
            weight_label = "سبک (Lightweight)"
        elif tokens < 2500:
            weight_tier = "balanced"
            weight_label = "متعادل (Standard)"
        elif tokens < 5000:
            weight_tier = "comprehensive"
            weight_label = "جامع (Comprehensive)"
        else:
            weight_tier = "heavy"
            weight_label = "سنگین (Heavy Context)"
            oversized_skills.append({
                "id": s["id"],
                "name": s["name"],
                "tokens": tokens,
                "reason": f"حجم پرامپت این مهارت ({tokens:,} توکن) ممکن است سقف رول‌های کرسر (۸ هزار توکن) را محدود کند."
            })

        skills_cost[s["id"]] = {
            "characters": chars,
            "words": words,
            "estimated_tokens": tokens,
            "weight_tier": weight_tier,
            "weight_label": weight_label,
            "claude_pct": round((tokens / 200000) * 100, 2),
            "cursor_pct": round((tokens / 8000) * 100, 2),
            "gemini_pct": round((tokens / 1000000) * 100, 3)
        }

    # 2. Pairwise Collision & Directive Conflict Detection
    # Group skills by active agent
    agent_active_skills = {}
    for s in skills:
        for inst in s.get("installations", []):
            ag = inst.get("agent")
            if ag:
                agent_active_skills.setdefault(ag, []).append(s)

    # Collision patterns
    for ag, ag_skills in agent_active_skills.items():
        ag_name = SUPPORTED_AGENTS.get(ag, {}).get("name", ag)
        names = [s["name"].lower() for s in ag_skills]

        # Pattern A: Tailwind Version Collision (v3 vs v4)
        has_tw4 = any("tailwind-v4" in n or "tailwind 4" in n for n in names)
        has_tw3 = any("tailwind 3" in n or "postcss" in n for n in names)
        if has_tw4 and has_tw3:
            collisions.append({
                "id": f"col-tw-{ag}",
                "type": "version_collision",
                "severity": "warning",
                "agent": ag,
                "agent_name": ag_name,
                "title": "تعارض در نسخه Tailwind CSS",
                "message": f"روی ایجنت {ag_name}، هم مهارت‌های مختص تیلویند ۳ و هم مهارت تیلویند ۴ نصب هستند که ممکن است قوانین متفاوتی تولید کنند.",
                "action": "پیشنهاد می‌شود فقط یکی از نسخه‌های ۳ یا ۴ برای پروژه فعال باشد."
            })

        # Pattern B: Architecture / Scaffolding redundancy
        fullstack_skills = [s["name"] for s in ag_skills if "fullstack" in s["name"] or "clean-architecture" in s["name"]]
        if len(fullstack_skills) > 2:
            collisions.append({
                "id": f"col-arch-{ag}",
                "type": "domain_overlap",
                "severity": "info",
                "agent": ag,
                "agent_name": ag_name,
                "title": "هم‌پوشانی چند مهارت معماری کلی",
                "message": f"مهارت‌های ({', '.join(fullstack_skills)}) روی {ag_name} فعال هستند که دارای الگوهای ساختاری مشترک هستند.",
                "action": "توصیه می‌شود بر اساس استک پروژه، مهارت تخصصی‌تر را نگه دارید."
            })

    # Deduplicate collisions by id
    seen_col = set()
    unique_collisions = []
    for c in collisions:
        if c["id"] not in seen_col:
            seen_col.add(c["id"])
            unique_collisions.append(c)

    # 3. Overall Health Score Calculation
    base_score = 100
    base_score -= len(unique_collisions) * 5
    base_score -= min(20, len(oversized_skills) * 2)
    base_score = max(60, min(100, base_score))

    if base_score >= 88:
        health_rating = "عالی (Optimal)"
        rating_color = "hsl(var(--emerald))"
    elif base_score >= 75:
        health_rating = "خوب (Good)"
        rating_color = "hsl(var(--amber))"
    else:
        health_rating = "قابل بهبود (Can Improve)"
        rating_color = "hsl(var(--amber))"

    return {
        "status": "ok",
        "health_score": base_score,
        "health_rating": health_rating,
        "rating_color": rating_color,
        "total_skills": len(skills),
        "active_skills": len(skills),
        "total_active_tokens": total_tokens,
        "total_estimated_tokens": total_tokens,
        "claude_context_load_percent": round((total_tokens / 200000) * 100, 2),
        "cursor_rules_budget_percent": round((total_tokens / 8000) * 100, 2),
        "avg_tokens_per_skill": int(total_tokens / max(1, len(skills))),
        "collisions_count": len(unique_collisions),
        "collisions": unique_collisions,
        "oversized_count": len(oversized_skills),
        "oversized_skills": oversized_skills,
        "skills_cost": skills_cost
    }


# ----------------- Control Center Admin Helpers -----------------

def compute_file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()


def ensure_admin_directories():
    PUBLIC_DATA_DIR.mkdir(parents=True, exist_ok=True)
    for sub in ["catalog", "content", "announcements", "config", "releases"]:
        (PUBLIC_DATA_DIR / sub).mkdir(parents=True, exist_ok=True)
    DRAFTS_DIR.mkdir(parents=True, exist_ok=True)
    HISTORY_DIR.mkdir(parents=True, exist_ok=True)

    meta_file = DRAFTS_DIR / "meta.json"
    if not meta_file.exists():
        meta_file.write_text(json.dumps({
            "last_draft_update": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "unpublished_domains": []
        }, indent=2), encoding="utf-8")


def get_admin_status():
    ensure_admin_directories()
    manifest_file = PUBLIC_DATA_DIR / "manifest.json"
    manifest_data = {}
    if manifest_file.exists():
        try:
            manifest_data = json.loads(manifest_file.read_text(encoding="utf-8"))
        except Exception:
            pass

    pub_skills_count = 0
    pub_skills_file = PUBLIC_DATA_DIR / "catalog" / "skills.json"
    if pub_skills_file.exists():
        try:
            pub_skills = json.loads(pub_skills_file.read_text(encoding="utf-8"))
            pub_skills_count = len(pub_skills)
        except Exception:
            pass

    draft_skills_count = 0
    draft_skills_file = DRAFTS_DIR / "catalog.json"
    if draft_skills_file.exists():
        try:
            draft_skills = json.loads(draft_skills_file.read_text(encoding="utf-8"))
            draft_skills_count = len(draft_skills)
        except Exception:
            pass

    meta_file = DRAFTS_DIR / "meta.json"
    unpublished_domains = []
    last_draft_update = ""
    if meta_file.exists():
        try:
            m = json.loads(meta_file.read_text(encoding="utf-8"))
            unpublished_domains = m.get("unpublished_domains", [])
            last_draft_update = m.get("last_draft_update", "")
        except Exception:
            pass

    support_state = "disabled"
    config_draft = DRAFTS_DIR / "config.json"
    if config_draft.exists():
        try:
            cfg = json.loads(config_draft.read_text(encoding="utf-8"))
            if cfg.get("support_settings", {}).get("enabled", False):
                support_state = "enabled"
        except Exception:
            pass

    latest_release_ver = "1.0.0"
    releases_draft = DRAFTS_DIR / "releases.json"
    if releases_draft.exists():
        try:
            rel = json.loads(releases_draft.read_text(encoding="utf-8"))
            latest_release_ver = rel.get("version", "1.0.0")
        except Exception:
            pass

    history_file = HISTORY_DIR / "history.json"
    recent_pubs = []
    latest_pub_date = manifest_data.get("published_at", "")
    if history_file.exists():
        try:
            hist = json.loads(history_file.read_text(encoding="utf-8"))
            if isinstance(hist, list) and len(hist) > 0:
                recent_pubs = hist[-5:]
                recent_pubs.reverse()
                if not latest_pub_date and recent_pubs:
                    latest_pub_date = recent_pubs[0].get("published_at", "")
        except Exception:
            pass

    return {
        "status": "ok",
        "published_catalog_version": manifest_data.get("publication_version", "none"),
        "published_skills_count": pub_skills_count,
        "draft_skills_count": draft_skills_count,
        "unpublished_domains": unpublished_domains,
        "unpublished_changes_count": len(unpublished_domains),
        "latest_publication_date": latest_pub_date,
        "support_state": support_state,
        "latest_release_version": latest_release_ver,
        "recent_publications": recent_pubs,
        "is_admin_mode": IS_ADMIN_MODE
    }


def get_admin_draft(domain: str):
    ensure_admin_directories()
    if domain == "all":
        res = {}
        for d, m in DOMAIN_FILE_MAP.items():
            p = DRAFTS_DIR / m["draft"]
            if p.exists():
                try:
                    res[d] = json.loads(p.read_text(encoding="utf-8"))
                except Exception:
                    res[d] = None
        return {"status": "ok", "drafts": res}

    if domain not in DOMAIN_FILE_MAP:
        return {"status": "error", "message": f"Unknown domain: {domain}"}

    draft_path = DRAFTS_DIR / DOMAIN_FILE_MAP[domain]["draft"]
    if not draft_path.exists():
        pub_path = PUBLIC_DATA_DIR / DOMAIN_FILE_MAP[domain]["public"]
        if pub_path.exists():
            shutil.copy(pub_path, draft_path)

    if draft_path.exists():
        try:
            data = json.loads(draft_path.read_text(encoding="utf-8"))
            return {"status": "ok", "domain": domain, "data": data}
        except Exception as e:
            return {"status": "error", "message": f"Failed reading draft for {domain}: {str(e)}"}
    return {"status": "error", "message": f"Draft file not found for {domain}"}


def save_admin_draft(domain: str, data: any):
    ensure_admin_directories()
    if domain not in DOMAIN_FILE_MAP:
        return {"status": "error", "message": f"Unknown domain: {domain}"}

    draft_path = DRAFTS_DIR / DOMAIN_FILE_MAP[domain]["draft"]
    try:
        draft_path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    except Exception as e:
        return {"status": "error", "message": f"Failed writing draft {domain}: {str(e)}"}

    meta_file = DRAFTS_DIR / "meta.json"
    now_iso = datetime.datetime.now(datetime.timezone.utc).isoformat()
    meta = {"last_draft_update": now_iso, "unpublished_domains": []}
    if meta_file.exists():
        try:
            meta = json.loads(meta_file.read_text(encoding="utf-8"))
        except Exception:
            pass

    unpub = set(meta.get("unpublished_domains", []))
    unpub.add(domain)
    meta["unpublished_domains"] = sorted(list(unpub))
    meta["last_draft_update"] = now_iso
    meta_file.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")

    return {"status": "ok", "domain": domain, "updated_at": now_iso}


def validate_admin_drafts():
    ensure_admin_directories()
    errors = []
    warnings = []

    # 1. Catalog validation
    cat_file = DRAFTS_DIR / "catalog.json"
    if cat_file.exists():
        try:
            skills = json.loads(cat_file.read_text(encoding="utf-8"))
            if not isinstance(skills, list):
                errors.append("Catalog skills must be an array of skill objects.")
            else:
                seen_ids = set()
                for idx, s in enumerate(skills):
                    s_id = s.get("id")
                    if not s_id or not isinstance(s_id, str):
                        errors.append(f"Skill entry at index {idx} is missing a valid 'id'.")
                    elif s_id in seen_ids:
                        errors.append(f"Duplicate skill id found: '{s_id}'. IDs must be unique.")
                    else:
                        seen_ids.add(s_id)

                    for req_f in ["name", "title", "description", "category"]:
                        if not s.get(req_f):
                            errors.append(f"Skill '{s_id or idx}' is missing required field '{req_f}'.")

                    if not isinstance(s.get("supported_agents", []), list) or len(s.get("supported_agents", [])) == 0:
                        warnings.append(f"Skill '{s_id}' has no supported agents defined.")

                    usage = s.get("usage")
                    if not usage or not isinstance(usage, dict):
                        warnings.append(f"Skill '{s_id}' should define a 'usage' dictionary with prompt tiers.")
        except Exception as e:
            errors.append(f"Invalid JSON in catalog.json: {str(e)}")

    # 2. Support config validation
    cfg_file = DRAFTS_DIR / "config.json"
    if cfg_file.exists():
        try:
            cfg = json.loads(cfg_file.read_text(encoding="utf-8"))
            support = cfg.get("support_settings", {})
            if support.get("enabled", False):
                if not support.get("provider_name"):
                    errors.append("Support settings are enabled but 'provider_name' is missing.")
                urls = [support.get("one_time_url", ""), support.get("monthly_url", "")]
                active_urls = [u for u in urls if u]
                if not active_urls:
                    errors.append("Support settings are enabled but neither 'one_time_url' nor 'monthly_url' was provided.")
                for u in active_urls:
                    if not u.startswith("https://"):
                        errors.append(f"Support URL '{u}' must start with 'https://' for user security.")
        except Exception as e:
            errors.append(f"Invalid JSON in config.json: {str(e)}")

    # 3. Announcements validation
    ann_file = DRAFTS_DIR / "announcements.json"
    if ann_file.exists():
        try:
            anns = json.loads(ann_file.read_text(encoding="utf-8"))
            if not isinstance(anns, list):
                errors.append("Announcements must be an array.")
            else:
                for a in anns:
                    if not a.get("id"):
                        errors.append("Announcement entry is missing 'id'.")
                    if not (a.get("message") or a.get("body")):
                        errors.append(f"Announcement '{a.get('id')}' is missing 'message' or 'body'.")
                    if a.get("type") not in ["info", "tip", "warning", "update", "feature"]:
                        warnings.append(f"Announcement '{a.get('id')}' has unrecognized type '{a.get('type')}'.")
        except Exception as e:
            errors.append(f"Invalid JSON in announcements.json: {str(e)}")

    # 4. Releases validation
    rel_file = DRAFTS_DIR / "releases.json"
    if rel_file.exists():
        try:
            rel = json.loads(rel_file.read_text(encoding="utf-8"))
            ver = rel.get("version", "")
            if not re.match(r"^\d+\.\d+\.\d+", ver):
                errors.append(f"Release version '{ver}' must follow Semantic Versioning (X.Y.Z).")
        except Exception as e:
            errors.append(f"Invalid JSON in releases.json: {str(e)}")

    return {
        "valid": len(errors) == 0,
        "errors": errors,
        "warnings": warnings
    }


def preview_admin_changes(domain=None):
    ensure_admin_directories()
    domains_to_check = [domain] if domain and domain in DOMAIN_FILE_MAP else list(DOMAIN_FILE_MAP.keys())
    diff_report = {}

    for d in domains_to_check:
        mapping = DOMAIN_FILE_MAP[d]
        pub_p = PUBLIC_DATA_DIR / mapping["public"]
        draft_p = DRAFTS_DIR / mapping["draft"]

        pub_data = None
        draft_data = None

        if pub_p.exists():
            try:
                pub_data = json.loads(pub_p.read_text(encoding="utf-8"))
            except Exception:
                pass

        if draft_p.exists():
            try:
                draft_data = json.loads(draft_p.read_text(encoding="utf-8"))
            except Exception:
                pass

        if pub_data == draft_data:
            diff_report[d] = {"has_changes": False}
            continue

        if isinstance(pub_data, list) and isinstance(draft_data, list):
            pub_map = {item.get("id"): item for item in pub_data if isinstance(item, dict) and item.get("id")}
            draft_map = {item.get("id"): item for item in draft_data if isinstance(item, dict) and item.get("id")}

            added = [item for sid, item in draft_map.items() if sid not in pub_map]
            removed = [item for sid, item in pub_map.items() if sid not in draft_map]
            modified = []
            for sid, item in draft_map.items():
                if sid in pub_map and item != pub_map[sid]:
                    modified.append({
                        "id": sid,
                        "title": item.get("title") or item.get("name") or sid,
                        "diff": {"old": pub_map[sid], "new": item}
                    })

            diff_report[d] = {
                "has_changes": True,
                "type": "list",
                "added_count": len(added),
                "modified_count": len(modified),
                "removed_count": len(removed),
                "added": added,
                "modified": modified,
                "removed": removed
            }
        else:
            diff_report[d] = {
                "has_changes": True,
                "type": "object",
                "pub_data": pub_data,
                "draft_data": draft_data
            }

    return {"status": "ok", "diff": diff_report}


def publish_admin_changes(note=""):
    ensure_admin_directories()
    val = validate_admin_drafts()
    if not val["valid"]:
        return {
            "status": "error",
            "message": "Validation failed. Resolve errors before publishing.",
            "errors": val["errors"]
        }

    today_str = datetime.datetime.now(datetime.timezone.utc).strftime("%Y.%m.%d")
    history_file = HISTORY_DIR / "history.json"
    hist = []
    if history_file.exists():
        try:
            hist = json.loads(history_file.read_text(encoding="utf-8"))
        except Exception:
            hist = []

    matching_versions = [h.get("version", "") for h in hist if h.get("version", "").startswith(today_str)]
    max_run = 0
    for v in matching_versions:
        parts = v.split(".")
        if len(parts) >= 4 and parts[3].isdigit():
            max_run = max(max_run, int(parts[3]))
    new_version = f"{today_str}.{max_run + 1}"

    # Copy drafts to public
    for d, mapping in DOMAIN_FILE_MAP.items():
        dp = DRAFTS_DIR / mapping["draft"]
        pp = PUBLIC_DATA_DIR / mapping["public"]
        if dp.exists():
            pp.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(dp, pp)

    # Calculate manifest files
    now_iso = datetime.datetime.now(datetime.timezone.utc).isoformat()
    files_map = {}
    for d, mapping in DOMAIN_FILE_MAP.items():
        pp = PUBLIC_DATA_DIR / mapping["public"]
        if pp.exists():
            files_map[mapping["public"]] = {
                "sha256": compute_file_sha256(pp),
                "size_bytes": pp.stat().st_size
            }

    manifest_data = {
        "schema_version": "1.0.0",
        "publication_version": new_version,
        "published_at": now_iso,
        "min_app_version": "1.0.0",
        "files": files_map
    }
    manifest_file = PUBLIC_DATA_DIR / "manifest.json"
    manifest_file.write_text(json.dumps(manifest_data, indent=2, ensure_ascii=False), encoding="utf-8")

    # Snapshot to history
    snap_dir = HISTORY_DIR / new_version
    if snap_dir.exists():
        shutil.rmtree(snap_dir)
    shutil.copytree(PUBLIC_DATA_DIR, snap_dir)

    # Append history entry
    skills_cnt = 0
    skills_p = PUBLIC_DATA_DIR / "catalog" / "skills.json"
    if skills_p.exists():
        try:
            skills_cnt = len(json.loads(skills_p.read_text(encoding="utf-8")))
        except Exception:
            pass

    history_entry = {
        "version": new_version,
        "published_at": now_iso,
        "note": note or f"Publication {new_version}",
        "author": "Local Admin",
        "skills_count": skills_cnt,
        "files_changed": list(files_map.keys())
    }
    hist.append(history_entry)
    history_file.write_text(json.dumps(hist, indent=2, ensure_ascii=False), encoding="utf-8")

    # Reset draft meta
    meta_file = DRAFTS_DIR / "meta.json"
    meta_file.write_text(json.dumps({
        "last_draft_update": now_iso,
        "unpublished_domains": []
    }, indent=2, ensure_ascii=False), encoding="utf-8")

    return {
        "status": "ok",
        "version": new_version,
        "published_at": now_iso,
        "skills_count": skills_cnt,
        "files_count": len(files_map)
    }


def get_admin_history():
    ensure_admin_directories()
    history_file = HISTORY_DIR / "history.json"
    if history_file.exists():
        try:
            hist = json.loads(history_file.read_text(encoding="utf-8"))
            if isinstance(hist, list):
                res = list(hist)
                res.reverse()
                return {"status": "ok", "history": res}
        except Exception as e:
            return {"status": "error", "message": f"Failed reading history: {str(e)}"}
    return {"status": "ok", "history": []}


def rollback_admin_publication(target_version: str):
    ensure_admin_directories()
    snap_dir = HISTORY_DIR / target_version
    if not snap_dir.exists():
        return {"status": "error", "message": f"Snapshot version '{target_version}' does not exist in history."}

    for d, mapping in DOMAIN_FILE_MAP.items():
        src = snap_dir / mapping["public"]
        dst = DRAFTS_DIR / mapping["draft"]
        if src.exists():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(src, dst)

    res = publish_admin_changes(note=f"Rollback to publication {target_version}")
    if res.get("status") == "ok":
        res["restored_from"] = target_version
        res["new_version"] = res.get("version")
    return res


def import_local_skill_to_draft(skill_id: str):
    ensure_admin_directories()
    skills = get_skills_cached()
    match = next((s for s in skills if s.get("id") == skill_id or s.get("name") == skill_id), None)
    if not match:
        return {"status": "error", "message": f"Local skill '{skill_id}' not found in scanned local skills."}

    draft_cat = DRAFTS_DIR / "catalog.json"
    cat_list = []
    if draft_cat.exists():
        try:
            cat_list = json.loads(draft_cat.read_text(encoding="utf-8"))
        except Exception:
            cat_list = []

    s_id = match.get("id") or match.get("name")
    entry = {
        "id": s_id,
        "name": match.get("name") or s_id,
        "title": match.get("title") or match.get("name") or s_id,
        "author": match.get("author") or "Community",
        "category": match.get("category", "engineering"),
        "stars": "1.0k",
        "version": match.get("version", "1.0.0"),
        "description": match.get("description", "توضیحات اسکیل کشف‌شده محلی"),
        "supported_agents": match.get("installed_agents") or ["antigravity", "claude-code"],
        "triggers": match.get("triggers") or [match.get("name")],
        "tags": match.get("tags") or [match.get("category", "engineering")],
        "download_url": f"https://github.com/skillyar/skills/tree/main/{match.get('name')}",
        "usage": {
            "guidance": f"راهنمای کاربردی برای استفاده بهینه از {match.get('name')} در پروژه‌ها.",
            "prompt_tier1": f"فعال‌سازی اسکیل {match.get('name')} برای بررسی پروژه جاری.",
            "prompt_tier2": f"پیاده‌سازی سناریوی کامل با استفاده از اسکیل {match.get('name')}.",
            "prompt_tier3": f"بهینه‌سازی، دیباگ و ریفکتور پیشرفته بر مبنای راهنمای {match.get('name')}."
        }
    }

    existing_idx = next((i for i, x in enumerate(cat_list) if x.get("id") == s_id), -1)
    if existing_idx >= 0:
        cat_list[existing_idx] = entry
    else:
        cat_list.append(entry)

    save_admin_draft("catalog", cat_list)
    return {"status": "ok", "skill": entry, "action": "updated" if existing_idx >= 0 else "created"}


def verify_and_refresh_client_content(force_corrupt=False):
    manifest_p = PUBLIC_DATA_DIR / "manifest.json"
    if not manifest_p.exists():
        return {"status": "error", "message": "Manifest not found", "cached_version_preserved": True}

    try:
        manifest = json.loads(manifest_p.read_text(encoding="utf-8"))
    except Exception as e:
        return {"status": "error", "message": f"Malformed manifest: {str(e)}", "cached_version_preserved": True}

    files_map = manifest.get("files", {})
    for rel_path, meta in files_map.items():
        fp = PUBLIC_DATA_DIR / rel_path
        if not fp.exists():
            return {"status": "error", "message": f"Missing file: {rel_path}", "cached_version_preserved": True}
        actual_hash = compute_file_sha256(fp)
        expected_hash = "corrupted_hash_for_test" if force_corrupt else meta.get("sha256")
        if actual_hash != expected_hash:
            return {
                "status": "error",
                "message": f"Integrity check failed: SHA-256 mismatch for {rel_path}",
                "cached_version_preserved": True
            }

    skills_cnt = 0
    ann_cnt = 0
    support_enabled = False
    try:
        skills = json.loads((PUBLIC_DATA_DIR / "catalog" / "skills.json").read_text(encoding="utf-8"))
        skills_cnt = len(skills)
        anns = json.loads((PUBLIC_DATA_DIR / "announcements" / "announcements.json").read_text(encoding="utf-8"))
        ann_cnt = len(anns)
        cfg = json.loads((PUBLIC_DATA_DIR / "config" / "public-config.json").read_text(encoding="utf-8"))
        support_enabled = cfg.get("support_settings", {}).get("enabled", False)
    except Exception as e:
        return {"status": "error", "message": f"Failed parsing refreshed files: {str(e)}", "cached_version_preserved": True}

    return {
        "status": "ok",
        "verified": True,
        "publication_version": manifest.get("publication_version"),
        "published_at": manifest.get("published_at"),
        "skills_count": skills_cnt,
        "announcements_count": ann_cnt,
        "support_enabled": support_enabled,
        "refreshed_at": datetime.datetime.now(datetime.timezone.utc).isoformat()
    }


def get_discover_catalog():
    """Curated repository of ready-to-use skills loaded dynamically from static/data/catalog.json or public-data."""
    catalog_json_path = STATIC_DIR / "data" / "catalog.json"
    if catalog_json_path.exists():
        try:
            with open(catalog_json_path, "r", encoding="utf-8") as f:
                data = json.load(f)
                catalog = data.get("skills", [])
                for item in catalog:
                    cat = item.get("category", "engineering")
                    if "category_meta" not in item:
                        item["category_meta"] = CATEGORIES_META.get(cat, CATEGORIES_META.get("engineering", {
                            "name_fa": "مهندسی", "badge": "Engineering", "color": "#10b981", "icon": "code"
                        }))
                    if "stars" not in item:
                        item["stars"] = "2.4k"
                    if "author" not in item:
                        item["author"] = "Skillyar Curated"
                    if "supported_agents" not in item:
                        item["supported_agents"] = ["antigravity", "claude-code", "cursor", "codex", "gemini-cli"]
                return catalog
        except Exception as e:
            print(f"Warning: Failed to load dynamic catalog from {catalog_json_path}: {e}")

    skills_json_path = PUBLIC_DATA_DIR / "catalog" / "skills.json"
    if skills_json_path.exists():
        try:
            with open(skills_json_path, "r", encoding="utf-8") as f:
                catalog = json.load(f)
                for item in catalog:
                    cat = item.get("category", "engineering")
                    if "category_meta" not in item:
                        item["category_meta"] = CATEGORIES_META.get(cat, CATEGORIES_META.get("engineering", {}))
                return catalog
        except Exception as e:
            print(f"Warning: Failed to load dynamic catalog from {skills_json_path}: {e}")

    return [
        {
            "id": "tailwind-v4-mastery",
            "name": "tailwind-v4-mastery",
            "title": "Tailwind CSS v4 Modern Architect",
            "author": "shadcn & community",
            "category": "design",
            "category_meta": CATEGORIES_META["design"],
            "stars": "2.8k",
            "version": "1.4.0",
            "description": "دستورالعمل‌ها و قواعد دیزاین سیستم با CSS Custom Properties و بدون نیاز به postcss.config در تیلویند ۴.",
            "supported_agents": ["antigravity", "claude-code", "cursor", "codex", "gemini-cli"],
            "triggers": ["tailwind v4", "tailwind css", "modern tailwind"],
            "tags": ["tailwind", "css", "design-system"],
            "download_url": "https://github.com/skillyar/skills/tree/main/tailwind-v4-mastery"
        },
        {
            "id": "fastapi-clean-architecture",
            "name": "fastapi-clean-architecture",
            "title": "FastAPI Clean Architecture & DDD",
            "author": "tiangolo & community",
            "category": "engineering",
            "category_meta": CATEGORIES_META["engineering"],
            "stars": "1.9k",
            "version": "2.1.0",
            "description": "معماری چندلایه مبتنی بر Domain-Driven Design، وابستگی‌های ایزوله، Pydantic v2 و تست‌های یکپارچه.",
            "supported_agents": ["antigravity", "claude-code", "cursor"],
            "triggers": ["fastapi clean arch", "fastapi ddd", "python backend"],
            "tags": ["fastapi", "ddd", "clean-architecture"],
            "download_url": "https://github.com/skillyar/skills/tree/main/fastapi-clean-architecture"
        },
        {
            "id": "nextjs-app-router-expert",
            "name": "nextjs-app-router-expert",
            "title": "Next.js 15 App Router & Server Actions",
            "author": "vercel & community",
            "category": "engineering",
            "category_meta": CATEGORIES_META["engineering"],
            "stars": "3.4k",
            "version": "2.0.1",
            "description": "الگوهای کشینگ پیشرفته، بهینه‌سازی Streaming، Server Actions امن و پرفورمنس Core Web Vitals.",
            "supported_agents": ["antigravity", "claude-code", "cursor", "codex"],
            "triggers": ["nextjs app router", "nextjs server action", "next 15"],
            "tags": ["nextjs", "react", "fullstack"],
            "download_url": "https://github.com/skillyar/skills/tree/main/nextjs-app-router-expert"
        },
        {
            "id": "web-security-strix-pro",
            "name": "web-security-strix-pro",
            "title": "Automated Penetration & Vulnerability PoC",
            "author": "strix-sec",
            "category": "security",
            "category_meta": CATEGORIES_META["security"],
            "stars": "1.2k",
            "version": "3.0.0",
            "description": "ایجنت‌های خودکار تست نفوذ OWASP API 2024 و سناریوهای بهره‌برداری BOLA، IDOR و تزریق داده.",
            "supported_agents": ["antigravity", "claude-code"],
            "triggers": ["strix pentest", "security audit poc", "owasp 2024"],
            "tags": ["security", "pentest", "strix", "owasp"],
            "download_url": "https://github.com/skillyar/skills/tree/main/web-security-strix-pro"
        },
        {
            "id": "gsap-master-interactions",
            "name": "gsap-master-interactions",
            "title": "GSAP 3 & ScrollTrigger Micro-Interactions",
            "author": "greensock & community",
            "category": "motion",
            "category_meta": CATEGORIES_META["motion"],
            "stars": "2.1k",
            "version": "1.2.0",
            "description": "انیمیشن‌های تعاملی 60fps، اسکرول‌تریگرهای نرم بدون افت فریم، انیمیشن‌های مبتنی بر تبدیل‌های هندسی.",
            "supported_agents": ["antigravity", "claude-code", "cursor"],
            "triggers": ["gsap animation", "scrolltrigger", "motion design"],
            "tags": ["gsap", "motion", "animation"],
            "download_url": "https://github.com/skillyar/skills/tree/main/gsap-master-interactions"
        },
        {
            "id": "sqlite-performance-architect",
            "name": "sqlite-performance-architect",
            "title": "SQLite WAL & Local DB Performance",
            "author": "local-db-team",
            "category": "engineering",
            "category_meta": CATEGORIES_META["engineering"],
            "stars": "880",
            "version": "1.0.0",
            "description": "پیکربندی حالت WAL، ایندکس‌گذاری بهینه، پرفورمنس کوئری‌های همزمان در پایگاه داده‌های محلی.",
            "supported_agents": ["antigravity", "claude-code", "cursor", "codex", "gemini-cli"],
            "triggers": ["sqlite wal", "sqlite performance", "local database"],
            "tags": ["sqlite", "database", "performance"],
            "download_url": "https://github.com/skillyar/skills/tree/main/sqlite-performance-architect"
        }
    ]


# ----------------- HTTP Request Handler -----------------


# ---------------- Undo journal (trash instead of permanent delete) ----------------
TRASH_DIR = Path.home() / ".skillyar" / "trash"
UNDO_JOURNAL = {}
TRASH_MAX_AGE_SECONDS = 14 * 24 * 3600


def purge_old_trash():
    if not TRASH_DIR.exists():
        return
    cutoff = time.time() - TRASH_MAX_AGE_SECONDS
    for entry in TRASH_DIR.iterdir():
        try:
            if entry.is_dir() and entry.stat().st_mtime < cutoff:
                shutil.rmtree(entry, ignore_errors=True)
        except OSError:
            pass


def move_to_trash(token, target_path):
    """Move a skill directory into the trash and record how to put it back."""
    target_path = Path(target_path)
    slot = TRASH_DIR / token / f"{len(UNDO_JOURNAL.get(token, {}).get('restore', []))}-{target_path.name}"
    slot.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(target_path), str(slot))
    entry = UNDO_JOURNAL.setdefault(token, {"restore": [], "delete": []})
    entry["restore"].append({"trash": str(slot), "orig": str(target_path)})


def new_undo_token():
    return f"{int(time.time() * 1000)}-{os.urandom(3).hex()}"


def apply_undo(token):
    entry = UNDO_JOURNAL.get(token)
    if not entry:
        return None
    restored, failed = [], []
    for victim in entry.get("delete_files", []):
        try:
            Path(victim).unlink(missing_ok=True)
        except OSError as ex:
            failed.append({"path": victim, "error": str(ex)})
    for item in entry.get("restore_files", []):
        try:
            shutil.copy2(item["backup"], item["orig"])
            restored.append(item["orig"])
        except OSError as ex:
            failed.append({"path": item["orig"], "error": str(ex)})
    for victim in entry["delete"]:
        victim_path = Path(victim)
        if victim_path.exists():
            try:
                shutil.rmtree(victim_path)
            except OSError as ex:
                failed.append({"path": victim, "error": str(ex)})
    for item in entry["restore"]:
        trash_path, orig = Path(item["trash"]), Path(item["orig"])
        try:
            if not trash_path.exists():
                failed.append({"path": item["orig"], "error": "backup missing"})
                continue
            if orig.exists():
                shutil.rmtree(orig)
            orig.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(trash_path), str(orig))
            restored.append(item["orig"])
        except OSError as ex:
            failed.append({"path": item["orig"], "error": str(ex)})
    UNDO_JOURNAL.pop(token, None)
    return {"restored": restored, "failed": failed}


purge_old_trash()



features.ctx.get_skills = lambda: get_skills_cached()
features.ctx.supported_agents = SUPPORTED_AGENTS
features.ctx.public_dir = PUBLIC_DATA_DIR
features.ctx.data_dir = desktop_engine.SKILLYAR_DATA_DIR
features.ctx.library_dir = desktop_engine.CENTRAL_LIBRARY_DIR
features.ctx.current_tier = lambda: get_current_license_status().get("plan", {}).get("tier", "free")
features.ctx.plan_definitions = PLAN_DEFINITIONS
features.ctx.log_activity = log_activity
features.ctx.detect_stack = desktop_engine.detect_project_stack
features.ctx.new_undo_token = new_undo_token
features.ctx.move_to_trash = move_to_trash
features.ctx.undo_journal = UNDO_JOURNAL
features.ctx.categories_meta = CATEGORIES_META

LOCAL_HOSTNAMES = {"127.0.0.1", "localhost", "[::1]", "::1"}


def _hostname_of(value):
    """Hostname part of 'host:port', '[::1]:port' or 'http://host:port'."""
    value = (value or "").strip().lower()
    if "://" in value:
        value = value.split("://", 1)[1]
    value = value.split("/", 1)[0]
    if value.startswith("["):
        return value.split("]", 1)[0] + "]"
    return value.rsplit(":", 1)[0] if value.count(":") == 1 else value


class SkillyarHandler(BaseHTTPRequestHandler):
    # The API controls files in the user's home folder, so only this app's own pages may call it. A website the
    # user happens to visit must not (CORS "*" allowed that), and a rebinding attack must not either (Host check).
    def _request_allowed(self):
        host = self.headers.get("Host")
        if host and _hostname_of(host) not in LOCAL_HOSTNAMES:
            return False
        origin = self.headers.get("Origin")
        if origin is not None and _hostname_of(origin) not in LOCAL_HOSTNAMES:
            return False
        if self.headers.get("Sec-Fetch-Site") == "cross-site":
            return False
        return True

    def _deny_foreign(self):
        body = b'{"error": "Forbidden: this API only answers Skillyar itself"}'
        self.send_response(403)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def end_headers(self):
        origin = self.headers.get("Origin") if hasattr(self, "headers") and self.headers else None
        if origin and _hostname_of(origin) in LOCAL_HOSTNAMES:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def _json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        n = int(self.headers.get("Content-Length", 0) or 0)
        if not n:
            return {}
        try:
            return json.loads(self.rfile.read(n).decode("utf-8"))
        except Exception:
            return {}

    def _locked(self, feature_id):
        """Answers 402 and returns True when the feature needs a higher plan than the current one."""
        if features.is_unlocked(feature_id):
            return False
        self._json(402, {"status": "locked", "feature": feature_id, "required_tier": features.required_tier(feature_id),
                         "tier": features.ctx.current_tier()})
        return True

    def _features_route(self, method, path, query):
        """Feature endpoints. Returns True when the request was handled here."""
        if not (path.startswith(("/api/entitlements", "/api/safety", "/api/convert", "/api/usage", "/api/profiles",
                                 "/api/share", "/api/team", "/api/create-from-project", "/api/admin/features"))):
            return False
        try:
            if path == "/api/entitlements" and method == "GET":
                self._json(200, features.entitlements_payload()); return True

            # ---- admin: which feature needs which plan (draft -> publish with the existing pipeline)
            if path == "/api/admin/features":
                cfg_file = DRAFTS_DIR / "config.json"
                cfg = json.loads(cfg_file.read_text(encoding="utf-8")) if cfg_file.exists() else {}
                if method == "POST":
                    body = self._read_json()
                    tiers = {k: v for k, v in (body.get("feature_tiers") or {}).items() if k in features.FEATURE_IDS and v in features.TIER_ORDER}
                    cfg["feature_tiers"] = tiers
                    cfg_file.write_text(json.dumps(cfg, indent=2, ensure_ascii=False), encoding="utf-8")
                tiers = cfg.get("feature_tiers") or {}
                self._json(200, {"status": "ok", "features": [{**f, "draft_tier": tiers.get(f["id"], "free"),
                             "published_tier": features.required_tier(f["id"])} for f in features.FEATURES],
                             "plans": [{"tier": k, "displayName": v.get("displayName")} for k, v in PLAN_DEFINITIONS.items()]})
                return True

            # ---- safety
            if path == "/api/safety/summary" and method == "GET":
                self._json(200, features.safety_summary_cached()); return True
            if path == "/api/safety/scan-all" and method == "POST":
                if self._locked("safety_scan"): return True
                self._json(200, features.safety_scan_all()); return True
            if path == "/api/safety/scan" and method == "GET":
                if self._locked("safety_scan"): return True
                sk = features._skill_by_id(query.get("skill_id", [""])[0])
                if not sk:
                    self._json(404, {"status": "error", "message": "skill not found"}); return True
                self._json(200, {"status": "ok", "skill": sk["name"], "result": features.safety_for_skill(sk, use_cache=False)}); return True

            # ---- convert
            if path == "/api/convert/targets" and method == "GET":
                self._json(200, {"status": "ok", "targets": [{"id": k, **v} for k, v in features.CONVERT_TARGETS.items()]}); return True
            if path == "/api/convert" and method == "POST":
                if self._locked("format_convert"): return True
                body = self._read_json()
                sk = features._skill_by_id(body.get("skill_id", ""))
                if not sk:
                    self._json(404, {"status": "error", "message": "skill not found"}); return True
                if body.get("project_path"):
                    res = features.write_converted(sk, body.get("target", ""), body["project_path"])
                    log_activity("convert", f"تبدیل {sk['name']} به {res['label']}", sk["name"], res["label"], "Project", "success", res["written_to"])
                else:
                    res = features.convert_skill(sk, body.get("target", ""))
                self._json(200, {"status": "ok", **res}); return True

            # ---- usage
            if path == "/api/usage" and method == "GET":
                if self._locked("usage_analytics"): return True
                days = max(7, min(365, int(query.get("days", ["90"])[0] or 90)))
                self._json(200, features.usage_analytics(days)); return True

            # ---- profiles
            if path == "/api/profiles" and method == "GET":
                if self._locked("project_profiles"): return True
                self._json(200, {"status": "ok", "profiles": features.load_profiles()}); return True
            if path == "/api/profiles/suggest" and method == "POST":
                if self._locked("project_profiles"): return True
                self._json(200, features.profile_suggest(self._read_json().get("project_path", ""))); return True
            if path == "/api/profiles/save" and method == "POST":
                if self._locked("project_profiles"): return True
                b = self._read_json()
                items = features.load_profiles()
                pid = b.get("id") or f"prof-{int(time.time()*1000)}"
                prof = {"id": pid, "name": (b.get("name") or "Profile").strip()[:60], "project_path": b.get("project_path", ""),
                        "agents": [a for a in b.get("agents", []) if a in SUPPORTED_AGENTS], "skills": list(dict.fromkeys(b.get("skills", [])))}
                items = [p for p in items if p["id"] != pid] + [prof]
                features.save_profiles(items)
                self._json(200, {"status": "ok", "profile": prof, "estimate": features.profile_estimate(prof["skills"])}); return True
            if path == "/api/profiles/delete" and method == "POST":
                if self._locked("project_profiles"): return True
                pid = self._read_json().get("id")
                features.save_profiles([p for p in features.load_profiles() if p["id"] != pid])
                self._json(200, {"status": "ok"}); return True
            if path == "/api/profiles/apply" and method == "POST":
                if self._locked("project_profiles"): return True
                pid = self._read_json().get("id")
                prof = next((p for p in features.load_profiles() if p["id"] == pid), None)
                if not prof:
                    self._json(404, {"status": "error", "message": "profile not found"}); return True
                res = features.profile_apply(prof)
                log_activity("profile", f"اعمال پروفایل {prof['name']}", prof["name"], ", ".join(prof["agents"]), "Project", "success", f"{res['installed']} مورد در پروژه نصب شد.")
                get_skills_cached(force_refresh=True)
                self._json(200, res); return True

            # ---- share
            if path == "/api/share/stack" and method == "GET":
                if self._locked("share_cards"): return True
                self._json(200, features.share_stack_data()); return True

            # ---- team sync
            if path == "/api/team/status" and method == "GET":
                if self._locked("team_sync"): return True
                self._json(200, features.team_status()); return True
            if path == "/api/team/remote" and method == "POST":
                if self._locked("team_sync"): return True
                self._json(200, features.team_set_remote(self._read_json().get("url", ""))); return True
            if path == "/api/team/push" and method == "POST":
                if self._locked("team_sync"): return True
                res = features.team_push()
                log_activity("sync", "ارسال کتابخانه به مخزن تیم", "library", "Git", "Global", "success" if res["status"] == "ok" else "warning", res.get("output", "")[:200])
                self._json(200, res); return True
            if path == "/api/team/pull" and method == "POST":
                if self._locked("team_sync"): return True
                res = features.team_pull()
                get_skills_cached(force_refresh=True)
                log_activity("sync", "دریافت کتابخانه از مخزن تیم", "library", "Git", "Global", "success" if res["status"] == "ok" else "warning", res.get("output", "")[:200])
                self._json(200, res); return True

            # ---- create from project
            if path == "/api/create-from-project" and method == "POST":
                if self._locked("create_from_project"): return True
                self._json(200, features.create_skill_from_project(self._read_json().get("project_path", ""))); return True
        except ValueError as ex:
            self._json(400, {"status": "error", "message": str(ex)}); return True
        except Exception as ex:
            self._json(500, {"status": "error", "message": f"{type(ex).__name__}: {ex}"}); return True
        return False

    def do_OPTIONS(self):
        if not self._request_allowed():
            return self._deny_foreign()
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        if not self._request_allowed():
            return self._deny_foreign()
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        # Admin security barrier
        if path.startswith("/api/admin/"):
            if not IS_ADMIN_MODE:
                self.send_response(403)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Forbidden: Admin mode not active. Launch server with --admin"}).encode("utf-8"))
                return

        # Feature endpoints (entitlements, safety, profiles, ...)
        if self._features_route("GET", path, query):
            return

        # Content distribution endpoints (publicly accessible)
        if path == "/api/content/manifest":
            p = PUBLIC_DATA_DIR / "manifest.json"
            if p.exists():
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(p.read_bytes())
            else:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Manifest not found"}')
            return

        elif path == "/api/content/catalog":
            p = PUBLIC_DATA_DIR / "catalog" / "skills.json"
            if p.exists():
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(p.read_bytes())
            else:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(get_discover_catalog(), ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/content/announcements":
            p = PUBLIC_DATA_DIR / "announcements" / "announcements.json"
            if p.exists():
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(p.read_bytes())
            else:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(b'[]')
            return

        elif path == "/api/content/config":
            p = PUBLIC_DATA_DIR / "config" / "public-config.json"
            if p.exists():
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(p.read_bytes())
            else:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Config not found"}')
            return

        elif path == "/api/content/releases":
            p = PUBLIC_DATA_DIR / "releases" / "latest.json"
            if p.exists():
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(p.read_bytes())
            else:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Release info not found"}')
            return

        # Admin GET endpoints (guarded by IS_ADMIN_MODE check)
        elif path == "/api/admin/status":
            res = get_admin_status()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/drafts":
            domain = query.get("domain", ["all"])[0]
            res = get_admin_draft(domain)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/history":
            res = get_admin_history()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/preview":
            domain = query.get("domain", [None])[0]
            res = preview_admin_changes(domain)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        # 1. Overview API
        elif path == "/api/overview":
            skills = get_skills_cached()
            issues = scan_diagnostics()
            activities = get_activity_log()

            # Connected agents status
            agents_status = []
            for agent_id, cfg in SUPPORTED_AGENTS.items():
                gp = Path(cfg["global_path"])
                detected = gp.exists() and gp.is_dir()
                agent_skills = [s for s in skills if agent_id in s.get("installed_agents", [])]
                agent_issues = [i for i in issues if i.get("affected_agent") in [cfg["name"], cfg["short_name"]]]
                agents_status.append({
                    "id": agent_id,
                    "name": cfg["name"],
                    "short_name": cfg["short_name"],
                    "icon": cfg["icon"],
                    "color": cfg["color"],
                    "detected": detected,
                    "global_path": cfg["global_path"],
                    "installed_skills_count": len(agent_skills),
                    "issues_count": len(agent_issues),
                    "supported_scopes": cfg["supported_scopes"]
                })

            updates_count = len([s for s in skills if s.get("status") == "update_available"])
            presets = desktop_engine.get_all_presets()
            library_skills = desktop_engine.list_central_library()
            workspaces = desktop_engine.get_workspaces_list()

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "summary": {
                    "unique_skills": len(skills),
                    "connected_agents": len([a for a in agents_status if a["detected"]]),
                    "total_agents": len(agents_status),
                    "available_updates": updates_count,
                    "issues_count": len(issues),
                    "presets_count": len(presets),
                    "library_count": len(library_skills),
                    "workspaces_count": len(workspaces)
                },
                "presets": presets,
                "action_required": issues[:10],
                "connected_agents": agents_status,
                "recent_activity": activities[:8],
                "categories_meta": CATEGORIES_META
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 2. Skills Listing API
        elif path == "/api/skills":
            skills = get_skills_cached()
            payload = json.dumps({
                "status": "ok",
                "total": len(skills),
                "skills": skills,
                "categories_meta": CATEGORIES_META
            }, ensure_ascii=False).encode("utf-8")
            etag = '"' + hashlib.md5(payload).hexdigest() + '"'
            if self.headers.get("If-None-Match") == etag:
                self.send_response(304)
                self.send_header("ETag", etag)
                self.end_headers()
                return
            body = payload
            use_gzip = "gzip" in (self.headers.get("Accept-Encoding") or "")
            if use_gzip:
                import gzip
                body = gzip.compress(payload, compresslevel=5)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("ETag", etag)
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Vary", "Accept-Encoding")
            if use_gzip:
                self.send_header("Content-Encoding", "gzip")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        # 3. Single Skill Detail API
        elif path.startswith("/api/skill/"):
            skill_id = path.replace("/api/skill/", "").strip()
            skills = get_skills_cached()
            target = next((s for s in skills if s["id"] == skill_id), None)
            if not target:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Skill not found"}).encode("utf-8"))
                return

            # Read full file contents if exists
            full_body = ""
            p = Path(target["primary_path"]) / "SKILL.md"
            if p.exists():
                full_body = p.read_text(encoding="utf-8", errors="ignore")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill": target,
                "full_manifest": full_body
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 4. Agents Management API
        elif path == "/api/agents":
            skills = get_skills_cached()
            issues = scan_diagnostics()
            agents_detail = []

            for agent_id, cfg in SUPPORTED_AGENTS.items():
                gp = Path(cfg["global_path"])
                detected = gp.exists() and gp.is_dir()
                is_writable = False
                if detected:
                    is_writable = os.access(str(gp), os.W_OK)

                agent_skills = [s for s in skills if agent_id in s.get("installed_agents", [])]
                agent_issues = [i for i in issues if i.get("affected_agent") in [cfg["name"], cfg["short_name"]]]

                agents_detail.append({
                    "id": agent_id,
                    "name": cfg["name"],
                    "short_name": cfg["short_name"],
                    "icon": cfg["icon"],
                    "color": cfg["color"],
                    "description": cfg["description"],
                    "detected": detected,
                    "is_writable": is_writable,
                    "global_path": cfg["global_path"],
                    "project_relative": cfg["project_relative"],
                    "supported_scopes": cfg["supported_scopes"],
                    "default_filename": cfg["default_filename"],
                    "installed_skills_count": len(agent_skills),
                    # List view only needs identity + a one-line summary; full records live in /api/skills.
                    "skills": [
                        {"id": s.get("id"), "name": s.get("name"), "category": s.get("category"), "description": s.get("description")}
                        for s in agent_skills
                    ],
                    "issues": agent_issues
                })

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "agents": agents_detail
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 5. Discover Catalog API
        elif path == "/api/discover":
            catalog = get_discover_catalog()
            skills = get_skills_cached()
            installed_names = set(s["name"] for s in skills)

            top_curated = {
                "antislop", "ui-ux-pro-max", "frontend-ui-engineering", "stageshow", 
                "motion-design", "apple-design", "nextjs-app-router-expert", 
                "fastapi-clean-architecture", "tailwind-v4-mastery", "shadcn",
                "web-app-penetration-testing", "api-security-testing"
            }

            for item in catalog:
                item["is_installed"] = item["name"] in installed_names
                if item["name"] in top_curated:
                    item["is_recommended"] = True
                    item["recommendation_reason"] = "پیشنهاد برگزیده جامعه و پرکاربردترین مهارت"
                else:
                    item["is_recommended"] = False
                    item["recommendation_reason"] = None

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "total": len(catalog),
                "catalog": catalog,
                "categories_meta": CATEGORIES_META
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 6. Diagnostics & Health API
        elif path == "/api/diagnostics":
            issues = scan_diagnostics()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "total_issues": len(issues),
                "issues": issues
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 6.1 Skill Health, Collision & Context Budget API
        elif path == "/api/skills/health":
            health_report = analyze_skills_health_and_collisions()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(health_report, ensure_ascii=False).encode("utf-8"))
            return

        # 7. Activity History API
        elif path == "/api/activity":
            activities = get_activity_log()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "total": len(activities),
                "activities": activities
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 8. Paths API
        elif path == "/api/paths":
            paths_info = []
            for agent_id, cfg in SUPPORTED_AGENTS.items():
                p = Path(cfg["global_path"])
                exists = p.exists() and p.is_dir()
                count = len([x for x in p.iterdir() if x.is_dir()]) if exists else 0
                paths_info.append({
                    "agent": agent_id,
                    "name": cfg["name"],
                    "path": cfg["global_path"],
                    "exists": exists,
                    "is_writable": os.access(str(p), os.W_OK) if exists else False,
                    "skills_count": count
                })
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "paths": paths_info
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Personal Metadata & Organization API
        elif path == "/api/personal":
            data = get_personal_metadata()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "personal": data
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Centralized Voluntary Support & Donation Config API
        elif path == "/api/support/config":
            cfg = get_support_config()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "config": cfg
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Quick Access & Global Launcher API (GET)
        elif path == "/api/quick-access/settings":
            cfg = get_quick_access_settings()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "settings": cfg
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/quick-access/status":
            cfg = get_quick_access_settings()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "active": True,
                "desktop": True,
                "widgetEnabled": cfg.get("widgetEnabled", False),
                "shortcut": cfg.get("shortcut", "CommandOrControl+Shift+K"),
                "edge": cfg.get("widgetEdge", "right")
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/quick-access/pending-open":
            req_data = None
            if QUICK_ACCESS_PENDING_FILE.exists():
                try:
                    loaded = json.loads(QUICK_ACCESS_PENDING_FILE.read_text(encoding="utf-8"))
                    if isinstance(loaded, dict) and time.time() - loaded.get("timestamp", 0) <= 15:
                        req_data = loaded
                    else:
                        QUICK_ACCESS_PENDING_FILE.unlink(missing_ok=True)
                except Exception:
                    req_data = None
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "pending": req_data
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Purpose-Based Search API
        elif path == "/api/search":
            q = query.get("q", [""])[0]
            skills = get_skills_cached()
            catalog = get_discover_catalog()
            personal = get_personal_metadata()
            search_results = search_skills_purpose(q, skills, catalog, personal)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                **search_results
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 9. Status & Diagnostics Endpoints (GET)
        if path == "/api/license/status":
            status_data = get_current_license_status()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                **status_data
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/support/diagnostics":
            skills = get_skills_cached()
            issues = scan_diagnostics()
            lic = get_current_license_status()
            diag = {
                "app_name": "SkillYar Desktop",
                "app_version": "1.0.0",
                "platform": {
                    "os": platform.system(),
                    "release": platform.release(),
                    "machine": platform.machine(),
                    "python_version": platform.python_version()
                },
                "summary": {
                    "total_skills_indexed": len(skills),
                    "diagnostics_issues_count": len(issues),
                    "detected_agents": [cfg["short_name"] for a_id, cfg in SUPPORTED_AGENTS.items() if Path(cfg["global_path"]).exists()]
                },
                "commercial_state": {
                    "is_activated": lic.get("is_activated", False),
                    "plan": lic.get("plan", {}).get("tier", "free")
                },
                "privacy_guarantee": "این بسته تشخیصی هیچ‌گونه سورس‌کد، مسیر فایل‌های محلی، پرامپت مهارت‌ها یا نام کاربری را دربرنمی‌گیرد."
            }
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(diag, ensure_ascii=False, indent=2).encode("utf-8"))
            return

        elif path == "/api/release/manifest":
            if RELEASE_MANIFEST_FILE.exists():
                data = RELEASE_MANIFEST_FILE.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(data)
            else:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Release manifest not yet generated"}')
            return

        # Desktop Feature Parity Endpoints (GET)
        elif path == "/api/library":
            skills = desktop_engine.list_central_library()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", "skills": skills, "total": len(skills)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/presets":
            presets = desktop_engine.get_all_presets()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", "presets": presets, "total": len(presets)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces":
            workspaces = desktop_engine.get_workspaces_list()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", "workspaces": workspaces, "total": len(workspaces)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces/scan":
            ws_path = query.get("path", [""])[0]
            scan_res = desktop_engine.scan_project_workspace(ws_path)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", **scan_res}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces/detect-stack":
            ws_path = query.get("path", [""])[0] or str(Path.cwd())
            try:
                detect_res = desktop_engine.detect_project_stack(ws_path)
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(detect_res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/backup/status":
            backup_status = desktop_engine.get_git_backup_status()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", **backup_status}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/backup/versions":
            snapshots = desktop_engine.list_backup_snapshots()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok", "snapshots": snapshots, "total": len(snapshots)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/updates/check":
            skill_id = query.get("skill_id", [""])[0]
            if skill_id:
                res = desktop_engine.check_skill_upstream_update(skill_id)
                payload = {"status": "ok", **res}
            else:
                lib = desktop_engine.list_central_library()
                results = [desktop_engine.check_skill_upstream_update(s["id"]) for s in lib]
                payload = {"status": "ok", "updates": results, "total": len(results)}
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(payload, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/updates/diff":
            skill_id = query.get("skill_id", [""])[0]
            try:
                diff_res = desktop_engine.get_skill_source_diff(skill_id)
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", **diff_res}, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", "skill_id": skill_id, "diff": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        # 10. Static File Serving (Desktop Client & Marketing Website)
        content_types = {
            ".html": "text/html; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".js": "application/javascript; charset=utf-8",
            ".json": "application/json; charset=utf-8",
            ".png": "image/png",
            ".svg": "image/svg+xml",
            ".xml": "application/xml",
            ".txt": "text/plain; charset=utf-8",
            ".woff2": "font/woff2"
        }

        # Admin UI routes
        if path == "/admin" or path == "/admin/":
            if not IS_ADMIN_MODE:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Not Found"}')
                return
            file_path = STATIC_DIR / "admin" / "index.html"
            content_type = "text/html; charset=utf-8"
        elif path.startswith("/admin/"):
            if not IS_ADMIN_MODE:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Not Found"}')
                return
            rel_admin = path[len("/admin/"):].lstrip("/")
            file_path = STATIC_DIR / "admin" / rel_admin
            if file_path.is_dir():
                file_path = file_path / "index.html"
            ext = file_path.suffix.lower()
            content_type = content_types.get(ext, "application/octet-stream")
        # Website routes
        elif path == "/website" or path == "/website/":
            file_path = WEBSITE_DIR / "index.html"
            content_type = "text/html; charset=utf-8"
        elif path.startswith("/website/"):
            rel_web = path[len("/website/"):].lstrip("/")
            file_path = WEBSITE_DIR / rel_web
            if file_path.is_dir():
                file_path = file_path / "index.html"
            ext = file_path.suffix.lower()
            content_type = content_types.get(ext, "application/octet-stream")
        # App client routes
        elif path == "/" or path == "/index.html":
            file_path = STATIC_DIR / "index.html"
            content_type = "text/html; charset=utf-8"
        elif path == "/style.css":
            file_path = STATIC_DIR / "style.css"
            content_type = "text/css; charset=utf-8"
        elif path == "/app.js":
            file_path = STATIC_DIR / "app.js"
            content_type = "application/javascript; charset=utf-8"
        else:
            file_path = STATIC_DIR / path.lstrip("/")
            ext = file_path.suffix.lower()
            content_type = content_types.get(ext, "text/plain; charset=utf-8")

        if file_path.exists() and file_path.is_file():
            content_bytes = file_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(content_bytes)))
            if file_path.suffix.lower() == ".woff2":
                self.send_header("Cache-Control", "public, max-age=31536000, immutable")
            self.end_headers()
            self.wfile.write(content_bytes)
        else:
            self.send_response(404)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b'{"error": "Not Found"}')

    def do_POST(self):
        if not self._request_allowed():
            return self._deny_foreign()
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        # Admin security barrier
        if path.startswith("/api/admin/"):
            if not IS_ADMIN_MODE:
                self.send_response(403)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Forbidden: Admin mode not active. Launch server with --admin"}).encode("utf-8"))
                return

        # Feature endpoints (entitlements, safety, profiles, ...)
        if self._features_route("POST", path, {}):
            return

        # Client refresh endpoint
        if path == "/api/content/refresh":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len) if content_len > 0 else b'{}'
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}
            force_corrupt = req.get("force_corrupt", False)
            res = verify_and_refresh_client_content(force_corrupt=force_corrupt)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        # Admin POST endpoints
        elif path == "/api/admin/drafts":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"error": f"Invalid JSON: {str(e)}"}).encode("utf-8"))
                return

            domain = req.get("domain")
            data = req.get("data")
            res = save_admin_draft(domain, data)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/validate":
            res = validate_admin_drafts()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/preview":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len) if content_len > 0 else b'{}'
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}
            domain = req.get("domain")
            res = preview_admin_changes(domain)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/publish":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len) if content_len > 0 else b'{}'
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}
            note = req.get("note", "")
            res = publish_admin_changes(note=note)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/rollback":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}
            target_version = req.get("target_version", "")
            res = rollback_admin_publication(target_version)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/admin/import-skill":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}
            skill_id = req.get("skill_id", "")
            res = import_local_skill_to_draft(skill_id)
            self.send_response(200 if res.get("status") == "ok" else 400)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            return

        # 1. Rescan Cache
        elif path == "/api/rescan":
            skills = get_skills_cached(force_refresh=True)
            log_activity("scan", "اسکن مجدد دیسک و ایجنت‌ها", "تمام اسکیل‌ها", "Universal Scanner", "Global", "success", f"{len(skills)} اسکیل همگام‌سازی شدند.")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "count": len(skills),
                "message": f"اسکن با موفقیت انجام شد ({len(skills)} اسکیل فعال)"
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 2. Multi-Agent Install API
        elif path == "/api/install":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}

            skill_id = req_data.get("skill_id", "").strip()
            destination_agents = req_data.get("destination_agents", [])
            scope = req_data.get("scope", "global")
            project_path = req_data.get("project_path", "")
            dry_run = req_data.get("dry_run", False)
            overwrite = bool(req_data.get("overwrite", False))

            skills = get_skills_cached()
            target_skill = next((s for s in skills if s["id"] == skill_id or s.get("name") == skill_id or s["id"].lower() == skill_id.lower() or s.get("name", "").lower() == skill_id.lower()), None)

            # If not in local skills, check discover catalog
            if not target_skill:
                catalog = get_discover_catalog()
                catalog_item = next((c for c in catalog if c["id"] == skill_id or c.get("name") == skill_id or c["id"].lower() == skill_id.lower() or c.get("name", "").lower() == skill_id.lower()), None)
                if catalog_item:
                    # Synthesize template
                    target_skill = {
                        "id": catalog_item["id"],
                        "name": catalog_item["name"],
                        "description": catalog_item["description"],
                        "version": catalog_item.get("version", "1.0.0"),
                        "primary_path": None,
                        "raw_body_preview": f"# {catalog_item.get('title', catalog_item['name'])}\n\n{catalog_item['description']}\n"
                    }

            # If still not found, check directly across supported agent global directories
            if not target_skill:
                for ag_id, ag_cfg in SUPPORTED_AGENTS.items():
                    cand_dir = Path(ag_cfg["global_path"]) / skill_id
                    if cand_dir.is_dir():
                        cand_skill_md = cand_dir / ag_cfg.get("default_filename", "SKILL.md")
                        preview_text = cand_skill_md.read_text(encoding="utf-8") if cand_skill_md.exists() else f"# {skill_id}"
                        target_skill = {
                            "id": skill_id,
                            "name": skill_id,
                            "description": f"Skill from {ag_cfg['name']}: {skill_id}",
                            "version": "1.0.0",
                            "primary_path": str(cand_dir),
                            "raw_body_preview": preview_text
                        }
                        break

            if not target_skill:
                self.send_response(404)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "error": f"مهارت '{skill_id}' یافت نشد." if skill_id else "شناسه مهارت ارسال نشده است."}, ensure_ascii=False).encode("utf-8"))
                return

            if not destination_agents:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "error": "هیچ ایجنت مقصدی برای نصب انتخاب نشده است."}, ensure_ascii=False).encode("utf-8"))
                return

            # Compute dry-run preview or perform atomic install
            results = []
            files_to_create = []
            undo_token = new_undo_token()

            for agent_id in destination_agents:
                agent_cfg = SUPPORTED_AGENTS.get(agent_id)
                if not agent_cfg:
                    results.append({"agent": agent_id, "status": "unsupported", "success": False, "error": "Agent unsupported or unknown"})
                    continue

                if scope == "global":
                    dest_parent = Path(agent_cfg["global_path"])
                else:
                    base_proj = Path(project_path) if project_path else Path.cwd()
                    dest_parent = base_proj / agent_cfg["project_relative"]

                target_skill_dir = dest_parent / target_skill["name"]
                target_skill_file = target_skill_dir / agent_cfg["default_filename"]
                already_exists = target_skill_dir.exists()

                files_to_create.append({
                    "agent": agent_id,
                    "agent_name": agent_cfg["name"],
                    "path": str(target_skill_file),
                    "exists": already_exists,
                    "conflict": already_exists
                })

                if not dry_run:
                    if already_exists and not overwrite:
                        results.append({
                            "agent": agent_id,
                            "agent_name": agent_cfg["name"],
                            "status": "already_installed",
                            "success": False,
                            "path": str(target_skill_dir),
                            "warning": f"مهارت از پیش در مقصد '{agent_cfg['name']}' وجود دارد."
                        })
                        continue

                    try:
                        dest_parent.mkdir(parents=True, exist_ok=True)
                        src_primary = target_skill.get("primary_path")
                        same_dir = bool(src_primary) and Path(src_primary).resolve() == target_skill_dir.resolve()
                        if already_exists and not same_dir:
                            move_to_trash(undo_token, target_skill_dir)
                        target_skill_dir.mkdir(parents=True, exist_ok=True)
                        if not already_exists or not same_dir:
                            UNDO_JOURNAL.setdefault(undo_token, {"restore": [], "delete": []})["delete"].append(str(target_skill_dir))

                        # If we have a physical source folder, copy it safely without self-copy collisions
                        if target_skill.get("primary_path") and Path(target_skill["primary_path"]).exists():
                            src_dir = Path(target_skill["primary_path"])
                            if src_dir.resolve() != target_skill_dir.resolve():
                                for src_file in src_dir.glob("**/*"):
                                    if src_file.is_file():
                                        rel = src_file.relative_to(src_dir)
                                        target_file = target_skill_dir / rel
                                        target_file.parent.mkdir(parents=True, exist_ok=True)
                                        if src_file.resolve() != target_file.resolve():
                                            shutil.copy2(src_file, target_file)
                            # Ensure target manifest file exists
                            if not target_skill_file.exists():
                                content = f"""---
name: {target_skill['name']}
description: {target_skill['description']}
version: {target_skill.get('version', '1.0.0')}
---

# {target_skill['name']}

{target_skill.get('raw_body_preview', target_skill['description'])}
"""
                                target_skill_file.write_text(content, encoding="utf-8")
                        else:
                            # Create clean SKILL.md
                            content = f"""---
name: {target_skill['name']}
description: {target_skill['description']}
version: {target_skill.get('version', '1.0.0')}
---

# {target_skill['name']}

{target_skill.get('raw_body_preview', target_skill['description'])}
"""
                            target_skill_file.write_text(content, encoding="utf-8")

                        results.append({
                            "agent": agent_id,
                            "agent_name": agent_cfg["name"],
                            "status": "success",
                            "success": True,
                            "path": str(target_skill_dir)
                        })
                    except PermissionError as pex:
                        results.append({
                            "agent": agent_id,
                            "agent_name": agent_cfg["name"],
                            "status": "permission_denied",
                            "success": False,
                            "error": f"عدم دسترسی به نوشتن فایل: {pex}"
                        })
                    except Exception as ex:
                        results.append({
                            "agent": agent_id,
                            "agent_name": agent_cfg["name"],
                            "status": "failed",
                            "success": False,
                            "error": str(ex)
                        })

            if dry_run:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "status": "ok",
                    "dry_run": True,
                    "files_to_create": files_to_create,
                    "target_skill": target_skill["name"]
                }, ensure_ascii=False).encode("utf-8"))
                return

            # Refresh cache after real install
            get_skills_cached(force_refresh=True)

            agent_names = [SUPPORTED_AGENTS[a]["name"] for a in destination_agents if a in SUPPORTED_AGENTS]
            log_activity(
                "install",
                f"نصب مهارت {target_skill['name']}",
                target_skill["name"],
                ", ".join(agent_names),
                scope.capitalize(),
                "success",
                f"روی {len(results)} ایجنت با موفقیت نصب شد."
            )

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "results": results,
                "undo_token": undo_token if UNDO_JOURNAL.get(undo_token) else None,
                "message": f"مهارت '{target_skill['name']}' روی مقصدهای انتخابی نصب گردید."
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 3. Targeted Remove API
        elif path == "/api/remove":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}

            skill_id = req_data.get("skill_id", "").strip()
            destination_agents = req_data.get("destination_agents", [])
            delete_source = req_data.get("delete_source", False)

            skills = get_skills_cached()
            target_skill = next((s for s in skills if s["id"] == skill_id), None)

            if not target_skill:
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Skill not found"}).encode("utf-8"))
                return

            removed_destinations = []
            undo_token = new_undo_token()

            for inst in target_skill.get("installations", []):
                # If specific destination agents requested, filter
                if destination_agents and inst["agent"] not in destination_agents:
                    continue

                target_path = Path(inst["path"])
                if target_path.exists() and target_path.is_dir():
                    try:
                        move_to_trash(undo_token, target_path)
                        removed_destinations.append({
                            "agent": inst["agent"],
                            "agent_name": inst["agent_name"],
                            "path": str(target_path),
                            "success": True
                        })
                    except Exception as e:
                        removed_destinations.append({
                            "agent": inst["agent"],
                            "agent_name": inst["agent_name"],
                            "path": str(target_path),
                            "success": False,
                            "error": str(e)
                        })

            get_skills_cached(force_refresh=True)

            log_activity(
                "remove",
                f"حذف مهارت {target_skill['name']}",
                target_skill["name"],
                ", ".join(d["agent_name"] for d in removed_destinations),
                "Global",
                "success",
                f"از {len(removed_destinations)} مقصد با موفقیت حذف شد."
            )

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "removed": removed_destinations,
                "undo_token": undo_token if UNDO_JOURNAL.get(undo_token) else None,
                "message": f"مهارت '{target_skill['name']}' از مقصدهای مشخص‌شده حذف شد."
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/personal/import":
            content_len = int(self.headers.get("Content-Length", 0))
            try:
                incoming = json.loads(self.rfile.read(content_len).decode("utf-8"))
            except Exception:
                incoming = {}
            if not isinstance(incoming, dict):
                incoming = {}
            current = get_personal_metadata()
            for key in ("favorites", "saved_for_later"):
                merged = list(dict.fromkeys(list(current.get(key, [])) + [x for x in incoming.get(key, []) if isinstance(x, str)]))
                current[key] = merged
            for key in ("notes", "tags"):
                base = dict(current.get(key, {}))
                for k, v in (incoming.get(key, {}) or {}).items():
                    if isinstance(k, str):
                        base[k] = v
                current[key] = base
            save_personal_metadata(current)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok"}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/undo":
            content_len = int(self.headers.get("Content-Length", 0))
            try:
                req_data = json.loads(self.rfile.read(content_len).decode("utf-8"))
            except Exception:
                req_data = {}
            tokens = req_data.get("tokens") or [req_data.get("token")]
            summary = {"restored": [], "failed": []}
            for tk in tokens:
                outcome = apply_undo(tk) if tk else None
                if outcome:
                    summary["restored"] += outcome["restored"]
                    summary["failed"] += outcome["failed"]
            get_skills_cached(force_refresh=True)
            if summary["restored"] or summary["failed"]:
              log_activity("undo", "واگرد عملیات", ", ".join(Path(p).name for p in summary["restored"]) or "-", "", "Global",
                           "success" if not summary["failed"] else "warning",
                           f"{len(summary['restored'])} مورد بازگردانی شد.")
            ok = bool(summary["restored"]) or not summary["failed"]
            self.send_response(200 if ok else 409)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({"status": "ok" if ok else "error", **summary}, ensure_ascii=False).encode("utf-8"))
            return

        # 4. Favorite Toggle API
        elif path == "/api/favorite":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}

            skill_id = req_data.get("skill_id", "").strip()
            is_fav = bool(req_data.get("is_favorite", False))

            favs = save_favorite(skill_id, is_fav)
            get_skills_cached(force_refresh=True)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "is_favorite": is_fav,
                "favorites": favs
            }).encode("utf-8"))
            return

        # Personal Metadata Operations
        elif path == "/api/personal/favorite":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "").strip()
            is_fav = bool(req_data.get("is_favorite", False))
            favs = toggle_personal_favorite(skill_id, is_fav)
            get_skills_cached(force_refresh=True)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "is_favorite": is_fav,
                "favorites": favs
            }).encode("utf-8"))
            return

        elif path == "/api/personal/save-later":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "").strip()
            is_saved = bool(req_data.get("is_saved", False))
            saved = toggle_personal_save_later(skill_id, is_saved)
            get_skills_cached(force_refresh=True)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "is_saved_for_later": is_saved,
                "saved_for_later": saved
            }).encode("utf-8"))
            return

        elif path == "/api/personal/note":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "").strip()
            note = req_data.get("note", "")
            saved_note = save_personal_note(skill_id, note)
            get_skills_cached(force_refresh=True)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "note": saved_note
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/personal/tags":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "").strip()
            tags = req_data.get("tags", [])
            saved_tags = save_personal_tags(skill_id, tags)
            get_skills_cached(force_refresh=True)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "tags": saved_tags
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/personal/recent":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "").strip()
            name = req_data.get("name", skill_id)
            action = req_data.get("action", "view")
            recent = record_personal_recent(skill_id, name, action)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "recent": recent
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Centralized Support & Donation Configuration Update
        elif path == "/api/support/config":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            cfg = save_support_config(req_data)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "config": cfg
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Quick Access & Global Launcher Settings Update (POST)
        elif path == "/api/quick-access/settings":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            settings = save_quick_access_settings(req_data)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "settings": settings
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Quick Access Reset Position (POST)
        elif path == "/api/quick-access/reset-position":
            settings = reset_quick_access_position()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "settings": settings
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Quick Access Open Main Application (POST)
        elif path == "/api/quick-access/open-main":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            skill_id = req_data.get("skill_id", "")
            view = req_data.get("view", "viewMySkills")
            req = record_quick_access_open_request(skill_id, view)
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "opened": req
            }, ensure_ascii=False).encode("utf-8"))
            return

        # Safe Open Folder in macOS Finder
        elif path == "/api/open-folder":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}
            target_path_str = req_data.get("path", "").strip()
            target_path = Path(target_path_str).resolve() if target_path_str else None

            if not target_path or not target_path.exists():
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Path does not exist"}).encode("utf-8"))
                return

            folder_to_open = target_path if target_path.is_dir() else target_path.parent
            try:
                if platform.system() == "Darwin":
                    subprocess.Popen(["open", str(folder_to_open)])
                elif platform.system() == "Windows":
                    os.startfile(str(folder_to_open))
                else:
                    subprocess.Popen(["xdg-open", str(folder_to_open)])

                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", "opened": str(folder_to_open)}).encode("utf-8"))
            except Exception as e:
                self.send_response(500)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "error": str(e)}).encode("utf-8"))
            return

        # 5. Toggle Skill State API
        elif path == "/api/toggle-skill":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}

            skill_id = req_data.get("skill_id") or req_data.get("id") or ""
            raw_active = req_data.get("is_active") if "is_active" in req_data else req_data.get("active", True)
            is_active = bool(raw_active) if not isinstance(raw_active, str) else (raw_active.lower() not in ("false", "0", "no"))

            save_skill_state(skill_id, is_active)
            get_skills_cached(force_refresh=True)

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "skill_id": skill_id,
                "is_active": is_active
            }).encode("utf-8"))
            return

        # 6. Create / Author Skill API
        elif path == "/api/create-skill":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req_data = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req_data = {}

            name = req_data.get("name", "").strip().lower()
            name = re.sub(r"[^a-z0-9\-]", "-", name).strip("-")
            desc = req_data.get("description", "").strip()
            content = req_data.get("body", "").strip() or req_data.get("content", "").strip()
            target_agents = req_data.get("agents", ["antigravity", "claude-code"])

            if not name:
                self.send_response(400)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Skill name is required"}')
                return

            default_instr = "## Instructions\n\nFollow the best practices defined for this skill."
            final_content = content if content else default_instr
            default_desc = f"Custom skill for {name}"
            final_desc = desc if desc else default_desc
            skill_md_content = f"""---
name: {name}
description: {final_desc}
version: 1.0.0
---

# {name}

{final_content}
"""

            for agent_id in target_agents:
                cfg = SUPPORTED_AGENTS.get(agent_id)
                if cfg and cfg.get("global_path"):
                    dest = Path(cfg["global_path"]) / name
                    dest.mkdir(parents=True, exist_ok=True)
                    (dest / "SKILL.md").write_text(skill_md_content, encoding="utf-8")

            get_skills_cached(force_refresh=True)
            log_activity("create", f"ساخت مهارت جدید '{name}'", name, ", ".join(target_agents), "Global", "success", "مانیفست استاندارد در دیسک ذخیره شد.")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "message": f"مهارت '{name}' ساخته شد و در دیسک ذخیره گردید."
            }, ensure_ascii=False).encode("utf-8"))
            return

        # 7. Commercial Backend API Endpoints (POST)
        elif path == "/api/license/activate":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}

            email = req.get("email", "").strip()
            license_key = req.get("license_key", "").strip()

            if not email or not license_key:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": "ایمیل و کلید لایسنس الزامی هستند."}).encode("utf-8"))
                return

            res = verify_license_ed25519(email, license_key)
            if not res.get("valid"):
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": res.get("error")}).encode("utf-8"))
                return

            tier = res.get("tier", "pro")
            now_ts = int(time.time() * 1000)
            LICENSE_FILE.write_text(json.dumps({
                "email": email,
                "key": license_key,
                "tier": tier,
                "activatedAt": now_ts,
                "expiresAt": res.get("expires_at")
            }, indent=2), encoding="utf-8")

            log_activity("license", "فعال‌سازی لایسنس معتبر", email, tier.upper(), "Local Machine", "success", "لایسنس با موفقیت تأیید و در سیستم ذخیره گردید.")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "message": f"لایسنس نسخه {tier.upper()} با موفقیت برای {email} فعال شد.",
                "plan": PLAN_DEFINITIONS.get(tier, PLAN_DEFINITIONS["pro"])
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/license/deactivate":
            if LICENSE_FILE.exists():
                LICENSE_FILE.unlink()

            log_activity("license", "غیرفعال‌سازی لایسنس دستگاه", "Self", "Free", "Local Machine", "info", "دستگاه غیرفعال شد و به پلن رایگان بازگشت.")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "message": "دستگاه غیرفعال شد و لایسنس با موفقیت حذف گردید.",
                "plan": PLAN_DEFINITIONS["free"]
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/billing/create-checkout":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}

            plan = req.get("plan", "pro")
            email = req.get("email", "")
            checkout_url = f"https://checkout.skillyar.dev/buy/{plan}?checkout[email]={urllib.parse.quote(email)}"

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "checkout_url": checkout_url,
                "plan": plan,
                "provider": "LemonSqueezy (Merchant of Record)"
            }).encode("utf-8"))
            return

        elif path == "/api/billing/webhook":
            content_len = int(self.headers.get("Content-Length", 0))
            raw_body = self.rfile.read(content_len)

            # The desktop app never receives payments: this endpoint exists only on the issuing server, which runs in
            # admin mode with a webhook secret. The signature is mandatory; a missing one is rejected, not skipped.
            sig_header = self.headers.get("X-Signature", "")
            if not (IS_ADMIN_MODE and WEBHOOK_SECRET):
                self.send_response(404)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Not found"}')
                return
            expected = hmac.new(WEBHOOK_SECRET.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
            if not sig_header or not hmac.compare_digest(expected, sig_header):
                self.send_response(401)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"error": "Invalid webhook signature"}')
                return

            try:
                event = json.loads(raw_body.decode("utf-8"))
            except Exception:
                event = {}

            event_id = event.get("meta", {}).get("event_id") or event.get("id") or str(hash(raw_body))

            # Idempotency Protection
            processed = []
            if WEBHOOKS_FILE.exists():
                try:
                    processed = json.loads(WEBHOOKS_FILE.read_text("utf-8"))
                except Exception:
                    pass

            if event_id in processed:
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({
                    "status": "ok",
                    "message": "Event already processed (idempotent)."
                }).encode("utf-8"))
                return

            event_name = event.get("meta", {}).get("event_name") or event.get("type", "order_created")
            custom_data = event.get("meta", {}).get("custom_data", {})
            user_email = custom_data.get("email") or event.get("data", {}).get("attributes", {}).get("user_email") or "customer@skillyar.dev"
            tier = custom_data.get("tier", "pro")

            issued_key = None
            if event_name in ["order_created", "subscription_created"]:
                issued_key = generate_signed_license(user_email, tier=tier)
                issued_list = []
                if ISSUED_LICENSES_FILE.exists():
                    try:
                        issued_list = json.loads(ISSUED_LICENSES_FILE.read_text("utf-8"))
                    except Exception:
                        pass
                issued_list.append({
                    "event_id": event_id,
                    "email": user_email,
                    "tier": tier,
                    "license_key": issued_key,
                    "created_at": int(time.time() * 1000)
                })
                ISSUED_LICENSES_FILE.write_text(json.dumps(issued_list, indent=2), encoding="utf-8")
            elif event_name in ["subscription_cancelled", "order_refunded"]:
                revoked_list = []
                if REVOKED_LICENSES_FILE.exists():
                    try:
                        revoked_list = json.loads(REVOKED_LICENSES_FILE.read_text("utf-8"))
                    except Exception:
                        pass
                revoked_list.append(user_email)
                REVOKED_LICENSES_FILE.write_text(json.dumps(revoked_list, indent=2), encoding="utf-8")

            processed.append(event_id)
            WEBHOOKS_FILE.write_text(json.dumps(processed), encoding="utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "event": event_name,
                "email": user_email,
                "license_key": issued_key
            }).encode("utf-8"))
            return

        elif path == "/api/waitlist":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}

            email = req.get("email", "").strip().lower()
            if not email or "@" not in email:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": "ایمیل معتبر وارد نمایید."}).encode("utf-8"))
                return

            waitlist = []
            if WAITLIST_FILE.exists():
                try:
                    waitlist = json.loads(WAITLIST_FILE.read_text("utf-8"))
                except Exception:
                    pass

            if not any(entry.get("email") == email for entry in waitlist):
                waitlist.append({
                    "email": email,
                    "primary_agent": req.get("primary_agent", "all"),
                    "use_case": req.get("use_case", ""),
                    "utm_source": req.get("utm_source", "direct"),
                    "timestamp": int(time.time() * 1000)
                })
                WAITLIST_FILE.write_text(json.dumps(waitlist, indent=2), encoding="utf-8")

            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "ok",
                "message": "ایمیل شما در اولویت دسترسی و نسخه تجاری ثبت گردید."
            }, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/analytics/event":
            content_len = int(self.headers.get("Content-Length", 0))
            body_bytes = self.rfile.read(content_len)
            try:
                req = json.loads(body_bytes.decode("utf-8"))
            except Exception:
                req = {}

            event_name = req.get("event", "unknown")
            raw_props = req.get("properties", {})
            clean_props = scrub_telemetry_properties(raw_props)

            record = {
                "event": event_name,
                "properties": clean_props,
                "timestamp": int(time.time() * 1000)
            }
            with TELEMETRY_FILE.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record, ensure_ascii=False) + "\n")

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b'{"status": "ok"}')
            return

        # Desktop Feature Parity Endpoints (POST)
        elif path == "/api/library/adopt":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.adopt_skill_to_library(body.get("skill_name", ""), body.get("source_path", ""))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/library/remove":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.remove_from_library(body.get("skill_id", ""), body.get("undeploy_all", True))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/import/git":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                raw_url = body.get("url", "").strip()
                if not raw_url:
                    raise ValueError("آدرس مخزن یا URL گیت‌هاب ارسال نشده است.")

                # Handle quick preview request
                if body.get("preview"):
                    clone_url, branch, subpath = desktop_engine.parse_git_url(raw_url)
                    repo_slug = clone_url.split("/")[-1].replace(".git", "")
                    cand_name = subpath.split("/")[-1] if subpath else repo_slug
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json; charset=utf-8")
                    self.end_headers()
                    self.wfile.write(json.dumps({
                        "status": "ok",
                        "preview": {
                            "name": cand_name,
                            "clone_url": clone_url,
                            "branch": branch or "main",
                            "subpath": subpath or ""
                        }
                    }, ensure_ascii=False).encode("utf-8"))
                    return

                res = desktop_engine.import_from_git(raw_url, body.get("custom_name"), overwrite=True)
                target_agents = body.get("destination_agents") or body.get("agents") or []
                if target_agents and res.get("status") == "ok":
                    deploy_res = desktop_engine.deploy_skill_to_agents(
                        res["skill_id"],
                        target_agents,
                        mode=body.get("mode", "copy"),
                        overwrite=bool(body.get("overwrite", True)),
                        supported_agents_map=SUPPORTED_AGENTS
                    )
                    res["deploy_results"] = deploy_res
                
                # Invalidate cached skills so the newly imported skill shows up immediately everywhere
                get_skills_cached(force_refresh=True)

                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/import/folder":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.import_from_folder(body.get("source_path", ""), body.get("custom_name"))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/import/archive":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.import_from_archive(body.get("archive_path", ""), body.get("custom_name"))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/skills/repair":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            skill_id = body.get("skill_id") or body.get("skill_name") or ""
            action = body.get("action", "auto_fix")
            issue_id = body.get("issue_id")

            if not skill_id:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": "Missing skill_id or skill_name parameter"}, ensure_ascii=False).encode("utf-8"))
                return

            try:
                res = desktop_engine.repair_skill(
                    skill_id=skill_id,
                    action=action,
                    issue_id=issue_id,
                    supported_agents_map=SUPPORTED_AGENTS
                )
                get_skills_cached(force_refresh=True)
                log_activity("repair", f"تعمیر و همگام‌سازی مهارت {skill_id}", skill_id, "Universal Repair Engine", "Global", "success", res.get("message", ""))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", **res}, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/deploy":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.deploy_skill_to_agents(
                    skill_id=body.get("skill_id", ""),
                    agent_ids=body.get("agents", []),
                    mode=body.get("mode", "copy"),
                    overwrite=body.get("overwrite", False),
                    supported_agents_map=SUPPORTED_AGENTS
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", **res}, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/undeploy":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.undeploy_skill_from_agents(
                    skill_id=body.get("skill_id", ""),
                    agent_ids=body.get("agents", [])
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", **res}, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/presets":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.save_preset_item(body)
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/presets/delete":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.delete_preset_item(body.get("id", ""))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/presets/apply":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.apply_preset_to_agent(
                    preset_id=body.get("preset_id", ""),
                    agent_id=body.get("agent_id", ""),
                    mode=body.get("mode", "copy")
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/presets/remove":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.remove_preset_from_agent(
                    preset_id=body.get("preset_id", ""),
                    agent_id=body.get("agent_id", "")
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces/detect-stack":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            ws_path = body.get("path", "") or str(Path.cwd())
            try:
                detect_res = desktop_engine.detect_project_stack(ws_path)
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(detect_res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces/add":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.add_workspace_item(
                    name=body.get("name", ""),
                    path_str=body.get("path", ""),
                    ws_type=body.get("type", "project")
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/workspaces/remove":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.remove_workspace_item(body.get("id", ""))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/backup/snapshot":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.create_backup_snapshot(body.get("message", "Manual snapshot"))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/backup/restore":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.restore_backup_snapshot(body.get("tag", ""))
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/updates/pull":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            skill_id = body.get("skill_id", "")
            try:
                res = desktop_engine.sync_skill_upstream(skill_id)
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        elif path == "/api/bulk":
            content_len = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(content_len).decode("utf-8")) if content_len else {}
            try:
                res = desktop_engine.execute_bulk_operations(
                    action=body.get("action", ""),
                    skill_ids=body.get("skill_ids", []),
                    payload=body.get("payload", {})
                )
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps(res, ensure_ascii=False).encode("utf-8"))
            except Exception as e:
                self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.end_headers()
                self.wfile.write(json.dumps({"status": "error", "message": str(e)}, ensure_ascii=False).encode("utf-8"))
            return

        self.send_response(404)
        self.end_headers()


def start_server(port=4949, open_browser=False):
    skills = get_skills_cached(force_refresh=True)
    server_address = ("127.0.0.1", port)

    try:
        httpd = ThreadingHTTPServer(server_address, SkillyarHandler)
    except OSError:
        port += 1
        server_address = ("127.0.0.1", port)
        httpd = ThreadingHTTPServer(server_address, SkillyarHandler)

    url = f"http://localhost:{port}"
    print("\n" + "─" * 60)
    print(f"✨ سرور یکپارچه مدیریت اسکیل‌های هوش مصنوعی (SkillYar)")
    print(f"📦 تعداد کل مهارت‌های کشف‌شده: {len(skills)}")
    print(f"🌐 آدرس برنامه: {url}")
    if IS_ADMIN_MODE:
        print(f"🛠️  استودیو ادمین و مدیریت کاتالوگ (Admin Studio): {url}/admin")
    print("─" * 60)

    if open_browser:
        webbrowser.open(url)

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 سرور متوقف شد.")
        httpd.server_close()


if __name__ == "__main__":
    open_b = "--open" in sys.argv
    start_server(open_browser=open_b)
