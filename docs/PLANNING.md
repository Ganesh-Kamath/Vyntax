# VYNTAX Engineering & Architecture Planning


---

## Architecture Gap Analysis

### Codolingo Learning Loop Gap Analysis

**Analysis Scope:** Comparative evaluation of Codolingo's existing architecture, services, and views against the reverse-engineered Duolingo retention mechanics.  
**Evaluated Codebase Files:**
- `src/services/masteryService.ts`
- `src/services/progressionService.ts`
- `src/services/storageService.ts`
- `src/services/practiceChallengeService.ts`
- `src/services/migrationService.ts`
- `src/context/AppContext.tsx`
- `src/constants/mastery.ts`
- `src/data/pathCurriculum.ts`
- `src/views/MultiStepLessonView.tsx`
- `src/views/MistakeReviewView.tsx`
- `src/views/DashboardView.tsx`
- `src/views/OnboardingView.tsx`
- `src/views/PracticeView.tsx`

---

## 1. Summary Matrix

| # | Retention Mechanic | Codolingo Status | Primary File References | Severity of Gap |
|:---:|:---|:---:|:---|:---:|
| **1** | **Streak, Streak Freeze & "At-Risk" Nudge** | **Partial** | `progressionService.ts:63-92`<br>`types/index.ts:160-163`<br>`DashboardView.tsx:320-360` | **High** |
| **2** | **XP, Daily Goal & Leveling** | **Already Present** | `progressionService.ts:43-61, 184-192`<br>`DashboardView.tsx:10-56`<br>`types/index.ts:183-195` | **Low** |
| **3** | **Skill Strength with Temporal Decay** | **Partial (Frozen)** | `masteryService.ts:123-128`<br>`constants/mastery.ts:6-33`<br>`types/index.ts:175-180` | **Critical** |
| **4** | **Spaced Review of Weak Skills (Mistake Bank)** | **Partial** | `MistakeReviewView.tsx:1-711`<br>`storageService.ts:182-219`<br>`curriculum/python/repair/index.ts` | **Medium** |
| **5** | **Lesson Pacing & In-Session Retry** | **Already Present** | `MultiStepLessonView.tsx:1-550`<br>`components/common/ProgressBar.tsx` | **Low** |
| **6** | **Onboarding (30s First Win) & Diagnostic Placement** | **Partial** | `OnboardingView.tsx:1-525`<br>`curriculum/python/foundations/` | **High** |
| **7** | **Contextual Notifications & Reminders** | **Missing** | *No notification service exists* | **Medium** |
| **8** | **Social Leagues & Leaderboards** | **Missing** | *Single-player local schema only* | *Deferred* |

---

## 2. In-Depth Mechanic Diagnostics

### 1. Streak, Streak Freeze & "At-Risk" Nudge
- **Current State:**
  - `progressionService.updateStreak()` tracks `streak` and `bestStreak` based on calendar day string (`YYYY-MM-DD`). If user completes a lesson today, streak holds; if yesterday had activity, streak increments; if yesterday had no activity, streak drops to 1.
- **What is Weak / Missing:**
  - **No Freeze Safety Net:** Missing a single day completely wipes a 30-day streak. This is the single biggest cause of permanent learner churn in habit-forming educational apps.
  - **No Freeze Inventory in Schema:** `UserProgressState` has no `freezeInventory` or `freezeUsedDates` fields.
  - **No "At-Risk" Indicator:** The Dashboard displays the streak flame, but does not differentiate between "active and protected" vs "at-risk of breaking tonight if you do not practice".
  - **No Earnable Freezes:** There is no loop rewarding learners with a freeze for diligent behavior (such as clearing mistake drills).

---

### 2. XP, Daily Goal & Levels
- **Current State:**
  - `progressionService.calculateLevel()` implements a quadratic XP progression ($level \times 100$).
  - `DashboardView.tsx` features a circular SVG `DailyGoalRing` displaying real-time daily progress ($0-100\%$) against target XP.
- **What is Weak / Missing:**
  - XP rewards are purely static (25 XP for normal lessons, 50 XP for projects). There is no accuracy bonus or combo reward for running error-free Python code strings.
  - In-lesson milestone celebration when the daily goal is crossed mid-lesson is absent.

---

### 3. Skill Strength with Temporal Decay (Half-Life Regression)
- **Current State:**
  - `masteryService.evaluateAttempt()` calculates accurate 0–5 pips based on first-try accuracy, hint penalties, and unresolved mistakes.
  - `masteryService.updateSkillMastery()` is explicitly non-decreasing:
    ```typescript
    updateSkillMastery(currentPips: number | undefined, newPips: number): number {
      if (currentPips === undefined || currentPips === UNKNOWN_MASTERY_PIPS) return newPips;
      return Math.max(currentPips, newPips);
    }
    ```
- **What is Weak / Missing:**
  - **Zero Temporal Decay:** Once a user achieves 5 pips on Unit 2 (Variables), it stays at 5 pips forever, even 6 months later.
  - **Missing Timestamps:** `skillMastery` is merely `Record<string, number>` (mapping skill ID to pip integer). There is no record of `lastPracticedAt` per skill.
  - **Pathway Stagnation:** Because skills never decay, the Learning Path has no visual "Needs Review" state, eliminating the powerful completionist pull that brings learners back to review foundational topics.

---

### 4. Spaced Review & Weak Skills Practice (Mistake Bank)
- **Current State:**
  - `MistakeReviewView.tsx` (Fix-It Lab) is remarkably well-built with 4-step pedagogical drills (Prediction $\rightarrow$ Contrast $\rightarrow$ Repair $\rightarrow$ Verify) across 13 misconception tags.
  - `storageService.recordMistake()` de-duplicates mistakes and tracks frequency.
