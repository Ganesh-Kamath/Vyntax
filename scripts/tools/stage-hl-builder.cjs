#!/usr/bin/env node
/**
 * Generates Units 44–50 (Stages H, I, J, K, L) covering:
 * - Unit 44: Professional Python Workflows & Architecture
 * - Unit 45: Modern Backend Engineering: FastAPI, Auth & PostgreSQL
 * - Unit 46: Data Science with NumPy & Pandas
 * - Unit 47: Mathematics for Machine Learning
 * - Unit 48: Machine Learning with Scikit-Learn
 * - Unit 49: Deep Learning & Neural Networks with PyTorch
 * - Unit 50: Modern AI: Transformers, LLMs & RAG
 *
 * Every lesson follows VYNTAX Curriculum Standard v2.0.0 and produces
 * 16 verified, non-boilerplate, Pyodide-compatible exercises per lesson.
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.resolve(__dirname, '../../src/curriculum/python/content');
const MANIFEST_PATH = path.resolve(__dirname, '../../src/curriculum/python/manifest.json');
const SYLLABUS_PATH = path.resolve(__dirname, '../../src/curriculum/python/PYTHON_MASTER_SYLLABUS.txt');

function makeItem(lessonId, idx, spec) {
  const id = `${lessonId}_q${idx}`;
  return {
    id,
    type: spec.type,
    concept: spec.concept,
    skill: spec.skill,
    difficulty: spec.difficulty || 'medium',
    prerequisites: idx > 1 ? [`${lessonId}_q${idx - 1}`] : [],
    ...spec
  };
}

function buildLessonItems(lesson) {
  const { lesson_id, title, concept, micro1, micro2, mcqs, preds, blanks, orders, fixes, writes } = lesson;
  const items = [];
  let q = 1;

  // Level 1: Micro-lessons
  items.push(makeItem(lesson_id, q++, {
    type: 'micro_lesson',
    concept: `${concept}_fundamentals`,
    skill: 'recognition',
    difficulty: 'easy',
    title: `${title}: Core Principles`,
    content: micro1.content,
    explanation: micro1.explanation,
    mental_model: micro1.mental_model,
    progressive_hints: [
      `Focus on the core syntax and mental model of ${title}.`,
      `Trace the example code line by line to see how data flows.`,
      `Notice how Python enforces types and structure in ${title}.`
    ],
    hint: `Focus on the core syntax and mental model of ${title}.`
  }));

  items.push(makeItem(lesson_id, q++, {
    type: 'micro_lesson',
    concept: `${concept}_practice`,
    skill: 'recall',
    difficulty: 'easy',
    title: `${title}: Real-World Usage & Pitfalls`,
    content: micro2.content,
    explanation: micro2.explanation,
    mental_model: micro2.mental_model,
    progressive_hints: [
      `Pay attention to the common mistakes highlighted in this example.`,
      `Compare the naive approach with the production-grade pattern.`,
      `Verify edge cases before running your code.`
    ],
    hint: `Pay attention to the common mistakes highlighted in this example.`
  }));

  // Level 1: Multiple choice (3)
  for (const m of mcqs) {
    items.push(makeItem(lesson_id, q++, {
      type: 'multiple_choice',
      concept: `${concept}_concept`,
      skill: 'recognition',
      difficulty: m.difficulty || 'easy',
      prompt: m.prompt,
      options: m.options,
      correct_answer: m.correct_answer,
      explanation: m.explanation,
      mental_model: m.mental_model || micro1.mental_model,
      progressive_hints: [
        `Recall the core rule of ${title}.`,
        `Eliminate options that violate Python syntax or standard semantics.`,
        `Match the exact behavior described in the prompt.`
      ],
      hint: `Recall the core rule of ${title}.`
    }));
  }

  // Level 2: Output prediction (2)
  for (const p of preds) {
    items.push(makeItem(lesson_id, q++, {
      type: 'output_prediction',
      concept: `${concept}_tracing`,
      skill: 'prediction',
      difficulty: p.difficulty || 'medium',
      prompt: `What will the following Python code output?\n\n\`\`\`python\n${p.code}\n\`\`\``,
      code_snippet: p.code,
      options: p.options,
      correct_answer: p.correct_answer,
      explanation: p.explanation,
      mental_model: micro1.mental_model,
      progressive_hints: [
        `Trace each variable assignment and function call from top to bottom.`,
        `Evaluate the final expression passed to print().`,
        `Check formatting (brackets, quotes, decimals) carefully.`
      ],
      hint: `Trace each variable assignment and function call from top to bottom.`
    }));
  }

  // Level 3: Fill in the blank (2)
  for (const b of blanks) {
    items.push(makeItem(lesson_id, q++, {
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
        `Think about which Python keyword, method, or operator completes the expression.`,
        `Check the surrounding syntax (colons, parentheses, or dot notation).`,
        `Ensure exact spelling and casing.`
      ],
      hint: `Think about which Python keyword, method, or operator completes the expression.`
    }));
  }

  // Level 3: Code ordering (2)
  for (const o of orders) {
    items.push(makeItem(lesson_id, q++, {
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
        `Setup, imports, or definitions must come before usage.`,
        `Look for the line that initializes state or defines the function.`,
        `The final line typically returns or prints the result.`
      ],
      hint: `Setup, imports, or definitions must come before usage.`
    }));
  }

  // Level 4: Fix the code (2)
  for (const f of fixes) {
    items.push(makeItem(lesson_id, q++, {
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
        `Read the starter code carefully and spot the syntax, type, or logic defect.`,
        `Check how variables, edge cases, or return values are handled.`,
        `Verify that your fix produces the exact expected output or passes the assertion.`
      ],
      hint: (f.progressive_hints && f.progressive_hints[0]) || `Spot the defect in the starter code.`
    }));
  }

  // Level 5: Write the code (3)
  for (const w of writes) {
    items.push(makeItem(lesson_id, q++, {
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
        `Break the requirement into inputs, processing steps, and return/output format.`,
        `Handle edge cases such as empty inputs or zero values cleanly.`,
        `Check your function name, parameter order, and return type.`
      ],
      hint: (w.progressive_hints && w.progressive_hints[0]) || `Break the requirement into small steps.`
    }));
  }

  return items;
}

module.exports = { buildLessonItems };
