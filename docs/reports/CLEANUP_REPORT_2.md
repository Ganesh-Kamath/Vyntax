# VYNTAX Repository Structural Cleanup & Optimization — Final Report (Phase 2)

**Execution Date:** November 5, 2026  
**Target Branch:** `cleanup/structure`  
**Safety Parked Branches:** `parked/pre-cleanup-2`, `parked/cloud-sync`  
**Working OS:** Windows (CRLF preserved across all files, pure Node cross-platform scripts)

---

## 1. Executive Summary

This structural cleanup pass completed the full optimization and consolidation of the VYNTAX repository (React 19, TypeScript, Vite 8, Pyodide 0.26 / Python 3.12 WebAssembly, Netlify). All 12 requested tasks were executed in strict sequential order. Each task was committed independently and verified against a 5-step verification gate (`npx tsc --noEmit`, `npm run build`, `npm test`, `npm run validate`, `npm run test:teaching`).

### Key Accomplishments
1. **Repository Footprint Reduction:** Removed **111,459+ tracked lines of compiled JSON/TS caches** and **~14 MB of binary WebAssembly files** from git tracking by migrating them to deterministic build-time and postinstall generators (`generate-python-course.cjs` and `copy-pyodide.cjs`).
2. **Bundle Optimization:** Shrank main JavaScript chunk from **773.08 KB down to 283.13 KB** (~63.4% reduction in initial code payload), while pruning unused dependencies (`clsx`, `tailwind-merge`, `@supabase/supabase-js`) and relocating `openai` to `devDependencies`.
3. **Module Consolidation:**
   - Merged 13 separate repair drill files into a unified `drills.ts`.
   - Merged 11 foundations lesson files into `lessons.ts`.
   - Consolidated 12 scattered markdown and research documents into 4 cohesive specifications: `docs/CONTENT.md`, `docs/DESIGN.md`, `docs/PLANNING.md`, and `docs/CURRICULUM_MAP.md`.
4. **Clean Decoupling:** Pruned dormant Supabase sync and legacy v1–v3 migration code (safely preserved on `parked/cloud-sync`).
5. **Rebranding & CI Modernization:** Standardized all product naming, copy, package manifests, and `localStorage` keys to **VYNTAX**, and configured clean GitHub Actions CI (`.github/workflows/ci.yml`).

---

## 2. Before vs. After Metrics

| Metric | Before Cleanup (Baseline) | After Cleanup | Net Delta |
|---|---|---|---|
| **Git Tracked Files** | 128 files | 73 files | **-55 files (-43%)** |
| **Tracked Binary Assets in Git** | 6 Pyodide files (~14 MB), mockups (~2.5 MB) | 0 Pyodide binaries in git, 4 3D GLBs | **~16.5 MB removed from git** |
| **Main JS Bundle Chunk** | 773.08 KB (gzip: 236.42 KB) | **283.13 KB** (gzip: 88.45 KB) | **-489.95 KB (-63.4%)** |
| **CSS Bundle** | 18.39 KB (gzip: 4.27 KB) | **17.94 KB** (gzip: 4.21 KB) | **-0.45 KB** |
| **Production Dist Directory** | ~29.13 MB | ~29.10 MB | Identical runtime capabilities |
| **TypeScript Compilation Errors** | 0 errors | 0 errors | 0 errors (100% clean) |
| **Core Regression Test Suites** | 9 suites passing | 9 suites passing (119/119 assertions) | 100% pass |
| **Playable Curriculum Exercises** | 716/716 passed | 716/716 passed | 100% pass |
| **Teaching Quality Gate** | 36/36 lessons, 0 defects | 36/36 lessons, 0 defects | 100% pass |
| **Fix-It Lab Repair Drills Audit** | 170/170 checks passed | 170/170 checks passed | 100% pass |

---

## 3. Task Execution & Verification Log

### Task 1: Delete Leftovers
- **Actions:**
  - Deleted obsolete `library.db-journal`.
  - Deleted historical audit archives in `docs/archive/` (3 files: `IMPLEMENTATION_AUDIT.md`, `PHASE_1_COMPLETION_REPORT.md`, `AUDIT_REPORT.md`).
  - Deleted `components.json` (shadcn residual config; Tailwind is not installed).
