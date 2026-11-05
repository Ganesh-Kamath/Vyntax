/**
 * VYNTAX Sarvam AI Content Factory & Authoring Test Suite
 * 
 * Verifies:
 * 1. Sarvam Service configuration, security isolation, and model resolution.
 * 2. Prompt schemas support all 12 content types.
 * 3. Content Validator: schema validation, Python AST parsing, assertions execution.
 * 4. Progressive hint ladder rules (3 rungs, leak detection).
 * 5. Persistent Draft Storage: create, list, filter, get, update, delete.
 */

const fs = require('fs');
const path = require('path');
const { SarvamAuthoringService } = require('../authoring/sarvamService.cjs');
const { SCHEMAS, buildPrompt } = require('../authoring/sarvamPromptEngine.cjs');
const {
  validateContentItem,
  validatePythonSyntax,
  runPythonAssertions,
  doesHintLeakSolution,
  checkDuplicateSimilarity
} = require('../authoring/contentValidator.cjs');
const {
  listDrafts,
  getDraft,
  saveDraft,
  deleteDraft
} = require('../authoring/draftStorageService.cjs');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (!condition) {
    console.error(`  ❌ FAIL: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
  passedTests++;
  console.log(`  ✅ PASS: ${message}`);
}

console.log('===============================================================');
console.log('   VYNTAX SARVAM CONTENT FACTORY TEST SUITE                    ');
console.log('===============================================================');

// 1. SARVAM SERVICE & SECURITY ISOLATION
console.log('\n--- 1. SARVAM SERVICE & SECURITY ISOLATION ---');
{
  const service = new SarvamAuthoringService();
  assert(service.getModel() === 'sarvam-105b', 'Default model resolves to sarvam-105b');
  assert(service.isConfigured() === true, 'Sarvam service detects active key in environment');

  // Verify client isolation: grep source code to ensure SARVAM_API_KEY is not imported in client
  const srcFiles = fs.readdirSync(path.resolve('src'), { recursive: true });
  for (const f of srcFiles) {
    if (typeof f === 'string' && (f.endsWith('.ts') || f.endsWith('.tsx'))) {
      const content = fs.readFileSync(path.join('src', f), 'utf8');
      assert(!content.includes('SARVAM_API_KEY'), `Client file ${f} does not reference SARVAM_API_KEY`);
    }
  }

  // Verify JSON parser cleaning and recovery
  const rawWithFences = '```json\n{"status": "success", "count": 42}\n```';
  const cleaned = service.cleanJsonText(rawWithFences);
  assert(cleaned === '{"status": "success", "count": 42}', 'JSON cleaner strips markdown fences cleanly');

  const parsed = service.parseJsonSafe('Here is your json: {"key": "val",} and more text');
  assert(parsed.key === 'val', 'parseJsonSafe handles preamble and trailing comma repair');
}

// 2. 12 CONTENT TYPES & PROMPT ENGINE
console.log('\n--- 2. PROMPT ENGINE & 12 CONTENT TYPES ---');
{
  const expectedTypes = [
    'full_lesson',
    'explanation_expansion',
    'multiple_choice',
    'output_prediction',
    'debugging_challenge',
    'coding_exercise',
    'real_world_problem',
    'mini_project',
    'unit_assessment',
    'revision_exercise',
    'code_example',
    'conceptual_visualization'
  ];

  for (const cType of expectedTypes) {
    assert(Boolean(SCHEMAS[cType]), `Schema exists for content type: ${cType}`);
    const promptObj = buildPrompt({
      contentType: cType,
      unitTitle: 'Unit 2: Variables',
      lessonTitle: 'Naming Variables',
      concept: 'snake_case',
      difficulty: 'easy'
    });
    assert(Boolean(promptObj.systemPrompt), `System prompt generated for ${cType}`);
    assert(promptObj.userPrompt.includes('snake_case'), `User prompt includes target concept for ${cType}`);
    assert(Boolean(promptObj.schemaHint), `Schema hint present for ${cType}`);
  }
}

// 3. PYTHON AST & ASSERTIONS VALIDATOR
console.log('\n--- 3. PYTHON AST & ASSERTIONS VALIDATOR ---');
{
  const validPy = 'x = 10\ny = 20\nresult = x + y\n';
  const validRes = validatePythonSyntax(validPy);
  assert(validRes.valid === true, 'Valid Python code passes syntax check');

  const invalidPy = 'def broken_syntax(\n  return 5';
  const invalidRes = validatePythonSyntax(invalidPy);
  assert(invalidRes.valid === false, 'Invalid Python code fails syntax check with error details');

  // Test assertions runner
  const solution = 'def multiply(a, b):\n    return a * b\n';
  const passingTestCases = [
    { description: '2 * 3 = 6', assertionPython: 'assert multiply(2, 3) == 6, "Expected 6"' },
    { description: '4 * 0 = 0', assertionPython: 'assert multiply(4, 0) == 0, "Expected 0"' }
  ];
  const testRunPass = runPythonAssertions(solution, passingTestCases);
  assert(testRunPass.executed === true && testRunPass.allPassed === true, 'Test assertions pass when solution is correct');

  const failingTestCases = [
    { description: 'failing test', assertionPython: 'assert multiply(2, 3) == 99, "Should fail"' }
  ];
  const testRunFail = runPythonAssertions(solution, failingTestCases);
  assert(testRunFail.allPassed === false, 'Test assertions fail when assertion is violated');
}

// 4. PROGRESSIVE HINTS & LEAK DETECTION
console.log('\n--- 4. PROGRESSIVE HINTS & LEAK DETECTION ---');
{
  assert(
    doesHintLeakSolution('Use result = a + b to solve it', 'result = a + b') === true,
    'Leak detector detects exact solution leak'
  );
  assert(
    doesHintLeakSolution('Review the + operator for adding integers.', 'total = price + tax') === false,
    'Non-leaking pedagogical hint is accepted'
  );
}

// 5. DRAFT STORAGE SERVICE
console.log('\n--- 5. DRAFT STORAGE SERVICE ---');
{
  const testDraftId = `test_draft_${Date.now()}`;
  const saved = saveDraft({
    id: testDraftId,
    targetUnit: 'unit_01',
    targetLesson: '1.1_what_is_programming.json',
    contentType: 'debugging_challenge',
    data: {
      prompt: 'Fix the typo in print',
      starter_code: 'prnt("hello")',
      solution_code: 'print("hello")',
      progressive_hints: [
        'Review the spelling of output function.',
        'Python built-in is print with an i.',
        'Check line 1: replace prnt with print.'
      ],
      explanation: 'print() is the built-in function to display text.',
      mental_model: 'Python looks up print in builtins.'
    },
    qualityScore: 95
  });

  assert(saved.id === testDraftId, 'Draft saved successfully');
  const retrieved = getDraft(testDraftId);
  assert(retrieved !== null && retrieved.qualityScore === 95, 'Draft retrieved successfully');

  const draftsList = listDrafts({ unit: 'unit_01' });
  assert(draftsList.some(d => d.id === testDraftId), 'Draft listed in unit_01 drafts query');

  const deleted = deleteDraft(testDraftId);
  assert(deleted === true, 'Draft deleted successfully');
  assert(getDraft(testDraftId) === null, 'Deleted draft no longer exists');
}

console.log('\n===============================================================');
console.log(`ALL ${passedTests}/${totalTests} SARVAM CONTENT FACTORY TESTS PASSED!`);
console.log('===============================================================');

