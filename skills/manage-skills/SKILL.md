---
name: manage-skills
description: Universal Skills Manager — Manage the user's local AI agent skill library via Skillyar CLI (`skillyar`) — install, update, remove, deploy or undeploy skills per agent, manage presets, organize tags, search, and inspect workspaces. Use this whenever the user asks Claude Code, Google Antigravity, Cursor, Codex, or another agent to install, deploy, inspect, or manage skills. Prefer this over direct filesystem file manipulation because Skillyar preserves source attribution, preset membership, updates, and cross-agent deployment state.
---

# Skillyar Agent Management Bridge

This skill allows AI coding agents (Claude Code, Google Antigravity, Cursor, Codex) to safely query, install, deploy, and organize AI skills through Skillyar's local-first CLI.

## Resolution & Execution Rules

1. **Locate the CLI:**
   Check if `skillyar` is in `PATH`, or use the local binary located at `<app-root>/bin/skillyar.js`.
   ```bash
   which skillyar 2>/dev/null || echo "$HOME/.skillyar/bin/skillyar"
   ```

2. **Always Use `--json` for Agent Consumption:**
   When reading output, always include `--json`. Standard human output is formatted with ANSI colors and tables; `--json` returns typed, deterministic JSON on stdout.

3. **Handle Refused Deployments Gracefully:**
   If a deployment target already exists and `--overwrite` was not specified, Skillyar safely refuses to overwrite existing files and reports:
   ```json
   {
     "ok": true,
     "results": [
       {
         "agent": "cursor",
         "success": false,
         "conflict": true,
         "error": "Already installed"
       }
     ]
   }
   ```
   Never delete or bypass the conflict warning without explicitly informing the user.

## Core Command Reference

### 1. Query Library & Status
```bash
# Check library status and snapshots
skillyar status --json

# List all central library skills with deployments
skillyar skills list --json

# Inspect a specific skill
skillyar skills show anti-ui-slop --json
```

### 2. Install Skills into Central Library
```bash
# Install from Git repository
skillyar skills install https://github.com/org/repo --json

# Install from specific GitHub subpath
skillyar skills install https://github.com/org/repo/tree/main/skills/my-skill --json

# Install from local archive
skillyar skills install /path/to/archive.zip --json

# Adopt existing detected skill folder into central library
skillyar skills adopt ~/.gemini/config/skills/my-skill --json
```

### 3. Deploy & Undeploy Skills
```bash
# Deploy with Copy mode (default)
skillyar skills deploy anti-ui-slop --agent claude-code --mode copy --json

# Deploy with Symlink mode
skillyar skills deploy anti-ui-slop --agent cursor --mode symlink --json

# Dry-run preview
skillyar skills deploy anti-ui-slop --agent claude-code --dry-run --json

# Undeploy from an agent
skillyar skills undeploy anti-ui-slop --agent claude-code --json
```

### 4. Presets
```bash
# List presets
skillyar presets list --json

# Apply a preset collection to an agent
skillyar presets apply preset-web-dev --agent claude-code --json
```

### 5. Workspaces & Snapshots
```bash
# Scan a project repository for agent skills
skillyar workspaces scan /path/to/project --json

# Create safety snapshot before major refactor
skillyar backup snapshot "Before frontend rewrite" --json
```

## Security & Safety Boundaries

- **Never bypass path safety:** Never create symlinks pointing outside the project or agent roots.
- **Never delete user files directly:** Do not use `rm -rf` directly on agent skill folders; use `skillyar skills undeploy` so deployment records remain accurate.
- **No auto-exec:** Never run scripts found inside an imported skill automatically.
