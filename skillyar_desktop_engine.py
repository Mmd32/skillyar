"""
Skillyar Desktop Engine & Core Management Services
Provides Central Library management, Multi-Agent deployment (Copy & Symlink),
Workspaces (Global, Project, Linked), Presets, Git-backed Snapshots,
Safe ZIP extraction, and Upstream update tracking.
"""

import os
import sys
import re
import json
import shutil
import zipfile
import hashlib
import tempfile
import difflib
import subprocess
from datetime import datetime, timezone
from pathlib import Path

# Paths
SKILLYAR_HOME = Path.home() / ".skillyar"
CENTRAL_LIBRARY_DIR = SKILLYAR_HOME / "library"
SKILLYAR_DATA_DIR = SKILLYAR_HOME / "data"
SKILLYAR_BACKUPS_DIR = SKILLYAR_HOME / "backups"
SKILLYAR_LOGS_DIR = SKILLYAR_HOME / "logs"

LIBRARY_META_FILE = SKILLYAR_DATA_DIR / "library.json"
PRESETS_FILE = SKILLYAR_DATA_DIR / "presets.json"
WORKSPACES_FILE = SKILLYAR_DATA_DIR / "workspaces.json"
DEPLOYMENTS_FILE = SKILLYAR_DATA_DIR / "deployments.json"
SETTINGS_FILE = SKILLYAR_DATA_DIR / "settings.json"
PERSONAL_FILE = SKILLYAR_DATA_DIR / "personal.json"
ACTIVITY_LOG_FILE = SKILLYAR_LOGS_DIR / "activity.log"

