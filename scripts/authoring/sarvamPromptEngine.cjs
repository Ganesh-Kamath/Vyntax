/**
 * VYNTAX Sarvam AI Curriculum Prompt Engine & Structured Schemas
 * 
 * Supports all 12 VYNTAX content types with strict JSON schemas and pedagogical constraints:
 * 1. full_lesson
 * 2. explanation_expansion
 * 3. multiple_choice
 * 4. output_prediction
 * 5. debugging_challenge
 * 6. coding_exercise
 * 7. real_world_problem
 * 8. mini_project
 * 9. unit_assessment
 * 10. revision_exercise
 * 11. code_example
 * 12. conceptual_visualization
 */

const PEDAGOGICAL_RUBRIC_SYSTEM_PROMPT = `You are the Master Curriculum Architect and AI Educational Specialist for VYNTAX, a premier Python interactive learning platform.
You adhere strictly to cognitive science and pedagogical best practices:
1. NO LEAKED SOLUTIONS in hints: Progressive hints have 3 distinct rungs:
   - Rung 1: Concept Recall (remind of the rule/syntax concept without quoting answer).
   - Rung 2: Next Step (give an actionable intermediate milestone).
   - Rung 3: Structural Clue (show syntax skeleton/structure with placeholders, never verbatim solution).
2. COMPUTATIONAL MENTAL MODELS: Explain how Python runtime executes the code (e.g. memory name-tags, call stack frames, mutable object references, bytecode evaluation).
3. NO BOILERPLATE: Avoid generic filler ("In Python, mastering this core rule ensures..."). Be crisp, direct, and technical.
4. TARGETED DIFFICULTY: Calibrate syntax strictly to the learner's current unit. Do not introduce premature concepts (e.g. do not use list comprehensions or classes in Unit 2).
5. VALID PYTHON: All Python snippets, solutions, and assertions must be syntactically flawless in Python 3.10+.
   - Never use invalid syntax like quadruple quotes '""""' or mismatched delimiters.
   - Use clean, idiomatic single or double quotes.
   - Test cases MUST be executable assertions, e.g. assert total == 15, "total should be 15"
6. STRUCTURED JSON: Output MUST strictly match the requested JSON schema. Include the "explanation" field.`;

