# SkillQuest Connect — Design System & Options

This is the single source of truth for the visual system across **all** pages and portals (`LandingPage`, `AuthModal`, `StudentDashboard`, `VolunteerDashboard`, `AdminDashboard`).

---

## Part 1: Design Direction Options (Pick One)

### Option A — Editorial Paper & Ink (Recommended)
- **Feel**: Like a well-printed independent magazine or civic workbook.
- **Palette**: Warm off-white paper (`#FBF9F5`), deep charcoal ink (`#18181B`), forest green primary (`#166534`), muted stone borders (`#E4E0D8`).
- **Typography**: `Newsreader` or `Instrument Serif` for headlines + `Plus Jakarta Sans` for UI and tables.
- **Best for**: Making `SkillQuest Connect` feel trustworthy, grounded, and distinctly non-template.

### Option B — Warm Craft Studio (Current `Hum` Theme)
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

## Part 2: Core System Rules (Human-Crafted, Not Generated)

1. **No AI clichés**: No purple-to-blue gradients, no `backdrop-blur` glass headers, no floating/bouncing cards, no tracked uppercase eyebrows, no emoji-as-icons.
2. **One surface hierarchy**: Warm paper (`--color-paper`) as the ground, recessed paper (`--color-paper-2`) for bands, crisp card stock (`--color-card`) for interactive containers, and 1px hairline rules (`--color-rule`) instead of heavy drop shadows.
3. **Restrained colour**: One primary action colour (`--color-accent`), one secondary link/focus colour (`--color-accent-2`), and one growth/status colour (`--color-mint`).
4. **Typography & Data**: Sentence case, tight display tracking (`-0.03em`), 16px+ body, and tabular figures (`font-variant-numeric: tabular-nums`) on all XP, rubric scores, and impact counters.
5. **Controls & States**: Every button and link has explicit `:hover`, `:active`, `:disabled`, and `:focus-visible` states. Never use `transition: all`; animate only `transform`, `opacity`, `background-color`, and `border-color`.

---

## Part 3: How to Make Hallmark Work for the Whole Website

1. **Lock `DESIGN.md` at the project root**: Copy or move your chosen rules to `DESIGN.md` at the root (`c:\Users\Poorvaj\OneDrive\Desktop\com\DESIGN.md`). Hallmark's pre-flight checks for `DESIGN.md` at the root first—when present, it overrides random theme dealing so **every page and portal shares one consistent system**.
2. **Redesign the entire `src/components/` folder**: Run `/hallmark redesign src/components` (or target each portal: `LandingPage.jsx`, `StudentDashboard.jsx`, `VolunteerDashboard.jsx`, `AdminDashboard.jsx`, `AuthModal.jsx`).
3. **App-screen scope for dashboards**: Hallmark treats `LandingPage.jsx` as a marketing page and the dashboards as **app screens** (`--scope app`), keeping their routes, tabs, charts, and logic intact while unifying their tokens, typography, and controls.