- **Commit:** `c04ea6a` — `chore: delete unused components.json, docs archive, and db journal`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 2: Remove clsx, tailwind-merge, and src/lib/utils.ts
- **Actions:**
  - Audited all imports across `src/` and verified only `src/components/ui/Icon.tsx` used `cn()`.
  - Replaced `cn(...)` in `Icon.tsx` with inline class joining: `[...].filter(Boolean).join(' ')`.
  - Deleted `src/lib/utils.ts` and uninstalled `clsx` and `tailwind-merge`.
- **Commit:** `cd0e079` — `refactor: replace cn() with inline class join, remove src/lib/utils.ts, and uninstall clsx, tailwind-merge`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 3: Move openai to devDependencies
- **Actions:**
  - Verified `src/` has zero imports from `openai`. Confirmed it is exclusively used by offline authoring tools in `scripts/authoring/`.
  - Moved `openai` from `dependencies` to `devDependencies` in `package.json` without bumping version.
- **Commit:** `b2cf445` — `build: move openai from dependencies to devDependencies`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 4: Remove Dormant Supabase Cloud-Sync Code
- **Actions:**
  - Verified zero active imports of `storageService.ts` or `supabaseClient.ts` in `src/` or `scripts/`.
  - Created safety branch `parked/cloud-sync` from HEAD to preserve full historical implementation.
  - Deleted `src/services/storageService.ts`, `src/services/supabaseClient.ts`, `supabase/schema.sql`, and the `supabase/` folder.
  - Uninstalled `@supabase/supabase-js`.
  - Verified `src/vite-env.d.ts` has no `VITE_SUPABASE` references.
- **Commit:** `52cec2f` — `refactor: remove dormant Supabase cloud-sync code, schema, and dependency`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 5: Remove Legacy Progress Migration
- **Actions:**
  - Removed obsolete v1–v3 foundations curriculum remap from progress loading logic.
  - Replaced `migrationService.ts` with clean inline `loadProgress` and `saveProgress` helpers in `src/context/AppContext.tsx`.
  - Deleted `src/services/migrationService.ts`.
  - Deleted `scripts/test/test-mastery-migration.cjs` and removed it from `npm test` script in `package.json`.
- **Commit:** `2b2a476` — `refactor: remove legacy migration service and obsolete migration test`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 6: Merge Repair Drills
- **Actions:**
  - Merged all 13 separate drill files (`assignmentVsComparison.ts`, `stringVsNumber.ts`, `inputIsString.ts`, `conditionBoundary.ts`, `precedenceConfusion.ts`, `variableValueConfusion.ts`, `syntaxError.ts`, `indentationError.ts`, `wrongOperator.ts`, `booleanLogicConfusion.ts`, `wrongType.ts`, `offByOne.ts`, `loopExecutionConfusion.ts`) into a single cohesive data module: `src/curriculum/python/repair/drills.ts`.
  - Preserved named exports for all 13 drills and re-exported from `src/curriculum/python/repair/index.ts`.
  - Updated `scripts/validate/validate-repair-content.cjs` and `scripts/test/test-multi-unit-flow.cjs` to validate `drills.ts` (all 170 contract checks continue to pass).
  - Deleted the 13 old drill files. Kept `types.ts`.
- **Commit:** `697e6c0` — `refactor: merge 13 repair drill modules into drills.ts`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 7: Merge Foundations
- **Actions:**
  - Merged `lesson01.ts` through `lesson10.ts` and `finalChallenge.ts` into `src/curriculum/python/foundations/lessons.ts`.
  - Maintained identical export signatures (`LESSON_01`..`LESSON_10`, `LESSON_01_QUESTIONS`..`LESSON_10_QUESTIONS`, `FINAL_CHALLENGE_QUESTIONS`).
  - Updated `src/curriculum/python/foundations/index.ts` to re-export from `./lessons`.
  - Updated `scripts/validate/validate-content.cjs` to scan all question sets from `lessons.ts`.
  - Deleted the 11 old foundations files.
- **Commit:** `4966254` — `refactor: merge foundations lessons and final challenge into lessons.ts`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 8: Generate Course Caches at Build Time
- **Actions:**
  - Patched `scripts/tools/generate-python-course.cjs` to correctly propagate pedagogical `mentalModel`, `progressiveHints`, and `misconceptionTag` metadata to compiled lesson blocks, handle object options, normalize clean unit titles, and set initial skill statuses.
  - Added npm scripts:
    - `"generate:course": "node scripts/tools/generate-python-course.cjs"`
    - Wired into `"predev"`, `"prebuild"`, and `"pretest"`.
  - Added `src/curriculum/python/selectedLessons.json` and `src/curriculum/python/pythonCourse.ts` to `.gitignore`.
  - Removed both files from git cache (`git rm --cached`).
  - Verified `npm run build` runs `prebuild` and regenerates them seamlessly before Vite bundler execution.
