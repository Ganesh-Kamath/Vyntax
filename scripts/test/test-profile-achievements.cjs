/**
 * VYNTAX Phase 8: Profile Statistics, Achievement Evaluation & Avatar Safety Tests
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const cache = new Map();
require.extensions['.ts'] = function (mod, filename) {
  let out = cache.get(filename);
  if (!out) {
    const src = fs.readFileSync(filename, 'utf8').replace(/import\.meta\.url/g, "'file:///worker'");
    out = ts.transpileModule(src, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true,
        resolveJsonModule: true
      }
    }).outputText;
    cache.set(filename, out);
  }
  mod._compile(out, filename);
};

async function runTests() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 8: PROFILE, STATS & ACHIEVEMENTS INTEGRITY TESTS   ');
  console.log('===================================================================');

  const { progressionService, DEFAULT_ACHIEVEMENTS } = require(path.join(ROOT, 'src/services/progressionService.ts'));
  const { resolveSafeAvatarUrl, DEFAULT_AVATAR_URL, AVATAR_PRESETS } = require(path.join(ROOT, 'src/utils/avatar.ts'));
  const { PYTHON_COURSE } = require(path.join(ROOT, 'src/data/pathCurriculum.ts'));

  // 1. Avatar URL validation & fallback
  assert.strictEqual(resolveSafeAvatarUrl(''), DEFAULT_AVATAR_URL);
  assert.strictEqual(resolveSafeAvatarUrl('https://api.dicebear.com/7.x/bottts/svg?seed=learner'), DEFAULT_AVATAR_URL);
  assert.strictEqual(resolveSafeAvatarUrl('javascript:alert(1)'), DEFAULT_AVATAR_URL);
  assert.strictEqual(resolveSafeAvatarUrl('data:image/svg+xml;utf8,<svg><script>alert(1)</script></svg>'), DEFAULT_AVATAR_URL);
  assert.strictEqual(resolveSafeAvatarUrl(AVATAR_PRESETS[2].url), AVATAR_PRESETS[2].url);
  assert.strictEqual(resolveSafeAvatarUrl('https://example.com/avatar.png'), 'https://example.com/avatar.png');
  console.log('  ✅ PASS: Safe local avatar fallback and URI validation verified');

  // 2. Empty student stats & achievements
  const emptyProgress = {
    userId: 'usr_empty',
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
    completedProjectIds: [],
    skillMastery: {},
    mistakes: [],
    repairedConceptCounts: {},
    dailyGoal: { lessonsTarget: 2, lessonsCompleted: 0, xpTarget: 50, xpEarned: 0 },
    activityHistory: [],
    achievements: DEFAULT_ACHIEVEMENTS.map(a => ({ ...a }))
  };

  const emptyStats = progressionService.getStudentStats(emptyProgress, PYTHON_COURSE);
  assert.strictEqual(emptyStats.totalXp, 0);
  assert.strictEqual(emptyStats.lessonsCompleted, 0);
  assert.strictEqual(emptyStats.challengesCompleted, 0);
  assert.strictEqual(emptyStats.projectsCompleted, 0);
  assert.strictEqual(emptyStats.achievementsUnlocked, 0);
  assert.strictEqual(emptyStats.totalAchievements, DEFAULT_ACHIEVEMENTS.length);
  console.log('  ✅ PASS: Empty student stats and 0/6 badges verified');

  // 3. Achievement qualification, preservation & duplicate safety
  const today = new Date(2026, 4, 15, 12, 0, 0);
  const populated = progressionService.sanitizeUserProgress(
    {
      completedLessonIds: ['1.1'],
      completedSkillIds: ['py_skill_1_1'],
      completedChallengeIds: ['c1', 'c2', 'c3', 'c4', 'c5'],
      completedProjectIds: ['number_guessing_game'],
      totalXp: 250,
      streak: 7,
      bestStreak: 7,
      mistakes: [
        { id: 'm1', lessonId: '1.1', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true },
        { id: 'm2', lessonId: '1.2', mistakeType: 'INDENTATION_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true }
      ],
      repairedConceptCounts: { STRING_VS_NUMBER: 1 },
      achievements: [
        { id: 'first_code', title: 'First Output', description: '', icon: 'Terminal', unlocked: true, unlockedAt: '2026-01-01T00:00:00.000Z', progress: 1, maxProgress: 1 }
      ]
    },
    emptyProgress,
    today
  );

  const popStats = progressionService.getStudentStats(populated, PYTHON_COURSE);
  assert.strictEqual(popStats.lessonsCompleted, 1);
  assert.strictEqual(popStats.challengesCompleted, 5);
  assert.strictEqual(popStats.projectsCompleted, 1);
  assert.strictEqual(popStats.mistakesRepaired, 3);
  assert.strictEqual(popStats.achievementsUnlocked, 6, 'All 6 badges should unlock from real evidence');
  assert.strictEqual(popStats.totalAchievements, 6, 'Legacy + new achievements merged without duplicates');

  const firstCodeBadge = populated.achievements.find(a => a.id === 'first_code');
  assert.strictEqual(firstCodeBadge.unlockedAt, '2026-01-01T00:00:00.000Z', 'Preserves existing unlockedAt timestamp');

  // Calling evaluateAchievements twice never duplicates entries
  const reEvaluated = progressionService.evaluateAchievements(populated, today);
  assert.strictEqual(reEvaluated.length, 6);
  console.log('  ✅ PASS: Deterministic badge evaluation, timestamp preservation, and deduplication verified');

  console.log('\nALL PROFILE & ACHIEVEMENTS INTEGRITY CHECKS PASSED.');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
