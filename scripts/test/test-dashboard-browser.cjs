/**
 * Playwright Browser Verification Suite for VYNTAX Phase 1: Student Dashboard
 *
 * Tests in a real headless Chromium browser against the built/previewed app:
 * 1. Brand-new student dashboard (welcome, 0% daily goal ring, 0 streak, Start Learning -> 1.1)
 * 2. Existing student with resumed incomplete lesson (Continue Learning -> 1.2 at saved step)
 * 3. Completed unit & all-lessons-completed states
 * 4. Daily goal interactivity & consistency with ProfileView
 * 5. Streak lost state & corrupted profile resilience (no NaN / undefined / console errors)
 * 6. Dashboard navigation actions (Learning Path, Challenges tab, Projects tab, Achievements, Profile)
 * 7. Dark & Light theme switching (verifying computed surface & text colors)
 * 8. Responsive layout across all 6 viewports (1440x900, 1366x768, 1024x768, 768x1024, 390x844, 360x800)
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const tsLessonsMap = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src/curriculum/typescript/selectedLessons.json'), 'utf8')
);
const PORT = 4179;
const BASE_URL = `http://localhost:${PORT}`;

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date, delta) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  copy.setDate(copy.getDate() + delta);
  return copy;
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

async function runDashboardBrowserSuite() {
  console.log('===================================================================');
  console.log('   VYNTAX DASHBOARD PLAYWRIGHT BROWSER & RESPONSIVE TEST SUITE     ');
  console.log('===================================================================');

  const previewProc = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: 'pipe', shell: process.platform === 'win32' }
  );

  let serverLogs = '';
  previewProc.stdout.on('data', d => { serverLogs += d.toString(); });
  previewProc.stderr.on('data', d => { serverLogs += d.toString(); });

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
    // 1. Brand-new student dashboard & Start Learning CTA
    // -----------------------------------------------------------------
    console.log('\n--- 1. BRAND-NEW STUDENT DASHBOARD ---');
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));
      page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });

      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
      });

      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.includes('Learner'), 'Displays default Learner name');
      assert.ok(bodyText.includes('0%'), 'Daily goal shows 0%');
      assert.ok(bodyText.includes('0 / 50 XP'), 'Daily goal shows 0 / 50 XP');
      assert.ok(bodyText.includes('0-Day Streak'), 'Shows 0-Day Streak');
      assert.ok(!bodyText.includes('NaN') && !bodyText.includes('undefined') && !bodyText.includes('Invalid Date'), 'No NaN/undefined/Invalid Date');

      // Verify 0% SVG ring hides progress arc (only track circle rendered)
      const ringCircles = await page.locator('[aria-label*="Daily XP goal"] svg circle').count();
      assert.strictEqual(ringCircles, 1, '0% Daily Goal Ring hides progress arc so 0% appears visually as zero');

      const startBtn = page.locator('button:has-text("Start Learning")').first();
      assert.ok(await startBtn.isVisible(), 'Start Learning CTA visible for brand-new student');
      await startBtn.click();
      await page.waitForTimeout(800);
      assert.ok(page.url().includes('/app/lesson/1.1'), `Start Learning navigates to /app/lesson/1.1 (got ${page.url()})`);
      assert.strictEqual(errors.length, 0, `Zero console/page errors: ${errors.join('; ')}`);
      pass('New student dashboard renders clean starting state and Start Learning opens Lesson 1.1');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2. Existing Student: Resumed Lesson, Daily Goal Target Sync, Navigation
    // -----------------------------------------------------------------
    console.log('\n--- 2. EXISTING STUDENT, RESUME, DAILY GOAL & NAVIGATION ---');
    {
      const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
      const page = await context.newPage();
      const todayStr = getLocalDateStr(new Date());
      const yesterdayStr = getLocalDateStr(addDays(new Date(), -1));

      await page.addInitScript(({ todayStr, yesterdayStr }) => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        const state = {
          userId: 'usr_aria',
          name: 'Aria Patel',
          username: 'ariap',
          avatarUrl: '',
          activeCourseId: 'python',
          streak: 4,
          bestStreak: 6,
          level: 2,
          totalXp: 120,
          energy: 5,
          maxEnergy: 5,
          dailyGoalXp: 50,
          dailyGoalEarnedXp: 0,
          completedSkillIds: ['py_skill_1_1'],
          currentSkillId: 'py_skill_1_2',
          completedLessonIds: ['1.1'],
          completedChallengeIds: ['py_ch_test_1'],
          lastVisitedLessonId: '1.2',
          lessonProgress: {
            '1.2': { currentBlockIndex: 3, totalBlocks: 10, updatedAt: new Date().toISOString() }
          },
          skillMastery: { py_skill_1_1: 5 },
          mistakes: [],
          dailyGoal: { lessonsTarget: 2, lessonsCompleted: 0, xpTarget: 50, xpEarned: 0 },
          activityHistory: [
            { date: yesterdayStr, lessonsCount: 1, xp: 40 },
            { date: todayStr, lessonsCount: 0, xp: 25 }
          ],
          freezeInventory: 1,
          freezeRepairsProgress: 0,
          freezeUsedDates: [],
          streakRescuePending: false,
          achievements: [
            { id: 'first_code', title: 'First Output', description: 'Run code', icon: 'Terminal', unlocked: true, progress: 1, maxProgress: 1 }
          ]
        };
        localStorage.setItem('vyntax_progress_v4', JSON.stringify(state));
      }, { todayStr, yesterdayStr });

      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.includes('Aria'), 'Displays student first name Aria');
      assert.ok(bodyText.includes('25 / 50 XP'), 'Displays today XP 25 / 50 XP');
      assert.ok(bodyText.includes('0 / 2 lessons'), 'Lessons today accurately shows 0 when today XP came from challenge');
      assert.ok(bodyText.includes('Step 4 of 10'), 'Displays resumed lesson step progress (Step 4 of 10)');
      assert.ok(bodyText.includes('BEST: 6D'), 'Displays best streak');
      assert.ok(bodyText.includes('ACTIVE TODAY'), 'Displays today active status');

      // Interactive Daily Goal target change: click 30 XP
      await page.locator('button:has-text("30 XP")').click();
      await page.waitForTimeout(200);
      const updatedBody = await page.locator('body').innerText();
      assert.ok(updatedBody.includes('25 / 30 XP'), 'Daily goal target updates to 25 / 30 XP immediately');

      // Verify ProfileView shows the exact same Daily Goal & XP
      await page.locator('button:has-text("Profile & Settings")').click();
      await page.waitForTimeout(600);
      const profileText = await page.locator('body').innerText();
      assert.ok(profileText.includes('120'), 'Profile shows matching 120 Total XP');
      assert.ok(profileText.includes('25 / 30 XP'), 'Profile shows matching 25 / 30 XP daily goal');

      // Navigate back to Dashboard and test View All Challenges
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("View All Challenges")').click();
      await page.waitForTimeout(600);
      assert.ok(page.url().includes('/app/practice?tab=challenges'), 'Navigates to challenges route');
      const challengesVisible = await page.locator('button:has-text("Open Challenge"), input[placeholder*="Search by title"]').first().isVisible().catch(() => false);
      assert.ok(challengesVisible, 'Challenges tab actually opened directly');

      // Navigate back to Dashboard and test View Projects
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("View Projects")').click();
      await page.waitForTimeout(600);
      assert.ok(page.url().includes('/app/projects'), 'Navigates to projects route');
      const projectsVisible = await page.locator('input[placeholder*="Search projects"]').isVisible().catch(() => false);
      assert.ok(projectsVisible, 'Projects tab actually opened directly');

      // Navigate back to Dashboard and test Achievements
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'Achievements', exact: true }).click();
      await page.waitForTimeout(600);
      assert.ok(await page.locator('#achievements').isVisible(), 'Achievements section visible after clicking Achievements');

      // Navigate back to Dashboard and test View Learning Path
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: 'View Learning Path', exact: true }).click();
      await page.waitForTimeout(600);
      assert.ok(page.url().includes('/app/learn'), `View Learning Path navigates to /app/learn (got ${page.url()})`);

      // Navigate back to Dashboard and test Continue Learning -> resumes Lesson 1.2
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.locator('button:has-text("Continue Learning")').click();
      await page.waitForTimeout(800);
      assert.ok(page.url().includes('/app/lesson/1.2'), `Continue Learning opens Lesson 1.2 (got ${page.url()})`);
      pass('Existing student dashboard, daily goal sync, navigation routes, and Continue Learning verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 2B. Completed All Available Lessons State
    // -----------------------------------------------------------------
    console.log('\n--- 2B. COMPLETED ALL AVAILABLE LESSONS STATE ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const allTsLessonIds = Object.keys(tsLessonsMap);
      const todayStr = getLocalDateStr(new Date());

      await page.addInitScript(({ allTsLessonIds, todayStr }) => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_finisher',
          name: 'Samira',
          username: 'samira',
          activeCourseId: 'typescript',
          streak: 10,
          bestStreak: 10,
          totalXp: 2400,
          completedLessonIds: allTsLessonIds,
          completedSkillIds: [],
          mistakes: [],
          activityHistory: [{ date: todayStr, lessonsCount: 2, xp: 60 }]
        }));
      }, { allTsLessonIds, todayStr });

      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const bodyText = await page.locator('body').innerText();
      assert.ok(bodyText.includes('Track completed') || bodyText.includes('Course Complete'), 'Displays Track/Course Completed state');
      assert.ok(bodyText.includes('100% COMPLETED'), 'Shows 100% track completion');
      const playgroundBtn = page.getByRole('button', { name: 'Open Playground' });
      assert.ok(await playgroundBtn.isVisible(), 'Open Playground CTA shown when all lessons are complete');
      await playgroundBtn.click();
      await page.waitForTimeout(500);
      assert.ok(page.url().includes('/app/practice'), 'Open Playground navigates to /app/practice');
      pass('All-lessons-completed dashboard state verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 3. Corrupted Data, Lost Streak & Theme Switching (Dark & Light)
    // -----------------------------------------------------------------
    console.log('\n--- 3. THEME SWITCHING, LOST STREAK & CORRUPTED DATA ---');
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', err => errors.push(err.message));

      const fiveDaysAgo = getLocalDateStr(addDays(new Date(), -5));
      await page.addInitScript(({ fiveDaysAgo }) => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_corrupt',
          name: null,
          username: '',
          totalXp: 'not-a-number',
          streak: 8,
          bestStreak: 8,
          freezeInventory: 0,
          completedLessonIds: ['1.1'],
          completedSkillIds: ['py_skill_1_1'],
          mistakes: null,
          activityHistory: [{ date: fiveDaysAgo, lessonsCount: 1, xp: 25 }]
        }));
      }, { fiveDaysAgo });

      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');

      const text = await page.locator('body').innerText();
      assert.ok(text.includes('Learner'), 'Null name falls back safely to Learner');
      assert.ok(text.includes('0-Day Streak'), 'Missed 5 days without freeze resets streak to 0');
      assert.ok(text.includes('BEST: 8D'), 'Best streak 8 preserved');
      assert.ok(text.includes('STREAK RESET'), 'Lost streak displays STREAK RESET status');
      assert.ok(!text.includes('NaN') && !text.includes('undefined'), 'No NaN/undefined rendered');

      // Dark theme check
      const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      assert.strictEqual(darkBg, 'rgb(16, 19, 28)', `Dark theme body background is #10131C (got ${darkBg})`);

      // Toggle to Light theme via HUD button
      const themeBtn = page.locator('button[aria-label*="Switch to light mode"]').first();
      await themeBtn.click();
      await page.waitForTimeout(300);

      const lightAttr = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
      const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const cardBg = await page.evaluate(() => {
        const hero = document.querySelector('.dashboard-hero-banner');
        return hero ? getComputedStyle(hero).backgroundColor : '';
      });
      assert.strictEqual(lightAttr, 'light', 'Document theme attribute switched to light');
      assert.strictEqual(lightBg, 'rgb(241, 238, 231)', `Light theme body background is #F1EEE7 (got ${lightBg})`);
      assert.strictEqual(cardBg, 'rgb(250, 248, 244)', `Light theme card surface is #FAF8F4, not dark mode (got ${cardBg})`);
      assert.strictEqual(errors.length, 0, `Zero page errors on corrupted input: ${errors.join('; ')}`);
      pass('Corrupted data, lost streak, and Dark/Light theme switching verified');
      await context.close();
    }

    // -----------------------------------------------------------------
    // 4. Responsive Layout Across All 6 Viewports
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
      const context = await browser.newContext({
        viewport: vp,
        isMobile: vp.width <= 768
      });
      const page = await context.newPage();
      await page.addInitScript(() => {
        localStorage.setItem('vyntax_theme', 'dark');
      });
      await page.goto(`${BASE_URL}/#/app/dashboard`, { waitUntil: 'networkidle' });
      await page.waitForSelector('h1');
      await page.waitForTimeout(300);

      const layoutMetrics = await page.evaluate(() => {
        const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
        const bodyOverflow = document.body.scrollWidth - window.innerWidth;
        const hero = document.querySelector('.dashboard-hero-banner');
        const heroRect = hero ? hero.getBoundingClientRect() : null;
        const buttons = Array.from(document.querySelectorAll('.dashboard-container button'));
        const clippedButtons = buttons.filter(b => {
          const r = b.getBoundingClientRect();
          return r.width > 0 && (r.right > window.innerWidth + 2 || r.left < -2);
        }).length;
        return {
          innerWidth: window.innerWidth,
          docOverflow,
          bodyOverflow,
          heroRightOverflow: heroRect ? heroRect.right - window.innerWidth : 0,
          clippedButtons
        };
      });

      assert.ok(
        layoutMetrics.docOverflow <= 1 && layoutMetrics.bodyOverflow <= 1,
        `No horizontal overflow at ${vp.width}x${vp.height} (docOverflow=${layoutMetrics.docOverflow}, bodyOverflow=${layoutMetrics.bodyOverflow})`
      );
      assert.ok(
        layoutMetrics.heroRightOverflow <= 1,
        `Hero banner fits within viewport at ${vp.width}x${vp.height}`
      );
      assert.strictEqual(
        layoutMetrics.clippedButtons,
        0,
        `No clipped buttons at ${vp.width}x${vp.height}`
      );

      if (vp.width <= 768) {
        const bottomNavVisible = await page.locator('.codon-bottom-nav').isVisible();
        assert.ok(bottomNavVisible, `BottomNav visible at mobile viewport ${vp.width}x${vp.height}`);
      }

      pass(`Responsive layout verified cleanly at ${vp.width}x${vp.height}`);
      await context.close();
    }

    console.log('\n===================================================================');
    console.log(`ALL ${passed}/${passed} DASHBOARD BROWSER & RESPONSIVE TESTS PASSED!`);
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

runDashboardBrowserSuite().catch(err => {
  console.error('\n❌ DASHBOARD BROWSER SUITE FAILED:', err);
  process.exit(1);
});
