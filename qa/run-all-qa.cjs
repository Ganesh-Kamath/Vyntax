/**
 * =============================================================================
 * VYNTAX MASTER QA RUNNER & VERIFICATION SUITE
 * =============================================================================
 *
 * Runs all QA verification suites:
 * 1. Path Type & Curriculum Attachment Integrity (qa/path-and-curriculum-integrity.cjs)
 * 2. Playwright E2E Playable Walkthrough (qa/e2e-playable-walkthrough.cjs)
 * 3. E2E Curriculum Solution Walker (qa/e2e-curriculum-solution-walker.cjs)
 *
 * Usage: `node qa/run-all-qa.cjs`
 */

const { runCoursePathIntegrityCheck } = require('./path-and-curriculum-integrity.cjs');
const { runE2EPlaywrightSuite } = require('./e2e-playable-walkthrough.cjs');
const { runCurriculumSolutionWalker } = require('./e2e-curriculum-solution-walker.cjs');

async function runMasterQASuite() {
  console.log('======================================================================');
  console.log('            VYNTAX MASTER QUALITY ASSURANCE & VERIFICATION            ');
  console.log('======================================================================\n');

  const startTime = Date.now();
  const allResults = [];

  // Suite 1: Path & Attachment Integrity
  console.log('>>> RUNNING SUITE 1: Path Type & Curriculum Integrity...');
  const res1 = await runCoursePathIntegrityCheck();
  allResults.push(res1);

  // Suite 2: Playwright E2E Playable Walkthrough
  console.log('\n>>> RUNNING SUITE 2: Playwright E2E Playable Walkthrough...');
  const res2 = await runE2EPlaywrightSuite();
  allResults.push(res2);

  // Suite 3: E2E Curriculum Solution Walker
  console.log('\n>>> RUNNING SUITE 3: E2E Curriculum Solution Walker...');
  const res3 = await runCurriculumSolutionWalker();
  allResults.push(res3);

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);

  console.log('\n======================================================================');
  console.log(`MASTER QA EXECUTION SUMMARY (Completed in ${durationSec}s):`);
  console.log('======================================================================');

  let totalPassed = 0;
  let allIssues = [];

  for (const r of allResults) {
    totalPassed += r.checksPassed || 0;
    if (r.issues && r.issues.length > 0) {
      allIssues.push(...r.issues);
    }
    console.log(`* ${r.suite}: ${r.checksPassed} checks passed, ${(r.issues || []).length} issues.`);
  }

  console.log('\n----------------------------------------------------------------------');
  console.log(`TOTAL CHECKS PASSED: ${totalPassed}`);
  console.log(`ACTIVE REMAINING ISSUES: ${allIssues.length}`);
  console.log('----------------------------------------------------------------------');

  if (allIssues.length > 0) {
    console.table(allIssues);
    process.exit(1);
  } else {
    console.log('✓ ALL SUITES PASSED CLEANLY WITH ZERO BLOCKERS OR REGRESSIONS.');
    process.exit(0);
  }
}

if (require.main === module) {
  runMasterQASuite().catch(err => {
    console.error('Master QA Runner failed:', err);
    process.exit(1);
  });
}

module.exports = { runMasterQASuite };