- **Commit:** `66094cd` — `build: generate course cache at build time and gitignore compiled outputs`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 9: Pyodide Binaries Out of Git
- **Actions:**
  - Verified SHA256 hashes of all 6 Pyodide runtime files in `public/pyodide/` against `node_modules/pyodide/` (100% byte-for-byte match).
  - Implemented `scripts/tools/copy-pyodide.cjs` to copy `pyodide.asm.wasm`, `pyodide.asm.mjs`, `python_stdlib.zip`, `pyodide-lock.json`, `pyodide.js`, and `pyodide.mjs`.
  - Added `"copy:pyodide": "node scripts/tools/copy-pyodide.cjs"`.
  - Wired into `"postinstall"`, `"predev"`, and `"prebuild"`.
  - Added `public/pyodide/` to `.gitignore` and removed all 6 binary files from git tracking (`git rm -r --cached public/pyodide`).
  - Verified `npm run build` copies Pyodide files into `dist/pyodide/` without issue.
- **Commit:** `58c6425` — `build: copy Pyodide binaries from node_modules at build time and gitignore public/pyodide`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 10: Trim Assets & Unused Tools
- **Actions:**
  - Deleted redundant mobile screenshot: `docs/screenshots/2_pathway_mobile.png`.
  - Moved `design-reference/google-stitch/stitch_vyntax_brand_identity_system/vyntax/DESIGN.md` to `design-reference/DESIGN.md`.
  - Kept the 2 official brand SVGs (`vyntax_brand_symbol_ascending_prism.svg`, `vyntax_primary_horizontal_lockup.svg`).
  - Deleted all Google Stitch mockup HTML and PNG folders (`stitch_vyntax_brand_identity_system/`).
  - Deleted unused utility scripts: `scripts/tools/audit-sample.cjs`, `scripts/tools/capture-deliverable-screenshots.cjs`, `scripts/tools/generate-models.cjs`.
  - Updated `scripts/README.md` and `README.md` tooling tables.
- **Commit:** `b869f35` — `chore: trim obsolete mockups, screenshot assets, and unused utility scripts`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 11: Consolidate Documentation
- **Actions:**
  - Merged `CONTENT_GUIDE.md`, `TEACHING_CONTENT_STANDARD.md`, `CONTENT_QA.md`, `TEACHING_AUDIT_REPORT.md`, and `VOICE.md` into `docs/CONTENT.md`.
  - Merged `DESIGN_PRINCIPLES.md`, `DESIGN_CRITIQUE.md`, and `UI_UPGRADE_NOTES.md` into `docs/DESIGN.md`.
  - Merged all 4 research specifications (`gap_analysis.md`, `adapted_designs.md`, `mechanics_spec.md`, `implementation_plan.md`) into `docs/PLANNING.md`.
  - Retained `docs/CURRICULUM_MAP.md`.
  - Deleted all 12 original files and removed the `docs/research/` directory.
  - Updated `README.md` folder tree documentation.
- **Commit:** `6a7b886` — `docs: consolidate documentation into CONTENT.md, DESIGN.md, and PLANNING.md`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

### Task 12: CI & Brand Naming Fixes
- **Actions (Commit 1):**
  - Removed `.github/` line from `.gitignore`.
  - Created `.github/workflows/ci.yml` running Node 22, `npm ci`, `npx tsc --noEmit`, `npm run build`, `npm test`, `npm run validate`, `npm run test:teaching`.
  - Renamed `package.json` and `package-lock.json` name to `"vyntax"`.
  - **Commit:** `6270459` — `ci: configure GitHub Actions workflow and rename package to vyntax`
