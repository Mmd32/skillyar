# Design System — Skillyar (اسکیلیار)

A locked, anti-AI-slop design system for Skillyar. Governs all surfaces, typography, interaction layers, and themes.

/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */

## 1. Genre
- **Genre:** `modern-minimal` (Developer Workbench & Executive Tool, inspired by Linear, Raycast, and Apple Developer Console).
- **Core Philosophy:** Disappear into the task. Surfaces have physical weight and hairline precision. Zero vaporwave gradients or card soup.

## 2. Macrostructure Family
- **Primary Layout:** `Split-Screen Workbench` (Master Rail + Inspector Dossier).
- **Rhythm:** Asymmetric editorial split pane. High-density searchable skill rail on one side; technical manifesto, prompt atelier, and system paths on the other.

## 3. Theme & Color Tokens (The 60-30-10 Law)

### 60% Dominant Canvas (Neutral Foundation)
- **Dark Mode:** Deep Slate Obsidian (`#090e17` / `oklch(0.14 0.02 250)`) — Glare-free, deep contrast.
- **Light Mode:** Warm Ceramic Alabaster (`#f8fafc` / `oklch(0.98 0.005 240)`) — Matte linen feel, no eye strain.

### 30% Structural Ink & Hairlines (Frames & Typography)
- **Dark Surfaces:** Slate Inks (`#0e1626`, `#141f33`), Hairline Borders (`#1e2c44`, `#253652`).
- **Light Surfaces:** Crisp White (`#ffffff`), Slate Hairlines (`#e2e8f0`, `#cbd5e1`).
- **Typography Ink:** High-contrast text (`#f8fafc` dark / `#0f172a` light), muted metadata (`#94a3b8` dark / `#475569` light).

### 10% Single Semantic Accent (Actionable Intent)
- **Primary High-Intent Accent:** Emerald (`#10b981` dark / `#059669` light) for trigger copying, success confirmation, and high-priority CTAs.
- **Secondary Informational Accent:** Sky Blue (`#38bdf8` dark / `#0284c7` light) for active tabs, search focus rings, and selection indicators.

## 4. Typography Scale (Crafted 2+2 System)
- **Display / Brand Headline:** `Lalezar`, roman, tight tracking (`-0.015em`). Reserved for Skillyar identity, major hero headlines, and section badges.
- **Persian Body & UI:** `Vazirmatn`, 400, 500, 600 & 700 weight, with generous line-height (`1.85` to `2.05`). Unified across all Persian UI controls, buttons, tabs, inputs, table data, form labels, and prompt templates.
- **English Display & UI:** `Geist` & `Inter`, 500, 600, 700 & 800 weight, precision developer engineering aesthetics (Vercel / Linear standard).
- **Technical Monospace:** `JetBrains Mono` & `Fira Code`, 400, 500 & 600 weight, for Mac filesystem paths, prompt code, shortcuts, and manifest preview with `dir="ltr"` isolation.

## 5. Spacing Scale & Elevation
- **Scale:** 4-point geometric scale (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`).
- **Elevation:** Hairline frames (`1px solid var(--border-hairline)`) paired with natural, non-diffuse micro-shadows (`0 1px 2px rgba(...)`). No colored glowing borders.

## 6. Microinteractions & State Discipline (8 States)
Every interactive control (Buttons, Search, Rows, Tabs) implements:
1. `default`: Rest state with crisp hairline outline.
2. `hover`: Subtle lift (`-1px` max) or background tint shift (< 5% luminance).
3. `focus-visible`: 2px ring offset by 2px (`var(--border-focus)`).
4. `active`: Tactile press (`translateY(1px)`).
5. `disabled`: Opacity `0.45`, cursor `not-allowed`.
6. `loading`: Inline spinner animation without layout shifting.
7. `error`: Rose border (`#f43f5e`) with explicit error text.
8. `success`: Immediate feedback badge `✓ کپی شد` (1.8s duration) without intrusive modals.

## 7. Responsiveness & Ergonomics
- **Breakpoints:** Verified at `320px`, `375px`, `414px`, `768px`, and `1280px+`.
- **Root Protection:** `overflow-x: clip;` on both `html` and `body` to prevent horizontal drift.
- **Mobile Mode:** Structural drawer collapse for sidebar list with smooth backdrop overlay.
