/**
 * Builds a complete 16-item Java lesson following VYNTAX's learning loop:
 * Explain -> Predict Output -> Fill in the Blank -> Order -> Fix the Bug -> Write from Scratch -> Verify
 */
function makeJavaItem(lessonId, idx, spec) {
  return {
    id: `java_${lessonId}_q${idx}`,
    type: spec.type,
    concept: spec.concept,
    skill: spec.skill,
    difficulty: spec.difficulty || 'medium',
    prerequisites: idx > 1 ? [`java_${lessonId}_q${idx - 1}`] : [],
    ...spec,
  };
}

function buildJavaLesson(unitNum, unitTitle, lessonId, title, slug, concept, prereqs, objectives, spec) {
  const { micro1, micro2, mcqs, preds, blanks, orders, fixes, writes } = spec;
  const items = [];
  let q = 1;

  items.push(makeJavaItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_fundamentals`,
    skill: 'recognition',
    difficulty: 'easy',
    title: `${title}: First Principles`,
    content: micro1.content,
    explanation: micro1.explanation,
    mental_model: micro1.mental_model,
    progressive_hints: [
      `Focus on Java's static type declarations and JVM behavior for ${title}.`,
      `Trace each statement in main() or the method signature.`,
      `Notice how Java enforces types at compile time.`
    ],
    hint: `Focus on Java's static types and JVM behavior for ${title}.`
  }));

  items.push(makeJavaItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_practice`,
    skill: 'recall',
    difficulty: 'easy',
    title: `${title}: Practical Applications & Pitfalls`,
    content: micro2.content,
    explanation: micro2.explanation,
    mental_model: micro2.mental_model,
    progressive_hints: [
      `Watch out for NullPointerException, off-by-one bounds, and == vs .equals().`,
      `Keep methods small, typed, and well-encapsulated.`
    ],
    hint: `Watch out for NullPointerException and == vs .equals().`
  }));

  for (const m of mcqs) {
    items.push(makeJavaItem(lessonId, q++, {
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
        `Recall how the Java compiler (javac) and JVM handle ${title}.`,
        `Eliminate options that violate static typing or JVM semantics.`
      ],
      hint: `Recall how javac and the JVM handle ${title}.`
    }));
  }

  for (const p of preds) {
    items.push(makeJavaItem(lessonId, q++, {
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
        `Trace variable types, integer division, and String concatenation carefully.`,
        `Check System.out.println output line by line.`
      ],
      hint: `Trace the Java statements line by line.`
    }));
  }

  for (const b of blanks) {
    items.push(makeJavaItem(lessonId, q++, {
      type: 'fill_in_the_blank',
      concept: `${concept}_syntax`,
      skill: b.skill || 'recall',
      difficulty: b.difficulty || 'medium',
      prompt: b.prompt,
      correct_answer: b.correct_answer,
      explanation: b.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Think of the exact Java keyword, class name, or method.`,
        `Java keywords are case-sensitive (classes PascalCase, keywords lowercase).`
      ],
      hint: `Recall the exact Java keyword or API name.`
    }));
  }

  for (const o of orders) {
    items.push(makeJavaItem(lessonId, q++, {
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
        `Class/method declarations wrap statements inside { }.`,
        `Closing braces come last.`
      ],
      hint: `Class and method headers come before body statements.`
    }));
  }

  for (const f of fixes) {
    items.push(makeJavaItem(lessonId, q++, {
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
        `Check Java return types, semicolons, .equals(), and boundary guards.`,
        `Ensure balanced braces and valid method signatures.`
      ],
      hint: (f.progressive_hints && f.progressive_hints[0]) || `Inspect the Java syntax and logic.`
    }));
  }

  for (const w of writes) {
    items.push(makeJavaItem(lessonId, q++, {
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
        `Declare explicit parameter and return types in Java.`,
        `Handle null, empty arrays/collections, and edge cases.`
      ],
      hint: (w.progressive_hints && w.progressive_hints[0]) || `Declare explicit Java types and guard edge cases.`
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
      language: 'java',
      learning_objectives: objectives,
      prerequisites: prereqs,
      items,
    },
  };
}

