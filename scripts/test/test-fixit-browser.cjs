/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 6: Fix-It Lab
 *
 * Tests against production preview build (`vite preview`):
 * 1. New student sees "Unassessed" concepts and honest empty-state banner (NEVER "Solid")
 * 2. Complete 4-step Spot It -> Understand Why -> Fix It -> Prove It journey for STRING_VS_NUMBER
 *    in real browser Pyodide, including wrong-option retry blocking and reload persistence
 * 3. Missing deep-link drill tag renders clean "Repair Drill Unavailable" gate
 * 4. Light theme & 6-viewport responsive layout check
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4189;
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

async function runFixItBrowserSuite() {
  console.log('===================================================================');
  console.log('       VYNTAX PHASE 6: FIX-IT LAB PLAYWRIGHT E2E TEST SUITE        ');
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
    // 1. Empty Student Honest "Unassessed" State & Missing Deep Link
    // -----------------------------------------------------------------
    console.log('\n--- 1. EMPTY STUDENT HONEST UNASSESSED STATE & GATE ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      await page.goto(`${BASE_URL}/#/app/review`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.includes('No Mistakes Recorded Yet'), 'Displays honest empty state');
      assert.ok(bodyText.includes('Unassessed'), 'New concepts are marked Unassessed');
      assert.ok(!bodyText.includes('0/13 Concepts Solid') && !/\nSolid\n/.test(bodyText), 'Does not mark un-attempted concepts Solid');

      await page.goto(`${BASE_URL}/#/app/review?drill=DOES_NOT_EXIST`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: /Repair Drill Unavailable/i }).waitFor({ state: 'visible', timeout: 5000 });
      pass('Honest Unassessed initial state and missing drill gate verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Complete 4-Step Repair Journey (STRING_VS_NUMBER) + Persistence
    // -----------------------------------------------------------------
    console.log('\n--- 2. FULL 4-STEP SPOT -> UNDERSTAND -> FIX -> PROVE JOURNEY ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('fx_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          localStorage.setItem('vyntax_progress_v4', JSON.stringify({
            userId: 'usr_fixit',
            name: 'FixItStudent',
            username: 'fixit',
            activeCourseId: 'python',
            totalXp: 100,
            streak: 1,
            bestStreak: 1,
            completedLessonIds: ['1.1'],
            completedSkillIds: ['py_skill_1_1'],
            skillMastery: { py_skill_1_1: 3 },
            mistakes: [
              {
                id: 'm_str_num_1',
                skillId: 'py_skill_1_1',
                lessonId: '2.4',
                lessonTitle: 'Strings',
                mistakeType: 'STRING_VS_NUMBER',
                explanation: 'Mixed string and int with +',
                userCode: 'points = 99\nprint("Pts: " + points)',
                frequency: 1,
                timestamp: new Date().toISOString(),
                resolved: false
              }
            ],
            activityHistory: []
          }));
          sessionStorage.setItem('fx_init', '1');
        }
      });

      await page.goto(`${BASE_URL}/#/app/review?drill=STRING_VS_NUMBER`, { waitUntil: 'networkidle' });
      await page.getByText(/STEP 1 OF 4/i).waitFor({ state: 'visible', timeout: 10000 });

      // Wrong choice blocks advancing and offers Try Another Choice
      await page.getByRole('radio').first().click();
      await page.getByRole('button', { name: /Confirm Choice/i }).click();
      await page.getByRole('button', { name: /Try Another Choice/i }).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /Try Another Choice/i }).click();

      // Correct choice (opt_2: "Raises a TypeError")
      await page.getByRole('radio').filter({ hasText: /TypeError/i }).click();
      await page.getByRole('button', { name: /Confirm Choice/i }).click();
      await page.getByRole('button', { name: /Continue to Step 2/i }).click();

      // Step 2: Understand Why
      await page.getByText(/STEP 2 OF 4/i).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('radio').filter({ hasText: /str\(points\)/i }).click();
      await page.getByRole('button', { name: /Verify Understanding/i }).click();
      await page.getByRole('button', { name: /Continue to Fix It/i }).click();

      // Step 3: Fix It (runs real Pyodide + verifies fixed _raw_stdout assertion!)
      await page.getByText(/STEP 3 OF 4/i).waitFor({ state: 'visible', timeout: 5000 });
      await setMonacoCode(page, 'level = 5\nprint("Level: " + str(level))');
      await page.getByRole('button', { name: /Check Solution/i }).click();
      await page.getByText(/\[PASS\]/i).waitFor({ state: 'visible', timeout: 30000 });
      await page.getByRole('button', { name: /Continue to Prove It/i }).click();

      // Step 4: Prove It (transfer challenge)
      await page.getByText(/STEP 4 OF 4/i).waitFor({ state: 'visible', timeout: 5000 });
      await setMonacoCode(page, 'items = 3\nprint("Items remaining: " + str(items))');
      await page.getByRole('button', { name: /Check Solution/i }).click();
      await page.getByText(/\[PASS\]/i).waitFor({ state: 'visible', timeout: 15000 });
      await page.getByRole('button', { name: /Complete Concept Repair/i }).click();

      await page.getByText(/Mistake Resolved/i).waitFor({ state: 'visible', timeout: 5000 });
      await page.getByRole('button', { name: /Return to Fix-It Lab/i }).click();

      // Reload cleanly & verify persisted XP (100 -> 150) and resolved status ("Improving")
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      const savedProgress = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}'));
      assert.strictEqual(savedProgress.totalXp, 150, `Resolved mistake awards +50 XP (got ${savedProgress.totalXp})`);
      assert.strictEqual(savedProgress.mistakes[0].resolved, true, 'Mistake marked resolved after Prove It');
      const reviewText = await page.locator('body').innerText();
      assert.ok(reviewText.includes('Improving'), 'Concept advances from Needs practice -> Improving after 1 repair');
      assert.strictEqual(errors.length, 0, `Zero page errors: ${errors.join('; ')}`);
      pass('Complete 4-step Fix-It Lab journey, real Pyodide Step 3 & 4 checks, and persistence verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Light Theme & 6-Viewport Responsive Check
    // -----------------------------------------------------------------
    console.log('\n--- 3. LIGHT THEME & 6-VIEWPORT RESPONSIVE CHECK ---');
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
      await page.addInitScript(() => localStorage.setItem('vyntax_theme', 'light'));
      // Inject light theme safely
      await page.goto(`${BASE_URL}/#/app/review`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(200);
      const metrics = await page.evaluate(() => ({
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        bodyOverflow: document.body.scrollWidth - window.innerWidth
      }));
      assert.ok(metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1, `Overflow at ${vp.width}x${vp.height}: doc=${metrics.docOverflow}, body=${metrics.bodyOverflow}`);
      pass(`Fix-It Lab responsive at ${vp.width}x${vp.height}`);
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} FIX-IT LAB PLAYWRIGHT E2E TESTS PASSED!`);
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

runFixItBrowserSuite().catch((err) => {
  console.error('\n❌ FIX-IT LAB BROWSER SUITE FAILED:', err);
  process.exit(1);
});
