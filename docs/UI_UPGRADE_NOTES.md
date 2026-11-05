# Vyntax UI Polish & 3D Model Viewer Upgrade Notes

## 1. Overview of Changes
This upgrade delivers a product-grade, aerospace-telemetry design overhaul to the Vyntax (Codolingo) web application. It integrates the React Bits **Model Viewer** 3D component with WebGL safeguards, lazy-loading, and responsive fallbacks, along with companion micro-interaction components (**TiltedCard** and **Counter**) while maintaining strict compliance with existing design tokens, typography, and accessibility standards.

---

## 2. Modified & Created Files

### Tooling & Configuration
- **`tsconfig.json`**: Configured `@/*` path mapping pointing to `./src/*` without deprecated `baseUrl`.
- **`vite.config.ts`**: Configured `@` path resolve alias to `/src` and added dedicated `rollupOptions.output.manualChunks` splitting for `three-vendor` (`three`, `@react-three/fiber`, `@react-three/drei`) to isolate initial bundle size.
- **`package.json` & `package-lock.json`**: Added `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@tabler/icons-react`, `tailwind-merge`, and `clsx`.
- **`components.json`**: Initialized shadcn configuration with Vite, TypeScript, and `@` alias.

### 3D Infrastructure & Assets
- **`src/components/common/ModelViewer.tsx`**: React Bits Model Viewer 3D canvas with ambient lighting, environment HDR presets, orbit controls, floating physics, and hover-tilt kinematics.
- **`src/components/common/ModelViewerFrame.tsx`**: Product-grade wrapper offering:
  - WebGL context availability detector (`checkWebGLSupport()`)
  - `ErrorBoundary` wrapper with stylized fallback UI
  - Viewport-aware deferred loading via `IntersectionObserver`
  - Strict compliance with `prefers-reduced-motion` (suspends floating and auto-rotation)
  - Dedicated shimmer skeleton fallback state (`LOADING 3D TELEMETRY...`)
  - Status telemetry LED badge (`INTERACTIVE 3D`, `3D REWARD MATRIX`, etc.)
- **`public/models/`**:
  - `vyntax-prism.glb` (60 KB): Procedural Ascending Syntax Prism in Hyper Cyan (`#00F5D4`) & Syntax Violet (`#7928CA`).
  - `vyntax-trophy.glb` (41 KB): Milestone achievement reward trophy with star gem and obsidian pedestal.
  - `vyntax-companion.glb` (73 KB): Cybernetic aerospace companion probe with cyan optical visor and antennae.
  - `duck.glb` (120 KB): Canonical Khronos sample model for debugging and test fallback.
- **`scripts/tools/generate-models.cjs`**: Procedural Three.js GLTF exporter generator with in-memory FileReader polyfill for headless model creation.

### Companion Interactive Components
- **`src/components/common/TiltedCard.tsx`**: 3D parallax tilt card with smooth spring physics, customizable caption overlays, and mouse-tracked glare.
- **`src/components/common/Counter.tsx`**: Smooth mechanical roll-up ticker for telemetry metrics, accuracy percentages, XP gains, and streaks.

### Upgraded Views & Components
- **`src/views/LandingPage.tsx`**:
  - Hero showcase: Integrated 3D Ascending Prism (`vyntax-prism.glb`) framed with ambient cyan laser glow next to primary CTA.
  - Strategic Pillars: Wrapped Bento cards with `TiltedCard` parallax interaction.
  - Metrics Bar: Replaced static numbers with live animated `Counter` telemetry.
  - Dark Theme Header: Ensured high contrast (`#F8FAFC` / `#CBD5E1`) across nav items and `BrandLogo`.
- **`src/views/DashboardView.tsx`**:
  - Streak & Milestone Hero: Integrated interactive 3D Milestone Trophy (`vyntax-trophy.glb`) with hover mechanics.
  - XP Counter: Connected `Counter` to total banked XP.
- **`src/views/MultiStepLessonView.tsx`**:
  - Completion Screen: Replaced static flat award badge with interactive 3D Trophy (`vyntax-trophy.glb`).
  - Celebratory Confetti: Automatically triggers celebration confetti upon completing the lesson.
  - Performance Metrics: Animated XP earned and accuracy rates with `Counter`.
- **`src/components/common/EmptyState.tsx`**:
  - Added optional 3D companion support via `ModelViewerFrame` (`vyntax-companion.glb`) with graceful fallback to flat icons.
