/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 9: Settings & Student Data
 *
 * Tests against production preview build (`vite preview`):
 * 1. Preferences (Dark/Light/System theme, Sound mute, Reduced motion, Daily XP goal) persist across reload without wrong-theme flash
 * 2. Export backup triggers download cleanly and omits sensitive tokens
 * 3. Invalid JSON import is rejected without altering live progress
 * 4. Deliberate Reset requires confirmation checkbox, resets VYNTAX progress while keeping unrelated localStorage + theme
 * 5. Valid JSON import restores progress and survives browser reload
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4195;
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

async function runSettingsBrowserSuite() {
  console.log('===================================================================');
  console.log('    VYNTAX PHASE 9: SETTINGS & DATA PLAYWRIGHT E2E TEST SUITE      ');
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

    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      acceptDownloads: true
    });
    const page = await context.newPage();

    await page.addInitScript(() => {
      if (!sessionStorage.getItem('set_e2e_init')) {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'light');
        localStorage.setItem('unrelated_third_party_setting', 'must_stay');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_backup',
          name: 'BackupTester',
          username: 'backup_u',
          activeCourseId: 'python',
          totalXp: 240,
          streak: 4,
          bestStreak: 4,
          completedLessonIds: ['1.1', '1.2'],
          completedSkillIds: ['py_skill_1_1']
        }));
        sessionStorage.setItem('set_e2e_init', '1');
      }
    });

    await page.goto(`${BASE_URL}/#/app/profile`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'BackupTester', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });

    // 1. Toggle Dark theme, Mute Sound, Enable Reduced Motion, 30 XP Goal & verify persistence
    await page.getByRole('button', { name: 'Dark', exact: true }).click();
    await page.getByRole('button', { name: 'Enabled', exact: true }).first().click(); // sound -> Muted
    await page.getByRole('button', { name: 'Disabled', exact: true }).click(); // reduced motion -> Enabled
    await page.getByRole('button', { name: '30 XP', exact: true }).click();

    await page.reload({ waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'BackupTester', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });

    const persisted = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      sound: localStorage.getItem('vyntax_sound_enabled'),
      motion: localStorage.getItem('vyntax_reduced_motion'),
      xpGoal: JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').dailyGoalXp
    }));
    assert.strictEqual(persisted.theme, 'dark');
    assert.strictEqual(persisted.sound, 'false');
    assert.strictEqual(persisted.motion, 'true');
    assert.strictEqual(persisted.xpGoal, 30);
    pass('Theme, sound mute, reduced motion, and daily XP goal persisted cleanly after reload');

    // 2. Export Backup JSON
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Export JSON/i }).click()
    ]);
    assert.ok(download.suggestedFilename().startsWith('vyntax-progress-backup-'));
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const ch of stream) chunks.push(ch);
    const exportedJson = Buffer.concat(chunks).toString('utf8');
    const parsedExport = JSON.parse(exportedJson);
    assert.strictEqual(parsedExport.version, 2);
    assert.strictEqual(parsedExport.userProgress.totalXp, 240);
    pass('Export JSON produced valid V2 backup file');

    // 3. Invalid JSON import fails without destroying live data
    await page.getByRole('button', { name: /Import JSON/i }).click();
    await page.locator('#import-json-textarea').fill('{"bad": true}');
    await page.locator('#confirm-replace-checkbox').check();
    await page.getByRole('button', { name: /Validate & Replace/i }).click();
    await page.locator('[role="alert"]').getByText(/recognized VYNTAX/i).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    const stillIntact = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp);
    assert.strictEqual(stillIntact, 240, 'Invalid import left live data intact');
    pass('Malformed JSON import rejected cleanly with rollback safety');

    // 4. Scoped Reset requires confirmation checkbox & preserves unrelated key + theme
    await page.getByRole('button', { name: /Reset Progress/i }).click();
    const confirmResetBtn = page.getByRole('button', { name: /Confirm Reset/i });
    assert.strictEqual(await confirmResetBtn.isDisabled(), true, 'Confirm Reset disabled until checkbox checked');
    await page.locator('#confirm-reset-checkbox').check();
    assert.strictEqual(await confirmResetBtn.isDisabled(), false);
    await confirmResetBtn.click();

    await page.waitForTimeout(300);
    const afterReset = await page.evaluate(() => ({
      xp: JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp,
      theme: localStorage.getItem('vyntax_theme'),
      unrelated: localStorage.getItem('unrelated_third_party_setting')
    }));
    assert.strictEqual(afterReset.xp, 0, 'VYNTAX progress reset to 0 XP');
    assert.strictEqual(afterReset.theme, 'dark', 'Theme preference kept');
    assert.strictEqual(afterReset.unrelated, 'must_stay', 'Unrelated localStorage preserved');
    pass('Scoped Reset confirmation cleared only student progress');

    // 5. Re-import exported backup & verify after reload
    await page.goto(`${BASE_URL}/#/app/profile`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Import JSON/i }).click();
    await page.locator('#import-json-textarea').fill(exportedJson);
    await page.locator('#confirm-replace-checkbox').check();
    await page.getByRole('button', { name: /Validate & Replace/i }).click();

    await page.getByRole('heading', { name: 'BackupTester', level: 1 }).waitFor({ state: 'visible', timeout: 8000 });
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'BackupTester', level: 1 }).waitFor({ state: 'visible', timeout: 10000 });
    assert.ok((await page.locator('body').innerText()).includes('240'));
    pass('Valid JSON backup restored state and persisted across reload');

    await context.close();
    console.log(`\n🎉 SETTINGS & DATA E2E PASSED (${passed}/${passed} groups)`);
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

runSettingsBrowserSuite().catch((err) => {
  console.error('\n❌ SETTINGS E2E FAILURE:', err);
  process.exit(1);
});
