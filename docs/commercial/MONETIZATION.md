# Monetization Strategy & Entitlement Model: SkillYar
**Document Version:** 1.0.0  
**Author:** SaaS Business Architect & Chief Product Officer

---

## 1. Business Model Evaluation Matrix

| Criterion | Model A: One-Time ($39) | Model B: Subscription ($6/mo) | Model C: Freemium Hybrid (Recommended) | Model D: Team / Org ($199/yr) |
|---|---|---|---|---|
| **User Willingness to Pay** | ⭐⭐⭐⭐⭐ Very High (Devs love lifetime) | ⭐⭐⭐ Medium (Subscription fatigue) | ⭐⭐⭐⭐⭐ Highest adoption | ⭐⭐⭐⭐ High for dev teams |
| **Operating Cost Alignment** | ⭐⭐⭐⭐⭐ Excellent (Desktop app = zero server load) | ⭐⭐⭐ Poor (Requires costly ongoing SaaS infrastructure) | ⭐⭐⭐⭐⭐ Excellent | ⭐⭐⭐⭐⭐ Excellent |
| **Offline Desktop Usability** | ⭐⭐⭐⭐⭐ Native Ed25519 offline validation | ⭐⭐ Requires periodic online re-auth | ⭐⭐⭐⭐⭐ Native offline validation | ⭐⭐⭐⭐ Periodic group sync |
| **Acquisition Friction** | ⭐⭐⭐ Medium | ⭐⭐ High (Credit card upfront) | ⭐⭐⭐⭐⭐ Lowest (Free download) | ⭐⭐⭐ High |
| **Competitive Advantage** | ⭐⭐⭐⭐⭐ Strong differentiator vs SaaS tools | ⭐⭐ Generic SaaS pattern | ⭐⭐⭐⭐⭐ "Pay once, own your workflow" | ⭐⭐⭐⭐ Great for agencies |

---

## 2. Recommended Strategy: Developer-First Freemium Hybrid

SkillYar adopts a **Freemium Hybrid with Perpetual Pro Option**:

### Tier 1 — Free Community Edition ($0 / Forever)
- **Target:** Individual developers experimenting with AI coding agents.
- **Entitlements:**
  - Up to 10 active local skills.
  - 2 connected AI coding platforms (e.g. Claude Code + Google Antigravity).
  - Full local file inspector and metadata viewing.
  - Manual skill creation and installation.
  - 1 local Project Workspace.
  - Standard AST parsing and validation.

### Tier 2 — Professional Edition ($39 One-Time Perpetual or $5/month)
- **Target:** Power developers using multiple agents across production repos.
- **Entitlements:**
  - **Unlimited active skills.**
  - **Unlimited connected AI platforms** (Claude Code, Antigravity, Cursor, Codex, Gemini CLI).
  - **Universal Skill Translator:** Bidirectional compilation between agents with automatic syntax conversion.
  - **Security & Vulnerability Audit:** Shell script risk scoring, malicious network call detection, and permission checks.
  - **Unlimited Project Workspaces & Profiles:** Instant snapshot switching for monorepos.
  - **Cloud Backup & GitHub Gist Sync:** Encrypted backup of skill sets to private Gists.
  - **1 Year of Major Updates** (Perpetual license continues working indefinitely).

### Tier 3 — Team & Studio Edition ($199/year for 5 seats)
- **Target:** Engineering teams and agencies standardizing AI agent skills.
- **Entitlements:**
  - All Pro features for 5 team seats.
  - Centralized `.skillyar` team bundle registry.
  - Team-wide license activation key.
  - Priority support and direct developer channel.

---

## 3. Centralized Feature Identifiers

The application MUST NOT contain scattered string comparisons like `if (user.plan === 'pro')`. All checks must route through the Centralized Entitlement Engine via formal feature identifiers:

```typescript
export type FeatureIdentifier =
  | 'core_skill_management'    // Free
  | 'multi_agent_deployment'   // Free (limited) / Pro (unlimited)
  | 'universal_translator'     // Pro
  | 'security_audit_scanner'   // Pro
  | 'unlimited_active_skills'  // Pro
  | 'unlimited_workspaces'     // Pro
  | 'cloud_gist_sync'          // Pro
  | 'team_bundle_management'   // Team
  | 'priority_support';        // Team
```

---

## 4. Reversibility & Free Protection Policy

- **Current Free Functionality Protected:** All existing capabilities in the current build remain fully accessible.
- **No Premature Lockout:** Hard paywalls are disabled in development and evaluation modes until the commercial payment provider and license issuance authority are formally enabled.
- **Offline Grace Period:** In the event of subscription renewal checks, an offline grace period of **14 days** is granted before any paid feature reverts to Free mode.
