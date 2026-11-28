# VYNTAX (Codolingo) Repository Cleanup Report

**Branch**: `cleanup/structure`  
**Date**: November 5, 2026  
**Status**: Clean & Verified (All Builds & Gates Passing)

---

## 1. Executive Summary

A comprehensive structural cleanup of the repository was completed on branch `cleanup/structure`. The cleanup followed strict automated verification gates (`npm run build`, `npm test`, `npm run validate`, and `npm run test:teaching`) after every single commit.

- **Total disk space saved**: ~2.6 MB of repository clutter, obsolete dumps, and duplicate zip archives removed.
- **Dead views and components removed**: 8 files (1,610 lines of dead code).
- **Code cleanliness**: Unused local imports and dead state variables eliminated across active views.
- **Hard Rules & Invariants**: 100% preserved. Zero client-side leaks of authoring or OpenAI dependencies; `.env` was never committed; Supabase schema, Netlify configs, and core service architectures remain untouched.

---

## 2. Baseline vs. Post-Cleanup Comparison

### A. Bundle Size & Build Stats
| Metric | Baseline (Pre-Cleanup) | Post-Cleanup | Delta |
| :--- | :--- | :--- | :--- |
| **`npm run build`** | Success (7,152 modules) | Success (7,152 modules) | Stable |
| **Total `dist/` Size** | 29.134 MB | 29.133 MB | -0.001 MB (Leaner JS chunks) |
| **Dead View Chunks** | Generated unused chunks for CourseDetail/Explorer | Eliminated | -2 dead chunks |

*(Note: The `dist/` total includes the static WebAssembly Python runtime `public/pyodide/pyodide.asm.wasm` (9.6 MB), `python_stdlib.zip` (2.5 MB), and 3D GLTF models, which are strictly required for offline client execution.)*

### B. Test Suite Results
| Script / Test Suite | Baseline | Post-Cleanup | Status |
| :--- | :--- | :--- | :--- |
| **`npm test` (10 test suites)** | 10 / 10 PASS | 10 / 10 PASS | **100% PASS** |
| `validate-repair-content.cjs` | 170 / 170 passed | 170 / 170 passed | PASS |
| `test-regression-suite.cjs` | 17 / 17 passed | 17 / 17 passed | PASS |
| `test-mastery-migration.cjs` | 15 / 15 passed | 15 / 15 passed | PASS |
| `test-lesson-resolution-index.cjs` | 27 / 27 passed | 27 / 27 passed | PASS |
| `test-block-type-renderers.cjs` | 18 / 18 passed | 18 / 18 passed | PASS |
| `test-multi-unit-flow.cjs` | 15 / 15 passed | 15 / 15 passed | PASS |
| `test-authoring-and-api-integration.cjs`| 20 / 20 passed | 20 / 20 passed | PASS |
| `test-streak-freeze-mechanics.cjs` | 9 / 9 passed | 9 / 9 passed | PASS |
| `test-mastery-decay-srs.cjs` | 10 / 10 passed | 10 / 10 passed | PASS |
| `test-diagnostic-onboarding.cjs` | 5 / 5 passed | 5 / 5 passed | PASS |
| **`npm run validate`** | 821 / 821 PASS | 821 / 821 PASS | **100% PASS** |
| **`npm run test:teaching`** | 36 / 36 PASS (0 defects) | 36 / 36 PASS (0 defects) | **100% PASS** |
| **`npm run test:content`** | Units 1-6 playable | Units 1-6 playable | Baseline unchanged |
| **`npm run test:e2e`** | Requires port 3030 | Requires port 3030 | Baseline unchanged |

---

## 3. Files Deleted

### A. Repository Root Clutter & Obsolete Artifacts
| File / Directory | Size | Reason for Deletion |
| :--- | :--- | :--- |
| `stitch_vyntax_brand_identity_system.zip` | 2,137,522 B (~2.1 MB) | Exact duplicate zip archive. All assets were already unzipped into `design-reference/google-stitch/stitch_vyntax_brand_identity_system/`. |
| `link.txt` | 49,131 B (~49 KB) | Obsolete dump of 434 raw GitHub URLs from past commit history. Completely unreferenced in any code. |
| `app.log` | 414 B | Stale runtime log file left behind after local startup tests. |
| `output/` | 0 B | Empty directory left over from previous batch transforms. |
| `test-results/` | ~500 KB | Generated test outputs (`qa-browser-unit*.json`) and Playwright screenshots (`deliverable-screenshots/*.png`) from prior test runs. |
| `scripts/test/hostile-tester-e2e.cjs` | 13,805 B | Corrupted binary file consisting entirely of 13,805 null bytes (`0x00`). Not referenced in `package.json` or imported anywhere. |

