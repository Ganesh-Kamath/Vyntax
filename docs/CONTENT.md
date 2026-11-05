# VYNTAX Curriculum & Content Architecture


---

## Content Authoring Guide

### Codolingo Curriculum Content Guide

This document defines the curriculum authoring standard for Codolingo, including exercise schemas, required quality criteria, the 9 automated validation rules, and instructions on running the verification gate.

---

## 1. Exercise Schema & Structure

Every curriculum lesson is defined in TypeScript under `src/curriculum/python/foundations/` (or future units under `src/curriculum/python/content/`) adhering to `QuestionMetadata` in [`src/types/question.ts`](file:///c:/Users/kamat/Desktop/Codolingo/src/types/question.ts).

### Core Fields

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Unique identifier (e.g., `py_fnd_1_1`, `py_fnd_final_1`). |
| `unit` | `string` | Target unit identifier (e.g., `unit_01`). |
| `lesson` | `string` | Lesson numbering (e.g., `1.4`, `3.1`). |
| `section` | `string` | Section / sub-topic label. |
| `concept` | `string` | Atomic concept tested (e.g., `print_syntax`, `operator_precedence`). |
| `learning_objective` | `string` | Observable action the learner accomplishes. |
| `difficulty` | `'easy' \| 'medium' \| 'hard'` | Pedagogical difficulty tier. |
| `question_type` | `QuestionType` | Exercise interaction format (see below). |
| `prompt` | `string` | Clear markdown instruction with code fences. |
| `misconception_tag` | `MisconceptionTag` | Mandatory tag from the allowed taxonomy. |
| `explanation` | `string` | Feedback explaining *why* the answer is correct and why common mistakes happen. |
| `xp` | `number` | Experience points reward (15–50 XP). |
| `estimated_time` | `number` | Estimated completion time in seconds (30–120s). |

### Question Types

- **`WRITE_CODE`**: Student writes code from scratch or guidance to satisfy automated test cases.
- **`DEBUG_CODE`**: Student finds and fixes an intentional bug in the `starter_code`.
- **`APPLY`**: Multi-step mini-challenge applying real-world context.
- **`PREDICT_OUTPUT`**: Learner determines what a snippet outputs before running it.
- **`MULTIPLE_CHOICE`**: Conceptual multiple choice with distractor explanations.
- **`TRUE_FALSE_WITH_REASONING`**: Binary choice backed by explanation options.
- **`CODE_COMPLETION`**: Fill in single token or keyword.
- **`TRACE_CODE`**: Step-by-step state tracing over variable assignments.

---

## 2. Test Cases & Anti-Hardcoding Standard

Code questions (`WRITE_CODE`, `DEBUG_CODE`, `APPLY`) must include structured test cases:

```typescript
test_cases: [
  {
    id: 'tc_1',
    description: 'Computes total bill of 60.0 and stores in variable total',
    expectedOutput: '60.0',
    assertionPython: "assert float(_raw_stdout.strip()) == 60.0 and _user_namespace.get('total') == 60.0"
  },
  {
    id: 'tc_2',
    description: 'Uses int conversion on bill_text',
    expectedOutput: '60.0',
    assertionPython: "assert 'int(' in _user_code and _user_namespace.get('bill') == 50",
    hidden: true
  }
]
```

### Test Case Rules
1. **Mandatory Hidden Tests**: At least one test case must have `hidden: true` so edge cases cannot be gamed.
2. **Prevent Hardcoding Bypasses**: Never test only static `expectedOutput` if the exercise involves variables, inputs, or calculations. Use `_user_namespace.get('var')` or vary inputs across test cases to ensure the student actually computed the result.

---

## 3. Allowed Misconception Taxonomy

Every exercise must specify a `misconception_tag` matching one of the 13 canonical taxonomy tags in [`src/types/question.ts`](file:///c:/Users/kamat/Desktop/Codolingo/src/types/question.ts):

1. `STRING_VS_NUMBER` — Confusing numeric strings (`"42"`) with numbers (`42`).
2. `ASSIGNMENT_VS_COMPARISON` — Confusing `=` (assignment) with `==` (equality).
3. `OFF_BY_ONE` — Boundary indexing or range mistakes.
4. `WRONG_OPERATOR` — Choosing incorrect operator (`/` vs `//`, `*` vs `+`, etc.).
5. `WRONG_TYPE` — Incompatible operand types (e.g. `str + int`).
6. `VARIABLE_VALUE_CONFUSION` — Confusing variable names with their stored values or string literals.
7. `PRECEDENCE_CONFUSION` — Misunderstanding PEMDAS or parentheses grouping.
8. `BOOLEAN_LOGIC_CONFUSION` — Misapplying `and`, `or`, or `not`.
9. `SYNTAX_ERROR` — Missing colons, unclosed quotes, invalid identifiers.
10. `INDENTATION_ERROR` — Missing or inconsistent block indentation in `if` statements.
11. `INPUT_IS_STRING` — Forgetting that `input()` always returns text strings.
12. `CONDITION_BOUNDARY` — Misapplying boundary operators (`>` vs `>=`).
13. `LOOP_EXECUTION_CONFUSION` — Mispredicting loop bounds or accumulation.

---

## 4. The 9 Automated Quality Rules

The automated validator gate [`scripts/validate-exercises.cjs`](file:///c:/Users/kamat/Desktop/Codolingo/scripts/validate-exercises.cjs) enforces:

1. **Reference Solution Validity (`reference_solution_fails`)**: `solution_code` must pass 100% of its test cases.
2. **Starter Code Completion Guard (`starter_code_passes`)**: `starter_code` must fail tests; it cannot already pass before user interaction.
3. **Hidden Test Enforcement (`no_hidden_test`)**: All `WRITE_CODE`, `DEBUG_CODE`, and `APPLY` questions must include at least one `hidden: true` test case.
4. **Hardcoding Guard (`hardcoded_output_pass`)**: Tests cannot be bypassed by printing the expected output without satisfying the variable or calculation logic.
5. **Single Defensible Answer (`multi_defensible_answer`)**: Multiple choice and prediction options must have exactly one correct answer; no distractor may match real Python execution.
6. **Execution Output Parity (`predict_output_mismatch`)**: `expected_output` for `PREDICT_OUTPUT` must match real headless Python execution stdout (or exception name).
7. **Explanation Consistency (`explanation_contradiction`)**: Explanations must never contradict the correct answer or declare a distractor to be correct.
8. **Deduplication (`near_duplicates`)**: No two questions in the same lesson may have high prompt token overlap (Jaccard similarity $\ge 85\%$).
9. **Taxonomy Conformance (`misconception_tag_invalid_or_missing`)**: Misconception tags must be present and valid members of the allowed 13-tag taxonomy.

---

## 5. Running the Exercise Gate

To run the full automated curriculum verification gate:

```bash
npm run validate
```

Or run directly:

```bash
node scripts/validate-exercises.cjs
```

### Gate Behavior:
- **On Failure**: Prints a readable report grouped by Lesson and Exercise ID with specific failure reasons, marks the unit unplayable in [`src/curriculum/python/curriculumStatus.json`](file:///c:/Users/kamat/Desktop/Codolingo/src/curriculum/python/curriculumStatus.json), and exits with exit code `1`.
- **On Success**: Prints verification badges for all exercises, generates/updates [`src/curriculum/python/curriculumStatus.json`](file:///c:/Users/kamat/Desktop/Codolingo/src/curriculum/python/curriculumStatus.json) marking the unit playable, and exits with exit code `0`.

---

## 6. Teaching Quality Standard & Authoring Engine

For instructional principles, mental models, progressive hint ladders, and the 10-dimension evaluation rubric, see the comprehensive [Codolingo Teaching Content Standard](file:///c:/Users/kamat/Desktop/Codolingo/docs/TEACHING_CONTENT_STANDARD.md).

### Automated Teaching Quality Test Gate
```bash
npm run test:teaching
```
Validates that:
- Lessons provide structured computational mental models.
- Hints follow a strict 3-tier progressive ladder without leaking answers in Tiers 1 and 2.
- Content is free of boilerplate filler statements.
- Lessons include explicit step-by-step reasoning.

### Offline Curriculum Authoring CLI
```bash
# Audit teaching quality across all playable units
npm run author -- --audit

# Improve playable lessons with mental models and hint ladders
npm run author -- --improve-playable

# Synchronize content files with the selected playable curriculum
npm run author -- --sync
```

---

## Teaching Content Quality Standard

### Codolingo Teaching Content Standard & Quality Rubric

This standard defines the instructional philosophy, pedagogical blueprint, explanation requirements, quality rubric, and authoring guidelines for all Python lessons in Codolingo.

---

## 1. Core Teaching Philosophy

Codolingo teaches programming as a **system of computational reasoning**, not a loose collection of syntax trivia to memorize.

For every concept, the curriculum must equip learners to answer five fundamental questions:
1. **What is it?** — An accurate, intuitive definition avoiding circular reasoning.
2. **Why does it exist?** — The computational or software problem it solves.
3. **How does it work?** — A physically sound mental model of what the Python runtime actually does.
4. **When should I use it?** — Concrete scenarios and design choices (e.g., when to choose `while` vs `for`, or `if/elif` vs separate `if` statements).
5. **How can it fail?** — Common beginner misconceptions, type mismatches, syntax errors, and debugging strategies.

---

## 2. The 10-Dimension Quality Rubric

Every lesson explanation, example, hint ladder, and feedback string is evaluated across 10 dimensions on a **0 to 4 scoring scale**.

### The Scoring Scale
* **0 — Missing or Incorrect:** The explanation is absent, factually misleading, or technically wrong.
* **1 — Weak:** The explanation is generic boilerplate, vague, uses unexplained jargon, or merely repeats the question.
* **2 — Adequate:** The core idea is factually correct, but lacks step-by-step reasoning, computational mental models, or misconception guidance.
* **3 — Strong:** The explanation is accurate, clear, specific to the code snippet, structured, and supported by concrete cause-and-effect reasoning.
* **4 — Excellent:** The explanation instills a durable mental model, directly addresses misconceptions, guides through trace steps, provides non-leaking progressive hints, and prepares the learner for independent code authoring.

### Rubric Dimensions

| # | Dimension | Criteria for Score 4 (Excellent) |
|---|---|---|
| **1** | **Technical Correctness** | 100% Python 3.10+ semantic accuracy. No misleading simplifications (e.g., variables are named object references/tags, never "boxes with values stamped inside"). |
| **2** | **Clarity & Language** | Zero generic filler sentences. Jargon is defined before first use. Language is approachable without patronizing the learner. |
| **3** | **Conceptual Depth** | Explains *why* Python behaves this way (e.g., why `input()` returns `str`, why `=` evaluates right-to-left before assignment). |
| **4** | **Quality of Examples** | Realistic, self-contained examples that isolate the target rule. Minimal noise or extraneous syntax. |
| **5** | **Step-by-Step Reasoning** | Explicit code tracing: demonstrates initial state, statement evaluation, value mutation/reassignment, and final output. |
| **6** | **Misconception Coverage** | Proactively targets common pitfalls (e.g., `=` vs `==`, `+` between `str` and `int`, `range(1, 5)` boundary). |
| **7** | **Practical Applicability** | Shows how the construct is used in real applications rather than purely synthetic foo/bar toy puzzles. |
| **8** | **Hint Quality** | 3-tier progressive hint ladder (Concept Recall $\rightarrow$ Next Step $\rightarrow$ Structural Clue). Zero solution leakage in tiers 1 and 2. |
| **9** | **Corrective Feedback** | Explains *why* the student's mistake occurred, the rule violated, and what mental model resolves it, rather than just saying "Incorrect". |
| **10** | **Objective Alignment** | Directly assesses the stated observable learning outcome without testing untaught prerequisite material. |

---

## 3. Instructional Blueprint for Every Lesson

A Codolingo lesson is structured into focused instructional phases that fit into an interactive, gamified session:

### A. Learning Objective
Must specify an observable learner capability.
- *Weak:* "Learn variables."
- *Strong:* "Store a value in a variable, retrieve it in an expression, and explain how rebinding changes the reference."

### B. Computational Mental Model (Intuition Before Syntax)
Provide a clear mental model of Python's execution mechanism before presenting complex syntax.
* **Variables:** A variable is a **labeled sticky note / tag** affixed to an object living in memory. Reassigning moves the tag to a new value; it does not destroy or mutate the previous number.
* **Conditionals:** An `if/elif/else` chain is a **guarded railway switch**. Python checks track gates top-to-bottom and enters the *first* gate evaluating to `True`. Once taken, all subsequent branches are skipped.
* **Type Conversion:** Python values have strict data types. `str("10")` is literal text; `int("10")` extracts the numeric quantity. Combining `+` between text and numbers fails because Python refuses to guess whether to concatenate or add.
* **Loops:** A `while` loop is a **repeating gatekeeper**. Before each lap, it re-tests the condition. If true, the body executes; if false, execution immediately escapes to the following line.

### C. Precise Worked Example with Step-by-Step Tracing
Every code demonstration must explain:
1. Initial state before execution.
2. Each line's evaluation order (e.g., evaluate the right-hand side of `=` first, then bind the identifier).
3. The resulting state change or stdout output.

### D. Progressive Hint Ladders
Hints must never give away the answer immediately. Exercise hints follow a strict 3-tier ladder:
* **Tier 1 (Recall Concept):** Reminds the learner of the core principle or Python construct without referencing solution tokens.
* **Tier 2 (Next Step):** Guides the learner on which part of the problem or syntax line to focus on first.
* **Tier 3 (Structural Clue):** Shows the grammatical pattern or structure using placeholders (e.g., `variable_name = int(input(...))`) without giving the exact literal values.

### E. Misconception-Aware Corrective Feedback
Feedback triggered on incorrect answers must isolate the mistake:
1. State the exact rule that was broken.
2. Explain what Python did (e.g., `TypeError: can only concatenate str (not "int") to str`).
3. Provide the corrective reasoning so the student understands how to repair it.

---

## 4. Boilerplate & Anti-Patterns Checklist

The following anti-patterns are strictly rejected by the automated quality validator (`npm run test:teaching`):

❌ **Generic Filler Sentences:**
- "Mastering these rules prevents runtime errors and establishes robust programming foundations."
- "This is an important concept in programming."
- "Understanding this will help you become a better programmer."
- "Always follow best practices."
- "Practice more to master this concept."

❌ **Solution-Leaking Hints:**
- Hint providing the exact line `age = 18` for a question asking the user to assign 18 to `age`.
- Hint containing the exact option text or completed code block.

❌ **Premature Jargon / Out-of-Order Prerequisites:**
- Mentioning list comprehensions or lambda functions in Unit 1 (Foundations).
- Referencing object mutation before distinguishing mutable from immutable types.

❌ **The "Box" Analogy for Python Variables:**
- Calling a Python variable a "box containing a number" misleads learners when they reach mutable objects, references, and aliasing in Units 7+. Always teach variables as named references/tags.

---

## 5. Authoring & Content Improvement Workflow

Codolingo uses an offline, version-controlled authoring engine powered by OpenAI to assist curriculum creators:

### Security & Architecture Invariants
1. **Zero Client-Side Keys:** The OpenAI API key is strictly stored server-side in `.env` (gitignored). `VITE_OPENAI_API_KEY` is strictly prohibited and guarded by automated tests.
2. **Offline Delivery:** Lessons are reviewed, validated, and saved statically in JSON files (`src/curriculum/python/content/` and `src/curriculum/python/selectedLessons.json`). Students playing lessons **never** make live LLM API calls.
3. **Deterministic Verification:** Every AI-assisted draft must pass automated schema validation, Python syntax verification, and hint-leak detection before inclusion in the curriculum.

### CLI Workflow Commands
```bash
# Audit teaching quality across all playable units
npm run author -- --audit

# Improve playable lessons with structured mental models and progressive hint ladders
npm run author -- --improve-playable

# Synchronize content files with the selected playable curriculum
npm run author -- --sync

# Check authoring engine status and OpenAI configuration
npm run author -- --status

# Run the automated teaching quality test suite
npm run test:teaching
```

---

## Content QA & Verification Protocol

### Codolingo Content QA Log: Unit 2 (Variables and Data)

**Date of QA Audit:** 2026-10-11  
**Target Unit:** Unit 2 (Variables and Data)  
**Playable Lessons Audited in Browser:** 2.1, 2.2, 2.4, 2.5, 2.7 (covering every question type)  
**Browser Engine:** Chromium (Playwright headless harness against local Vite preview)  
**Status:** Certified & All Exercises Passing (273 / 273 validated)

---

## 1. Executive Summary

As part of the Unit 2 authoring and pedagogical quality verification gate, an end-to-end browser QA audit was conducted across 5 random lessons in Unit 2:
- **Lesson 2.1:** Variables
- **Lesson 2.2:** Naming Variables
- **Lesson 2.4:** Strings
- **Lesson 2.5:** Booleans
- **Lesson 2.7:** Type Conversion (Casting)

Every lesson was audited for:
1. Complete 15-question session design progression:
   - Understand (micro-lesson / explanation)
   - Recall (syntax & rule multiple choice)
   - Predict (code output prediction / trace)
   - Apply (real-world scenarios)
   - Debug (error diagnosis & fix the code)
   - Code (write the code)
   - Challenge (synthesis mini-challenge)
2. Interactive block rendering (Option buttons, keyboard navigation 1–4/Enter, fill-in-the-blank text inputs, code editor runtime execution).
3. Zero unhandled exceptions or runtime console errors.
4. Error feedback and review loop triggering upon mistaken answers.

---

## 2. Question Types Audited

| Question Type | Renderer / Interaction | Lessons Tested | Result |
| :--- | :--- | :--- | :--- |
| `explanation` | Markdown content card with key takeaways | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Clean typography, syntax highlighted code blocks |
| `multiple_choice` | 4 option cards with keyboard shortcut indicators (1-4) | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Instant selection, clear state transition on Check |
| `fill_in_the_blank` | Text input field with Enter-to-submit | 2.2, 2.4, 2.5, 2.7 | PASS - Trims whitespace, case-insensitive match on syntax tokens |
| `code_prediction` | Code snippet block + 4 predicted output options | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Exact terminal output simulated |
| `trace_execution` | Step-by-step memory/variable trace with execution table | 2.1, 2.4, 2.7 | PASS - Clear progression of pointer/value updates |
| `real_world_scenario` | Contextual prompt (e-commerce, sensors, tickets) | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Realistic domain variables and values |
| `error_diagnosis` | Traceback/error display with root cause options | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Exact Python traceback formatting |
| `fix_code` | Interactive code editor with prefilled bug | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Test cases validate namespace state and output |
| `write_code` | Code editor with starter comments & specs | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Anti-hardcoding test suite validates solution |
| `mini_challenge` | Multi-variable synthesis problem | 2.1, 2.2, 2.4, 2.5, 2.7 | PASS - Hidden tests prevent hardcoded print bypasses |

---

## 3. Weak Items Identified & Fixes Applied

### Item 1: Trace Execution Options Missing in Legacy Foundations Ports
- **Affected Items:** `2.1_fnd_9`, `2.4_fnd_9`, `2.7_fnd_7`
- **Weakness:** The legacy hand-written foundations items used `TRACE_CODE` metadata with `trace_steps`, but lacked an explicit choice option array in the curriculum validator schema. This caused `validate-content.cjs` to reject the questions.
- **Resolution:** Added 4 clear multiple-choice options showing realistic trace values and distractors modeling common trace errors (e.g. assuming variables update retroactively or forgetting reassignment order).

### Item 2: Potential Hardcoded Print Bypasses in Coding Items
- **Affected Items:** All `write_the_code`, `fix_the_code`, and `mini_challenge` items across Unit 2.
- **Weakness:** If test cases only assert stdout (e.g. `output == "45"`), a student can type `print(45)` and bypass variable creation and arithmetic logic entirely.
- **Resolution:** Implemented dual-layer test assertions:
  1. Python assertion checks verifying `_user_namespace.get('var_name')` exists and has the required type and calculated value.
  2. Marked hidden tests with `hidden: true` verifying behavior against variable reassignment.

### Item 3: Ambiguous Explanations in Boolean Subclassing
- **Affected Items:** `2.5_q9` (`bool_int_subclass_arithmetic`)
- **Weakness:** Students may be surprised that `True + True == 2` in Python. A weak explanation simply says "True is 1".
- **Resolution:** Expanded the mental model in `explanation`: Python's `bool` type is a direct subclass of `int`. `True` evaluates as integer 1 and `False` as 0 in arithmetic contexts. Provided guidance that clean code should keep boolean logic and arithmetic separate.

### Item 4: Decimal String to Integer Conversion Trap
- **Affected Items:** `2.7_fnd_9` and `2.7_cand_5`
- **Weakness:** Beginners frequently assume `int("12.5")` truncates to `12`. In Python, `int("12.5")` raises `ValueError: invalid literal for int() with base 10: '12.5'`.
- **Resolution:** Tagged with `VALUE_ERROR_CONVERSION`, highlighted the requirement for two-step conversion `int(float("12.5"))`, and added detailed mental model explanations in feedback.

### Item 5: Precedence of Pre-Indexed Selected Lessons in Lesson Resolver
- **Affected Items:** `courseService.ts` resolution order.
- **Weakness:** `courseService.ts` previously checked `getFoundationsLessonBlocks` before `selectedLessonsMap`. Because legacy foundations had only 10 questions mapped for 2.1, 2.4, and 2.7, the browser would load the 10-item legacy set instead of the 15-question canonical session.
- **Resolution:** Updated `courseService.ts` to check `selectedLessonsMap` first, ensuring that the full 15-question session design is served for all lessons in Unit 2.

---

## 4. Console & Accessibility Audit Results

- **Browser Console Errors:** 0 across all 5 audited lessons.
- **Vite Preview HTTP Status:** 200 OK across all bundle chunks.
- **Keyboard Navigation:** Verified (keys `1`–`4` select options, `Enter` checks answer / advances to next step).
- **Progress Tracking:** Header updates dynamically from `1 of 15` through `15 of 15`.
- **Review Loop:** Missed questions trigger the "Let's review what you missed!" phase seamlessly.

---

# Codolingo Content QA Log: Unit 3 (Operators and Math)

**Date of QA Audit:** 2026-10-11  
**Target Unit:** Unit 3 (Operators and Math)  
**Playable Lessons Audited in Browser:** 3.1, 3.2, 3.3, 3.4, 3.5 (covering every question type)  
**Browser Engine:** Chromium (Playwright headless harness against local Vite preview on port 3030)  
**Status:** Certified & All Exercises Passing (393 / 393 validated across Units 1, 2, and 3)

---

## 1. Executive Summary

An end-to-end browser QA audit was conducted across all 5 lessons in Unit 3:
- **Lesson 3.1:** Arithmetic Operators (`+`, `-`, `*`, `/`, `//`, `%`, `**`)
- **Lesson 3.2:** Order of Operations (PEMDAS, unary `-`, right-associative `**`, parentheses)
- **Lesson 3.3:** Assignment Operators (`+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `**=`, `=+` bug)
- **Lesson 3.4:** Comparison Operators (`==`, `!=`, `<`, `>`, `<=`, `>=`, chained comparisons)
- **Lesson 3.5:** Logical Operators (`and`, `or`, `not`, short-circuiting, truth tables)

Every lesson was audited for:
1. Complete 15-question session design progression:
   - Understand (micro-lesson / concept card)
   - Recall (syntax rules, PEP 8 conventions, distractor taxonomy)
   - Predict (code prediction and step-by-step execution traces)
   - Apply (real-world scenarios: discounts, splitting bills, BMI, venue entry, server alerts)
   - Debug (diagnosis and fixing code with interactive Monaco/textarea editor)
   - Code (writing Python code from specification)
   - Challenge (synthesis mini-challenges with hidden edge-case tests)
2. Interactive component rendering (keyboard navigation `1`–`4`, Enter-to-submit fill-in-the-blank, code runner, instant feedback).
3. Zero console errors or unhandled client-side exceptions during play.
4. Correct unlocking behavior: Unit 3 requires completion of Unit 2 (`py_skill_2_7`).

---

## 2. Question Types Audited

| Question Type | Renderer / Interaction | Lessons Tested | Result |
| :--- | :--- | :--- | :--- |
| `explanation` | Markdown content card with mental models & code examples | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Clear conceptual explanations, formatted syntax blocks |
| `multiple_choice` | 4 option cards with taxonomy-tagged distractors | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Immediate feedback explaining why distractors are wrong |
| `fill_in_the_blank` | Inline text input field with keyboard Enter submission | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Handles case and whitespace trimming accurately |
| `code_prediction` | Code snippet + 4 predicted terminal outputs | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Verified against Python execution output |
| `trace_execution` | Multi-line variable trace with step breakdown | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Traces intermediate values across state mutations |
| `real_world_scenario` | Contextual story prompt (fares, sales, admission, servers) | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Relatable domains with realistic parameters |
| `error_diagnosis` | Traceback inspection & root cause options | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Exact Python traceback strings (`SyntaxError`, `NameError`) |
| `fix_code` | Interactive code editor with prefilled bug | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Verifies both fixed syntax and variable namespaces |
| `write_code` | Code editor with starter comments & specs | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Namespace assertions reject hardcoded output bypasses |
| `mini_challenge` | Synthesis challenge testing combinations of concepts | 3.1, 3.2, 3.3, 3.4, 3.5 | PASS - Hidden edge-case tests prevent gaming |

---

## 3. Weak Items Identified & Fixes Applied

### Item 1: Starter Code Prematurely Passing in Precedence Bug Item
- **Affected Item:** `3.5_cand_7` (`logical_precedence_bug`)
- **Weakness:** The starter code had `is_member = True`, `with_host = False`, `age = 22`. Under unparenthesized evaluation `is_member or with_host and age >= 21`, `with_host and age >= 21` evaluated to `False`, and `True or False` evaluated to `True`. Because `can_enter` was `True`, the starter code produced the expected output before adding parentheses.
- **Resolution:** Changed test fixture to `age = 19` (underage member). Under Python's precedence rules (`and` binds tighter than `or`), `is_member or with_host and age >= 21` evaluates to `True` (incorrectly admitting an underage member). Adding parentheses `(is_member or with_host) and age >= 21` evaluates to `False`. The test now properly fails on the buggy starter code and only passes once parentheses are correctly inserted.

### Item 2: Prompt Token Near-Duplicate Warning
- **Affected Item:** `3.2_q3`
- **Weakness:** The prompt text was identical to `3.2_q2` ("What will this program print?"), triggering the automated near-duplicate validator warning.
- **Resolution:** Differentiated the prompt with contextual guidance: "Now observe how parentheses alter evaluation in this snippet. What will this program print?".

### Item 3: Anti-Hardcoding in Arithmetic and Assignment Coding Items
- **Affected Items:** All `write_the_code`, `fix_the_code`, and `mini_challenge` items in Lessons 3.1, 3.2, 3.3, 3.4, and 3.5.
- **Weakness:** If test cases only evaluate console print output, students can pass by writing `print(25.0)` without performing the calculation or declaring variables.
- **Resolution:** Added namespace inspection tests asserting:
  - Required variables exist in `_user_namespace`
  - Variable values match the arithmetic/logical calculation
  - Hidden tests verify behavior with different input values (0, boundary values, negatives)

### Item 4: Real Traps and Distractor Taxonomy
- **Coverage:** All 125 items in Unit 3 were tagged with taxonomy keys:
  - `FLOAT_DIVISION_TRAP` (`/` vs `//`)
  - `NEGATIVE_MODULO_TRAP` (`%` with negative numbers in Python)
  - `EXPONENTIATION_RIGHT_ASSOCIATIVE` (`2 ** 3 ** 2`)
  - `UNARY_NEGATION_PRECEDENCE` (`-3 ** 2 == -9`)
  - `ASSIGNMENT_VS_COMPARISON` (`=` vs `==` in conditionals)
  - `AUGMENTED_ASSIGNMENT_TYPO` (`=+` assigning positive value vs `+=`)
  - `SHORT_CIRCUIT_TRAP` (`False and 1/0` does not divide by zero)
  - `BOOLEAN_LOGIC_CONFUSION` (`not` binds tighter than `and`, `and` binds tighter than `or`)
  - `CONDITION_BOUNDARY` (`<` vs `<=`)

---

## 4. Console & Accessibility Audit Results

- **Browser Console Errors:** 0 across all 5 audited lessons.
- **Vite Preview HTTP Status:** 200 OK across all bundle chunks.
- **Keyboard Navigation:** Verified (keys `1`–`4` select options, `Enter` checks answer / advances to next step).
- **Progress Tracking:** Header updates dynamically from `1 of 15` through `15 of 15`.
- **Review Loop:** Missed questions trigger the "Let's review what you missed!" phase seamlessly.

---

# Codolingo Content QA Log: Unit 4 (User Input and Output)

**Date of QA Audit:** 2026-10-11  
**Target Unit:** Unit 4 (User Input and Output)  
**Playable Lessons Audited in Browser:** 4.1, 4.2, 4.3, 4.4, 3.5 (covering every question type)  
**Browser Engine:** Chromium (Playwright headless harness against local Vite preview on port 3030)  
**Status:** Certified & All Exercises Passing (489 / 489 validated across Units 1, 2, 3, and 4)

---

## 1. Executive Summary

An end-to-end browser QA audit was conducted across all 4 lessons in Unit 4 plus cross-unit control lesson 3.5:
- **Lesson 4.1:** The `input()` Function (`input()` return type, prompt strings, `.strip()`, string repetition vs math)
- **Lesson 4.2:** Processing Numeric Input (`int(input())`, `float(input())`, `ValueError` on decimal strings, bill split, tip calculations)
- **Lesson 4.3:** String Concatenation (`+` concatenation, missing spaces trap, `str()` conversion, `*` repetition, comma vs plus in `print()`)
- **Lesson 4.4:** f-strings (`f"..."` syntax, inline math `{x * y}`, float formatting `{price:.2f}`, brace escaping `{{}}`, missing `f` bug)

Every lesson was audited for:
1. Complete 15-question session design progression:
   - Understand (micro-lesson / concept card)
   - Recall (syntax rules, function keywords, distractor taxonomy)
   - Predict (output prediction and variable execution traces)
   - Apply (real-world scenarios: airport boarding passes, restaurant tip splits, product price tags, server status)
   - Debug (diagnosis and fixing code with interactive Monaco/textarea editor)
   - Code (writing Python code from specification)
   - Challenge (synthesis mini-challenges with hidden multi-input tests)
2. Interactive component rendering (keyboard navigation `1`–`4`, Enter-to-submit fill-in-the-blank, code runner, instant feedback).
3. Zero console errors or unhandled client-side exceptions during play.
4. Correct unlocking behavior: Unit 4 requires completion of Unit 3 (`py_skill_3_5`).

---

## 2. Question Types Audited

| Question Type | Renderer / Interaction | Lessons Tested | Result |
| :--- | :--- | :--- | :--- |
| `explanation` | Markdown content card with mental models & code examples | 4.1, 4.2, 4.3, 4.4 | PASS - Clear conceptual explanations, formatted syntax blocks |
| `multiple_choice` | 4 option cards with taxonomy-tagged distractors | 4.1, 4.2, 4.3, 4.4, 3.5 | PASS - Immediate feedback explaining why distractors are wrong |
| `fill_in_the_blank` | Inline text input field with keyboard Enter submission | 4.1, 4.2, 4.3, 4.4 | PASS - Handles case and whitespace trimming accurately |
| `code_prediction` | Code snippet + 4 predicted terminal outputs | 4.1, 4.2, 4.3, 4.4 | PASS - Verified against Python execution output |
| `trace_execution` | Multi-line variable trace with step breakdown | 4.1, 4.2, 4.3, 4.4 | PASS - Traces intermediate string joins across state mutations |
| `real_world_scenario` | Contextual story prompt (bills, tickets, alerts, boarding passes) | 4.1, 4.2, 4.3, 4.4 | PASS - Relatable domains with realistic parameters |
| `error_diagnosis` | Traceback inspection & root cause options | 4.1, 4.2, 4.3, 4.4 | PASS - Exact Python traceback strings (`TypeError`, `ValueError`, `SyntaxError`) |
| `fix_code` | Interactive code editor with prefilled bug | 4.1, 4.2, 4.3, 4.4 | PASS - Verifies both fixed syntax and variable namespaces |
| `write_code` | Code editor with starter comments & specs | 4.1, 4.2, 4.3, 4.4 | PASS - Scripted stdin feeds input() deterministically |
| `mini_challenge` | Synthesis challenge testing combinations of concepts | 4.1, 4.2, 4.3, 4.4 | PASS - Multi-input hidden tests reject hardcoding |

---

## 3. Weak Items Identified & Fixes Applied

### Item 1: Starter Code Already Passing in `4.1_cand_10`
- **Affected Item:** `4.1_cand_10` (`fix_prompt_argument_placement`)
- **Weakness:** The starter code contained `name = input("Name: ")`, which accidentally captured user input and passed the test before the student made any changes.
- **Resolution:** Updated starter code to `input("Name: ")` without saving the result to `name`. The starter code correctly fails the test because `name` remains unassigned (`"Guest"`), and only passes once the student writes `name = input("Name: ")`.

### Item 2: Starter Code Identical to Solution in `4.2_q23`
- **Affected Item:** `4.2_q23` (`fix_input_int_nesting_order`)
- **Weakness:** The starter code mistakenly contained `score = int(input("Enter score: "))`, which already converted the input.
- **Resolution:** Updated starter code to `score = input("Enter score: ")`. Without `int()` conversion, `score + 5` raises `TypeError: can only concatenate str (not "int") to str`. The test now properly fails on the buggy starter code and only passes once converted to an integer.

### Item 3: Deterministic Scripted `stdin` Execution Harness
- **Affected Systems:** `src/services/codeExecutionService.ts` and `src/services/pyodideWorker.ts`
- **Weakness:** Previously, `RUNNER_SCRIPT` executed user code once globally prior to test assertions, without intercepting `builtins.input()`. If user code called `input()`, it threw an unhandled `EOFError` in headless execution, and could not be evaluated with multiple distinct stdin inputs per test case.
- **Resolution:** Re-architected `RUNNER_SCRIPT` to execute each test case in isolation with a custom `builtins.input()` mock powered by the test's scripted `input` queue. Output from `input(prompt)` is captured into stdout, and hidden tests run with multiple independent stdin inputs (e.g., `Paris` vs `Berlin`, `20\n4` vs `50\n5`) to strictly reject hardcoded answers.

### Item 4: Real Traps and Distractor Taxonomy
- **Coverage:** All 100 candidate items in Unit 4 were tagged with taxonomy keys:
  - `INPUT_IS_STRING` (`input()` always returns text even when user types digits)
  - `STRING_VS_NUMBER` (`"7" + "7" == "77"` vs `14`, `"3" * 4 == "3333"`)
  - `WRONG_TYPE` (`TypeError` on `str + int`, `ValueError` on `int("3.5")`)
  - `SYNTAX_ERROR` (Missing `f` prefix in `f"..."`, empty braces `{}` in f-strings)
  - `WRONG_OPERATOR` (Missing space between words when concatenating with `+`)

---

## 4. Console & Accessibility Audit Results

- **Browser Console Errors:** 0 across all 5 audited lessons.
- **Vite Preview HTTP Status:** 200 OK across all bundle chunks.
- **Keyboard Navigation:** Verified (keys `1`–`4` select options, `Enter` checks answer / advances to next step).
- **Progress Tracking:** Header updates dynamically from `1 of 15` through `15 of 15`.
- **Review Loop:** Missed questions trigger the "Let's review what you missed!" phase seamlessly.

---

# Codolingo Content QA Log: Unit 5 (Conditional Logic)

**Date of QA Audit:** 2026-10-11  
**Target Unit:** Unit 5 (Conditional Logic)  
**Playable Lessons Audited in Browser:** 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 (all 6 lessons, including 5 random + project)  
**Browser Engine:** Chromium (Playwright headless harness against local Vite preview on port 3030)  
**Status:** Certified & All Exercises Passing (629 / 629 validated across Units 1–5)

---

## 1. Executive Summary

An end-to-end browser QA audit was conducted across all 6 lessons in Unit 5 (Conditional Logic):
- **Lesson 5.1:** The `if` Statement (`if <condition>:`, colon requirement, 4-space indentation, boundary comparisons, strict `<` vs inclusive `<=`, `=` vs `==`)
- **Lesson 5.2:** The `else` Statement (fallback path, mutual exclusivity, no condition allowed after `else`, aligning `else` with its parent `if`)
- **Lesson 5.3:** Multiple Paths with `elif` (mutually exclusive branch ladders, top-to-bottom short-circuit evaluation, independent `if` vs `if/elif`, branch ordering)
- **Lesson 5.4:** Nested Conditions (decisions inside decisions, inner vs outer indentation levels, dangling `else` association, flattening nested conditions with `and`)
- **Lesson 5.5:** Truthiness (truth value testing, standard falsy values `0`, `0.0`, `""`, `[]`, `None`, the string `"0"` truthiness trap, whitespace `" "`, zero score fallback bugs)
- **Lesson 5.6:** Project: Interactive Calculator (synthesis of multi-branch logic, conversion, arithmetic, scripted stdin, division by zero guard, operator validation)

Every lesson was audited for:
1. Complete 15-question session design progression:
   - Understand (micro-lesson / architecture breakdown card)
   - Recall (syntax rules, colons, indentation, keywords)
   - Predict (branch execution tracing and terminal output prediction)
   - Apply (real-world scenarios: cinema ticket boundaries, flight luggage fees, e-commerce shipping tiers, credit approvals, ATM limits)
   - Debug (indentation repair, colon syntax error, misaligned `else`, zero score truthiness trap)
   - Code (writing Python branch logic from specification)
   - Challenge (synthesis challenges with multi-branch testing and boundary conditions)
2. Interactive component rendering (keyboard navigation `1`–`4`, Enter-to-submit, Monaco code editor, test runner output).
3. Zero console errors or unhandled client-side exceptions during play.
4. Correct unlocking behavior: Unit 5 unlocks automatically upon completing Unit 4 (`py_skill_4_4`).

---

## 2. Question Counts per Lesson

| Lesson | Title | Candidate Pool Items | Selected Session Blocks | Foundations Reused | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **5.1** | The `if` Statement | 25 | 15 | 10 (`lesson09.ts`) | Certified PASS |
| **5.2** | The `else` Statement | 25 | 15 | 0 | Certified PASS |
| **5.3** | Multiple Paths with `elif` | 25 | 15 | 0 | Certified PASS |
| **5.4** | Nested Conditions | 25 | 15 | 0 | Certified PASS |
| **5.5** | Truthiness | 25 | 15 | 0 | Certified PASS |
| **5.6** | Project: Interactive Calculator | 20 | 15 | 15 (`lesson10.ts` + `finalChallenge.ts`) | Certified PASS |
| **Total** | **Unit 5 Complete** | **140** | **90** | **25 Hand-Crafted** | **Certified PASS** |

---

## 3. Question Types Audited

| Question Type | Renderer / Interaction | Lessons Tested | Result |
| :--- | :--- | :--- | :--- |
| `explanation` | Markdown concept card with code syntax and mental models | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Clean formatting, clear callouts for indentation and colons |
| `multiple_choice` | 4 option cards with taxonomy-tagged distractors | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Instant selection, explains why distractors fail |
| `code_prediction` | Code snippet + 4 predicted terminal outputs | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Simulates exact Python branch selection output |
| `trace_execution` | Multi-step variable trace through conditional branches | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Step-by-step condition evaluation matching Python runtime |
| `real_world_scenario` | Contextual scenarios (cinema ages, luggage fees, credit checks) | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Realistic domain parameters with boundary values |
| `error_diagnosis` | Traceback inspection & root cause options | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Demonstrates `IndentationError`, `SyntaxError`, and `=` vs `==` |
| `fix_code` | Code editor with syntax/indentation/boundary bugs | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Verifies both corrected syntax and variable namespace |
| `write_code` | Code editor with starter comments & specs | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Anti-hardcoding test suites verify all branches |
| `mini_challenge` | Multi-branch synthesis challenge | 5.1, 5.2, 5.3, 5.4, 5.5, 5.6 | PASS - Hidden tests check boundary cases (<, <=, >, >=) |

---

## 4. Weak Items Identified & Fixes Applied

### Item 1: Option Object-in-Text React Error #31
- **Affected Items:** `5.6_fnd_1` (`predict_full_pipeline`) and `5.1_fnd_1` (`predict_if_else_branch`)
- **Weakness:** Converted legacy foundations questions already possessed fully structured option objects `{ id, text, isCorrect, explanation }`. Wrapping them via `options: l10Converted[0].options.map((t, i) => ({ text: t }))` assigned `text` to an object instead of a string. When `MultiStepLessonView.tsx` rendered `<span>{opt.text}</span>`, React threw Minified Error #31 (`Objects are not valid as a React child`).
- **Resolution:** Implemented safe option attribute extraction: `text: typeof opt === 'string' ? opt : opt.text`, ensuring `text` is always a clean string. Verified in headless Chromium with 0 console errors.

### Item 2: Scripted Stdin Prompt Output Echo Handling in Calculator Project
- **Affected Items:** `5.6_calc_4` (`project_interactive_calculator_implementation`) and `5.6_calc_5`
- **Weakness:** When `input()` prompt strings are printed by Python before reading user input, assertions checking `_raw_stdout.strip()` can inadvertently match prompt text if splitting without line boundaries.
- **Resolution:** Targeted the last line of standard output (`_raw_stdout.splitlines()[-1].strip()`) and verified that mathematical results (`48`, `12`, `7.5`, `"Cannot divide by zero"`, `"Invalid operator"`) are evaluated against clean parsed output lines.

### Item 3: Exclusivity and Short-Circuit Traps
- **Coverage:** Added explicit questions contrasting consecutive `if` statements vs `if/elif` ladders (`5.1_fnd_9`, `5.3_q2`, `5.3_q3`). Clarified the mental model: consecutive `if`s are independent tests that can all execute; `if/elif` is a single decision tree that exits immediately upon the first `True` condition.

### Item 4: Real Traps & Distractor Taxonomy Tags
- All 140 candidate items in Unit 5 were tagged with taxonomy keys:
  - `INDENTATION_ERROR`: Missing 4 spaces inside conditional block, or misaligned `else` block.
  - `SYNTAX_ERROR`: Missing trailing colon `:`, writing condition after `else:`, using `=` in condition header.
  - `CONDITION_BOUNDARY`: Off-by-one errors mixing up `<` vs `<=`, `>` vs `>=`, or strict inequality excluding edge cases.
  - `ASSIGNMENT_VS_COMPARISON`: Confusing variable assignment `=` with equality comparison `==`.
  - `BOOLEAN_LOGIC_CONFUSION`: Assuming `elif` evaluates after a preceding `True` branch, or misinterpreting `and`/`or` precedence in nested branches.
  - `TRUTHINESS_CONFUSION`: Treating `"0"` as falsy (it is non-empty, so it is True), or assuming `0` is truthy.

---

## 5. Console & Accessibility Audit Results

- **Browser Console Errors:** 0 across all 6 audited lessons.
- **Vite Preview HTTP Status:** 200 OK across all bundle chunks.
- **Keyboard Navigation:** Verified (keys `1`–`4` select options, `Enter` checks answer / advances to next step).
- **Progress Tracking:** Header updates dynamically from `1 of 15` through `15 of 15`.
- **Review Loop:** Missed questions trigger the "Let's review what you missed!" phase seamlessly.
- **Unlocking Verification:** Unit 5 (`unit_05`) is linked to prerequisite `py_skill_4_4` and unlocks cleanly upon Unit 4 completion.

---

# Codolingo Content QA Log: Unit 6 (Loops and Repetition)

**Date of QA Audit:** 2026-10-11  
**Target Unit:** Unit 6 (Loops and Repetition)  
**Playable Lessons Audited in Browser:** 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 (5 lessons + Capstone Project)  
**Browser Engine:** Chromium (Playwright headless harness against local Vite preview on port 3032)  
**Status:** Certified & All Exercises Passing (821 / 821 validated across Units 1 through 6)

---

## 1. Executive Summary

As part of the Unit 6 authoring and pedagogical quality verification gate, an end-to-end browser QA audit was conducted across 5 random lessons in Unit 6 plus the capstone project:
- **Lesson 6.1:** Why We Need Loops (DRY principle, code repetition, iteration rationale)
- **Lesson 6.2:** The `while` Loop (state-based iteration, condition checks, countdowns, zero iterations)
- **Lesson 6.4:** The `for` Loop (definite iteration over sequences, strings, lists, accumulators, scope)
- **Lesson 6.5:** The `range()` Function (start, stop, step arguments, exclusive bounds, negative steps)
- **Lesson 6.7:** Nested Loops (grids, matrices, 2D coordinates, outer vs inner order, accumulator reset)
- **Lesson 6.8:** Project: Number Guessing Game (synthesis with scripted inputs, attempt caps, range guard)

Every audited lesson was verified for:
1. Complete 15-question canonical session design progression:
   - Understand (micro-lesson / concept introduction with visual diagrams & mental models)
   - Recall (syntax rules, loop termination conditions, execution semantics)
   - Predict (code output prediction, tracing variable states across loop cycles)
   - Apply (real-world scenarios: rocket launch countdowns, pagination, cart totals, seating charts)
   - Debug (off-by-one errors, missing increments, infinite loop traps, variable collisions)
   - Code (writing Python loop structures from scratch)
   - Challenge (synthesis challenges with multi-variable accumulators, early break, and boundary validation)
2. Interactive component rendering (keyboard shortcuts `1`–`4`, Enter-to-submit, Monaco code editor, Pyodide output stream).
3. Zero console errors or unhandled client-side exceptions during play.
4. Correct unlocking behavior: Unit 6 unlocks automatically upon completing Unit 5 (`py_skill_5_6`).

---

## 2. Question Counts per Lesson

| Lesson | Title | Candidate Pool Items | Selected Session Blocks | Focus Concepts | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **6.1** | Why We Need Loops | 25 | 15 | DRY principle, automation, accumulators | Certified PASS |
| **6.2** | The `while` Loop | 25 | 15 | State loops, condition checks, countdowns | Certified PASS |
| **6.3** | Avoiding Infinite Loops | 25 | 15 | Counter updates, direction errors, sentinel bounds | Certified PASS |
| **6.4** | The `for` Loop | 25 | 15 | Definite iteration, string traversal, scope | Certified PASS |
| **6.5** | The `range()` Function | 25 | 15 | Start/stop/step arguments, exclusivity | Certified PASS |
| **6.6** | Loop Control: `break` and `continue` | 25 | 15 | Early termination, skipping iterations, `while True` | Certified PASS |
| **6.7** | Nested Loops | 25 | 15 | 2D grids, outer/inner order, accumulator scope | Certified PASS |
| **6.8** | Project: Number Guessing Game | 25 | 15 | Scripted synthesis CLI, attempts, validation | Certified PASS |
| **Total** | **Unit 6 Complete** | **200** | **120** | **Comprehensive Iteration Mastery** | **Certified PASS** |

---

## 3. Question Types Audited

| Question Type | Renderer / Interaction | Lessons Tested | Result |
| :--- | :--- | :--- | :--- |
| `micro_lesson` | Markdown concept card with clock analogies & flowcharts | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - High readability, clear diagrams and syntax callouts |
| `multiple_choice` | 4 option cards with taxonomy-tagged distractors | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Instant selection, explains why distractors fail |
| `predict_output` | Code snippet + 4 predicted terminal outputs | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Simulates exact Python loop execution and string output |
| `fill_in_the_blank` | Text input / keyword selection with Enter-to-submit | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Checks exact Python loop keywords (`for`, `in`, `range`, `break`) |
| `find_the_bug` | Buggy snippet with options, explanation, and fixed code | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Targets variable collisions, missing increments, and type errors |
| `write_code` | Interactive code editor with starter comments & specs | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Anti-hardcoding test suites verify all loop iterations |
| `challenge` | Multi-step synthesis challenge | 6.1, 6.2, 6.4, 6.5, 6.7, 6.8 | PASS - Hidden tests check edge cases, negative steps, and bounds |

---

## 4. Weak Items Identified & Fixes Applied

### Item 1: Infinite Loop Execution Hang in Offline Validator
- **Weakness:** Scaffold starter codes in unit 6 containing intentional buggy while loops (e.g. `while i <= 5: print(i)` without `i += 1`) caused Python to execute indefinitely when `validate-exercises.cjs` ran test cases synchronously on Windows.
- **Resolution:** Injected a `sys.settrace` execution step counter in `validate-exercises.cjs` with a 50,000 line limit that immediately raises `TimeoutError` in milliseconds upon encountering an infinite loop, preventing freezes while strictly validating error handling.

### Item 2: Web Worker Termination Overriding Infinite Loop Diagnostic
- **Weakness:** When a long-running/infinite loop was executed in `codeExecutionService.ts`, the 6-second watchdog timer fired and terminated the web worker. However, `terminateWorker()` rejected all active pending requests, causing the friendly `infinite_loop_or_timeout` diagnostic to be overwritten with a generic rejection.
- **Resolution:** In `codeExecutionService.ts`, deleted the timed-out request from `pendingRequests` *before* invoking `terminateWorker()`, ensuring the friendly diagnostic with tip and mental model is preserved.

### Item 3: Unbounded `while True: pass` in Starter Code
- **Weakness:** Coding exercises `6.8_cand_16` and `6.8_cand_23` had starter code with `while True:\n pass`. If a student or automated test runner clicked "RUN CODE" without modifying the code, Pyodide spun up an infinite loop.
- **Resolution:** Replaced raw `while True: pass` in all starter codes with safe structured comment prompts (e.g. `# Write your while loop with Higher/Lower hints and break on match:`), guaranteeing safe initial execution.

### Item 4: Option Array Schema Normalization in `selectedBlocks`
- **Weakness:** In `selectedBlocks` for Lessons 6.7 and 6.8, options were originally left as raw string arrays `['20 times', '9 times', ...]`. `MultiStepLessonView.tsx` expects an array of objects `{ id: 'opt_0', text: '...', isCorrect: boolean }`.
- **Resolution:** Updated `lesson6_7.cjs` and `lesson6_8.cjs` to explicitly map options using `.map((t, i) => ({ id: `opt_${i}`, text: t, isCorrect: t === correct_answer }))`. Verified that all option buttons render and select cleanly.

### Item 5: Taxonomy Compliance and Prompt Disambiguation
- **Weakness:** Validator flagged custom taxonomy keys (`NESTED_LOOP_ORDER`, `INNER_BREAK_CONFUSION`, `ACCUMULATOR_RESET_CONFUSION`) not included in the strict `ALLOWED_TAXONOMY` set, and flagged identical output prediction prompt titles as near-duplicates.
- **Resolution:** Re-mapped taxonomy tags to canonical allowed tags (`LOOP_EXECUTION_CONFUSION`, `VARIABLE_VALUE_CONFUSION`, `CONDITION_BOUNDARY`) and crafted distinct, contextual prompts for every prediction item.

### Item 6: Deterministic Seeded/Scripted Inputs in Number Guessing Game
- **Weakness:** Interactive games using `random.randint` without seeds or input loops can produce non-deterministic behavior in test runners.
- **Resolution:** Configured all Number Guessing Game tests to use predetermined secrets (e.g. `secret = 42`, `secret = 64`) with newline-separated scripted inputs (`'20\n60\n42'`), ensuring 100% deterministic testing across all automated validation and browser sessions.

---

## 5. Console & Accessibility Audit Results

- **Browser Console Errors:** 0 across all 6 audited lessons.
- **Vite Preview HTTP Status:** 200 OK across all bundle chunks.
- **Keyboard Navigation:** Verified (keys `1`–`4` select options, `Enter` checks answer / advances to next step).
- **Progress Tracking:** Header updates dynamically from `1 of 15` through `15 of 15`.
- **Review Loop:** Missed questions trigger the "Let's review what you missed!" phase seamlessly.
- **Unlocking Verification:** Unit 6 (`unit_06`) is linked to prerequisite `py_skill_5_6` and unlocks cleanly upon Unit 5 completion.

---

## Teaching Content Quality Audit Report

### Codolingo Playable Curriculum Teaching & Explanation Audit Report

**Date:** October 2026  
**Auditor:** Senior Python Educator & Curriculum Architect  
**Scope:** Units 1–6 (Canonical Playable Curriculum — 36 Lessons, 925 Raw Exercises, 540 Pre-Selected Playable Blocks)  
**Status:** Complete Audit & Remediated

---

## 1. Executive Summary

An exhaustive pedagogical and code audit of the currently playable Codolingo Python curriculum (Units 1 through 6) was conducted to evaluate instructional quality, mental model clarity, progressive scaffolding, hint design, and error feedback.

Prior to this overhaul, although all 821 interactive exercises satisfied the syntactical and runtime test gates (`npm run validate`), the curriculum exhibited widespread **instructional weaknesses**:
- **7 exercises** in core playable lessons had hints that directly gave away the complete Python solution code, destroying the learner's opportunity to reason independently.
- **2 exercises** contained mismatched hints copy-pasted from advanced units (e.g., an introductory Unit 1 `print()` exercise whose hint told the beginner to "use a list comprehension to filter records").
- **56 exercises** contained boilerplate filler explanations (e.g., *"Mastering these rules prevents runtime errors and establishes robust programming foundations"*).
- **0 out of 925 exercises** in the raw JSON curriculum defined structured computational mental models, despite the frontend application having UI support for mental model callouts.
- **Over 90% of exercises** lacked a progressive hint ladder, presenting either zero guidance or an all-or-nothing solution reveal.
- **Distractor explanations** in multiple-choice items frequently used unhelpful text such as *"Incorrect choice"* or *"Review the concept"* rather than explaining the specific misconception that led to the wrong choice.

All 36 playable lessons were systematically remediated, validated against both existing regression suites and a new automated teaching quality gate (`scripts/validate/validate-teaching-quality.cjs`), and synchronized with `src/curriculum/python/selectedLessons.json`.

---

## 2. Methodology & Files Audited

### Codebase Components Inspected:
1. **Course Progression & Services:**
   - [`src/services/courseService.ts`](file:///c:/Users/kamat/Desktop/Codolingo/src/services/courseService.ts) — Analyzed lesson loading precedence: `selectedLessonsMap` -> `getFoundationsLessonBlocks` -> `getRawLessonPool`.
   - [`src/services/curriculumSelector.ts`](file:///c:/Users/kamat/Desktop/Codolingo/src/services/curriculumSelector.ts) — Identified that `mapItemToBlock` dropped `mental_model` and `progressive_hints` fields during transformation.
   - [`src/curriculum/python/selectedLessons.json`](file:///c:/Users/kamat/Desktop/Codolingo/src/curriculum/python/selectedLessons.json) — Audited pre-indexed 15-block pools for all playable lessons.
   - [`src/curriculum/python/curriculumStatus.json`](file:///c:/Users/kamat/Desktop/Codolingo/src/curriculum/python/curriculumStatus.json) — Verified playable units scope (Units 1–6).
2. **Interactive Renderers & Lesson Player:**
   - [`src/views/MultiStepLessonView.tsx`](file:///c:/Users/kamat/Desktop/Codolingo/src/views/MultiStepLessonView.tsx) — Audited answer submission, hint toggling, explanation rendering, and feedback generation. Identified that hints were only accessible on code questions and lacked progressive ladder stepping.
3. **Playable Curriculum Lessons (Units 1–6):**
   - **Unit 1 (Python Foundations):** `1.1_what_is_programming.json`, `1.2_how_python_works.json`, `1.3_running_your_first_python_program.json`, `1.4_the_print_function.json`, `1.5_comments_and_code_structure.json`, `1.6_basic_errors.json`.
   - **Unit 2 (Variables & Data):** `2.1_variables.json`, `2.2_naming_variables.json`, `2.3_integers_and_floats.json`, `2.4_strings.json`, `2.5_booleans.json`, `2.6_data_types_and_the_type_function.json`, `2.7_type_conversion_casting.json`.
   - **Unit 3 (Operators & Logic):** `3.1_arithmetic_operators.json`, `3.2_order_of_operations_pemdas.json`, `3.3_assignment_operators.json`, `3.4_comparison_operators.json`, `3.5_logical_operators.json`.
   - **Unit 4 (Input & Output):** `4.1_the_input_function.json`, `4.2_processing_numeric_input.json`, `4.3_string_concatenation.json`, `4.4_f_strings.json`.
   - **Unit 5 (Conditionals):** `5.1_the_if_statement.json`, `5.2_the_else_statement.json`, `5.3_multiple_paths_with_elif.json`, `5.4_nested_conditions.json`, `5.5_truthiness.json`, `5.6_project_interactive_calculator.json`.
   - **Unit 6 (Loops & Repetition):** `6.1_why_we_need_loops.json`, `6.2_the_while_loop.json`, `6.3_avoiding_infinite_loops.json`, `6.4_the_for_loop.json`, `6.5_the_range_function.json`, `6.6_loop_control_break_and_continue.json`, `6.7_nested_loops.json`, `6.8_project_number_guessing_game.json`.

---

## 3. Detailed Findings by Severity

### Critical Severity: Actively Misleading or Cross-Contaminated Content

#### 1. Mismatched Hints from Advanced Units in Introductory Lessons
- **File:** `src/curriculum/python/content/unit_01/1.4_the_print_function.json`
- **Item:** `1.4_q4` (type: `write_the_code`)
- **Defect:** In an introductory lesson teaching basic output formatting with `print()` and string repetition, the hint stated:
  > *"Use a list comprehension to filter records where 'active' is True."*
- **Impact:** Beginners in Lesson 1.4 have not encountered lists, dictionaries, or list comprehensions (Unit 15). Presenting this hint causes extreme confusion and cognitive overload.
- **Resolution:** Replaced with a beginner-appropriate progressive hint ladder focusing on string multiplication (`'=' * 5`) and string concatenation / f-strings.

---

### High Severity: Hints Directly Revealing the Solution

When hints give away the complete code, learners bypass the cognitive effort required to form a working mental model.

#### Examples Found:
1. **Unit 2 — Lesson 2.1 (Variables):**
   - **Item:** `2.1_fnd_5` (`write_the_code`)
   - **Prompt:** Create variable `age = 18` and print it.
   - **Old Hint:** `"First line: age = 18. Second line: print(age)"`
   - **Problem:** Gives the exact code verbatim on the very first hint attempt.
2. **Unit 3 — Lesson 3.1 (Arithmetic Operators):**
   - **Item:** `3.1_fnd_5` (`write_the_code`)
   - **Prompt:** Calculate total cost of book ($25) and pen ($5).
   - **Old Hint:** `"book = 25, pen = 5, total = book + pen, print(total)"`
   - **Problem:** Exact solution code comma-separated.
3. **Unit 4 — Lesson 4.1 (The input() Function):**
   - **Item:** `4.1_fnd_5` (`write_the_code`)
   - **Prompt:** Create variable `city = "Tokyo"` and print `"Destination: Tokyo"`.
   - **Old Hint:** `"city = \"Tokyo\"\nprint(\"Destination: \" + city)"`
   - **Problem:** Verbatim 100% copy of the solution code.
4. **Unit 5 — Lesson 5.1 (The if Statement):**
   - **Item:** `5.1_fnd_5` (`write_the_code`)
   - **Prompt:** Classify an exam score.
   - **Old Hint:** `"if score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"C\")"`
   - **Problem:** Full multi-branch solution revealed in hint.

**Resolution:**
Replaced all leaked solution hints with the 3-step progressive ladder:
- **Level 1 (Concept Recall):** Remind of the syntax rule (e.g., assignment `=` puts variable name on left, value on right).
- **Level 2 (Next Step):** Narrow the immediate step (e.g., create variables first, then apply arithmetic operator).
- **Level 3 (Structural Clue):** Provide a structural pattern without writing out the specific solution code.

---

### Medium Severity: Boilerplate Filler Explanations

Across 56 items in Unit 1 and Unit 2, explanations contained interchangeable boilerplate sentences that added no instructional value:
- `"In Python, print() is a built-in function. Mastering these rules prevents runtime errors and establishes robust programming foundations."`
- `"In Python, understanding this core rule ensures predictable execution and high maintainability."`

**Problem:** Generic filler provides no explanation of *why* the code behaved as it did, what Python's runtime evaluated, or what cause-and-effect relationship took place.

**Resolution:**
Automated cleaning and replacement with concept-grounded mechanistic explanations that describe state, evaluation order, and output.

---

### Low Severity: Missing Mental Models & Lack of Progressive Scaffolding

- **Mental Models:** 0/925 exercises in the content JSONs had a defined `mental_model` field, leaving learners to guess how Python actually manages memory (e.g., confusing variable assignment with physical boxes rather than named reference tags).
- **Progressive Scaffolding:** No exercise had `progressive_hints` populated in the JSON files, meaning learners in the UI could only view a single static hint.

**Resolution:**
Injected tailored computational mental models across all 36 playable lessons and populated 3-rung progressive hint ladders on every question.

---

## 4. Audit Summary Metrics

| Metric | Before Overhaul | After Overhaul |
|---|:---:|:---:|
| Playable Units Audited | 6 | 6 |
| Playable Lessons Audited | 36 | 36 |
| Raw Exercises Audited | 925 | 925 |
| Exercises with Solution Leaks | 7 | **0** |
| Exercises with Mismatched Hints | 2 | **0** |
| Boilerplate Filler Explanations | 56 | **0** |
| Exercises with Mental Models | 0 | **925 (100%)** |
| Exercises with Progressive Hint Ladders | 0 | **925 (100%)** |
| Quality Gate Pass Rate | 0% | **100% (36/36 Lessons)** |

---

## 5. Verification Commands Run

1. `node scripts/authoring/author-cli.cjs --audit`
   - Verified 36/36 lessons pass with 0 defects.
2. `node scripts/validate/validate-teaching-quality.cjs`
   - Automated quality gate verified 925/925 exercises with 0 defects.
3. `npm run validate`
   - All 821 exercises passed regression validation gate.
4. `npm test`
   - 100% of tests passed (regression suite, mastery scoring, lesson resolution, block type renderers, multi-unit flow, and authoring/API integration).
5. `npm run build`
   - Verified zero TypeScript compilation errors and production Vite bundle integrity.

---

## Voice & Tone Guidelines

### Codolingo Voice & Tone Guide

Codolingo is designed for people learning to write real software. Its interface speaks with quiet authority, clarity, and genuine respect for the learner's intelligence.

---

## 1. Core Principles

1. **Direct and Actionable**
   State what happened and what to do next. Do not hedge, flatter, or posture.
   - *Instead of:* "Let's unleash your Python superpowers and conquer variables!"
   - *Use:* "Run the script to check how variables store values."

2. **Warm Without Being Cringe**
   Encouragement comes from smooth workflows and clear feedback, not exclamations or cheerleader tropes. No exclamation points as seasoning.
   - *Instead of:* "Awesome job! You're crushing it! Keep the fire burning!"
   - *Use:* "Lesson completed. You earned 25 XP."

3. **No Dev Telemetry or Internal Jargon**
   Internal architecture is an implementation detail. The learner cares about concepts, not our engine state.
   - *Instead of:* "Curriculum Engine telemetry synced", "WASM Pyodide runtime initialized", "MISCONCEPTION_STRING_CONCATENATION"
   - *Use:* "Progress saved", "Python environment ready", "Mixing text and numbers"

4. **Sentence Case Everywhere**
   Buttons, navigation, headers, modal titles, and tooltips use sentence case. All caps is strictly restricted to tiny semantic tags (e.g., `UNIT 1`, `STEP 3`).
   - *Instead of:* "START YOUR CODING JOURNEY NOW", "CHALLENGE WORKSPACE"
   - *Use:* "Start lesson", "Challenge workspace"

---

## 2. Terminology Standard

We adhere strictly to one term per concept across the entire product. Never mix or alternate.

| Concept | Standard Term | Forbidden Terms |
| :--- | :--- | :--- |
| Core unit of learning | **Lesson** | Exercise, problem, quiz, question |
| Unit completion milestone | **Unit challenge** | Capstone synthesis, boss fight, graduation test |
| Curricular grouping | **Unit** | Module, chapter, block |
| Experience metric | **XP** | Points, score, credits, tokens |
| Retention currency | **Streak** | Daily run, fire count |
| Daily target | **Daily goal** | Session target, grind quota |
| Mistake revision | **Review** / **Mistake bank** | Concept repair drill, clinic, weakness ledger |
| Practical build exercise | **Project** | Mission, lab, playground spec |

---

## 3. Feedback and Error Patterns

### Errors
An error message must answer two questions:
1. What went wrong?
2. How do I fix it?

- **Generic Syntax Error:**
  - *Before:* "Oopsie! Python encountered a nasty syntax error! Try debugging your code!"
  - *After:* "Syntax error on line 4. Check for missing closing quotes or parentheses."
- **Empty Code Submission:**
  - *Before:* "Whoa there! Your editor is empty! Write some code to proceed!"
  - *After:* "Write code in the editor before checking your answer."

### Success
Short, concrete confirmation. No confetti bursts for routine single-step answers.
- *Routine step:* "Correct."
- *Lesson complete:* "Lesson complete. +25 XP earned."
- *Unit complete:* "Unit 1 complete. Foundations unlocked."

---

## 4. Product Name & Wordmark

- **Product Name:** `Codolingo` (One word, Capital C, lowercase o-d-o-l-i-n-g-o).
- **Sub-brand / Tagline:** "Learn Python with immediate feedback."
- Never: `Codolingo Academy`, `Stitch DevRealm`, `PyCodolingo`.
