# Commercial Decisions Register: SkillYar
**Document Version:** 1.0.0  
**Status:** Active Working Document  
**Maintained By:** Chief Product Officer & SaaS Business Architect

---

## Purpose
This document records key commercial, financial, operational, and legal decisions required before launching SkillYar commercially. Each decision defines the context, evaluated options, recommended default, and the current approval status.

---

## Decision Matrix

### DEC-001: Target Operating Systems for Initial Launch
- **Status:** APPROVED (Phase 1)
- **Options Considered:**
  1. macOS only (Apple Silicon & Intel)
  2. macOS + Windows 11
  3. macOS + Windows 11 + Linux (Ubuntu/Debian)
- **Decision & Rationale:** Launch initial commercial release on **macOS (Apple Silicon & Intel)** first, where 82% of Claude Code and Antigravity developers operate. Windows 11 support follows in P1 release.
- **Impact:** Minimizes code signing complexity and Gatekeeper notarization overhead in the initial launch cycle.

---

### DEC-002: Primary Monetization Model
- **Status:** PROPOSED (Awaiting Merchant Approval)
- **Options Considered:**
  - **Model A:** Pure Subscription ($12/mo or $99/yr)
  - **Model B:** One-Time Purchase ($49 perpetual license with 1 year of updates)
  - **Model C (Recommended):** **Freemium Hybrid with Perpetual Option:**
    - *Free Tier:* Up to 5 active skills, 1 connected agent, basic scanner (Perpetual, no card required).
    - *Pro License ($39 one-time or $5/month):* Unlimited skills, 5 AI agents, Universal Translator, Cloud Gist backup, automated security audit.
    - *Team License ($199/yr):* 5 seats, centralized shared skill bundle sync.
- **Rationale:** Developer tools face high resistance to pure mandatory subscriptions. A developer-friendly perpetual license with optional cloud backup and team sharing maximizes early adoption and positive community reception.
- **Configurability:** All plan thresholds are controlled dynamically via the centralized Entitlement Engine (`src/entitlements.ts`), avoiding hardcoded paywalls.

---

### DEC-003: Payment Gateway & Merchant of Record (MoR)
- **Status:** PENDING BUSINESS REGISTRATION
- **Options Considered:**
  1. **Lemon Squeezy / Paddle (Merchant of Record):** Handles global sales tax, VAT, EU OSS, and compliance automatically.
  2. **Stripe (Direct Merchant):** Requires dedicated legal entity, local tax registrations in EU/US states.
  3. **Domestic / Alternative Gateway:** Dependent on legal incorporation jurisdiction.
- **Recommendation:** Implement a **Provider-Agnostic Payment Abstraction Layer** (`src/payments/`) with native adapter support for:
  - Lemon Squeezy (MoR default)
  - Stripe Checkout & Webhooks
  - Local/Custom provider adapter
- **Safeguard:** No live payment keys are embedded in client binaries; webhook signatures are cryptographically verified via HMAC-SHA256.

---

### DEC-004: Licensing Architecture & Offline Validation
- **Status:** APPROVED & IMPLEMENTED
- **Options Considered:**
  1. Cloud-only API verification (Requires permanent internet access)
  2. Proprietary hardware dongle/serial
  3. **Asymmetric Ed25519 Cryptographic Verification (Implemented):**
- **Decision:** Use zero-network Ed25519 cryptographic signatures.
- **Policy:**
  - License payload contains email, tier, issue timestamp, expiration (or null for lifetime), and feature bitmask.
  - Verification is performed client-side using the embedded Public Key via standard Web Crypto API.
  - Zero telemetry lockout during internet loss or plane travel.
  - Optional periodic background online heartbeat check (every 30 days) with a 14-day graceful offline fallback.

---

### DEC-005: User Identity (Account-based vs License-Key-based)
- **Status:** APPROVED
- **Decision:** **License-Key-First Architecture**.
- **Rationale:** Developer productivity tools should not force mandatory user accounts, password management, or third-party OAuth logins for local desktop utilities. Users receive an Ed25519-signed key upon checkout and paste it into Settings → License to unlock Pro capabilities immediately.

---

### DEC-006: Telemetry & Privacy Policy
- **Status:** APPROVED
- **Policy:**
  - **Strict Local Privacy:** User skill files, system directory paths, custom prompts, and project source code NEVER leave the local machine.
  - **Zero Third-Party Ad Pixels:** No Meta Pixel or Google Analytics inside the desktop application.
  - **Optional Anonymized Telemetry:** Users can toggle telemetry on/off in Settings. When enabled, only scrubbed event counts (e.g. `skill_installed`, `scan_completed`) are collected.

---

### DEC-007: Distribution & Packaging Framework
- **Status:** PROPOSED (Staged)
- **Current State:** Python 3 daemon serving local HTML5/JS app on `localhost:4949`.
- **Packaging Roadmap:**
  - *Stage 1 (Immediate Beta):* Standalone universal binary bundle via PyInstaller / pywebview for macOS DMG.
  - *Stage 2 (Scale):* Lightweight Tauri wrapper communicating with Python core via IPC.
