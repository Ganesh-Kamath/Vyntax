/**
 * VYNTAX Phase 7: Projects Schema Integrity, Progression & Persistence Tests
 *
 * Verifies:
 * 1. All 152 project definitions have valid IDs, titles, difficulties, languages, requirements, and descriptions
 * 2. progressionService.processProjectCompletion awards XP once (idempotent against duplicate completion)
 * 3. Daily goal & streak update cleanly when a project is completed
 * 4. sanitizeUserProgress preserves/deduplicates completedProjectIds safely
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
  console.log('   VYNTAX PHASE 7: PROJECTS SCHEMA & PROGRESSION INTEGRITY TESTS   ');
  console.log('===================================================================');

  const { PROJECTS_DATA } = require(path.join(ROOT, 'src/data/projectsData.ts'));
  const { progressionService } = require(path.join(ROOT, 'src/services/progressionService.ts'));
  const { codeExecutionService } = require(path.join(ROOT, 'src/services/codeExecutionService.ts'));

  // 1. Audit all project schemas
  assert.ok(Array.isArray(PROJECTS_DATA) && PROJECTS_DATA.length >= 40, 'PROJECTS_DATA must be populated');
  const seenIds = new Set();
  const validDifficulties = new Set(['beginner', 'intermediate', 'advanced']);
  const validLangs = new Set(['python', 'javascript', 'typescript', 'java', 'cpp', 'web']);

  for (const p of PROJECTS_DATA) {
    assert.ok(p.id && typeof p.id === 'string', 'Project missing id');
    assert.ok(!seenIds.has(p.id), `Duplicate project id: ${p.id}`);
    seenIds.add(p.id);

    assert.ok(p.title && p.title.trim().length > 2, `Project ${p.id} missing title`);
    assert.ok(!/^[a-z]+_proj_\d+$/i.test(p.title), `Raw slug exposed in project title: ${p.title}`);
    assert.ok(validDifficulties.has(p.difficulty), `Invalid difficulty on ${p.id}: ${p.difficulty}`);
    assert.ok(validLangs.has(p.language), `Invalid language on ${p.id}: ${p.language}`);

    for (const field of ['shortDescription', 'whatYouAreBuilding', 'goal', 'estimatedTime']) {
      assert.ok(typeof p[field] === 'string' && p[field].trim().length > 0, `Project ${p.id} missing ${field}`);
    }
    for (const arrField of ['requirements', 'skills', 'topics', 'thinkingPoints', 'extensions']) {
      assert.ok(Array.isArray(p[arrField]) && p[arrField].length > 0, `Project ${p.id} missing array ${arrField}`);
    }
  }
  console.log(`  ✅ PASS: All ${PROJECTS_DATA.length} projects passed schema & wording integrity checks`);

  // 2. Python project code execution with scripted input()
  const inputExec = await codeExecutionService.executeRaw(
    'name = input("Your name: ")\nprint(f"Hello {name}")',
    { stdinInputs: ['Ada'] }
  );
  assert.strictEqual(inputExec.error, undefined);
  assert.ok(inputExec.stdout.includes('Hello Ada'), 'Scripted input() execution succeeds for Python project code');

  const awaitingInputExec = await codeExecutionService.executeRaw('guess = input("Guess: ")');
  assert.strictEqual(awaitingInputExec.awaitingInput, true, 'Interactive input() without queued values pauses with awaitingInput');
  console.log('  ✅ PASS: Project Python runtime handles scripted & interactive input() truthfully');

  // 3. Project completion XP, idempotency, and sanitization
  const baseProgress = {
    userId: 'usr_proj_test',
    name: 'Project Learner',
    username: 'proj',
    avatarUrl: '',
    activeCourseId: 'python',
    streak: 0,
    bestStreak: 0,
    level: 1,
    totalXp: 0,
    energy: 5,
    maxEnergy: 5,
    dailyGoalXp: 150,
    dailyGoalEarnedXp: 0,
    completedSkillIds: [],
    currentSkillId: 'py_skill_1_1',
    completedLessonIds: [],
    completedChallengeIds: [],
    completedProjectIds: [],
    skillMastery: {},
    mistakes: [],
    dailyGoal: { lessonsTarget: 2, lessonsCompleted: 0, xpTarget: 150, xpEarned: 0 },
    activityHistory: [],
    achievements: []
  };

  const today = new Date(2026, 4, 10, 12, 0, 0);
  const once = progressionService.processProjectCompletion(baseProgress, 'number_guessing_game', 100, today);
  assert.strictEqual(once.totalXp, 100, 'Project completion awards exact 100 XP');
  assert.deepStrictEqual(once.completedProjectIds, ['number_guessing_game']);
  assert.strictEqual(once.streak, 1, 'Project completion counts as qualifying activity for streak');
  assert.strictEqual(progressionService.getDailyGoalState(once, today).xpEarned, 100);

  const twice = progressionService.processProjectCompletion(once, 'number_guessing_game', 100, today);
  assert.strictEqual(twice.totalXp, 100, 'Duplicate project completion must not award XP again');
  assert.strictEqual(twice.completedProjectIds.length, 1);

  const sanitized = progressionService.sanitizeUserProgress(
    { completedProjectIds: ['number_guessing_game', 'number_guessing_game', '', null] },
    baseProgress
  );
  assert.deepStrictEqual(sanitized.completedProjectIds, ['number_guessing_game']);
  console.log('  ✅ PASS: Project completion progression, XP idempotency, and sanitization verified');

  console.log('\nALL PROJECT INTEGRITY CHECKS PASSED.');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
