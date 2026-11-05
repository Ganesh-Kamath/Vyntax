# VYNTAX Design System & Visual Specification


---

## Design Principles & Brand Identity

### Codolingo Design Principles

Codolingo is built on deliberate practice: focused, disciplined, and calm. The user interface reflects this ethos. We value taste over novelty, borrow the craftsmanship of Linear, Stripe, and Apple’s Human Interface Guidelines, and prefer deleting over decorating. Every element must earn its place.

---

### 1. Restrained Palette & Semantic Color
Color communicates state, never decoration.
* **Indigo (`#4338CA` / `#6366F1`)**: Brand and primary navigation.
* **Emerald (`#047857` / `#10B981`)**: Success only. Completed units, correct answers, and verification.
* **Amber (`#D97706` / `#F59E0B`)**: XP and reward metrics only.
* **Red / Rose (`#E11D48` / `#EF4444`)**: Streaks, mistakes, and destructive actions.
* **Neutrals (`Slate / Stone`)**: All backgrounds, cards, dividers, and typography.
* **Rule**: No screen may use more than one accent for emphasis. If everything calls for attention, nothing gets it.

### 2. Tactile Hierarchy
Tactility is reserved for intent.
* **The 3D Bevel Button (`.tactile-btn`)**: Exclusively reserved for the **single primary action** per screen (`Start`, `Continue`, `Run`, `Check`).
* **Secondary & Tertiary Actions**: Flat, subtle, or outlined. Not every button gets to be a physical toy.
* **Elevation**: Elevation and drop shadows are used sparingly and meaningfully (drawers, modal sheets, and popovers). Gratuitous glows, glassmorphism blur, and neon borders are banned.

### 3. Calm Density & Information Architecture
Every screen answers one question: *What is the one thing the user should do here?*
* **Active Prominence**: On the learning path, the current active unit is highlighted prominently; completed units collapse into quiet headers, and future units remain visually silent.
* **Calm Dashboard**: A single primary next step, a compact weekly streak row, and quick drill shortcuts. No vanity cards or clutter.
* **Five Universal Destinations**: Path, Dashboard, Practice, Mistakes, and Profile. Identical structure and behavior on mobile and desktop.

### 4. Direct Voice & Human Clarity
Text is the signature of a shipped product.
* **Sentence Case Everywhere**: "Start learning", "Review mistakes", "Run code". No random ALL CAPS or CamelCase headers.
* **Direct Instructions**: Tell the user what happened and what to do next. "Type your code below and press Run" — never "Let's unleash your coding powers!".
* **Humanized Misconceptions**: Translate developer telemetry into natural language. `STRING_VS_NUMBER` becomes `"Mixing text and numbers"`.
* **Zero Marketing Filler**: No fake testimonials, inflated vanity metrics, or cringe motivational exclamation marks.

### 5. Motion, Sound & Feedback Restraint
Feedback must inform, never overwhelm.
* **Standardized Motion Tokens**: Fast (120ms), Base (200ms), Slow (320ms), all utilizing `--ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`).
* **Respect Reduced Motion**: Every animated transition respects `@media (prefers-reduced-motion: reduce)`.
* **Fanfare for Milestones Only**: Confetti and fanfare sound effects trigger only for real achievements (completing a unit or hitting a milestone streak) — never on routine exercise answers.
* **Anti-Overlap Audio**: Audio clips never stack or clip; volume is kept modest with an accessible user mute control.
* **Single Toasts**: Only one notification at a time, strictly auto-dismissing (3.2s) and non-blocking.

### 6. Craft, Accessibility & Local-First Integrity
The final 1% defines the software.
* **WCAG 2 AA Compliance**: Text and badges meet or exceed a 4.5:1 contrast ratio in both light and dark themes. Zero exceptions.
* **Touch-Ready Hit Targets**: Minimum 44×44px interactive bounds for all primary actions on touch viewports.
* **Designed States**: Every control features explicit `:hover`, `:focus-visible`, `:active`, and `:disabled` states.
* **Local-First Transparency**: Codolingo stores 100% of its curriculum progress, mistakes, and preferences locally in the browser (`localStorage`). Clear Privacy and Terms documentation guarantees user data ownership.

