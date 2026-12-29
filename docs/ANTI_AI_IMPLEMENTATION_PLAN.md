# VYNTAX — Anti-AI Implementation Plan

This plan translates `docs/ANTI_AI_UI_AUDIT.md` and `docs/ANTI_AI_DESIGN_SYSTEM.md` into concrete, ordered engineering tasks for the implementation phase.

---

## Phase 1: Critical Fixes (Visual Bugs, Identity Drift & Broken UX)

### 1.1 Remove Sci-Fi Telemetry Jargon & Fix Duplicate Title (`DashboardView.tsx`, `App.tsx`)
- **Files:** `src/views/DashboardView.tsx`, `src/App.tsx`
- **Changes:**
  - Replace `SYS.HUD // OPERATOR CONSOLE • FLIGHT VECTOR ONLINE` with `LEARNING OVERVIEW`.
  - Replace `Current flight streak: X DAYS. Vector velocity synchronized.` with `X-day streak · Track progress and daily goals.`
  - Replace `Daily Orbit Target / TELEMETRY FUEL QUOTA` with `Daily XP Goal`.
  - Replace `X Day Vector Streak / LAST 30 FLIGHT CYCLES` with `30-Day Practice Activity`.
  - Replace `Weekly Velocity` with `Weekly XP`.
  - Replace `~12 MIN FLIGHT` and `WASM INTERACTIVE RUNTIME` with `~12 min · Interactive Python`.
  - Replace `⚡` emoji in the at-risk streak banner with `<Icon name="flame" size={20} />`.
  - Fix duplicate heading `What Is Programming?: What Is Programming?` by rendering `activeLesson.title` alone when `activeSkill.title === activeLesson.title`.
  - Update `<title>` strings in `src/App.tsx` (`Flight Dashboard` → `Dashboard — VYNTAX`, `Flight Mission` → `Lesson — VYNTAX`).

### 1.2 Fix Fixed Feedback Drawer Overlap (`MultiStepLessonView.tsx`)
- **File:** `src/views/MultiStepLessonView.tsx`
- **Changes:**
  - Give the fixed bottom feedback bar an opaque `backgroundColor: 'var(--bg-surface)'` (tinted only via a crisp `3px` top accent border and left icon badge) instead of translucent blur over underlying radio options.
  - Increase lesson content bottom padding to `180px` when `feedbackMsg` is visible so the final option (`D`) can scroll cleanly above the drawer.

### 1.3 Unify IDE Surface Tokens & Default Monaco Dark Theme (`PlaygroundWorkspace.tsx`, `ChallengeWorkspace.tsx`, `PracticeWorkspaceHeader.tsx`)
- **Files:** `src/views/practice/PlaygroundWorkspace.tsx`, `src/views/practice/ChallengeWorkspace.tsx`, `src/views/practice/PracticeWorkspaceHeader.tsx`
- **Changes:**
  - Replace hardcoded `#0D1117`, `#161B22`, `#21262D`, `#30363D`, `#58A6FF` with Midnight Ink (`#10131C`, `#151926`, `#1B2030`, `#22283A`, `#8EA8FF`).
  - Default `PlaygroundWorkspace` `editorTheme` to `'vs-dark'` so a white Monaco editor never sits inside dark IDE chrome unless explicitly toggled by the user.
  - Remove the redundant `Solution` modal trigger in `ChallengeWorkspace.tsx` header (keep the `Solution` tab in the left description pane).

---

## Phase 2: High-Priority Redesigns (Marketing Anti-AI Overhaul)

### 2.1 Strip Template Clutter & Rewrite Generic Copy (`LandingPage.tsx`, `marketing.css`)
- **Files:** `src/views/LandingPage.tsx`, `src/styles/marketing.css`
- **Changes:**
  - Remove the announcement pill above the Hero `<h1>`.
  - Remove the two floating overlay badges (`mkt-float-badge`) from `.mkt-showcase-stage`.
  - Replace generic slogans (`"Build what matters."`, `"Not another place to watch tutorials."`, `"One starting point. Many possibilities."`, `"Learning should lead somewhere."`, `"Your next line of code starts here."`) with direct, product-specific copy explaining VYNTAX's 5 tracks, 5-step lesson loop, and in-browser execution.
  - Update header/CTA labels so `"Open Workspace"` / `"Start Python Track"` accurately reflect direct entry into the app.
  - Deduplicate screenshots: Hero uses `lesson-interface.png` (or `dashboard.png`), Section E uses `coding-playground.png`, and `ProductGallerySection` displays all 6 distinct captures.

### 2.2 Break Card-Grid Repetition (`LandingPage.tsx`, `ProductGallerySection.tsx`)
- **Files:** `src/views/LandingPage.tsx`, `src/components/marketing/ProductGallerySection.tsx`, `src/styles/marketing.css`
- **Changes:**
  - **Section C (`#product`):** Convert the 2 rounded comparison cards into a ruled 2-column comparison table (`1px solid #22283A` rows).
  - **Section F (`#paths`):** Convert the 5 `SpotlightCard` boxes into a vertically ruled **Curriculum Index** (Track name, Scope, Topics, Direct Launch button).
  - **Section G (`#progress`):** Replace the `2x3` mini-card grid with 4 ruled editorial feature items beside the Dashboard screenshot.
  - **Section I (`#philosophy`):** Replace the `3x2` numbered card grid (`01`–`06`) with a 2-column ruled principles list.

---

## Phase 3: Medium-Priority Refinements (App Profile, Tokens & Provenance)

### 3.1 Mature Developer Profile (`ProfileView.tsx`)
- **File:** `src/views/ProfileView.tsx`
- **Changes:**
  - Replace external `dicebear` robot/owl/wizard avatar presets with clean local SVG/initials monogram presets in Midnight Ink & Electric Periwinkle.
  - Replace `window.alert('Unable to generate export file.')` with inline status feedback.

### 3.2 Clean Up Legacy Tokens & Unused Assets (`tokens.css`, `public/`)
- **Files:** `src/styles/tokens.css`, `public/duck.glb`
- **Changes:**
  - Update stale `Hyper Cyan (#00F5D4)` header comment in `tokens.css` to `Midnight Ink (#10131C) • Electric Periwinkle (#8EA8FF) • Porcelain (#F1EEE7)`.
  - Remove unused `public/duck.glb`.

---

## Phase 4: Final Polish & Verification

1. Run `npx tsc --noEmit`, `npm run build`, and `npm test`.
2. Re-capture marketing screenshots if any app view changed (`dashboard.png`, `coding-playground.png`, `exercise-feedback.png`).
3. Run Playwright responsive & accessibility audit across `1440px`, `1280px`, `1024px`, `768px`, `430px`, and `375px` on all routes (`/` + `/#/app/*`) confirming `0` overflow, `0` console errors, `0` broken images, and `0` unlabeled controls.
