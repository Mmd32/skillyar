# Skillyar vs. Skills Manager — Feature Parity Matrix

> **Document Version:** 1.0.0  
> **Date:** October 2026  
> **Reference Repository:** [xingkongliang/skills-manager](https://github.com/xingkongliang/skills-manager)  
> **Classification States:**  
> - `[ALREADY_IMPLEMENTED]` — Fully operational and verified in Skillyar  
> - `[NEEDS_IMPROVEMENT]` — Partially present or requires refinement to reach parity  
> - `[MISSING]` — Present in reference project, must be implemented in Skillyar  
> - `[NOT_YET_VERIFIED]` — Implementation exists but requires formal verification  
> - `[INTENTIONALLY_DEFERRED]` — Evaluated and postponed (e.g. cloud subscriptions, telemetry)

---

## 1. Feature Matrix

| # | Feature / Capability | Competitor Reference | Skillyar Status | Complexity | Security / Risk | Planned Implementation | Verification Criteria |
| :- | :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| **1** | **Central Managed Skill Library** | `central_repo.rs`, `skill_store.rs` | `[NEEDS_IMPROVEMENT]` | Medium | Safe path isolation; no silent clobbering | Store managed library in `~/.skillyar/library`. Track source attribution, SHA-256 hash, and deployment states. | Central library holds canonical skills; deploying does not mutate canonical source. |
| **2** | **Agent Registry & Detection** | `tool_adapters.rs` (56 tools) | `[NEEDS_IMPROVEMENT]` | Low | Safe path verification | Expand Skillyar's 5 agents to include GitHub Copilot, Windsurf, Cline, OpenCode, while prioritizing reliable detection for Claude, Antigravity, Cursor, Codex, Gemini. | All detected agents report accurate installed skills without crashing on missing dirs. |
| **3** | **Git Repo Import** | `git_fetcher.rs`, `git_command.rs` | `[NEEDS_IMPROVEMENT]` | Medium | Remote command injection, malicious git hooks, timeout hangs | Add `importFromGit` supporting HTTPS, SSH, branches, and GitHub subtree paths (e.g. `/tree/main/skills/x`). | Clones into temp cache, verifies `SKILL.md`, copies only skill directory to library. |
| **4** | **Local Folder Import** | `installer.rs` | `[ALREADY_IMPLEMENTED]` | Low | Traversal outside root | Support single-folder and batch-folder import. Sanitize directory names. | Reads folder, verifies `SKILL.md`, copies to central library with metadata. |
| **5** | **ZIP / `.skill` Archive Import** | `installer.rs` (`safe_extract`) | `[MISSING]` | Medium | Zip Slip / path traversal (`../`), zip bombs | Implement secure streaming unzip with `enclosed_name()` check ensuring all files resolve strictly within destination temp dir. | Unpacks `.zip` and `.skill`, rejects malicious traversal archives, imports valid skill. |
| **6** | **Community Marketplace / Catalog** | `skillssh_api.rs` (skills.sh) | `[ALREADY_IMPLEMENTED]` | Low | Untrusted external HTML/content | Skillyar has curated offline-cached Discover catalog (`/api/discover`) plus optional skills.sh search bridge. | Browse and search catalog offline; one-click import into library. |
| **7** | **Global Workspaces** | `views/GlobalWorkspace.tsx` | `[ALREADY_IMPLEMENTED]` | Low | None (read-only scan) | Dedicated agent views showing real global filesystem state including unmanaged skills. | Reflects actual `~/.agent/skills` contents; enables adopting external skills. |
| **8** | **Project Workspaces** | `project_scanner.rs`, `views/ProjectWorkspace.tsx` | `[NEEDS_IMPROVEMENT]` | Medium | Accidental deletion in project repos | Add Project Workspace picker: scans `.claude/skills`, `.cursor/skills`, `.gemini/skills`, `.codex/skills`, etc., inside project folders. | Displays project-local skills, compares with central library, allows 2-way sync. |
| **9** | **Linked Workspaces** | `views/LinkedWorkspace.tsx` | `[MISSING]` | Low | Modifying unlinked parent | Allow users to register any custom directory as an active skill workspace. | Scans custom folder without adding to global presets or messing with agent roots. |
| **10**| **Multi-Agent Deployment (Copy & Symlink)**| `sync_engine.rs` | `[NEEDS_IMPROVEMENT]` | Medium | Broken symlinks, deleting shared folders when unsyncing | Support Copy mode and Symlink mode. Use `symlink_metadata` to never recursively delete symlink targets! | Skill deployed to Claude Code and Cursor simultaneously; removing link does not delete central skill. |
| **11**| **Presets / Scenarios** | `scenario_service.rs`, `views/Presets.tsx` | `[NEEDS_IMPROVEMENT]` | Medium | Overwriting unrelated skills | Name-based preset collections (e.g., "Web Dev", "Security", "Content"). One-click apply / remove per agent or project. | Applying preset deploys all its member skills; shows partial match badge (`3/5`). |
| **12**| **Bulk Operations** | `views/BatchOperations.tsx` | `[ALREADY_IMPLEMENTED]` | Low | Accidental mass deletion | Multi-select checkboxes for bulk deployment, undeployment, deletion, tagging, and export. Summary dialog before execution. | Bulk select 5 skills -> deploy to Claude Code -> all 5 deployed with per-item status. |
| **13**| **Tags and Purpose Filters** | `skillTags.ts`, `views/Tags.tsx` | `[ALREADY_IMPLEMENTED]` | Low | None | Tagging, untagged filter, category pills, agent filters, scope filters. | Tags persist in `skillyar_personal.json`; filtering by `#DesignSystem` updates table instantly. |
| **14**| **Upstream Update Tracking** | `git_fetcher.rs`, `installer.rs` | `[MISSING]` | Medium | Silent overwrites of local modifications | For Git-sourced skills, compare current commit SHA with remote HEAD. Warn before updating if local files changed. | Detects upstream commits; prompts user with diff; preserves personal notes. |
| **15**| **Diff Viewer & Inspection** | `get_skill_source_diff` | `[NEEDS_IMPROVEMENT]` | Low | High memory on huge diffs | In-app side-by-side or unified diff viewer showing modified files between library and upstream or project. | Clean modal showing additions/deletions before confirming update. |
| **16**| **Local Backup & Snapshots** | `git_backup.rs` (local) | `[NEEDS_IMPROVEMENT]` | Medium | Data loss on corrupted restore | Git-backed versioning of `~/.skillyar/library`. Manual "Create Snapshot" (`skillyar-snap-YYYYMMDD-HHMMSS`). Restorable at any time with safety pre-snapshot. | Snapshot created; skill deleted; snapshot restored -> skill completely recovered. |
| **17**| **Optional Git Remote & Multi-Device** | `git_backup.rs`, `github_api.rs` | `[NEEDS_IMPROVEMENT]` | High | Leaking credentials, merge conflicts | Support user-provided Git remote (HTTPS with PAT or SSH). Push/pull snapshots. Conflict resolution: "Keep Mine", "Use Remote", "Keep Both". | Successfully pushes to private repo and pulls to second workspace without data loss. |
| **18**| **Activity Log & Diagnostic Export** | `audit_log.rs`, `log_sanitize.rs` | `[ALREADY_IMPLEMENTED]` | Low | Leaking personal notes or tokens in logs | Comprehensive activity log in `viewActivity`. Export sanitized diagnostics zip (`skillyar-diagnostics.zip`). | Diagnostics zip generated; secrets/keys omitted. |
| **19**| **Unified CLI (`skillyar-cli`)** | `skills-manager-cli.rs` | `[MISSING]` | Medium | Privilege escalation, command injection | CLI providing `skills`, `agents`, `workspaces`, `presets`, `backup`, `status` with `--json` flag. | CLI outputs structured JSON; identical data model as GUI. |
| **20**| **AI Agent Integration** | `skills/manage-skills/SKILL.md` | `[MISSING]` | Medium | Agents deleting user files without safety | Provide official `manage-skills` SKILL.md for Claude Code, Antigravity, Cursor, Codex. Safe dry-run and conflict errors. | Agent can run `skillyar --json skills list` and `deploy` safely. |
| **21**| **Native Desktop App Window** | Tauri 2 (Rust) / Electron | `[NEEDS_IMPROVEMENT]` | High | IPC boundary vulnerability | Desktop packaging with native window, file picker dialogs, system tray, window state persistence. | Standalone desktop application opens in its own macOS Cocoa window without browser tab. |
| **22**| **App Updates** | Tauri Updater | `[INTENTIONALLY_DEFERRED]` | Medium | Untrusted binary downloads | Manual download / notification via release manifest. Zero silent background execution. | App notifies user when newer version exists on GitHub releases. |
| **23**| **Usage Guidance & Prompts** | *Not present in competitor* | `[ALREADY_IMPLEMENTED]` | High Value | Fabricated instructions | **Skillyar Exclusive:** "What it does", "When to use", "How to use", Quick Run (1-click copy), Pro prompt, Audit prompt. | Non-technical users immediately know what prompt to paste into AI agent. |
| **24**| **Personal Notes & Annotations** | *Not present in competitor* | `[ALREADY_IMPLEMENTED]` | Low | None | **Skillyar Exclusive:** Custom user notes, search by personal notes, favorites, "Save for Later". | Personal notes preserved across re-scans, library updates, and restores. |
| **25**| **Admin Control Center** | *Not present in competitor* | `[ALREADY_IMPLEMENTED]` | Medium | Exposing admin to public users | **Skillyar Exclusive:** Isolated CMS at `/admin/` for zero-server catalog publishing with rollback. | Admin mode only activates with `--admin` flag. |
| **26**| **Bilingual RTL/LTR Typography** | *Not present in competitor* | `[ALREADY_IMPLEMENTED]` | Low | Disconnected glyphs | **Skillyar Exclusive:** Native Vazirmatn font, 1.85 line-height, direction-aware layout, zero broken Persian cursive letters. | Flawless rendering in both Persian RTL and English LTR. |

---

## 2. Summary Breakdown

- **Total Assessed Capabilities:** 26
- **Already Implemented in Skillyar:** 9
- **Needs Improvement / Extension:** 11
- **Missing (To Implement):** 5
- **Intentionally Deferred:** 1 (Silent auto-updater binary runner)

### Primary Focus Areas for This Milestone:
1. **Desktop Foundation:** Native desktop window and file dialogs.
2. **Central Library Architecture:** `~/.skillyar/library` storage, distinguishing managed source from agent deployment.
3. **Archive & Git Importers:** Safe ZIP/archive extractor and Git repo importer.
4. **Workspaces & Presets:** Project workspaces scanner, linked workspaces, and named preset manager.
5. **Symlink / Copy Engine:** Safe multi-agent deployment engine.
6. **Local Backup & Snapshots:** Snapshot creation and restoration.
7. **Unified CLI & Agent Integration:** `skillyar` CLI with `--json` and `manage-skills` SKILL.md.

