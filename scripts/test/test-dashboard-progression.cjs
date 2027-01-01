/**
 * Unit Test Suite for Dashboard Progression, Continue Learning, Streaks, XP,
 * Daily Goals, Local Calendar Dates, and Missing/Corrupted Data Handling.
 *
 * Imports and executes the real TypeScript modules (`src/utils/date.ts` and
 * `src/services/progressionService.ts`) via TypeScript compilation.
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const moduleCache = new Map();

function loadTsModule(relPath) {
  const fullPath = path.resolve(ROOT, relPath);
  if (moduleCache.has(fullPath)) {
    return moduleCache.get(fullPath).exports;
  }

  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true
    }
  }).outputText;

  const mod = { exports: {} };
  moduleCache.set(fullPath, mod);

  const customRequire = (specifier) => {
    if (specifier.startsWith('.')) {
      const targetBase = path.resolve(path.dirname(fullPath), specifier);
      const candidates = [
        targetBase + '.ts',
        targetBase + '.tsx',
        path.join(targetBase, 'index.ts')
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
          return loadTsModule(path.relative(ROOT, candidate));
        }
      }
    }
    return require(specifier);
  };

  const fn = new Function('module', 'exports', 'require', '__filename', '__dirname', transpiled);
  fn(mod, mod.exports, customRequire, fullPath, path.dirname(fullPath));
  return mod.exports;
}

const { getLocalDateString, addLocalDays, formatActivityDateLabel, parseLocalDateString } = loadTsModule('src/utils/date.ts');
const { progressionService } = loadTsModule('src/services/progressionService.ts');

let passedCount = 0;
function pass(desc) {
  passedCount++;
  console.log(`  ✅ PASS: ${desc}`);
}

const BASE_INITIAL = {
  userId: 'usr_learner',
  name: 'Learner',
  username: 'learner',
  avatarUrl: '',
  activeCourseId: 'python',
  streak: 0,
  bestStreak: 0,
  level: 1,
  totalXp: 0,
  energy: 5,
  maxEnergy: 5,
  dailyGoalXp: 50,
  dailyGoalEarnedXp: 0,
  completedSkillIds: [],
  currentSkillId: 'py_skill_1_1',
  completedLessonIds: [],
  completedChallengeIds: [],
  lessonProgress: {},
  skillMastery: { py_skill_1_1: 0 },
  skillMasteryRecords: {},
  mistakes: [],
  dailyGoal: { lessonsTarget: 2, lessonsCompleted: 0, xpTarget: 50, xpEarned: 0 },
  activityHistory: [],
  freezeInventory: 1,
  freezeRepairsProgress: 0,
  freezeUsedDates: [],
  streakRescuePending: false,
  achievements: [
    { id: 'first_code', title: 'First Output', description: '', icon: 'Terminal', unlocked: false, progress: 0, maxProgress: 1 },
    { id: 'streak_7', title: 'Consistency King', description: '', icon: 'Flame', unlocked: false, progress: 0, maxProgress: 7 },
    { id: 'repair_prodigy', title: 'Bug Surgeon', description: '', icon: 'Wrench', unlocked: false, progress: 0, maxProgress: 3 }
  ]
};

const MOCK_COURSE = {
  id: 'python',
  title: 'Python Career Track',
  slug: 'python',
  icon: 'terminal',
  description: 'Mock course',
  units: [
    {
      id: 'unit_1',
      courseId: 'python',
      unitNumber: 1,
      title: 'Foundations',
      subtitle: 'Basics',
      description: '',
      themeColor: '#8EA8FF',
      accentBg: '',
      skills: [
        {
          id: 'py_skill_1_1',
          unitId: 'unit_1',
          title: 'Intro',
          slug: 'intro',
          description: '',
          order: 1,
          status: 'current',
          mastery: 0,
          maxMastery: 5,
          iconName: 'terminal',
          lessons: [{ id: '1.1', title: 'What Is Programming?', order: 1, estimatedMinutes: 5, xpReward: 25 }]
        },
        {
          id: 'py_skill_1_2',
          unitId: 'unit_1',
          title: 'Variables',
          slug: 'variables',
          description: '',
          order: 2,
          status: 'locked',
          mastery: 0,
          maxMastery: 5,
          iconName: 'code',
          lessons: [{ id: '1.2', title: 'Storing Values', order: 2, estimatedMinutes: 6, xpReward: 30 }]
        }
      ],
      checkpoint: { id: 'cp_1', unitId: 'unit_1', title: 'Checkpoint', description: '', status: 'locked', xpReward: 50 }
    },
    {
      id: 'unit_2',
      courseId: 'python',
      unitNumber: 2,
      title: 'Control Flow',
      subtitle: 'Branching',
      description: '',
      themeColor: '#8EA8FF',
      accentBg: '',
      skills: [
        {
          id: 'py_skill_2_1',
          unitId: 'unit_2',
          title: 'Conditionals',
          slug: 'conditionals',
          description: '',
          order: 1,
          status: 'locked',
          mastery: 0,
          maxMastery: 5,
          iconName: 'code',
          lessons: [{ id: '2.1', title: 'If Statements', order: 1, estimatedMinutes: 8, xpReward: 35 }]
        }
      ],
      checkpoint: { id: 'cp_2', unitId: 'unit_2', title: 'Checkpoint', description: '', status: 'locked', xpReward: 50 }
    }
  ]
};

console.log('===================================================================');
console.log('  VYNTAX DASHBOARD PROGRESSION, STREAK, XP & EDGE-CASE TEST SUITE  ');
console.log('===================================================================');

// 1. Local Date Utilities
console.log('\n--- 1. LOCAL CALENDAR DATE HELPERS ---');
{
  const localLateNight = new Date(2026, 11, 31, 23, 55, 0); // Dec 31, 2026 23:55 local time
  assert.strictEqual(getLocalDateString(localLateNight), '2026-12-31', 'Local late night stays on Dec 31');
  const nextDay = addLocalDays(localLateNight, 1);
  assert.strictEqual(getLocalDateString(nextDay), '2027-01-01', 'addLocalDays crosses year boundary cleanly');
  assert.strictEqual(parseLocalDateString('not-a-date'), null, 'Invalid date string returns null');
  assert.strictEqual(parseLocalDateString('2026-02-30'), null, 'Non-existent calendar date rejected');
  assert.strictEqual(formatActivityDateLabel('2026-12-31', localLateNight), 'Today');
  assert.strictEqual(formatActivityDateLabel('2026-12-30', localLateNight), 'Yesterday');
  assert.strictEqual(formatActivityDateLabel('bad', localLateNight), 'Unavailable');
  pass('Local calendar date formatting, arithmetic, and invalid-date guards work');
}

// 2. New Student & Continue Learning Resolution
console.log('\n--- 2. CONTINUE LEARNING & COURSE COMPLETION ---');
{
  const targetNew = progressionService.getContinueLearningTarget(BASE_INITIAL, MOCK_COURSE);
  assert.strictEqual(targetNew.lessonId, '1.1', 'Brand-new student starts at 1.1');
  assert.strictEqual(targetNew.isCourseCompleted, false);
  assert.strictEqual(targetNew.isResumed, false);
  assert.strictEqual(targetNew.lessonProgressPct, 0);
  pass('New student Continue Learning points to Lesson 1.1 with 0% progress');

  // Resumed incomplete lesson 1.2 after completing 1.1
  const resumedUser = {
    ...BASE_INITIAL,
    completedLessonIds: ['1.1'],
    lastVisitedLessonId: '1.2',
    lessonProgress: {
      '1.2': { currentBlockIndex: 6, totalBlocks: 15, updatedAt: '2026-12-31T10:00:00Z' }
    }
  };
  const targetResumed = progressionService.getContinueLearningTarget(resumedUser, MOCK_COURSE);
  assert.strictEqual(targetResumed.lessonId, '1.2');
  assert.strictEqual(targetResumed.isResumed, true);
  assert.strictEqual(targetResumed.currentStepIndex, 6);
  assert.strictEqual(targetResumed.lessonProgressPct, 40);
  pass('Resumed incomplete lesson resolves with accurate step percentage (6/15 = 40%)');

  // Never sends student to a completed or locked lesson
  const completedLastVisited = {
    ...BASE_INITIAL,
    completedLessonIds: ['1.1'],
    lastVisitedLessonId: '1.1' // already completed!
  };
  const targetSafe1 = progressionService.getContinueLearningTarget(completedLastVisited, MOCK_COURSE);
  assert.strictEqual(targetSafe1.lessonId, '1.2', 'Already completed lastVisitedLessonId advances to 1.2');

  const lockedLastVisited = {
    ...BASE_INITIAL,
    completedLessonIds: [],
    lastVisitedLessonId: '2.1' // locked!
  };
  const targetSafe2 = progressionService.getContinueLearningTarget(lockedLastVisited, MOCK_COURSE);
  assert.strictEqual(targetSafe2.lessonId, '1.1', 'Locked lastVisitedLessonId falls back to available lesson 1.1');
  pass('Continue Learning never returns a completed or locked lesson');

  // Course fully completed
  const allDoneUser = {
    ...BASE_INITIAL,
    completedLessonIds: ['1.1', '1.2', '2.1']
  };
  const targetDone = progressionService.getContinueLearningTarget(allDoneUser, MOCK_COURSE);
  assert.strictEqual(targetDone.isCourseCompleted, true);
  assert.strictEqual(targetDone.lessonId, null);
  assert.strictEqual(targetDone.completedLessonsInCourse, 3);
  pass('Course completion state returns isCourseCompleted=true and lessonId=null');

  // Course summary & prerequisite helpers (single source of truth for Learning Path)
  const summaryPartial = progressionService.getCourseProgressSummary(resumedUser, MOCK_COURSE);
  assert.strictEqual(summaryPartial.completedLessons, 1);
  assert.strictEqual(summaryPartial.totalLessons, 3);
  assert.strictEqual(summaryPartial.completedSkills, 1);
  assert.strictEqual(summaryPartial.totalSkills, 3);
  const prereq21 = progressionService.getLessonPrerequisite('2.1', MOCK_COURSE);
  assert.strictEqual(prereq21.lessonId, '1.2');
  assert.strictEqual(prereq21.unitNumber, 1);
  assert.strictEqual(progressionService.getLessonPrerequisite('1.1', MOCK_COURSE), null);
  pass('Course summary and prerequisite metadata resolve cleanly from single source of truth');
}

// 3. Daily Goal Calculation & Stale Day Reset
console.log('\n--- 3. DAILY GOAL ACCURACY & NEW-DAY RESET ---');
{
  const today = new Date(2026, 11, 31, 14, 0, 0);
  const yesterdayStr = getLocalDateString(addLocalDays(today, -1));
  const todayStr = getLocalDateString(today);

  // User had 50 XP yesterday, opens app today -> daily goal MUST be 0 today
  const staleUser = {
    ...BASE_INITIAL,
    streak: 1,
    bestStreak: 1,
    totalXp: 50,
    dailyGoalXp: 50,
    dailyGoalEarnedXp: 50,
    dailyGoal: { lessonsTarget: 2, lessonsCompleted: 1, xpTarget: 50, xpEarned: 50 },
    activityHistory: [{ date: yesterdayStr, lessonsCount: 1, xp: 50 }]
  };
  const synced = progressionService.checkAndApplyStreakFreeze(staleUser, today);
  const dailyToday = progressionService.getDailyGoalState(synced, today);
  assert.strictEqual(dailyToday.xpEarned, 0, 'Stale yesterday XP resets to 0 on new day');
  assert.strictEqual(dailyToday.lessonsCompleted, 0, 'Stale yesterday lessons reset to 0 on new day');
  assert.strictEqual(dailyToday.percentage, 0, 'New day daily goal percentage starts at 0%');
  assert.strictEqual(synced.dailyGoalEarnedXp, 0);
  pass('Stale yesterday daily goal resets cleanly to 0 on a new day');

  // Exceeding target visually caps at 100%
  const overAchiever = {
    ...BASE_INITIAL,
    dailyGoalXp: 30,
    activityHistory: [{ date: todayStr, lessonsCount: 2, xp: 120 }]
  };
  const dailyOver = progressionService.getDailyGoalState(overAchiever, today);
  assert.strictEqual(dailyOver.xpEarned, 120);
  assert.strictEqual(dailyOver.percentage, 100, 'Visual percentage capped at 100%');
  assert.strictEqual(dailyOver.isCompleted, true);
  pass('Daily goal caps visual percentage at 100% while preserving real XP earned');
}

// 4. XP Consistency & Duplicate Prevention (Lessons, Challenges, Mistake Repairs)
console.log('\n--- 4. XP AWARDS, DUPLICATE PREVENTION & CONSISTENCY ---');
{
  const today = new Date(2026, 11, 31, 14, 0, 0);
  let state = { ...BASE_INITIAL };

  // Complete Lesson 1.1 (+25 XP)
  state = progressionService.processLessonCompletion(state, '1.1', 25, MOCK_COURSE, undefined, today);
  assert.strictEqual(state.totalXp, 25);
  assert.strictEqual(state.streak, 1);
  assert.strictEqual(state.dailyGoalEarnedXp, 25);

  // Replay Lesson 1.1 -> 0 duplicate XP
  state = progressionService.processLessonCompletion(state, '1.1', 25, MOCK_COURSE, undefined, today);
  assert.strictEqual(state.totalXp, 25, 'Lesson replay awards 0 duplicate XP');

  // Complete Challenge (+30 XP)
  state = progressionService.processChallengeCompletion(state, 'ch_1', 30, today);
  assert.strictEqual(state.totalXp, 55);
  assert.strictEqual(state.dailyGoalEarnedXp, 55);
  assert.strictEqual(state.streak, 1, 'Same-day challenge does not double-increment streak');

  // Re-submit Challenge -> 0 duplicate XP
  state = progressionService.processChallengeCompletion(state, 'ch_1', 30, today);
  assert.strictEqual(state.totalXp, 55, 'Re-submitting solved challenge awards 0 duplicate XP');

  // Repair Mistake (+50 XP) -> pushes totalXp to 105 (crosses Level 2 threshold at 100 XP!)
  state = progressionService.processMistakeResolutionXp(state, 50, today);
  assert.strictEqual(state.totalXp, 105);
  assert.strictEqual(state.level, 2, 'Level updates to 2 when mistake repair pushes XP >= 100');
  assert.strictEqual(state.dailyGoalEarnedXp, 105);
  pass('Lesson, Challenge, and Mistake Repair XP award accurately with duplicate prevention & level sync');
}

// 5. Streak System Edge Cases
console.log('\n--- 5. STREAK SYSTEM EDGE CASES ---');
{
  const day1 = new Date(2026, 11, 29, 10, 0, 0);
  const day2 = new Date(2026, 11, 30, 10, 0, 0);
  const day3 = new Date(2026, 11, 31, 10, 0, 0);
  const day5 = new Date(2027, 0, 2, 10, 0, 0);

  let s = { ...BASE_INITIAL, freezeInventory: 0 };
  // Opening dashboard does not increment streak
  s = progressionService.checkAndApplyStreakFreeze(s, day1);
  assert.strictEqual(s.streak, 0, 'Opening dashboard on day 1 does not start streak');

  // Qualifying activity on day 1 -> streak 1
  s = progressionService.processLessonCompletion(s, '1.1', 25, MOCK_COURSE, undefined, day1);
  assert.strictEqual(s.streak, 1);

  // Consecutive activity on day 2 -> streak 2
  s = progressionService.processLessonCompletion(s, '1.2', 30, MOCK_COURSE, undefined, day2);
  assert.strictEqual(s.streak, 2);
  assert.strictEqual(s.bestStreak, 2);

  // Missed day 3 without freeze -> checked on day 4 (Jan 1, 2027) -> streak resets to 0, bestStreak=2 preserved!
  const day4 = new Date(2027, 0, 1, 10, 0, 0);
  const lostState = progressionService.checkAndApplyStreakFreeze(s, day4);
  assert.strictEqual(lostState.streak, 0, 'Missed day without freeze resets streak to 0');
  assert.strictEqual(lostState.bestStreak, 2, 'Longest streak (2) preserved after streak loss');
  assert.strictEqual(progressionService.getStreakState(lostState, day4).status, 'lost');

  // Missed 2+ consecutive days WITH 1 freeze -> cannot rescue 2-day gap, streak resets, freeze NOT consumed
  const multiMissUser = {
    ...s,
    freezeInventory: 1
  };
  const multiMissResult = progressionService.checkAndApplyStreakFreeze(multiMissUser, day5);
  assert.strictEqual(multiMissResult.streak, 0, 'Multi-day gap resets streak even with 1 freeze');
  assert.strictEqual(multiMissResult.freezeInventory, 1, 'Freeze is not wasted on an unrescuable multi-day gap');
  pass('Streak handles first activity, consecutive days, missed days, lost streak, and multi-day gaps');
}

// 6. Missing / Corrupted Data Sanitization
console.log('\n--- 6. MISSING & CORRUPTED PROFILE DATA HANDLING ---');
{
  const corrupted = {
    userId: '',
    name: null,
    username: undefined,
    totalXp: Number.NaN,
    streak: -4,
    bestStreak: 'invalid',
    completedLessonIds: null,
    mistakes: 'corrupt',
    activityHistory: [
      { date: 'not-a-date', xp: 50, lessonsCount: 1 },
      { date: '2026-12-31', xp: -20, lessonsCount: 1 }
    ],
    dailyGoal: null
  };
  const sanitized = progressionService.sanitizeUserProgress(corrupted, BASE_INITIAL, new Date(2026, 11, 31, 12, 0, 0));
  assert.strictEqual(sanitized.name, 'Learner');
  assert.strictEqual(sanitized.username, 'learner');
  assert.strictEqual(sanitized.totalXp, 0);
  assert.strictEqual(sanitized.level, 1);
  assert.strictEqual(sanitized.streak, 0);
  assert.ok(Array.isArray(sanitized.completedLessonIds));
  assert.ok(Array.isArray(sanitized.mistakes));
  assert.strictEqual(sanitized.activityHistory.length, 1);
  assert.strictEqual(sanitized.activityHistory[0].xp, 0);
  pass('Corrupted/missing profile data sanitizes cleanly without NaN, null, or crashes');
}

console.log('\n===================================================================');
console.log(`ALL ${passedCount}/${passedCount} DASHBOARD PROGRESSION UNIT TESTS PASSED!`);
console.log('===================================================================');
