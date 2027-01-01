# VYNTAX

> **"Learn to code. Practice with purpose. Become a developer."**  
> Interactive Python & Systems mastery through deliberate practice and flight telemetry.  
> Learn → Code → Make Mistakes → Understand Why → Repair → Master.

VYNTAX is a modern, high-precision educational engineering platform built to guide learners from first syntax principles to production-grade software architecture. Inspired by the **Google Stitch Design Identity System** ("Cybernetic Precision & Dark Flight Telemetry"), VYNTAX couples deep pedagogical diagnostics with browser-native Python execution (WebAssembly via Pyodide), cognitive misconception tracking, and an active **Fix-It Lab** that guides learners through systematic 4-step repair drills whenever they encounter an error.

---

## Design System & Brand Identity

VYNTAX's visual language is established by the Google Stitch Brand Identity system:

- **Ascending Syntax Prism (`#00F5D4` & `#7928CA`):** Symbolizes the transformation from raw character input to compiled, illuminated execution.
- **Surface Hierarchy:** Deep Obsidian (`#0A0D14`), Flight Telemetry Panels (`#101524`), and Tactical Raised Cards (`#161D31`).
- **Typography:**
  - **Headings & Badges:** `Space Grotesk` (Technical, Geometric, High-Tech)
  - **Body & Explanations:** `Inter` (Precise, Modern Humanist)
  - **Code & Telemetry Data:** `JetBrains Mono` (Monospaced, Clean Ligatures)
- **Visual Telemetry:** Status beacons, graticule gridlines, fuel ring gauges, radar activity heatmaps, and syntax glow accents.

---

## Visual Showcase

| Learning Path & Mission Matrix | Interactive Lesson Runner & IDE |
|:---:|:---:|
| ![Learning Path](docs/screenshots/1_pathway_desktop.png) | ![Lesson Runner](docs/screenshots/7_lesson_desktop.png) |

| Fix-It Lab & Mistake Bank | Interactive Project Workspace |
|:---:|:---:|
| ![Mistake Review](docs/screenshots/5_review_desktop.png) | ![Project Workspace](docs/screenshots/4_project_workspace.png) |

| Practice Arena | Profile, Flight Telemetry & Achievements |
|:---:|:---:|
| ![Practice Arena](docs/screenshots/3_practice_desktop.png) | ![Profile](docs/screenshots/6_profile_desktop.png) |

---

## Key Features

- **Browser-Native Python Execution:** Runs real Python 3.12 code client-side inside a sandboxed Web Worker using Pyodide (WebAssembly). No backend servers, API keys, or cloud execution environments required.
- **Playable Units 1–6 (821 Audited Exercises):**
  - **Unit 1:** Python Foundations (Syntax, print, comments, execution model)
  - **Unit 2:** Variables & Data Types (Dynamic typing, integers, floats, booleans, casting)
  - **Unit 3:** Numbers & Arithmetic Operators (PEMDAS, integer division, modulo, exponents)
  - **Unit 4:** Strings & Basic Operations (Indexing, slicing, concatenation, methods)
  - **Unit 5:** Conditionals & Decision Making (if/elif/else, comparisons, boolean logic)
  - **Unit 6:** Loops & Repetition (while, for, range, break, continue, nested loops, guessing game project)
  - *Units 7–43 are clearly marked as roadmap / coming soon.*
- **Cognitive Mistake Bank & Fix-It Lab:**
  - Diagnoses errors against 13 categorized cognitive misconceptions (e.g., `OFF_BY_ONE`, `STRING_VS_NUMBER`, `LOOP_EXECUTION_CONFUSION`).
  - Standalone 4-step repair drills: **1. Spot It → 2. Understand Why → 3. Fix It → 4. Prove It**.
- **Deliberate Mastery Model:**
  - Skill mastery is dynamically computed from first-attempt accuracy, hints used, and mistake recurrence (0 to 5 pips).
  - Never hardcoded to 5 pips on first completion.
- **Local-First & Offline Ready:**
  - Progress, XP, streaks, levels, daily goals, and achievements persist entirely in `localStorage`.
  - Fully functional without an active internet connection.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Core Framework** | React 19 + TypeScript |