- **What is Weak / Missing:**
  - **Disconnection from Lesson Flow:** In `MultiStepLessonView.tsx`, when a learner fails a code test, a mistake is recorded, but the lesson does not re-queue that question at the end of the lesson. Learners can pass the lesson while leaving fundamental syntax broken.
  - **No Spaced Repetition Scheduling:** Fix-It Lab is a passive inbox. It does not calculate an optimal spaced repetition review interval (e.g., review in 1 day, then 3 days, then 7 days).
  - **No Value Exchange:** Resolving mistakes awards base XP, but does not replenish decayed skill pips or earn streak freezes.

---

### 5. Lesson Pacing & In-Session Retry
- **Current State:**
  - 15 questions per lesson pre-indexed through 7 pedagogical stages.
  - Smooth top `ProgressBar`, Pyodide code execution, hint ladder, and mastery evaluation modal upon finish.
- **What is Weak / Missing:**
  - Duolingo's key pedagogical invariant is that **all incorrect items are re-queued at the end of the active session** so the learner always finishes on mastery. `MultiStepLessonView` currently advances monotonically from index 0 to `blocks.length - 1` without a retry loop.

---

### 6. Onboarding & Diagnostic Placement
- **Current State:**
  - `OnboardingView.tsx` asks experience level (`brand_new`, `know_little`, `experienced`) and offers a 5-question placement test.
- **What is Weak / Missing:**
  - **Violation of 30-Second First Win:** A brand-new user must click through 3 multi-choice survey screens before writing or running any code.
  - **Heuristic Placement Questions:** The 5 placement questions test rote multiple-choice trivia rather than diagnosing specific misconceptions (like `ASSIGNMENT_VS_COMPARISON` or `STRING_VS_NUMBER`).
  - **No Live Python Execution in Placement:** The user does not interact with the compiler or run code during placement.

---

### 7. Contextual Notifications & Reminders Timing
- **Current State:**
  - **Completely Missing.** There are no notification dispatchers, Web Notification permissions, or in-app schedule checks.
- **What is Weak / Missing:**
  - Zero re-engagement mechanism when the browser tab is closed.
  - No capability to nudge users at 20:00 about their at-risk streak.
  - No contextual notification referencing their specific struggling misconception (e.g., *"Take 3 minutes to master Python indentation before your streak resets"*).

---

### 8. Leagues & Social
- **Current State:**
  - **Missing by design.** Codolingo is currently a local-first single-player application using `localStorage`.
- **Verdict:**
  - Preserved as future cloud roadmap; not in immediate v4 offline scope.

---

## Adapted System & Interaction Designs

### Codolingo Learning Experience & Retention Design Specification

**Design Objective:** Adapt Duolingo's proven habit-forming retention mechanics into original, pedagogy-first systems tailored specifically for programming education.  
**Core Thesis:** In language learning, rote memory and vocabulary recall dominate; in code learning, **active mental models, compiler diagnostics, and deliberate debugging** dominate. We do not clone Duolingo's punitive mechanisms (such as Hearts); we improve retention through mastery, loss prevention, and rapid interactive wins.

---

## 1. Architectural Philosophy: How Codolingo Differs from Duolingo

| Dimension | Duolingo Approach | Codolingo Adapted Design | Pedagogical Justification |
|:---|:---|:---|:---|
| **Failure Penalty (Hearts)** | Deducts 1 of 5 hearts on error; zeroes out session upon exhaustion; monetizes refills. | **Zero Lockout.** Errors are captured into the **Mistake Bank**; compiler execution provides instant truthful feedback. | Programming requires experimentation. Punishing compilation errors makes learners afraid to write code. |
| **Streak Protection (Freezes)** | Purchased in virtual shop using gems or real money. | **Earned via Fix-It Lab.** Successfully resolving 3 diagnosed code misconceptions earns 1 Streak Freeze. | Links loss-aversion directly to pedagogical redemption: *"To protect your streak, master your bugs."* |
| **Decay Model** | Binary cracked skill nodes based on opaque server weights. | **Continuous 0–5 Pip Decay** based on an explicit Half-Life Regression schedule. | Provides nuanced strength feedback ($5 \rightarrow 4 \rightarrow 3$ pips) and visual "Needs Review" prompts without locking forward progress. |
| **Review Sessions** | Random flashcard re-shuffling. | **Targeted Misconception Drills** targeting compiler errors (`OFF_BY_ONE`, `STRING_VS_NUMBER`, etc.). | Fixes the root mental model causing the bug rather than memorizing a specific syntax quiz. |
| **First-Minute Experience** | 3 to 5 demographic and motivation survey screens before any learning. | **30-Second First Win:** Instant runnable `print("Hello, World!")` terminal challenge *before* any survey. | Proves the product's core value proposition (real Python in the browser) within 30 seconds. |
| **Notification Strategy** | Generic reminders or guilt-inducing mascot copy. | **Contextual Educational Nudges** that name the learner's weakest misconception or at-risk streak. | Delivers immediate intellectual curiosity rather than annoying generic spam. |

---

## 2. Detailed Mechanic Specifications

### Mechanic 1: Streak Freeze Earned by Clearing Mistake Bank Drills

#### Concept & Loop
Instead of treating streak protection as an arbitrary financial microtransaction, Codolingo turns the Streak Freeze into an earned reward for deep learning:
1. When a learner makes an error during a lesson, the error is cataloged in `mistakes[]`.
2. The learner visits the **Fix-It Lab** and completes targeted 4-step diagnostic drills (Prediction $\rightarrow$ Contrast $\rightarrow$ Repair $\rightarrow$ Verify).
3. For every **3 resolved misconceptions**, the learner earns **+1 Streak Freeze** (capped at an inventory of 2).
4. If a learner misses a calendar day, an owned freeze is automatically consumed at the next login, preserving their streak and displaying an encouraging recovery modal.

