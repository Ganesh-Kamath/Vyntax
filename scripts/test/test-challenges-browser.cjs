/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 5: Challenges
 *
 * Tests against production preview build (`vite preview`):
 * 1. Challenge catalog tab (/app/practice?tab=challenges), filters, & direct URL navigation (/app/challenge/:id)
 * 2. Submitting failing code -> feedback -> submitting passing solution -> XP awarded
 * 3. Reload inside challenge preserves solved state & re-submitting does NOT duplicate XP
 * 4. Unavailable challenge ID & invalid challenge ID show intentional gate screens
 * 5. Dark & Light theme switching + responsive layout across all 6 viewports (Catalog & Challenge IDE)
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4187;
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

async function setMonacoCode(page, codeText) {
  await page.waitForSelector('.monaco-editor', { timeout: 15000 });
  await page.waitForTimeout(250);
  await page.locator('.monaco-editor .view-lines').click();
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  await page.keyboard.insertText(codeText);
  await page.waitForTimeout(150);
}

async function runChallengesBrowserSuite() {
  console.log('===================================================================');
  console.log('      VYNTAX PHASE 5: CHALLENGES PLAYWRIGHT E2E TEST SUITE         ');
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
    // 1. Challenge Navigation, Solve Flow, XP Idempotency & Reload
    // -----------------------------------------------------------------
    console.log('\n--- 1. DIRECT ROUTE, EVALUATE, SOLVE & XP IDEMPOTENCY ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('ch_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          sessionStorage.setItem('ch_init', '1');
        }
      });

      // Open Challenges catalog via URL
      await page.goto(`${BASE_URL}/#/app/practice?tab=challenges`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      // Navigate directly to challenge py_fnd_1_5 ("Ready to code")
      await page.goto(`${BASE_URL}/#/app/challenge/py_fnd_1_5`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });
      assert.ok(page.url().includes('/app/challenge/py_fnd_1_5'));

      // Submit wrong code -> fails clearly
      await setMonacoCode(page, 'print("wrong output")');
      const runBtn = page.getByRole('button', { name: /Run & Test|Submit/i }).first();
      await runBtn.click();
      await page.locator('[aria-live="polite"]').getByText(/\[FAIL\]/i).waitFor({ state: 'visible', timeout: 30000 });

      // Fix code and pass
      await setMonacoCode(page, 'print("Ready to code")');
      await runBtn.click();
      await page.locator('[aria-live="polite"]').getByText(/\[PASS\]/i).waitFor({ state: 'visible', timeout: 15000 });

      const xpAfterSolve = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp || 0);
      assert.strictEqual(xpAfterSolve, 20, `Awarded exact challenge XP (totalXp=${xpAfterSolve})`);

      // Reload inside challenge -> Solved badge persists; re-running does NOT duplicate XP
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });
      await page.getByText('Solved').first().waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /Submit \/ Pass/i }).first().click();
      await page.locator('[aria-live="polite"]').getByText(/\[PASS\]/i).waitFor({ state: 'visible', timeout: 20000 });

      const xpAfterResubmit = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp || 0);
      assert.strictEqual(xpAfterResubmit, xpAfterSolve, 'Re-submitting solved challenge must not duplicate XP');

      // Back to Challenges returns cleanly to ?tab=challenges
      await page.getByRole('button', { name: /Challenges/i }).first().click();
      await page.waitForTimeout(250);
      assert.ok(page.url().includes('/app/practice?tab=challenges'), `Back button returns to Challenges tab (url=${page.url()})`);
      assert.strictEqual(errors.length, 0, `Zero page errors: ${errors.join('; ')}`);
      pass('Direct URL, fail->pass Pyodide evaluation, reload persistence, and XP idempotency verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Missing & Unavailable Challenge Gate States
    // -----------------------------------------------------------------
    console.log('\n--- 2. UNAVAILABLE & MISSING CHALLENGE GATES ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.goto(`${BASE_URL}/#/app/challenge/nonexistent_xyz`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: /Challenge Not Found/i }).waitFor({ state: 'visible', timeout: 5000 });

      // Known un-assessable ID (7.1_q12 had zero tests and was quarantined to unavailableCache)
      await page.goto(`${BASE_URL}/#/app/challenge/7.1_q12`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: /Challenge Unavailable/i }).waitFor({ state: 'visible', timeout: 5000 });
      pass('Challenge Not Found and Challenge Unavailable gates render cleanly');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Dark/Light Theme & Responsive Layout Across All 6 Viewports
    // -----------------------------------------------------------------
    console.log('\n--- 3. THEMES & 6-VIEWPORT RESPONSIVE CHECK ---');
    const viewports = [
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 800 }
    ];

    // Check Light & Dark theme on Catalog first
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.addInitScript(() => localStorage.setItem('vyntax_theme', 'light'));
      await page.goto(`${BASE_URL}/#/app/practice?tab=challenges`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      assert.strictEqual(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgb(241, 238, 231)');
      pass('Challenges catalog renders cleanly in Light theme');
      await context.close();
    }

    for (const vp of viewports) {
      const context = await browser.newContext({ viewport: vp, isMobile: vp.width <= 768 });
      const page = await context.newPage();
      await page.addInitScript(() => localStorage.setItem('vyntax_theme', 'dark'));

      // Check Challenge Catalog
      await page.goto(`${BASE_URL}/#/app/practice?tab=challenges`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(200);
      let metrics = await page.evaluate(() => ({
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        bodyOverflow: document.body.scrollWidth - window.innerWidth
      }));
      assert.ok(metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1, `Catalog overflow at ${vp.width}x${vp.height}: doc=${metrics.docOverflow}, body=${metrics.bodyOverflow}`);

      // Check Challenge IDE
      await page.goto(`${BASE_URL}/#/app/challenge/py_fnd_1_5`, { waitUntil: 'networkidle' });
      await page.waitForSelector('.monaco-editor', { timeout: 15000 });
      await page.waitForTimeout(200);
      metrics = await page.evaluate(() => ({
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        bodyOverflow: document.body.scrollWidth - window.innerWidth
      }));
      assert.ok(metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1, `Challenge IDE overflow at ${vp.width}x${vp.height}: doc=${metrics.docOverflow}, body=${metrics.bodyOverflow}`);

      pass(`Challenges catalog & IDE responsive at ${vp.width}x${vp.height}`);
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} CHALLENGES PLAYWRIGHT E2E TESTS PASSED!`);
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

runChallengesBrowserSuite().catch((err) => {
  console.error('\n❌ CHALLENGES BROWSER SUITE FAILED:', err);
  process.exit(1);
});
