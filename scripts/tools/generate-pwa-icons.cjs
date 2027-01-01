const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../..');
const svg = fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8');

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 512, height: 512 } });
    await page.setContent(
      `<!doctype html><html><body style="margin:0;padding:0;background:#10131C;display:flex;align-items:center;justify-content:center;width:512px;height:512px;">${svg.replace('width="100%" height="100%"', 'width="512" height="512"')}</body></html>`
    );
    await page.screenshot({ path: path.join(ROOT, 'public/icon-512.png') });

    await page.setViewportSize({ width: 192, height: 192 });
    await page.setContent(
      `<!doctype html><html><body style="margin:0;padding:0;background:#10131C;display:flex;align-items:center;justify-content:center;width:192px;height:192px;">${svg.replace('width="100%" height="100%"', 'width="192" height="192"')}</body></html>`
    );
    await page.screenshot({ path: path.join(ROOT, 'public/icon-192.png') });
    console.log(
      'Generated PWA PNG icons:',
      fs.statSync(path.join(ROOT, 'public/icon-192.png')).size,
      'bytes (192),',
      fs.statSync(path.join(ROOT, 'public/icon-512.png')).size,
      'bytes (512)'
    );
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