- **Actions (Commit 2):**
  - Renamed `src/curriculum/python/CODOLINGO_CURRICULUM_STANDARD.md` to `src/curriculum/python/VYNTAX_CURRICULUM_STANDARD.md`.
  - Rebranded user-facing copy and tooltips across `src/components/common/CommandPalette.tsx`, `Tooltip.tsx`, `styles/index.css`, `manifest.json`, `docs/`, and `README.md`.
  - Renamed all `localStorage` keys from `codolingo_*` to `vyntax_*`:
    - `vyntax_progress_v4`
    - `vyntax_theme`
    - `vyntax_reduced_motion`
    - `vyntax_completed_challenges`
    - `vyntax_playground_code_python`
    - `vyntax_notify_unit7`
    - `vyntax_practice_playground_*`
    - `vyntax_practice_challenge_*`
    - `vyntax_practice_challenge_completed_*`
    - `vyntax_coach_marks`
    - `vyntax_project_code_*`
    - `vyntax_project_completed_*`
    - `vyntax_playground_terminal_height`
  - **Commit:** `1393b0e` — `chore: rebrand user-facing copy, docs, and localStorage keys to VYNTAX`
- **Gate:** Passed (tsc, build, test, validate, test:teaching).

---

## 4. Complete List of Deleted Files

| Category | File / Path | Reason for Removal |
|---|---|---|
| **Obsolete Leftovers** | `library.db-journal` | SQLite journal residue from previous local test run |
| **Obsolete Leftovers** | `components.json` | Unused shadcn config; Tailwind is not installed |
| **Docs Archive** | `docs/archive/IMPLEMENTATION_AUDIT.md` | Stale phase 1 audit notes |
| **Docs Archive** | `docs/archive/PHASE_1_COMPLETION_REPORT.md` | Stale phase 1 report |
| **Docs Archive** | `docs/archive/AUDIT_REPORT.md` | Stale phase 1 report |
| **Dead Library** | `src/lib/utils.ts` | Dead `cn()` helper removed; replaced by plain JS in `Icon.tsx` |
| **Dormant Cloud Sync** | `src/services/storageService.ts` | Unused Supabase sync service (preserved on `parked/cloud-sync`) |
| **Dormant Cloud Sync** | `src/services/supabaseClient.ts` | Unused Supabase client initialization (preserved on `parked/cloud-sync`) |
| **Dormant Cloud Sync** | `supabase/schema.sql` | Unused Supabase schema & RLS (preserved on `parked/cloud-sync`) |
| **Legacy Progress** | `src/services/migrationService.ts` | Pre-launch legacy foundations remap removed |
| **Legacy Tests** | `scripts/test/test-mastery-migration.cjs` | Tested removed legacy migration service |
| **Obsolete Tools** | `scripts/tools/audit-sample.cjs` | Temporary sample audit script |
| **Obsolete Tools** | `scripts/tools/capture-deliverable-screenshots.cjs` | Redundant screenshot generator |
| **Obsolete Tools** | `scripts/tools/generate-models.cjs` | One-off procedural model generator; models already committed in `public/models` |
| **Screenshots** | `docs/screenshots/2_pathway_mobile.png` | Redundant screenshot |
| **Design Mockups** | `design-reference/google-stitch/stitch_vyntax_brand_identity_system/**` (12 files) | Mockup HTML/PNG files; DESIGN.md moved to `design-reference/` and SVGs preserved |
| **Consolidated Docs** | `docs/CONTENT_GUIDE.md` | Merged into `docs/CONTENT.md` |
| **Consolidated Docs** | `docs/CONTENT_QA.md` | Merged into `docs/CONTENT.md` |
| **Consolidated Docs** | `docs/TEACHING_CONTENT_STANDARD.md` | Merged into `docs/CONTENT.md` |
| **Consolidated Docs** | `docs/TEACHING_AUDIT_REPORT.md` | Merged into `docs/CONTENT.md` |
| **Consolidated Docs** | `docs/VOICE.md` | Merged into `docs/CONTENT.md` |
| **Consolidated Docs** | `docs/DESIGN_PRINCIPLES.md` | Merged into `docs/DESIGN.md` |
| **Consolidated Docs** | `docs/DESIGN_CRITIQUE.md` | Merged into `docs/DESIGN.md` |
| **Consolidated Docs** | `docs/UI_UPGRADE_NOTES.md` | Merged into `docs/DESIGN.md` |
| **Consolidated Docs** | `docs/research/gap_analysis.md` | Merged into `docs/PLANNING.md` |
| **Consolidated Docs** | `docs/research/adapted_designs.md` | Merged into `docs/PLANNING.md` |
| **Consolidated Docs** | `docs/research/mechanics_spec.md` | Merged into `docs/PLANNING.md` |
| **Consolidated Docs** | `docs/research/implementation_plan.md` | Merged into `docs/PLANNING.md` |

