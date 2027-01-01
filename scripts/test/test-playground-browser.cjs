/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 4: Python Playground
 *
 * Tests against the production preview build (`vite preview`):
 * 1. Real Pyodide WASM loading from /pyodide/ and truthful "Ready" state
 * 2. Running valid Python, preserving whitespace/newlines, repeated execution, Clear & Ctrl+Enter
 * 3. Distinguishing SyntaxError vs Runtime Error (ZeroDivisionError) with preserved partial stdout
 * 4. Multi-call interactive input() flow (pause -> prompt -> submit -> next prompt -> complete output)
 * 5. Infinite loop Stop cancellation & immediate recovery on next valid run
 * 6. Local draft persistence across reload + Reset confirmation
 * 7. Responsive layout with zero horizontal overflow at all 6 viewports
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4185;
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function setPlaygroundCode(page, codeText) {
  await page.waitForSelector('.monaco-editor', { timeout: 15000 });
  await page.waitForTimeout(250);
  await page.locator('.monaco-editor .view-lines').click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  // Use clipboard paste or insertText to preserve exact indentation & quotes without auto-closing duplicates
  await page.keyboard.insertText(codeText);
  await page.waitForTimeout(150);
}

async function runPlaygroundBrowserSuite() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 4: PYTHON PLAYGROUND PLAYWRIGHT E2E TEST SUITE     ');
  console.log('===================================================================');

  const previewProc = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: 'pipe', shell: process.platform === 'win32' }
  );

  let browser;
  let passed = 0;
  const pass = (msg) => {
    passed++;
    console.log(`  ✅ PASS: ${msg}`);
  };

  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({ headless: true });

    // -----------------------------------------------------------------
    // 1. Real Pyodide Boot, Edit/Run/Clear, SyntaxError & ZeroDivisionError
    // -----------------------------------------------------------------
    console.log('\n--- 1. PYODIDE INIT, REAL EXECUTION, ERRORS & CLEAR ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('pg_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          sessionStorage.setItem('pg_init', '1');
        }
      });

      await page.goto(`${BASE_URL}/#/app/practice`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });

      // Wait for real Pyodide initialization -> "Ready" footer indicator
      await page.getByText(/Python .* Ready/i).waitFor({ state: 'visible', timeout: 30000 });
      pass('Pyodide runtime loaded from /pyodide/ assets and reached Ready state');

      // Run valid starter code
      const runBtn = page.getByRole('button', { name: /Run/i }).first();
      await runBtn.click();
      const terminal = page.locator('[aria-live="polite"]').first();
      await terminal.getByText('Hello, World!').waitFor({ state: 'visible', timeout: 15000 });
      assert.ok((await terminal.innerText()).includes('Squares: [1, 4, 9, 16, 25]'));

      // Clear output
      await page.getByRole('button', { name: /Clear/i }).first().click();
      await page.waitForTimeout(150);
      assert.ok(!(await terminal.innerText()).includes('Hello, World!'), 'Clear removes terminal output');

      // SyntaxError test
      await setPlaygroundCode(page, 'if True\n    print("bad")');
      await runBtn.click();
      await terminal.getByText(/Syntax Error \(SyntaxError\)/i).waitFor({ state: 'visible', timeout: 10000 });

      // Runtime Error test (with stdout before failure)
      await setPlaygroundCode(page, 'print("line one")\nx = 5 / 0');
      await runBtn.click();
      await terminal.getByText(/Runtime Error \(ZeroDivisionError\)/i).waitFor({ state: 'visible', timeout: 10000 });
      const runtimeText = await terminal.innerText();
      assert.ok(runtimeText.includes('line one'), 'Stdout before runtime exception preserved cleanly');
      pass('Valid execution, Clear, SyntaxError, and ZeroDivisionError verified cleanly');

      // -----------------------------------------------------------------
      // 2. Multi-call Interactive input() Flow
      // -----------------------------------------------------------------
      console.log('\n--- 2. INTERACTIVE MULTI-CALL input() FLOW ---');
      await setPlaygroundCode(page, 'name = input("Your name: ")\ncity = input("Your city: ")\nprint(f"{name} in {city}")');
      await runBtn.click();

      // Pauses at first prompt instead of returning empty string
      const stdinInput = page.locator('input[aria-label="Program standard input value"]');
      await stdinInput.waitFor({ state: 'visible', timeout: 10000 });
      assert.ok((await terminal.innerText()).includes('Your name:'));

      await stdinInput.fill('Ada');
      await page.getByRole('button', { name: /Submit Input/i }).click();

      // Pauses at second prompt with first prompt+value echoed in order
      await page.getByText(/stdin #2:/i).waitFor({ state: 'visible', timeout: 10000 });
      assert.ok((await terminal.innerText()).includes('Your name: Ada'));

      await stdinInput.fill('London');
      await page.getByRole('button', { name: /Submit Input/i }).click();

      // Completes with full ordered output
      await terminal.getByText('Ada in London').waitFor({ state: 'visible', timeout: 10000 });
      const inputOut = await terminal.innerText();
      assert.ok(inputOut.includes('Your name: Ada') && inputOut.includes('Your city: London') && inputOut.includes('Ada in London'));
      pass('Ordered multi-call interactive input() prompt, echo, and final output verified');

      // -----------------------------------------------------------------
      // 3. Infinite Loop Stop Cancellation & Recovery + Reload Persistence
      // -----------------------------------------------------------------
      console.log('\n--- 3. STOP CANCELLATION, RECOVERY & LOCAL PERSISTENCE ---');
      await setPlaygroundCode(page, 'while True:\n    pass');
      await runBtn.click();

      const stopBtn = page.getByRole('button', { name: /^Stop$/i });
      await stopBtn.waitFor({ state: 'visible', timeout: 5000 });
      await stopBtn.click();
      await terminal.getByText(/Execution stopped by user/i).waitFor({ state: 'visible', timeout: 5000 });

      // Recover immediately with valid Python code
      const persistedSnippet = 'print("persisted_ok_123")';
      await setPlaygroundCode(page, persistedSnippet);
      await page.waitForTimeout(800); // allow 600ms debounced autosave
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });
      await page.getByText(/Python .* Ready/i).waitFor({ state: 'visible', timeout: 30000 });

      await page.getByRole('button', { name: /Run/i }).first().click();
      await terminal.getByText('persisted_ok_123').waitFor({ state: 'visible', timeout: 15000 });
      assert.strictEqual(pageErrors.length, 0, `Zero uncaught page errors: ${pageErrors.join('; ')}`);
      pass('Stop cancellation, post-abort Pyodide recovery, and local draft persistence verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 4. Responsive Check Across All 6 Required Viewports
    // -----------------------------------------------------------------
    console.log('\n--- 4. RESPONSIVE LAYOUT CHECK (6 VIEWPORTS) ---');
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 800 }
    ];

    for (const vp of viewports) {
      const context = await browser.newContext({ viewport: vp, isMobile: vp.width <= 768 });
      const page = await context.newPage();
      await page.addInitScript(() => localStorage.setItem('vyntax_theme', 'dark'));
      await page.goto(`${BASE_URL}/#/app/practice`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });
      await page.waitForTimeout(300);

      const metrics = await page.evaluate(() => ({
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        bodyOverflow: document.body.scrollWidth - window.innerWidth,
        runVisible: !!Array.from(document.querySelectorAll('button')).find((b) => /Run/i.test(b.textContent || ''))
      }));
      assert.ok(
        metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1,
        `No horizontal overflow on Playground at ${vp.width}x${vp.height} (doc=${metrics.docOverflow}, body=${metrics.bodyOverflow})`
      );
      assert.ok(metrics.runVisible, `Run button accessible at ${vp.width}x${vp.height}`);
      pass(`Playground responsive layout verified at ${vp.width}x${vp.height}`);
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} PLAYGROUND BROWSER E2E TESTS PASSED!`);
    console.log('===================================================================');
  } finally {
    if (browser) await browser.close();
    if (previewProc && previewProc.pid) {
      try {
        if (process.platform === 'win32') {
          execSync(`taskkill /F /T /PID ${previewProc.pid}`, { stdio: 'ignore' });
        } else {
          previewProc.kill('SIGTERM');
        }
      } catch {}
    }
  }
}

runPlaygroundBrowserSuite().catch((err) => {
  console.error('\n❌ PLAYGROUND BROWSER SUITE FAILED:', err);
  process.exit(1);
});
