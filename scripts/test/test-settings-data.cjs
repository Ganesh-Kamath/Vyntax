/**
 * VYNTAX Phase 9: Settings, Data Export/Import, Legacy Migration & Scoped Reset Tests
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

class MemoryStorage {
  constructor(initial = {}) {
    this.map = new Map(Object.entries(initial));
  }
  get length() { return this.map.size; }
  key(i) { return Array.from(this.map.keys())[i] ?? null; }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { this.map.set(k, String(v)); }
  removeItem(k) { this.map.delete(k); }
}

async function runTests() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 9: SETTINGS, EXPORT/IMPORT & MIGRATION TESTS       ');
  console.log('===================================================================');

  const {
    loadMigratedProgress,
    buildExportBackup,
    validateAndParseBackup,
    clearScopedVyntaxProgress,
    resolveThemeFromPreference
  } = require(path.join(ROOT, 'src/services/dataManagementService.ts'));

  const fallback = {
    userId: 'usr_default',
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
    achievements: []
  };

  // 1. Theme resolution
  assert.strictEqual(resolveThemeFromPreference('light', true), 'light');
  assert.strictEqual(resolveThemeFromPreference('dark', false), 'dark');
  assert.strictEqual(resolveThemeFromPreference('system', true), 'dark');
  assert.strictEqual(resolveThemeFromPreference('system', false), 'light');
  console.log('  ✅ PASS: Theme preference resolution (light/dark/system) verified');

  // 2. Legacy Codolingo/v3 migration + idempotency + v4 precedence
  const legacyStorage = new MemoryStorage({
    codolingo_progress: JSON.stringify({
      userId: 'legacy_1',
      name: 'Legacy User',
      completedLessonIds: ['1.1', '1.2'],
      completedSkillIds: ['py_skill_1_1'],
      totalXp: 120,
      streak: 3
    }),
    'vyntax_practice_challenge_completed_c_test': 'true',
    'vyntax_project_completed_number_guessing_game': 'true'
  });

  const migratedOnce = loadMigratedProgress(legacyStorage, fallback);
  const migratedTwice = loadMigratedProgress(legacyStorage, fallback);
  assert.strictEqual(migratedOnce.totalXp, 120);
  assert.deepStrictEqual(migratedOnce.completedLessonIds, ['1.1', '1.2']);
  assert.deepStrictEqual(migratedOnce.completedChallengeIds, ['c_test']);
  assert.deepStrictEqual(migratedOnce.completedProjectIds, ['number_guessing_game']);
  assert.strictEqual(migratedTwice.totalXp, migratedOnce.totalXp, 'Migration is idempotent');
  assert.ok(legacyStorage.getItem('codolingo_progress'), 'Legacy key is preserved safely');

  // Newer v4 must never be overwritten by stale legacy key
  const v4Storage = new MemoryStorage({
    vyntax_progress_v4: JSON.stringify({ ...fallback, totalXp: 500, completedLessonIds: ['1.1', '1.2', '1.3'] }),
    codolingo_progress: JSON.stringify({ ...fallback, totalXp: 40, completedLessonIds: ['1.1'] })
  });
  assert.strictEqual(loadMigratedProgress(v4Storage, fallback).totalXp, 500);
  console.log('  ✅ PASS: Legacy key migration, preservation, idempotency, and v4 precedence verified');

  // 3. Export scrubs secrets & includes versioned schema
  const dirtyProgress = { ...migratedOnce, apiKey: 'secret-value-123', authToken: 'tok_xyz' };
  const backup = buildExportBackup(
    dirtyProgress,
    { themePreference: 'dark', soundEnabled: false, reducedMotion: true, dailyGoalXp: 30 },
    ['c_extra'],
    []
  );
  const serialized = JSON.stringify(backup);
  assert.strictEqual(backup.format, 'vyntax-student-backup');
  assert.strictEqual(backup.version, 2);
  assert.ok(!serialized.includes('secret-value-123') && !serialized.includes('tok_xyz'), 'Export scrubs sensitive fields');
  assert.ok(backup.completedChallenges.includes('c_extra'));

  // 4. Import validation & rollback safety
  assert.strictEqual(validateAndParseBackup('{not json', fallback).valid, false);
  assert.strictEqual(validateAndParseBackup('[]', fallback).valid, false);
  assert.strictEqual(validateAndParseBackup(JSON.stringify({ format: 'wrong' }), fallback).valid, false);
  assert.strictEqual(validateAndParseBackup(JSON.stringify({ totalXp: -50, completedLessonIds: 'bad' }), fallback).valid, false);
  assert.strictEqual(validateAndParseBackup('a'.repeat(2_100_000), fallback).valid, false);

  const validReplace = validateAndParseBackup(serialized, fallback, { mode: 'replace' });
  assert.strictEqual(validReplace.valid, true);
  assert.strictEqual(validReplace.progress.totalXp, 120);
  assert.strictEqual(validReplace.settings.soundEnabled, false);

  const mergeBase = { ...fallback, totalXp: 200, completedLessonIds: ['2.1'], completedChallengeIds: ['c_other'] };
  const validMerge = validateAndParseBackup(serialized, fallback, { mode: 'merge', currentProgress: mergeBase });
  assert.strictEqual(validMerge.valid, true);
  assert.strictEqual(validMerge.progress.totalXp, 200);
  assert.ok(validMerge.progress.completedLessonIds.includes('1.1') && validMerge.progress.completedLessonIds.includes('2.1'));
  console.log('  ✅ PASS: Versioned Export, secret scrubbing, and atomic Replace/Merge Import verified');

  // 5. Scoped Reset preserves UI prefs & unrelated third-party keys
  const resetStorage = new MemoryStorage({
    vyntax_progress_v4: '{}',
    'vyntax_practice_playground_python': 'print(1)',
    'vyntax_project_code_number_guessing_game': 'print(2)',
    vyntax_theme: 'dark',
    vyntax_sound_enabled: 'false',
    vyntax_reduced_motion: 'true',
    'unrelated_app_key': 'keep-me'
  });
  clearScopedVyntaxProgress(resetStorage);
  assert.strictEqual(resetStorage.getItem('vyntax_progress_v4'), null);
  assert.strictEqual(resetStorage.getItem('vyntax_practice_playground_python'), null);
  assert.strictEqual(resetStorage.getItem('vyntax_project_code_number_guessing_game'), null);
  assert.strictEqual(resetStorage.getItem('vyntax_theme'), 'dark', 'Theme preference kept on reset');
  assert.strictEqual(resetStorage.getItem('vyntax_sound_enabled'), 'false', 'Sound preference kept on reset');
  assert.strictEqual(resetStorage.getItem('vyntax_reduced_motion'), 'true', 'Reduced motion preference kept on reset');
  assert.strictEqual(resetStorage.getItem('unrelated_app_key'), 'keep-me', 'Unrelated storage preserved on reset');
  console.log('  ✅ PASS: Scoped reset leaves preferences & unrelated storage untouched');

  console.log('\nALL SETTINGS & DATA MANAGEMENT TESTS PASSED.');
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
