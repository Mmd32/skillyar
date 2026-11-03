# Skillyar — Future Monetization Architecture
## Strategic Overview & Non-Restrictive Evolution Plan

---

## 1. Executive Summary: Current Model (Free Launch + Optional Support)

Skillyar is architected and released as a **100% free, local-first desktop companion** for AI Agent Skills.

- **Zero Paid Paywalls**: All existing product features, multi-agent deployment, code scanning, AST translation, and local organization are free to use.
- **No Mandatory Accounts or Cloud Synchronization**: The product operates entirely on the user's macOS filesystem.
- **Voluntary Supporting Contributions**:
  - Suggested future contributions: One-time ($3, $5, Custom) and optional monthly support ($3/mo, $5/mo).
  - These are supporting community contributions to sustain independent development, **not feature subscriptions or access gates**.
- **Payment Integration Strategy**:
  - Skillyar does **not** embed payment forms, collect credit cards, run license validation servers, or force paywall popups.
  - An external, verified donation link (configured via `skillyar_support.json`) opens in the user's default browser once enabled by the maintainer.

---

## 2. Potential Future Pro Tier (Architectural Preparedness Only)

If the product owner decides in the future to introduce a commercial tier (e.g., $3–$5/month or a single low-cost perpetual purchase):

1. **No Breaking Core Rewrites**:
   - The modular core in `src/entitlements.ts` and `src/licenseSystem.ts` already implements decoupled capability tokens and offline Ed25519 cryptographic verification.
   - If ever activated, entitlements are evaluated as additive capabilities rather than crippling existing free features.
2. **Current Release Status**:
   - **No Pro restrictions are active**.
   - **No license enforcement is required**.
   - **No upgrade popups or nags exist**.
   - All limits in `PLAN_DEFINITIONS['free']` are set to unrestricted (`999999`).

---

## 3. Commercial Infrastructure Dependencies (If Ever Deployed)

For any future commercial billing transition, the following external infrastructure would be required:

| Component | Responsibility | Current Status |
| :--- | :--- | :--- |
| **Merchant of Record (MoR)** | Lemon Squeezy, Paddle, or Stripe Billing for tax collection, invoicing, and EU VAT | **Not integrated / Not needed** |
| **Webhook Ingestion Relay** | Cloudflare Worker / Serverless function to receive checkout events | **Not deployed / $0 server budget** |
| **Key Distribution Service** | Automated email dispatch of offline Ed25519 license tokens | **Not deployed** |
| **Sanitized Device Registry** | Optional device seat counter without personal data collection | **Not deployed** |

---

## 4. Payment Provider Eligibility Requirements

To safely integrate payment providers in the future:
1. **Business Entity & Banking**: Maintainer must have an active legal entity or Sole Proprietorship recognized by Paddle, Stripe, or Lemon Squeezy.
2. **Export Control & AI Compliance**: Software must certify offline operation compliance without cloud surveillance.
3. **Refund & Chargeback Policy**: Documented 14-day refund policy (present in `website/legal/refund.html`).
4. **Transparent Communication**: Explicit distinction between voluntary support donations and software licenses.

---

## 5. Why No Subscription Backend Is Needed Now

1. **$0 Recurring Server Infrastructure Cost**: The entire application runs client-side on macOS. There is no database, Redis, or API gateway to maintain or pay for monthly.
2. **Maximum User Trust**: AI builders, vibe coders, and developers value privacy. Storing zero user data on cloud servers ensures complete trust.
3. **Product-Market Focus**: The priority is solving the **Find → Understand → Install → Use → Remember** loop, rather than building billing plumbing before product delight is achieved.

---

*Document version: 1.0.0 — Launch Foundation*

