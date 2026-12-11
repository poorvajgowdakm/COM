# SkillQuest Connect — Overall Website Design Plan

This document covers the unified, human-crafted design system and rollout plan for the entire **SkillQuest Connect** website (`LandingPage`, `AuthModal`, `StudentDashboard`, `VolunteerDashboard`, and `AdminDashboard`).

---

## 1. Pick Your Visual Direction

### Option A — Editorial Paper & Ink (Recommended)
- **Feel**: Like a well-printed independent magazine or civic workbook.
- **Palette**: Warm off-white paper (`#FBF9F5`), deep charcoal ink (`#18181B`), forest green primary (`#166534`), muted stone borders (`#E4E0D8`).
- **Typography**: `Newsreader` or `Instrument Serif` for headlines + `Plus Jakarta Sans` for UI and tables.
- **Best for**: Making `SkillQuest Connect` feel trustworthy, grounded, and distinctly non-template.

### Option B — Warm Craft Studio (`Hum` Theme)
- **Feel**: Tactile cut-paper and card-stock controls.
- **Palette**: Cream-pear paper, blue-black ink, pear-yellow primary, mint growth accent.
- **Typography**: `Chillax` throughout.
- **Best for**: A friendly, energetic youth-mentoring feel.

### Option C — Crisp Swiss Utility
- **Feel**: High-contrast, grid-driven, zero-fluff civic/education software (like Linear or Stripe Docs).
- **Palette**: Pure light grey (`#F7F7F8`), crisp white cards (`#FFFFFF`), ink black (`#111113`), cobalt blue primary (`#2563EB`).
- **Typography**: `Inter` / `Geist` with `Geist Mono` for IDs, XP, and CO1–CO6 codes.
- **Best for**: Data-heavy dashboards (`Admin Impact Hub`, `Volunteer Portal`).

---

## 2. Core System Rules (Applied Site-Wide)
- **No AI clichés**: No purple-to-blue gradients, no `backdrop-blur` glass headers, no floating/bouncing cards, no tracked uppercase eyebrows, no emoji-as-icons.
- **One surface hierarchy**: Ground (`--color-paper`), recessed bands (`--color-paper-2`), card stock (`--color-card`), and 1px hairline rules (`--color-rule`).
- **Typography & Data**: Sentence case, tight display tracking (`-0.03em`), 16px+ body, and tabular figures (`font-variant-numeric: tabular-nums`) on all XP, rubric scores, and impact counters.
- **Controls & States**: Explicit `:hover`, `:active`, `:disabled`, and `:focus-visible` states on every interactive element. Never use `transition: all`.

---

## 3. How to Apply Hallmark to the Whole Website
1. **Lock `DESIGN.md` at the project root** (`c:\Users\Poorvaj\OneDrive\Desktop\com\DESIGN.md`) with your chosen option so Hallmark uses it as the single source of truth for every page.
2. **Run Hallmark across all components**:
   - `/hallmark redesign src/components`
   - Public entry: `LandingPage.jsx`, `AuthModal.jsx`
   - App screens (`--scope app`): `StudentDashboard.jsx`, `VolunteerDashboard.jsx`, `AdminDashboard.jsx`
