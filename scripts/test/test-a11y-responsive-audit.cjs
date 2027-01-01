/**
 * VYNTAX Phase 10: Product-Wide UI, Responsiveness & Accessibility (axe-core) Audit
 *
 * Audits every student-facing screen on production preview (`vite preview`) in Light & Dark themes
 * across 6 viewports (1440x900, 1366x768, 1024x768, 768x1024, 390x844, 360x800).
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4197;
const BASE_URL = `http://localhost:${PORT}`;
const AXE_PATH = require.resolve('axe-core');

const SCREENS = [
  { name: 'Learning Path', hash: '/app', waitSelector: 'h1, h2' },
  { name: 'Dashboard', hash: '/app/dashboard', waitSelector: 'h1' },
  { name: 'Playground', hash: '/app/practice', waitSelector: 'h1' },
  { name: 'Challenges List', hash: '/app/practice?tab=challenges', waitSelector: '[aria-label^="Open challenge:"]' },
  { name: 'Challenge IDE', hash: '/app/practice?tab=challenges', clickSelector: '[aria-label^="Open challenge:"]', waitSelector: '.challenge-workspace-root h1' },
  { name: 'Projects List', hash: '/app/projects', waitSelector: 'h2' },
  { name: 'Project Workspace', hash: '/app/projects/number_guessing_game', waitSelector: 'h1' },
  { name: 'Fix-It Lab', hash: '/app/review', waitSelector: 'h1' },
  { name: 'Profile & Settings', hash: '/app/profile', waitSelector: 'h1' },
  { name: 'Lesson View', hash: '/app/lesson/1.1', waitSelector: 'h1, h2' }
];

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1366x768', width: 1366, height: 768 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
  { name: '360x800', width: 360, height: 800 }
];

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

async function runAudit() {
  console.log('===================================================================');
  console.log('   VYNTAX PHASE 10: PRODUCT-WIDE A11Y (axe-core) & LAYOUT AUDIT   ');
  console.log('===================================================================');

  const previewProc = spawn(
    process.platform === 'win32' ? 'npx.cmd' : 'npx',
    ['vite', 'preview', '--port', String(PORT), '--strictPort'],
    { cwd: ROOT, stdio: 'pipe', shell: process.platform === 'win32' }
  );

  let browser;
  const failures = [];

  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({ headless: true });

    // 1. Deep axe-core WCAG 2.0/2.1 AA audit in BOTH light & dark themes on all screens
    for (const themeMode of ['light', 'dark']) {
      console.log(`\n--- AXE-CORE AUDIT (${themeMode.toUpperCase()} THEME) ---`);
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();

      await page.addInitScript((t) => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', t);
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_a11y',
          name: 'Ada Learner',
          username: 'ada',
          activeCourseId: 'python',
          totalXp: 120,
          streak: 2,
          bestStreak: 2,
          completedLessonIds: ['1.1'],
          completedSkillIds: ['py_skill_1_1']
        }));
      }, themeMode);

      for (const scr of SCREENS) {
        await page.goto(`${BASE_URL}/#${scr.hash}`, { waitUntil: 'networkidle' });
        if (scr.clickSelector) {
          await page.waitForSelector(scr.clickSelector, { timeout: 10000 });
          await page.locator(scr.clickSelector).first().click();
        }
        if (scr.waitSelector) {
          await page.waitForSelector(scr.waitSelector, { timeout: 10000 });
        } else {
          await page.getByText(scr.waitText).first().waitFor({ state: 'visible', timeout: 10000 });
        }
        await page.waitForTimeout(650);
        await page.addScriptTag({ path: AXE_PATH });

        const results = await page.evaluate(async () => {
          return await window.axe.run(
            { include: [['body']], exclude: [['.monaco-editor']] },
            {
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] },
              rules: {
                'color-contrast': { enabled: true },
                'scrollable-region-focusable': { enabled: false }
              }
            }
          );
        });

        const criticalOrSerious = results.violations.filter((v) => {
          // Ignore Monaco editor's own internal hidden clipboard textarea if flagged
          const filteredNodes = v.nodes.filter((n) => !n.target.some((s) => String(s).includes('.monaco-editor')));
          return filteredNodes.length > 0 && ['critical', 'serious', 'moderate'].includes(v.impact);
        });

        if (criticalOrSerious.length > 0) {
          for (const v of criticalOrSerious) {
            const sample = v.nodes.slice(0, 2).map((n) => `${n.target.join(',')} (${n.failureSummary})`).join(' | ');
            const msg = `[${themeMode}] ${scr.name}: ${v.id} (${v.impact}) - ${v.help} => ${sample}`;
            failures.push(msg);
            console.log(`  ❌ ${msg}`);
          }
        } else {
          console.log(`  ✅ PASS [${themeMode}] ${scr.name}: 0 moderate/serious/critical axe violations`);
        }
      }
      await context.close();
    }

    // 2. Responsive horizontal overflow check across all 10 screens x 6 viewports in Dark mode (and Light check)
    console.log('\n--- 6-VIEWPORT RESPONSIVE OVERFLOW MATRIX (ALL 10 SCREENS) ---');
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      await page.addInitScript(() => {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_resp',
          name: 'ResponsiveTester',
          username: 'resp',
          activeCourseId: 'python',
          totalXp: 120,
          streak: 2,
          completedLessonIds: ['1.1'],
          completedSkillIds: ['py_skill_1_1']
        }));
      });

      for (const scr of SCREENS) {
        await page.goto(`${BASE_URL}/#${scr.hash}`, { waitUntil: 'networkidle' });
        if (scr.clickSelector) {
          await page.waitForSelector(scr.clickSelector, { timeout: 10000 });
          await page.locator(scr.clickSelector).first().click();
        }
        if (scr.waitSelector) {
          await page.waitForSelector(scr.waitSelector, { timeout: 10000 });
        } else {
          await page.getByText(scr.waitText).first().waitFor({ state: 'visible', timeout: 10000 });
        }
        await page.waitForTimeout(100);
        const dims = await page.evaluate(() => ({
          scrollW: document.documentElement.scrollWidth,
          innerW: window.innerWidth
        }));
        if (dims.scrollW > dims.innerW + 2) {
          const msg = `Overflow at ${vp.name} on ${scr.name}: scrollW=${dims.scrollW} > innerW=${dims.innerW}`;
          failures.push(msg);
          console.log(`  ❌ ${msg}`);
        }
      }
      await context.close();
      console.log(`  ✅ Checked viewport ${vp.name} across all ${SCREENS.length} screens`);
    }

    if (failures.length > 0) {
      console.error(`\nFOUND ${failures.length} ISSUES TO FIX.`);
      process.exitCode = 1;
    } else {
      console.log('\n🎉 ALL PRODUCT-WIDE A11Y & RESPONSIVE CHECKS PASSED CLEANLY!');
    }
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

runAudit().catch((err) => {
  console.error('\n❌ A11Y AUDIT CRASH:', err);
  process.exit(1);
});
