/**
 * VYNTAX Phase 6: Fix-It Lab Mastery Semantics, Legacy Migration & 13-Drill Execution Tests
 *
 * Verifies:
 * 1. Absent evidence evaluates to "unassessed" (never "solid")
 * 2. Unresolved mistakes evaluate to "needs_repair" ("Needs practice")
 * 3. Single resolution or single proactive repair -> "improving" ("Improving")
 * 4. Two or more verified repairs with 0 unresolved mistakes -> "solid" ("Solid")
 * 5. Legacy mistake records missing timestamp/skillId/casing sanitize cleanly without crashing
 * 6. All 13 repair drills: Step 3 starter code fails checks, Step 3 & Step 4 reference solutions pass in Python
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
  console.log('  VYNTAX PHASE 6: FIX-IT LAB MASTERY & DRILL EXECUTION TESTS       ');
  console.log('===================================================================');

  const { progressionService } = require(path.join(ROOT, 'src/services/progressionService.ts'));
  const { codeExecutionService } = require(path.join(ROOT, 'src/services/codeExecutionService.ts'));
  const { ALL_REPAIR_DRILLS } = require(path.join(ROOT, 'src/curriculum/python/repair/index.ts'));
  const { PYTHON_COURSE } = require(path.join(ROOT, 'src/data/pathCurriculum.ts'));

  // 1. Mastery Semantics Progression
  const emptyMastery = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [],
    repairedConceptCounts: {}
  });
  assert.strictEqual(emptyMastery.status, 'unassessed', 'No evidence must be unassessed, never solid');
  assert.strictEqual(emptyMastery.label, 'Unassessed');

  const needsPractice = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [{ id: 'm1', lessonId: '1.2', mistakeType: 'syntax_error', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: false }],
    repairedConceptCounts: {}
  });
  assert.strictEqual(needsPractice.status, 'needs_repair');

  const improvingFromResolve = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [{ id: 'm1', lessonId: '1.2', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true }],
    repairedConceptCounts: {}
  });
  assert.strictEqual(improvingFromResolve.status, 'improving');

  const improvingFromProactive = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [],
    repairedConceptCounts: { SYNTAX_ERROR: 1 }
  });
  assert.strictEqual(improvingFromProactive.status, 'improving');

  const solid = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [{ id: 'm1', lessonId: '1.2', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true }],
    repairedConceptCounts: { SYNTAX_ERROR: 1 }
  });
  assert.strictEqual(solid.status, 'solid');

  const relapsed = progressionService.getRepairConceptMastery('SYNTAX_ERROR', {
    mistakes: [
      { id: 'm1', lessonId: '1.2', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true },
      { id: 'm2', lessonId: '1.3', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: false }
    ],
    repairedConceptCounts: { SYNTAX_ERROR: 2 }
  });
  assert.strictEqual(relapsed.status, 'needs_repair', 'New unresolved mistake drops Solid back to needs_repair');
  console.log('  ✅ PASS: Unassessed / Needs practice / Improving / Solid threshold transitions verified');

  // 2. Legacy mistake migration & sanitization
  const fallback = {
    userId: 'usr_test',
    name: 'Test',
    username: 'test',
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
    skillMastery: {},
    mistakes: [],
    dailyGoal: { lessonsTarget: 2, lessonsCompleted: 0, xpTarget: 50, xpEarned: 0 },
    activityHistory: [],
    achievements: []
  };
  const sanitized = progressionService.sanitizeUserProgress(
    {
      mistakes: [
        { id: '', lessonId: '', mistakeType: 'assignment_vs_comparison', userCode: 'if x = 1:', resolved: false },
        null
      ],
      repairedConceptCounts: { 'string vs number': '2' }
    },
    fallback
  );
  assert.strictEqual(sanitized.mistakes.length, 1);
  assert.strictEqual(sanitized.mistakes[0].lessonId, '1.1');
  assert.strictEqual(sanitized.repairedConceptCounts.STRING_VS_NUMBER, 2);
  console.log('  ✅ PASS: Legacy incomplete mistake records sanitize cleanly without crashing');

  // 3. Execute all 13 repair drills (Step 3 starter fails, Step 3 & Step 4 solutions pass)
  for (const drill of ALL_REPAIR_DRILLS) {
    const steps = drill.getSteps();
    assert.strictEqual(steps.length, 4, `Drill ${drill.tag} must have 4 steps`);

    for (const stepIdx of [0, 1]) {
      const opts = steps[stepIdx].options || [];
      assert.ok(opts.length >= 2, `Drill ${drill.tag} step ${stepIdx + 1} needs options`);
      assert.strictEqual(opts.filter(o => o.isCorrect).length, 1, `Drill ${drill.tag} step ${stepIdx + 1} needs exactly 1 correct choice`);
    }

    for (const stepNum of [3, 4]) {
      const step = steps[stepNum - 1];
      const tests = (step.testCases || []).map((tc, i) => ({
        id: tc.id || `tc_${i + 1}`,
        description: tc.description || 'Check',
        expectedOutput: tc.expectedOutput || step.expectedOutput || '',
        input: tc.input || '',
        assertionPython: tc.assertionPython || ''
      }));
      if (tests.length === 0 && step.expectedOutput) {
        tests.push({ id: 'tc_exp', description: 'Output', expectedOutput: step.expectedOutput, input: '', assertionPython: '' });
      }
      assert.ok(tests.length > 0, `Drill ${drill.tag} step ${stepNum} must define verification tests`);

      if (stepNum === 3 && step.starterCode) {
        const starterRun = await codeExecutionService.execute(step.starterCode, {
          id: `${drill.tag}_s3_starter`,
          lessonId: '1.1',
          title: step.title,
          starterCode: step.starterCode,
          solutionCode: step.referenceSolution,
          type: 'repair',
          tests
        });
        assert.strictEqual(starterRun.success, false, `Drill ${drill.tag} Step 3 starter code must genuinely fail before repair`);
      }

      const solRun = await codeExecutionService.execute(step.referenceSolution, {
        id: `${drill.tag}_s${stepNum}_sol`,
        lessonId: '1.1',
        title: step.title,
        starterCode: step.starterCode || '',
        solutionCode: step.referenceSolution,
        type: 'repair',
        tests
      });
      assert.strictEqual(solRun.success, true, `Drill ${drill.tag} Step ${stepNum} reference solution failed: ${solRun.error || JSON.stringify(solRun.testResults)}`);
    }
  }
  assert.ok(PYTHON_COURSE.units.length >= 6);
  console.log(`  ✅ PASS: All ${ALL_REPAIR_DRILLS.length} repair drills (Step 3 starter failure + Steps 3 & 4 execution) verified`);

  console.log('\n===================================================================');
  console.log('ALL PHASE 6 FIX-IT LAB MASTERY & DRILL TESTS PASSED!');
  console.log('===================================================================');
}

runTests().catch((err) => {
  console.error('\n❌ FIX-IT LAB TESTS FAILED:', err);
  process.exit(1);
});