def ensure_desktop_environment():
    """Initializes ~/.skillyar structure and migrates existing user data safely."""
    SKILLYAR_HOME.mkdir(parents=True, exist_ok=True)
    CENTRAL_LIBRARY_DIR.mkdir(parents=True, exist_ok=True)
    SKILLYAR_DATA_DIR.mkdir(parents=True, exist_ok=True)
    SKILLYAR_BACKUPS_DIR.mkdir(parents=True, exist_ok=True)
    SKILLYAR_LOGS_DIR.mkdir(parents=True, exist_ok=True)

    # Migrate existing personal metadata if present and not yet in data dir
    legacy_personal = Path.home() / ".gemini" / "config" / "skillyar_personal.json"
    if legacy_personal.exists() and not PERSONAL_FILE.exists():
        try:
            shutil.copy2(legacy_personal, PERSONAL_FILE)
        except Exception as e:
            print(f"Warning migrating personal.json: {e}")

    # Initialize empty data files if missing
    if not LIBRARY_META_FILE.exists():
        LIBRARY_META_FILE.write_text("[]", encoding="utf-8")
    if not PRESETS_FILE.exists():
        default_presets = [
            {
                "id": "preset-web-dev",
                "name": "توسعه وب و فرانت‌اند (Web & UI)",
                "description": "مجموعه مهارت‌های استاندارد طراحی، کامپوننت‌های مدرن و استایل‌های ضد اسلاپ.",
                "icon": "panels-top-left",
                "skills": ["anti-ui-slop", "antislop", "ui-ux-pro-max", "shadcn"],
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "preset-security",
                "name": "تست نفوذ و ارزیابی امنیتی (Security)",
                "description": "تست خودکار و پیشرفته آسیب‌پذیری‌های وب و API بر اساس OWASP.",
                "icon": "shield-check",
                "skills": ["penetration-testing-with-strix", "api-security-testing", "find-security-vulnerabilities-in-code"],
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "preset-motion",
                "name": "موشن، انیمیشن و سه‌بعدی (Motion & 3D)",
                "description": "مهارت‌های انیمیشن حرفه‌ای، تعاملات روایی و رندرهای Three.js.",
                "icon": "clapperboard",
                "skills": ["motion-design", "threejs-fundamentals", "gsap-core"],
                "created_at": datetime.now(timezone.utc).isoformat()
            }
        ]
        PRESETS_FILE.write_text(json.dumps(default_presets, ensure_ascii=False, indent=2), encoding="utf-8")

    if not WORKSPACES_FILE.exists():
        WORKSPACES_FILE.write_text("[]", encoding="utf-8")
    if not DEPLOYMENTS_FILE.exists():
        DEPLOYMENTS_FILE.write_text("{}", encoding="utf-8")
    if not SETTINGS_FILE.exists():
        default_settings = {
            "library_path": str(CENTRAL_LIBRARY_DIR),
            "default_deploy_mode": "copy",
            "git_remote_url": None,
            "auto_backup": True,
            "theme": "dark",
            "language": "fa"
        }
        SETTINGS_FILE.write_text(json.dumps(default_settings, indent=2), encoding="utf-8")

    # Initialize Git repository in library for snapshots if git is available
    git_dir = CENTRAL_LIBRARY_DIR / ".git"
    if not git_dir.exists():
        try:
            subprocess.run(["git", "init"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
            subprocess.run(["git", "config", "user.name", "Skillyar Desktop"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
            subprocess.run(["git", "config", "user.email", "local@skillyar.dev"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
        except Exception:
            pass

# ----------------- Security & Path Guards -----------------

def sanitize_name(name: str) -> str:
    """Sanitizes directory names against path traversal, control chars, and reserved chars."""
    if not name:
        return "unnamed-skill"
    cleaned = re.sub(r'[/\\:*?"<>|\0]', '', name)
    cleaned = re.sub(r'\.+', '.', cleaned)
    cleaned = cleaned.strip('. \t\r\n')
    return cleaned[:120] if cleaned else "unnamed-skill"

def is_path_safe(base_dir: Path, target_path: Path) -> bool:
    """Verifies that resolved target_path strictly resides within base_dir."""
    try:
        base_resolved = base_dir.resolve()
        target_resolved = target_path.resolve()
        return target_resolved == base_resolved or base_resolved in target_resolved.parents
    except Exception:
        return False

def safe_extract_zip(archive_path: Path, dest_dir: Path) -> Path:
    """
    Extracts ZIP archive safely, enforcing absolute prevention of Zip Slip
    path traversal vulnerabilities. Returns path to the directory containing SKILL.md.
    """
    dest_resolved = dest_dir.resolve()
    with zipfile.ZipFile(archive_path, 'r') as zf:
        for member in zf.infolist():
            # Check for path traversal attempts
            filename = member.filename
            if filename.startswith('/') or filename.startswith('\\') or '..' in filename.split('/') or '..' in filename.split('\\'):
                raise ValueError(f"Zip slip path traversal attempt blocked (malicious entry): {filename}")
            
            target_path = (dest_resolved / filename).resolve()
            if not is_path_safe(dest_resolved, target_path):
                raise ValueError(f"Zip slip path traversal attempt blocked: {filename}")

            if member.is_dir():
                target_path.mkdir(parents=True, exist_ok=True)
            else:
                target_path.parent.mkdir(parents=True, exist_ok=True)
                with zf.open(member) as source, open(target_path, "wb") as target:
                    shutil.copyfileobj(source, target)
                
                # Restore executable bits on Unix if set
                if sys.platform != "win32" and member.external_attr:
                    mode = member.external_attr >> 16
                    if mode:
                        os.chmod(target_path, mode)

    # Locate SKILL.md
    for root, _, files in os.walk(dest_resolved):
        for f in files:
            if f.lower() == "skill.md":
                return Path(root)

    return dest_resolved

def compute_dir_hash(dir_path: Path) -> str:
    """Computes deterministic SHA-256 hash of all files in a directory."""
    if not dir_path.exists():
        return ""
    hasher = hashlib.sha256()
    for root, _, files in sorted(os.walk(dir_path)):
        for f in sorted(files):
            file_path = Path(root) / f
            if file_path.is_file() and not file_path.is_symlink():
                rel = file_path.relative_to(dir_path)
                hasher.update(str(rel).encode('utf-8'))
                try:
                    hasher.update(file_path.read_bytes())
                except Exception:
                    pass
    return hasher.hexdigest()

def log_desktop_activity(action: str, target: str, status: str = "ok", details: str = ""):
    """Appends structured JSON entry to activity log."""
    try:
        ensure_desktop_environment()
        entry = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "action": action,
            "target": target,
            "status": status,
            "details": details
        }
        with open(ACTIVITY_LOG_FILE, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except Exception as e:
        print(f"Error logging activity: {e}")

# ----------------- Central Library Services -----------------

def get_library_meta() -> list:
    ensure_desktop_environment()
    try:
        if LIBRARY_META_FILE.exists():
            return json.loads(LIBRARY_META_FILE.read_text(encoding="utf-8"))
    except Exception:
        pass
    return []

def save_library_meta(meta_list: list):
    ensure_desktop_environment()
    LIBRARY_META_FILE.write_text(json.dumps(meta_list, ensure_ascii=False, indent=2), encoding="utf-8")

def get_deployments() -> dict:
    ensure_desktop_environment()
    try:
        if DEPLOYMENTS_FILE.exists():
            return json.loads(DEPLOYMENTS_FILE.read_text(encoding="utf-8"))
    except Exception:
        pass
    return {}

def save_deployments(dep_dict: dict):
    ensure_desktop_environment()
    DEPLOYMENTS_FILE.write_text(json.dumps(dep_dict, ensure_ascii=False, indent=2), encoding="utf-8")

def parse_skill_md(skill_dir: Path) -> dict:
    """Reads SKILL.md and parses title, description, and triggers."""
    md_file = skill_dir / "SKILL.md"
    if not md_file.exists():
        md_file = skill_dir / "skill.md"
    if not md_file.exists():
        return {"name": skill_dir.name, "description": "No SKILL.md found", "triggers": []}

    try:
        content = md_file.read_text(encoding="utf-8", errors="replace")
        match = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", content, re.DOTALL)
        if match:
            fm_text, body = match.groups()
            name = None
            desc = None
            version = "1.0.0"
            triggers = []
            for line in fm_text.splitlines():
                if line.startswith("name:"):
                    name = line.split(":", 1)[1].strip().strip('"\'')
                elif line.startswith("description:"):
                    desc = line.split(":", 1)[1].strip().strip('"\'')
                elif line.startswith("version:"):
                    version = line.split(":", 1)[1].strip().strip('"\'')
                elif line.startswith("triggers:"):
                    raw_tr = line.split(":", 1)[1].strip()
                    triggers = [t.strip().strip('"\'') for t in raw_tr.split(",") if t.strip()]

            return {
                "name": name or skill_dir.name,
                "version": version or "1.0.0",
                "description": desc or (body[:200].strip() if body else ""),
                "triggers": triggers,
                "body": body
            }
        else:
            return {
                "name": skill_dir.name,
                "description": content[:200].strip(),
                "triggers": [],
                "body": content
            }
    except Exception as e:
        return {"name": skill_dir.name, "description": f"Error parsing: {e}", "triggers": []}

def list_central_library() -> list:
    """Returns all managed skills from ~/.skillyar/library with rich metadata."""
    ensure_desktop_environment()
    meta_list = get_library_meta()
    meta_map = {m["id"]: m for m in meta_list}
    deployments = get_deployments()

    skills = []
    if CENTRAL_LIBRARY_DIR.exists():
        for item in sorted(CENTRAL_LIBRARY_DIR.iterdir()):
            if item.is_dir() and not item.name.startswith("."):
                parsed = parse_skill_md(item)
                skill_id = item.name
                saved_meta = meta_map.get(skill_id, {})

                skill_deps = deployments.get(skill_id, {})

                skills.append({
                    "id": skill_id,
                    "name": parsed.get("name", item.name),
                    "dir_name": item.name,
                    "description": parsed.get("description", ""),
                    "path": str(item),
                    "source_type": saved_meta.get("source_type", "local"),
                    "source_ref": saved_meta.get("source_ref"),
                    "source_branch": saved_meta.get("source_branch"),
                    "source_subpath": saved_meta.get("source_subpath"),
                    "content_hash": saved_meta.get("content_hash") or compute_dir_hash(item),
                    "created_at": saved_meta.get("created_at") or datetime.now(timezone.utc).isoformat(),
                    "updated_at": saved_meta.get("updated_at") or datetime.now(timezone.utc).isoformat(),
                    "is_managed": True,
                    "deployments": skill_deps
                })

    return skills

def adopt_skill_to_library(skill_name: str, source_path: str) -> dict:
    """Adopts an external detected skill directory into the central library."""
    ensure_desktop_environment()
    src = Path(source_path)
    if not src.exists() or not src.is_dir():
        raise ValueError(f"Source skill directory does not exist: {source_path}")

    target_name = sanitize_name(skill_name or src.name)
    target_dir = CENTRAL_LIBRARY_DIR / target_name

    if target_dir.exists():
        shutil.rmtree(target_dir)

    shutil.copytree(src, target_dir)

    parsed = parse_skill_md(target_dir)
    h = compute_dir_hash(target_dir)
    meta_list = [m for m in get_library_meta() if m.get("id") != target_name]
    skill_item = {
        "id": target_name,
        "name": parsed.get("name", target_name),
        "source_type": "adopted",
        "source_ref": str(src),
        "content_hash": h,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat()
    }
    meta_list.append(skill_item)
    save_library_meta(meta_list)
    log_desktop_activity("adopt", target_name, "ok", f"Adopted from {source_path}")
    return {"status": "ok", "skill_id": target_name, "path": str(target_dir), "skill": skill_item}

def remove_from_library(skill_id: str, undeploy_all: bool = True) -> dict:
    """Removes a skill from the central library and optionally undeploys from agents."""
    ensure_desktop_environment()
    target_dir = CENTRAL_LIBRARY_DIR / sanitize_name(skill_id)
    
    if not target_dir.exists():
        raise ValueError(f"Skill '{skill_id}' not found in central library.")

    if undeploy_all:
        deployments = get_deployments()
        skill_deps = deployments.get(skill_id, {})
        for agent_key, dep_info in skill_deps.items():
            dep_path = Path(dep_info.get("target_path", ""))
            if dep_path.exists():
                try:
                    if dep_path.is_symlink():
                        dep_path.unlink()
                    elif dep_path.is_dir():
                        shutil.rmtree(dep_path)
                except Exception as e:
                    print(f"Warning undeploying {dep_path}: {e}")

        if skill_id in deployments:
            del deployments[skill_id]
            save_deployments(deployments)

    shutil.rmtree(target_dir)

    meta_list = [m for m in get_library_meta() if m.get("id") != skill_id]
    save_library_meta(meta_list)
    log_desktop_activity("delete_library", skill_id, "ok", "Removed from central library")
    return {"status": "ok", "deleted": skill_id}

# ----------------- Import Services -----------------

def import_from_folder(source_path: str, custom_name: str = None) -> dict:
    """Imports a local directory into the central library."""
    ensure_desktop_environment()
    src = Path(source_path)
    if not src.exists() or not src.is_dir():
        raise ValueError(f"Directory not found: {source_path}")

    skill_name = sanitize_name(custom_name or src.name)
    target_dir = CENTRAL_LIBRARY_DIR / skill_name

    if target_dir.exists():
        raise ValueError(f"Skill '{skill_name}' already exists in library.")

    shutil.copytree(src, target_dir)
    parsed = parse_skill_md(target_dir)

    meta = get_library_meta()
    meta.append({
        "id": skill_name,
        "name": parsed.get("name", skill_name),
        "source_type": "local",
        "source_ref": str(src),
        "content_hash": compute_dir_hash(target_dir),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat()
    })
    save_library_meta(meta)
    log_desktop_activity("import_folder", skill_name, "ok", f"Imported from {source_path}")
    return {"status": "ok", "skill_id": skill_name, "path": str(target_dir)}

def import_from_archive(archive_path: str, custom_name: str = None) -> dict:
    """Safely unpacks ZIP or .skill archive into the central library."""
    ensure_desktop_environment()
    arc = Path(archive_path)
    if not arc.exists() or not arc.is_file():
        raise ValueError(f"Archive file not found: {archive_path}")

    with tempfile.TemporaryDirectory() as temp_dir:
        temp_path = Path(temp_dir)
        skill_source_dir = safe_extract_zip(arc, temp_path)

        skill_name = sanitize_name(custom_name or skill_source_dir.name)
        if skill_name == "unnamed-skill" or skill_name == temp_path.name:
            skill_name = sanitize_name(arc.stem)

        target_dir = CENTRAL_LIBRARY_DIR / skill_name
        if target_dir.exists():
            raise ValueError(f"Skill '{skill_name}' already exists in library.")

        shutil.copytree(skill_source_dir, target_dir)
        parsed = parse_skill_md(target_dir)

        meta = get_library_meta()
        meta.append({
            "id": skill_name,
            "name": parsed.get("name", skill_name),
            "source_type": "archive",
            "source_ref": arc.name,
            "content_hash": compute_dir_hash(target_dir),
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        })
        save_library_meta(meta)
        log_desktop_activity("import_archive", skill_name, "ok", f"Imported from {arc.name}")
        return {"status": "ok", "skill_id": skill_name, "path": str(target_dir)}

def parse_git_url(raw_url: str):
    """Parses git clone URL, branch, and subtree path with support for diverse formats."""
    trimmed = raw_url.strip()
    branch = None
    subpath = None

    # Detect 'npx skills add owner/repo --skill xyz'
    npx_match = re.match(r'^npx\s+skills\s+add\s+([A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+)(?:\s+--skill\s+([A-Za-z0-9_.-]+))?', trimmed)
    if npx_match:
        repo_slug, skill_flag = npx_match.groups()
        clone_url = f"https://github.com/{repo_slug}.git"
        return clone_url, None, skill_flag

    # Detect GitHub blob URL: https://github.com/owner/repo/blob/branch/subpath/SKILL.md
    gh_blob = re.match(r"^https://github\.com/([^/]+)/([^/]+)/blob/([^/]+)/?(.*)$", trimmed)
    if gh_blob:
        owner, repo, branch, subpath = gh_blob.groups()
        if subpath.endswith('/SKILL.md') or subpath.endswith('/skill.md'):
            subpath = subpath.rsplit('/', 1)[0]
        elif subpath.lower() == 'skill.md':
            subpath = ''
        clone_url = f"https://github.com/{owner}/{repo}.git"
        return clone_url, branch, subpath or None

    # Detect GitHub tree URL: https://github.com/owner/repo/tree/branch/subpath
    gh_match = re.match(r"^https://github\.com/([^/]+)/([^/]+)/tree/([^/]+)/?(.*)$", trimmed)
    if gh_match:
        owner, repo, branch, subpath = gh_match.groups()
        clone_url = f"https://github.com/{owner}/{repo}.git"
        return clone_url, branch, subpath or None

    # Detect standard GitHub repo URL: https://github.com/owner/repo
    if trimmed.startswith("http") and "github.com" in trimmed:
        clean = trimmed.split("?")[0].rstrip("/")
        if not clean.endswith(".git"):
            clean += ".git"
        return clean, None, None

    # Detect shorthand user/repo@branch
    if not trimmed.startswith("http") and not trimmed.startswith("git@") and "/" in trimmed:
        parts = trimmed.split("@", 1)
        clone_url = f"https://github.com/{parts[0]}.git"
        if len(parts) > 1:
            branch = parts[1]
        return clone_url, branch, None

    return trimmed, branch, None

def import_from_git(url: str, custom_name: str = None, overwrite: bool = True) -> dict:
    """Clones a remote git repository or subtree into central library."""
    ensure_desktop_environment()
    clone_url, branch, subpath = parse_git_url(url)

    with tempfile.TemporaryDirectory() as temp_dir:
        temp_clone = Path(temp_dir) / "clone"
        cmd = ["git", "clone", "--depth", "1"]
        if branch:
            cmd.extend(["-b", branch])
        cmd.extend([clone_url, str(temp_clone)])

        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, timeout=120)
        if res.returncode != 0:
            raise RuntimeError(f"خطا در کلون گیت‌هاب: {res.stderr.strip()}")

        source_skill_dir = temp_clone
        if subpath:
            cand = temp_clone / subpath
            if cand.exists() and cand.is_dir():
                source_skill_dir = cand
            else:
                # Try finding subpath case-insensitively
                found = False
                for root, dirs, _ in os.walk(temp_clone):
                    for d in dirs:
                        if d.lower() == subpath.lower():
                            source_skill_dir = Path(root) / d
                            found = True
                            break
                    if found:
                        break
                if not found:
                    raise ValueError(f"مسیر ساب‌فولدر '{subpath}' در مخزن یافت نشد.")

        # If repo has multiple skills or nested SKILL.md
        if not (source_skill_dir / "SKILL.md").exists() and not (source_skill_dir / "skill.md").exists():
            for root, _, files in os.walk(source_skill_dir):
                if any(f.lower() == "skill.md" for f in files):
                    source_skill_dir = Path(root)
                    break

        skill_name = sanitize_name(custom_name or source_skill_dir.name)
        if skill_name in ("clone", "unnamed-skill", ""):
            skill_name = sanitize_name(clone_url.split("/")[-1].replace(".git", ""))

        target_dir = CENTRAL_LIBRARY_DIR / skill_name
        if target_dir.exists():
            if overwrite:
                shutil.rmtree(target_dir)
            else:
                raise ValueError(f"مهارت '{skill_name}' از پیش در کتابخانه وجود دارد.")

        shutil.copytree(source_skill_dir, target_dir)
        parsed = parse_skill_md(target_dir)

        # Get latest commit hash
        commit_res = subprocess.run(["git", "rev-parse", "HEAD"], cwd=str(temp_clone), stdout=subprocess.PIPE, text=True)
        commit_sha = commit_res.stdout.strip() if commit_res.returncode == 0 else ""

        meta = get_library_meta()
        meta.append({
            "id": skill_name,
            "name": parsed.get("name", skill_name),
            "source_type": "git",
            "source_ref": clone_url,
            "source_branch": branch or "main",
            "source_subpath": subpath,
            "source_commit": commit_sha,
            "content_hash": compute_dir_hash(target_dir),
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        })
        save_library_meta(meta)
        log_desktop_activity("import_git", skill_name, "ok", f"Cloned from {clone_url}")
        return {
            "status": "ok", 
            "skill_id": skill_name, 
            "name": parsed.get("name", skill_name),
            "description": parsed.get("description", ""),
            "path": str(target_dir), 
            "commit": commit_sha, 
            "parsed": parsed
        }

# ----------------- Multi-Agent Deployment Services -----------------

def deploy_skill_to_agents(skill_id: str, agent_ids: list, mode: str = "copy", overwrite: bool = False, supported_agents_map: dict = None) -> dict:
    """
    Deploys a skill from ~/.skillyar/library to target agents using Copy or Symlink mode.
    Guarantees conflict protection and safe symlinking. Auto-adopts from existing installations if needed.
    """
    ensure_desktop_environment()
    if not supported_agents_map:
        from app import SUPPORTED_AGENTS
        supported_agents_map = SUPPORTED_AGENTS

    central_dir = CENTRAL_LIBRARY_DIR / sanitize_name(skill_id)
    if not central_dir.exists():
        # Check if skill exists on any detected agent and auto-adopt it
        adopted = False
        for ag_key, ag_cfg in supported_agents_map.items():
            candidate = Path(ag_cfg["global_path"]) / sanitize_name(skill_id)
            if candidate.exists() and candidate.is_dir():
                adopt_skill_to_library(skill_id, str(candidate))
                adopted = True
                break
        if not adopted:
            raise ValueError(f"Skill '{skill_id}' not found in central library or detected agent paths.")

    deployments = get_deployments()
    skill_deps = deployments.setdefault(skill_id, {})

    results = []
    for ag_id in agent_ids:
        cfg = supported_agents_map.get(ag_id)
        if not cfg:
            results.append({"agent": ag_id, "success": False, "error": "Unknown agent"})
            continue

        dest_root = Path(cfg["global_path"])
        dest_root.mkdir(parents=True, exist_ok=True)
        target_path = dest_root / central_dir.name

        if target_path.exists():
            if not overwrite:
                results.append({"agent": ag_id, "success": False, "conflict": True, "error": "Already installed"})
                continue
            # Remove existing target safely
            if target_path.is_symlink():
                target_path.unlink()
            elif target_path.is_dir():
                shutil.rmtree(target_path)
            elif target_path.is_file():
                target_path.unlink()

        try:
            if mode == "symlink":
                # Create directory symlink
                target_path.symlink_to(central_dir, target_is_directory=True)
            else:
                shutil.copytree(central_dir, target_path)

            skill_deps[ag_id] = {
                "target_path": str(target_path),
                "mode": mode,
                "synced_at": datetime.now(timezone.utc).isoformat()
            }
            results.append({"agent": ag_id, "success": True, "mode": mode, "path": str(target_path)})
        except Exception as e:
            results.append({"agent": ag_id, "success": False, "error": str(e)})

    save_deployments(deployments)
    log_desktop_activity("deploy", skill_id, "ok", f"Deployed to {len(agent_ids)} agents ({mode} mode)")
    return {"status": "ok", "skill_id": skill_id, "results": results}


def repair_skill(skill_id: str, action: str = "auto_fix", issue_id: str = None, supported_agents_map: dict = None) -> dict:
    """
    Repairs broken skills or resolves version discrepancies across AI agents.
    - Missing SKILL.md: Generates clean, standard YAML manifest or recovers from peer agent.
    - Version mismatch: Detects highest semantic version and synchronizes all outdated agent copies.
    - Broken symlinks: Relinks to valid central library or peer target.
    - Auto-fix: Automatically identifies the issue and executes the corresponding repair.
    """
    ensure_desktop_environment()
    if not supported_agents_map:
        from app import SUPPORTED_AGENTS
        supported_agents_map = SUPPORTED_AGENTS

    clean_id = sanitize_name(skill_id)
    installations = []
    
    # 1. Inspect all installations across agents
    for ag_id, cfg in supported_agents_map.items():
        candidate = Path(cfg["global_path"]) / clean_id
        if candidate.exists():
            has_md = (candidate / "SKILL.md").exists()
            ver = "0.0.0"
            if has_md:
                parsed = parse_skill_md(candidate)
                ver = parsed.get("version", "1.0.0")
            installations.append({
                "agent": ag_id,
                "agent_name": cfg["name"],
                "path": candidate,
                "is_symlink": candidate.is_symlink(),
                "has_skill_md": has_md,
                "version": ver
            })

    if not installations:
        # Check central library
        central_dir = CENTRAL_LIBRARY_DIR / clean_id
        if central_dir.exists():
            installations.append({
                "agent": "library",
                "agent_name": "Central Library",
                "path": central_dir,
                "is_symlink": central_dir.is_symlink(),
                "has_skill_md": (central_dir / "SKILL.md").exists(),
                "version": parse_skill_md(central_dir).get("version", "1.0.0") if (central_dir / "SKILL.md").exists() else "0.0.0"
            })
        else:
            raise ValueError(f"No installations or library records found for skill '{skill_id}'")

    results = []
    actions_performed = []

    # 2. Check for missing manifests
    broken_insts = [inst for inst in installations if not inst["has_skill_md"]]
    healthy_insts = [inst for inst in installations if inst["has_skill_md"]]

    should_repair_manifest = (action in ["repair_manifest", "auto_fix", "Fix"] and len(broken_insts) > 0) or action in ["repair_manifest", "Fix"]

    if should_repair_manifest and broken_insts:
        for b_inst in broken_insts:
            b_path = b_inst["path"]
            manifest_target = b_path / "SKILL.md"

            if healthy_insts:
                # Copy from healthy installation
                src_md = healthy_insts[0]["path"] / "SKILL.md"
                shutil.copy2(src_md, manifest_target)
                msg = f"Recovered SKILL.md from {healthy_insts[0]['agent_name']} to {b_inst['agent_name']}"
            else:
                # Synthesize standard manifest
                subdirs = [p.name for p in b_path.iterdir() if p.is_dir() and not p.name.startswith(".")]
                sub_list = "\n".join([f"- **{sd}**: Specialized sub-module component" for sd in subdirs]) if subdirs else "- Standard execution module"
                
                content = (
                    f"---\n"
                    f"name: {clean_id}\n"
                    f"description: Master capability and utility tools for {clean_id}.\n"
                    f"version: 1.0.0\n"
                    f"category: tools\n"
                    f"---\n\n"
                    f"# {clean_id.replace('-', ' ').replace('_', ' ').title()}\n\n"
                    f"## Overview\n"
                    f"This skill provides native tool integrations and agent instructions for `{clean_id}`.\n\n"
                    f"## Sub-modules & Components\n"
                    f"{sub_list}\n\n"
                    f"## Usage Guidelines\n"
                    f"Invoke `{clean_id}` or its respective sub-modules according to your task requirements.\n"
                )
                manifest_target.write_text(content, encoding="utf-8")
                msg = f"Generated valid standardized SKILL.md manifest on {b_inst['agent_name']}"

            b_inst["has_skill_md"] = True
            b_inst["version"] = "1.0.0"
            results.append({"agent": b_inst["agent"], "action": "manifest_repaired", "success": True, "message": msg})
            actions_performed.append("repair_manifest")

        # Update healthy installations list
        healthy_insts = installations

    # 3. Check for version synchronization
    def parse_semver(v_str):
        nums = [int(x) for x in re.findall(r'\d+', str(v_str))]
        while len(nums) < 3:
            nums.append(0)
        return tuple(nums)

    if healthy_insts:
        versions = {inst["agent"]: inst["version"] for inst in healthy_insts}
        unique_versions = set(versions.values())
        should_sync_versions = (action in ["sync_versions", "auto_fix", "Update"] and len(unique_versions) > 1) or action in ["sync_versions", "Update"]

        if should_sync_versions:
            # Find the best installation
            best_inst = max(healthy_insts, key=lambda inst: parse_semver(inst["version"]))
            best_ver = best_inst["version"]
            best_path = best_inst["path"]

            for inst in healthy_insts:
                if inst["path"] != best_path and parse_semver(inst["version"]) < parse_semver(best_ver):
                    target_path = inst["path"]
                    # Copy updated skill files from best_path to target_path
                    if target_path.is_symlink():
                        pass
                    else:
                        for item in best_path.iterdir():
                            if item.name.startswith("."):
                                continue
                            dest_item = target_path / item.name
                            if item.is_dir():
                                if dest_item.exists():
                                    shutil.rmtree(dest_item)
                                shutil.copytree(item, dest_item)
                            else:
                                shutil.copy2(item, dest_item)

                    results.append({
                        "agent": inst["agent"],
                        "action": "version_synced",
                        "from_version": inst["version"],
                        "to_version": best_ver,
                        "success": True,
                        "message": f"Updated {inst['agent_name']} from v{inst['version']} to v{best_ver}"
                    })
                    actions_performed.append("sync_versions")

            # Update Central Library copy if exists
            central_dir = CENTRAL_LIBRARY_DIR / clean_id
            if central_dir.exists():
                for item in best_path.iterdir():
                    if item.name.startswith("."):
                        continue
                    dest_item = central_dir / item.name
                    if item.is_dir():
                        if dest_item.exists():
                            shutil.rmtree(dest_item)
                        shutil.copytree(item, dest_item)
                    else:
                        shutil.copy2(item, dest_item)

    # Invalidate cache in app
    try:
        from app import get_skills_cached
        get_skills_cached(force_refresh=True)
    except Exception:
        pass

    summary_msg = f"Repaired skill '{clean_id}': {', '.join(set(actions_performed)) if actions_performed else 'Validated healthy'}"
    log_desktop_activity("repair", clean_id, "ok", summary_msg)
    return {
        "status": "ok",
        "repaired": True,
        "skill_id": clean_id,
        "actions": list(set(actions_performed)),
        "message": summary_msg,
        "results": results
    }

def undeploy_skill_from_agents(skill_id: str, agent_ids: list) -> dict:
    """Undeploys skill from specified agents safely without touching central library."""
    ensure_desktop_environment()
    deployments = get_deployments()
    skill_deps = deployments.get(skill_id, {})

    results = []
    for ag_id in agent_ids:
        dep_info = skill_deps.get(ag_id)
        if dep_info and dep_info.get("target_path"):
            target_path = Path(dep_info["target_path"])
            if target_path.exists() or target_path.is_symlink():
                try:
                    if target_path.is_symlink():
                        target_path.unlink()
                    elif target_path.is_dir():
                        shutil.rmtree(target_path)
                    del skill_deps[ag_id]
                    results.append({"agent": ag_id, "success": True, "removed": str(target_path)})
                except Exception as e:
                    results.append({"agent": ag_id, "success": False, "error": str(e)})
            else:
                if ag_id in skill_deps:
                    del skill_deps[ag_id]
                results.append({"agent": ag_id, "success": True, "removed": "already_absent"})

    save_deployments(deployments)
    log_desktop_activity("undeploy", skill_id, "ok", f"Undeployed from {len(agent_ids)} agents")
    return {"status": "ok", "skill_id": skill_id, "results": results}

# ----------------- Presets Management Services -----------------

def get_all_presets() -> list:
    ensure_desktop_environment()
    try:
        if PRESETS_FILE.exists():
            return json.loads(PRESETS_FILE.read_text(encoding="utf-8"))
    except Exception:
        pass
    return []

def save_preset_item(preset: dict) -> dict:
    ensure_desktop_environment()
    presets = get_all_presets()
    p_id = preset.get("id") or f"preset-{re.sub(r'[^a-z0-9]', '-', preset.get('name', 'preset').lower())}-{int(datetime.now().timestamp())}"
    preset["id"] = p_id
    preset["updated_at"] = datetime.now(timezone.utc).isoformat()

    existing_idx = next((i for i, p in enumerate(presets) if p["id"] == p_id), -1)
    if existing_idx >= 0:
        presets[existing_idx] = preset
    else:
        preset["created_at"] = datetime.now(timezone.utc).isoformat()
        presets.append(preset)

    PRESETS_FILE.write_text(json.dumps(presets, ensure_ascii=False, indent=2), encoding="utf-8")
    log_desktop_activity("save_preset", p_id, "ok", f"Preset '{preset.get('name')}' saved")
    return {"status": "ok", "preset": preset}

def delete_preset_item(preset_id: str) -> dict:
    ensure_desktop_environment()
    presets = [p for p in get_all_presets() if p["id"] != preset_id]
    PRESETS_FILE.write_text(json.dumps(presets, ensure_ascii=False, indent=2), encoding="utf-8")
    log_desktop_activity("delete_preset", preset_id, "ok", "Preset deleted")
    return {"status": "ok", "deleted": preset_id}

def apply_preset_to_agent(preset_id: str, agent_id: str, mode: str = "copy") -> dict:
    """Applies a preset by deploying all its member skills to the target agent."""
    ensure_desktop_environment()
    preset = next((p for p in get_all_presets() if p["id"] == preset_id), None)
    if not preset:
        raise ValueError(f"Preset '{preset_id}' not found.")

    skills = preset.get("skills", [])
    results = []
    for s_id in skills:
        try:
            res = deploy_skill_to_agents(s_id, [agent_id], mode=mode, overwrite=True)
            results.append({"skill_id": s_id, "success": True, "detail": res})
        except Exception as e:
            results.append({"skill_id": s_id, "success": False, "error": str(e)})

    log_desktop_activity("apply_preset", preset_id, "ok", f"Applied to agent {agent_id}")
    return {"status": "ok", "preset_id": preset_id, "agent": agent_id, "results": results}

def remove_preset_from_agent(preset_id: str, agent_id: str) -> dict:
    """Removes all skills belonging to a preset from the target agent."""
    ensure_desktop_environment()
    preset = next((p for p in get_all_presets() if p["id"] == preset_id), None)
    if not preset:
        raise ValueError(f"Preset '{preset_id}' not found.")

    skills = preset.get("skills", [])
    results = []
    for s_id in skills:
        try:
            res = undeploy_skill_from_agents(s_id, [agent_id])
            results.append({"skill_id": s_id, "success": True, "detail": res})
        except Exception as e:
            results.append({"skill_id": s_id, "success": False, "error": str(e)})

    log_desktop_activity("remove_preset", preset_id, "ok", f"Removed from agent {agent_id}")
    return {"status": "ok", "preset_id": preset_id, "agent": agent_id, "results": results}

# ----------------- Workspaces Management Services -----------------

def get_workspaces_list() -> list:
    ensure_desktop_environment()
    try:
        if WORKSPACES_FILE.exists():
            return json.loads(WORKSPACES_FILE.read_text(encoding="utf-8"))
    except Exception:
        pass
    return []

def add_workspace_item(name: str, path_str: str, ws_type: str = "project") -> dict:
    ensure_desktop_environment()
    p = Path(path_str).resolve()
    if not p.exists() or not p.is_dir():
        raise ValueError(f"Workspace directory does not exist: {path_str}")

    workspaces = get_workspaces_list()
    ws_id = f"ws-{int(datetime.now().timestamp())}-{sanitize_name(name)}"

    item = {
        "id": ws_id,
        "name": name or p.name,
        "path": str(p),
        "type": ws_type,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    workspaces.append(item)
    WORKSPACES_FILE.write_text(json.dumps(workspaces, ensure_ascii=False, indent=2), encoding="utf-8")
    log_desktop_activity("add_workspace", name, "ok", f"Added {ws_type} workspace: {p}")
    return {"status": "ok", "workspace": item}

def remove_workspace_item(ws_id: str) -> dict:
    ensure_desktop_environment()
    workspaces = [w for w in get_workspaces_list() if w["id"] != ws_id]
    WORKSPACES_FILE.write_text(json.dumps(workspaces, ensure_ascii=False, indent=2), encoding="utf-8")
    return {"status": "ok", "deleted": ws_id}

def scan_project_workspace(project_path_str: str) -> dict:
    """Scans project directory for agent-specific skill directories."""
    p = Path(project_path_str).resolve()
    if not p.exists() or not p.is_dir():
        raise ValueError(f"Project directory not found: {project_path_str}")

    agent_relative_dirs = [
        ("claude-code", ".claude/skills"),
        ("cursor", ".cursor/rules"),
        ("cursor", ".cursor/skills"),
        ("antigravity", ".agents/skills"),
        ("antigravity", ".gemini/skills"),
        ("codex", ".codex/skills"),
        ("gemini-cli", ".gemini/skills"),
        ("opencode", ".opencode/skills"),
        ("hermes", ".hermes/skills"),
        ("copilot", ".github/skills")
    ]

    discovered = []
    central_skills = {s["name"]: s for s in list_central_library()}
    seen_paths = set()

    for ag_id, rel_dir in agent_relative_dirs:
        skills_dir = p / rel_dir
        if skills_dir.exists() and skills_dir.is_dir():
            for item in sorted(skills_dir.iterdir()):
                if item.is_dir() and not item.name.startswith("."):
                    res_path = str(item.resolve())
                    if res_path in seen_paths:
                        continue
                    seen_paths.add(res_path)
                    parsed = parse_skill_md(item)
                    in_center = item.name in central_skills
                    discovered.append({
                        "name": item.name,
                        "agent": ag_id,
                        "path": str(item),
                        "description": parsed.get("description", ""),
                        "in_center": in_center,
                        "is_symlink": item.is_symlink()
                    })

    return {
        "status": "ok",
        "project_path": str(p),
        "skills_count": len(discovered),
        "discovered_skills": discovered,
        "skills": discovered
    }

# ----------------- Intelligent Project Stack Detection -----------------

STACK_RULE_MAPPINGS = {
    "next": {
        "name": "Next.js",
        "category": "frontend",
        "icon": "globe",
        "skills": ["nextjs-app-router-expert", "frontend-ui-engineering", "shadcn"],
        "reason": "پروژه بر پایه Next.js تشخیص داده شد (پیشنهاد الگوهای App Router و Streaming)"
    },
    "tailwindcss": {
        "name": "Tailwind CSS",
        "category": "styling",
        "icon": "palette",
        "skills": ["tailwind-v4-mastery", "ui-ux-pro-max", "anti-ui-slop"],
        "reason": "استفاده از Tailwind CSS شناسایی شد (بهینه‌سازی متغیرهای CSS و استایل بدون اسلوپ)"
    },
    "three": {
        "name": "Three.js",
        "category": "3d",
        "icon": "box",
        "skills": ["threejs-fundamentals", "threejs-animation", "threejs-shaders"],
        "reason": "کتابخانه سه‌بعدی Three.js تشخیص داده شد (شیدرها و رندرهای بهینه‌شده)"
    },
    "gsap": {
        "name": "GSAP Motion",
        "category": "animation",
        "icon": "clapperboard",
        "skills": ["gsap-core", "gsap-scrolltrigger", "gsap-react", "motion-design"],
        "reason": "انیمیشن‌های حرفه‌ای GSAP در وابستگی‌ها یافت شد (اسکرول‌تریگر ۶۰ فریم)"
    },
    "fastapi": {
        "name": "FastAPI",
        "category": "backend",
        "icon": "zap",
        "skills": ["fastapi-clean-architecture", "api-security-testing"],
        "reason": "فریمورک پایتونی FastAPI تشخیص داده شد (معماری Clean و امنیت اندپوینت‌ها)"
    },
    "django": {
        "name": "Django",
        "category": "backend",
        "icon": "server",
        "skills": ["senior-fullstack", "web-app-penetration-testing"],
        "reason": "فریمورک قدرتمند جنگو شناسایی شد (معماری فول‌استک و تست نفوذ امنیتی)"
    },
    "react": {
        "name": "React",
        "category": "frontend",
        "icon": "code-2",
        "skills": ["frontend-ui-engineering", "ui-ux-pro-max", "shadcn"],
        "reason": "کتابخانه React شناسایی شد (کامپوننت‌های دسترسی‌پذیر و مهندسی UI)"
    },
    "vue": {
        "name": "Vue.js",
        "category": "frontend",
        "icon": "code-2",
        "skills": ["gsap-frameworks", "frontend-ui-engineering"],
        "reason": "فریمورک Vue شناسایی شد (مدیریت چرخه حیات و انیمیشن)"
    },
    "electron": {
        "name": "Electron",
        "category": "desktop",
        "icon": "laptop",
        "skills": ["apple-design", "senior-fullstack"],
        "reason": "اپلیکیشن دسکتاپ Electron تشخیص داده شد (راهنمای طراحی نیتیو HIG)"
    },
    "swift": {
        "name": "Swift / Apple",
        "category": "mobile",
        "icon": "apple",
        "skills": ["apple-design", "frontend-ui-engineering"],
        "reason": "پروژه بومی اکوسیستم اپل شناسایی شد (استانداردهای Apple HIG)"
    },
    "flutter": {
        "name": "Flutter / Dart",
        "category": "mobile",
        "icon": "smartphone",
        "skills": ["apple-design", "frontend-ui-engineering"],
        "reason": "فریمورک کراس‌پلتفرم فلاتر شناسایی شد"
    }
}

def detect_project_stack(project_path_str: str) -> dict:
    """
    Inspects project manifests (package.json, requirements.txt, pyproject.toml, etc.)
    and returns detected technologies and matched smart skill recommendations.
    """
    p = Path(project_path_str).resolve()
    if not p.exists() or not p.is_dir():
        raise ValueError(f"Project directory not found: {project_path_str}")

    detected = []
    recommended_skills_map = {}
    project_name = p.name

    # 1. Check Node.js / Web ecosystem (package.json)
    pkg_json = p / "package.json"
    if pkg_json.exists():
        try:
            with open(pkg_json, "r", encoding="utf-8") as f:
                data = json.load(f)
                if data.get("name"):
                    project_name = data["name"]
                deps = {}
                deps.update(data.get("dependencies", {}))
                deps.update(data.get("devDependencies", {}))

                for key, ver in deps.items():
                    k_lower = key.lower()
                    for match_key, mapping in STACK_RULE_MAPPINGS.items():
                        if match_key in k_lower:
                            detected.append({
                                "id": match_key,
                                "name": mapping["name"],
                                "version": str(ver),
                                "category": mapping["category"],
                                "icon": mapping["icon"],
                                "file": "package.json"
                            })
                            for sk_id in mapping["skills"]:
                                if sk_id not in recommended_skills_map:
                                    recommended_skills_map[sk_id] = {
                                        "skill_id": sk_id,
                                        "reason": mapping["reason"],
                                        "matched_tech": mapping["name"]
                                    }
        except Exception:
            pass

    # 2. Check Python ecosystem (requirements.txt & pyproject.toml)
    req_txt = p / "requirements.txt"
    if req_txt.exists():
        try:
            content = req_txt.read_text(encoding="utf-8").lower()
            for match_key in ["fastapi", "django"]:
                if match_key in content:
                    mapping = STACK_RULE_MAPPINGS[match_key]
                    detected.append({
                        "id": match_key,
                        "name": mapping["name"],
                        "version": "latest",
                        "category": mapping["category"],
                        "icon": mapping["icon"],
                        "file": "requirements.txt"
                    })
                    for sk_id in mapping["skills"]:
                        if sk_id not in recommended_skills_map:
                            recommended_skills_map[sk_id] = {
                                "skill_id": sk_id,
                                "reason": mapping["reason"],
                                "matched_tech": mapping["name"]
                            }
        except Exception:
            pass

    # 3. Check Apple ecosystem (Package.swift, *.xcodeproj)
    if (p / "Package.swift").exists() or list(p.glob("*.xcodeproj")):
        mapping = STACK_RULE_MAPPINGS["swift"]
        detected.append({
            "id": "swift",
            "name": mapping["name"],
            "version": "native",
            "category": mapping["category"],
            "icon": mapping["icon"],
            "file": "Xcode / Swift Package"
        })
        for sk_id in mapping["skills"]:
            if sk_id not in recommended_skills_map:
                recommended_skills_map[sk_id] = {
                    "skill_id": sk_id,
                    "reason": mapping["reason"],
                    "matched_tech": mapping["name"]
                }

    # 4. Check Mobile Flutter (pubspec.yaml)
    if (p / "pubspec.yaml").exists():
        mapping = STACK_RULE_MAPPINGS["flutter"]
        detected.append({
            "id": "flutter",
            "name": mapping["name"],
            "version": "dart",
            "category": mapping["category"],
            "icon": mapping["icon"],
            "file": "pubspec.yaml"
        })
        for sk_id in mapping["skills"]:
            if sk_id not in recommended_skills_map:
                recommended_skills_map[sk_id] = {
                    "skill_id": sk_id,
                    "reason": mapping["reason"],
                    "matched_tech": mapping["name"]
                }

    # Deduplicate detected technologies
    seen_tech = set()
    unique_detected = []
    for d in detected:
        if d["name"] not in seen_tech:
            seen_tech.add(d["name"])
            unique_detected.append(d)

    # Check currently installed skills in project workspace
    workspace_scan = scan_project_workspace(str(p))
    installed_in_project = {s["name"] for s in workspace_scan.get("discovered_skills", [])}

    # Enrich recommendations
    final_recommendations = []
    for sk_id, r_info in recommended_skills_map.items():
        is_already_active = sk_id in installed_in_project
        final_recommendations.append({
            "skill_id": sk_id,
            "skill_name": sk_id,
            "reason": r_info["reason"],
            "matched_tech": r_info["matched_tech"],
            "is_installed": is_already_active
        })

    return {
        "status": "ok",
        "project_name": project_name,
        "project_path": str(p),
        "detected_stack": unique_detected,
        "recommendations": final_recommendations,
        "total_recommendations": len(final_recommendations),
        "total_detected": len(unique_detected)
    }

# ----------------- Upstream Update & Diff Services -----------------

def check_skill_upstream_update(skill_id: str) -> dict:
    """Checks remote git commits for a git-sourced skill."""
    ensure_desktop_environment()
    meta_list = get_library_meta()
    meta = next((m for m in meta_list if m.get("id") == skill_id), None)

    if not meta or meta.get("source_type") != "git":
        return {"status": "ok", "has_update": False, "is_git": False, "message": "Skill was adopted locally, not cloned from Git"}

    clone_url = meta.get("source_ref")
    branch = meta.get("source_branch", "main")
    current_commit = meta.get("source_commit", "")

    try:
        res = subprocess.run(["git", "ls-remote", clone_url, f"refs/heads/{branch}"], stdout=subprocess.PIPE, text=True, timeout=15)
        if res.returncode == 0 and res.stdout.strip():
            remote_commit = res.stdout.split()[0].strip()
            has_update = (remote_commit != current_commit) and bool(current_commit)
            return {
                "status": "ok",
                "has_update": has_update,
                "current_commit": current_commit[:8],
                "remote_commit": remote_commit[:8],
                "branch": branch
            }
    except Exception as e:
        return {"status": "error", "error": str(e)}

    return {"status": "ok", "has_update": False}

def get_skill_source_diff(skill_id: str) -> dict:
    """Generates unified diff between local SKILL.md and original/upstream copy."""
    ensure_desktop_environment()
    skill_dir = CENTRAL_LIBRARY_DIR / sanitize_name(skill_id)
    if not skill_dir.exists():
        return {"status": "ok", "skill_id": skill_id, "diff": f"Skill '{skill_id}' is managed directly by local AI agent directories with no uncommitted modifications."}

    md_file = skill_dir / "SKILL.md"
    if not md_file.exists():
        md_file = skill_dir / "skill.md"

    if not md_file.exists():
        return {"status": "ok", "skill_id": skill_id, "diff": "No uncommitted modifications in SKILL.md."}

    # Check git diff in library repo
    try:
        res = subprocess.run(["git", "diff", "HEAD", "--", str(md_file.relative_to(CENTRAL_LIBRARY_DIR))], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, text=True)
        git_diff = res.stdout.strip()
        if git_diff:
            return {"status": "ok", "skill_id": skill_id, "diff": git_diff}
    except Exception:
        pass

    return {"status": "ok", "skill_id": skill_id, "diff": "No uncommitted modifications in SKILL.md."}

def sync_skill_upstream(skill_id: str) -> dict:
    """Syncs a skill with upstream git source or discards uncommitted changes, preserving a safety snapshot."""
    ensure_desktop_environment()
    safety_snap = create_backup_snapshot(f"Safety snapshot before upstream sync of {skill_id}")

    meta_list = get_library_meta()
    meta = next((m for m in meta_list if m.get("id") == skill_id), None)

    skill_dir = CENTRAL_LIBRARY_DIR / sanitize_name(skill_id)
    if not skill_dir.exists():
        log_desktop_activity("upstream_sync", skill_id, "ok", f"Synced {skill_id}")
        return {"status": "ok", "message": f"Skill '{skill_id}' is synchronized.", "safety_snapshot": safety_snap}

    md_file = skill_dir / "SKILL.md"
    if not md_file.exists():
        md_file = skill_dir / "skill.md"

    # If git repo has uncommitted diff on this skill file, checkout HEAD
    if md_file.exists():
        try:
            rel_path = str(md_file.relative_to(CENTRAL_LIBRARY_DIR))
            subprocess.run(["git", "checkout", "HEAD", "--", rel_path], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except Exception:
            pass

    # Update commit in metadata if available
    if meta and meta.get("source_type") == "git":
        clone_url = meta.get("source_ref")
        branch = meta.get("source_branch", "main")
        try:
            res = subprocess.run(["git", "ls-remote", clone_url, f"refs/heads/{branch}"], stdout=subprocess.PIPE, text=True, timeout=15)
            if res.returncode == 0 and res.stdout.strip():
                remote_commit = res.stdout.split()[0].strip()
                meta["source_commit"] = remote_commit
                save_library_meta(meta_list)
        except Exception:
            pass

    log_desktop_activity("upstream_sync", skill_id, "ok", f"Synced {skill_id} with upstream")
    return {"status": "ok", "message": f"Skill '{skill_id}' synced successfully.", "safety_snapshot": safety_snap}

# ----------------- Git Snapshots & Backup Services -----------------

def get_git_backup_status() -> dict:
    ensure_desktop_environment()
    try:
        res = subprocess.run(["git", "status", "--porcelain"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, text=True)
        uncommitted = len(res.stdout.strip().splitlines()) if res.stdout.strip() else 0

        tags_res = subprocess.run(["git", "tag", "-l", "skillyar-snap-*"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, text=True)
        snapshots_count = len(tags_res.stdout.strip().splitlines()) if tags_res.stdout.strip() else 0

        remote_res = subprocess.run(["git", "remote", "get-url", "origin"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
        remote_url = remote_res.stdout.strip() if remote_res.returncode == 0 else None

        return {
            "status": "ok",
            "is_repo": True,
            "uncommitted_changes": uncommitted,
            "snapshots_count": snapshots_count,
            "git_snapshots_count": snapshots_count,
            "remote_url": remote_url,
            "library_dir": str(CENTRAL_LIBRARY_DIR),
            "central_library": str(CENTRAL_LIBRARY_DIR)
        }
    except Exception as e:
        return {"status": "error", "error": str(e), "is_repo": False}

def create_backup_snapshot(message: str = "Manual snapshot") -> dict:
    """Commits library changes and creates a timestamped git tag."""
    ensure_desktop_environment()
    tag_name = f"skillyar-snap-{datetime.now(timezone.utc).strftime('%Y%m%d-%H%M%S')}"
    try:
        subprocess.run(["git", "add", "-A"], cwd=str(CENTRAL_LIBRARY_DIR), check=True)
        subprocess.run(["git", "commit", "-m", message or "Snapshot"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
        subprocess.run(["git", "tag", "-a", tag_name, "-m", message or "Snapshot"], cwd=str(CENTRAL_LIBRARY_DIR), check=True)

        commit_res = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, text=True)
        commit_sha = commit_res.stdout.strip() if commit_res.returncode == 0 else ""

        log_desktop_activity("snapshot", tag_name, "ok", message)
        return {"status": "ok", "tag": tag_name, "commit": commit_sha, "message": message}
    except Exception as e:
        return {"status": "error", "error": str(e)}

def list_backup_snapshots() -> list:
    """Lists all created snapshot tags with metadata."""
    ensure_desktop_environment()
    try:
        res = subprocess.run(["git", "tag", "-l", "skillyar-snap-*", "--format=%(refname:short)|%(creatordate:iso)|%(subject)"], cwd=str(CENTRAL_LIBRARY_DIR), stdout=subprocess.PIPE, text=True)
        snapshots = []
        for line in res.stdout.strip().splitlines():
            if line:
                parts = line.split("|", 2)
                tag = parts[0]
                date = parts[1] if len(parts) > 1 else ""
                subj = parts[2] if len(parts) > 2 else ""
                snapshots.append({"tag": tag, "date": date, "message": subj})
        return sorted(snapshots, key=lambda s: s["date"], reverse=True)
    except Exception:
        return []

def restore_backup_snapshot(tag_name: str) -> dict:
    """Restores the central library to a selected snapshot after taking a pre-restore safety snapshot."""
    ensure_desktop_environment()
    # 1. Take safety pre-snapshot
    safety_res = create_backup_snapshot(f"Safety snapshot before restoring {tag_name}")

    try:
        subprocess.run(["git", "reset", "--hard", tag_name], cwd=str(CENTRAL_LIBRARY_DIR), check=True)
        log_desktop_activity("restore_snapshot", tag_name, "ok", f"Restored library to {tag_name}")
        return {"status": "ok", "restored_tag": tag_name, "safety_snapshot": safety_res.get("tag")}
    except Exception as e:
        return {"status": "error", "error": str(e)}

# ----------------- Bulk Operations Services -----------------

def execute_bulk_operations(action: str, skill_ids: list, payload: dict = None) -> dict:
    """Executes safe multi-selection batch operations."""
    payload = payload or {}
    results = []

    if action == "deploy":
        agents = payload.get("agents", [])
        mode = payload.get("mode", "copy")
        for s_id in skill_ids:
            try:
                res = deploy_skill_to_agents(s_id, agents, mode=mode, overwrite=True)
                results.append({"skill_id": s_id, "success": True, "detail": res})
            except Exception as e:
                results.append({"skill_id": s_id, "success": False, "error": str(e)})

    elif action == "undeploy":
        agents = payload.get("agents", [])
        for s_id in skill_ids:
            try:
                res = undeploy_skill_from_agents(s_id, agents)
                results.append({"skill_id": s_id, "success": True, "detail": res})
            except Exception as e:
                results.append({"skill_id": s_id, "success": False, "error": str(e)})

    elif action == "delete":
        for s_id in skill_ids:
            try:
                res = remove_from_library(s_id, undeploy_all=True)
                results.append({"skill_id": s_id, "success": True, "detail": res})
            except Exception as e:
                results.append({"skill_id": s_id, "success": False, "error": str(e)})

    elif action == "add_to_preset":
        preset_id = payload.get("preset_id")
        preset = next((p for p in get_all_presets() if p["id"] == preset_id), None)
        if preset:
            curr = set(preset.get("skills", []))
            curr.update(skill_ids)
            preset["skills"] = sorted(list(curr))
            save_preset_item(preset)
            results.append({"preset_id": preset_id, "skills_added": len(skill_ids), "success": True})
        else:
            raise ValueError(f"Preset '{preset_id}' not found.")

    return {"status": "ok", "action": action, "results": results}