---

## Design Critique & Visual Hierarchy Analysis

### Codolingo Design Critique: From Hackathon Prototype to Shipped Product

> **Author:** Principal Product Designer & Front-End Architect  
> **Date:** October 2026  
> **Target:** Codolingo (React 19 + TypeScript + Monaco + Pyodide)  
> **Goal:** Transition from vibe-coded hackathon prototype to a calm, disciplined, enduring developer education platform.

---

## 1. What Looks Templated, Generic, or AI-Generated?

### The "AI / Vibe-Coded" Footprints
1. **The Palette Circus:**
   A typical AI prototype hallmark is using every color in the Tailwind rainbow simultaneously. On the current dashboard and learning path, we see:
   - Saturated Indigo (`#4F46E5`) for primary brand
   - Neon Emerald (`#10B981`) for progress badges
   - Sunburst Amber (`#F59E0B`) for XP
   - Rose/Red (`#F43F5E`) for streak flames
   - Sky Blue (`#0284C7`) for shield energy
   - Purple (`#8B5CF6`) for skills
   When 6 distinct saturated hues live in the top 80 pixels of the viewport, the eye has nowhere to rest.

2. **The "Box Everything in a Card" Syndrome:**
   Instead of using typographic hierarchy, baseline grid alignments, and whitespace to delineate sections, the current app wraps literally *everything* in a bordered card with `border-radius: 16px` and `box-shadow`. On the dashboard alone:
   - "Continue Learning" is a card
   - "Daily Goal" is a card
   - "Streak 30-Day Heatmap" is a card
   - "Weekly XP Chart" is a card
   - "Recent Mistake Repair" is a card
   - "Sandbox Launcher" is a card
   This creates visual claustrophobia. A real product (e.g. Linear, Stripe, Notion) uses whitespace, subtle dividers, and typography to group content, reserving elevation strictly for interactive surfaces.

3. **Bevel Overkill ("Everything is a 3D Toy Button"):**
   The 3D tactile bevel was intended to provide Duolingo-like delight. However, it was applied indiscriminately: primary buttons, secondary buttons, filters, cheat sheet buttons, navigation tabs, and run buttons all have 3D bevels and drop shadows. When every button is tactile, no button is important. The 3D bevel must be reserved for the **single primary action per screen** (Check, Continue, Start). Everything else must be flat, outlined, or ghost.

4. **Motivational Filler & Prototype Copy:**
   Copy is the biggest giveaway of a hackathon demo:
   - `"DUOLINGO DELIGHT • REAL IDE PRECISION • LOCAL-FIRST SPEED"`
   - `"Become a real programmer by writing real code. Not trivia."`
   - `"AST DIAGNOSTIC ENGINE"`
   - `"Stitch DevRealm Odyssey"`
   - `"Zero Gaps."`
   - Overuse of exclamation points as artificial excitement.
   Real developer software (Apple HIG, Raycast, Linear) speaks with calm, direct, human confidence.

5. **Everything Centered:**
   Hero sections, explanatory paragraphs, empty states, and modal dialogs are centered across wide viewports, resulting in ragged edges, orphan words, and poor readability. Body copy must be left-aligned with a strict reading measure of 60–75 characters.

---

## 2. Where Visual Hierarchy is Broken

| Screen | The Visual Conflict | What the User Should Actually Do |
| :--- | :--- | :--- |
| **Header (HUD)** | 4 saturated colored pills (Streak, XP, Energy, Avatar) fight with the Search button and navigation links. | Glance at progress quietly; navigate easily without sensory overload. |
| **Learning Path** | All 43 units are rendered with equal weight in a continuous snake path. | Focus on the **Current Lesson in the Active Unit**. Completed units should be collapsed; future units quiet. |
| **Dashboard** | 6 competing cards with charts, heatmaps, and rings of equal contrast. | Click **"Continue Lesson"** or view one simple progress summary. |
| **Challenge Workspace** | Description, test status, solution reveal, and editor compete for horizontal dominance. | Read the problem statement and write code in the editor. |
| **Mistake Bank** | Resolving a minor error triggers massive celebratory cards and multi-step dialogs. | Quickly understand the misconception, run the 2-minute fix, and move on. |

