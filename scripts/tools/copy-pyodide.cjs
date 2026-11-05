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

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

let copiedCount = 0;
for (const file of files) {
  const srcFile = path.join(srcDir, file);
  const destFile = path.join(destDir, file);

  if (fs.existsSync(srcFile)) {
    // Only copy if destination doesn't exist or size/mtime differ
    let shouldCopy = true;
    if (fs.existsSync(destFile)) {
      const srcStat = fs.statSync(srcFile);
      const destStat = fs.statSync(destFile);
      if (srcStat.size === destStat.size) {
        shouldCopy = false;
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

console.log(`Pyodide copy check complete. Updated ${copiedCount} files in public/pyodide.`);
