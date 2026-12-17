# Skillyar — Data Migration Strategy & Safety Architecture

> **Document Version:** 1.0.0  
> **Date:** October 2026  
> **Authors:** Principal Software Architect, Database & Storage Engineer  

---

## 1. Objectives & Guarantees

As Skillyar transitions into a desktop application with a Central Skill Library (`~/.skillyar/library`), users with existing installed skills and metadata must experience zero data loss.

### Non-Negotiable Safety Rules:
1. **Never Destroy Unmanaged Data:** Pre-existing skills installed in `~/.gemini/config/skills`, `~/.claude/skills`, `~/.cursor/skills`, etc., remain untouched.
2. **Automatic Safety Backup:** Before executing any migration step, a timestamped backup of all current data files (`skillyar_personal.json`, `admin-data/`, etc.) is archived to `~/.skillyar/backups/pre-migration-<timestamp>/`.
3. **Idempotence:** Migration routines can be executed multiple times without creating duplicate records or overwriting user customizations.
4. **Preservation of Annotations:** All personal notes, user tags, favorite flags, and "Save for Later" entries must seamlessly link to the new central library identifiers.

---

## 2. Current State vs. Target State Mapping

| Data Entity | Current Storage Location | Target Storage Location | Migration Logic |
| :--- | :--- | :--- | :--- |
| **Personal Notes & Tags** | `skillyar_personal.json` (working dir) | `~/.skillyar/data/personal.json` | Migrate existing records. Map skill keys by exact name or normalized slug. |
| **Favorites & Save Later** | `skillyar_personal.json` | `~/.skillyar/data/personal.json` | Copy list directly; ensure zero missing entries. |
| **Detected Installed Skills** | Directly inside agent directories | Central Library `~/.skillyar/library/` | Provide explicit "Adopt into Library" flow. Do not forcefully copy all detected skills unless requested by user. |
| **Presets / Workspaces** | In-memory / `src/workspaceManager.ts` | `~/.skillyar/data/presets.json`, `~/.skillyar/data/workspaces.json` | Export existing workspace snapshots into standard preset format. |
| **Admin Control Center Drafts** | `admin-data/drafts/*.json` | `admin-data/drafts/*.json` (Preserved in app data) | Retained intact. Backed up before any schema change. |
| **Public Manifest & Announcements** | `public-data/` | `public-data/` | Retained intact. Cached copies stored in `~/.skillyar/cache/catalog/`. |

---

## 3. Migration Pipeline Steps

```mermaid
flowchart TD
    A["Startup Check: Check ~/.skillyar/version"] --> B{"Is Version < 2.0.0?"}
    B -- No --> C["Proceed to Normal Desktop Launch"]
    B -- Yes --> D["Create Safety Snapshot in ~/.skillyar/backups/"]
    D --> E["Migrate personal.json (Notes, Tags, Favorites)"]
    E --> F["Initialize Central Library Directory (~/.skillyar/library)"]
    F --> G["Register Detected Agent Deployments in deployments.json"]
    G --> H["Verify Data Integrity & Record Migration Audit Log"]
    H --> I["Update ~/.skillyar/version to 2.0.0"]
    I --> C
```

---

## 4. Rollback & Recovery Mechanism

If any migration step throws an unhandled exception:
1. The error is logged with stack trace to `~/.skillyar/logs/migration-error.log`.
2. The target data directory `~/.skillyar/data/` is restored from the safety backup.
3. The application falls back to safe read-only mode using existing data files.
4. An actionable message is presented to the user with the exact error details.

