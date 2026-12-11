# SkillQuest Connect — Complete Application Flow & Architecture

## 1. Tech Stack & Entry Points
- **Framework**: React 19 + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons & Charts**: `lucide-react`, `recharts`
- **Entry**: [index.html](index.html) → `src/main.jsx` → `src/App.jsx`
- **State Management**: `src/context/AppContext.jsx` (persists state in `localStorage` with `resetDemoData()` to restore `src/data/seedData.js`).
- **Design System**: `src/tokens.css`, `src/base.css`, `src/index.css`, `design/DESIGN.md` (Editorial Paper & Ink).

---

## 2. Top-Level Navigation & Auth Flow (`App.jsx` & `AuthModal.jsx`)
1. **Unauthenticated**: Renders `LandingPage.jsx`.
   - Clicking **Login**, **Get Started**, or any **Quick Demo Portal Access** button (`Student Portal`, `Volunteer Portal`, `Admin Impact Hub`) calls `onOpenAuth(role)`.
2. **Authentication (`AuthModal.jsx`)**:
   - Supports switching between `student`, `volunteer`, and `admin` roles.
   - Demo login signs in as a seeded user and routes to the corresponding portal.
3. **Authenticated**: Renders `PortalLayout.jsx` wrapping one of:
   - `StudentPortal.jsx` (SkillQuest)
   - `VolunteerPortal.jsx` (YouthConnect)
   - `AdminPortal.jsx` (Admin Impact Hub)
   - Sidebar includes **Reset Demo Data** and **Sign Out**.

---

## 3. Landing Page (`src/components/LandingPage.jsx`)
- **Masthead**: Brand mark + 5 anchor links (`#home`, `#about`, `#how-it-works`, `#tracks`, `#impact`) + `Login` / `Get Started` buttons.
- **Hero Banner**: Headline, value proposition, `Get Started` & `Explore Programmes` actions, Quick Demo Portal Access buttons, and live summary card (`data.quests.length`, `data.volunteers.length`).
- **Live Community Impact Counters (`#impact`)**: Displays live counts of `Registered Students`, `Active Volunteers`, `Participating Schools` (status `'Active'`), and `Mentoring Sessions`.
- **Interactive 5-Step Workflow (`#how-it-works`)**: Step-by-step clickable demo (`demoStep` state) showing how Admin, Volunteer, and Student collaborate.
- **Learning Tracks (`#tracks`)**: Renders `LEARNING_TRACKS` (`Explorers`, `Builders`, `Pathfinders`) with age groups and key topics.
- **About (`#about`) & Footer**: Platform summary and anchor links.

---

## 4. Student Portal (`src/components/StudentPortal.jsx`)
- **Tabs**: Dashboard/Overview, Quests, Submissions, Badges/Progress, Feedback.
- **Core Actions**:
  - View assigned quests filtered by group/track.
  - Submit quest reflections/evidence (`submitQuest`), which creates a pending submission for the volunteer.
  - Earn XP, streaks, and badges once a volunteer approves a submission.

---

## 5. Volunteer Portal (`src/components/VolunteerPortal.jsx`)
- **Tabs**: Overview, Schools & Groups, Quests, Submissions Review, Mentoring Sessions, Feedback.
- **Core Actions**:
  - Manage assigned schools and student groups.
  - Create new quests (title, description, group, learning track, XP reward).
  - Review student submissions, score on a 5-point rubric, and award XP/badges.
  - Log mentoring sessions.

---

## 6. Admin Portal (`src/components/AdminPortal.jsx`)
- **Tabs**: `Overview`, `Schools & Locations`, `Volunteers`, `Students`, `Feedback`, `Reports`.
- **Core Actions**:
  - View platform-wide KPIs (students, volunteers, active schools, mentoring sessions).
  - Inspect school-level and volunteer-level assignments.
  - Read feedback from students and volunteers.
  - Export programme impact data as CSV (`exportImpactCSV`) or print/save as PDF (`window.print()`).