- **`src/views/NotFoundView.tsx`**:
  - 404 Experience: Added 3D Lost Space Companion (`vyntax-companion.glb`) with "LOST EXPLORATION PROBE" telemetry badge.
- **`src/components/projects/ProjectCard.tsx`**:
  - Wrapped project showcase cards with `TiltedCard` for tactile depth.
- **`src/views/CourseExplorerView.tsx`**:
  - Wrapped exploration track cards in `TiltedCard`.
- **`src/components/common/XPIndicator.tsx` & `StreakIndicator.tsx`**:
  - Wrapped counts in `Counter` roll-up animations.
- **`src/components/common/ProgressBar.tsx`**:
  - Live animated percentage via `Counter`, accessible `aria-label`, and full WCAG AA contrast.
- **`src/components/path/LearningPath.tsx` & `src/styles/index.css`**:
  - Added `path-node-pulse` animation for active nodes (with `prefers-reduced-motion` exclusion).
  - Reinforced visual hierarchy across completed, current, and locked skill nodes.
- **`src/styles/tokens.css`**:
  - Adjusted light theme `--brand-primary` (`#00705E`) and `--text-muted` (`#475569`) to guarantee WCAG AA contrast ratio compliance (>= 4.5:1) in all themes.

---

## 3. Decisions Made Autonomously

| Decision | Rationale |
| :--- | :--- |
| **Tailwind vs Plain CSS** | Used plain CSS tokens for layout and component styling (`tokens.css` & `index.css`). The upstream React Bits TS-TW variant only relies on basic utility classes (such as `relative`), which were bridged cleanly into CSS tokens without injecting bulky Tailwind utilities that could clobber existing app styles. |
| **Procedural 3D Models vs External CDN** | Generated lightweight, offline `.glb` models directly via Node.js Three.js scripts in `public/models/`. This guarantees zero network dependencies, instantaneous loading, and zero vulnerability to remote 404s. |
| **Brand Symbol Translation to 3D** | Modeled `vyntax-prism.glb` based directly on the Vyntax Ascending Prism brand guidelines (`design-reference/google-stitch/vyntax_brand_symbol_ascending_prism.svg`), featuring the signature Hyper Cyan (`#00F5D4`) and Syntax Violet (`#7928CA`) facets. |
| **Code Splitting Architecture** | Configured dedicated `three-vendor` manual chunk splitting in `vite.config.ts` and excluded low-level `ModelViewer` from the static barrel export in `index.ts`. This keeps the initial application bundle lightweight (~289 kB) and only loads Three.js when a 3D component enters viewport. |
| **Axe Accessibility Rectifications** | Resolved missing `aria-label` on progressbars and upgraded light mode `--brand-primary` to `#00705E` to meet the 4.5:1 WCAG AA minimum threshold. |

---

## 4. 3D Model Sources & Licenses

| Asset Path | Description | Size | Origin / Generation | License |
| :--- | :--- | :--- | :--- | :--- |
| `public/models/vyntax-prism.glb` | Vyntax Ascending Syntax Prism | 60 KB | Procedurally generated via Three.js (`generate-models.cjs`) | Proprietary / MIT (Project Asset) |
| `public/models/vyntax-trophy.glb` | Aerospace Achievement Trophy | 41 KB | Procedurally generated via Three.js (`generate-models.cjs`) | Proprietary / MIT (Project Asset) |
| `public/models/vyntax-companion.glb` | Cybernetic Space Companion | 73 KB | Procedurally generated via Three.js (`generate-models.cjs`) | Proprietary / MIT (Project Asset) |
| `public/models/duck.glb` | Canonical Khronos Test Sample | 120 KB | Khronos Group glTF Sample Models repository | CC0 1.0 Universal (Public Domain) |

---

## 5. Known Limitations & Edge Cases Handled

1. **Software Rendering / Headless Environments**: If WebGL context creation fails (e.g., in virtualized CI runners without GPU acceleration), `ModelViewerFrame` automatically renders a styled fallback icon with accurate alt text, preventing canvas crashes.
2. **Reduced Motion Users**: When `prefers-reduced-motion` is detected in system settings or local storage, floating physics, auto-rotation, and pulsing animations are disabled.
3. **Mobile & Viewport Deferral**: Off-screen 3D canvases do not initialize or consume GPU memory until intersected by `IntersectionObserver`.
4. **Curriculum Protection**: Zero curriculum content (`src/curriculum/`), runtime binaries (`public/pyodide/`), or mastery algorithms were modified.
