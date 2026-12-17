# Skillyar Closed Beta — 10 Tester Scenarios & Tasks

Please perform these 10 realistic tasks across both the macOS Desktop app and Web app, noting your experience, any confusion, or defects observed.

---

### Task 1: First-Run Onboarding Discovery
- **Action:** Open Skillyar on a clean browser or fresh app launch.
- **Expected:** The 4-step onboarding modal appears explaining **Find → Understand → Install → Use & Remember**. Dismissing or completing the guide marks the session and does not annoyingly reappear on standard reloads.

### Task 2: Natural Language Purpose-Based Search
- **Action:** In the top search bar (or Quick Launcher via `⌘ + ⇧ + K` on desktop), type natural intent queries:
  - `"I want to improve my website UI"`
  - `"Find a Skill for SEO"`
  - `"طراحی رابط کاربری"`
- **Expected:** Token-based search returns relevant matches (e.g., `frontend-ui-engineering`, `ui-styling`, `apple-design`) rather than requiring exact keyword hits.

### Task 3: Technical Understanding (What / When / How)
- **Action:** Click on any skill (such as `antislop` or `motion-design`) to open the right-hand Inspector pane.
- **Expected:** Read the three-tier breakdown: What it does, When to use it, and How it operates. Check token budget estimate and trigger keywords.

### Task 4: One-Click Prompt Copy & Execution
- **Action:** In the Inspector, navigate to the **استفاده (Use)** pane. Toggle between **سریع (Quick)**, **حرفه‌ای (Pro)**, and **عیب‌یابی (Audit)**. Click the copy button.
- **Expected:** High-intent prompt copied cleanly to system clipboard. Test pasting it into your AI agent chat.

### Task 5: Custom Prompt Generation
- **Action:** In the Inspector **Use** tab, type a custom task (e.g., `"Build a sleek dark mode dashboard"`) into the custom generator and click generate.
- **Expected:** A tailored prompt combining the skill's triggers, category, and your task is produced and ready to copy.

### Task 6: Personal Organization (Favorites & Notes)
- **Action:** Star a skill to add it to favorites. Switch to the **یادداشت (Remember)** tab, type a personal note (e.g., `"Use for portfolio hero section"`), and click Save.
- **Expected:** Star status updates in the table. The note persists across view navigation and page reloads.

### Task 7: Purpose-Based Tagging
- **Action:** In the Inspector **Remember** tab, add two custom tags (e.g., `landing-page` and `high-priority`).
- **Expected:** Chips appear with a `#` prefix. Filtering or searching by tag surfaces the tagged skill.

### Task 8: Installation Flow (Desktop 1-Click vs Web Guided Mode)
- **Action:** Click "نصب (Install)" on a skill.
  - **On Desktop:** Select target agents (e.g., Claude Code, Cursor) and click Confirm.
  - **On Web:** Observe the Honest Capability response with guided instructions and copyable markdown.
- **Expected:** Desktop writes files to physical disk with undo token. Web provides copyable content with zero deceptive fake success messages.

### Task 9: Language & Theme Switching
- **Action:** Use the top toolbar menu to switch language between **FA (فارسی)** and **EN (English)**, and toggle Dark/Light theme.
- **Expected:** Layout smoothly adjusts direction (`rtl` / `ltr`), typography switches between Vazirmatn and Inter, and all data-i18n strings update immediately.

### Task 10: In-App Feedback & Diagnostics Submission
- **Action:** Click the "بازخورد بتا (Beta Feedback)" button in the sidebar. Select a feedback category, type an observation, and click "کپی متن گزارش" or "ثبت بازخورد". Also open "عیب‌یابی (Diagnostics)".
- **Expected:** Clean modal opens, captures runtime environment without sensitive tokens, copies structured markdown to clipboard, and saves to drafts.
