const fs = require('fs');
const path = require('path');
const os = require('os');
const cp = require('child_process');

const ROOT = path.resolve('src/curriculum/cpp');
const CONTENT_DIR = path.join(ROOT, 'content');

function validateCppDelimiters(code) {
  let parens = 0;
  let braces = 0;
  let brackets = 0;
  let inString = false;
  let inChar = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    const next = code[i + 1];
    if (inLineComment) { if (c === '\n') inLineComment = false; continue; }
    if (inBlockComment) { if (c === '*' && next === '/') { inBlockComment = false; i++; } continue; }
    if (inString) { if (c === '\\') { i++; continue; } if (c === '"') inString = false; continue; }
    if (inChar) { if (c === '\\') { i++; continue; } if (c === "'") inChar = false; continue; }
    if (c === '/' && next === '/') { inLineComment = true; i++; continue; }
    if (c === '/' && next === '*') { inBlockComment = true; i++; continue; }
    if (c === '"') { inString = true; continue; }
    if (c === "'") { inChar = true; continue; }
    if (c === '(') parens++;
    else if (c === ')') parens--;
    else if (c === '{') braces++;
    else if (c === '}') braces--;
    else if (c === '[') brackets++;
    else if (c === ']') brackets--;
    if (parens < 0 || braces < 0 || brackets < 0) return 'Unmatched closing delimiter';
  }
  if (inString || inChar) return 'Unclosed string/char literal';
  if (parens !== 0 || braces !== 0 || brackets !== 0) return 'Unbalanced delimiters';
  return null;
}

function main() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error('Missing C++ content directory:', CONTENT_DIR);
    process.exit(1);
  }

  const unitDirs = fs
    .readdirSync(CONTENT_DIR)
    .filter((d) => d.startsWith('unit_'))
    .sort();

  let lessonCount = 0;
  let itemCount = 0;
  let interactiveCount = 0;
  let codeChecked = 0;
  const failures = [];
  const standaloneSnippets = [];

  for (const unitDir of unitDirs) {
    const fullUnit = path.join(CONTENT_DIR, unitDir);
    const files = fs.readdirSync(fullUnit).filter((f) => f.endsWith('.json'));
    if (files.length === 0) {
      failures.push(`${unitDir}: empty unit`);
      continue;
    }

    for (const file of files) {
      lessonCount++;
      const data = JSON.parse(fs.readFileSync(path.join(fullUnit, file), 'utf8'));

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
          const err = validateCppDelimiters(item.code_snippet);
          codeChecked++;
          if (err) failures.push(`${unitDir}/${file} [${item.id}] snippet syntax: ${err}`);
        }

        const solutionCode = item.solution_code || item.reference_solution;
        if ((item.type === 'fix_the_code' || item.type === 'write_the_code') && solutionCode) {
          const err = validateCppDelimiters(solutionCode);
          codeChecked++;
          if (err) {
            failures.push(`${unitDir}/${file} [${item.id}] solution syntax: ${err}`);
            continue;
          }
          const tests = Array.isArray(item.test_cases) ? item.test_cases : [];
          if (tests.length === 0) {
            failures.push(`${unitDir}/${file} [${item.id}]: missing test_cases`);
            continue;
          }
          const normalized = solutionCode.replace(/\s+/g, ' ').trim();
          for (const tc of tests) {
            const req = Array.isArray(tc.requiredTokens) ? tc.requiredTokens : [];
            const missing = req.filter((tok) => !normalized.includes(tok));
            if (missing.length > 0) {
              failures.push(`${unitDir}/${file} [${item.id}] missing requiredTokens: ${missing.join(', ')}`);
            }
          }

          // Collect self-contained snippets (no external Base/Sub/ListNode/TreeNode) for g++ -std=c++20 check
          if (
            !solutionCode.includes('namespace ') &&
            !/\b(Base|Sub)\b/.test(solutionCode) &&
            !/\b(ListNode|TreeNode)\b/.test(solutionCode.replace(/struct (ListNode|TreeNode)/g, ''))
          ) {
            standaloneSnippets.push({ id: item.id, code: solutionCode });
          }
        }
      }
    }
  }

  // Run g++ -std=c++20 -fsyntax-only on a combined translation unit if g++ is available
  let gppChecked = 0;
  try {
    const hasGpp = cp.spawnSync('g++', ['--version'], { encoding: 'utf8' }).status === 0;
    if (hasGpp && standaloneSnippets.length > 0) {
      const headers = [
        '#include <iostream>',
        '#include <vector>',
        '#include <string>',
        '#include <string_view>',
        '#include <array>',
        '#include <algorithm>',
        '#include <numeric>',
        '#include <unordered_map>',
        '#include <unordered_set>',
        '#include <stack>',
        '#include <queue>',
        '#include <deque>',
        '#include <memory>',
        '#include <optional>',
        '#include <variant>',
        '#include <concepts>',
        '#include <ranges>',
        '#include <span>',
        '#include <mutex>',
        '#include <atomic>',
        '#include <cstdint>',
        '#include <cstddef>',
        '#include <stdexcept>',
        '#include <functional>',
        '#include <type_traits>',
      ].join('\n');

      const body = standaloneSnippets
        .map((s, idx) => `namespace ns_${idx} {\n${s.code}\n}`)
        .join('\n');
      const tmpCpp = path.join(os.tmpdir(), 'vyntax_cpp_validate.cpp');
      fs.writeFileSync(tmpCpp, `${headers}\n${body}\n`, 'utf8');
      const res = cp.spawnSync('g++', ['-std=c++20', '-fsyntax-only', '-Wall', tmpCpp], {
        encoding: 'utf8',
      });
      if (res.status === 0) {
        gppChecked = standaloneSnippets.length;
      } else {
        failures.push(`g++ -std=c++20 compilation failed:\n${res.stderr}`);
      }
    }
  } catch (e) {
    // Non-fatal if g++ cannot be invoked
  }

  console.log(
    `Validated C++ Curriculum: ${unitDirs.length} units, ${lessonCount} lessons, ${itemCount} total items (${interactiveCount} interactive exercises), ${codeChecked} code blocks verified (${gppChecked} compiled with g++ -std=c++20).`
  );

  if (failures.length > 0) {
    console.error(`\nFound ${failures.length} validation failure(s):`);
    failures.slice(0, 25).forEach((f) => console.error(' -', f));
    process.exit(1);
  }

  console.log('ALL C++ CURRICULUM CHECKS PASSED (0 failures).');
}

main();
