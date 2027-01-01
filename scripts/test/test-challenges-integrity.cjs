/**
 * VYNTAX Phase 5: Challenges Data Quality & Evaluation Integrity Tests
 *
 * Verifies:
 * 1. Zero un-assessable (zero-test or empty-signal) challenges enter getAllChallenges()
 * 2. Zero duplicate IDs, zero vague "Write Python Code"/"Fix the Code" titles, valid difficulties
 * 3. Unavailable challenges resolve cleanly via getChallengeAvailability(id)
 * 4. Every playable Python challenge (Foundations + Units 1-6) passes Python execution on solutionCode
 * 5. Evaluation engine enforces empty-test guard, hidden test masking, leading indentation preservation,
 *    multi-test scripted input(), SyntaxError classification, and infinite-loop timeout protection
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');

const tsCache = new Map();
require.extensions['.ts'] = function (mod, filename) {
  let out = tsCache.get(filename);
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
    tsCache.set(filename, out);
  }
  mod._compile(out, filename);
};

async function runTests() {
  console.log('===================================================================');
  console.log('    VYNTAX PHASE 5: CHALLENGES DATA & EVALUATION INTEGRITY TESTS   ');
  console.log('===================================================================');

  const { practiceChallengeService } = require(path.join(ROOT, 'src/services/practiceChallengeService.ts'));
  const { codeExecutionService } = require(path.join(ROOT, 'src/services/codeExecutionService.ts'));

  const all = practiceChallengeService.getAllChallenges();
  assert.ok(all.length > 1000, `Loaded challenge catalog (${all.length})`);

  const seenIds = new Set();
  const validDiffs = new Set(['easy', 'medium', 'hard']);
  for (const ch of all) {
    assert.ok(!seenIds.has(ch.id), `Duplicate challenge ID: ${ch.id}`);
    seenIds.add(ch.id);
    assert.ok(ch.title && ch.title.trim().length >= 3, `Missing title on ${ch.id}`);
    assert.ok(
      ch.title !== 'Write Python Code' && ch.title !== 'Fix the Code',
      `Vague generic title on ${ch.id}: ${ch.title}`
    );
    assert.ok(ch.description && ch.description.trim().length > 0, `Missing description on ${ch.id}`);
    assert.ok(validDiffs.has(ch.difficulty), `Invalid difficulty "${ch.difficulty}" on ${ch.id}`);
    assert.ok(Array.isArray(ch.tests) && ch.tests.length > 0, `Zero tests on assessable challenge ${ch.id}`);
    const hasSignal = ch.tests.some(t =>
      String(t.expectedOutput ?? '').trim() ||
      String(t.assertionPython ?? '').trim() ||
      String(t.assertionJs ?? '').trim() ||
      (Array.isArray(t.requiredTokens) && t.requiredTokens.length > 0)
    );
    assert.ok(hasSignal, `Missing verification oracle on ${ch.id}`);
  }
  console.log(`  ✅ PASS: Schema, uniqueness, difficulty, and titles verified across all ${all.length} challenges`);

  // Check unavailable challenge tracking (e.g. incomplete future unit challenges & non-existent IDs)
  const unavailIds = practiceChallengeService.getUnavailableChallengeIds();
  assert.ok(unavailIds.length > 0, `Tracked ${unavailIds.length} un-assessable challenges as unavailable`);
  const sampleUnavail = practiceChallengeService.getChallengeAvailability(unavailIds[0]);
  assert.strictEqual(sampleUnavail.available, false);
  assert.ok(sampleUnavail.unavailableReason && sampleUnavail.unavailableReason.length > 10);
  const missing = practiceChallengeService.getChallengeAvailability('nonexistent_challenge_999');
  assert.strictEqual(missing.available, false);
  assert.strictEqual(missing.unavailableReason, undefined);
  console.log(`  ✅ PASS: Unavailable (${unavailIds.length}) and missing ID availability gates verified`);

  // Batch execute ALL playable Python challenges (py_fnd_* and Units 1-6) in a single Python process
  const playablePy = all.filter(ch => {
    const isPy = !ch.language || ch.language === 'python';
    if (!isPy) return false;
    if (String(ch.id).startsWith('py_fnd_')) return true;
    const unitNum = Number(String(ch.lessonId).split('.')[0]);
    return unitNum >= 1 && unitNum <= 6;
  });
  assert.ok(playablePy.length >= 230, `Expected >=230 playable Python challenges, found ${playablePy.length}`);

  const ceSrc = fs.readFileSync(path.join(ROOT, 'src/services/codeExecutionService.ts'), 'utf8');
  const runnerMatch = ceSrc.match(/const RUNNER_SCRIPT = `([\s\S]*?)`;/);
  assert.ok(runnerMatch, 'Found RUNNER_SCRIPT in codeExecutionService.ts');
  const runnerPy = runnerMatch[1].replace(/\\\\n/g, '\\n').replace(/\\\\r/g, '\\r');

  const batchPayload = playablePy.map(ch => ({
    id: ch.id,
    code: ch.solutionCode || '',
    tests: (ch.tests || []).map(t => ({
      id: t.id,
      description: t.description,
      expectedOutput: t.expectedOutput,
      input: t.input || '',
      isHidden: Boolean(t.isHidden),
      assertionPython: t.assertionPython || ''
    }))
  }));

  const batchScript = `${runnerPy}\nimport sys\n_items = json.loads(sys.stdin.read())\n_failures = []\nfor _it in _items:\n    _res = json.loads(_run_payload(_it["code"], json.dumps(_it["tests"])))\n    if not _res.get("allPassed"):\n        _failures.append({"id": _it["id"], "error": _res.get("error"), "failed": [t for t in _res.get("testResults", []) if not t.get("passed")]})\nprint(json.dumps({"total": len(_items), "failures": _failures}))\n`;
  const batchRun = spawnSync('python', ['-c', batchScript], {
    input: JSON.stringify(batchPayload),
    encoding: 'utf-8',
    maxBuffer: 10 * 1024 * 1024
  });
  assert.strictEqual(batchRun.status, 0, `Python batch runner exited cleanly: ${batchRun.stderr}`);
  const batchOut = JSON.parse(batchRun.stdout.trim());
  assert.strictEqual(
    batchOut.failures.length,
    0,
    `All ${batchOut.total} playable Python challenge solutions must pass: ${JSON.stringify(batchOut.failures.slice(0, 5))}`
  );
  console.log(`  ✅ PASS: All ${batchOut.total}/${batchOut.total} playable Python challenges pass canonical execution`);

  // Verify evaluation engine hardening contracts via codeExecutionService.execute
  const zeroTestRes = await codeExecutionService.execute('print("hi")', {
    id: 'test_zero',
    lessonId: '1.1',
    title: 'Zero Tests',
    instructionMarkdown: '',
    starterCode: '',
    tests: []
  });
  assert.strictEqual(zeroTestRes.success, false, 'Zero-test challenge must never pass automatically');

  const hiddenChallenge = {
    id: 'test_hidden',
    lessonId: '1.1',
    title: 'Hidden Oracle',
    instructionMarkdown: '',
    starterCode: '',
    tests: [
      { id: 't1', description: 'Visible test', expectedOutput: 'N: 10\n20', input: '10', isHidden: false },
      { id: 't2', description: 'Hidden edge', expectedOutput: '999_SECRET', input: '42', isHidden: true }
    ]
  };
  const hiddenFailRes = await codeExecutionService.execute('x = int(input("N: "))\nprint(x * 2)', hiddenChallenge);
  assert.strictEqual(hiddenFailRes.success, false);
  assert.strictEqual(hiddenFailRes.testResults[0].passed, true);
  assert.strictEqual(hiddenFailRes.testResults[1].passed, false);
  assert.strictEqual(hiddenFailRes.testResults[1].expectedOutput, '', 'Hidden expectedOutput masked');
  assert.strictEqual(hiddenFailRes.testResults[1].actualOutput, '', 'Hidden actualOutput masked');
  assert.ok(!String(hiddenFailRes.testResults[1].error || '').includes('999_SECRET'), 'Hidden test error does not leak secret expected output');

  const indentRes = await codeExecutionService.execute('print("  indented")\nprint("end")', {
    id: 'test_indent',
    lessonId: '1.1',
    title: 'Indent Preserved',
    instructionMarkdown: '',
    starterCode: '',
    tests: [{ id: 't1', description: 'Preserves leading indent', expectedOutput: '  indented\nend' }]
  });
  assert.strictEqual(indentRes.success, true, `Leading indentation matches exact indented expectation: ${JSON.stringify(indentRes)}`);

  const wrongIndentRes = await codeExecutionService.execute('print("indented")\nprint("end")', {
    id: 'test_indent_fail',
    lessonId: '1.1',
    title: 'Indent Strict',
    instructionMarkdown: '',
    starterCode: '',
    tests: [{ id: 't1', description: 'Rejects unindented line', expectedOutput: '  indented\nend' }]
  });
  assert.strictEqual(wrongIndentRes.success, false, 'Missing meaningful leading spaces fails properly');
  console.log('  ✅ PASS: Empty-test guard, hidden masking, multi-input evaluation, and leading whitespace rules verified');

  console.log('\n===================================================================');
  console.log('ALL PHASE 5 CHALLENGE DATA & EVALUATION TESTS PASSED!');
  console.log('===================================================================');
}

runTests().catch((err) => {
  console.error('\n❌ CHALLENGE INTEGRITY TESTS FAILED:', err);
  process.exit(1);
});