const SCHEMAS = {
  full_lesson: {
    lesson_id: 'e.g. 7.1',
    title: 'Lesson Title',
    unit: 'Unit Name',
    description: 'High-level objective of this lesson',
    estimated_minutes: 15,
    items: [
      {
        id: 'string (unique item id, e.g. 7.1_cand_1)',
        type: 'micro_lesson | multiple_choice | output_prediction | debugging | code_writing | fill_in_the_blank',
        concept: 'specific concept key',
        skill: 'recognition | reasoning | application | synthesis',
        difficulty: 'easy | medium | hard',
        title: 'Item title',
        prompt: 'Exercise question or instruction',
        starter_code: 'optional starter code with comments',
        solution_code: 'working Python solution code',
        expected_output: 'optional stdout or return value',
        options: ['optional array of 4 multiple choice options'],
        correct_answer: 'correct answer key or string',
        explanation: 'concise explanation of why this is correct',
        mental_model: 'accurate explanation of Python internal execution model',
        progressive_hints: [
          'Rung 1: Concept recall',
          'Rung 2: Actionable next step',
          'Rung 3: Structural syntax clue'
        ],
        test_cases: [
          {
            description: 'Test description',
            assertionPython: 'assert condition, "Error message"'
          }
        ]
      }
    ]
  },

  explanation_expansion: {
    concept: 'target concept',
    summary: 'Clear 1-sentence executive summary',
    mental_model: 'Deep computational mental model describing Python runtime semantics',
    step_by_step_trace: [
      { step: 1, action: 'what happens under the hood', memory_state: 'what variables point to' }
    ],
    real_world_analogy: 'Intuitive mental anchor (e.g. name tags on luggage, recipe steps)',
    common_pitfalls: [
      { misconception: 'what beginner mistakenly thinks', reality: 'what Python actually does', example_bad: 'code', example_good: 'code' }
    ],
    deep_dive_explanation: 'Comprehensive, high-density technical explanation'
  },

  multiple_choice: {
    id: 'mcq_id',
    type: 'multiple_choice',
    concept: 'target concept',
    difficulty: 'easy | medium | hard',
    prompt: 'Clear, unambiguous question presenting a realistic code scenario or conceptual question',
    codeSnippet: 'optional Python code block to inspect',
    options: [
      { id: 'A', text: 'Option text', isCorrect: false, explanation: 'Why this distractor represents a specific misconception', misconception_tag: 'e.g. ASSIGNMENT_VS_COMPARISON' },
      { id: 'B', text: 'Option text', isCorrect: true, explanation: 'Why this is the correct behavior', misconception_tag: null },
      { id: 'C', text: 'Option text', isCorrect: false, explanation: 'Explanation for distractor C', misconception_tag: 'e.g. WRONG_TYPE' },
      { id: 'D', text: 'Option text', isCorrect: false, explanation: 'Explanation for distractor D', misconception_tag: 'e.g. OFF_BY_ONE' }
    ],
    correct_answer: 'B',
    explanation: 'Clear explanation of why B is correct and how Python evaluates the expression',
    mental_model: 'Computational mental model of the evaluation',
    progressive_hints: [
      'Concept Recall: What operation or keyword does Python evaluate first here?',
      'Next Step: Evaluate the sub-expression or trace the first statement.',
      'Structural Clue: Look at how the result type differs from the input.'
    ]
  },

  output_prediction: {
    id: 'predict_id',
    type: 'output_prediction',
    concept: 'target concept',
    difficulty: 'easy | medium | hard',
    prompt: 'What will be printed to the console when this code runs?',
    code_snippet: 'Python code that executes cleanly and prints an output',
    correct_answer: 'exact expected stdout string',
    accepted_answers: ['exact expected stdout string', 'clean variants if applicable'],
    distractors: ['3 common wrong outputs learners predict'],
    line_by_line_trace: [
      { line: 1, code: 'statement', state_change: 'variable values or effect' }
    ],
    explanation: 'Detailed explanation of why this exact output is produced',
    mental_model: 'Computational model (e.g. string concatenation vs numeric addition, integer division rounding)',
    progressive_hints: [
      'Concept Recall: What types are involved in this expression?',
      'Next Step: Trace the code line by line and note variable state before the print.',
      'Structural Clue: Remember how Python formats output from the print function.'
    ]
  },

  debugging_challenge: {
    id: 'debug_id',
    type: 'debugging',
    concept: 'target concept',
    difficulty: 'easy | medium | hard',
    prompt: 'Fix the bug in the code below so it accomplishes the task.',
    buggy_code: 'Working or broken Python snippet containing exactly 1 realistic bug',
    starter_code: 'Same as buggy_code with helpful comments',
    solution_code: 'Clean, correct Python solution resolving the bug',
    error_type: 'SyntaxError | TypeError | NameError | ValueError | IndexError | LogicError',
    bug_explanation: 'What the bug is and why it occurred',
    fix_explanation: 'How the fix resolves the problem',
    mental_model: 'Mental model for avoiding this error in Python',
    progressive_hints: [
      'Concept Recall: What does the error message or unexpected behavior indicate?',
      'Next Step: Locate the specific line where the type or variable does not match expectations.',
      'Structural Clue: Replace the erroneous operator/syntax with the appropriate construct.'
    ],
    test_cases: [
      {
        description: 'Verifies the corrected behavior',
        assertionPython: 'assert ...'
      }
    ]
  },

  coding_exercise: {
    id: 'code_id',
    type: 'code_writing',
    concept: 'target concept',
    difficulty: 'easy | medium | hard',
    prompt: 'Specific programming task description with clear input/output requirements',
    starter_code: '# Write your code below\n',
    solution_code: 'Complete, correct, idiomatic Python code solving the problem',
    explanation: 'Step-by-step breakdown of how the solution accomplishes the goal',
    mental_model: 'Mental model for organizing this logic',
    progressive_hints: [
      'Concept Recall: What built-in function or syntax structure is designed for this task?',
      'Next Step: First define the required variables, then apply the operation.',
      'Structural Clue: Use the pattern: result = operation(data).'
    ],
    test_cases: [
      {
        description: 'Base case verification',
        assertionPython: 'assert ...'
      },
      {
        description: 'Edge case verification',
        assertionPython: 'assert ...'
      }
    ]
  },

  real_world_problem: {
    id: 'real_world_id',
    type: 'code_writing',
    concept: 'target concept',
    scenario: 'Realistic software engineering scenario (e.g. telemetry parser, invoice calculator)',
    prompt: 'You are building a component for [scenario]. Implement [function/script] to [goal].',
    starter_code: 'def process_data(...):\n    # TODO: implement\n    pass',
    solution_code: 'def process_data(...):\n    # implementation\n    return result',
    explanation: 'Comprehensive breakdown of the real-world algorithm and design choices',
    mental_model: 'Software architectural pattern or data flow model',
    progressive_hints: [
      'Concept Recall: What inputs are provided and what type must be returned?',
      'Next Step: Handle the validation or base condition first, then process elements.',
      'Structural Clue: Accumulate results in an appropriate container and return at the end.'
    ],
    test_cases: [
      {
        description: 'Standard scenario test',
        assertionPython: 'assert ...'
      },
      {
        description: 'Edge case handling',
        assertionPython: 'assert ...'
      }
    ]
  },

  mini_project: {
    id: 'project_id',
    type: 'project',
    title: 'Project Title',
    difficulty: 'medium | hard',
    scenario: 'End-to-end interactive utility, game, or tool',
    milestones: [
      {
        step: 1,
        title: 'Step 1: Setup and State Initialization',
        instructions: 'Clear instructions for this milestone',
        starter_code: '# Step 1 starter',
        checkpoint_code: '# Verified code for step 1'
      },
      {
        step: 2,
        title: 'Step 2: Core Processing Loop',
        instructions: 'Clear instructions for step 2',
        starter_code: '# Step 2 starter',
        checkpoint_code: '# Verified code for step 2'
      },
      {
        step: 3,
        title: 'Step 3: Edge Cases and Final Polish',
        instructions: 'Clear instructions for step 3',
        starter_code: '# Step 3 starter',
        checkpoint_code: '# Complete working project'
      }
    ],
    final_solution_code: 'Full working Python implementation',
    progressive_hints: [
      'Concept Recall: How should the main state variables be initialized before entering loops?',
      'Next Step: Test each milestone independently before chaining them together.',
      'Structural Clue: Use helper functions or clear sequential blocks to isolate logic.'
    ],
    verification_suite: [
      {
        description: 'Milestone 1 check',
        assertionPython: 'assert ...'
      },
      {
        description: 'Full project execution check',
        assertionPython: 'assert ...'
      }
    ]
  },

  unit_assessment: {
    assessment_id: 'unit_assessment_id',
    unit_id: 'unit_XX',
    unit_title: 'Unit Title',
    items: [
      {
        id: 'item_1',
        type: 'multiple_choice',
        concept: 'concept 1',
        prompt: 'Assessment question',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correct_answer: 'Option A',
        explanation: 'Detailed explanation',
        mental_model: 'Mental model'
      },
      {
        id: 'item_2',
        type: 'output_prediction',
        concept: 'concept 2',
        code_snippet: 'code',
        correct_answer: 'output',
        explanation: 'Detailed explanation',
        mental_model: 'Mental model'
      },
      {
        id: 'item_3',
        type: 'debugging',
        concept: 'concept 3',
        buggy_code: 'code',
        solution_code: 'solution',
        explanation: 'Detailed explanation',
        progressive_hints: ['Hint 1', 'Hint 2', 'Hint 3'],
        test_cases: [{ description: 'test', assertionPython: 'assert ...' }]
      },
      {
        id: 'item_4',
        type: 'code_writing',
        concept: 'concept 4',
        prompt: 'Coding problem',
        starter_code: '# starter',
        solution_code: 'solution',
        explanation: 'Detailed explanation',
        progressive_hints: ['Hint 1', 'Hint 2', 'Hint 3'],
        test_cases: [{ description: 'test', assertionPython: 'assert ...' }]
      }
    ]
  },

  revision_exercise: {
    id: 'revision_id',
    type: 'revision_exercise',
    concept: 'target decayed concept',
    target_misconception: 'common mistake tag',
    prompt: 'Refresher challenge targeted at common mistake',
    code_snippet: 'code highlighting the tricky boundary',
    interactive_type: 'multiple_choice | output_prediction | debugging | code_writing',
    options: ['optional options'],
    correct_answer: 'correct answer',
    solution_code: 'solution if code',
    refresher_summary: 'Quick 2-sentence concept recall to reactivate memory',
    mental_model: 'Core mental model refresher',
    progressive_hints: [
      'Recall: Remember the fundamental rule for this concept.',
      'Check: Compare the current code against the standard pattern.',
      'Apply: Resolve the difference to obtain the correct result.'
    ],
    test_cases: [
      {
        description: 'Refresher verification',
        assertionPython: 'assert ...'
      }
    ]
  },

  code_example: {
    id: 'example_id',
    title: 'Idiomatic Code Example',
    concept: 'target concept',
    code: '# Fully commented Python example snippet',
    execution_output: 'Exact console output produced',
    annotations: [
      { line_number: 1, explanation: 'What this line establishes in memory' }
    ],
    key_takeaway: 'Crucial insight for the programmer',
    mental_model: 'Internal Python runtime behavior'
  },

  conceptual_visualization: {
    id: 'vis_id',
    concept: 'target concept',
    title: 'Visual Representation of Concept',
    ascii_diagram: `ASCII diagram showing memory boxes, pointers, execution flow, or stack frames`,
    explanation: 'Walkthrough of how the visual diagram maps to Python runtime semantics',
    mental_model: 'Core computational model illustrated by the diagram'
  }
};

