# Commercial Security & Compliance Checklist: SkillYar
**Document Version:** 1.0.0  
**Author:** Security & Licensing Architect

---

## 1. Cryptographic Key Management & Secrets Isolation

- [x] **Zero Server Secrets in Client:** No payment provider private API keys, webhook signing secrets, or master private keys are bundled in client files or public distributions.
- [x] **Asymmetric Verification (Ed25519):** Public key embedded in client is strictly read-only for verification (`crypto.subtle.verify`); private key remains quarantined in offline administration.
- [x] **Webhook Signature Enforcement:** Incoming webhook events must pass HMAC-SHA256 signature verification prior to processing.
- [x] **Replay & Idempotency Protection:** Webhook event IDs are cached in `processed_webhooks.json` to prevent duplicate license generation or fulfillment replay attacks.

---

## 2. Local Filesystem Safety & Privacy Boundaries

- [x] **Scope Constraints:** File discovery is restricted strictly to designated AI agent configuration directories (`~/.claude/skills`, `~/.gemini/config/skills`, `~/.cursor/rules`, etc.).
- [x] **Zero Outbound Exfiltration:** User skills, prompt bodies, project code, and repository manifests are NEVER transmitted to external analytics or cloud services.
- [x] **Sanitized Bug Reports:** Diagnostic exporter (`/api/support/diagnostics`) scrubs full usernames, private directory paths, API tokens, and project names before payload presentation.

---

## 3. Input Validation & AST Parser Hardening

- [x] **Path Traversal Defense:** All skill installation and file reading operations sanitize input paths against `../` directory traversal attempts.
- [x] **Static Security Audit:** AST parser inspects shell execution blocks (`exec`, `bash -c`, `sudo`) and network commands (`curl`, `wget`) and flags high-risk capabilities before deployment.
- [x] **Safe JSON Deserialization:** All JSON parsing is wrapped in strict error handling to avoid memory exhaustion or malformed payload crashes.

---

## 4. Release Integrity

- [x] **SHA-256 Checksums:** All published release artifacts are accompanied by cryptographic hashes published in `release_manifest.json`.
- [x] **Gatekeeper & Code Signing:** macOS release workflow adheres to Apple Developer ID signing and `notarytool` verification standards.
