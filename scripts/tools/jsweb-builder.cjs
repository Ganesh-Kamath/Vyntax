const fs = require('fs');
const path = require('path');

function makeJsItem(lessonId, idx, spec) {
  return {
    id: `js_${lessonId}_q${idx}`,
    type: spec.type,
    concept: spec.concept,
    skill: spec.skill,
    difficulty: spec.difficulty || 'medium',
    prerequisites: idx > 1 ? [`js_${lessonId}_q${idx - 1}`] : [],
    ...spec
  };
}

/**
 * Builds a complete 16-item lesson following VYNTAX's learning loop:
 * Explain -> Predict -> Fill in the Blank -> Order -> Fix the Bug -> Write from Scratch -> Verify
 */
function buildJsLesson(unitNum, unitTitle, lessonId, title, slug, concept, prereqs, objectives, spec) {
  const { micro1, micro2, mcqs, preds, blanks, orders, fixes, writes } = spec;
  const items = [];
  let q = 1;

  items.push(makeJsItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_fundamentals`,
    skill: 'recognition',
    difficulty: 'easy',
    title: `${title}: First Principles`,
    content: micro1.content,
    explanation: micro1.explanation,
    mental_model: micro1.mental_model,
    progressive_hints: [
      `Focus on the core syntax and runtime behavior of ${title}.`,
      `Trace each statement in the code example from top to bottom.`,
      `Notice how JavaScript evaluates types and expressions here.`
    ],
    hint: `Focus on the core syntax and runtime behavior of ${title}.`
  }));

  items.push(makeJsItem(lessonId, q++, {
    type: 'micro_lesson',
    concept: `${concept}_practice`,
    skill: 'recall',
    difficulty: 'easy',
    title: `${title}: Real-World & Common Mistakes`,
    content: micro2.content,
    explanation: micro2.explanation,
    mental_model: micro2.mental_model,
    progressive_hints: [
      `Compare the common mistake with the recommended pattern.`,
      `Watch for coercion, scoping, or async ordering pitfalls.`,
      `Verify edge cases before running your code.`
    ],
    hint: `Compare the common mistake with the recommended pattern.`
  }));

  for (const m of mcqs) {
    items.push(makeJsItem(lessonId, q++, {
      type: 'multiple_choice',
      concept: `${concept}_concept`,
      skill: 'recognition',
      difficulty: m.difficulty || 'easy',
      prompt: m.prompt,
      options: m.options,
      correct_answer: m.correct_answer,
      explanation: m.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Recall the core rule of ${title}.`,
        `Eliminate options that contradict JavaScript or web standards.`,
        `Match the exact behavior described in the prompt.`
      ],
      hint: `Recall the core rule of ${title}.`
    }));
  }

  for (const p of preds) {
    items.push(makeJsItem(lessonId, q++, {
      type: 'output_prediction',
      concept: `${concept}_tracing`,
      skill: 'prediction',
      difficulty: p.difficulty || 'medium',
      prompt: `What will the following JavaScript code log to the console?\n\n\`\`\`javascript\n${p.code}\n\`\`\``,
      code_snippet: p.code,
      options: p.options,
      correct_answer: p.correct_answer,
      explanation: p.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Trace each variable assignment and expression step by step.`,
        `Check operator precedence and type coercion rules.`,
        `Verify the exact string or value passed to console.log().`
      ],
      hint: `Trace each variable assignment and expression step by step.`
    }));
  }

  for (const b of blanks) {
    items.push(makeJsItem(lessonId, q++, {
      type: 'fill_in_the_blank',
      concept: `${concept}_syntax`,
      skill: 'syntax',
      difficulty: b.difficulty || 'medium',
      prompt: b.prompt,
      correct_answer: b.correct_answer,
      accepted_answers: b.accepted_answers || [b.correct_answer],
      explanation: b.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Recall the exact keyword, method, or tag name.`,
        `Check casing (camelCase in JS, lowercase in HTML/CSS).`,
        `Ensure valid syntax around the blank.`
      ],
      hint: `Recall the exact keyword, method, or tag name.`
    }));
  }

  for (const o of orders) {
    items.push(makeJsItem(lessonId, q++, {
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
        `Declarations and setup must come before usage.`,
        `Look for opening tags/blocks before inner content.`,
        `Final step typically logs, returns, or closes the block.`
      ],
      hint: `Declarations and setup must come before usage.`
    }));
  }

  for (const f of fixes) {
    items.push(makeJsItem(lessonId, q++, {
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
        `Inspect the starter code for syntax, type, or logic bugs.`,
        `Check boundary conditions and return values.`,
        `Verify your fix passes all test cases.`
      ],
      hint: (f.progressive_hints && f.progressive_hints[0]) || `Inspect the starter code for bugs.`
    }));
  }

  for (const w of writes) {
    items.push(makeJsItem(lessonId, q++, {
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
        `Break the problem into inputs, processing, and return/console output.`,
        `Handle edge cases like empty arrays, null/undefined, or invalid inputs.`,
        `Double-check function names and parameter order.`
      ],
      hint: (w.progressive_hints && w.progressive_hints[0]) || `Break the problem into small steps.`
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
      language: 'javascript',
      learning_objectives: objectives,
      prerequisites: prereqs,
      items
    }
  };
}

module.exports = { buildJsLesson };
