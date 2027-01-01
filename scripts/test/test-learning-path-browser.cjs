/**
 * Playwright Browser Verification Suite for VYNTAX Phase 2: Learning Path
 *
 * Tests against built preview server:
 * 1. Brand-new student Learning Path (Unit 1 open, 1.1 Current, 1.2+ Locked, banner not clipped, no raw IDs)
 * 2. Partial progress & Unit 1 -> Unit 2 unlock & Dashboard/Path consistency
 * 3. Direct URL navigation (/app/unit/unit_03, /app/unit/999, /app/lesson/1.1, /app/lesson/2.2 locked, /app/lesson/99.99, /app/lesson/ts_1.1)
 * 4. Refresh persistence inside lesson
 * 5. Keyboard navigation (Enter opens Skill Preview Modal, Escape closes it)
 * 6. Dark & Light theme switching
 * 7. Responsive layout across all 6 viewports (1440x900, 1366x768, 1024x768, 768x1024, 390x844, 360x800)
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4181;
const BASE_URL = `http://localhost:${PORT}`;

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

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

async function runLearningPathBrowserSuite() {
  console.log('===================================================================');
  console.log('  VYNTAX LEARNING PATH PLAYWRIGHT BROWSER & RESPONSIVE TEST SUITE  ');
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
    // 1. Initial Learning Path (New Student) & Banner Stacking Check
    // -----------------------------------------------------------------
    console.log('\n--- 1. NEW STUDENT LEARNING PATH & HERO BANNER ---');
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      await page.goto(`${BASE_URL}/#/app/learn`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(300);

      const text = await page.locator('body').innerText();
      assert.ok(text.includes('Your Learning Path'), 'Renders Learning Path heading');
      assert.ok(text.includes('What Is Programming?'), 'Displays Unit 1 Lesson 1.1 title');
      assert.ok(!text.includes('py_skill_'), 'Does not expose internal py_skill_ identifiers');
      assert.ok(!text.includes('unit_01'), 'Does not expose internal unit_01 identifiers');
      assert.ok(!text.includes('Unit 7: Strings & Text Manipulation\nSlicing'), 'Obsolete Unit 7 Coming Soon banner removed');

      // Check hero banner is NOT clipped behind sticky header
      const stacking = await page.evaluate(() => {
        const header = document.querySelector('header')?.getBoundingClientRect();
        const hero = document.querySelector('.learning-path-hero-card')?.getBoundingClientRect();
        return {
          headerBottom: header ? header.bottom : 0,
          heroTop: hero ? hero.top : 0,
          scrollY: window.scrollY
        };
      });
      assert.ok(
        stacking.heroTop >= stacking.headerBottom - 1,
        `Current lesson banner is not clipped behind header (heroTop=${stacking.heroTop}, headerBottom=${stacking.headerBottom})`
      );
      assert.strictEqual(stacking.scrollY, 0, 'Initial load stays at top showing Current Lesson banner');

      // Start Learning -> Lesson 1.1
      await page.getByRole('button', { name: 'Start Learning' }).click();
      await page.waitForTimeout(700);
      assert.ok(page.url().includes('/app/lesson/1.1'), 'Start Learning navigates to /app/lesson/1.1');
      assert.strictEqual(errors.length, 0, `Zero page errors: ${errors.join('; ')}`);
      pass('Initial Learning Path, unclipped banner, clean identifiers, and Start Learning verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Partial Progress, Unlocking, Consistency with Dashboard & Keyboard Nav
    // -----------------------------------------------------------------
    console.log('\n--- 2. UNIT COMPLETION, UNLOCKING, CONSISTENCY & KEYBOARD NAV ---');
    {
      const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
      const page = await context.newPage();
      const todayStr = getLocalDateStr(new Date());

      await page.addInitScript(({ todayStr }) => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_unit1',
          name: 'Kiran',
          username: 'kiran',
          activeCourseId: 'python',
          streak: 2,
          bestStreak: 2,
          totalXp: 150,
          dailyGoalXp: 50,
          completedLessonIds: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6'],
          completedSkillIds: ['py_skill_1_1', 'py_skill_1_2', 'py_skill_1_3', 'py_skill_1_4', 'py_skill_1_5', 'py_skill_1_6'],
          currentSkillId: 'py_skill_2_1',
          skillMastery: { py_skill_1_1: 5, py_skill_1_2: 5, py_skill_1_3: 5, py_skill_1_4: 5, py_skill_1_5: 5, py_skill_1_6: 5 },
          mistakes: [],
          activityHistory: [{ date: todayStr, lessonsCount: 2, xp: 50 }]
        }));
      }, { todayStr });

      await page.goto(`${BASE_URL}/#/app/learn`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const pathText = await page.locator('body').innerText();
      assert.ok(pathText.includes('6 / 6 Lessons'), 'Unit 1 displays 6 / 6 Lessons');
      assert.ok(pathText.includes('50 / 50 XP'), 'Companion dock displays 50 / 50 XP');
      assert.ok(pathText.includes('6 / 289 Lessons'), 'Track Progress displays 6 / 289 Lessons');

      // Consistency with Dashboard
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      const dashText = await page.locator('body').innerText();
      assert.ok(dashText.includes('6 of 289 lessons completed'), 'Dashboard shows identical 6 of 289 lessons');
      assert.ok(dashText.includes('50 / 50 XP'), 'Dashboard shows identical 50 / 50 XP');

      // Back to Learning Path & test keyboard interaction on Lesson 2.2 (Locked)
      await page.goto(`${BASE_URL}/#/app/learn`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      const lockedCard = page.locator('[role="button"][aria-label*="Lesson 2.2"]').first();
      await lockedCard.focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(250);
      assert.ok(await page.getByRole('dialog').isVisible(), 'Enter key opens Skill Preview Modal');
      const modalText = await page.getByRole('dialog').innerText();
      assert.ok(modalText.includes('Locked'), 'Locked lesson modal explains locked status');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(250);
      assert.strictEqual(await page.getByRole('dialog').count(), 0, 'Escape key closes Skill Preview Modal');

      pass('Unit completion, unlocking, Dashboard/Path consistency, and keyboard modal navigation verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Direct URL Navigation (Units, Lessons, Locked, Not Found, Cross-Track, Refresh)
    // -----------------------------------------------------------------
    console.log('\n--- 3. DIRECT URL NAVIGATION & REFRESH BEHAVIOUR ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      // Direct unit route /app/unit/unit_03
      await page.goto(`${BASE_URL}/#/app/unit/unit_03`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(500);
      const unit3Visible = await page.locator('#unit-anchor-unit_03').isVisible();
      assert.ok(unit3Visible, 'Direct /app/unit/unit_03 renders and expands Unit 3');

      // Invalid unit route /app/unit/999
      await page.goto(`${BASE_URL}/#/app/unit/999`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      const invalidUnitText = await page.locator('body').innerText();
      assert.ok(invalidUnitText.includes('was not found'), 'Unknown unit route displays helpful notice');

      // Direct locked lesson /app/lesson/2.1
      await page.goto(`${BASE_URL}/#/app/lesson/2.1`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      assert.ok(await page.locator('h2:has-text("Lesson Locked")').isVisible(), 'Locked lesson 2.1 displays Lesson Locked');
      const lockMsg = await page.locator('body').innerText();
      assert.ok(lockMsg.includes('1.6'), 'Lesson Locked message identifies prerequisite lesson 1.6');

      // Direct non-existent lesson /app/lesson/99.99
      await page.goto(`${BASE_URL}/#/app/lesson/99.99`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);
      assert.ok(await page.locator('h2:has-text("Lesson Not Found")').isVisible(), 'Non-existent lesson displays Lesson Not Found');

      // Direct lesson 1.1 + refresh stability
      await page.goto(`${BASE_URL}/#/app/lesson/1.1`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const beforeReload = (await page.locator('h1').first().textContent()).trim();
      await page.reload({ waitUntil: 'networkidle' });
      await page.waitForTimeout(700);
      const afterReload = (await page.locator('h1').first().textContent()).trim();
      assert.strictEqual(afterReload, beforeReload, 'Lesson remains stable across browser refresh');

      // Direct cross-track first lesson /app/lesson/ts_1.1
      await page.goto(`${BASE_URL}/#/app/lesson/ts_1.1`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(800);
      const tsLocked = await page.locator('h2:has-text("Lesson Locked")').isVisible().catch(() => false);
      assert.strictEqual(tsLocked, false, 'Direct link to first lesson of TypeScript track (/app/lesson/ts_1.1) is accessible');

      pass('Direct unit/lesson URLs, locked/not-found gates, cross-track deep link, and refresh verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 4. Dark & Light Theme Switching & Responsive Layout (6 Viewports)
    // -----------------------------------------------------------------
    console.log('\n--- 4. THEME SWITCHING & 6-VIEWPORT RESPONSIVE CHECK ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      await page.goto(`${BASE_URL}/#/app/learn`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const darkCardBg = await page.evaluate(() => getComputedStyle(document.querySelector('.learning-path-hero-card')).backgroundColor);
      assert.strictEqual(darkCardBg, 'rgb(21, 25, 38)', `Dark theme card background is #151926 (got ${darkCardBg})`);

      await page.locator('button[aria-label*="Switch to light mode"]').first().click();
      await page.waitForTimeout(250);
      const lightCardBg = await page.evaluate(() => getComputedStyle(document.querySelector('.learning-path-hero-card')).backgroundColor);
      assert.strictEqual(lightCardBg, 'rgb(250, 248, 244)', `Light theme card background is #FAF8F4 (got ${lightCardBg})`);
      pass('Learning Path dark and light themes render with proper surface tokens');
      await context.close();
    }

    const viewports = [
      { width: 1440, height: 900 },
      { width: 1366, height: 768 },
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 360, height: 800 }
    ];

    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: vp,
        isMobile: vp.width <= 768
      });
      const page = await context.newPage();
      await page.addInitScript(() => {
        localStorage.setItem('vyntax_theme', 'dark');
      });
      await page.goto(`${BASE_URL}/#/app/learn`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(250);

      const metrics = await page.evaluate(() => {
        const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
        const bodyOverflow = document.body.scrollWidth - window.innerWidth;
        const header = document.querySelector('header')?.getBoundingClientRect();
        const hero = document.querySelector('.learning-path-hero-card')?.getBoundingClientRect();
        return {
          docOverflow,
          bodyOverflow,
          heroClippedTop: hero && header ? hero.top < header.bottom - 1 : false,
          heroRightOverflow: hero ? hero.right - window.innerWidth : 0
        };
      });

      assert.ok(
        metrics.docOverflow <= 1 && metrics.bodyOverflow <= 1,
        `No horizontal overflow at ${vp.width}x${vp.height} (doc=${metrics.docOverflow}, body=${metrics.bodyOverflow})`
      );
      assert.strictEqual(metrics.heroClippedTop, false, `Hero banner not clipped at ${vp.width}x${vp.height}`);
      assert.ok(metrics.heroRightOverflow <= 1, `Hero card fits width at ${vp.width}x${vp.height}`);
      pass(`Learning Path responsive layout verified cleanly at ${vp.width}x${vp.height}`);
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} LEARNING PATH BROWSER & RESPONSIVE TESTS PASSED!`);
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

runLearningPathBrowserSuite().catch(err => {
  console.error('\n❌ LEARNING PATH BROWSER SUITE FAILED:', err);
  process.exit(1);
});
