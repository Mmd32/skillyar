# Privacy-Preserving Analytics & Marketing Attribution: SkillYar
**Document Version:** 1.0.0  
**Author:** Analytics & Data Engineer

---

## 1. Core Principles & Privacy Boundary

SkillYar operates on a **strict developer-trust privacy standard**:
1. **Zero Prompt or Code Telemetry:** We NEVER inspect, upload, or transmit user skill files, prompt instructions, directory trees, repository source code, or terminal commands.
2. **Consent-Gated:** Analytics tracking defaults to anonymized telemetry, and can be disabled with a single toggle in **Settings → Telemetry**.
3. **No Third-Party Ad Cookies:** Zero Facebook Pixel, Google AdSense, or invasive canvas fingerprinting scripts.

---

## 2. Event Taxonomy

### Website Conversion Funnel Events
| Event Name | Trigger Condition | Properties Recorded |
|---|---|---|
| `page_view` | Initial page load | `path`, `title`, `utm_source`, `utm_campaign` |
| `pricing_viewed` | User views or toggles pricing matrix | `plan_focus`, `billing_interval` |
| `download_clicked` | User clicks download button | `os_target`, `arch`, `version` |
| `waitlist_submitted` | User signs up for future beta | `domain_hash` |
| `checkout_started` | User initiates payment session | `tier`, `currency` |
| `purchase_completed` | Webhook confirms paid order | `tier`, `order_id_hash`, `country_code` |

### Desktop Product Lifecycle Events
| Event Name | Trigger Condition | Properties Recorded |
|---|---|---|
| `app_first_open` | First application boot | `os`, `arch`, `locale` |
| `agent_scan_completed` | Local agent directory indexed | `connected_agents_count`, `unique_skills_count` |
| `first_skill_installed` | User installs a skill to an agent | `target_agent_id`, `scope` |
| `translator_used` | AST compilation triggered | `source_agent`, `target_agent` |
| `security_audit_viewed` | User reviews security score | `risk_tier` (low/med/high) |
| `license_activated` | User activates Ed25519 key | `tier` (pro/team), `status` |

---

## 3. Marketing Attribution Pipeline (UTM Preservation)

```
Campaign URL (with ?utm_source=twitter&utm_campaign=launch)
       │
       ▼
Local Storage Persistence ('skillyar_utm_attribution')
       │
       ├──► Attached to Waitlist Submissions
       ├──► Passed to Checkout Metadata
       └──► Reconciled with Webhook Order Fulfillment
```

- **First-Touch Attribution:** Preserves the initial acquisition channel for lifetime ROI measurement.
- **Last-Touch Attribution:** Records the specific campaign driving immediate checkout action.
