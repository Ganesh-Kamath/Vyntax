# VYNTAX — Anti-AI Design System Specification

This specification defines the concrete visual, typographic, structural, and copywriting rules for the VYNTAX Learning Application and Marketing Website.

---

## 1. Brand Color System

| Token | Hex / Value | Role | Usage Rule |
|---|---|---|---|
| **Midnight Ink** | `#10131C` | Primary dark canvas (`--bg-app`) | Marketing background, dark-mode app canvas, IDE outer frame |
| **Surface Slate** | `#151926` | Elevated dark panel (`--bg-surface`) | Panels, code frames, modals, IDE toolbars |
| **Surface Subtle** | `#121621` | Recessed dark surface | Terminal output stream, code blocks, table headers |
| **Porcelain** | `#F1EEE7` | Light-mode canvas / Dark-mode primary text | Primary dark-mode ink; light-mode reading canvas for lessons |
| **Porcelain Paper** | `#FAF8F4` | Light-mode elevated surface | Lesson cards, light-mode panels |
| **Electric Periwinkle** | `#8EA8FF` | Primary brand accent (`--brand-primary`) | Primary CTA buttons, active focus rings, active nav/tab indicators, key links |
| **Periwinkle Hover** | `#A5BAFF` | Primary hover state | Hover state on primary buttons and interactive links |
| **Muted Slate** | `#9BA3B8` | Secondary text (dark) | Supporting paragraphs, captions, metadata |
| **Dim Slate** | `#6E778F` | Muted text (dark) | Disabled states, secondary metadata, timestamps |
| **Hairline Border** | `#22283A` (dark) / `#DED8CC` (light) | Structural dividers | `1px solid` section dividers, table rules, panel borders |
| **Semantic Success** | `#34D399` | Pass / Verified | Test passes, completed lessons, valid syntax |
| **Semantic Warning** | `#FBBF24` | Caution / Hint | Hint disclosures, partial progress |
| **Semantic Error** | `#F87171` | Failure / Syntax Error | Runtime errors, failed assertions, misconception alerts |

**Prohibited Color Practices:**
- No cyan/neon (`#00F5D4`) or purple-to-blue gradient headlines.
- No hardcoded GitHub-dark (`#0D1117`, `#161B22`, `#58A6FF`) in IDE views; map all IDE chrome to `--bg-app`, `--bg-surface`, `--code-surface`, and `--brand-primary`.
- No colored borders used purely for decoration.

---

## 2. Typography System (Implemented)

- **Display Font:** `'Instrument Sans', sans-serif` — reserved strictly for page titles (`h1`, `h2`) and primary brand wordmark. Weight `600`–`700`, tight tracking (`-0.025em` to `-0.035em`).
- **Body Font:** `'IBM Plex Sans', system-ui, sans-serif` — UI controls, lesson prose, descriptions. Base `15px`, line-height `1.5`–`1.65`, max measure `65ch` for reading blocks.
- **Monospace Font:** `'IBM Plex Mono', monospace` — **reserved strictly for code, filenames, keyboard shortcuts, and tabular numeric metrics (`tabular-nums`)**. Do **not** use monospace uppercase text as decorative kickers above every section heading.

---

## 3. Surface, Border & Elevation Rules

- **Hairline-First Architecture:** Prefer `1px solid var(--border-default)` horizontal/vertical rules and background contrast steps (`#10131C` → `#151926`) over drop shadows or glowing borders.
- **Radii Discipline:**
  - `6px` (`--radius-md`) for buttons, inputs, and inline badges.
  - `8px`–`12px` (`--radius-lg` / `--radius-xl`) for panels, code containers, and modals.
  - `9999px` (`--radius-full`) reserved **only** for status dots and small interactive filter chips—never for large CTA cards or search bars if square/6px fits better.
- **Zero Decorative Blur:** Avoid `backdrop-filter: blur(...)` on overlapping drawers where underlying text bleeds through (use opaque `--bg-surface` on fixed lesson feedback bars).

---

## 4. Layout & Composition Principles

1. **No Consecutive Card Grids:** Never place two multi-column card grids back-to-back. Alternate between ruled lists/tables, split editorial/visual layouts, full-bleed product frames, and compact interactive controls.
2. **Justified Cards Only:** Use cards only when items are peer-level interactive targets (e.g., course track selector or challenge grid) that need clear hit areas. Use ruled rows (`1px solid` dividers) for feature comparisons, curriculum indexes, and principles.
3. **Zero Hero Clutter:** Do not place announcement pills above the Hero `<h1>` or floating badges over product screenshots.

---

## 5. Iconography & Mascot Rules

- Use `@tabler/icons-react` (`Icon` component) consistently with uniform `1.75`–`2` stroke weight.
- **No Emoji as UI Icons:** Never render `⚡`, `🔥`, or similar Unicode emoji in place of vector icons.
- **Mascot Restraint:** Reserve the 3D VYNTAX companion (`ModelViewerFrame`) for subtle brand moments (e.g., empty/404 or optional profile/philosophy accent); do not embed heavy WebGL canvases inside primary dashboard metric cards.

---

## 6. Motion & Accessibility Principles

- **Purposeful Motion Only:** Transitions (`120ms`–`200ms cubic-bezier(0.16, 1, 0.3, 1)`) for hover, focus, tab switches, and drawer reveals. Remove continuous ambient animations and `SpotlightCard` mouse-tracking glows where they add visual noise without aiding comprehension.
- **Reduced Motion:** All animations and smooth scrolling must respect `@media (prefers-reduced-motion: reduce)` and `[data-reduced-motion="true"]`.
- **Keyboard & Focus:** Every interactive element must expose a visible `:focus-visible` `2px solid #8EA8FF` outline, semantic HTML (`<nav>`, `<main>`, `<button>`, `<label>`), and `Escape` dismissal on modals/lightboxes.

---

## 7. Copywriting Principles

1. **Specific Over Sloganeering:** State what the feature actually does (e.g., *"Run Python, TypeScript, and JavaScript directly in the browser with Monaco Editor and test assertions"* instead of *"Your ideas deserve a place to run"*).
2. **No Sci-Fi Telemetry Jargon:** Use clear engineering and learning terms (`Dashboard`, `Daily Goal`, `30-Day Activity`, `Next Lesson`, `Run & Test`).
3. **Honest CTAs:** Button labels must match their actual destination (`Open Workspace`, `Start Python Track`, `Explore Curriculum`), never implying an auth flow that does not exist.
