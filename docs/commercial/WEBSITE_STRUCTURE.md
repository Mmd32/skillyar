# Public Website Architecture & Information Structure: SkillYar
**Document Version:** 1.0.0  
**Author:** Conversion Rate Optimization Specialist & Technical SEO Lead

---

## 1. Information Architecture (Sitemap)

The public marketing website is decoupled from the desktop dashboard and hosted statically under `/website/` (or deployed via Cloudflare Pages / Vercel):

```
website/
├── index.html              # Home: Value proposition, real demo, agent ecosystem, conversion CTA
├── features.html           # In-depth breakdown of verified capabilities (AST, security, sync)
├── pricing.html            # Transparent pricing matrix, perpetual vs subscription, refund guarantee
├── download.html           # Verified installers (macOS Apple Silicon / Intel, Windows), checksums
├── docs.html               # Developer documentation, quickstart, directory specs, troubleshooting
├── changelog.html          # Verified release notes and version history
├── support.html            # Customer support entry point, FAQ search, bug submission guide
├── sitemap.xml             # Search engine sitemap
├── robots.txt              # Crawler permissions
├── style.css               # Editorial, high-contrast, master-grade design system (zero AI slop)
├── site.js                 # UTM parameter persistence, pricing toggle, waitlist capture
└── legal/
    ├── privacy.html        # Privacy Policy (Local-first, zero code exfiltration)
    ├── terms.html          # Terms of Service
    ├── eula.html           # End User License Agreement
    └── refund.html         # 30-Day Money-Back Guarantee & Refund Policy
```

---

## 2. Homepage Content Hierarchy

1. **Precision Header & Brand Identity:** Logo, navigation links (Features, Use Cases, Pricing, Docs, Download), and Primary CTA (`Download for macOS`).
2. **Hero & Primary Value Proposition:**
   - Headline: *"One place to manage, translate, and audit your AI Agent Skills."*
   - Subtitle: *"A local-first desktop control center for developers using Claude Code, Google Antigravity, Cursor, Codex, and Gemini CLI."*
   - Direct Conversion Action: Single click download button with OS detection (`macOS Apple Silicon & Intel`) + Secondary link to GitHub / Docs.
3. **Real Product Showcase (No generic mockups):**
   - High-density visual preview showing actual multi-agent deployment matrix, AST translation preview, and security audit badges.
4. **The Core Developer Friction (The Problem):**
   - Agent silos (each tool expects skills in different folders with different frontmatter).
   - Unvetted community scripts executing shell commands without inspection.
   - Skill drift across project workspaces.
5. **How It Works (3 Concrete Engineering Steps):**
   - 1. Auto-detects local agent directories on macOS/Windows.
   - 2. Translates prompts & triggers seamlessly between agent formats.
   - 3. Deploys to target agents with one click and audits script safety.
6. **Supported AI Agent Ecosystem:** Verified badges and specs for Claude Code, Antigravity, Cursor (.mdc rules), Codex, and Gemini CLI.
7. **Practical Developer Use Cases:** Individual power devs, multi-agent workflows, and engineering teams.
8. **Transparent Pricing Section:** Community Free vs Pro Lifetime ($39) vs Team ($199/yr).
9. **Frequently Asked Questions (FAQ):** Answering privacy, offline use, and licensing questions.
10. **Final High-Intent CTA & Editorial Footer:** Legal links, GitHub repository, documentation links.

---

## 3. Design Philosophy & Anti-Slop Directive

- **60-30-10 Color Rule:** Deep slate obsidian background (`#0b0f17`), crisp slate ink typography, single semantic cyan/blue accent for high-intent actions.
- **Zero Card Soup:** No identical 3-column rounded white boxes with meaningless icons. Layouts use split-screen terminal panels, high-density comparison tables, and fluid monospace typography.
- **Zero Fabricated Social Proof:** Strictly ban fake testimonials, fake "trusted by 50,000+ teams" claims, and fake star ratings. Every statement is grounded in verifiable code capabilities.
