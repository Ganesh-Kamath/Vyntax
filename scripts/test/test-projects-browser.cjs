/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 7: Projects
 *
 * Tests against production preview build (`vite preview`):
 * 1. Direct route /app/projects opens Projects tab directly without extra clicks
 * 2. Invalid project route /app/projects/does_not_exist displays Project Not Found gate
 * 3. Direct project route /app/projects/number_guessing_game loads brief & editor directly
 * 4. Honest completion gating: button stays disabled until non-starter code executes cleanly AND all self-assessment checkboxes are checked
 * 5. Real Python interactive input() works in Project Workspace, completion awards XP once and persists across reload as Built
 * 6. Dark & light themes + 6-viewport responsive layout verification
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4191;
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

async function runProjectsBrowserSuite() {
  console.log('===================================================================');
  console.log('        VYNTAX PHASE 7: PROJECTS PLAYWRIGHT E2E TEST SUITE         ');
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
    // 1. Direct /app/projects route + Invalid ID Gate
    // -----------------------------------------------------------------
    console.log('\n--- 1. DIRECT ROUTE & INVALID PROJECT GATE ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      await page.goto(`${BASE_URL}/#/app/projects`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: 'Number Guessing Game', exact: true }).waitFor({ state: 'visible', timeout: 8000 });
      pass('/app/projects opens Projects grid directly');

      await page.goto(`${BASE_URL}/#/app/projects/non_existent_proj_99`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: /Project Not Found/i }).waitFor({ state: 'visible', timeout: 8000 });
      await page.getByRole('button', { name: /Return to Projects/i }).click();
      await page.getByRole('heading', { name: 'Number Guessing Game', exact: true }).waitFor({ state: 'visible', timeout: 8000 });
      pass('Invalid project ID displays Project Not Found gate and returns cleanly');

      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Completion Gating, Interactive input(), Execution, Persistence
    // -----------------------------------------------------------------
    console.log('\n--- 2. PROJECT WORKSPACE GATING, INTERACTIVE STDIN & PERSISTENCE ---');
    {
      const context = await browser.newContext({ viewport: { width: 1366, height: 820 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('proj_e2e_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          localStorage.setItem('vyntax_progress_v4', JSON.stringify({
            userId: 'usr_proj_e2e',
            name: 'ProjectBuilder',
            username: 'builder',
            activeCourseId: 'python',
            totalXp: 50,
            streak: 1,
            bestStreak: 1,
            completedLessonIds: ['1.1'],
            completedSkillIds: ['py_skill_1_1'],
            completedProjectIds: []
          }));
          sessionStorage.setItem('proj_e2e_init', 'true');
        }
      });

      await page.goto(`${BASE_URL}/#/app/projects/number_guessing_game`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: 'Number Guessing Game', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });
      await page.getByText(/Python Ready/i).waitFor({ state: 'visible', timeout: 30000 });

      // Gate check: completion button must start disabled
      const completeBtn = page.locator('header button[aria-label*="Complete Project"], header button:has-text("Verify to Complete")');
      assert.strictEqual(await completeBtn.isDisabled(), true, 'Completion must start disabled on untouched starter code');

      // Check all self-assessment boxes — must STILL remain disabled without a verified clean run
      const checkboxes = page.locator('input[type="checkbox"]');
      const cbCount = await checkboxes.count();
      assert.ok(cbCount >= 3, 'Project displays requirement self-assessment checkboxes');
      for (let i = 0; i < cbCount; i++) {
        await checkboxes.nth(i).check();
      }
      assert.strictEqual(await completeBtn.isDisabled(), true, 'Completion stays disabled even with checklist checked until code runs cleanly');
      pass('Honest completion gating blocks marking built before execution');

      // Write broken code first -> error shown & still disabled
      await setMonacoCode(page, 'if True\n    print("bad")');
      await page.getByRole('button', { name: /RUN CODE/i }).click();
      try {
        await page.locator('.project-workspace-terminal').getByText(/Error|SyntaxError/i).waitFor({ state: 'visible', timeout: 15000 });
      } catch (e) {
        console.log('DEBUG terminal text:', await page.locator('.project-workspace-terminal').innerText());
        console.log('DEBUG editor value:', await page.evaluate(() => localStorage.getItem('vyntax_project_code_number_guessing_game')));
        throw e;
      }
      assert.strictEqual(await completeBtn.isDisabled(), true, 'Syntax error does not unlock completion');

      // Write real interactive Python code using input()
      await setMonacoCode(page, 'guess = input("Guess 1-10: ")\nprint("Picked:", guess)');
      await page.getByRole('button', { name: /RUN CODE/i }).click();
      const stdinField = page.locator('#project-stdin-input');
      await stdinField.waitFor({ state: 'visible', timeout: 25000 });
      await stdinField.fill('7');
      await page.getByRole('button', { name: /Submit Input/i }).click();
      await page.locator('.project-workspace-terminal').getByText('Picked: 7').waitFor({ state: 'visible', timeout: 15000 });

      // Now completion button unlocks
      const readyBtn = page.getByRole('button', { name: /Mark as Built \(\+100 XP\)/i });
      await readyBtn.waitFor({ state: 'visible', timeout: 5000 });
      assert.strictEqual(await readyBtn.isDisabled(), false);
      await readyBtn.click();

      await page.locator('header button:has-text("Built")').waitFor({ state: 'visible', timeout: 5000 });
      pass('Interactive Python input(), clean run verification, and project completion (+100 XP) succeeded');

      // Reload & verify persistence + Built badge on /app/projects
      await page.reload({ waitUntil: 'networkidle' });
      await page.locator('header button:has-text("Built")').waitFor({ state: 'visible', timeout: 10000 });
      const storedXp = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp);
      assert.strictEqual(storedXp, 150, `Expected 150 XP after +100 project completion, got ${storedXp}`);

      await page.getByRole('button', { name: /All Projects/i }).click();
      await page.getByRole('heading', { name: 'Number Guessing Game', exact: true }).waitFor({ state: 'visible', timeout: 8000 });
      const builtBadges = await page.getByText('Built', { exact: true }).count();
      assert.ok(builtBadges >= 1, 'Completed project displays Built badge in Projects grid');
      assert.strictEqual(errors.length, 0, `Unexpected runtime errors: ${errors.join('; ')}`);
      pass('Project Built status and XP persisted across reload and synced to Projects grid');

      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Light & Dark Theme + 6-Viewport Responsive Layout Verification
    // -----------------------------------------------------------------
    console.log('\n--- 3. THEME & 6-VIEWPORT RESPONSIVE AUDIT ---');
    {
      const viewports = [
        { name: '1440x900', width: 1440, height: 900 },
        { name: '1366x768', width: 1366, height: 768 },
        { name: '1024x768', width: 1024, height: 768 },
        { name: '768x1024', width: 768, height: 1024 },
        { name: '390x844', width: 390, height: 844 },
        { name: '360x800', width: 360, height: 800 }
      ];

      for (const themeMode of ['light', 'dark']) {
        for (const vp of viewports) {
          const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
          const page = await context.newPage();
          await page.addInitScript((t) => {
            localStorage.clear();
            localStorage.setItem('vyntax_theme', t);
          }, themeMode);

          await page.goto(`${BASE_URL}/#/app/projects/number_guessing_game`, { waitUntil: 'networkidle' });
          await page.getByRole('heading', { name: 'Number Guessing Game', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });
          await page.waitForTimeout(150);

          const overflow = await page.evaluate(() => ({
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            attr: document.documentElement.getAttribute('data-theme')
          }));
          assert.strictEqual(overflow.attr, themeMode, `Expected data-theme=${themeMode}`);
          assert.ok(
            overflow.scrollW <= overflow.innerW + 2,
            `Horizontal overflow in ${themeMode} at ${vp.name}: scrollW=${overflow.scrollW} > innerW=${overflow.innerW}`
          );
          await context.close();
        }
      }
      pass('Zero horizontal overflow in both light & dark themes across all 6 viewports');
    }

    console.log(`\n🎉 PROJECT E2E VERIFICATION PASSED (${passed}/${passed} groups)`);
  } finally {
    if (browser) await browser.close();
    if (previewProc.pid) {
      if (process.platform === 'win32') {
        try { execSync(`taskkill /F /T /PID ${previewProc.pid}`, { stdio: 'ignore' }); } catch {}
      } else {
        previewProc.kill('SIGTERM');
      }
    }
  }
}

runProjectsBrowserSuite().catch((err) => {
  console.error('\n❌ PROJECT E2E FAILURE:', err);
  process.exit(1);
});