#### State Schema
```typescript
interface StreakModelV4 {
  streak: number;
  bestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  freezeInventory: number; // 0, 1, or 2
  freezeRepairsProgress: number; // 0 to 3 (increments on mistake resolve; resets on freeze earn)
  freezeUsedDates: string[]; // History of saved dates
  streakAtRisk: boolean; // Computed: !activeToday && currentHour >= 18
}
```

#### User Experience
- **Dashboard Widget:** Displays the streak counter with a small snowflake icon badge: `🔥 7  ❄️ 1/2`.
- **Progress Indicator in Fix-It Lab:** A subtle progress card: *"Fix 2 more mistakes to earn a Streak Freeze ❄️ (1/3)"*.
- **Emergency Rescue Modal:** Upon opening the app after an absent day:
  > *"❄️ Streak Freeze Activated! Your 14-day streak was saved from yesterday's absence. You have 1 freeze remaining. Head to Fix-It Lab to recharge your protection."*

---

### Mechanic 2: Temporal Mastery Pip Decay & "Needs Review" Path State

#### Mathematical Half-Life Regression Decay Model
Adapted from Settles & Meeder (2016). Every skill node on the learning path tracks a calibrated half-life $h$ (in days) based on mastery pips:
- **1–2 Pips (Beginner/Developing):** $h = 7\text{ days}$
- **3–4 Pips (Competent/Proficient):** $h = 14\text{ days}$
- **5 Pips (Mastered):** $h = 30\text{ days}$

For elapsed time $\Delta t = \text{currentDate} - \text{lastPracticedAt}$ (in days):
$$\text{decayFactor} = 2^{-\frac{\Delta t}{h}}$$
$$\text{currentPips} = \max\left(1, \operatorname{round}(\text{initialPips} \times \text{decayFactor})\right)$$

A skill enters the **"Needs Review"** state when $\text{currentPips} < \text{initialPips}$ or $\text{decayFactor} < 0.70$.

#### Visual Design on the Learning Path
- **Solid Node:** Full theme color, bright border, glowing pip count (e.g., `5/5`).
- **Needs Review Node:**
  - An amber-pulsing outer halo: `box-shadow: 0 0 12px rgba(245, 158, 11, 0.45)`.
  - An amber badge overlay in place of the star crown: `⚠️ Needs Review`.
  - Pip display shows decayed level with faded ghost pips: `● ● ● ○ ○` (3/5).
- **Targeted Practice:** Clicking a "Needs Review" node offers two buttons in the modal:
  1. **"Quick Refresh (3 Questions)"** $\rightarrow$ Restores skill to 5 pips and awards +15 XP.
  2. **"Replay Full Lesson"** $\rightarrow$ Full 15-question pedagogical walkthrough.

---

### Mechanic 3: Targeted Misconception Review Sessions

#### Concept & Architecture
Rather than random flashcards, Codolingo's Practice Hub generates **Smart Review Sessions** composed of 4 targeted code repair items:
1. Evaluates all unresolved records in `mistakes[]`.
2. Groups mistakes by their canonical `MisconceptionTag` (`OFF_BY_ONE`, `STRING_VS_NUMBER`, `ASSIGNMENT_VS_COMPARISON`, etc.).
3. Pulls a 4-step interactive drill from `curriculum/python/repair/` matching that tag.
4. **Pedagogical Invariant:** The session requires the learner to not only write the correct code, but verify it against the runtime test suite in Pyodide.

#### Feedback & Synergy
- Resolving a misconception drill simultaneously:
  - Marks the mistake `resolved: true`.
  - Increments `freezeRepairsProgress` towards the next Streak Freeze.
  - Re-evaluates and upgrades the mastery pips of any decayed skill covering that concept.

---

### Mechanic 4: Diagnostic Placement Test Built from Misconception Tags

#### Why Generic Multiple-Choice Fails
Traditional placement tests ask questions like *"What is Python?"* or *"What is OOP?"*. This fails because learners often know vocabulary without having accurate mental models of program execution.

#### Codolingo 5-Tier Misconception Placement Matrix
The test consists of 5 progressive code evaluation challenges that pinpoint the learner's exact boundary:

1. **Tier 1 (Unit 1): Syntax & Output Execution**
   - Challenge: Correct the uppercase `Print("Hi")` error.
   - Diagnostic Tag: `SYNTAX_ERROR`
2. **Tier 2 (Unit 2–4): Types & String Concatenation**
   - Challenge: Predict the result of `"10" + 5` and fix it to compute the integer sum `15`.
   - Diagnostic Tag: `STRING_VS_NUMBER` / `WRONG_TYPE`
3. **Tier 3 (Unit 3–5): Conditionals & Equality**
   - Challenge: Detect the bug in `if score = 100:` and explain the difference between assignment and comparison.
   - Diagnostic Tag: `ASSIGNMENT_VS_COMPARISON`
4. **Tier 4 (Unit 6): Loop Boundaries & Indexing**
   - Challenge: Given `for i in range(1, 5):`, how many times does the loop execute and what are the values of `i`?
   - Diagnostic Tag: `OFF_BY_ONE` / `LOOP_EXECUTION_CONFUSION`
5. **Tier 5 (Unit 7–10): Functions & Scope**
   - Challenge: Fix a function that calculates a value but forgets to `return` it (evaluates to `None`).
   - Diagnostic Tag: `VARIABLE_VALUE_CONFUSION` / `FUNCTION_RETURN_NONE`

#### Adaptive Outcome
- Answering all 5 correctly $\rightarrow$ Unlocks Unit 7 (Intermediate Python), awards 250 XP, and marks Units 1–6 as Mastered.
- Failing at Tier 3 $\rightarrow$ Unlocks Units 1–2, places learner at Unit 3 (Operators & Conditionals), and logs `ASSIGNMENT_VS_COMPARISON` directly into their Fix-It Lab for immediate reinforcement.

---

### Mechanic 5: Contextual Notifications Naming Weakest Topics