| **Design System** | Google Stitch Design Tokens (Obsidian `#0A0D14`, Hyper-Cyan `#00F5D4`, Syntax Violet `#7928CA`) |
| **Build & Tooling** | Vite 8 + Rolldown bundler |
| **Code Execution** | Pyodide (Python 3.12 WebAssembly runtime in a Dedicated Web Worker) |
| **Code Editor** | Monaco Editor (`@monaco-editor/react`) |
| **Interactive Exercises** | `@dnd-kit` (Drag & drop code ordering), Tabler Icons |
| **Typography** | Space Grotesk, Inter, JetBrains Mono |
| **Quality & Testing** | Playwright, Axe-core (Accessibility audit), Node.js test runners |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) version 20 or higher
- [npm](https://www.npmjs.com/) version 10 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Ganesh-Kamath/Codolingo.git
cd Codolingo

# Install dependencies
npm install
```

### Running the Application

```bash
# Start the Vite development server (port 3030)
npm run dev
```

Open [http://localhost:3030](http://localhost:3030) in your browser.

### Building for Production

```bash
# Typecheck with TypeScript and compile production bundle
npm run build

# Preview the production build locally
npm run preview
```

---

## Validation & Automated Testing

VYNTAX enforces strict quality gates to guarantee curriculum accuracy, Python assertion correctness, and progression integrity.

```bash
# Run the authoritative curriculum exercise quality gate (audits all 821 exercises in Units 1-6)
npm run validate

# Run TypeScript check, core unit/integration suites (18 suites), content & teaching gates
npm run test:ci

# Run the complete production preview Playwright E2E, Accessibility (axe-core), & PWA Offline suite
npm run build
npm run test:browser:all
```

---

## Repository Structure

```
vyntax/
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI (build, validate, test on push)
├── design-reference/            # Brand design tokens & SVG assets from Google Stitch
├── docs/
│   ├── README.md                # Documentation catalog & index
│   ├── CONTENT.md               # Curriculum & exercise design principles, standards, QA
│   ├── CURRICULUM_MAP.md        # Syllabus specifications across Units 1–43
│   ├── DESIGN.md                # Design system, visual principles, critique, UI notes
│   ├── PLANNING.md              # Engineering, gap analysis, mechanics spec, roadmap
│   ├── reports/                 # Milestone cleanup reports & architectural audits
│   └── screenshots/             # Showcase application screenshots
├── public/
│   ├── favicon.svg              # Brand icon (Ascending Syntax Prism)
│   ├── manifest.webmanifest     # PWA manifest
│   └── pyodide/                 # Bundled WebAssembly binaries for offline execution
├── scripts/
│   ├── authoring/               # AI curriculum generation, prompt engine & draft persistence
│   ├── test/                    # Automated regression & integration test suites
│   ├── tools/                   # Developer utilities (Pyodide copy, course generator)
│   ├── validate/                # Exercise auditors and schema validators
│   └── README.md                # Comprehensive documentation of scripts
├── src/
│   ├── components/              # UI components (Path, Common, Navigation, Modals)
│   ├── constants/               # Mastery labels, levels, and app constants
│   ├── context/                 # AppContext (Progression, state, user profile)
│   ├── curriculum/              # Python curriculum definitions
│   │   └── python/
│   │       ├── content/         # JSON exercise candidate pools for Units 01–43
│   │       ├── foundations/     # Unit 1 TypeScript question definitions
│   │       ├── repair/          # 4-step repair drills for 13 misconception tags
│   │       ├── pythonCourse.ts  # Master course graph (units, skills, lessons)
│   │       └── curriculumStatus.json # Verified playable unit status manifest
│   ├── services/                # Pyodide worker, code execution, mastery, and progression
│   ├── views/                   # Route views (Learning Path, Lesson Runner, Review, Practice, Profile)
│   └── App.tsx                  # Root application router and shell
├── .env.example                 # Example configuration file
├── .gitignore                   # Ignore patterns for builds, runtime databases, and logs
├── package.json                 # Project dependencies and script commands
└── tsconfig.json                # TypeScript compiler configuration
```

---

## How to Add or Modify a Lesson

VYNTAX lessons are authored using a **15-question session pool** designed to provide diverse pedagogical challenges:

1. **Locate or Create the Content File:**
   - Units 2–43 live in `src/curriculum/python/content/unit_XX/`.
   - Each lesson is a JSON file named after its ID and topic (e.g., `src/curriculum/python/content/unit_06/6.4_the_for_loop.json`).

2. **Structure the Lesson JSON:**
   ```json
   {
     "id": "6.4",
     "title": "The for Loop",
     "unit": "unit_06",
     "items": [
       {
         "id": "6.4_cand_1",
         "type": "micro_lesson",
         "title": "Iterating Over Sequences",
         "contentMarkdown": "# The for Loop\nIn Python, a `for` loop iterates over items..."
       },
       {
         "id": "6.4_cand_2",
         "type": "multiple_choice",
         "prompt": "What does a `for` loop in Python primarily do?",
         "options": [
           "Iterates over items in an iterable sequence",
           "Repeats indefinitely until memory is exhausted",
           "Compiles bytecode to machine language",
           "Defines a new variable scope"
         ],
         "correct_answer": "Iterates over items in an iterable sequence",
         "explanation": "A for loop steps through items in an iterable one by one."
       },
       {
         "id": "6.4_cand_3",
         "type": "write_the_code",
         "prompt": "Write a loop that prints the numbers 1, 2, and 3 using range(1, 4).",
         "starter_code": "for n in range(1, 4):\n    # print each number\n    pass",
         "solution_code": "for n in range(1, 4):\n    print(n)",
         "test_cases": [
           {
             "input": "",
             "expected_output": "1\n2\n3"
           }
         ],
         "misconception_tag": "OFF_BY_ONE"
       }
     ]
   }
   ```

3. **Follow Content Quality Guidelines:**
   - **Supported Exercise Types:** `micro_lesson`, `multiple_choice`, `output_prediction`, `fill_in_the_blank`, `write_the_code`, `fix_the_code`, `mini_challenge`, `trace_execution`, `code_ordering`.
   - **Taxonomy:** When tagging errors, use tags from the supported taxonomy in `src/curriculum/python/repair/` (`STRING_VS_NUMBER`, `ASSIGNMENT_VS_COMPARISON`, `OFF_BY_ONE`, `LOOP_EXECUTION_CONFUSION`, etc.).
   - **No Boilerplate:** Write realistic variable names (prices, scores, usernames, measurements) rather than generic `foo`/`bar`.

4. **Verify the Content:**
   ```bash
   # Run the exercise quality validator
   npm run validate

   # Ensure all automated test suites pass
   npm test
   ```

---

## Offline Architecture & Pyodide Binaries

VYNTAX pins `pyodide@314.0.7` in `package.json` and stages the WebAssembly runtime assets (`pyodide.asm.wasm`, `pyodide.asm.mjs`, `python_stdlib.zip`, `pyodide-lock.json`) into `public/pyodide/` via `npm run copy:pyodide` (automatically invoked during `postinstall`, `predev`, and `prebuild`) along with Service Worker caching (`public/sw.js`).

### Why local Pyodide asset staging + Service Worker caching?
- **True Offline Execution:** Zero dependency on remote CDNs (such as `cdn.jsdelivr.net`). VYNTAX runs Python offline once installed or cached by `public/sw.js`.
- **Deterministic Reproducibility:** Exact version pin (`314.0.7`) prevents mismatch between bundled `.mjs`/`.wasm` files and TypeScript definitions.
- **Clean Git Repository:** Generated binaries in `public/pyodide/` stay ignored by `.gitignore` and are reproduced identically on `npm install` or `npm run build`.

---

## Documentation

Comprehensive engineering, architectural, and curriculum documentation is maintained in the [`docs/`](./docs/README.md) directory:

- [**Curriculum & Content Guide**](docs/CONTENT.md): 9 quality rules, schema specs, allowed misconception taxonomy, and teaching rubric.
- [**Curriculum Map (Units 1–43)**](docs/CURRICULUM_MAP.md): Complete Python curriculum outline and Foundations mappings.
- [**Design System Specification**](docs/DESIGN.md): Google Stitch design tokens, 3D model kinematics, and visual principles.
- [**Planning & Mechanics Spec**](docs/PLANNING.md): Spaced repetition decay curves, flight telemetry, and feature roadmap.
- [**Audit & Cleanup Reports**](docs/reports/): Milestone structural reports and comprehensive repository file audits.

---

## License

MIT © Ganesh Kamath
