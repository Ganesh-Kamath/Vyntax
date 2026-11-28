/**
 * Builds a complete 16-item TypeScript lesson following VYNTAX's learning loop:
 * Explain -> Predict -> Fill in the Blank -> Order -> Fix Compiler/Logic Bug -> Write Typed TS -> Verify
 */
function makeTsItem(lessonId, idx, spec) {
  return {
    id: `ts_${lessonId}_q${idx}`,
    type: spec.type,
    concept: spec.concept,
    skill: spec.skill,
    difficulty: spec.difficulty || 'medium',
    prerequisites: idx > 1 ? [`ts_${lessonId}_q${idx - 1}`] : [],
    ...spec,
  };
}

function buildTsLesson(unitNum, unitTitle, lessonId, title, slug, concept, prereqs, objectives, spec) {
  const { micro1, micro2, mcqs, preds, blanks, orders, fixes, writes } = spec;
  const items = [];
  let q = 1;

  items.push(makeTsItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_fundamentals`,
    skill: 'recognition',
    difficulty: 'easy',
    title: `${title}: First Principles`,
    content: micro1.content,
    explanation: micro1.explanation,
    mental_model: micro1.mental_model,
    progressive_hints: [
      `Focus on how the TypeScript compiler checks ${title} statically before runtime.`,
      `Trace both the type-level contract and the emitted JavaScript behavior.`,
      `Notice where strict mode catches bugs early.`
    ],
    hint: `Focus on how TypeScript checks ${title} statically.`
  }));

  items.push(makeTsItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_practice`,
    skill: 'recall',
    difficulty: 'easy',
    title: `${title}: Production Patterns & Pitfalls`,
    content: micro2.content,
    explanation: micro2.explanation,
    mental_model: micro2.mental_model,
    progressive_hints: [
      `Avoid unsafe 'any' escapes and verify edge cases.`,
      `Keep type definitions narrow, explicit, and composable.`
    ],
    hint: `Avoid unsafe 'any' escapes and verify edge cases.`
  }));

  for (const m of mcqs) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'multiple_choice',
      concept: `${concept}_concept`,
      skill: m.skill || 'recall',
      difficulty: m.difficulty || 'easy',
      prompt: m.prompt,
      options: m.options,
      correct_answer: m.correct_answer,
      explanation: m.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Recall how TypeScript's structural type system models ${title}.`,
        `Eliminate options that rely on unsafe 'any' or runtime-only checks.`,
        `Pick the option enforced at compile time.`
      ],
      hint: `Recall how TypeScript's type system models ${title}.`
    }));
  }

  for (const p of preds) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'output_prediction',
      concept: `${concept}_trace`,
      skill: p.skill || 'prediction',
      difficulty: p.difficulty || 'medium',
      prompt: p.prompt,
      code_snippet: p.code_snippet,
      options: p.options,
      correct_answer: p.correct_answer,
      explanation: p.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Remember TypeScript types are erased at runtime; trace the JavaScript values.`,
        `Check type narrowing, defaults, or generic parameters step by step.`,
        `Match the exact console.log output.`
      ],
      hint: `Trace the typed execution step by step.`
    }));
  }

  for (const b of blanks) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'fill_in_the_blank',
      concept: `${concept}_syntax`,
      skill: b.skill || 'recall',
      difficulty: b.difficulty || 'medium',
      prompt: b.prompt,
      correct_answer: b.correct_answer,
      explanation: b.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Think of the exact TypeScript keyword, operator, or utility type.`,
        `Check spelling and casing carefully.`,
        `Answer length is ${String(b.correct_answer).length} characters.`
      ],
      hint: `Recall the exact TypeScript keyword or utility type.`
    }));
  }

  for (const o of orders) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'code_ordering',
      concept: `${concept}_sequencing`,
      skill: 'sequencing',
      difficulty: o.difficulty || 'medium',
      prompt: o.prompt,
      options: o.options,
      correct_answer: o.correct_answer,
      explanation: o.explanation,
      mental_model: micro2.mental_model,
      progressive_hints: [
        `Type/interface declarations come before the functions that use them.`,
        `Ensure return statements or assertions come last.`
      ],
      hint: `Type declarations come before usage.`
    }));
  }

  for (const f of fixes) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'fix_the_code',
      concept: `${concept}_debugging`,
      skill: 'debugging',
      difficulty: f.difficulty || 'medium',
      prompt: f.prompt,
      starter_code: f.starter_code,
      solution_code: f.solution_code,
      test_cases: f.test_cases,
      explanation: f.explanation,
      mental_model: micro2.mental_model,
      progressive_hints: f.progressive_hints || [
        `Inspect the TypeScript compiler error or missing type guard.`,
        `Replace unsafe 'any' or fix parameter/return type mismatches.`,
        `Verify your fix compiles cleanly in strict mode and passes all tests.`
      ],
      hint: (f.progressive_hints && f.progressive_hints[0]) || `Inspect the TypeScript types and logic.`
    }));
  }

  for (const w of writes) {
    items.push(makeTsItem(lessonId, q++, {
      type: 'write_the_code',
      concept: `${concept}_implementation`,
      skill: w.skill || 'application',
      difficulty: w.difficulty || 'hard',
      prompt: w.prompt,
      starter_code: w.starter_code,
      solution_code: w.solution_code,
      test_cases: w.test_cases,
      explanation: w.explanation,
      mental_model: micro2.mental_model,
      progressive_hints: w.progressive_hints || [
        `Define explicit parameter and return types (no implicit 'any').`,
        `Handle edge cases like undefined, empty arrays, or union variants.`,
        `Ensure strict TypeScript compilation passes.`
      ],
      hint: (w.progressive_hints && w.progressive_hints[0]) || `Define explicit types and handle edge cases.`
    }));
  }

  return {
    unitDir: `unit_${String(unitNum).padStart(2, '0')}`,
    fileName: `${lessonId}_${slug}.json`,
    data: {
      lesson_id: lessonId,
      title,
      unit: unitTitle,
      unit_num: unitNum,
      language: 'typescript',
      learning_objectives: objectives,
      prerequisites: prereqs,
      items,
    },
  };
}

