const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../../node_modules/pyodide');
const destDir = path.resolve(__dirname, '../../public/pyodide');

const files = [
  'pyodide.asm.wasm',
  'pyodide.asm.mjs',
  'python_stdlib.zip',
  'pyodide-lock.json',
  'pyodide.js',
  'pyodide.mjs'
];

if (!fs.existsSync(srcDir)) {
  console.warn('Warning: node_modules/pyodide does not exist. Skipping copy.');
  process.exit(0);
}

const pkgPath = path.join(srcDir, 'package.json');
const pkgVersion = fs.existsSync(pkgPath)
  ? JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version
  : 'unknown';
const stampPath = path.join(destDir, '.pyodide-version');
const existingVersion = fs.existsSync(stampPath) ? fs.readFileSync(stampPath, 'utf8').trim() : '';
const versionChanged = existingVersion !== pkgVersion;

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

let copiedCount = 0;
for (const file of files) {
  const srcFile = path.join(srcDir, file);
  const destFile = path.join(destDir, file);

  if (fs.existsSync(srcFile)) {
    // Copy if version stamp changed, destination missing, or size differs
    let shouldCopy = versionChanged || !fs.existsSync(destFile);
    if (!shouldCopy) {
      const srcStat = fs.statSync(srcFile);
      const destStat = fs.statSync(destFile);
      if (srcStat.size !== destStat.size) {
        shouldCopy = true;
      }
    }

    if (shouldCopy) {
      fs.copyFileSync(srcFile, destFile);
      copiedCount++;
    }
  } else {
    console.warn(`Warning: Expected Pyodide binary missing at ${srcFile}`);
  }
}

fs.writeFileSync(stampPath, `${pkgVersion}\n`, 'utf8');
console.log(`Pyodide (${pkgVersion}) copy check complete. Updated ${copiedCount} files in public/pyodide.`);
