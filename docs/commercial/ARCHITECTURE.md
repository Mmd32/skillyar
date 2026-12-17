# Commercial Product Architecture: SkillYar
**Document Version:** 1.0.0  
**Architect:** Chief Technology Officer & Principal Systems Architect

---

## 1. System Topology Overview

SkillYar is architected across five distinct, decoupled layers to maintain local privacy, low operational overhead, and high commercial agility:

```mermaid
graph TD
    subgraph Layer C: Public Marketing Website
        WEB[Public Website: static/website]
        DOCS[Technical Documentation]
        LEGAL[Legal & Privacy Policies]
        STORE[Checkout / Pricing Page]
    end

    subgraph Layer D: Growth & Attribution
        UTM[UTM Campaign Tracker]
        WAIT[Waitlist Capture Service]
        ANALYTICS[Privacy-Safe Event Engine]
    end

    subgraph Layer B: Commercial Backend Service
        API[Commercial REST Endpoints: app.py]
        WEBHOOK[HMAC Webhook Processor]
        ADMIN[Admin License Authority]
        LIC_GEN[Ed25519 License Issuer]
    end

    subgraph Layer A: Local Desktop Application
        UI[Desktop Client Shell: HTML5/CSS3]
        CORE[TypeScript Core: dist/*.js]
        LOCAL_API[Local Engine Daemon: Python 3]
        CRYPTO[Web Crypto Ed25519 Verifier]
        ENTITLEMENT[Central Entitlement Engine]
    end

    subgraph Layer E: Release & Operations
        GHA[GitHub Actions CI/CD]
        RELEASES[Signed Release Manifests]
        STORAGE[CDN / Release Asset Storage]
    end

    WEB --> STORE
    STORE -->|Checkout| WEBHOOK
    WEBHOOK -->|Provision| LIC_GEN
    LIC_GEN -->|Signed Key| UI
    UI --> CRYPTO
    CRYPTO --> ENTITLEMENT
    UTM --> ANALYTICS
    GHA --> RELEASES
```

---

## 2. Layer A — Product Application (Desktop Client)
**Directory:** `static/`, `src/`  
**Responsibilities:**
- Local filesystem discovery of AI Agent Skills (`~/.claude/skills`, `~/.gemini/config/skills`, `~/.cursor/rules`, etc.).
- Multi-agent deployment, installation, and format compilation (Universal Translator).
- User onboarding, settings, and typography customization.
- **License Verification:** Uses `src/licenseSystem.ts` and `src/entitlements.ts` to verify Ed25519 public key signatures locally with zero network requirement.
- **Privacy Guard:** Ensures zero code or prompt data is ever exfiltrated from the developer's workstation.

---

## 3. Layer B — Commercial Backend
**Directory:** `app.py`, `src/commercial/`  
**Responsibilities:**
- **License Issuer & Authority:** Generates Ed25519-signed license keys with embedded tiers (`free`, `pro`, `enterprise`), user email, expiration timestamps, and feature flags.
- **Payment Gateway Webhook Processor:** Receives, validates signatures, deduplicates, and processes purchase events (Stripe, Lemon Squeezy, Paddle).
- **Checkout Session Generator:** Spawns provider-hosted checkout sessions with customer metadata and returns checkout URLs.
- **Administrative Operations:** Exposes token-authenticated admin endpoints for license generation, order queries, and revoked key lists.

---

## 4. Layer C — Public Marketing Website
**Directory:** `website/`  
**Responsibilities:**
- Modern, high-performance static website communicating the core value proposition: *"One place to manage, translate, and audit your AI Agent Skills."*
- Dedicated pages for Home, Features, Use Cases (Claude Code, Antigravity, Multi-agent developers), Pricing, Downloads, Technical Documentation, and FAQs.
- Compliant Legal suite: Terms of Service, Privacy Policy, EULA, and Refund Policy.
- Responsive, accessible design using master-grade typography and 60-30-10 color laws.

---

## 5. Layer D — Growth & Attribution Infrastructure
**Directory:** `website/analytics.js`, `static/analytics.js`  
**Responsibilities:**
- **Privacy-Safe Tracking:** Captures anonymous conversion events (`page_view`, `pricing_viewed`, `download_clicked`, `license_activated`) with strict user consent compliance.
- **Campaign Attribution:** Preserves and records UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) from acquisition link to license activation.
- **Waitlist Service:** Captures pre-launch developer emails with deduplication and agent preferences.

---

## 6. Layer E — Operations & Release Pipeline
**Directory:** `.github/workflows/`, `scripts/`  
**Responsibilities:**
- **Automated Testing:** Runs TypeScript compilation and unit tests on every pull request.
- **Release Packaging:** Generates macOS universal bundles, calculates SHA256 checksums, and publishes versioned release manifests (`release_manifest.json`).
- **Sanitized Diagnostics:** Provides users with a scrubbed diagnostic exporter for bug reporting with zero sensitive path exposure.