#### Principles & Tone
Codolingo avoids annoying generic spam. Notifications are educational micro-hooks that trigger curious thinking about real code:

#### Notification Matrix

| Context | Trigger Condition | Notification Title & Copy | Action / Deep Link |
|:---|:---|:---|:---|
| **Weak Concept Recall** | Skill decayed to "Needs Review" after 14 days. | **"Python Brain Check: Loops & Range"**<br>*"Quick question: does `range(0, 5)` include the number 5? Take 2 minutes to refresh your memory."* | Deep links to `/#practice?skill=py_skill_6_5` |
| **At-Risk Streak** | Streak active ($N \ge 1$), no session today, local time 19:30–21:00. | **"Keep your {N}-day streak burning! 🔥"**<br>*"You're 1 quick lesson away from keeping your habit alive before midnight."* | Deep links to next available lesson |
| **Fix-It Lab Rescue** | Unresolved mistake in bank for $> 3$ days. | **"Debug Challenge Waiting 🐛"**<br>*"You have an unresolved Off-by-One bug in Fix-It Lab. Squash it now and earn progress toward a Streak Freeze."* | Deep links to `/#mistakes` |

---

### Mechanic 6: 30-Second First Win: Runnable `print("hello")`

#### Flow Architecture
1. **Landing / Step 0 (0 to 10 seconds):**
   - The user opens Codolingo.
   - Hero header: *"Learn Python by actually running Python."*
   - Immediately visible: An embedded mini-editor preloaded with:
     ```python
     # Your very first Python program
     print("Hello, Codolingo!")
     ```
2. **Action (10 to 15 seconds):**
   - A pulsing green **"▶ Run Code"** button draws the user's attention.
3. **Execution & Payoff (15 to 25 seconds):**
   - Pyodide runs in the background.
   - Output terminal springs open with: `> Hello, Codolingo!`.
   - Micro-confetti triggers with an audio victory sound.
   - Banner: *"🎉 That's it! You just wrote and executed real Python code in your browser."*
4. **Transition to Learning Journey (30+ seconds):**
   - *"Ready to build games, scripts, and real software? Let's calibrate your starting point."*
   - User smoothly transitions into the 5-question misconception placement assessment or Unit 1.

---

## Core Learning Mechanics Specification

### Duolingo Learning Experience & Retention Mechanics Specification

**Investigation Context:** Clean-room behavioral and architecture extraction of Duolingo's retention, engagement, and progression mechanics.  
**Approved Sources:**
- Empirical observation & DOM inspection: `codolingoREA/duolingo_research/07_gamification.md`, `08_review_and_personalization.md`, `18_duolingo_ux_research.md`
- Screen inspection & flow states: `codolingoREA/scratch/*.png`, `onboarding_step_*.png`, `linguapace_practice.png`
- Public scientific literature: Settles & Meeder (2016), *"A Trainable Spaced Repetition Model for Language Learning"* (ACL 2016)
- Engineering disclosures: Duolingo Engineering Blog (*"How Duolingo uses AI to power notifications"*, *"Designing the Streak Freeze"*, *"Birdbrain Adaptive Engine"*)

---

## 1. Streak, Streak Freeze & "At-Risk" Nudge

### Trigger
- Completion of at least 1 qualified learning session before local midnight (`23:59:59 local time`).

### User Action
- Completing a standard lesson, practice session, story, or mistake drill.

### Reward / Feedback
- **Timing:** Immediately on lesson completion summary screen (Screen 2 of end-of-lesson flow).
- **Intensity:** High visual & auditory fanfare. Animated flame icon ignites, streak counter increments (+1), flame color pulses (orange/amber gradient with particle bursts), and a motivational banner displays (e.g., *"You're on fire! 7 day streak achieved"*). Audio trigger: rising celebratory pitch.

### Return Hook
- **Loss Aversion:** The psychological threat of forfeiting an accumulated streak. Once a streak reaches >= 3 days, retention increases exponentially as the perceived sunk cost escalates.
- **"At-Risk" Nudge:** At 18:00–21:00 local time, if no session has been recorded, a high-priority push notification / in-app modal triggers with urgent urgency cue (*"Keep your 7-day streak alive! Complete a quick 3-minute lesson before midnight"*).

### Failure Handling
- **Streak Freeze (Item):** If a user misses a calendar day, an active Streak Freeze is consumed automatically at midnight. The streak counter is frozen without resetting to 0.
- **Visual State:** The streak flame renders as an icy blue crystal, notifying the learner: *"Your streak freeze saved your streak! You have 1 day to practice"*.
- **Recovery Offer:** If no freeze was owned and the streak broke, an emergency "Streak Repair" challenge or gem purchase is offered during the first login after the break.

### State Stored
```typescript
interface StreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string; // ISO YYYY-MM-DD
  freezeInventory: number; // Max capacity 2
  freezeUsedDates: string[]; // History of days protected by freezes
  streakAtRisk: boolean; // Computed: !practicedToday && localHour >= 18
  repairAvailableUntil?: string; // Expiration window for streak recovery
}
```

---

## 2. XP, Daily Goal & Levels

### Trigger
- Evaluation of answers and successful completion of any interactive lesson or practice drill.

### User Action
- Answering questions accurately, maintaining combo streaks (consecutive correct answers), and finishing sessions.

### Reward / Feedback
- **Base XP:** Standard lesson grants 10 XP.
- **Accuracy / Combo Bonus:** +1 to +5 XP scaled by unbroken correct answer runs within the session.
- **Timing:** Immediate animated counter tallying on the lesson summary screen. A circular daily goal ring fills progressively with spring physics; when 100% is reached, confetti explodes and an audio chime triggers.

### Return Hook
- **Goal Gradient Effect:** Visual progress rings (e.g., 35/50 XP) push learners to complete "just one more lesson" to close their daily circle before midnight.
- **Level Tier Escalation:** Total XP maps to learner levels, giving lifetime achievement standing.