function buildTsLessonsForUnits(unitSpecs) {
  const out = [];
  for (const u of unitSpecs) {
    for (let idx = 0; idx < u.lessons.length; idx++) {
      const l = u.lessons[idx];
      const prevId = idx > 0 ? u.lessons[idx - 1].id : (u.unitNum > 1 ? `${u.unitNum - 1}.5` : null);
      out.push(buildTsLesson(
        u.unitNum,
        u.title,
        l.id,
        l.title,
        l.slug,
        l.concept,
        prevId ? [prevId] : ['js_4.5'],
        [
          `Understand the static type theory behind ${l.title}`,
          `Predict compiler behavior and runtime output for ${l.title}`,
          `Fix TypeScript strict-mode errors in ${l.title}`,
          `Implement type-safe solutions using ${l.title}`
        ],
        {
          micro1: {
            content: `### ${l.title}\n\nIn production TypeScript, **${l.title}** enforces compile-time guarantees before JavaScript ever executes.\n\n\`\`\`typescript\n${l.code1}\n\`\`\`\n\nNotice how the TypeScript compiler verifies types statically while emitting clean JavaScript.`,
            explanation: `Mastering ${l.title} eliminates entire classes of runtime TypeError bugs at compile time.`,
            mental_model: `Think of ${l.title} as a compile-time proof checked by \`tsc --strict\`.`
          },
          micro2: {
            content: `### Engineering Patterns & Common Mistakes\n\n\`\`\`typescript\n${l.code2}\n\`\`\`\n\n**Common mistake:** Reaching for \`any\` or unsafe \`as\` type assertions instead of narrowing or modeling types accurately.`,
            explanation: `Strict, honest types make refactoring safe across large codebases.`,
            mental_model: `Never silence the compiler with \`any\`; model the real domain invariants instead.`
          },
          mcqs: [
            { prompt: l.mcq[0], options: l.mcq[1], correct_answer: l.mcq[2], explanation: `${l.mcq[2]} is the accurate TypeScript compiler behavior.` },
            { prompt: `When applying ${l.title} under \`strict: true\`, which practice is recommended?`, options: ['Use explicit narrowing, generics, or unknown instead of any', 'Disable strictNullChecks', 'Cast every value with as any', 'Ignore tsc diagnostics'], correct_answer: 'Use explicit narrowing, generics, or unknown instead of any', explanation: 'Keeping strict mode enabled without any preserves end-to-end type safety.' },
            { prompt: `Why does ${l.title} improve large-scale TypeScript maintenance?`, options: ['Catches breaking contract changes at compile time across all callers', 'Removes the need for unit tests', 'Executes types at runtime in CSS', 'Skips JSON parsing'], correct_answer: 'Catches breaking contract changes at compile time across all callers', explanation: 'Static type checking surfaces broken contracts immediately in your IDE and CI.' }
          ],
          preds: [
            { prompt: `What does this TypeScript snippet log after compilation?`, code_snippet: l.code1, options: [l.out1, 'undefined', 'CompileError', 'null'], correct_answer: l.out1, explanation: `Type annotations are erased at runtime and the expression prints "${l.out1}".` },
            { prompt: `Predict the runtime console output of this TypeScript code:`, code_snippet: l.code2, options: [l.out2, 'false', '0', 'Error'], correct_answer: l.out2, explanation: `Evaluating the typed code produces "${l.out2}".` }
          ],
          blanks: [
            { prompt: l.blank[0], correct_answer: l.blank[1], explanation: `\`${l.blank[1]}\` is the exact TypeScript syntax required here.` },
            { prompt: `Enable \`"___": true\` in \`tsconfig.json\` to turn on all core TypeScript safety checks.`, correct_answer: 'strict', explanation: `\`"strict": true\` enables strictNullChecks, noImplicitAny, and related checks.` }
          ],
          orders: [
            {
              prompt: `Order the TypeScript statements to declare a typed contract and use it:`,
              options: ['type Result<T> = { ok: true; value: T } | { ok: false; error: string };', 'function wrap<T>(value: T): Result<T> {', '  return { ok: true, value };', '}', 'console.log(wrap(42).ok);'],
              correct_answer: ['type Result<T> = { ok: true; value: T } | { ok: false; error: string };', 'function wrap<T>(value: T): Result<T> {', '  return { ok: true, value };', '}', 'console.log(wrap(42).ok);'],
              explanation: 'Declare the generic type first, implement the typed function, then invoke it.'
            },
            {
              prompt: `Arrange the safe \`unknown\` narrowing steps in order:`,
              options: ['function readText(input: unknown): string {', '  if (typeof input === "string") {', '    return input.trim();', '  }', '  return ""; }'],
              correct_answer: ['function readText(input: unknown): string {', '  if (typeof input === "string") {', '    return input.trim();', '  }', '  return ""; }'],
              explanation: 'Accept `unknown`, narrow with `typeof`, then safely call `.trim()`.'
            }
          ],
          fixes: [
            {
              prompt: l.fix[0],
              starter_code: l.fix[1],
              solution_code: l.fix[2],
              test_cases: [{ id: 'tc_1', description: 'Verify TypeScript fix', expectedOutput: '', assertionJs: l.fix[3] }],
              explanation: 'Fixing the TypeScript type/logic bug ensures strict compilation and all assertions pass.'
            },
            {
              prompt: `Fix \`safeLength(val: string | null | undefined): number\` so nullish inputs return \`0\` without compiler errors.`,
              starter_code: 'function safeLength(val: string | null | undefined): number {\n  return val.length;\n}\n',
              solution_code: 'function safeLength(val: string | null | undefined): number {\n  return val ? val.length : 0;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Handle nullish safely', expectedOutput: '', assertionJs: 'assert(safeLength("ts") === 2 && safeLength(null) === 0 && safeLength(undefined) === 0);' }],
              explanation: 'Narrow `string | null | undefined` before accessing `.length`.'
            }
          ],
          writes: [
            {
              prompt: l.write[0],
              starter_code: l.write[1],
              solution_code: l.write[2],
              test_cases: [{ id: 'tc_1', description: 'Verify TypeScript implementation', expectedOutput: '', assertionJs: l.write[3] }],
              explanation: 'Implement the typed TypeScript solution cleanly in strict mode.'
            },
            {
              prompt: `Write a generic \`firstOrDefault<T>(items: readonly T[], fallback: T): T\` returning \`items[0]\` when non-empty, else \`fallback\`.`,
              starter_code: 'function firstOrDefault<T>(items: readonly T[], fallback: T): T {\n  \n}\n',
              solution_code: 'function firstOrDefault<T>(items: readonly T[], fallback: T): T {\n  return items.length > 0 ? items[0] : fallback;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Generic array fallback', expectedOutput: '', assertionJs: 'assert(firstOrDefault([10, 20], 0) === 10 && firstOrDefault([], "none") === "none");' }],
              explanation: 'Use a generic `<T>` parameter and `readonly T[]` to preserve caller types.'
            },
            {
              prompt: `Write \`isRecord(val: unknown): val is Record<string, unknown>\` returning \`true\` for non-null, non-array objects.`,
              starter_code: 'function isRecord(val: unknown): val is Record<string, unknown> {\n  \n}\n',
              solution_code: 'function isRecord(val: unknown): val is Record<string, unknown> {\n  return typeof val === "object" && val !== null && !Array.isArray(val);\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Type guard for plain objects', expectedOutput: '', assertionJs: 'assert(isRecord({ a: 1 }) === true && isRecord(null) === false && isRecord([1]) === false);' }],
              explanation: 'A user-defined type predicate (`val is Record<string, unknown>`) narrows `unknown` safely.'
            }
          ]
        }
      ));
    }
  }
  return out;
}

module.exports = { buildTsLesson, buildTsLessonsForUnits };