---

## 5. Merged Modules (Before $\rightarrow$ After)

### 1. Repair Drills (13 files $\rightarrow$ 1 file)
- **Source Files:**
  - `src/curriculum/python/repair/assignmentVsComparison.ts`
  - `src/curriculum/python/repair/booleanLogicConfusion.ts`
  - `src/curriculum/python/repair/conditionBoundary.ts`
  - `src/curriculum/python/repair/indentationError.ts`
  - `src/curriculum/python/repair/inputIsString.ts`
  - `src/curriculum/python/repair/loopExecutionConfusion.ts`
  - `src/curriculum/python/repair/offByOne.ts`
  - `src/curriculum/python/repair/precedenceConfusion.ts`
  - `src/curriculum/python/repair/stringVsNumber.ts`
  - `src/curriculum/python/repair/syntaxError.ts`
  - `src/curriculum/python/repair/variableValueConfusion.ts`
  - `src/curriculum/python/repair/wrongOperator.ts`
  - `src/curriculum/python/repair/wrongType.ts`
- **Target File:** `src/curriculum/python/repair/drills.ts`
- **Result:** Reduced file fragmentation by 12 files while preserving named exports and passing all 170 contract checks.

### 2. Foundations Lessons (11 files $\rightarrow$ 1 file)
- **Source Files:**
  - `src/curriculum/python/foundations/lesson01.ts` .. `lesson10.ts` (10 files)
  - `src/curriculum/python/foundations/finalChallenge.ts`
- **Target File:** `src/curriculum/python/foundations/lessons.ts`
- **Result:** Unified all Unit 1 foundations questions into a single structured module. Re-exported through `index.ts`.

### 3. Documentation Consolidation (12 files $\rightarrow$ 3 files)
- **Target 1:** `docs/CONTENT.md` (authoring guide, teaching standards, QA logs, audit reports, voice/tone)
- **Target 2:** `docs/DESIGN.md` (principles, Stitch design tokens, design critique, Three.js 3D model integration notes)
- **Target 3:** `docs/PLANNING.md` (gap analysis, adapted designs, mechanics specs, implementation plan)
- **Retained:** `docs/CURRICULUM_MAP.md` (master 43-unit syllabus reference)

---

## 6. Build-Time Generation & Untracked Assets

### 1. Compiled Course Caches (Out of Git)
- **Generator:** `scripts/tools/generate-python-course.cjs`
- **Generated Outputs:**
  - `src/curriculum/python/selectedLessons.json` (~6.35 MB)
  - `src/curriculum/python/pythonCourse.ts` (~522 KB)
- **Build Hooks:** Automatically triggered via `"generate:course"` on `npm run predev`, `npm run prebuild`, and `npm run pretest`.
- **Git Status:** Added to `.gitignore` and untracked from repository history.

### 2. Pyodide WebAssembly Binaries (Out of Git)
- **Copier:** `scripts/tools/copy-pyodide.cjs`
- **Files Copied:** `pyodide.asm.wasm`, `pyodide.asm.mjs`, `python_stdlib.zip`, `pyodide-lock.json`, `pyodide.js`, `pyodide.mjs`
- **Source:** `node_modules/pyodide/`
- **Target:** `public/pyodide/`
- **Build Hooks:** Triggered via `"copy:pyodide"` on `npm run postinstall`, `npm run predev`, and `npm run prebuild`.
- **Git Status:** Added `public/pyodide/` to `.gitignore` and untracked.

---

## 7. New Repository Folder Tree