### Failure Handling
- XP is strictly additive. Learners never lose XP on wrong answers. An aborted lesson yields partial XP (if configured) or 0 XP, but never penalizes existing accumulated XP.

### State Stored
```typescript
interface XPAndGoalModel {
  totalXp: number;
  level: number;
  dailyGoal: {
    xpTarget: number; // e.g., 20, 30, 50 XP
    xpEarned: number;
    lessonsTarget: number;
    lessonsCompleted: number;
    date: string; // YYYY-MM-DD
  };
  comboHistory: {
    maxSessionCombo: number;
    currentCombo: number;
  };
}
```

---

## 3. Skill Strength with Decay Over Time (Half-Life Regression)

### Trigger
- Natural passage of elapsed time since the learner last practiced a given concept or skill node.

### User Action
- Practicing, reviewing, or successfully utilizing words/syntax associated with that skill node in subsequent exercises.

### Reward / Feedback
- **Decay State:** Visual degradation on the learning path. When skill memory strength falls below a threshold ($p < 0.65$), the skill node transitions from full solid color to a cracked, faded, or "Needs Review" state with an amber alert pip.
- **Restoration Reward:** Completing a targeted review restores the node to pristine solid state (+20 XP, full visual crown / pips).

### Return Hook
- Visual decay triggers order-maintenance and completionist psychology. Learners dislike seeing their "mastered" skills cracked or downgraded and return to polish their pathway.

### Failure Handling
- Decay affects *strength/readiness*, not unlocked progression. A cracked or decayed skill **never locks future downstream skills** that the user has already unlocked.

### Underpinning Model: Settles & Meeder (2016) Half-Life Regression (HLR)
The probability $p$ of recalling an item at elapsed time $\Delta t$ follows an exponential decay:
$$p = 2^{-\frac{\Delta t}{h}}$$
where $h$ is the predicted memory half-life (in hours or days), parameterized by learner history:
$$h = 2^{\mathbf{\theta} \cdot \mathbf{x}}$$
where $\mathbf{x}$ encodes features: total practice count, total correct attempts, total mistakes, and time since last seen.

### State Stored
```typescript
interface SkillDecayState {
  skillId: string;
  lastPracticedAt: string; // ISO 8601 timestamp
  halfLifeHours: number; // Predicted half-life
  estimatedStrength: number; // 0.0 to 1.0 (computed at read time)
  needsReview: boolean; // true when strength < 0.60
  consecutiveSuccessCount: number;
  totalMistakeCount: number;
}
```

---

## 4. Spaced Review & Practice of Weak Skills (Mistake Bank)

### Trigger
- User commits an error on any question during a standard lesson or test.

### User Action
- Accessing the dedicated Practice Hub (dumbbell tab) and launching a targeted 10-question Mistake Drill.

### Reward / Feedback
- **Session Queue Loop:** The missed question is immediately re-queued at the end of the current lesson until answered correctly.
- **Persistent Mistake Bank:** In addition to the session retry, the mistake is logged permanently in the Mistake Bank with its concept category and user code/answer.
- **Clearing Feedback:** In the Practice Hub, answering a banked item correctly increments its recovery counter. When it reaches 2 consecutive correct answers, it is formally archived with a satisfying "Cleared from Mistakes" green stamp.

### Return Hook
- A prominent badge indicator on the Practice tab showing unresolved mistake count (e.g., `"3 Mistakes to Fix"`). Learners are motivated to achieve an "inbox zero" state.

### Failure Handling
- Practicing mistakes costs no hearts/energy; wrong answers in the practice hub simply keep the item in the queue for future drills.

### State Stored
```typescript
interface MistakeBankModel {
  mistakes: Array<{
    id: string;
    challengeId: string;
    skillId: string;
    conceptTag: string;
    prompt: string;
    userSubmission: string;
    expectedSolution: string;
    timestamp: string;
    recoveryRepetitions: number; // Target: 2 to clear
    resolved: boolean;
  }>;
  lastReviewSessionAt?: string;
}
```

---

## 5. Lesson Pacing & Progress Feedback

### Trigger
- Launching an active lesson node from the learning path.

### User Action
- Progressing step-by-step through 12 to 15 bite-sized interactive challenges.

### Reward / Feedback
- **Target Session Duration:** 3.5 to 5.0 minutes.
- **Top Progress Bar:** Fixed horizontal progress bar at the top of the viewport. Increments dynamically on each completed challenge ($+1/N$).
- **Micro-Milestones:** At 50% (`"Halfway there!"`) and at 80% (`"Almost done!"`), supportive micro-banners motivate the learner.
- **Combo Puffs:** Answering 3, 5, and 10 questions correct in a row triggers increasing visual celebration tags (`"3 in a row!"`, `"5 in a row! You're unstoppable"`).

### Return Hook
- The brief, frictionless session length reduces entry friction: learners know they can accomplish a meaningful learning loop in the spare minutes of a commute or coffee break.

### Failure Handling
- **Immediate Inline Diagnostic:** Upon wrong answer, the bottom feedback drawer slides up in crimson with the exact correction and explanation.
- **End-of-Session Retry:** Missed items are re-presented at the conclusion of the session, guaranteeing that every learner ends their lesson on successful answers.

### State Stored
```typescript
interface ActiveLessonSessionState {
  lessonId: string;
  totalBlocks: number;
  currentIndex: number;
  correctAnswersCount: number;
  hintsUsedCount: number;
  currentCombo: number;
  highestCombo: number;
  requeuedItems: string[]; // Block IDs to replay at end
  startedAt: number; // epoch ms
}
```

---

## 6. Onboarding & Placement / Skip-Ahead Test

### Trigger
- First-time user landing on the application.

### User Action
- Progressing through a low-friction survey (experience level, daily goal target) followed by either an immediate 30-second interactive challenge or a 5-minute placement assessment.

