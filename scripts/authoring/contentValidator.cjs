/**
 * VYNTAX Autonomous Content Quality & Validation Pipeline
 * 
 * Verifies:
 * 1. Schema integrity matching QuestionMetadata / curriculum item specification.
 * 2. Duplicate and near-duplicate detection against existing curriculum items.
 * 3. Python AST syntax validation.
 * 4. Subprocess execution and test assertion verification.
 * 5. Pedagogical rubric invariants: 3-tier progressive hint ladder, no leaked solutions,
 *    mental model presence, boilerplate rejection.
 * 6. Objective quality scoring (0–100).
 */

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const BOILERPLATE_PATTERNS = [
  /Mastering these rules prevents runtime errors and establishes robust programming foundations\.?/gi,
  /In Python, understanding this core rule ensures predictable execution and high maintainability\.?/gi,
  /This exercise tests `.+` in .+\.?\s*Understanding how this construct behaves/gi,
  /This is an important concept in programming\.?/gi
];

/**
 * Tokenize text for Jaccard similarity
 */
function tokenize(str) {
  if (!str || typeof str !== 'string') return new Set();
  return new Set(
    str
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2)
  );
}

/**
 * Compute Jaccard similarity between two texts
 */
function computeJaccardSimilarity(textA, textB) {
  const setA = tokenize(textA);
  const setB = tokenize(textB);
  if (setA.size === 0 || setB.size === 0) return 0;

  let intersection = 0;
  for (const token of setA) {
    if (setB.has(token)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Validates Python code syntax using Python AST
 */
function validatePythonSyntax(code) {
  if (!code || typeof code !== 'string' || !code.trim()) {
    return { valid: true, error: null };
  }

  const result = spawnSync('python', ['-c', 'import ast, sys; ast.parse(sys.stdin.read())'], {
    input: code,
    encoding: 'utf8',
    timeout: 3000
  });

  if (result.error) {
    // If python is not on PATH, try py or python3
    const fallback = spawnSync('py', ['-c', 'import ast, sys; ast.parse(sys.stdin.read())'], {
      input: code,
      encoding: 'utf8',
      timeout: 3000
    });
    if (!fallback.error && fallback.status === 0) {
      return { valid: true, error: null };
    }
    if (fallback.status !== 0) {
      return { valid: false, error: (fallback.stderr || fallback.stdout || 'Syntax check failed').trim() };
    }
    return { valid: true, error: null };
  }

  if (result.status !== 0) {
    return {
      valid: false,
      error: (result.stderr || result.stdout || 'Python syntax error').trim()
    };
  }

  return { valid: true, error: null };
}

/**
 * Runs Python solution against structured test cases in a sandboxed subprocess
 */
function runPythonAssertions(solutionCode, testCases) {
  if (!solutionCode || typeof solutionCode !== 'string' || !solutionCode.trim()) {
    return { executed: false, allPassed: true, results: [] };
  }
  if (!Array.isArray(testCases) || testCases.length === 0) {
    return { executed: false, allPassed: true, results: [] };
  }

  const results = [];
  let allPassed = true;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const assertion = tc.assertionPython || (tc.assertion ? tc.assertion : '');
    const desc = tc.description || `Test case ${i + 1}`;

    if (!assertion || !assertion.trim()) {
      results.push({ description: desc, passed: true, output: 'No assertion defined' });
      continue;
    }

    const testHarness = `
# Solution code
${solutionCode}

# Assertion verification
try:
    ${assertion}
    print("__VYNTAX_TEST_PASSED__")
except AssertionError as e:
    print(f"__VYNTAX_ASSERTION_FAILED__: {e}")
except Exception as e:
    print(f"__VYNTAX_EXCEPTION__: {type(e).__name__}: {e}")
`;

    let proc = spawnSync('python', ['-c', testHarness], {
      encoding: 'utf8',
      timeout: 4000
    });

    if (proc.error) {
      proc = spawnSync('py', ['-c', testHarness], {
        encoding: 'utf8',
        timeout: 4000
      });
    }

    const stdout = proc.stdout || '';
    const stderr = proc.stderr || '';

    if (stdout.includes('__VYNTAX_TEST_PASSED__')) {
      results.push({ description: desc, passed: true, details: 'Passed' });
    } else {
      allPassed = false;
      const errorMsg = stdout.includes('__VYNTAX_ASSERTION_FAILED__')
        ? stdout.split('__VYNTAX_ASSERTION_FAILED__:')[1].trim()
        : stdout.includes('__VYNTAX_EXCEPTION__')
        ? stdout.split('__VYNTAX_EXCEPTION__:')[1].trim()
        : stderr.trim() || 'Execution failed or timed out';
      results.push({ description: desc, passed: false, details: errorMsg });
    }
  }

  return { executed: true, allPassed, results };
}

/**
 * Checks whether a hint leaks the solution code
 */
function doesHintLeakSolution(hint, solution) {
  if (!hint || !solution) return false;
  const cleanHint = hint.toLowerCase().replace(/[`"'\s]/g, '');
  const cleanSol = solution.toLowerCase().replace(/[`"'\s]/g, '');

  if (cleanSol.length > 5 && cleanHint.includes(cleanSol)) {
    return true;
  }

  // Token-level leak check for significant solution words
  const solTokens = solution
    .split(/[\s,()=]+/)
    .filter(t => t.length > 3 && !['print', 'true', 'false', 'none', 'return'].includes(t.toLowerCase()));

  let matched = 0;
  for (const t of solTokens) {
    if (hint.includes(t)) matched++;
  }
  return solTokens.length > 0 && matched === solTokens.length && solTokens.length >= 3;
}

/**
 * Validates pedagogical quality of an item
 */
function validatePedagogy(item) {
  const issues = [];

  // Check progressive hints
  const hints = item.progressive_hints;
  if (Array.isArray(hints)) {
    if (hints.length !== 3) {
      issues.push({
        rule: 'progressive_hints_count',
        severity: 'medium',
        message: `Progressive hint ladder has ${hints.length} rungs; expected exactly 3.`
      });
    }
    const sol = item.solution_code || item.correct_answer || '';
    if (sol && typeof sol === 'string') {
      hints.forEach((h, idx) => {
        if (doesHintLeakSolution(h, sol)) {
          issues.push({
            rule: 'hint_leaks_solution',
            severity: 'high',
            message: `Hint rung ${idx + 1} appears to leak the solution: "${h.slice(0, 80)}..."`
          });
        }
      });
    }
  }

  // Check boilerplate in explanation
  const exp = item.explanation || '';
  for (const pattern of BOILERPLATE_PATTERNS) {
    if (pattern.test(exp)) {
      issues.push({
        rule: 'boilerplate_detected',
        severity: 'low',
        message: 'Explanation contains generic filler boilerplate.'
      });
      break;
    }
  }

  // Check mental model
  if (!item.mental_model || item.mental_model.trim().length < 15) {
    issues.push({
      rule: 'missing_mental_model',
      severity: 'medium',
      message: 'Missing or inadequate computational mental model.'
    });
  }

  return issues;
}

/**
 * Checks for near-duplicate items in an existing pool of items
 */
function checkDuplicateSimilarity(newItem, existingItems = [], threshold = 0.75) {
  const newPrompt = newItem.prompt || newItem.title || newItem.scenario || '';
  const newCode = newItem.solution_code || newItem.code_snippet || '';
  const newCombined = `${newPrompt} ${newCode}`;

  let maxSim = 0;
  let mostSimilarItem = null;

  for (const existing of existingItems) {
    const exPrompt = existing.prompt || existing.title || existing.scenario || '';
    const exCode = existing.solution_code || existing.code_snippet || '';
    const exCombined = `${exPrompt} ${exCode}`;

    const sim = computeJaccardSimilarity(newCombined, exCombined);
    if (sim > maxSim) {
      maxSim = sim;
      mostSimilarItem = existing;
    }
  }

  return {
    isDuplicate: maxSim >= threshold,
    similarity: Math.round(maxSim * 100),
    matchedItem: mostSimilarItem ? (mostSimilarItem.id || mostSimilarItem.title || 'existing item') : null
  };
}

/**
 * Complete validator function for any generated content item
 */
function validateContentItem(item, existingPool = []) {
  const issues = [];
  let score = 100;

  // 1. Schema check
  if (!item || typeof item !== 'object') {
    return {
      isValid: false,
      qualityScore: 0,
      issues: [{ rule: 'invalid_object', severity: 'critical', message: 'Item is not an object' }],
      testResults: []
    };
  }

  // Prompt / title check
  const prompt = item.prompt || item.title || item.scenario;
  if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 5) {
    issues.push({ rule: 'missing_prompt', severity: 'critical', message: 'Missing clear prompt or title' });
    score -= 25;
  }

  // Normalize explanation from specialized fields if needed
  if (!item.explanation) {
    if (item.fix_explanation && item.bug_explanation) {
      item.explanation = `${item.bug_explanation} ${item.fix_explanation}`;
    } else if (item.fix_explanation) {
      item.explanation = item.fix_explanation;
    } else if (item.bug_explanation) {
      item.explanation = item.bug_explanation;
    } else if (item.refresher_summary) {
      item.explanation = item.refresher_summary;
    }
  }

  // Explanation check
  if (!item.explanation || typeof item.explanation !== 'string' || item.explanation.trim().length < 10) {
    issues.push({ rule: 'weak_explanation', severity: 'medium', message: 'Explanation is missing or too brief' });
    score -= 10;
  }

  // 2. Python syntax checks
  const solCode = item.solution_code || item.code || item.checkpoint_code;
  if (solCode) {
    const syntaxRes = validatePythonSyntax(solCode);
    if (!syntaxRes.valid) {
      issues.push({ rule: 'syntax_error', severity: 'critical', message: `Solution syntax error: ${syntaxRes.error}` });
      score -= 30;
    }
  }

  const starterCode = item.starter_code || item.buggy_code;
  if (starterCode && item.type !== 'debugging') {
    // For non-debugging, starter code should be syntactically valid or empty/commented
    const starterSyntax = validatePythonSyntax(starterCode);
    if (!starterSyntax.valid) {
      issues.push({ rule: 'starter_syntax_error', severity: 'high', message: `Starter code syntax error: ${starterSyntax.error}` });
      score -= 15;
    }
  }

  // 3. Test assertions runner
  const testCases = item.test_cases || item.verification_suite || [];
  let testExecution = { executed: false, allPassed: true, results: [] };
  if (solCode && testCases.length > 0) {
    testExecution = runPythonAssertions(solCode, testCases);
    if (!testExecution.allPassed) {
      issues.push({
        rule: 'test_assertion_failed',
        severity: 'critical',
        message: 'One or more Python test cases failed on the solution code.'
      });
      score -= 35;
    }
  }

  // Output prediction real execution verification
  if ((item.type === 'output_prediction' || item.type === 'code_prediction') && item.code_snippet) {
    const runResult = verifyOutputPredictionSnippet(item.code_snippet);
    if (!runResult.success) {
      issues.push({
        rule: 'prediction_syntax_error',
        severity: 'critical',
        message: `Output prediction snippet failed to run: ${runResult.error}`
      });
      score -= 30;
    } else {
      // Sync exact stdout so learner prediction matches Python runtime reality
      item.correct_answer = runResult.stdout;
      item.expected_output = runResult.stdout;
    }
  }

  // Ensure valid misconception tag
  if (!item.misconception_tag || !VALID_MISCONCEPTION_TAGS.has(item.misconception_tag)) {
    item.misconception_tag = inferMisconceptionTag(item.concept, item.type, item.error_type);
  }

  // 4. Pedagogy check
  const pedIssues = validatePedagogy(item);
  pedIssues.forEach(pi => {
    issues.push(pi);
    if (pi.severity === 'high') score -= 15;
    else if (pi.severity === 'medium') score -= 8;
    else score -= 3;
  });

  // 5. Duplicate check
  const dupCheck = checkDuplicateSimilarity(item, existingPool);
  if (dupCheck.isDuplicate) {
    issues.push({
      rule: 'duplicate_content',
      severity: 'high',
      message: `High similarity (${dupCheck.similarity}%) with existing item: ${dupCheck.matchedItem}`
    });
    score -= 25;
  }

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  return {
    isValid: score >= 65 && !issues.some(i => i.severity === 'critical'),
    qualityScore: score,
    issues,
    testResults: testExecution.results,
    similarity: dupCheck.similarity
  };
}

const VALID_MISCONCEPTION_TAGS = new Set([
  'STRING_VS_NUMBER',
  'ASSIGNMENT_VS_COMPARISON',
  'OFF_BY_ONE',
  'WRONG_OPERATOR',
  'WRONG_TYPE',
  'VARIABLE_VALUE_CONFUSION',
  'PRECEDENCE_CONFUSION',
  'BOOLEAN_LOGIC_CONFUSION',
  'SYNTAX_ERROR',
  'INDENTATION_ERROR',
  'INPUT_IS_STRING',
  'CONDITION_BOUNDARY',
  'LOOP_EXECUTION_CONFUSION'
]);

function inferMisconceptionTag(concept = '', type = '', errorType = '') {
  const c = String(concept).toLowerCase();
  const t = String(type).toLowerCase();
  const e = String(errorType).toLowerCase();

  if (e.includes('syntax') || c.includes('syntax') || c.includes('quote') || c.includes('colon')) return 'SYNTAX_ERROR';
  if (e.includes('indent') || c.includes('indent')) return 'INDENTATION_ERROR';
  if (c.includes('input')) return 'INPUT_IS_STRING';
  if (c.includes('type') || e.includes('type') || c.includes('conversion') || c.includes('cast')) return 'WRONG_TYPE';
  if (c.includes('assign') || c.includes('equal') || c.includes('reassign')) return 'ASSIGNMENT_VS_COMPARISON';
  if (c.includes('variable') || c.includes('naming')) return 'VARIABLE_VALUE_CONFUSION';
  if (c.includes('pemdas') || c.includes('precedence') || c.includes('order')) return 'PRECEDENCE_CONFUSION';
  if (c.includes('bool') || c.includes('logical') || c.includes('and') || c.includes('or')) return 'BOOLEAN_LOGIC_CONFUSION';
  if (c.includes('loop') || c.includes('while') || c.includes('infinite')) return 'LOOP_EXECUTION_CONFUSION';
  if (c.includes('range') || c.includes('index') || c.includes('off_by_one') || c.includes('stop')) return 'OFF_BY_ONE';
  if (c.includes('if') || c.includes('elif') || c.includes('else') || c.includes('condition')) return 'CONDITION_BOUNDARY';
  if (c.includes('str') || c.includes('num') || c.includes('int') || c.includes('float')) return 'STRING_VS_NUMBER';
  return 'SYNTAX_ERROR';
}

/**
 * Executes an output prediction snippet with Python and captures exact stdout
 */
function verifyOutputPredictionSnippet(snippet) {
  if (!snippet || typeof snippet !== 'string' || !snippet.trim()) {
    return { success: false, stdout: '' };
  }

  let proc = spawnSync('python', ['-c', snippet], {
    encoding: 'utf8',
    timeout: 3000
  });

  if (proc.error) {
    proc = spawnSync('py', ['-c', snippet], {
      encoding: 'utf8',
      timeout: 3000
    });
  }

  if (proc.status === 0) {
    return { success: true, stdout: (proc.stdout || '').replace(/\r\n/g, '\n').trim() };
  }
  return { success: false, error: (proc.stderr || proc.stdout || 'Execution failed').trim() };
}

module.exports = {
  validateContentItem,
  validatePythonSyntax,
  runPythonAssertions,
  validatePedagogy,
  doesHintLeakSolution,
  checkDuplicateSimilarity,
  VALID_MISCONCEPTION_TAGS,
  inferMisconceptionTag,
  verifyOutputPredictionSnippet
};

