# VYNTAX — Anti-AI Redesign Report (Phase 2)

**Date:** 2026-11-28  
**Reference Audit:** `docs/ANTI_AI_UI_AUDIT.md`  
**Design System:** `docs/ANTI_AI_DESIGN_SYSTEM.md`

---

## 1. Major Changes & Pages Redesigned

- **Typography (`index.html`, `src/styles/tokens.css`):** Replaced the overused `Space Grotesk` + `Inter` + `JetBrains Mono` stack with **Instrument Sans** (display), **IBM Plex Sans** (body), and **IBM Plex Mono** (code/tabular metrics). Cleaned stale `Hyper Cyan (#00F5D4)` header comments in `tokens.css`.
- **Dashboard (`src/views/DashboardView.tsx`, `src/App.tsx`):** Eliminated all sci-fi flight-telemetry jargon (`SYS.HUD`, `FLIGHT VECTOR`, `TELEMETRY FUEL QUOTA`, `Weekly Velocity`, `~12 MIN FLIGHT`, `⚡` emoji), deduplicated the `"What Is Programming?: What Is Programming?"` heading, and converted the top bar into a compact hairline-ruled summary strip (`STREAK | LEVEL | XP`).
- **Course Explorer (`src/components/courses/CourseExplorer.tsx`):** Replaced the 5-`SpotlightCard` grid with a single hairline-ruled Curriculum Catalog table showing track title, difficulty/active badge, unit/lesson counts, highlights, progress bar, and direct launch button.
- **Lesson Feedback Drawer (`src/views/MultiStepLessonView.tsx`):** Switched the fixed bottom feedback bar from translucent `--state-success-subtle`/`--state-error-subtle` to opaque `var(--bg-surface)` so underlying options `C` and `D` never bleed through.
- **Coding Playground & Challenge IDE (`src/views/practice/PlaygroundWorkspace.tsx`, `PracticeWorkspaceHeader.tsx`, `ChallengeWorkspace.tsx`):** Unified IDE chrome to Midnight Ink (`#10131C`, `#151926`, `#22283A`, `#8EA8FF`) and defaulted Playground Monaco to `vs-dark` so a white editor no longer collides with dark IDE chrome.
- **Profile (`src/views/ProfileView.tsx`):** Replaced external `dicebear` robot/wizard avatars with local geometric monogram SVG presets (`VX`, `PY`, `>_`, `TS`, `C+`, `{}`).
- **Marketing Website (`src/views/LandingPage.tsx`, `src/styles/marketing.css`):**
  - Replaced centered hero + announcement pill + floating screenshot badges with an asymmetric 2-column split hero (`lesson-interface.png` showcase, `Start Python Track` + `Browse 5 Tracks` CTAs) and fixed dark-header `BrandLogo` Porcelain contrast (`textColor="#F1EEE7"`).
  - Replaced `2`-card comparison (`#product`) with a 1px-ruled comparison table.
  - Replaced 5 `SpotlightCard` track boxes (`#paths`) with a 4-column vertically ruled Curriculum Index.
  - Replaced the `2x3` feature card grid (`#progress`) with a split `dashboard.png` + 4 ruled prose items.
  - Replaced the `3x2` numbered (`01`–`06`) philosophy card grid (`#philosophy`) with a 2-column ruled principles list.

---

## 2. Verification Summary

- **`npx tsc --noEmit`:** Passed (`0` errors).
- **`npm run build`:** Passed (exit code `0`).
- **`npm test`:** Passed (`164/164` Sarvam Content Factory tests + all curriculum & repair validators).
- **Playwright 42-Cell Matrix (`1440`, `1280`, `1024`, `768`, `430`, `375` × 7 routes):** `overflow: false`, `brokenImgs: 0`, `unlabeledButtons: 0`, `errorCount: 0`.
- **Refreshed Screenshots:** `dashboard.png`, `course-explorer.png`, `coding-playground.png`, and `exercise-feedback.png` re-captured and verified visually.

---

## 3. Unresolved / Remaining Limitations

- `public/duck.glb` remains in `public/` (left untouched to avoid destructive asset deletion outside code scope).
- Large vendor chunks (`three-vendor`, `typescript`, `pyodide`/Monaco main bundle) remain inherent to client-side 3D, TypeScript compilation, and Pyodide WASM execution.
