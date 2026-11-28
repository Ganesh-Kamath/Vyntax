/**
 * Builds a complete 16-item C++ lesson following VYNTAX's learning loop:
 * Explain -> Predict Output -> Fill in the Blank -> Order -> Fix the Bug -> Write from Scratch -> Verify
 */
function makeCppItem(lessonId, idx, spec) {
  return {
    id: `cpp_${lessonId}_q${idx}`,
    type: spec.type,
    concept: spec.concept,
    skill: spec.skill,
    difficulty: spec.difficulty || 'medium',
    prerequisites: idx > 1 ? [`cpp_${lessonId}_q${idx - 1}`] : [],
    ...spec,
  };
}

function buildCppLesson(unitNum, unitTitle, lessonId, title, slug, concept, prereqs, objectives, spec) {
  const { micro1, micro2, mcqs, preds, blanks, orders, fixes, writes } = spec;
  const items = [];
  let q = 1;

  items.push(makeCppItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_fundamentals`,
    skill: 'recognition',
    difficulty: 'easy',
    title: `${title}: First Principles & Memory Model`,
    content: micro1.content,
    explanation: micro1.explanation,
    mental_model: micro1.mental_model,
    progressive_hints: [
      `Focus on C++ object lifetime, types, and stack/heap behavior in ${title}.`,
      `Trace every statement and check for Undefined Behavior (UB).`,
      `Notice zero-overhead abstractions compiled down to machine code.`
    ],
    hint: `Focus on C++ types, ownership, and memory behavior for ${title}.`
  }));

  items.push(makeCppItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_practice`,
    skill: 'recall',
    difficulty: 'easy',
    title: `${title}: Systems Patterns & Undefined Behavior Pitfalls`,
    content: micro2.content,
    explanation: micro2.explanation,
    mental_model: micro2.mental_model,
    progressive_hints: [
      `Watch out for dangling references, out-of-bounds access, signed overflow, and uninitialized reads.`,
      `Prefer RAII, const&, and standard containers over raw owning pointers.`
    ],
    hint: `Watch out for UB, dangling references, and raw owning pointers.`
  }));

  for (const m of mcqs) {
    items.push(makeCppItem(lessonId, q++, {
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
        `Recall how the C++ standard, compiler, and memory model define ${title}.`,
        `Eliminate options that cause Undefined Behavior or memory leaks.`
      ],
      hint: `Recall how the C++ standard and memory model define ${title}.`
    }));
  }

  for (const p of preds) {
    items.push(makeCppItem(lessonId, q++, {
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
        `Trace value vs reference semantics, integer types, and std::cout output.`,
        `Check loop bounds and constructor/destructor order.`
      ],
      hint: `Trace value vs reference semantics and std::cout output.`
    }));
  }

  for (const b of blanks) {
    items.push(makeCppItem(lessonId, q++, {
      type: 'fill_in_the_blank',
      concept: `${concept}_syntax`,
      skill: b.skill || 'recall',
      difficulty: b.difficulty || 'medium',
      prompt: b.prompt,
      correct_answer: b.correct_answer,
      explanation: b.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Think of the exact C++ keyword, STL header, or standard library type.`,
        `Check std:: prefix or exact spelling.`
      ],
      hint: `Recall the exact C++ keyword or STL identifier.`
    }));
  }

  for (const o of orders) {
    items.push(makeCppItem(lessonId, q++, {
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
        `#include directives come first, followed by functions/classes and main().`,
        `Ensure return 0; and closing brace } come last.`
      ],
      hint: `Headers come first, followed by declarations and main().`
    }));
  }

  for (const f of fixes) {
    items.push(makeCppItem(lessonId, q++, {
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
        `Inspect the C++ code for compiler errors, UB, memory leaks, or logic bugs.`,
        `Check const-correctness, bounds, and return statements.`
      ],
      hint: (f.progressive_hints && f.progressive_hints[0]) || `Inspect for UB, bounds, or syntax bugs.`
    }));
  }

  for (const w of writes) {
    items.push(makeCppItem(lessonId, q++, {
      type: 'write_the_code',
      concept: `${concept}_implementation`,
      skill: w.skill || 'application',
      difficulty: w.difficulty || 'hard',
      prompt: w.prompt,
      starter_code: w.starter_code,
      solution_code: w.solution_code,
      test_cases: w.test_cases,
      ...(w.timeComplexity ? { timeComplexity: w.timeComplexity, spaceComplexity: w.spaceComplexity } : {}),
      explanation: w.explanation,
      mental_model: micro2.mental_model,
      progressive_hints: w.progressive_hints || [
        `Use const& for non-mutating container parameters and explicit return types.`,
        `Guard empty inputs, 0/negative cases, and signed overflow.`
      ],
      hint: (w.progressive_hints && w.progressive_hints[0]) || `Use const& and guard edge cases.`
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
      language: 'cpp',
      learning_objectives: objectives,
      prerequisites: prereqs,
      items,
    },
  };
}

function buildCppLessonsForUnits(unitSpecs) {
  const out = [];
  for (const u of unitSpecs) {
    const isAlgo = (u.unitNum >= 13 && u.unitNum <= 16) || u.unitNum >= 20;
    for (let idx = 0; idx < u.lessons.length; idx++) {
      const l = u.lessons[idx];
      const prevId = idx > 0 ? u.lessons[idx - 1].id : (u.unitNum > 1 ? `${u.unitNum - 1}.5` : null);
      out.push(buildCppLesson(
        u.unitNum,
        u.title,
        l.id,
        l.title,
        l.slug,
        l.concept,
        prevId ? [prevId] : [],
        [
          `Understand the systems and memory mechanics of ${l.title}`,
          `Predict C++20 output and spot Undefined Behavior in ${l.title}`,
          `Debug compiler/memory bugs in ${l.title}`,
          `Write zero-overhead, RAII-safe C++ using ${l.title}`
        ],
        {
          micro1: {
            content: `### ${l.title}\n\nIn C++, **${l.title}** gives you direct control over value semantics, memory layout, and compile-time optimization.\n\n\`\`\`cpp\n${l.code1}\n\`\`\`\n\nNotice how types and lifetimes are resolved statically with zero hidden runtime overhead.`,
            explanation: `Mastering ${l.title} lets you write deterministic, high-performance C++ systems.`,
            mental_model: `Think of ${l.title} in terms of object lifetime, ownership, and memory layout.`
          },
          micro2: {
            content: `### Systems Practice & Undefined Behavior (UB)\n\n\`\`\`cpp\n${l.code2}\n\`\`\`\n\n**Common mistake:** Ignoring Undefined Behavior (out-of-bounds reads, dangling pointers/references, signed integer overflow) or leaking manual heap allocations.`,
            explanation: `RAII, \`const&\`, and bounds-safe STL idioms eliminate whole classes of C++ memory bugs.`,
            mental_model: `Never rely on Undefined Behavior; compile with \`-Wall -Wextra\` and Sanitizers.`
          },
          mcqs: [
            { prompt: l.mcq[0], options: l.mcq[1], correct_answer: l.mcq[2], explanation: `${l.mcq[2]} is guaranteed by the C++ standard.` },
            { prompt: `When using ${l.title} in modern C++, which practice prevents memory bugs and UB?`, options: ['Preferring RAII, const&, and std::vector/smart pointers over raw owning new/delete', 'Ignoring -Wall -Wextra warnings', 'Returning references to local stack variables', 'Casting away const everywhere'], correct_answer: 'Preferring RAII, const&, and std::vector/smart pointers over raw owning new/delete', explanation: 'RAII and const-correctness enforce deterministic cleanup and prevent dangling references.' },
            { prompt: `Why is ${l.title} critical in systems and competitive C++ engineering?`, options: ['Delivers predictable latency, cache locality, and compile-time safety', 'Requires a garbage collector', 'Disables templates', 'Runs only in browsers'], correct_answer: 'Delivers predictable latency, cache locality, and compile-time safety', explanation: 'C++ combines low-level hardware efficiency with strong static abstractions.' }
          ],
          preds: [
            { prompt: `What does this C++ snippet print to \`std::cout\`?`, code_snippet: l.code1, options: [l.out1, '0', 'UB', 'CompileError'], correct_answer: l.out1, explanation: `Executing the C++ snippet prints "${l.out1}".` },
            { prompt: `Predict the \`std::cout\` output of this C++ code:`, code_snippet: l.code2, options: [l.out2, 'false', '-1', 'CompileError'], correct_answer: l.out2, explanation: `Evaluating the snippet prints "${l.out2}".` }
          ],
          blanks: [
            { prompt: l.blank[0], correct_answer: l.blank[1], explanation: `\`${l.blank[1]}\` is the exact C++ keyword or standard library identifier.` },
            { prompt: `Pass large read-only objects like \`std::vector<int>\` by \`___ std::vector<int>&\` to avoid unnecessary copies.`, correct_answer: 'const', explanation: `\`const T&\` avoids copying while guaranteeing the callee cannot mutate the argument.` }
          ],
          orders: [
            {
              prompt: `Order the lines to form a complete C++ program:`,
              options: ['#include <iostream>', 'int main() {', '    std::cout << "C++20 Ready\\n";', '    return 0;', '}'],
              correct_answer: ['#include <iostream>', 'int main() {', '    std::cout << "C++20 Ready\\n";', '    return 0;', '}'],
              explanation: 'Header inclusion precedes main(), which outputs to std::cout and returns 0.'
            },
            {
              prompt: `Arrange the bounds-safe C++ vector access helper in order:`,
              options: ['int safeGet(const std::vector<int>& v, std::size_t i) {', '    if (i >= v.size()) return 0;', '    return v[i];', '}'],
              correct_answer: ['int safeGet(const std::vector<int>& v, std::size_t i) {', '    if (i >= v.size()) return 0;', '    return v[i];', '}'],
              explanation: 'Check `i >= v.size()` before indexing `v[i]` to prevent Undefined Behavior.'
            }
          ],
          fixes: [
            {
              prompt: l.fix[0],
              starter_code: l.fix[1],
              solution_code: l.fix[2],
              test_cases: [{ id: 'tc_1', description: 'Verify C++ fix', expectedOutput: l.fix[3] || 'Valid fix', requiredTokens: l.fix[4] || [] }],
              explanation: 'Repairing the C++ bug ensures clean -Wall compilation and UB-free execution.'
            },
            {
              prompt: `Fix \`clampVal(int v, int lo, int hi)\` so values outside \`[lo, hi]\` are clamped properly.`,
              starter_code: 'int clampVal(int v, int lo, int hi) {\n    return v;\n}\n',
              solution_code: 'int clampVal(int v, int lo, int hi) {\n    if (v < lo) return lo;\n    if (v > hi) return hi;\n    return v;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Clamp bounds', expectedOutput: 'Clamped int', requiredTokens: ['v < lo', 'v > hi', 'return'] }],
              explanation: 'Check both lower and upper bounds before returning.'
            }
          ],
          writes: [
            {
              prompt: l.write[0],
              starter_code: l.write[1],
              solution_code: l.write[2],
              test_cases: [{ id: 'tc_1', description: 'Verify C++ implementation', expectedOutput: l.write[3] || 'Valid solution', requiredTokens: l.write[4] || [] }],
              ...(isAlgo ? { timeComplexity: l.tc || 'O(n)', spaceComplexity: l.sc || 'O(1)' } : {}),
              explanation: 'Implement the C++ function with explicit types, const-correctness, and edge-case guards.'
            },
            {
              prompt: `Write \`long long sumPositive(const std::vector<int>& nums)\` returning the 64-bit sum of elements \`> 0\`.`,
              starter_code: 'long long sumPositive(const std::vector<int>& nums) {\n    \n}\n',
              solution_code: 'long long sumPositive(const std::vector<int>& nums) {\n    long long sum = 0;\n    for (int x : nums) if (x > 0) sum += x;\n    return sum;\n}\n',
              test_cases: [{ id: 'tc_1', description: '64-bit positive sum', expectedOutput: 'long long sum', requiredTokens: ['long long', 'const std::vector<int>&', 'return sum'] }],
              ...(isAlgo ? { timeComplexity: 'O(n)', spaceComplexity: 'O(1)' } : {}),
              explanation: 'Use `long long` to prevent 32-bit signed integer overflow when summing.'
            },
            {
              prompt: `Write \`bool isNonDecreasing(const std::vector<int>& v)\` returning \`true\` if \`v[i] >= v[i - 1]\` for all \`i >= 1\`.`,
              starter_code: 'bool isNonDecreasing(const std::vector<int>& v) {\n    \n}\n',
              solution_code: 'bool isNonDecreasing(const std::vector<int>& v) {\n    for (std::size_t i = 1; i < v.size(); ++i) {\n        if (v[i] < v[i - 1]) return false;\n    }\n    return true;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Check sorted order', expectedOutput: 'true if sorted', requiredTokens: ['v.size()', 'v[i] < v[i - 1]', 'return true'] }],
              ...(isAlgo ? { timeComplexity: 'O(n)', spaceComplexity: 'O(1)' } : {}),
              explanation: 'Use `std::size_t` for indexing `v.size()` and handle empty/1-element vectors.'
            }
          ]
        }
      ));
    }
  }
  return out;
}

module.exports = { buildCppLesson, buildCppLessonsForUnits };