### B. Dead Views, Unused Layout Components & Orphaned Data
| File | Lines | Reason for Deletion |
| :--- | :--- | :--- |
| `src/views/LessonView.tsx` | 316 lines | Obsolete single-step lesson view replaced by `MultiStepLessonView.tsx`. Zero references in router or views. |
| `src/views/CourseExplorerView.tsx` | 275 lines | Unused view with no route in `App.tsx` or navigation links. |
| `src/views/CourseDetailView.tsx` | 370 lines | Unused view with no route in `App.tsx` or navigation links. |
| `src/views/ProgressView.tsx` | 280 lines | Unused view with no route in `App.tsx`. Replaced by Dashboard/Profile. |
| `src/components/layout/Sidebar.tsx` | 203 lines | Desktop sidebar component never imported anywhere (`App.tsx` uses custom top navigation + responsive `BottomNav.tsx`). |
| `src/components/layout/TopBar.tsx` | 137 lines | Header component never imported anywhere (`App.tsx` uses inline custom header). |
| `src/data/concepts.ts` | 66 lines | Orphaned data file whose only consumer was the deleted `ProgressView.tsx`. Zero references remaining. |
| `src/constants/flags.ts` | 10 lines | Unused feature flag configuration file never imported anywhere in the project. |

---

## 4. Files Relocated / Merged

| Original Path | Target Path | Rationale |
| :--- | :--- | :--- |
| `UI_UPGRADE_NOTES.md` | `docs/UI_UPGRADE_NOTES.md` | Relocated root markdown documentation into the central `docs/` folder to keep the root directory lean. |
| `research/output/adapted_designs.md` | `docs/research/adapted_designs.md` | Consolidated separate `research/output/` directory into `docs/research/` alongside project specifications. |
| `research/output/gap_analysis.md` | `docs/research/gap_analysis.md` | Consolidated into `docs/research/`. |
| `research/output/implementation_plan.md` | `docs/research/implementation_plan.md` | Consolidated into `docs/research/`. |
| `research/output/mechanics_spec.md` | `docs/research/mechanics_spec.md` | Consolidated into `docs/research/`. |

---

## 5. Cleaned Up Unused Imports & State Variables

The following active files were cleaned to remove unused imports and dead local state:
- `src/views/DashboardView.tsx`: Removed unused `Badge`, `Card`, and `TiltedCard` imports.
- `src/views/PracticeView.tsx`: Removed unused `Badge` and `EmptyState` imports.
- `src/views/ProfileView.tsx`: Removed unused `Card` import.
- `src/views/LandingPage.tsx`: Removed unused `testPassed` state and its setter.
- `src/views/ProjectWorkspaceView.tsx`: Removed dead `activeTab` state and unused setter call.
- `src/views/practice/PracticeWorkspaceHeader.tsx`: Removed unused `SUPPORTED_LANGUAGES` import and unrendered `onSelectLanguage` destructured prop.
- `src/components/path/LearningPath.tsx`: Removed unused `isLockedUnit` local variable.
- `src/context/AppContext.tsx`: Removed unused `Course` type import (used `LearningCourse`).
- `src/services/codeExecutionService.ts`: Removed unused `TestResult` type import.
- `src/services/practiceChallengeService.ts`: Removed unused `LessonBlock` type import.
- `src/types/question.ts`: Removed unused `DiagnosticRule` import.

---

## 6. Commit Log on `cleanup/structure`

Each change was isolated in a single logical commit and verified through the full test and build gate:
1. `85f57db`: `chore: remove obsolete link dump and corrupted hostile tester script`
2. `88350cf`: `docs: relocate root upgrade notes and research specs to docs/`
3. `d19dad5`: `refactor: remove dead views, unused layout components, and orphaned data files`
4. `e8ab5cf`: `refactor: remove unused local imports and dead state variables`

