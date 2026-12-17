# Skillyar — Privacy & Local-First Architectural Guarantees

**Status:** Enforced in `v0.1.0-beta.1`  

---

## 1. Zero Mandatory Telemetry
Skillyar does NOT include Google Analytics, Segment, Mixpanel, Sentry, or any background tracking beacons. No analytics requests are made during ordinary application browsing, skill inspection, or prompt copying.

## 2. Zero Third-Party Cloud Databases
All user state (favorites, personal notes, custom purpose tags, saved-for-later queues) is strictly stored either in:
- **macOS Desktop:** Local JSON files (`skillyar_personal.json`) within the application data path.
- **Web Application:** Browser-local `localStorage`.

Your personal notes and prompt tasks are never uploaded to any centralized cloud database.

## 3. Zero Paid API Keys or External AI Calls
Skillyar's purpose-based search, technical understanding parsing, and prompt generation are powered by deterministic algorithms, token-scoring indexes, and template engines running 100% locally on your machine. You do not need to provide OpenAI, Anthropic, or Gemini API keys to use the application.

## 4. Diagnostics & Feedback Redaction
When using the in-app Diagnostics Viewer or Beta Feedback Reporter:
- Only non-sensitive device metrics (screen resolution, operating system family, browser user-agent, active language) are compiled.
- No user tokens, API keys, credentials, or private file contents are included.
- Feedback submission allows the user to inspect the exact markdown payload before sending or copying to clipboard.
