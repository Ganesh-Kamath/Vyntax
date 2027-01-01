/**
 * VYNTAX Phase 4: Python Playground Execution & Runtime Integrity Tests
 *
 * Verifies:
 * 1. Package version pinning (exact pyodide version matching public/pyodide assets)
 * 2. Valid stdout preservation (newlines & leading/trailing whitespace on lines)
 * 3. Empty code handling
 * 4. SyntaxError vs runtime exception differentiation & line-number reporting
 * 5. Multi-call interactive input() protocol (pauses cleanly instead of returning "")
 * 6. Timeout protection on infinite loops and subsequent recovery
 * 7. Runtime status tracking & cancellation support on ClientCodeExecutionService
 */

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '../..');
const tmpDir = path.join(ROOT, 'tmp_playground_test');

async function runTests() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 4: PLAYGROUND EXECUTION & PYODIDE INTEGRITY TESTS  ');
  console.log('===================================================================');

  try {
    // 1. Package pin & Pyodide runtime asset check
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    const depSpec = pkg.dependencies.pyodide;
    assert.ok(depSpec && !depSpec.startsWith('^') && !depSpec.startsWith('~'), `pyodide must be pinned cleanly (found "${depSpec}")`);

    const installedPkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/pyodide/package.json'), 'utf8'));
    assert.strictEqual(depSpec, installedPkg.version, 'package.json pyodide version matches installed node_modules/pyodide');

    for (const file of ['pyodide.asm.wasm', 'pyodide.asm.mjs', 'python_stdlib.zip', 'pyodide-lock.json', 'pyodide.js', 'pyodide.mjs']) {
      assert.ok(fs.existsSync(path.join(ROOT, 'public/pyodide', file)), `Missing bundled Pyodide asset: public/pyodide/${file}`);
    }
    const stamp = fs.existsSync(path.join(ROOT, 'public/pyodide/.pyodide-version'))
      ? fs.readFileSync(path.join(ROOT, 'public/pyodide/.pyodide-version'), 'utf8').trim()
      : '';
    assert.strictEqual(stamp, installedPkg.version, 'public/pyodide/.pyodide-version matches installed pyodide');
    console.log(`  ✅ PASS: Pyodide pinned at exact version ${installedPkg.version} with verified assets`);

    // 2. Transpile codeExecutionService for Node integration testing
    fs.mkdirSync(tmpDir, { recursive: true });
    const srcTs = fs.readFileSync(path.join(ROOT, 'src/services/codeExecutionService.ts'), 'utf8')
      .replace(/import\.meta\.url/g, "'file:///pyodideWorker'");
    const jsOut = ts.transpileModule(srcTs, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2020,
        esModuleInterop: true
      }
    }).outputText;
    const outPath = path.join(tmpDir, 'codeExecutionService.cjs');
    fs.writeFileSync(outPath, jsOut, 'utf8');
    const { codeExecutionService } = require(outPath);

    // 3. Valid stdout preservation
    const validRes = await codeExecutionService.executeRaw('print("  indented")\nprint("line2")');
    assert.strictEqual(validRes.error, undefined);
    assert.strictEqual(validRes.stdout, '  indented\nline2\n');
    console.log('  ✅ PASS: Valid Python execution preserves spaces and newlines');

    // 4. Empty code check
    const emptyRes = await codeExecutionService.executeRaw('   \n  ');
    assert.ok(emptyRes.error && emptyRes.errorType === 'EmptyCode', 'Empty code returns explicit EmptyCode state');
    console.log('  ✅ PASS: Empty code handled truthfully');

    // 5. Syntax error classification vs runtime exception
    const syntaxRes = await codeExecutionService.executeRaw('if True\n    print("oops")');
    assert.ok(syntaxRes.error && syntaxRes.errorType === 'SyntaxError', `SyntaxError detected cleanly (got ${syntaxRes.errorType})`);
    assert.ok(syntaxRes.error.includes('line 1'), 'Syntax error includes user line number');

    const zeroRes = await codeExecutionService.executeRaw('print("before crash")\nx = 1 / 0');
    assert.ok(zeroRes.error && zeroRes.errorType === 'ZeroDivisionError', `Runtime ZeroDivisionError distinguished (got ${zeroRes.errorType})`);
    assert.strictEqual(zeroRes.stdout, 'before crash\n', 'Stdout printed before exception is preserved separately');
    console.log('  ✅ PASS: SyntaxError and runtime exceptions separated and labeled accurately');

    // 6. Ordered multi-call interactive input() behavior (never silently "")
    const inputCode = 'a = input("First: ")\nb = input("Second: ")\nprint(f"{a}-{b}")';
    const pause1 = await codeExecutionService.executeRaw(inputCode);
    assert.strictEqual(pause1.awaitingInput, true, 'First input() pauses execution rather than returning fake ""');
    assert.strictEqual(pause1.inputPrompt, 'First: ');
    assert.strictEqual(pause1.stdout, 'First: ');

    const pause2 = await codeExecutionService.executeRaw(inputCode, { stdinInputs: ['Alpha'] });
    assert.strictEqual(pause2.awaitingInput, true, 'Second input() pauses cleanly after consuming first input');
    assert.strictEqual(pause2.inputPrompt, 'Second: ');
    assert.strictEqual(pause2.stdout, 'First: Alpha\nSecond: ');

    const finalInputRes = await codeExecutionService.executeRaw(inputCode, { stdinInputs: ['Alpha', 'Beta'] });
    assert.strictEqual(finalInputRes.awaitingInput, false);
    assert.strictEqual(finalInputRes.error, undefined);
    assert.strictEqual(finalInputRes.stdout, 'First: Alpha\nSecond: Beta\nAlpha-Beta\n');
    console.log('  ✅ PASS: Multi-call interactive input() pauses in order and preserves prompts/output');

    // 7. Infinite loop timeout + clean recovery
    const loopRes = await codeExecutionService.executeRaw('while True:\n    pass');
    assert.strictEqual(loopRes.errorType, 'TimeoutError', 'Infinite loop caught by timeout');
    const recoveryRes = await codeExecutionService.executeRaw('print("recovered")');
    assert.strictEqual(recoveryRes.error, undefined);
    assert.strictEqual(recoveryRes.stdout, 'recovered\n');
    console.log('  ✅ PASS: Infinite loop terminated safely and next run recovered cleanly');

    // 8. Runtime readiness API contract
    const status = await codeExecutionService.ensureRuntimeReady();
    assert.strictEqual(status.status, 'ready');
    assert.strictEqual(typeof codeExecutionService.cancelExecution, 'function');
    console.log('  ✅ PASS: Runtime readiness and cancellation API verified');

    console.log('\n===================================================================');
    console.log('ALL 8/8 PLAYGROUND EXECUTION & PYODIDE INTEGRITY TESTS PASSED!');
    console.log('===================================================================');
  } finally {
    if (fs.existsSync(tmpDir)) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }
}

runTests().catch((err) => {
  console.error('\n❌ PLAYGROUND EXECUTION TESTS FAILED:', err);
  process.exit(1);
});
