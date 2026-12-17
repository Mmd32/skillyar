# License Management & Device Activation Architecture: SkillYar
**Document Version:** 1.0.0  
**Author:** Security & Licensing Architect

---

## 1. Cryptographic License Specification

SkillYar utilizes an **asymmetric, zero-network, Ed25519 digital signature scheme**. This design provides enterprise-grade tamper resistance while ensuring 100% offline functionality.

### License Key Anatomy
```
SKILLYAR-V1.<BASE64URL_PAYLOAD>.<BASE64URL_ED25519_SIGNATURE>
```

#### Example Payload Structure:
```json
{
  "email": "developer@company.com",
  "tier": "pro",
  "issuedAt": 1793110000000,
  "expiresAt": null,
  "maxAgents": 999999,
  "features": [
    "core_skill_management",
    "multi_agent_deployment",
    "universal_translator",
    "security_audit_scanner",
    "cloud_gist_sync",
    "unlimited_active_skills"
  ]
}
```

- **Signing Key (Authority):** 32-byte Ed25519 Private Key held strictly in the private administrative deployment environment. Never bundled into client binaries.
- **Verification Key (Embedded):** 32-byte Ed25519 Public Key embedded in the application:
  `1b7eca9e3084a4961785ad3abed5735c72537e99e1d53dfb25932ba6c00c3833`

---

## 2. Device Activation & Hardware Binding Policy

### Personal Use Entitlement
- **Device Limit:** Each Pro license is valid for up to **3 personal machines** (e.g. MacBook Pro, desktop workstation, home setup).
- **Non-Invasive Device Identity:** A random crypto-generated UUID stored in the platform configuration directory (`~/.gemini/config/license_device_id`). We explicitly ban intrusive hardware fingerprinting (MAC address hashing, CPU serial scanning) which violates developer privacy expectations.

### Activation Workflow
1. User enters registered email and license key in **Settings → License & Subscription**.
2. Client performs instant local verification via `crypto.subtle.verify`.
3. If signature is valid and email matches, the local daemon stores the license payload in `~/.gemini/config/skillyar_license.json`.
4. Client UI updates all tier badges and unlocks Pro capabilities immediately.

---

## 3. Offline Verification & Grace Period

- **100% Offline Capability:** A valid lifetime license key verifies indefinitely on machines without network access (e.g., flights, secure air-gapped environments).
- **Subscription Renewals (When Configured):**
  - If a license has an `expiresAt` timestamp, it validates locally until that timestamp.
  - If the machine is offline when expiration occurs, a **14-day Grace Period** is granted.
  - Notifications are displayed non-intrusively in the status bar: *"License renewal due in 7 days. Connect to internet to refresh."*
  - **No Hostile Lockout:** Even if a Pro license expires, the user's local skill files are NEVER locked or deleted. The application merely falls back to Community Free limits.

---

## 4. Deactivation & Machine Transfer

- **One-Click Deactivation:** Available in **Settings → License → Deactivate Device**.
- Clears local license files and restores the client to Community Free mode.
- The same license key can then be activated on a new machine.