### Reward / Feedback
- **Zero-Friction First Win:** The very first interaction occurs within 30 seconds without requiring email, password, or account setup.
- **Instant Credit:** Completing the placement test unlocks Units 1–N and awards bulk XP + unlocked badges immediately.

### Return Hook
- "Foot-in-the-door" psychological commitment: the user invests effort into learning *before* they are prompted to save their profile.

### Failure Handling
- Placement test adapts difficulty downwards if errors occur; it never displays a "Failed" screen, but instead says: *"We found your ideal starting point! Welcome to Unit 2"*.

### State Stored
```typescript
interface OnboardingPlacementState {
  hasCompletedOnboarding: boolean;
  experienceLevel: 'beginner' | 'some_knowledge' | 'advanced';
  placementScore?: number;
  skippedUnitsCount: number;
  onboardingCompletedAt?: string;
}
```

---

## 7. Notifications & Reminders Timing

### Trigger
- Background schedule evaluating user activity timestamp, local time zone, and historical peak activity hours.

### User Action
- Clicking a push notification / OS prompt to open the application directly to the next playable lesson.

### Reward / Feedback
- Deep-links directly to the pending lesson or weak skill review without splash delay.

### Underpinning Model (Duolingo Bandit Engine)
- Instead of naive fixed-time blasts, Duolingo uses contextual multi-armed bandits to optimize:
  1. **Send Time:** Personalized to the user's historical highest-probability session window (typically 19:00–21:30).
  2. **Copy Tone:** Urgent ("Don't lose your streak!"), Encouraging ("You're only 15 XP from your goal"), or Sarcastic/Guilt-inducing ("These reminders don't seem to be working...").

### Return Hook
- Re-engages fading attention before the 24-hour streak window expires.

### State Stored
```typescript
interface NotificationScheduleState {
  preferredHour: number; // 0 - 23
  notificationsEnabled: boolean;
  lastNotificationSentAt?: string;
  streakExpiryWarningSent: boolean;
  weakTopicMentioned?: string;
}
```

---

## 8. Leagues & Social Competition (Documented for Reference)

### Specification Overview (No Immediate Codolingo Design)
- **Cohort Structure:** Every Monday 00:00 UTC, users are grouped into randomized 30-person leaderboards (Bronze $\rightarrow$ Silver $\rightarrow$ Gold $\rightarrow$ Sapphire $\rightarrow$ Ruby $\rightarrow$ Emerald $\rightarrow$ Amethyst $\rightarrow$ Pearl $\rightarrow$ Obsidian $\rightarrow$ Diamond).
- **Weekly Dynamics:**
  - Top 7: Promoted to next higher tier + Gem reward.
  - Middle 16: Safe (retain tier).
  - Bottom 7: Demoted to lower tier (Loss Aversion).
- **Mechanic Purpose:** Drives weekend XP surges as users fight to stay out of the demotion zone or break into the top 3.
- *Per instruction, this social mechanic is documented here for behavioral reference and not implemented in this phase.*

---

## System Implementation Plan

### Codolingo Learning Loop Implementation Plan

**Scope:** Phased execution blueprint for adapting Duolingo retention loops to Codolingo's local-first architecture (React 19 + TypeScript + Vite + Pyodide).  
**Constraint Invariant:** Local-first, backward-compatible localStorage schema v3 $\rightarrow$ v4 migration without loss of user progress. All changes flagged, small, and reversible.

---

## 1. Feature Ranking: Impact vs. Effort

