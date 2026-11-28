const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');

const ROOT = path.resolve('src/curriculum/typescript');
const CONTENT_DIR = path.join(ROOT, 'content');

const COMPILER_OPTIONS = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.None,
  strict: true,
  noImplicitAny: true,
  strictNullChecks: true,
  esModuleInterop: true,
  skipLibCheck: true,
  lib: ['lib.es2022.d.ts'],
};

const virtualFileName = path.resolve('__virtual_lesson_snippet.ts').replace(/\\/g, '/');
const ambientFileName = path.resolve('__virtual_ambient.d.ts').replace(/\\/g, '/');
const AMBIENT_DTS = 'declare const console: { log(...args: unknown[]): void; info(...args: unknown[]): void; warn(...args: unknown[]): void; error(...args: unknown[]): void; };';
const isVirtual = (f) => f.replace(/\\/g, '/').toLowerCase() === virtualFileName.toLowerCase();
const isAmbient = (f) => f.replace(/\\/g, '/').toLowerCase() === ambientFileName.toLowerCase();
let currentCode = '';
let currentVersion = 0;

const servicesHost = {
  getScriptFileNames: () => [ambientFileName, virtualFileName],
  getScriptVersion: (fileName) => (isVirtual(fileName) ? String(currentVersion) : '0'),
  getScriptSnapshot: (fileName) => {
    if (isAmbient(fileName)) return ts.ScriptSnapshot.fromString(AMBIENT_DTS);
    if (isVirtual(fileName)) return ts.ScriptSnapshot.fromString(currentCode);
    if (!fs.existsSync(fileName)) return undefined;
    return ts.ScriptSnapshot.fromString(fs.readFileSync(fileName, 'utf8'));
  },
  getCurrentDirectory: () => process.cwd().replace(/\\/g, '/'),
  getCompilationSettings: () => COMPILER_OPTIONS,
  getDefaultLibFileName: (options) => ts.getDefaultLibFilePath(options),
  fileExists: (fileName) => isAmbient(fileName) || isVirtual(fileName) || ts.sys.fileExists(fileName),
  readFile: (fileName) => (isAmbient(fileName) ? AMBIENT_DTS : isVirtual(fileName) ? currentCode : ts.sys.readFile(fileName)),
};

const langService = ts.createLanguageService(servicesHost, ts.createDocumentRegistry());

function typeCheckAndTranspileTs(tsCode) {
  currentCode = tsCode;
  currentVersion++;
  const diagnostics = [
    ...langService.getSyntacticDiagnostics(virtualFileName),
    ...langService.getSemanticDiagnostics(virtualFileName),
  ];
  const errors = diagnostics.filter((d) => d.category === ts.DiagnosticCategory.Error);
  if (errors.length > 0) {
    const msg = errors
      .map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n'))
      .join(' | ');
    throw new Error(`tsc strict error: ${msg}`);
  }

  const emitted = ts.transpileModule(tsCode, { compilerOptions: COMPILER_OPTIONS });
  return emitted.outputText;
}