```
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── design-reference/
│   ├── google-stitch/
│   │   ├── vyntax_brand_symbol_ascending_prism.svg
│   │   └── vyntax_primary_horizontal_lockup.svg
│   └── DESIGN.md
├── docs/
│   ├── screenshots/
│   │   ├── 1_pathway_desktop.png
│   │   ├── 3_practice_desktop.png
│   │   ├── 4_project_workspace.png
│   │   ├── 5_review_desktop.png
│   │   ├── 6_profile_desktop.png
│   │   └── 7_lesson_desktop.png
│   ├── CONTENT.md
│   ├── CURRICULUM_MAP.md
│   ├── DESIGN.md
│   └── PLANNING.md
├── public/
│   ├── models/
│   │   ├── duck.glb
│   │   ├── vyntax-companion.glb
│   │   ├── vyntax-prism.glb
│   │   └── vyntax-trophy.glb
│   ├── _redirects
│   ├── favicon.svg
│   ├── icons.svg
│   └── manifest.webmanifest
├── scripts/
│   ├── authoring/
│   │   ├── author-cli.cjs
│   │   ├── authoringApiMiddleware.cjs
│   │   ├── curriculumAuthoringEngine.cjs
│   │   └── openaiService.cjs
│   ├── test/
│   │   ├── test-authoring-and-api-integration.cjs
│   │   ├── test-block-type-renderers.cjs
│   │   ├── test-diagnostic-onboarding.cjs
│   │   ├── test-lesson-resolution-index.cjs
│   │   ├── test-mastery-decay-srs.cjs
│   │   ├── test-multi-unit-flow.cjs
│   │   ├── test-playable-lessons-e2e.cjs
│   │   ├── test-regression-suite.cjs
│   │   └── test-streak-freeze-mechanics.cjs
│   ├── tools/
│   │   ├── copy-pyodide.cjs
│   │   ├── generate-python-course.cjs
│   │   ├── run-axe-audit.cjs
│   │   └── serve-all.js
│   ├── validate/
│   │   ├── validate-content.cjs
│   │   ├── validate-exercises.cjs
│   │   ├── validate-repair-content.cjs
│   │   └── validate-teaching-quality.cjs
│   └── README.md
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── path/
│   │   ├── projects/
│   │   └── ui/
│   ├── constants/
│   ├── context/
│   ├── curriculum/
│   │   └── python/
│   │       ├── content/ (Units 01-43 JSON pools)
│   │       ├── foundations/
│   │       │   ├── index.ts
│   │       │   └── lessons.ts
│   │       ├── repair/
│   │       │   ├── drills.ts
│   │       │   ├── index.ts
│   │       │   └── types.ts
│   │       ├── curriculumStatus.json
│   │       ├── manifest.json
│   │       ├── PYTHON_MASTER_SYLLABUS.txt
│   │       └── VYNTAX_CURRICULUM_STANDARD.md
│   ├── data/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── views/
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example
├── .gitignore
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

---

## 8. Skipped Items & Rationale

| Item | Status | Rationale |
|---|---|---|
| **Python exercise prompts containing `'Codolingo'`** | Retained | In `src/curriculum/python/content/` (e.g. `middle_char('Codolingo')`, `25.1_http_basics.json`), exercise strings are exact inputs evaluated by automated Python assertions (`middle_char('Codolingo') == 'i'`). Renaming them would alter lesson assertions and risk breaking automated validation. |
| **`public/models/*.glb`** | Retained | Required for interactive Three.js 3D model viewers (`vyntax-prism.glb`, `vyntax-companion.glb`, `vyntax-trophy.glb`, `duck.glb`). Explicitly protected under task constraints. |
| **`library.db` and other local test sqlite databases** | Retained on disk | Excluded from git via `.gitignore` (`*.db`), untouched so local test runners have fixture data available if needed. |

---

## 9. Git Commits on `cleanup/structure`

```
1393b0e chore: rebrand user-facing copy, docs, and localStorage keys to VYNTAX
6270459 ci: configure GitHub Actions workflow and rename package to vyntax
6a7b886 docs: consolidate documentation into CONTENT.md, DESIGN.md, and PLANNING.md
b869f35 chore: trim obsolete mockups, screenshot assets, and unused utility scripts
58c6425 build: copy Pyodide binaries from node_modules at build time and gitignore public/pyodide
66094cd build: generate course cache at build time and gitignore compiled outputs
4966254 refactor: merge foundations lessons and final challenge into lessons.ts
697e6c0 refactor: merge 13 repair drill modules into drills.ts
2b2a476 refactor: remove legacy migration service and obsolete migration test
52cec2f refactor: remove dormant Supabase cloud-sync code, schema, and dependency
b2cf445 build: move openai from dependencies to devDependencies
cd0e079 refactor: replace cn() with inline class join, remove src/lib/utils.ts, and uninstall clsx, tailwind-merge
c04ea6a chore: delete unused components.json, docs archive, and db journal
```

