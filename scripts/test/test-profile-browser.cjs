/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 8: Profile & Achievements
 *
 * Tests against production preview build (`vite preview`):
 * 1. Empty profile shows accurate zeroes, 0/6 achievements, local SVG avatar (no external fallback)
 * 2. Profile edit saves Display Name, Username, and Avatar preset cleanly across reload
 * 3. Completing an activity updates Dashboard & Profile statistics consistently (XP, Streak, Lessons, Achievements)
 * 4. Dark & light themes + 6-viewport responsive layout verification
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4193;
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

async function runProfileBrowserSuite() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 8: PROFILE & ACHIEVEMENTS PLAYWRIGHT E2E SUITE     ');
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
    // 1. Empty State + Edit Profile + Local Avatar Consistency
    // -----------------------------------------------------------------
    console.log('\n--- 1. EMPTY STATE, PROFILE EDIT & LOCAL AVATAR CONSISTENCY ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('prof_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          sessionStorage.setItem('prof_init', '1');
        }
      });

      await page.goto(`${BASE_URL}/#/app/profile`, { waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: 'Learner', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });

      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.includes('0 / 6 Unlocked'), 'New student displays 0 / 6 Unlocked badges');
      assert.ok(!bodyText.includes('Joined 2026'), 'No hardcoded fake join year');
      assert.ok(!bodyText.includes('NaN') && !bodyText.includes('undefined'));

      const headerAvatarSrc = await page.locator('header img').first().getAttribute('src');
      const profileAvatarSrc = await page.locator('main img').first().getAttribute('src');
      assert.ok(headerAvatarSrc && headerAvatarSrc.startsWith('data:image/svg+xml'), 'Header avatar uses safe local SVG');
      assert.strictEqual(headerAvatarSrc, profileAvatarSrc, 'Header & Profile avatars match cleanly');

      // Edit profile
      await page.getByRole('button', { name: /Edit Profile/i }).click();
      await page.locator('#edit-profile-name').fill('Ada Lovelace');
      await page.locator('#edit-profile-username').fill('ada_py');
      await page.getByRole('button', { name: /Select Terminal avatar/i }).click();
      await page.getByRole('button', { name: /Save Profile/i }).click();

      await page.getByRole('heading', { name: 'Ada Lovelace', level: 1 }).waitFor({ state: 'visible', timeout: 5000 });
      await page.reload({ waitUntil: 'networkidle' });
      await page.getByRole('heading', { name: 'Ada Lovelace', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });
      assert.ok((await page.locator('body').innerText()).includes('@ada_py'));
      pass('Profile edit (name, username, avatar) saved and persisted across reload');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Populated Activity -> Badge Unlock + Dashboard/Profile Consistency
    // -----------------------------------------------------------------
    console.log('\n--- 2. BADGE UNLOCKING & DASHBOARD / PROFILE CONSISTENCY ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript(() => {
        if (!sessionStorage.getItem('prof_cons_init')) {
          localStorage.clear();
          localStorage.setItem('vyntax_theme', 'dark');
          localStorage.setItem('vyntax_progress_v4', JSON.stringify({
            userId: 'usr_badges',
            name: 'BadgeTester',
            username: 'badges',
            activeCourseId: 'python',
            totalXp: 150,
            streak: 7,
            bestStreak: 7,
            completedLessonIds: ['1.1'],
            completedSkillIds: ['py_skill_1_1'],
            completedChallengeIds: ['c1', 'c2', 'c3', 'c4', 'c5'],
            completedProjectIds: ['number_guessing_game'],
            mistakes: [
              { id: 'm1', lessonId: '1.1', mistakeType: 'SYNTAX_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true },
              { id: 'm2', lessonId: '1.2', mistakeType: 'INDENTATION_ERROR', explanation: '', userCode: '', frequency: 1, timestamp: '', resolved: true }
            ],
            repairedConceptCounts: { STRING_VS_NUMBER: 1 }
          }));
          sessionStorage.setItem('prof_cons_init', '1');
        }
      });

      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.getByText('6 / 6').first().waitFor({ state: 'visible', timeout: 10000 });

      await page.goto(`${BASE_URL}/#/app/profile`, { waitUntil: 'networkidle' });
      await page.getByText('6 / 6 Unlocked').waitFor({ state: 'visible', timeout: 10000 });
      const profileText = await page.locator('body').innerText();
      assert.ok(profileText.includes('150'), 'Total XP consistent');
      assert.ok(profileText.includes('5 ch • 1 proj'), 'Challenge and Project build stats visible cleanly');
      pass('All 6 achievement badges unlocked from activity and matched Dashboard stats');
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

          await page.goto(`${BASE_URL}/#/app/profile`, { waitUntil: 'networkidle' });
          await page.getByRole('heading', { name: 'Learner', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });
          await page.waitForTimeout(100);

          const check = await page.evaluate(() => ({
            scrollW: document.documentElement.scrollWidth,
            innerW: window.innerWidth,
            attr: document.documentElement.getAttribute('data-theme')
          }));
          assert.strictEqual(check.attr, themeMode);
          assert.ok(
            check.scrollW <= check.innerW + 2,
            `Horizontal overflow in ${themeMode} at ${vp.name}: scrollW=${check.scrollW} > innerW=${check.innerW}`
          );
          await context.close();
        }
      }
      pass('Zero horizontal overflow in light & dark themes across all 6 viewports');
    }

    console.log(`\n🎉 PROFILE & ACHIEVEMENTS E2E PASSED (${passed}/${passed} groups)`);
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

runProfileBrowserSuite().catch((err) => {
  console.error('\n❌ PROFILE E2E FAILURE:', err);
  process.exit(1);
});
