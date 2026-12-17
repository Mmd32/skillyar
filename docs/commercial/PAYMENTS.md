# Payments & Billing Architecture: SkillYar
**Document Version:** 1.0.0  
**Author:** SaaS Business Architect & Security Engineer

---

## 1. Payment Provider Evaluation

| Consideration | Lemon Squeezy (MoR) | Stripe Checkout | Paddle (MoR) |
|---|---|---|---|
| **Merchant of Record** | Yes (Handles global VAT/GST) | No (You are legal merchant) | Yes |
| **Developer Tools Suitability** | ⭐⭐⭐⭐⭐ Industry standard for dev tools | ⭐⭐⭐⭐ Requires custom tax setup | ⭐⭐⭐⭐ Good for SaaS |
| **Supported Currencies** | 135+ | 135+ | 100+ |
| **Customer Portal** | Out of the box (Manage subscription) | Stripe Customer Portal | Out of the box |
| **Payout Requirements** | Direct bank transfer / Wise | Direct local bank account | Wire / Wise |
| **Initial Recommendation** | **Primary Choice (MoR)** | Alternative direct gateway | Alternative MoR |

---

## 2. Secure Webhook Architecture

Payment webhooks are the authoritative source of truth for paid entitlements. Client-side return URLs (`/checkout/success`) are NEVER used to grant access.

### Requirements:
1. **HMAC-SHA256 Signature Verification:**
   - Every incoming webhook payload must be validated against `BILLING_WEBHOOK_SECRET` before parsing.
   - Failed signatures return `401 Unauthorized` immediately.
2. **Idempotency Protection:**
   - Webhook event IDs (e.g., `evt_123456789`) are logged in `processed_webhooks.json`.
   - If an event ID has already been processed, the server returns `200 OK` without duplicating fulfillment or generating duplicate licenses.
3. **Automated License Provisioning:**
   - On `order_created` or `subscription_created`:
     - Extracts customer email, tier (`pro` or `team`), and billing ID.
     - Automatically generates an Ed25519-signed license key.
     - Logs the transaction in the activity audit trail.
4. **Subscription Cancellation & Refund Handling:**
   - On `order_refunded` or `subscription_cancelled`:
     - Updates revocation registry.
     - The next status check gracefully reverts the license state.

---

## 3. Webhook Payload Sample (Lemon Squeezy / Stripe Standard Adapter)

```json
{
  "event_name": "order_created",
  "event_id": "evt_order_882914",
  "data": {
    "id": "ord_91823",
    "attributes": {
      "user_email": "developer@company.com",
      "user_name": "Senior Engineer",
      "status": "paid",
      "total": 3900,
      "currency": "USD",
      "variant_name": "SkillYar Pro Perpetual"
    }
  }
}
```

---

## 4. Test Mode & Environment Configuration

Payment infrastructure supports two modes:
- `BILLING_ENVIRONMENT=test`: Uses test webhook signing secrets; allows sandbox testing of purchase, renewal, and refund cycles without live charges.
- `BILLING_ENVIRONMENT=live`: Production mode requiring verified merchant credentials.

**Critical Security Rule:** Live payment keys or private signing keys must NEVER be committed to Git or exposed in browser bundles.