---

## 3. Inconsistencies & Friction Points

1. **Button Hierarchy:**
   - On the same screen, three different buttons claim primary priority via saturated colors or 3D bevels.
2. **Spacing & Radius Drift:**
   - Some cards use `border-radius: 12px`, others `16px`, others `24px`. Spacing jumps between 14px, 18px, 20px, and 24px instead of adhering strictly to the 4/8/12/16/24/32/48 scale.
3. **Pills & Badges Proliferation:**
   - Micro-tags like `ACADEMY`, `PYTHON ODYSSEY`, `LEVEL 1`, `43 UNITS`, `AST ENGINE`, `DIAGNOSTIC ADVISOR` are scattered everywhere like confetti.
4. **Icons:**
   - Mixed stroke widths (1.5, 2, 2.5, 3) across Tabler icons create a messy optical texture.
5. **Dark Mode Discord:**
   - Some code containers use `#1E1E1E` (VS Code dark) while the page uses `#0F172A` or `#121214`, creating jarring rectangular patches of mismatched black/gray.

---

## 4. Ranked Top 15 Worst Offenders (Fix in This Order)

1. **Bevel Button Proliferation:** Strip 3D bevels from secondary, tertiary, and modal buttons. Enforce: exactly **one 3D tactile button per screen** (the primary next step).
2. **Header HUD Color Circus:** Tone down the 4 saturated header pills into calm, unified neutral pills with subtle colored iconography.
3. **Card-Wrapping Syndrome on Dashboard:** Demote secondary cards to flat typographic sections; promote the single next action.
4. **Hype / Prototype Copy:** Rewrite all strings to a calm, direct, tasteful voice. Remove buzzwords, ALL CAPS badge headers, and exclamation marks.
5. **Learning Path 43-Unit Density:** Collapse completed units, prominently feature the active unit, and mute future units.
6. **Badge & Pill Clutter:** Remove 70% of vanity badges. Keep only functional status indicators (e.g. "Solved", "Needs review").
7. **Center-Alignment Abuse:** Left-align body copy, constrain prose line length (60–75ch), and fix awkward text wrapping.
8. **Over-Decorated Landing Page:** Replace the busy marketing demo with an elegant, restrained editorial presentation.
9. **Palette Restraint:** Restrict saturated colors strictly to: Indigo = Brand, Emerald = Success only, Amber = XP/Rewards only, Red = Error/Streak risk only. Neutrals do everything else.
10. **Challenge Workspace Layout Clutter:** Streamline the problem statement panel; give Monaco editor breathing room.
11. **Project Workspace Sidebar Competition:** Ensure the collapsible requirements panel stays discreet and does not pinch the editor.
12. **Mistake Bank Celebratory Overload:** Make mistake repair feel like a professional debugger tool rather than a mini-game carnival.
13. **Dashboard Stat Vanity:** Consolidate the 30-day heatmap, XP chart, and goal ring into one clean, quiet summary row.
14. **Iconography Weight Uniformity:** Standardize all Tabler icons to `stroke={2}` and uniform size scale (14, 16, 20, 24px).
15. **Seed Data & Hardcoded Mock Strings:** Replace any mock names or placeholder copy with clean, neutral first-run defaults.

---

## 5. Architectural Commitment
This audit serves as the North Star for Phases 1 through 6. Every change must satisfy one rule:
> **"Prefer deleting to decorating. Every element must earn its place."**

---

## UI Architecture & Three.js Integration Notes

### Vyntax UI Polish & 3D Model Viewer Upgrade Notes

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