| Rank | Feature | Learning Impact | Retention Impact | Implementation Effort | Recommended Phasing |
|:---:|:---|:---:|:---|:---:|:---:|
| **1** | **Earned Streak Freezes & At-Risk Protection** | High (Drives bug fixing) | **Critical** (Eliminates #1 churn driver) | **Medium** (2–3 days) | **Phase 1** |
| **2** | **Mastery Pip Temporal Decay & "Needs Review" Nodes** | **Critical** (True retention / SRS) | **High** (Drives ongoing path return) | **Medium** (2–3 days) | **Phase 2** |
| **3** | **30s First Win & Misconception Placement Engine** | **Critical** (Diagnoses root bugs) | **High** (Dramatically boosts Day-1 activation) | **Medium-Low** (1–2 days) | **Phase 3** |
| **4** | **Targeted Misconception Review Sessions** | High (Structured drills) | Medium (Enhances Practice Hub) | Medium (2 days) | Phase 4 |
| **5** | **In-Session Retry Queue for Missed Code Blocks** | High (Pedagogical guarantee) | Medium (Session satisfaction) | Medium (2 days) | Phase 5 |
| **6** | **Contextual Educational Web Notifications** | Medium (Requires browser permissions) | Medium (Tab re-engagement) | Medium (1–2 days) | Phase 6 |

---

## 2. Deep Technical Specifications for Top 3 Features

---

### Feature 1: Earned Streak Freezes & At-Risk Protection

#### Strategic Value
Solves the catastrophic "streak penalty trap" where a single missed day permanently demotivates a dedicated learner. Crucially, it links streak preservation directly to fixing real code bugs in Fix-It Lab.

#### Feature Flag
```typescript
export const FEATURE_STREAK_FREEZE_REPAIR = true;
```

#### Schema v4 Data Model Changes
Extend `UserProgressState` in `src/types/index.ts`:
```typescript
export interface UserProgressState {
  // Existing fields preserved...
  streak: number;
  bestStreak: number;
  
  // New Schema v4 Fields:
  freezeInventory: number;       // Current owned freezes (0, 1, or 2)
  freezeRepairsProgress: number; // 0, 1, or 2 (at 3, increments inventory & resets to 0)
  freezeUsedDates: string[];     // Dates where a freeze protected the streak
  lastActiveDate: string;        // Last calendar date with logged completion
  streakRescuePending?: boolean; // Set to true when a freeze was consumed overnight
}
```

#### Migration from v3 Schema in `migrationService.ts`
```typescript
// Inside migrateProgressData(raw, fallbackInitial):
migrated.freezeInventory = typeof raw.freezeInventory === 'number' 
  ? Math.min(2, Math.max(0, raw.freezeInventory)) 
  : (raw.streak >= 3 ? 1 : 0); // Grace grant 1 freeze to users with existing streaks >= 3

migrated.freezeRepairsProgress = typeof raw.freezeRepairsProgress === 'number'
  ? Math.min(2, Math.max(0, raw.freezeRepairsProgress))
  : 0;

migrated.freezeUsedDates = Array.isArray(raw.freezeUsedDates) ? [...raw.freezeUsedDates] : [];
migrated.lastActiveDate = raw.lastActiveDate || raw.activityHistory?.[raw.activityHistory.length - 1]?.date || '';
migrated.streakRescuePending = Boolean(raw.streakRescuePending);

migrated._version = 4;
```

#### Files to Modify / Create
1. `src/types/index.ts`: Declare new v4 fields on `UserProgressState`.
2. `src/services/migrationService.ts`: Upgrade `CURRENT_STORAGE_KEY = 'codolingo_progress_v4'`, add v3 $\rightarrow$ v4 migration logic.
3. `src/services/progressionService.ts`:
   - Implement `checkAndApplyStreakFreeze(state, todayStr)` called on app boot.
   - Implement `recordMistakeResolution(state)` that increments `freezeRepairsProgress` and grants freeze upon reaching 3.
4. `src/context/AppContext.tsx`: Expose `dismissStreakRescue()` and hook `resolveMistake()` to `recordMistakeResolution()`.
5. `src/views/DashboardView.tsx`: Render freeze snowflake indicator next to flame (`🔥 7  ❄️ 1/2`), and render "Streak at Risk" banner if hour $\ge 18$ and not yet practiced today.
6. `src/views/MistakeReviewView.tsx`: Render progress banner: *"Fix {3 - progress} more mistakes to earn a Streak Freeze ❄️"*.
7. `src/components/common/StreakRescueModal.tsx`: Visual modal displaying freeze activation animation when `streakRescuePending === true`.

#### Test Plan (`scripts/test/test-streak-freeze-mechanics.cjs`)
- **Test 1:** Missing 1 day with `freezeInventory = 1` consumes freeze, preserves streak, logs date in `freezeUsedDates`, and sets `streakRescuePending = true`.
- **Test 2:** Missing 1 day with `freezeInventory = 0` drops streak to 0/1 without crash.
- **Test 3:** Resolving 3 mistakes in Fix-It Lab increments `freezeInventory` by 1 and resets `freezeRepairsProgress` to 0.
- **Test 4:** Freezes cannot exceed max capacity of 2.
- **Test 5:** v3 schema migration smoothly seeds existing active users with 1 freeze if streak $\ge 3$.

#### Acceptance Criteria
- [ ] Streak never drops if a freeze is in inventory.
- [ ] Resolving 3 mistake drills increments freeze inventory and triggers celebration toast.
- [ ] Opening the app after a saved day shows the rescue modal with remaining inventory.
- [ ] Evening hours ($\ge 18:00$) display amber "At Risk" pulse on the streak badge.

---

### Feature 2: Mastery Pip Temporal Decay & "Needs Review" Path State

#### Strategic Value
Grounds Codolingo's progression in Settles & Meeder (2016) Half-Life Regression. Transforms a static completed course into an active retention loop where knowledge decays naturally and can be quickly refreshed.

#### Feature Flag
```typescript
export const FEATURE_MASTERY_DECAY = true;
```

#### Schema v4 Data Model Changes
Extend `UserProgressState` in `src/types/index.ts`:
```typescript
export interface SkillMasteryRecord {
  pips: number;              // Raw earned mastery pips (0 to 5)
  lastPracticedAt: string;   // ISO 8601 timestamp
  halfLifeDays: number;      // 7, 14, or 30 days based on tier
}

export interface UserProgressState {
  // Existing skillMastery: Record<string, number> preserved for backwards-compatibility
  skillMastery: Record<string, number>;
  // New granular temporal records:
  skillMasteryRecords: Record<string, SkillMasteryRecord>;
}
```

#### Decay Formula Implementation in `masteryService.ts`
```typescript
export const masteryService = {
  // ... existing methods ...

  getEffectivePips(record: SkillMasteryRecord, currentDate = new Date()): {
    effectivePips: number;
    decayed: boolean;
    daysSincePractice: number;
  } {
    if (!record || record.pips <= 0) {
      return { effectivePips: 0, decayed: false, daysSincePractice: 0 };
    }

    const lastDate = new Date(record.lastPracticedAt);
    const elapsedDays = Math.max(0, (currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    const halfLife = record.halfLifeDays || 14;

    // Settles & Meeder 2016 Half-Life Decay
    const decayFactor = Math.pow(2, -elapsedDays / halfLife);
    const calculatedPips = Math.round(record.pips * decayFactor);
    const effectivePips = Math.max(1, calculatedPips); // Never drop below 1 pip for completed skills

    return {
      effectivePips,
      decayed: effectivePips < record.pips || decayFactor < 0.70,
      daysSincePractice: Math.floor(elapsedDays)
    };
  }
};
```

#### Files to Modify / Create
1. `src/types/index.ts`: Declare `SkillMasteryRecord` and add `skillMasteryRecords` to `UserProgressState`.
2. `src/constants/mastery.ts`: Define half-life tier constants (`HALF_LIFE_TIERS = { LOW: 7, MID: 14, HIGH: 30 }`).
3. `src/services/masteryService.ts`: Implement `getEffectivePips()`, `refreshSkillMastery()`, and decay explanation generators.
4. `src/services/progressionService.ts`: Update `processLessonCompletion()` to stamp `lastPracticedAt: new Date().toISOString()`.
5. `src/components/path/LearningPath.tsx`:
   - Compute `decayed` state per skill node dynamically at render time.
   - For decayed nodes: apply pulsing amber ring (`var(--state-warning)`), display `Needs Review` chip, and offer 3-question Quick Refresh drill in modal.
6. `src/views/PracticeView.tsx`: Group all currently decayed skills into a prominent "Skills Needing Review" carousel at the top of the hub.

#### Test Plan (`scripts/test/test-mastery-decay-srs.cjs`)
- **Test 1:** Freshly completed skill (0 days elapsed) has `decayed = false` and retains 100% of earned pips.
- **Test 2:** 5-pip skill evaluated after 30 days (1 half-life) drops to 3 or 4 pips and enters `needs_review = true`.
- **Test 3:** Decayed skill never locks downstream skills that were previously unlocked.
- **Test 4:** Quick review completion resets `lastPracticedAt` to current timestamp and restores full 5 pips.
- **Test 5:** Legacy v3 migration correctly populates `skillMasteryRecords` from `skillMastery` with sensible fallback dates.

#### Acceptance Criteria
- [ ] Nodes older than their half-life show the amber "Needs Review" state on the learning path.
- [ ] Tapping a decaying node allows a fast 3-question refresh session.
- [ ] Completing the refresh restores full pips and logs timestamp.
- [ ] Downstream unlocked progression is never blocked by upstream decay.

---

### Feature 3: 30-Second First Win & Misconception-Driven Placement Engine

#### Strategic Value
Fixes the top of the funnel. Replaces generic survey drop-off with an instantaneous code execution victory (`print("Hello, World!")` in < 30s), followed by a diagnostic placement test that tests real code misconceptions (`ASSIGNMENT_VS_COMPARISON`, `STRING_VS_NUMBER`, `OFF_BY_ONE`) rather than multiple-choice trivia.

#### Feature Flag
```typescript
export const FEATURE_DIAGNOSTIC_ONBOARDING = true;
```

#### Schema v4 Data Model Changes
Extend `UserProgressState` in `src/types/index.ts`:
```typescript
export interface UserProgressState {
  // Existing fields...
  hasCompletedOnboarding: boolean;
  onboardingPlacementTier?: number; // 1 to 5
  diagnosedMisconceptions?: string[]; // Misconception tags detected during placement
}
```

#### Files to Modify / Create
1. `src/views/OnboardingView.tsx`:
   - **Screen 0 (Instant Sandbox):** Embedded Monaco/Code editor preloaded with `print("Hello, World!")`, real-time Pyodide runner, output console, and confetti burst. Time to run: ~15 seconds.
   - **Screen 1 (Track Selection):** *"Start from Absolute Scratch"* vs *"Test My Python Knowledge (2 mins)"*.
   - **Screen 2 (5-Tier Misconception Placement):** 5 progressive diagnostic challenges evaluating syntax, data types, equality vs assignment, loop bounds, and return values.
2. `src/services/placementDiagnosticService.ts` (NEW):
   - Maps responses and code submissions to canonical `MisconceptionTag` items.
   - Computes recommended unlock tier:
     - 0–1 correct: Unit 1
     - 2 correct: Unit 2
     - 3 correct: Unit 3
     - 4 correct: Unit 6
     - 5 correct: Unit 7+
3. `src/context/AppContext.tsx`: Expose `applyDiagnosticPlacementResult(tier, diagnosedTags)` which credits completed lessons, awards placement XP, and adds diagnosed tags directly into `mistakes[]`.

#### Test Plan (`scripts/test/test-diagnostic-onboarding.cjs`)
- **Test 1:** Running the 30-second sandbox outputs correctly to terminal and activates progression state.
- **Test 2:** Perfect score (5/5) in diagnostic placement unlocks Units 1 through 6 and credits appropriate base XP.
- **Test 3:** Failing Tier 3 (`ASSIGNMENT_VS_COMPARISON`) places learner in Unit 3 and logs the misconception to Fix-It Lab.
- **Test 4:** Brand-new learner choosing "Start from scratch" bypasses placement and launches Unit 1 Lesson 1.1 directly.

#### Acceptance Criteria
- [ ] New visitor can run real Python code within 30 seconds of opening the site.
- [ ] Placement test runs real execution checks and identifies specific code misconceptions.
- [ ] Completing placement unlocks the correct unit without manual page reload.
- [ ] Diagnosed misconceptions immediately appear in Fix-It Lab for subsequent practice.

---

## 3. Phased Implementation Roadmap

```mermaid
graph TD
  Phase1[Phase 1: Feature 1 - Earned Streak Freezes & At-Risk Protection] --> Gate1{Validate & Test Gate}
  Gate1 --> Phase2[Phase 2: Feature 2 - Mastery Pip Temporal Decay & Needs Review]
  Gate2{Validate & Test Gate} --> Phase3[Phase 3: Feature 3 - 30s First Win & Misconception Placement]
  Phase2 --> Gate2
  Gate3{Validate & Test Gate} --> Complete[Release Readiness Verification]
  Phase3 --> Gate3
```

1. **Phase 1: Earned Streak Freezes & At-Risk Protection**
   - Branch: `feat/streak-freeze-protection`
   - Gate: `npm run build && npm run validate && npm test`
2. **Phase 2: Mastery Pip Temporal Decay & "Needs Review" State**
   - Branch: `feat/mastery-temporal-decay`
   - Gate: `npm run build && npm run validate && npm test`
3. **Phase 3: 30-Second First Win & Misconception Placement Engine**
   - Branch: `feat/diagnostic-onboarding-first-win`
   - Gate: `npm run build && npm run validate && npm test`

---

## 4. Next Step: Awaiting User Approval

Per instruction, **all code modifications and branch implementations are paused**. Execution will proceed with Phase 1 only upon explicit user review and approval of this plan.