function buildJavaLessonsForUnits(unitSpecs) {
  const out = [];
  for (const u of unitSpecs) {
    const isDsa = u.unitNum >= 12 && u.unitNum <= 14;
    for (let idx = 0; idx < u.lessons.length; idx++) {
      const l = u.lessons[idx];
      const prevId = idx > 0 ? u.lessons[idx - 1].id : (u.unitNum > 1 ? `${u.unitNum - 1}.5` : null);
      out.push(buildJavaLesson(
        u.unitNum,
        u.title,
        l.id,
        l.title,
        l.slug,
        l.concept,
        prevId ? [prevId] : [],
        [
          `Understand the JVM and language principles of ${l.title}`,
          `Predict Java output and trace edge cases in ${l.title}`,
          `Debug compiler and runtime errors in ${l.title}`,
          `Implement clean, idiomatic Java solutions for ${l.title}`
        ],
        {
          micro1: {
            content: `### ${l.title}\n\nIn Java, **${l.title}** provides strong compile-time safety and predictable JVM execution.\n\n\`\`\`java\n${l.code1}\n\`\`\`\n\nNotice how \`javac\` verifies types before bytecode runs on the JVM.`,
            explanation: `Mastering ${l.title} builds a rock-solid foundation for enterprise Java engineering.`,
            mental_model: `Think of ${l.title} as an explicit contract checked by \`javac\` and executed by the JVM.`
          },
          micro2: {
            content: `### Real-World Application & Common Mistakes\n\n\`\`\`java\n${l.code2}\n\`\`\`\n\n**Common mistake:** Comparing Strings with \`==\` instead of \`.equals()\`, or forgetting \`null\` and bounds checks.`,
            explanation: `Explicit guards and standard library idioms keep ${l.title} bug-free in production.`,
            mental_model: `Always test boundary inputs (null, empty collections, 0, negative numbers) in Java.`
          },
          mcqs: [
            { prompt: l.mcq[0], options: l.mcq[1], correct_answer: l.mcq[2], explanation: `${l.mcq[2]} is standard Java/JVM behavior.` },
            { prompt: `When working with ${l.title} in Java, which practice prevents subtle bugs?`, options: ['Using .equals() for objects, validating nulls, and keeping strict types', 'Ignoring compiler warnings', 'Using raw unparameterized types everywhere', 'Catching Throwable and doing nothing'], correct_answer: 'Using .equals() for objects, validating nulls, and keeping strict types', explanation: 'Proper equality, null checks, and generics prevent runtime surprises.' },
            { prompt: `Why is ${l.title} important in production Java systems?`, options: ['Enables maintainable, type-safe, and high-throughput JVM applications', 'Skips bytecode verification', 'Removes the JVM', 'Disables garbage collection'], correct_answer: 'Enables maintainable, type-safe, and high-throughput JVM applications', explanation: 'Clean Java fundamentals scale across microservices and enterprise backends.' }
          ],
          preds: [
            { prompt: `What does this Java code print to \`System.out\`?`, code_snippet: l.code1, options: [l.out1, 'null', 'CompileError', '0'], correct_answer: l.out1, explanation: `Executing the Java snippet outputs "${l.out1}".` },
            { prompt: `Predict the output of this Java snippet:`, code_snippet: l.code2, options: [l.out2, 'false', 'Exception', 'null'], correct_answer: l.out2, explanation: `Evaluating the snippet prints "${l.out2}".` }
          ],
          blanks: [
            { prompt: l.blank[0], correct_answer: l.blank[1], explanation: `\`${l.blank[1]}\` is the exact Java keyword or API identifier.` },
            { prompt: `In Java, compare String contents for equality using \`a.___(b)\` rather than \`==\`.`, correct_answer: 'equals', explanation: `\`.equals()\` compares character values while \`==\` compares object references.` }
          ],
          orders: [
            {
              prompt: `Order the lines to form a valid Java \`Main\` class with a \`main\` method:`,
              options: ['public class Main {', '    public static void main(String[] args) {', '        System.out.println("Ready");', '    }', '}'],
              correct_answer: ['public class Main {', '    public static void main(String[] args) {', '        System.out.println("Ready");', '    }', '}'],
              explanation: 'Class declaration wraps main(), which wraps the print statement.'
            },
            {
              prompt: `Arrange the safe Java \`null\` and blank String check in order:`,
              options: ['public static boolean isBlank(String s) {', '    if (s == null) return true;', '    return s.trim().isEmpty();', '}'],
              correct_answer: ['public static boolean isBlank(String s) {', '    if (s == null) return true;', '    return s.trim().isEmpty();', '}'],
              explanation: 'Check `s == null` first to prevent NullPointerException before calling `.trim()`.'
            }
          ],
          fixes: [
            {
              prompt: l.fix[0],
              starter_code: l.fix[1],
              solution_code: l.fix[2],
              test_cases: [{ id: 'tc_1', description: 'Verify Java fix', expectedOutput: l.fix[3] || 'Valid fix', requiredTokens: l.fix[4] || [] }],
              explanation: 'Fixing the Java bug ensures clean compilation and expected behavior.'
            },
            {
              prompt: `Fix \`safeUpper(String s)\` so \`null\` returns \`""\` instead of throwing \`NullPointerException\`.`,
              starter_code: 'public static String safeUpper(String s) {\n    return s.toUpperCase();\n}\n',
              solution_code: 'public static String safeUpper(String s) {\n    if (s == null) return "";\n    return s.toUpperCase();\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Guard null before toUpperCase', expectedOutput: '"" on null', requiredTokens: ['s == null', 'toUpperCase()'] }],
              explanation: 'Always guard against `null` before invoking instance methods in Java.'
            }
          ],
          writes: [
            {
              prompt: l.write[0],
              starter_code: l.write[1],
              solution_code: l.write[2],
              test_cases: [{ id: 'tc_1', description: 'Verify Java implementation', expectedOutput: l.write[3] || 'Valid solution', requiredTokens: l.write[4] || [] }],
              ...(isDsa ? { timeComplexity: l.tc || 'O(n)', spaceComplexity: l.sc || 'O(1)' } : {}),
              explanation: 'Implement the Java method with explicit types and edge-case handling.'
            },
            {
              prompt: `Write \`public static int clamp(int val, int min, int max)\` clamping \`val\` into \`[min, max]\`.`,
              starter_code: 'public static int clamp(int val, int min, int max) {\n    \n}\n',
              solution_code: 'public static int clamp(int val, int min, int max) {\n    return Math.max(min, Math.min(max, val));\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Clamp integer bounds', expectedOutput: 'Clamped int', requiredTokens: ['Math.max', 'Math.min', 'return'] }],
              explanation: 'Combine `Math.max` and `Math.min` for branch-free bounds clamping.'
            },
            {
              prompt: `Write \`public static int countPositive(int[] nums)\` returning the count of elements \`> 0\` (handle \`null\` safely).`,
              starter_code: 'public static int countPositive(int[] nums) {\n    \n}\n',
              solution_code: 'public static int countPositive(int[] nums) {\n    if (nums == null) return 0;\n    int count = 0;\n    for (int n : nums) if (n > 0) count++;\n    return count;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Count positive ints', expectedOutput: 'Count >= 0', requiredTokens: ['nums == null', 'for', 'return count'] }],
              ...(isDsa ? { timeComplexity: 'O(n)', spaceComplexity: 'O(1)' } : {}),
              explanation: 'Check `nums == null` and iterate with an enhanced `for-each` loop.'
            }
          ]
        }
      ));
    }
  }
  return out;
}

module.exports = { buildJavaLesson, buildJavaLessonsForUnits };