*(Preceded by baseline setup commit on current branch: `9f762fb`: `build: track netlify config, redirects, and ignore .netlify cache`)*

---

## 7. Security & Integrity Verification

- **API Keys / Secrets Scan**:
  - `git log --all --full-history -- .env`: Output is completely empty. `.env` has **never** been committed to git history.
  - Regex pattern scan for OpenAI/Google/Supabase service role keys (`sk-`, `AIzaSy`, `BEGIN PRIVATE KEY`): **Zero leaked secrets found**.
- **Client Bundle Isolation**:
  - Confirmed: `src/` contains **0 imports** from `scripts/`. Authoring tools and OpenAI API keys are strictly confined to build scripts and never bundle into client artifacts.
- **Environment Variables**:
  - Confirmed: Only `import.meta.env.DEV`, `import.meta.env.VITE_SUPABASE_URL`, and `import.meta.env.VITE_SUPABASE_ANON_KEY` are referenced in `src/`. All follow the required `VITE_` prefix.
- **`npm audit` Findings (Report Only)**:
  - `DOMPurify <= 3.4.16` (Critical): Transitive dependency via `@monaco-editor/react` -> `monaco-editor`. Fix available upstream in newer Monaco Editor releases.
  - `vite 8.3.0 - 8.3.2` (High): Dev server launch-editor Windows argument escaping. Fix available in `npm audit fix` / newer Vite patch releases.
  - Per instructions, dependencies were not altered during structural cleanup.

---

## 8. Duplicated Sources of Truth (Analysis & Recommendation)

### Finding:
In `src/curriculum/python/`:
1. `selectedLessons.json` (6,658,232 bytes, ~6.6 MB)
2. `pythonCourse.ts` (537,567 bytes, ~537 KB)

Both of these files are **compiled outputs** generated by:
`node scripts/tools/generate-python-course.cjs`
This tool reads:
- `src/curriculum/python/manifest.json` (~493 KB)
- `src/curriculum/python/content/**/*.json` (Individual unit lesson files)

### Architectural Recommendation:
Currently, the 6.6 MB `selectedLessons.json` and 537 KB `pythonCourse.ts` are committed directly to Git. 
**Proposed future change**:
1. Add an `npm run prebuild` step to `package.json` that executes `node scripts/tools/generate-python-course.cjs`.
2. Add `src/curriculum/python/selectedLessons.json` and `src/curriculum/python/pythonCourse.ts` to `.gitignore`.
3. This will instantly shrink Git repository history by over 7 MB per version without changing client runtime behavior.

---

## 9. "Needs My Review" / Items Intentionally Skipped & Why

1. **`src/curriculum/python/repair/*.ts` (13 individual misconception modules)**:
   - *Why skipped*: While each module is small (~4.5 KB) and follows an identical 4-step structure, the automated test suite in `scripts/validate/validate-repair-content.cjs` line 24 explicitly checks for each specific file by name on disk (`drillFiles = ['assignmentVsComparison.ts', 'stringVsNumber.ts', ...]`). Merging these into a single `drills.ts` would cause `npm test` to fail unless the test script is simultaneously rewritten.
   - *Recommendation*: If desired, update `validate-repair-content.cjs` to iterate exported tags rather than physical file paths, allowing consolidation into a single `repairDrills.ts` module.

2. **`ModelViewer.tsx` vs. `ModelViewerFrame.tsx`**:
   - *Why skipped*: `ModelViewerFrame.tsx` dynamically lazy-loads `ModelViewer.tsx` via `React.lazy(() => import('./ModelViewer'))`. Keeping them separate ensures that Three.js, React Three Fiber, and Drei (~1.1 MB vendor bundle) are only loaded when a 3D frame is actually mounted in the DOM. Merging them would eliminate this code-splitting boundary.

3. **`ErrorBoundary.tsx` unused React import**:
   - *Why skipped*: Hard Rule explicitly forbids editing `ErrorBoundary.tsx` ("NEVER delete, weaken, merge away, or edit: ... ErrorBoundary"). Left completely untouched.

4. **`@supabase/supabase-js` in `package.json`**:
   - *Why skipped*: Flagged by Knip as an unused dependency in the main application flow, but it is imported by `src/services/supabaseClient.ts` which is protected by the Hard Rule. Left installed.

---

## 10. Cleaned Project Directory Structure