function runTsInSandbox(tsCode, testExprs = []) {
  const jsCode = typeCheckAndTranspileTs(tsCode);
  const logs = [];
  const sandbox = {
    console: {
      log: (...args) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')),
      info: (...args) => logs.push(args.map(String).join(' ')),
      warn: (...args) => logs.push(args.map(String).join(' ')),
      error: (...args) => logs.push(args.map(String).join(' ')),
    },
    URL,
    URLSearchParams,
    assert: (cond, msg) => {
      if (!cond) throw new Error(msg || 'Assertion failed');
    },
  };

  const ctx = vm.createContext(sandbox);
  const fullCode = `${jsCode}\n${testExprs.join('\n')}`;
  vm.runInContext(fullCode, ctx, { timeout: 1000 });
  return logs.join('\n').trim();
}

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error('Missing TypeScript content directory:', CONTENT_DIR);
    process.exit(1);
  }

  const unitDirs = fs
    .readdirSync(CONTENT_DIR)
    .filter((d) => d.startsWith('unit_'))
    .sort();

  let lessonCount = 0;
  let itemCount = 0;
  let interactiveCount = 0;
  let execChecked = 0;
  const failures = [];

  for (const unitDir of unitDirs) {
    const fullUnit = path.join(CONTENT_DIR, unitDir);
    const files = fs.readdirSync(fullUnit).filter((f) => f.endsWith('.json'));
    if (files.length === 0) {
      failures.push(`${unitDir}: empty unit`);
      continue;
    }

    for (const file of files) {
      lessonCount++;
      const filePath = path.join(fullUnit, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

      if (!data.lesson_id || !Array.isArray(data.items) || data.items.length === 0) {
        failures.push(`${unitDir}/${file}: missing lesson_id or items`);
        continue;
      }

      for (const item of data.items) {
        itemCount++;
        if (item.type !== 'micro_lesson') interactiveCount++;

        if (!item.id || !item.type || (!item.prompt && !item.content) || !item.explanation) {
          failures.push(`${unitDir}/${file} [${item.id}]: missing required fields`);
          continue;
        }

        if (item.type === 'multiple_choice' || item.type === 'output_prediction') {
          if (!Array.isArray(item.options) || !item.options.includes(item.correct_answer)) {
            failures.push(`${unitDir}/${file} [${item.id}]: correct_answer not in options`);
          }
        }

        if (item.type === 'output_prediction' && item.code_snippet) {
          try {
            const actual = runTsInSandbox(item.code_snippet);
            execChecked++;
            if (actual !== String(item.correct_answer).trim()) {
              failures.push(
                `${unitDir}/${file} [${item.id}] output_prediction mismatch: expected ${JSON.stringify(item.correct_answer)}, got ${JSON.stringify(actual)}`
              );
            }
          } catch (err) {
            failures.push(`${unitDir}/${file} [${item.id}] output_prediction error: ${err.message}`);
          }
        }

        const solutionCode = item.solution_code || item.reference_solution;
        if ((item.type === 'fix_the_code' || item.type === 'write_the_code') && solutionCode) {
          const tests = Array.isArray(item.test_cases) ? item.test_cases : [];
          if (tests.length === 0) {
            failures.push(`${unitDir}/${file} [${item.id}]: missing test_cases`);
            continue;
          }
          const assertionExprs = tests
            .map((tc) => (typeof tc === 'string' ? tc : tc.assertionJs || ''))
            .filter(Boolean);
          const expectedOuts = tests
            .map((tc) => (typeof tc === 'object' && tc.expectedOutput ? String(tc.expectedOutput).trim() : ''))
            .filter(Boolean);
          try {
            const actualOut = runTsInSandbox(solutionCode, assertionExprs);
            if (expectedOuts.length > 0 && assertionExprs.length === 0) {
              if (actualOut !== expectedOuts[0]) {
                failures.push(
                  `${unitDir}/${file} [${item.id}] expectedOutput mismatch: expected ${JSON.stringify(expectedOuts[0])}, got ${JSON.stringify(actualOut)}`
                );
              }
            }
            execChecked++;
          } catch (err) {
            failures.push(`${unitDir}/${file} [${item.id}] solution failed tsc/tests: ${err.message}`);
          }
        }
      }
    }
  }

  console.log(
    `Validated TypeScript Curriculum (tsc --strict + VM): ${unitDirs.length} units, ${lessonCount} lessons, ${itemCount} total items (${interactiveCount} interactive exercises), ${execChecked} executable items type-checked & tested.`
  );

  if (failures.length > 0) {
    console.error(`\nFound ${failures.length} validation failure(s):`);
    failures.slice(0, 25).forEach((f) => console.error(' -', f));
    process.exit(1);
  }

  console.log('ALL TYPESCRIPT CURRICULUM CHECKS PASSED (0 failures).');
}

main();
