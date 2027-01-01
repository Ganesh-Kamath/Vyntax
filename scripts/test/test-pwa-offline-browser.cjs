/**
 * Playwright Browser E2E Verification Suite for VYNTAX Phase 11: PWA & Offline Readiness
 *
 * Tests against production preview build (`vite preview`):
 * 1. Valid manifest.webmanifest and raster 192x192 / 512x512 PNG icons return 200 OK
 * 2. Service Worker (/sw.js) registers cleanly and activates
 * 3. With context.setOffline(true): Offline status banner appears, app shell reloads cleanly,
 *    localStorage progress survives offline reload, and real Pyodide Python executes offline from SW cache
 */

const assert = require('assert');
const { spawn, execSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 4199;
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
  await page.keyboard.insertText(codeText);
  await page.waitForTimeout(150);
}

async function runPwaOfflineSuite() {
  console.log('===================================================================');
  console.log('     VYNTAX PHASE 11: PWA & OFFLINE PLAYWRIGHT E2E TEST SUITE      ');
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

    // 1. Verify Manifest & PNG Icons
    const manifestRes = await fetch(`${BASE_URL}/manifest.webmanifest`);
    assert.strictEqual(manifestRes.status, 200);
    const manifest = await manifestRes.json();
    assert.strictEqual(manifest.display, 'standalone');
    assert.ok(manifest.icons.some((i) => i.sizes === '192x192' && i.type === 'image/png'));
    assert.ok(manifest.icons.some((i) => i.sizes === '512x512' && i.type === 'image/png'));
    const icon192 = await fetch(`${BASE_URL}/icon-192.png`);
    const icon512 = await fetch(`${BASE_URL}/icon-512.png`);
    assert.strictEqual(icon192.status, 200);
    assert.strictEqual(icon512.status, 200);
    pass('Manifest and 192x192 / 512x512 PNG PWA icons verified');

    // 2. Service Worker Activation + Online Warmup -> Offline Execution & Reload
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();

    await page.addInitScript(() => {
      if (!sessionStorage.getItem('pwa_e2e_init')) {
        localStorage.clear();
        localStorage.setItem('vyntax_theme', 'dark');
        localStorage.setItem('vyntax_progress_v4', JSON.stringify({
          userId: 'usr_offline',
          name: 'OfflineStudent',
          username: 'offline_py',
          activeCourseId: 'python',
          totalXp: 175,
          streak: 3,
          bestStreak: 3,
          completedLessonIds: ['1.1'],
          completedSkillIds: ['py_skill_1_1']
        }));
        sessionStorage.setItem('pwa_e2e_init', '1');
      }
    });

    await page.goto(`${BASE_URL}/#/app/practice`, { waitUntil: 'networkidle' });
    await page.getByText(/Python .* Ready/i).waitFor({ state: 'visible', timeout: 30000 });

    // Wait for SW registration & controller activation
    const swReady = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return false;
      const reg = await navigator.serviceWorker.ready;
      return Boolean(reg && reg.active && reg.active.state === 'activated');
    });
    assert.strictEqual(swReady, true, 'Service Worker must reach activated state');

    // Reload once online so SW controls the client & caches /assets/ chunks
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByText(/Python .* Ready/i).waitFor({ state: 'visible', timeout: 30000 });
    const hasController = await page.evaluate(() => Boolean(navigator.serviceWorker.controller));
    assert.strictEqual(hasController, true, 'Service Worker controls page after activation');
    pass('Service Worker installed, activated, and took control cleanly');

    // Switch browser completely offline!
    await context.setOffline(true);
    await page.evaluate(() => window.dispatchEvent(new Event('offline')));
    await page.getByText(/Offline mode/i).waitFor({ state: 'visible', timeout: 5000 });

    // Reload page offline
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.getByText(/Python .* Ready/i).waitFor({ state: 'visible', timeout: 30000 });

    // Run real Python offline!
    await setPlaygroundCode(page, 'print("offline python works", 6 * 7)');
    await page.getByRole('button', { name: /Run/i }).first().click();
    await page.locator('[aria-live="polite"]').first().getByText('offline python works 42').waitFor({ state: 'visible', timeout: 20000 });
    pass('Offline reload + local Pyodide Python execution succeeded from Service Worker cache');

    // Confirm localStorage student progress intact while offline
    const xpOffline = await page.evaluate(() => JSON.parse(localStorage.getItem('vyntax_progress_v4') || '{}').totalXp);
    assert.strictEqual(xpOffline, 175, 'Student localStorage progress unaffected by Service Worker offline mode');
    pass('Student progress preserved cleanly in offline mode');

    await context.close();
    console.log(`\n🎉 PWA & OFFLINE E2E VERIFICATION PASSED (${passed}/${passed} groups)`);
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

runPwaOfflineSuite().catch((err) => {
  console.error('\n❌ PWA OFFLINE E2E FAILURE:', err);
  process.exit(1);
});