```text
Codolingo/
├── .github/
│   └── workflows/ci.yml
├── design-reference/
│   └── google-stitch/
│       ├── vyntax_brand_symbol_ascending_prism.svg
│       ├── vyntax_primary_horizontal_lockup.svg
│       └── stitch_vyntax_brand_identity_system/
├── docs/
│   ├── CONTENT_GUIDE.md
│   ├── CONTENT_QA.md
│   ├── CURRICULUM_MAP.md
│   ├── DESIGN_CRITIQUE.md
│   ├── DESIGN_PRINCIPLES.md
│   ├── TEACHING_AUDIT_REPORT.md
│   ├── TEACHING_CONTENT_STANDARD.md
│   ├── UI_UPGRADE_NOTES.md            <- (Relocated from root)
│   ├── VOICE.md
│   ├── archive/
│   ├── research/                       <- (Relocated from research/output/)
│   │   ├── adapted_designs.md
│   │   ├── gap_analysis.md
│   │   ├── implementation_plan.md
│   │   └── mechanics_spec.md
│   └── screenshots/
├── public/
│   ├── _redirects
│   ├── favicon.svg
│   ├── icons.svg
│   ├── manifest.webmanifest
│   ├── models/ (duck, companion, prism, trophy .glb)
│   └── pyodide/ (pyodide.js, wasm, mjs, stdlib zip)
├── scripts/
│   ├── README.md
│   ├── authoring/
│   │   ├── author-cli.cjs
│   │   ├── authoringApiMiddleware.cjs
│   │   ├── curriculumAuthoringEngine.cjs
│   │   └── openaiService.cjs
│   ├── test/ (10 regression & verification test suites)
│   ├── tools/ (generators, axe audit, local server)
│   └── validate/ (exercise, content & quality validators)
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── common/ (20 reusable accessible components)
│   │   ├── layout/
│   │   │   └── BottomNav.tsx
│   │   ├── path/ (LearningPath.tsx)
│   │   ├── projects/ (ProjectCard.tsx)
│   │   └── ui/ (Icon.tsx)
│   ├── constants/
│   │   └── mastery.ts
│   ├── context/
│   │   └── AppContext.tsx
│   ├── curriculum/python/
│   │   ├── content/ (unit_01 to unit_06 JSON lessons)
│   │   ├── foundations/
│   │   ├── repair/ (13 targeted diagnostic modules)
│   │   ├── CODOLINGO_CURRICULUM_STANDARD.md
│   │   ├── curriculumStatus.json
│   │   ├── manifest.json
│   │   ├── pythonCourse.ts
│   │   ├── PYTHON_MASTER_SYLLABUS.txt
│   │   └── selectedLessons.json
│   ├── data/
│   │   ├── courses.ts
│   │   ├── pathCurriculum.ts
│   │   └── projectsData.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── services/
│   │   ├── codeExecutionService.ts
│   │   ├── courseService.ts
│   │   ├── curriculumSelector.ts
│   │   ├── masteryService.ts
│   │   ├── migrationService.ts
│   │   ├── placementDiagnosticService.ts
│   │   ├── practiceChallengeService.ts
│   │   ├── practiceStorageService.ts
│   │   ├── progressionService.ts
│   │   ├── pyodideWorker.ts
│   │   ├── storageService.ts
│   │   └── supabaseClient.ts
│   ├── styles/
│   │   ├── index.css
│   │   └── tokens.css
│   ├── types/
│   │   ├── index.ts
│   │   ├── languages.ts
│   │   └── question.ts
│   ├── utils/
│   │   ├── audio.ts
│   │   ├── confetti.ts
│   │   └── formatters.ts
│   └── views/
│       ├── ChangelogView.tsx
│       ├── DashboardView.tsx
│       ├── LandingPage.tsx
│       ├── MistakeReviewView.tsx
│       ├── MultiStepLessonView.tsx
│       ├── NotFoundView.tsx
│       ├── OnboardingView.tsx
│       ├── PracticeView.tsx
│       ├── PrivacyView.tsx
│       ├── ProfileView.tsx
│       ├── ProjectWorkspaceView.tsx
│       ├── TermsView.tsx
│       └── practice/
├── supabase/
│   └── schema.sql
├── .env.example
├── .gitignore
├── components.json
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

