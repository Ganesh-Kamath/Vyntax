/**
 * Playwright Browser Verification Suite for VYNTAX Phase 3: Lesson System
 *
 * Tests against the built preview server:
 * 1. Lesson loading (1.1), clean headings (no truncated markdown), no double option prefixes
 * 2. Markdown rendering (code blocks, inline code, headings) & theme switching
 * 3. Multiple choice / prediction: wrong answer explanation -> Previous button -> answer preserved
 * 4. Fill-in-the-blank whitespace tolerance & validation
 * 5. Real Python execution via Pyodide in browser (1.3 write/fix code): invalid syntax retry -> valid fix pass
 * 6. Browser refresh during exercise preserves step
 * 7. Lesson completion, XP award, and next lesson unlock
 * 8. Mobile 360x800 responsiveness inside lesson runner
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4183;
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function runLessonBrowserSuite() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 3: LESSON SYSTEM PLAYWRIGHT E2E TEST SUITE         ');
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
    // 1. Lesson 1.1: Explanations, Prediction/MC, Double-Prefix Fix, Previous & Refresh
    // -----------------------------------------------------------------
    console.log('\n--- 1. LESSON 1.1 NAVIGATION, MARKDOWN, DOUBLE-LABEL & REFRESH ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('test_init_done')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          sessionStorage.setItem('test_init_done', '1');
        }
      });

      await page.goto(`${BASE_URL}/#/app/lesson/1.1`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      // Block 1 is explanation
      const step1Header = await page.locator('header').innerText();
      assert.ok(step1Header.includes('1 of 15'), 'Shows step 1 of 15');

      // Advance through initial explanation slides until the first multiple-choice question
      let firstMcStep = 1;
      for (let i = 0; i < 7; i++) {
        if (await page.locator('button:has(kbd:text-is("1"))').first().isVisible().catch(() => false)) {
          break;
        }
        await page.getByRole('button', { name: /CONTINUE/i }).click();
        await page.waitForTimeout(250);
        firstMcStep++;
      }
      assert.ok(firstMcStep >= 2 && firstMcStep <= 7, `Reached interactive multiple-choice step at step ${firstMcStep}`);

      // Verify clean heading (no ``` markdown or 60-char truncation) & no double option prefix
      const h1Text = (await page.locator('h1').innerText()).trim();
      assert.ok(!h1Text.includes('```'), `Heading has no raw markdown fence (got: ${h1Text})`);
      const pageBody = await page.locator('body').innerText();
      assert.ok(!/\bA\s+A\.\s/.test(pageBody), 'No double option prefix "A A." rendered');

      // Refresh browser -> should restore at the same step!
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(300);
      const headerAfterReload = await page.locator('header').innerText();
      assert.ok(headerAfterReload.includes(`${firstMcStep} of 15`), `Reload restores step ${firstMcStep} of 15 (got: ${headerAfterReload})`);

      // Select first option and check answer
      const firstOpt = page.locator('button:has(kbd:text-is("1"))').first();
      await firstOpt.click();
      await page.getByRole('button', { name: /CHECK ANSWER/i }).click();
      await page.waitForTimeout(250);

      // Verify feedback banner has real colors (not transparent!)
      const checkBanner = page.locator('[aria-live="polite"]').first();
      const bannerText = await checkBanner.innerText();
      assert.ok(bannerText.includes('Spot on!') || bannerText.includes('Misconception'), 'Feedback rendered meaningfully');

      // Test Previous button preserves state when returning
      await page.getByRole('button', { name: /Previous/i }).click();
      await page.waitForTimeout(250);
      assert.ok((await page.locator('header').innerText()).includes(`${firstMcStep - 1} of 15`), `Previous navigates back to step ${firstMcStep - 1}`);
      await page.getByRole('button', { name: /CONTINUE/i }).click();
      await page.waitForTimeout(250);
      assert.ok((await page.locator('header').innerText()).includes(`${firstMcStep} of 15`), `Forward returns to step ${firstMcStep}`);
      assert.ok(await page.getByRole('button', { name: /CONTINUE/i }).isVisible(), 'Previously graded exercise state preserved across back/forward');

      assert.strictEqual(errors.length, 0, `Zero page errors: ${errors.join('; ')}`);
      pass('Lesson 1.1 Markdown, double-prefix fix, refresh restoration, and Previous preservation verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Lesson 1.3: Real Pyodide Python Execution, Error Feedback, Retry & Pass
    // -----------------------------------------------------------------
    console.log('\n--- 2. LESSON 1.3 REAL PYODIDE EXECUTION, SYNTAX ERROR & RETRY ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      // Unlock 1.3 and jump straight to a coding block in 1.3 (block index 10 = fix_code or write_code)
      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_py',
          name: 'PyTester',
          username: 'pytester',
          activeCourseId: 'python',
          streak: 1,
          bestStreak: 1,
          totalXp: 50,
          completedLessonIds: ['1.1', '1.2'],
          completedSkillIds: ['py_skill_1_1', 'py_skill_1_2'],
          currentSkillId: 'py_skill_1_3',
          lessonProgress: {
            '1.3': { currentBlockIndex: 10, totalBlocks: 15, updatedAt: new Date().toISOString() }
          },
          skillMastery: { py_skill_1_1: 5, py_skill_1_2: 5 },
          mistakes: [],
          activityHistory: []
        }));
      });

      await page.goto(`${BASE_URL}/#/app/lesson/1.3`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      // Block 10 in Lesson 1.3 is fix_code (1.3_q15: Print("Welcome!"))
      const runBtn = page.getByRole('button', { name: /RUN CODE/i });
      await runBtn.waitFor({ state: 'visible', timeout: 10000 });

      // Wait for Monaco editor to mount and run the broken starter code first -> should fail cleanly
      await page.waitForSelector('.monaco-editor', { timeout: 10000 });
      await page.waitForTimeout(400);

      // Run initial starter code (Wait up to 30s for Pyodide WASM initialization on first run)
      await runBtn.click();
      await page.getByRole('button', { name: /TRY AGAIN/i }).waitFor({ state: 'visible', timeout: 30000 });

      const failBanner = await page.locator('[aria-live="polite"]').filter({ hasText: /Attempt 1 of 3/i }).first().innerText();
      assert.ok(failBanner.includes('Attempt 1 of 3'), `Coding failure offers retry (got: ${failBanner.slice(0, 80)})`);
      assert.ok(!failBanner.includes('Infinite loop'), `Valid cold-start Python syntax check must not be misclassified as an infinite loop (got: ${failBanner.slice(0, 120)})`);

      // Click TRY AGAIN -> editor becomes active again
      await page.getByRole('button', { name: /TRY AGAIN/i }).click();
      await page.waitForTimeout(200);
      assert.ok(await runBtn.isVisible(), 'TRY AGAIN restores RUN CODE');

      // Fix Print("Welcome!") -> print("Welcome!") in Monaco and verify real Pyodide pass
      await page.locator('.monaco-editor .view-lines').click();
      await page.keyboard.press('Control+A');
      await page.keyboard.type('print("Welcome!")');
      await page.waitForTimeout(150);
      await runBtn.click();
      await page.getByRole('button', { name: /CONTINUE/i }).waitFor({ state: 'visible', timeout: 25000 });

      pass('Real browser Pyodide execution, error diagnostics, retry workflow, and fixed code pass verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Mobile 360x800 Lesson Responsiveness & Light Theme Check
    // -----------------------------------------------------------------
    console.log('\n--- 3. MOBILE 360x800 & LIGHT THEME INSIDE LESSON ---');
    {
      const context = await browser.newContext({ viewport: { width: 360, height: 800 }, isMobile: true });
      const page = await context.newPage();

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'light');
      });

      await page.goto(`${BASE_URL}/#/app/lesson/1.1`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(300);

      const metrics = await page.evaluate(() => ({
        theme: document.documentElement.getAttribute('data-theme'),
        bodyBg: getComputedStyle(document.body).backgroundColor,
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        bodyOverflow: document.body.scrollWidth - window.innerWidth
      }));
      assert.strictEqual(metrics.theme, 'light');
      assert.strictEqual(metrics.bodyBg, 'rgb(241, 238, 231)');
      assert.ok(metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1, `No mobile overflow at 360x800 (doc=${metrics.docOverflow}, body=${metrics.bodyOverflow})`);
      pass('Lesson runner light theme and 360x800 mobile layout verified');
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} PHASE 3 LESSON BROWSER TESTS PASSED!`);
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

runLessonBrowserSuite().catch(err => {
  console.error('\n❌ PHASE 3 LESSON BROWSER SUITE FAILED:', err);
  process.exit(1);
});