/**
 * Builds the customized prompt for a given content type and target curriculum context
 */
function buildPrompt({
  contentType,
  unitTitle = 'Python Foundations',
  lessonTitle = 'Core Concepts',
  concept = 'Python fundamentals',
  difficulty = 'medium',
  quantity = 1,
  additionalInstructions = '',
  existingContentSnippets = []
}) {
  const schema = SCHEMAS[contentType] || SCHEMAS.coding_exercise;

  let existingContext = '';
  if (existingContentSnippets.length > 0) {
    existingContext = `\nExisting content in this lesson (DO NOT DUPLICATE THESE EXERCISES):\n` +
      existingContentSnippets.map((snip, idx) => `Item ${idx + 1}: ${snip}`).join('\n');
  }

  const userPrompt = `Generate high-quality curriculum content for VYNTAX.

TARGET CONTEXT:
- Unit: "${unitTitle}"
- Lesson: "${lessonTitle}"
- Target Concept: "${concept}"
- Target Difficulty: "${difficulty}"
- Content Type: "${contentType}"
- Quantity requested: ${quantity} item(s)
${existingContext}

SPECIFIC INSTRUCTIONS:
${additionalInstructions ? additionalInstructions : 'Provide comprehensive, engaging, pedagogically rigorous content.'}
- Follow the pedagogical rubric: progressive hint ladders (Recall -> Next Step -> Structural Clue with NO leaked solutions), clear computational mental models, exact Python syntax.
- Ensure all test assertions use valid Python: \`assert condition, "failure message"\`.
- Format strictly as valid JSON matching the schema provided below.`;

  return {
    systemPrompt: PEDAGOGICAL_RUBRIC_SYSTEM_PROMPT,
    userPrompt,
    schemaHint: JSON.stringify(schema, null, 2)
  };
}

module.exports = {
  SCHEMAS,
  PEDAGOGICAL_RUBRIC_SYSTEM_PROMPT,
  buildPrompt
};

