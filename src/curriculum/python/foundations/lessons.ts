import { QuestionMetadata, LessonStructure } from '../../../types/question';

export const LESSON_01_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_1_1',
    unit: 'unit_01',
    lesson: '1.4',
    section: '1. What Python does',
    concept: 'print_execution',
    learning_objective: 'Predict the console output of a simple Python print statement.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Look at the following code:\n```python\nprint("Hello, Python!")\n```\nWhat will this program print to the screen?',
    codeSnippet: 'print("Hello, Python!")',
    expected_output: 'Hello, Python!',
    accepted_answers: ['Hello, Python!', 'Hello, Python'],
    options: [
      { id: 'opt_1', text: 'Hello, Python!', isCorrect: true, explanation: 'The print() function outputs the text inside the quotes, without the quotes.' },
      { id: 'opt_2', text: '"Hello, Python!"', isCorrect: false, explanation: 'Python does not include the enclosing quotation marks when printing strings.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_3', text: 'print("Hello, Python!")', isCorrect: false, explanation: 'print() is an instruction to output text, not text to be printed itself.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'Nothing (Syntax Error)', isCorrect: false, explanation: 'This is completely valid Python 3 syntax.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Hello, Python!',
    explanation: 'The print() function evaluates the argument inside its parentheses and sends the resulting text to standard output, without quotation marks.',
    hint: 'Quotation marks tell Python where the string begins and ends, but are not printed.',
    mental_model: 'Quotes are like an envelope: Python opens the envelope and delivers the letter inside to your screen.',
    relevant_line: 'print("Hello, Python!")',
    repair_question: {
      prompt: 'What will print("Welcome") output?',
      codeSnippet: 'print("Welcome")',
      options: [
        { id: 'rep_1', text: 'Welcome', isCorrect: true, explanation: 'The text inside the quotes is displayed directly.' },
        { id: 'rep_2', text: '"Welcome"', isCorrect: false, explanation: 'Quotes are delimiters and are not printed.' }
      ],
      correctAnswer: 'Welcome',
      explanation: 'print() outputs the text contents without enclosing quotes.'
    },
    misconception_tag: 'STRING_VS_NUMBER',
    repair_concept: 'print_basics',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_1_2',
    unit: 'unit_01',
    lesson: '1.4',
    section: '2. Running a Python program',
    concept: 'print_purpose',
    learning_objective: 'Identify the primary role of the print() function in Python.',
    difficulty: 'easy',
    question_type: 'MULTIPLE_CHOICE',
    prompt: 'What is the primary purpose of the `print()` function in Python?',
    options: [
      { id: 'opt_1', text: 'To send a physical document to a paper printer', isCorrect: false, explanation: 'Despite its historical name, Python print() does not interact with paper printers.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_2', text: 'To display text or values in the console/terminal', isCorrect: true, explanation: 'print() outputs data to the standard output stream (the terminal screen).' },
      { id: 'opt_3', text: 'To create a new variable in memory', isCorrect: false, explanation: 'Variables are created using assignment (=), not print().', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: 'To pause the program and wait for user typing', isCorrect: false, explanation: 'Waiting for user typing is done with input(), not print().', misconception_tag: 'INPUT_IS_STRING' }
    ],
    correct_answer: 'To display text or values in the console/terminal',
    explanation: 'In Python, print() is built-in to output human-readable information to the console screen.',
    hint: 'Think about where the output appears when you run code in the editor.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 10,
    estimated_time: 30,
    order: 2
  },
  {
    id: 'py_fnd_1_3',
    unit: 'unit_01',
    lesson: '1.4',
    section: '3. print()',
    concept: 'sequential_print',
    learning_objective: 'Understand sequential top-to-bottom execution of multiple print statements.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Predict what the following two lines will print:\n```python\nprint("Line 1")\nprint("Line 2")\n```',
    codeSnippet: 'print("Line 1")\nprint("Line 2")',
    expected_output: 'Line 1\nLine 2',
    options: [
      { id: 'opt_1', text: 'Line 1 and Line 2 on separate lines', isCorrect: true, explanation: 'By default, each call to print() adds an automatic newline character.' },
      { id: 'opt_2', text: 'Line 1 Line 2 on the same single line', isCorrect: false, explanation: 'Each print() statement ends with a newline unless overridden.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_3', text: 'Line 2 only (overwrites Line 1)', isCorrect: false, explanation: 'Python executes sequentially without erasing prior output.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: '"Line 1"\n"Line 2"', isCorrect: false, explanation: 'Quotes are not printed in console output.', misconception_tag: 'STRING_VS_NUMBER' }
    ],
    correct_answer: 'Line 1 and Line 2 on separate lines',
    explanation: 'Python executes statements one after another from top to bottom. Each print() ends with a newline, placing subsequent prints on the next line.',
    hint: 'Each print() call defaults to moving down to a new line.',
    mental_model: 'Think of print() like typing a line on a typewriter and pressing the Return key.',
    relevant_line: 'print("Line 1")',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 45,
    order: 3
  },
  {
    id: 'py_fnd_1_4',
    unit: 'unit_01',
    lesson: '1.4',
    section: '4. Strings',
    concept: 'print_syntax',
    learning_objective: 'Complete the print function call with correct closing syntax.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to print the word `Codolingo` to the console:\n```python\n____("Codolingo")\n```',
    codeSnippet: '____("Codolingo")',
    accepted_answers: ['print'],
    correct_answer: 'print',
    explanation: 'Python function names are lowercase. `print` is the exact name of the built-in output function.',
    hint: 'Function names in Python are case-sensitive. It starts with a lowercase p.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 30,
    order: 4
  },
  {
    id: 'py_fnd_1_5',
    unit: 'unit_01',
    lesson: '1.4',
    section: '5. Basic output',
    concept: 'write_first_print',
    learning_objective: 'Write a valid print statement with quotes and parentheses.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that prints exactly `Ready to code` to the screen.',
    starter_code: '# Write your code below\n',
    solution_code: 'print("Ready to code")',
    expected_output: 'Ready to code',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Output must be exactly "Ready to code"',
        expectedOutput: 'Ready to code',
        assertionPython: "assert _raw_stdout.strip() == 'Ready to code', f'Expected Ready to code, but got {_raw_stdout.strip()}'"
      },
      {
        id: 'tc_2',
        description: 'Uses the print function',
        expectedOutput: 'Ready to code',
        hidden: true,
        assertionPython: "assert 'print' in _user_code, 'Must use the print() function'"
      }
    ],
    explanation: '`print("Ready to code")` calls print with a string literal enclosed in double or single quotes.',
    hint: 'Enclose the text inside double quotes: print("Ready to code")',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_1_6',
    unit: 'unit_01',
    lesson: '1.4',
    section: '3. print()',
    concept: 'print_case_sensitivity',
    learning_objective: 'Debug a capitalization error in a Python print call.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the bug in the program below. When you run it, Python gives a `NameError` because capitalization matters in Python.',
    starter_code: 'Print("Hello World")',
    solution_code: 'print("Hello World")',
    expected_output: 'Hello World',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "Hello World" with lowercase print',
        expectedOutput: 'Hello World',
        assertionPython: "assert _raw_stdout.strip() == 'Hello World' and not _user_code.startswith('Print(')"
      },
      {
        id: 'tc_2',
        description: 'Hidden test: Case-sensitive print verified',
        expectedOutput: 'Hello World',
        hidden: true,
        assertionPython: "assert _raw_stdout.strip() == 'Hello World' and 'print(' in _user_code and 'Print(' not in _user_code"
      }
    ],
    progressive_hints: [
      'Look closely at the very first letter of the function name.',
      'Python is case-sensitive: Print with a capital P is not recognized as print().',
      'Change Print(...) to lowercase print(...).'
    ],
    explanation: 'Python is strictly case-sensitive. `Print`, `PRINT`, and `print` are treated as completely different names. The built-in function is lowercase `print`.',
    hint: 'Python built-in functions are lowercase.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_1_7',
    unit: 'unit_01',
    lesson: '1.4',
    section: '4. Strings',
    concept: 'quote_matching',
    learning_objective: 'Explain why mismatched quotation marks cause a SyntaxError.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at this code:\n```python\nprint("Python\')\n```\nWhy does Python refuse to run this program?',
    options: [
      { id: 'opt_1', text: 'Single quotes and double quotes were mixed without closing the opening quote', isCorrect: true, explanation: 'A string starting with a double quote must close with a double quote.' },
      { id: 'opt_2', text: 'Python does not allow the word "Python" inside strings', isCorrect: false, explanation: 'Any text can be placed inside strings.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_3', text: 'print() only accepts single quotes in modern Python', isCorrect: false, explanation: 'Both single quotes (\') and double quotes (") are completely valid in Python.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'The parentheses are missing commas', isCorrect: false, explanation: 'Single argument prints do not need commas.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Single quotes and double quotes were mixed without closing the opening quote',
    explanation: 'String delimiters must match. If you open with `"`, you must close with `"`. Mixing `"..."\'` leaves the string unterminated and causes a SyntaxError: unterminated string literal.',
    hint: 'Check the opening quote and the closing quote.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 45,
    order: 7
  },
  {
    id: 'py_fnd_1_8',
    unit: 'unit_01',
    lesson: '1.4',
    section: '5. Basic output',
    concept: 'apply_banner',
    learning_objective: 'Apply print statements to construct a multi-line ASCII banner.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'You are creating the startup screen for a console game. Write a Python program that prints the following 3 lines:\n\n```text\n== GAME START ==\nPlayer: Hero\n================\n```',
    starter_code: '# Print the 3 banner lines\n',
    solution_code: 'print("== GAME START ==")\nprint("Player: Hero")\nprint("================")',
    expected_output: '== GAME START ==\nPlayer: Hero\n================',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints all 3 lines in exact sequence',
        expectedOutput: '== GAME START ==\nPlayer: Hero\n================',
        assertionPython: "assert '== GAME START ==' in _raw_stdout and 'Player: Hero' in _raw_stdout and '================' in _raw_stdout"
      },
      {
        id: 'tc_2',
        description: 'Hidden test: Multi-line banner structure verified',
        expectedOutput: '== GAME START ==\nPlayer: Hero\n================',
        hidden: true,
        assertionPython: "assert len([l for l in _raw_stdout.strip().splitlines() if l]) == 3 and 'print' in _user_code"
      }
    ],
    explanation: 'Each print() statement outputs one line. Using three consecutive print() calls outputs each line in turn.',
    hint: 'Use 3 separate print() calls, one for each line.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 25,
    estimated_time: 90,
    order: 8
  },
  {
    id: 'py_fnd_1_9',
    unit: 'unit_01',
    lesson: '1.4',
    section: '3. print()',
    concept: 'trace_output_order',
    learning_objective: 'Trace the exact sequential output of multiple prints.',
    difficulty: 'easy',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the output line by line as Python runs this program:\n```python\nprint("Alpha")\nprint("Beta")\nprint("Gamma")\n```\nWhat is printed at each step?',
    trace_steps: [
      { step: 1, line: 1, code: 'print("Alpha")', variable: 'Output line 1', expectedValue: 'Alpha', hint: 'First statement executes' },
      { step: 2, line: 2, code: 'print("Beta")', variable: 'Output line 2', expectedValue: 'Beta', hint: 'Second statement executes' },
      { step: 3, line: 3, code: 'print("Gamma")', variable: 'Output line 3', expectedValue: 'Gamma', hint: 'Third statement executes' }
    ],
    explanation: 'Python executes strictly from top to bottom. Line 1 prints Alpha, Line 2 prints Beta, and Line 3 prints Gamma.',
    hint: 'Follow the execution order from line 1 down to line 3.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_1_10',
    unit: 'unit_01',
    lesson: '1.4',
    section: '4. Strings',
    concept: 'debug_missing_parentheses',
    learning_objective: 'Debug a missing closing parenthesis syntax error.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the syntax error in the code below. Notice that every opening parenthesis `(` must have a matching closing parenthesis `)`.',
    starter_code: 'print("System Online"',
    solution_code: 'print("System Online")',
    expected_output: 'System Online',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Successfully prints "System Online" with closed parenthesis',
        expectedOutput: 'System Online',
        assertionPython: "assert _raw_stdout.strip() == 'System Online' and _user_code.strip().endswith(')')"
      },
      {
        id: 'tc_2',
        description: 'Hidden test: Syntax error resolved with closed parenthesis',
        expectedOutput: 'System Online',
        hidden: true,
        assertionPython: "assert _raw_stdout.strip() == 'System Online' and _user_code.strip().endswith(')') and 'print(' in _user_code"
      }
    ],
    progressive_hints: [
      'Look at the end of the line. Does the parenthesis close?',
      'Count your parentheses: 1 opening `(` needs 1 closing `)`.',
      'Add `)` at the very end of the line: print("System Online")'
    ],
    explanation: 'Every opening delimiter `(` requires a matching closing delimiter `)`. Leaving it open causes a SyntaxError: unexpected EOF while parsing.',
    hint: 'Add a closing parenthesis ) at the end of the line.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_01: LessonStructure = {
  id: '1.4',
  unitId: 'unit_01',
  unitTitle: 'Unit 1: Python Foundations',
  title: 'The Print Function',
  slug: 'the-print-function',
  order: 4,
  description: 'Master how Python runs, calling print(), handling string literals, and avoiding syntax pitfalls.',
  estimatedMinutes: 8,
  xpReward: 30,
  sections: [
    '1. What Python does',
    '2. Running a Python program',
    '3. print()',
    '4. Strings',
    '5. Basic output'
  ],
  questions: LESSON_01_QUESTIONS
};

export const LESSON_02_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_2_1',
    unit: 'unit_02',
    lesson: '2.1',
    section: '1. What a variable represents',
    concept: 'variable_storage',
    learning_objective: 'Predict output when printing a variable holding a value.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Look at the following code:\n```python\nplayer_name = "Alex"\nprint(player_name)\n```\nWhat will this program print?',
    codeSnippet: 'player_name = "Alex"\nprint(player_name)',
    expected_output: 'Alex',
    options: [
      { id: 'opt_1', text: 'Alex', isCorrect: true, explanation: 'Python evaluates player_name, retrieves "Alex", and prints it.' },
      { id: 'opt_2', text: 'player_name', isCorrect: false, explanation: 'Notice player_name is NOT in quotes inside print(), so Python looks up its value rather than printing the word literally.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_3', text: '"Alex"', isCorrect: false, explanation: 'Quotes are not displayed in console output.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'This is completely valid variable creation and output.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Alex',
    explanation: 'A variable is a labeled name that references a value in memory. When passed to print() without quotes, Python evaluates the variable and prints the value it stores.',
    hint: 'Because there are no quotes around player_name inside print(), Python looks up the stored value.',
    mental_model: 'A variable is like a sticky label attached to a box. When you call its name, Python opens the box and inspects what is inside.',
    relevant_line: 'print(player_name)',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    repair_concept: 'variables_vs_literals',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_2_2',
    unit: 'unit_02',
    lesson: '2.1',
    section: '2. Creating a variable',
    concept: 'variable_trace_linear',
    learning_objective: 'Trace the value of a variable step by step across consecutive lines.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `x` line by line as Python runs:\n```python\nx = 5\nx = x + 2\nx = x * 2\n```\nWhat is the value of `x` after each line finishes?',
    trace_steps: [
      { step: 1, line: 1, code: 'x = 5', variable: 'Value of x', expectedValue: '5', hint: 'x is initialized to 5' },
      { step: 2, line: 2, code: 'x = x + 2', variable: 'Value of x', expectedValue: '7', hint: '5 + 2 evaluates to 7' },
      { step: 3, line: 3, code: 'x = x * 2', variable: 'Value of x', expectedValue: '14', hint: '7 * 2 evaluates to 14' }
    ],
    explanation: 'Line 1 sets x to 5. Line 2 reads x (5), adds 2 to get 7, and assigns 7 back into x. Line 3 reads x (7), multiplies by 2, and assigns 14 back into x.',
    hint: 'Evaluate the right side of the equals sign first, then assign the result into the variable on the left.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 2
  },
  {
    id: 'py_fnd_2_3',
    unit: 'unit_02',
    lesson: '2.1',
    section: '3. Assigning values',
    concept: 'variable_assignment_syntax',
    learning_objective: 'Complete the statement to assign a value into a variable.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the code to store the name `"Ganesh"` in the variable `name` and then print it:\n```python\nname = "Ganesh"\nprint(____)\n```',
    codeSnippet: 'name = "Ganesh"\nprint(____)',
    accepted_answers: ['name'],
    correct_answer: 'name',
    explanation: 'To print the value held in the variable `name`, we pass `name` into print() without quotes.',
    hint: 'Fill in the variable name that was assigned on the first line.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_2_4',
    unit: 'unit_02',
    lesson: '2.1',
    section: '4. Reassigning values',
    concept: 'predict_reassignment',
    learning_objective: 'Predict the final value of a variable after an increment reassignment.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What is printed by this program?\n```python\nscore = 20\nscore = score + 5\nprint(score)\n```',
    codeSnippet: 'score = 20\nscore = score + 5\nprint(score)',
    expected_output: '25',
    options: [
      { id: 'opt_1', text: '25', isCorrect: true, explanation: 'Python evaluates score + 5 (20 + 5 = 25) and reassigns 25 to score.' },
      { id: 'opt_2', text: '20', isCorrect: false, explanation: 'The second line reassigns score to 25, so 20 is overwritten.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_3', text: '205', isCorrect: false, explanation: 'Both operands are numbers (integers), so mathematical addition is performed, not string concatenation.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_4', text: 'Error: Cannot use score on both sides of =', isCorrect: false, explanation: 'In Python, = is assignment, not algebraic equality. The right side is computed first, then stored in the left.', misconception_tag: 'ASSIGNMENT_VS_COMPARISON' }
    ],
    correct_answer: '25',
    explanation: 'The right-hand side `score + 5` is evaluated first using the current value of `score` (20), giving 25. Then 25 is stored back into `score`.',
    hint: 'Compute 20 + 5 first, then store it back into score.',
    mental_model: 'The equals sign (=) means "calculate the right side and put the result into the box on the left".',
    relevant_line: 'score = score + 5',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_2_5',
    unit: 'unit_02',
    lesson: '2.1',
    section: '5. Reading a variable',
    concept: 'write_variable_creation',
    learning_objective: 'Create a variable, store a number, and print the variable.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Create a variable called `age` and store the value `18` in it. Then print `age`.',
    starter_code: '# Write your code below\n',
    solution_code: 'age = 18\nprint(age)',
    expected_output: '18',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Variable age should exist in the program',
        expectedOutput: '18',
        assertionPython: "assert 'age' in _user_namespace, 'Variable age was not found in your program'"
      },
      {
        id: 'tc_2',
        description: 'Variable age should equal 18',
        expectedOutput: '18',
        hidden: true,
        assertionPython: "assert _user_namespace.get('age') == 18, f'Expected age to be 18, got {_user_namespace.get(\"age\")}'"
      },
      {
        id: 'tc_3',
        description: 'Program should print 18',
        expectedOutput: '18',
        assertionPython: "assert _raw_stdout.strip() == '18', f'Expected printed output 18, got {_raw_stdout.strip()}'"
      }
    ],
    explanation: 'Line 1 `age = 18` creates the variable and assigns 18 to it. Line 2 `print(age)` displays its value.',
    hint: 'First line: age = 18. Second line: print(age)',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_2_6',
    unit: 'unit_02',
    lesson: '2.1',
    section: '5. Reading a variable',
    concept: 'debug_case_mismatch',
    learning_objective: 'Debug a NameError caused by mismatched variable casing.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the bug in the program below. Running this raises `NameError: name \'User_Score\' is not defined` because the variable name is capitalized differently.',
    starter_code: 'user_score = 95\nprint(User_Score)',
    solution_code: 'user_score = 95\nprint(user_score)',
    expected_output: '95',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints 95 without casing errors',
        expectedOutput: '95',
        assertionPython: "assert _raw_stdout.strip() == '95' and 'user_score' in _user_code and 'User_Score' not in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test: user_score variable identifier correctly matched',
        expectedOutput: '95',
        hidden: true,
        assertionPython: "assert _user_namespace.get('user_score') == 95 and 'print(user_score)' in _user_code.replace(' ', '')"
      }
    ],
    progressive_hints: [
      'Compare how user_score is spelled in line 1 vs line 2.',
      'Python variables are case-sensitive: user_score and User_Score are completely different names.',
      'Change User_Score inside print() to lowercase user_score.'
    ],
    explanation: 'In Python, variable identifiers are strictly case-sensitive. `user_score` is not the same identifier as `User_Score`.',
    hint: 'Make the spelling in print() match the lowercase variable definition.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_2_7',
    unit: 'unit_02',
    lesson: '2.1',
    section: '4. Reassigning values',
    concept: 'reason_variable_reassignment',
    learning_objective: 'Explain why a variable holds only its most recent value.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\ncoins = 10\ncoins = 25\nprint(coins)\n```\nWhy does this program print `25` instead of `10` or `35`?',
    options: [
      { id: 'opt_1', text: 'Assigning a new value to a variable overwrites whatever value it held previously', isCorrect: true, explanation: 'Variables only hold one value at a time; the latest assignment replaces the old one.' },
      { id: 'opt_2', text: 'Python automatically adds the values together', isCorrect: false, explanation: 'The = operator does not add; it replaces.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_3', text: 'Variables always choose the larger number', isCorrect: false, explanation: 'Python follows sequential execution, not numerical size.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: '10 was stored in a temporary hidden cache', isCorrect: false, explanation: 'The reference to 10 is replaced entirely by 25.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: 'Assigning a new value to a variable overwrites whatever value it held previously',
    explanation: 'A variable can only hold a single value at any given moment. When you assign `coins = 25`, the previous value `10` is discarded.',
    hint: 'Think of a variable as a whiteboard: writing a new value wipes away the old one.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 7
  },
  {
    id: 'py_fnd_2_8',
    unit: 'unit_02',
    lesson: '2.1',
    section: '5. Reading a variable',
    concept: 'apply_score_tracking',
    learning_objective: 'Apply variable reassignment to calculate a player score update.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'In a game, a player starts with `100` points. They then earn `50` bonus points. Write a Python script that:\n1. Creates a variable `points` set to `100`\n2. Reassigns `points` to add `50` to its current value\n3. Prints `points`',
    starter_code: '# Track the player points\n',
    solution_code: 'points = 100\npoints = points + 50\nprint(points)',
    expected_output: '150',
    test_cases: [
      {
        id: 'tc_1',
        description: 'points starts at 100 and ends at 150',
        expectedOutput: '150',
        hidden: true,
        assertionPython: "assert _user_namespace.get('points') == 150, f'Expected points to be 150, got {_user_namespace.get(\"points\")}'"
      },
      {
        id: 'tc_2',
        description: 'Program prints 150',
        expectedOutput: '150',
        assertionPython: "assert _raw_stdout.strip() == '150', f'Expected printed output 150, got {_raw_stdout.strip()}'"
      }
    ],
    explanation: '`points = 100` followed by `points = points + 50` increments the score to 150 and prints it.',
    hint: 'Start with points = 100, then points = points + 50, then print(points)',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 25,
    estimated_time: 60,
    order: 8
  },
  {
    id: 'py_fnd_2_9',
    unit: 'unit_02',
    lesson: '2.1',
    section: '4. Reassigning values',
    concept: 'trace_copy_values',
    learning_objective: 'Trace independent values across multiple variable assignments.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `b` across these statements:\n```python\na = 10\nb = a\na = 99\n```\nWhat is the value of `b` after each line?',
    trace_steps: [
      { step: 1, line: 1, code: 'a = 10', variable: 'Value of b', expectedValue: 'None', hint: 'b does not exist yet' },
      { step: 2, line: 2, code: 'b = a', variable: 'Value of b', expectedValue: '10', hint: 'b copies the current value of a (10)' },
      { step: 3, line: 3, code: 'a = 99', variable: 'Value of b', expectedValue: '10', hint: 'Changing a does NOT change b!' }
    ],
    explanation: 'When `b = a` executes, `b` receives the value that `a` currently holds (10). When `a` is later changed to 99, `b` still holds 10. Primitive values are copied by value, not linked by a live wire.',
    hint: 'Changing variable a later does not automatically update variable b.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 9
  },
  {
    id: 'py_fnd_2_10',
    unit: 'unit_02',
    lesson: '2.1',
    section: '2. Creating a variable',
    concept: 'debug_invalid_variable_name',
    learning_objective: 'Debug an invalid variable name that starts with a number.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the syntax error in the code below. In Python, variable names cannot start with a digit (like `1st`).',
    starter_code: '1st_place = "Gold"\nprint(1st_place)',
    solution_code: 'first_place = "Gold"\nprint(first_place)',
    expected_output: 'Gold',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "Gold" with a valid identifier name',
        expectedOutput: 'Gold',
        assertionPython: "assert _raw_stdout.strip() == 'Gold' and not _user_code.startswith('1st')"
      },
      {
        id: 'tc_2',
        description: 'Hidden test: valid identifier used in assignment and print',
        expectedOutput: 'Gold',
        hidden: true,
        assertionPython: "assert _raw_stdout.strip() == 'Gold' and '1st' not in _user_code and ('first_place' in _user_namespace or 'place_1' in _user_namespace)"
      }
    ],
    progressive_hints: [
      'Variable names cannot begin with numbers like 1, 2, or 3.',
      'Rename 1st_place to first_place or place_1.',
      'Change both the assignment and the print statement to use first_place.'
    ],
    explanation: 'Python identifier naming rules: names must start with a letter (a-z, A-Z) or underscore (_). They can contain numbers, but cannot start with one.',
    hint: 'Change 1st_place to first_place in both lines.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_02: LessonStructure = {
  id: '2.1',
  unitId: 'unit_02',
  unitTitle: 'Unit 2: Variables and Data',
  title: 'Variables',
  slug: 'variables',
  order: 1,
  description: 'Understand how variables store, read, and update state in memory without common naming and scoping traps.',
  estimatedMinutes: 9,
  xpReward: 30,
  sections: [
    '1. What a variable represents',
    '2. Creating a variable',
    '3. Assigning values',
    '4. Reassigning values',
    '5. Reading a variable'
  ],
  questions: LESSON_02_QUESTIONS
};

export const LESSON_03_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_3_1',
    unit: 'unit_03',
    lesson: '3.1',
    section: '6. Operator precedence',
    concept: 'arithmetic_precedence',
    learning_objective: 'Predict output of mixed arithmetic involving multiplication and addition.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print without parentheses?\n```python\nresult = 2 + 3 * 4\nprint(result)\n```',
    codeSnippet: 'result = 2 + 3 * 4\nprint(result)',
    expected_output: '14',
    options: [
      { id: 'opt_1', text: '14', isCorrect: true, explanation: 'Multiplication (*) has higher precedence than addition (+). 3 * 4 is 12, and 2 + 12 is 14.' },
      { id: 'opt_2', text: '20', isCorrect: false, explanation: 'Computing left to right ((2 + 3) * 4) ignores standard mathematical operator precedence.', misconception_tag: 'PRECEDENCE_CONFUSION' },
      { id: 'opt_3', text: '24', isCorrect: false, explanation: 'Check your arithmetic: 3 * 4 is 12, then add 2.', misconception_tag: 'PRECEDENCE_CONFUSION' },
      { id: 'opt_4', text: '234', isCorrect: false, explanation: 'These are numbers, not text strings.', misconception_tag: 'STRING_VS_NUMBER' }
    ],
    correct_answer: '14',
    explanation: 'Python follows standard PEMDAS order of operations: multiplication (*) happens before addition (+). Thus `3 * 4 = 12`, then `2 + 12 = 14`.',
    hint: 'Multiplication is computed before addition.',
    mental_model: 'Multiplication binds tighter than addition, like words in a sentence before punctuation.',
    relevant_line: 'result = 2 + 3 * 4',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    repair_concept: 'operator_precedence',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_3_2',
    unit: 'unit_03',
    lesson: '3.1',
    section: '5. Division',
    concept: 'float_division_type',
    learning_objective: 'Explain why standard division in Python always results in a float.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\nval = 10 / 2\nprint(val)\n```\nWhat does this print, and why?',
    options: [
      { id: 'opt_1', text: '5.0, because single slash (/) division always returns a float in Python', isCorrect: true, explanation: 'Python 3 always returns a floating-point number with a decimal point from single slash division.' },
      { id: 'opt_2', text: '5, because 10 divides evenly by 2 into an integer', isCorrect: false, explanation: 'Even when division divides evenly, single slash / always produces a float.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_3', text: 'Error, because integers cannot be divided', isCorrect: false, explanation: 'Division between integers is standard arithmetic in Python.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: '0, because it only returns the remainder', isCorrect: false, explanation: 'Remainder is computed by the modulo operator (%), not /.', misconception_tag: 'WRONG_OPERATOR' }
    ],
    correct_answer: '5.0, because single slash (/) division always returns a float in Python',
    explanation: 'In Python, the `/` operator always performs true float division, giving `5.0`. If you want integer floor division, you use `//`.',
    hint: 'Single slash division always produces a number with a decimal point.',
    misconception_tag: 'WRONG_TYPE',
    xp: 15,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_3_3',
    unit: 'unit_03',
    lesson: '3.1',
    section: '4. Multiplication',
    concept: 'arithmetic_syntax_multiply',
    learning_objective: 'Complete an arithmetic statement using the asterisk multiplication operator.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to calculate the area of a rectangle with `width = 5` and `height = 8`:\n```python\nwidth = 5\nheight = 8\narea = width ____ height\nprint(area)\n```',
    codeSnippet: 'width = 5\nheight = 8\narea = width ____ height\nprint(area)',
    accepted_answers: ['*'],
    correct_answer: '*',
    explanation: 'In Python, the asterisk `*` is the arithmetic operator for multiplication. `x` is not valid Python syntax for multiplying numbers.',
    hint: 'Use the asterisk symbol above the number 8 key.',
    misconception_tag: 'WRONG_OPERATOR',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_3_4',
    unit: 'unit_03',
    lesson: '3.1',
    section: '6. Operator precedence',
    concept: 'parentheses_precedence',
    learning_objective: 'Predict the outcome of overriding precedence using parentheses.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Now observe parentheses grouping the addition first. What will this program print?\n```python\ntotal = (2 + 3) * 4\nprint(total)\n```',
    codeSnippet: 'total = (2 + 3) * 4\nprint(total)',
    expected_output: '20',
    options: [
      { id: 'opt_1', text: '20', isCorrect: true, explanation: 'Parentheses force (2 + 3) to evaluate first (5), and 5 * 4 = 20.' },
      { id: 'opt_2', text: '14', isCorrect: false, explanation: 'Parentheses take precedence over multiplication.', misconception_tag: 'PRECEDENCE_CONFUSION' },
      { id: 'opt_3', text: '24', isCorrect: false, explanation: 'Check the addition inside parentheses: 2 + 3 is 5.', misconception_tag: 'PRECEDENCE_CONFUSION' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'Parentheses are valid grouping syntax in Python math.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: '20',
    explanation: 'Parentheses `()` have the highest precedence in Python. `(2 + 3)` evaluates to 5 first, then `5 * 4 = 20`.',
    hint: 'Calculate inside the parentheses first.',
    mental_model: 'Parentheses create an express lane: whatever is inside them must be resolved before other operators can touch it.',
    relevant_line: 'total = (2 + 3) * 4',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_3_5',
    unit: 'unit_03',
    lesson: '3.1',
    section: '2. Addition',
    concept: 'write_arithmetic_code',
    learning_objective: 'Write code to calculate and print the total cost of two items.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'A book costs `25` dollars and a pen costs `5` dollars. Write a Python program that:\n1. Creates a variable `book` equal to `25`\n2. Creates a variable `pen` equal to `5`\n3. Creates a variable `total` equal to `book + pen`\n4. Prints `total`',
    starter_code: '# Calculate total cost\n',
    solution_code: 'book = 25\npen = 5\ntotal = book + pen\nprint(total)',
    expected_output: '30',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Variables book and pen should equal 25 and 5',
        expectedOutput: '30',
        assertionPython: "assert _user_namespace.get('book') == 25 and _user_namespace.get('pen') == 5"
      },
      {
        id: 'tc_2',
        description: 'Variable total should equal 30',
        expectedOutput: '30',
        assertionPython: "assert _user_namespace.get('total') == 30"
      },
      {
        id: 'tc_3',
        description: 'Program prints 30',
        expectedOutput: '30',
        assertionPython: "assert _raw_stdout.strip() == '30'",
        hidden: true
      }
    ],
    explanation: 'We store numbers in variables `book` and `pen`, sum them into `total`, and print the result `30`.',
    hint: 'book = 25, pen = 5, total = book + pen, print(total)',
    misconception_tag: 'WRONG_OPERATOR',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_3_6',
    unit: 'unit_03',
    lesson: '3.1',
    section: '6. Operator precedence',
    concept: 'debug_discount_formula',
    learning_objective: 'Debug an arithmetic bug caused by missing grouping parentheses.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A store wants to find the average of two test scores: 80 and 100. The developer wrote the code below, but it prints 130.0 instead of 90.0! Fix the formula using parentheses.',
    starter_code: 'score1 = 80\nscore2 = 100\naverage = score1 + score2 / 2\nprint(average)',
    solution_code: 'score1 = 80\nscore2 = 100\naverage = (score1 + score2) / 2\nprint(average)',
    expected_output: '90.0',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly computes average as 90.0 with parentheses',
        expectedOutput: '90.0',
        assertionPython: "assert float(_raw_stdout.strip()) == 90.0 and '(' in _user_code and _user_namespace.get('average') == 90.0"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying average variable calculation',
        expectedOutput: '90.0',
        assertionPython: "assert _user_namespace.get('average') == 90.0",
        hidden: true
      }
    ],
    progressive_hints: [
      'In Python, division happens before addition. 100 / 2 = 50, then 80 + 50 = 130.',
      'To average two numbers, you must add them together first before dividing by 2.',
      'Wrap (score1 + score2) in parentheses: average = (score1 + score2) / 2'
    ],
    explanation: 'Without parentheses, `score2 / 2` (50) is calculated first, then added to 80 (130). Adding parentheses `(score1 + score2) / 2` forces the sum to happen first (180 / 2 = 90.0).',
    hint: 'Wrap the addition inside parentheses: (score1 + score2) / 2',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 6
  },
  {
    id: 'py_fnd_3_7',
    unit: 'unit_03',
    lesson: '3.1',
    section: '2. Addition',
    concept: 'trace_accumulator',
    learning_objective: 'Trace an accumulator variable undergoing addition and subtraction.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `balance` step by step:\n```python\nbalance = 100\nbalance = balance + 50\nbalance = balance - 20\n```\nWhat is `balance` after each line finishes?',
    trace_steps: [
      { step: 1, line: 1, code: 'balance = 100', variable: 'Value of balance', expectedValue: '100', hint: 'Initial balance' },
      { step: 2, line: 2, code: 'balance = balance + 50', variable: 'Value of balance', expectedValue: '150', hint: '100 + 50' },
      { step: 3, line: 3, code: 'balance = balance - 20', variable: 'Value of balance', expectedValue: '130', hint: '150 - 20' }
    ],
    explanation: 'balance starts at 100. Adding 50 brings it to 150. Subtracting 20 leaves 130.',
    hint: 'Track how each line updates the single balance variable.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_3_8',
    unit: 'unit_03',
    lesson: '3.1',
    section: '5. Division',
    concept: 'apply_time_conversion',
    learning_objective: 'Apply integer division // and remainder % to convert minutes to hours and minutes.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'You have `130` minutes. Write a Python script that calculates how many hours and remaining minutes that is.\n1. Set `total_minutes = 130`\n2. Set `hours = total_minutes // 60` (integer division)\n3. Set `minutes = total_minutes % 60` (remainder / modulo)\n4. Print `hours` then print `minutes` on separate lines',
    starter_code: '# Convert 130 minutes into hours and remaining minutes\n',
    solution_code: 'total_minutes = 130\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)',
    expected_output: '2\n10',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Computes 2 hours and 10 minutes',
        expectedOutput: '2\n10',
        assertionPython: "assert _user_namespace.get('hours') == 2 and _user_namespace.get('minutes') == 10"
      },
      {
        id: 'tc_2',
        description: 'Prints hours and minutes',
        expectedOutput: '2\n10',
        assertionPython: "assert _raw_stdout.strip() == '2\\n10'",
        hidden: true
      }
    ],
    explanation: '`130 // 60` computes full hours (2), and `130 % 60` computes remaining leftover minutes (10).',
    hint: 'hours = total_minutes // 60, minutes = total_minutes % 60',
    misconception_tag: 'WRONG_OPERATOR',
    xp: 25,
    estimated_time: 90,
    order: 8
  },
  {
    id: 'py_fnd_3_9',
    unit: 'unit_03',
    lesson: '3.1',
    section: '5. Division',
    concept: 'modulo_remainder_prediction',
    learning_objective: 'Predict the result of the modulo remainder operator %.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nremainder = 14 % 4\nprint(remainder)\n```',
    codeSnippet: 'remainder = 14 % 4\nprint(remainder)',
    expected_output: '2',
    options: [
      { id: 'opt_1', text: '2', isCorrect: true, explanation: '4 goes into 14 three times (12), with a remainder of 2.' },
      { id: 'opt_2', text: '3', isCorrect: false, explanation: '3 is the quotient (14 // 4), not the remainder.', misconception_tag: 'WRONG_OPERATOR' },
      { id: 'opt_3', text: '3.5', isCorrect: false, explanation: '3.5 is the float division result (14 / 4), not the modulo remainder.', misconception_tag: 'WRONG_OPERATOR' },
      { id: 'opt_4', text: '0', isCorrect: false, explanation: '14 does not divide evenly by 4.', misconception_tag: 'WRONG_OPERATOR' }
    ],
    correct_answer: '2',
    explanation: 'The `%` operator returns the remainder after division. 14 divided by 4 is 3 with 2 left over. Thus `14 % 4 = 2`.',
    hint: 'Think of dividing 14 candies among 4 friends equally. How many are left in the jar?',
    misconception_tag: 'WRONG_OPERATOR',
    xp: 15,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_3_10',
    unit: 'unit_03',
    lesson: '3.1',
    section: '3. Subtraction',
    concept: 'debug_negative_order',
    learning_objective: 'Debug operand order in subtraction to prevent negative results.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'A cashier has a 50 dollar bill and purchases an item for 15 dollars. The change should be 35 dollars, but this code prints -35! Fix the subtraction order.',
    starter_code: 'paid = 50\ncost = 15\nchange = cost - paid\nprint(change)',
    solution_code: 'paid = 50\ncost = 15\nchange = paid - cost\nprint(change)',
    expected_output: '35',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly prints 35 for change',
        expectedOutput: '35',
        assertionPython: "assert _raw_stdout.strip() == '35' and _user_namespace.get('change') == 35"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying change variable and output',
        expectedOutput: '35',
        assertionPython: "assert _user_namespace.get('change') == 35",
        hidden: true
      }
    ],
    progressive_hints: [
      'Subtraction is not commutative: 15 - 50 is -35, but 50 - 15 is 35.',
      'Change is calculated as the amount paid minus the cost.',
      'Change line 3 to: change = paid - cost'
    ],
    explanation: 'Order matters in subtraction! `paid - cost` gives `50 - 15 = 35`, whereas `cost - paid` gives `-35`.',
    hint: 'Switch the order: paid - cost',
    misconception_tag: 'WRONG_OPERATOR',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_03: LessonStructure = {
  id: '3.1',
  unitId: 'unit_03',
  unitTitle: 'Unit 3: Operators and Math',
  title: 'Arithmetic Operators',
  slug: 'arithmetic-operators',
  order: 1,
  description: 'Master arithmetic operations, division types (// vs / vs %), and operator precedence rules.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. Integers',
    '2. Addition',
    '3. Subtraction',
    '4. Multiplication',
    '5. Division',
    '6. Operator precedence'
  ],
  questions: LESSON_03_QUESTIONS
};

export const LESSON_04_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_4_1',
    unit: 'unit_02',
    lesson: '2.4',
    section: '3. Concatenation',
    concept: 'string_concatenation',
    learning_objective: 'Predict the result of concatenating two string literals with +.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nlang = "Python" + "3"\nprint(lang)\n```',
    codeSnippet: 'lang = "Python" + "3"\nprint(lang)',
    expected_output: 'Python3',
    options: [
      { id: 'opt_1', text: 'Python3', isCorrect: true, explanation: 'When both operands are strings, the + operator concatenates (joins) them without adding spaces.' },
      { id: 'opt_2', text: 'Python 3', isCorrect: false, explanation: 'The + operator does not insert spaces automatically. It glues the strings end-to-end.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_3', text: 'Error: Cannot add numbers to text', isCorrect: false, explanation: '"3" is inside quotes, so it is a string, not a number.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_4', text: 'Python+3', isCorrect: false, explanation: 'The + symbol is an operator, not part of the printed text.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Python3',
    explanation: 'When both sides of `+` are strings, Python performs string concatenation, joining them end-to-end into a single string `Python3`.',
    hint: 'Both "Python" and "3" are strings. The + operator glues strings together.',
    mental_model: 'Think of + with strings like gluing train cars together: car A attaches directly to car B.',
    relevant_line: 'lang = "Python" + "3"',
    misconception_tag: 'STRING_VS_NUMBER',
    repair_concept: 'string_concatenation',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_4_2',
    unit: 'unit_02',
    lesson: '2.4',
    section: '3. Concatenation',
    concept: 'type_error_string_plus_int',
    learning_objective: 'Identify the TypeError caused by concatenating a string and an integer.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Look at the following code:\n```python\nage = 18\nprint("I am " + age)\n```\nWhat will happen when you run this program?',
    codeSnippet: 'age = 18\nprint("I am " + age)',
    expected_output: 'TypeError',
    options: [
      { id: 'opt_1', text: 'TypeError: can only concatenate str (not "int") to str', isCorrect: true, explanation: 'Python refuses to use + between a string and an integer because it does not know whether to add mathematically or join text.' },
      { id: 'opt_2', text: 'I am 18', isCorrect: false, explanation: 'In Python (unlike JavaScript), numbers are NOT automatically converted to strings when using +.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_3', text: 'I am age', isCorrect: false, explanation: 'age is a variable holding 18, not a literal string "age".', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: '18', isCorrect: false, explanation: '"I am " is not ignored; an error occurs before anything prints.', misconception_tag: 'STRING_VS_NUMBER' }
    ],
    correct_answer: 'TypeError: can only concatenate str (not "int") to str',
    explanation: 'Python is strongly typed. `+` means numerical addition for numbers and concatenation for strings. Attempting to concatenate `"I am "` (str) with `18` (int) raises a `TypeError`.',
    hint: 'Python does not automatically convert numbers to strings when using the + operator.',
    mental_model: 'Python keeps strings and numbers in separate worlds. To join a number with text, you must explicitly convert it using str(age) or separate with a comma in print().',
    relevant_line: 'print("I am " + age)',
    repair_question: {
      prompt: 'How can you safely display both "Score: " and the number 100 without a TypeError?',
      options: [
        { id: 'rep_1', text: 'print("Score:", 100) or print("Score: " + str(100))', isCorrect: true, explanation: 'Passing multiple arguments to print() or using str() converts cleanly.' },
        { id: 'rep_2', text: 'print("Score: " + 100)', isCorrect: false, explanation: 'This raises a TypeError.' }
      ],
      correctAnswer: 'print("Score:", 100) or print("Score: " + str(100))',
      explanation: 'Using a comma in print() separates arguments and prints any type safely with an automatic space.'
    },
    misconception_tag: 'STRING_VS_NUMBER',
    repair_concept: 'string_int_combination',
    xp: 20,
    estimated_time: 60,
    order: 2
  },
  {
    id: 'py_fnd_4_3',
    unit: 'unit_02',
    lesson: '2.4',
    section: '3. Concatenation',
    concept: 'complete_full_name',
    learning_objective: 'Complete string concatenation to include a spacing delimiter.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement so that `full_name` contains `"Ada Lovelace"` with a space between them:\n```python\nfirst = "Ada"\nlast = "Lovelace"\nfull_name = first + ____ + last\nprint(full_name)\n```',
    codeSnippet: 'first = "Ada"\nlast = "Lovelace"\nfull_name = first + ____ + last\nprint(full_name)',
    accepted_answers: ['" "', "' '"],
    correct_answer: '" "',
    explanation: 'Because `+` does not insert spaces automatically, we must concatenate an explicit space string `" "` between `first` and `last`.',
    hint: 'Add a string containing a single space: " "',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_4_4',
    unit: 'unit_02',
    lesson: '2.4',
    section: '4. Repetition',
    concept: 'string_repetition_operator',
    learning_objective: 'Predict the result of repeating a string using the * operator.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\ncheer = "Go!" * 3\nprint(cheer)\n```',
    codeSnippet: 'cheer = "Go!" * 3\nprint(cheer)',
    expected_output: 'Go!Go!Go!',
    options: [
      { id: 'opt_1', text: 'Go!Go!Go!', isCorrect: true, explanation: 'Multiplying a string by an integer n repeats the string n times.' },
      { id: 'opt_2', text: 'Go! Go! Go!', isCorrect: false, explanation: 'Repetition repeats the exact characters without injecting spaces.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_3', text: 'Error: Cannot multiply text', isCorrect: false, explanation: 'Python allows string * int to repeat strings.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: 'Go! * 3', isCorrect: false, explanation: 'The * operator is executed, not printed.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Go!Go!Go!',
    explanation: 'In Python, multiplying a string by an integer `string * n` performs string repetition, duplicating the text `n` times in sequence.',
    hint: 'Think of "Go!" repeated 3 times with no spaces added.',
    misconception_tag: 'WRONG_TYPE',
    xp: 15,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_4_5',
    unit: 'unit_02',
    lesson: '2.4',
    section: '2. String variables',
    concept: 'write_greeting_generator',
    learning_objective: 'Create string variables and print a greeting combining them.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Create two variables:\n1. `greeting = "Hello"`\n2. `target = "World"`\n\nThen print them combined with a comma and space: `Hello, World!`',
    starter_code: '# Create the variables and print the combined greeting\n',
    solution_code: 'greeting = "Hello"\ntarget = "World"\nprint(greeting + ", " + target + "!")',
    expected_output: 'Hello, World!',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Outputs exactly "Hello, World!"',
        expectedOutput: 'Hello, World!',
        assertionPython: "assert _raw_stdout.strip() == 'Hello, World!'"
      },
      {
        id: 'tc_2',
        description: 'Variables greeting and target exist',
        expectedOutput: 'Hello, World!',
        assertionPython: "assert _user_namespace.get('greeting') == 'Hello' and _user_namespace.get('target') == 'World'",
        hidden: true
      }
    ],
    explanation: 'We create the two string variables, concatenate them with `", "` and `"!"`, and print the result.',
    hint: 'greeting = "Hello"\ntarget = "World"\nprint(greeting + ", " + target + "!")',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_4_6',
    unit: 'unit_02',
    lesson: '2.4',
    section: '3. Concatenation',
    concept: 'debug_string_concatenation_error',
    learning_objective: 'Debug a TypeError when combining a string with an integer score.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the bug in the program below. It crashes with `TypeError: can only concatenate str (not "int") to str`. Fix it by converting `score` to a string using `str(score)` or using a comma in `print()`.',
    starter_code: 'score = 100\nprint("Your score is: " + score)',
    solution_code: 'score = 100\nprint("Your score is: " + str(score))',
    expected_output: 'Your score is: 100',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Successfully prints "Your score is: 100" without TypeError',
        expectedOutput: 'Your score is: 100',
        assertionPython: "assert 'Your score is: 100' in _raw_stdout.strip() and _user_namespace.get('score') == 100"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying score variable and conversion',
        expectedOutput: 'Your score is: 100',
        assertionPython: "assert _user_namespace.get('score') == 100 and _raw_stdout.strip() == 'Your score is: 100'",
        hidden: true
      }
    ],
    progressive_hints: [
      'You cannot use + directly between a string and an integer.',
      'Convert the integer to text using str(score): print("Your score is: " + str(score)).',
      'Alternatively, use a comma: print("Your score is:", score).'
    ],
    explanation: 'To combine numbers and strings with `+`, you must convert the number with `str(score)`. Alternatively, `print("Your score is:", score)` passes them as two arguments.',
    hint: 'Wrap score with str(score) or replace + with a comma.',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 20,
    estimated_time: 60,
    order: 6
  },
  {
    id: 'py_fnd_4_7',
    unit: 'unit_02',
    lesson: '2.4',
    section: '1. String literals',
    concept: 'reason_variable_vs_literal',
    learning_objective: 'Explain the critical difference between print(name) and print("name").',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\nname = "Maya"\nprint("name")\n```\nWhat is printed and why?',
    options: [
      { id: 'opt_1', text: 'name, because "name" is in quotes so Python treats it as literal text rather than the variable', isCorrect: true, explanation: 'Anything inside quotation marks is treated as literal characters, not a variable identifier.' },
      { id: 'opt_2', text: 'Maya, because Python knows name is a variable holding Maya', isCorrect: false, explanation: 'Quotation marks disable variable lookup. Python prints the literal word "name".', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_3', text: 'Error: Duplicate name', isCorrect: false, explanation: 'This is completely valid syntax.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'Maya Maya', isCorrect: false, explanation: 'Only the single argument is evaluated and printed.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: 'name, because "name" is in quotes so Python treats it as literal text rather than the variable',
    explanation: 'Quotation marks define a string literal. `print("name")` prints the four letters n-a-m-e. To print the contents of the variable, write `print(name)` without quotes.',
    hint: 'Quotes tell Python: treat this literally as text, do not search for a variable.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 7
  },
  {
    id: 'py_fnd_4_8',
    unit: 'unit_02',
    lesson: '2.4',
    section: '5. String output',
    concept: 'apply_receipt_formatter',
    learning_objective: 'Apply string concatenation to format an itemized receipt line.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'You are writing the receipt printer for a coffee shop. Write a program that:\n1. Sets `item = "Coffee"`\n2. Sets `price = "3.50"`\n3. Prints: `Item: Coffee | Price: $3.50`',
    starter_code: '# Format the receipt line\n',
    solution_code: 'item = "Coffee"\nprice = "3.50"\nprint("Item: " + item + " | Price: $" + price)',
    expected_output: 'Item: Coffee | Price: $3.50',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints formatted receipt line',
        expectedOutput: 'Item: Coffee | Price: $3.50',
        assertionPython: "assert _raw_stdout.strip() == 'Item: Coffee | Price: $3.50' and _user_namespace.get('item') == 'Coffee'"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying variables and price',
        expectedOutput: 'Item: Coffee | Price: $3.50',
        assertionPython: "assert _user_namespace.get('price') == '3.50' and 'Coffee' in _raw_stdout",
        hidden: true
      }
    ],
    explanation: 'Concatenating `"Item: "` with `item`, `" | Price: $"`, and `price` constructs the complete formatted line.',
    hint: 'print("Item: " + item + " | Price: $" + price)',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 25,
    estimated_time: 75,
    order: 8
  },
  {
    id: 'py_fnd_4_9',
    unit: 'unit_02',
    lesson: '2.4',
    section: '3. Concatenation',
    concept: 'trace_string_builder',
    learning_objective: 'Trace a string accumulator growing through consecutive concatenations.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `msg` line by line:\n```python\nmsg = "A"\nmsg = msg + "B"\nmsg = msg + "C"\n```\nWhat is the value of `msg` after each line?',
    trace_steps: [
      { step: 1, line: 1, code: 'msg = "A"', variable: 'Value of msg', expectedValue: 'A', hint: 'Initial character' },
      { step: 2, line: 2, code: 'msg = msg + "B"', variable: 'Value of msg', expectedValue: 'AB', hint: 'Appends B' },
      { step: 3, line: 3, code: 'msg = msg + "C"', variable: 'Value of msg', expectedValue: 'ABC', hint: 'Appends C' }
    ],
    explanation: 'Each line appends another character to the existing string and saves the new string back into `msg`.',
    hint: 'Concatenation attaches each new string to the right end of the previous string.',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 20,
    estimated_time: 60,
    order: 9
  },
  {
    id: 'py_fnd_4_10',
    unit: 'unit_02',
    lesson: '2.4',
    section: '1. String literals',
    concept: 'debug_embedded_apostrophe',
    learning_objective: 'Debug an unescaped apostrophe inside single quotes by switching to double quotes.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the syntax error in the code below. The apostrophe in `It\'s` prematurely closes the single-quoted string!',
    starter_code: "print('It's a great day')",
    solution_code: 'print("It\'s a great day")',
    expected_output: "It's a great day",
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "It\'s a great day" cleanly without SyntaxError',
        expectedOutput: "It's a great day",
        assertionPython: "assert _raw_stdout.strip() == \"It's a great day\""
      },
      {
        id: 'tc_2',
        description: 'Hidden test ensuring no syntax error on quotes',
        expectedOutput: "It's a great day",
        assertionPython: "assert _raw_stdout.strip() == \"It's a great day\"",
        hidden: true
      }
    ],
    progressive_hints: [
      'Look at the apostrophe in It\'s. Because the string opened with a single quote \', Python thinks the string ends right after It!',
      'When your string contains a single quote or apostrophe, enclose the entire string in double quotes: "...".',
      'Change the outer quotes to double quotes: print("It\'s a great day")'
    ],
    explanation: 'If a string contains an apostrophe, wrap the string in double quotes `"It\'s a great day"`, or escape the apostrophe with `\\\'`.',
    hint: 'Use double quotes on the outside so the inner apostrophe does not close the string.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_04: LessonStructure = {
  id: '2.4',
  unitId: 'unit_02',
  unitTitle: 'Unit 2: Variables and Data',
  title: 'Strings',
  slug: 'strings',
  order: 4,
  description: 'Master string literals, concatenation, repetition, and the critical TypeError pitfalls of combining text with numbers.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. String literals',
    '2. String variables',
    '3. Concatenation',
    '4. Repetition',
    '5. String output'
  ],
  questions: LESSON_04_QUESTIONS
};

export const LESSON_05_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_5_1',
    unit: 'unit_04',
    lesson: '4.1',
    section: '2. Input as text',
    concept: 'input_return_type',
    learning_objective: 'Recognize that the input() function always returns a string.',
    difficulty: 'easy',
    question_type: 'MULTIPLE_CHOICE',
    prompt: 'When a user types the number `25` into `input()`, what data type does Python return?',
    options: [
      { id: 'opt_1', text: 'A string (str): "25"', isCorrect: true, explanation: 'input() ALWAYS returns whatever the user typed as a string of characters, even if it consists only of digits.' },
      { id: 'opt_2', text: 'An integer (int): 25', isCorrect: false, explanation: 'Python never converts input to numbers automatically. It remains text until you explicitly convert it.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_3', text: 'A float: 25.0', isCorrect: false, explanation: 'input() does not produce floats automatically.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_4', text: 'A boolean: True', isCorrect: false, explanation: 'input() returns user text, not a boolean.', misconception_tag: 'WRONG_TYPE' }
    ],
    correct_answer: 'A string (str): "25"',
    explanation: 'The `input()` function always reads raw text from the keyboard and returns it as a string (`str`). Even if the user types digits like 25, Python stores `"25"`.',
    hint: 'Think about keystrokes: the keyboard produces text characters.',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 15,
    estimated_time: 30,
    order: 1
  },
  {
    id: 'py_fnd_5_2',
    unit: 'unit_04',
    lesson: '4.1',
    section: '2. Input as text',
    concept: 'predict_string_addition_confusion',
    learning_objective: 'Predict output when two string numbers are added with +.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Suppose a program receives `"5"` from input for `a` and `"2"` for `b`:\n```python\na = "5"\nb = "2"\nprint(a + b)\n```\nWhat will this print?',
    codeSnippet: 'a = "5"\nb = "2"\nprint(a + b)',
    expected_output: '52',
    options: [
      { id: 'opt_1', text: '52', isCorrect: true, explanation: 'Because a and b are strings, the + operator concatenates them into "52", rather than adding 5 + 2.' },
      { id: 'opt_2', text: '7', isCorrect: false, explanation: 'Mathematical addition only happens if the values are converted to integers first! Here they are strings.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_3', text: 'Error', isCorrect: false, explanation: 'Adding two strings together is completely valid concatenation in Python.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: '"7"', isCorrect: false, explanation: 'Python does not inspect the string digits to do math without an int() conversion.', misconception_tag: 'INPUT_IS_STRING' }
    ],
    correct_answer: '52',
    explanation: '`"5" + "2"` produces `"52"` because `+` on two strings joins them end-to-end. To get 7, you must convert them with `int(a) + int(b)`.',
    hint: 'Notice the quotes around "5" and "2". + glues strings together.',
    mental_model: 'When Python sees quotes, it sees words. "5" + "2" is treated just like "cat" + "dog" -> "catdog" -> "52".',
    relevant_line: 'print(a + b)',
    misconception_tag: 'INPUT_IS_STRING',
    repair_concept: 'input_string_conversion',
    xp: 20,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_5_3',
    unit: 'unit_04',
    lesson: '4.1',
    section: '1. input()',
    concept: 'input_function_syntax',
    learning_objective: 'Complete the statement to prompt the user for input.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to prompt the user with `"Enter name: "`:\n```python\nuser_name = ____("Enter name: ")\nprint("Welcome, " + user_name)\n```',
    codeSnippet: 'user_name = ____("Enter name: ")\nprint("Welcome, " + user_name)',
    accepted_answers: ['input'],
    correct_answer: 'input',
    explanation: '`input()` is the built-in Python function that displays a prompt string and pauses execution until the user presses Enter.',
    hint: 'The function name is lowercase: input',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_5_4',
    unit: 'unit_04',
    lesson: '4.1',
    section: '5. Converting input',
    concept: 'reason_input_arithmetic_failure',
    learning_objective: 'Explain why adding a number directly to input() causes an error.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\nage = input("Enter age: ")\nnext_year = age + 1\n```\nWhy does line 2 crash when the user enters `18`?',
    options: [
      { id: 'opt_1', text: 'age contains a string ("18"), and Python cannot add an integer (1) to a string with +', isCorrect: true, explanation: 'input() returns a string. Trying to do "18" + 1 raises TypeError: can only concatenate str to str.' },
      { id: 'opt_2', text: 'Variables created by input() cannot be used in math expressions', isCorrect: false, explanation: 'They can be used once converted using int(age).', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_3', text: 'next_year is a reserved keyword in Python', isCorrect: false, explanation: 'next_year is a completely valid identifier name.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'The user must type the number spelled out in words like "eighteen"', isCorrect: false, explanation: 'Spelling it out would still result in a string.', misconception_tag: 'INPUT_IS_STRING' }
    ],
    correct_answer: 'age contains a string ("18"), and Python cannot add an integer (1) to a string with +',
    explanation: 'Because `input()` returns a string, `age` is `"18"`. Writing `"18" + 1` tries to add a string and integer, triggering a `TypeError`. You must convert with `int(age) + 1`.',
    hint: 'input() returns text. You cannot add 1 to text without converting it first.',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 20,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_5_5',
    unit: 'unit_04',
    lesson: '4.1',
    section: '4. Printing input',
    concept: 'write_greeting_program',
    learning_objective: 'Write a program that takes a variable, stores simulated input, and formats an output greeting.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that:\n1. Creates a variable `city` set to `"Tokyo"`\n2. Prints: `Destination: Tokyo`',
    starter_code: '# Print the destination\n',
    solution_code: 'city = "Tokyo"\nprint("Destination: " + city)',
    expected_output: 'Destination: Tokyo',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Outputs exactly "Destination: Tokyo"',
        expectedOutput: 'Destination: Tokyo',
        assertionPython: "assert _raw_stdout.strip() == 'Destination: Tokyo'"
      },
      {
        id: 'tc_2',
        description: 'Variable city equals Tokyo',
        expectedOutput: 'Destination: Tokyo',
        assertionPython: "assert _user_namespace.get('city') == 'Tokyo'",
        hidden: true
      }
    ],
    explanation: 'Setting `city = "Tokyo"` and printing `"Destination: " + city` combines the label with the variable.',
    hint: 'city = "Tokyo"\nprint("Destination: " + city)',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_5_6',
    unit: 'unit_04',
    lesson: '4.1',
    section: '5. Converting input',
    concept: 'debug_string_concatenation_in_math',
    learning_objective: 'Debug string concatenation when mathematical addition was intended.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A developer wanted to add two numbers from input. But when `num1 = "10"` and `num2 = "20"`, the code below prints `1020` instead of `30`! Fix it using `int()`.',
    starter_code: 'num1 = "10"\nnum2 = "20"\ntotal = num1 + num2\nprint(total)',
    solution_code: 'num1 = "10"\nnum2 = "20"\ntotal = int(num1) + int(num2)\nprint(total)',
    expected_output: '30',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints mathematical sum 30 using int() conversion',
        expectedOutput: '30',
        assertionPython: "assert _raw_stdout.strip() == '30' and 'int(' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying int conversion and sum',
        expectedOutput: '30',
        assertionPython: "assert _user_namespace.get('total') == 30 and _raw_stdout.strip() == '30'",
        hidden: true
      }
    ],
    progressive_hints: [
      'num1 and num2 are currently strings ("10" and "20"). "10" + "20" evaluates to "1020".',
      'Wrap each string in int() to convert them to numbers: int(num1) + int(num2).',
      'Update line 3: total = int(num1) + int(num2)'
    ],
    explanation: 'Converting both operands with `int(num1) + int(num2)` converts `"10"` and `"20"` to numbers `10` and `20`, so Python computes `30` instead of `"1020"`.',
    hint: 'Use int(num1) + int(num2)',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 20,
    estimated_time: 60,
    order: 6
  },
  {
    id: 'py_fnd_5_7',
    unit: 'unit_04',
    lesson: '4.1',
    section: '3. Storing input',
    concept: 'trace_input_variable',
    learning_objective: 'Trace variable updates during input processing.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `label` step by step:\n```python\nraw = "Guest"\nlabel = "User: "\nlabel = label + raw\n```\nWhat is the value of `label` after each line?',
    trace_steps: [
      { step: 1, line: 1, code: 'raw = "Guest"', variable: 'Value of label', expectedValue: 'None', hint: 'label does not exist yet' },
      { step: 2, line: 2, code: 'label = "User: "', variable: 'Value of label', expectedValue: 'User: ', hint: 'Initial prefix' },
      { step: 3, line: 3, code: 'label = label + raw', variable: 'Value of label', expectedValue: 'User: Guest', hint: 'Concatenates "User: " with "Guest"' }
    ],
    explanation: 'Line 2 creates `label` with `"User: "`. Line 3 appends `"Guest"` to produce `"User: Guest"`.',
    hint: 'Concatenate the prefix with the name stored in raw.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_5_8',
    unit: 'unit_04',
    lesson: '4.1',
    section: '4. Printing input',
    concept: 'apply_profile_card',
    learning_objective: 'Apply input variable formatting to print a multi-line user badge.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'Write a program that takes two variables:\n1. `name = "Maya"`\n2. `role = "Engineer"`\n\nAnd prints:\n```text\n--- BADGE ---\nName: Maya\nRole: Engineer\n```',
    starter_code: '# Print the badge\n',
    solution_code: 'name = "Maya"\nrole = "Engineer"\nprint("--- BADGE ---")\nprint("Name: " + name)\nprint("Role: " + role)',
    expected_output: '--- BADGE ---\nName: Maya\nRole: Engineer',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints all 3 badge lines accurately',
        expectedOutput: '--- BADGE ---\nName: Maya\nRole: Engineer',
        assertionPython: "assert '--- BADGE ---' in _raw_stdout and 'Name: Maya' in _raw_stdout and 'Role: Engineer' in _raw_stdout"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying name and role variables',
        expectedOutput: '--- BADGE ---\nName: Maya\nRole: Engineer',
        assertionPython: "assert _user_namespace.get('name') == 'Maya' and _user_namespace.get('role') == 'Engineer'",
        hidden: true
      }
    ],
    explanation: 'Using three print calls displays the header and the two formatted field lines.',
    hint: 'print("--- BADGE ---") then print("Name: " + name) then print("Role: " + role)',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 25,
    estimated_time: 75,
    order: 8
  },
  {
    id: 'py_fnd_5_9',
    unit: 'unit_04',
    lesson: '4.1',
    section: '2. Input as text',
    concept: 'predict_type_of_input',
    learning_objective: 'Predict the type output of type(input_value).',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Suppose the user inputs the number `42`. What does this code print?\n```python\nval = "42"\nprint(type(val))\n```',
    codeSnippet: 'val = "42"\nprint(type(val))',
    expected_output: "<class 'str'>",
    options: [
      { id: 'opt_1', text: "<class 'str'>", isCorrect: true, explanation: 'Because val is in quotes, its type is str (string).' },
      { id: 'opt_2', text: "<class 'int'>", isCorrect: false, explanation: 'Digits enclosed in quotes are of type str, not int.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_3', text: "<class 'number'>", isCorrect: false, explanation: 'Python has no type named "number"; it uses int or float.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: '42', isCorrect: false, explanation: 'type() returns the type class, not the value itself.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: "<class 'str'>",
    explanation: '`type("42")` evaluates to `<class \'str\'>`. All user input without conversion is of type `str`.',
    hint: 'Anything in quotes is of type str.',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 15,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_5_10',
    unit: 'unit_04',
    lesson: '4.1',
    section: '1. input()',
    concept: 'debug_missing_assignment',
    learning_objective: 'Debug input() when the result is not saved into a variable.',
    difficulty: 'easy',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the bug in the program below. The developer called `input()`, but forgot to save the result into the `username` variable before printing it!',
    starter_code: 'input("Your name: ")\nusername = "Guest"\nprint("Hello, " + username)',
    solution_code: 'username = input("Your name: ")\nprint("Hello, " + username)',
    expected_output: 'Hello, Alex',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Assigns input directly to username variable',
        input: 'Alex',
        expectedOutput: 'Hello, Alex',
        assertionPython: "assert 'username = input(' in _user_code or 'username=input(' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test with different input name',
        input: 'Jordan',
        expectedOutput: 'Hello, Jordan',
        assertionPython: "assert 'Hello, Jordan' in _raw_stdout and _user_namespace.get('username') == 'Jordan'",
        hidden: true
      }
    ],
    progressive_hints: [
      'input() returns a value, but you must capture it with variable = input(...).',
      'Currently username is hardcoded to "Guest" on line 2, throwing away the input.',
      'Assign username directly to the result of input: username = input("Your name: ")'
    ],
    explanation: 'To remember what the user typed, you must assign the return value of `input()` to a variable: `username = input("Your name: ")`.',
    hint: 'username = input("Your name: ")',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_05: LessonStructure = {
  id: '4.1',
  unitId: 'unit_04',
  unitTitle: 'Unit 4: User Input and Output',
  title: 'The input() Function',
  slug: 'the-input-function',
  order: 1,
  description: 'Learn how to accept user input, understand why input() always returns text, and handle string arithmetic pitfalls.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. input()',
    '2. Input as text',
    '3. Storing input',
    '4. Printing input',
    '5. Converting input'
  ],
  questions: LESSON_05_QUESTIONS
};

export const LESSON_06_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_6_1',
    unit: 'unit_02',
    lesson: '2.7',
    section: '1. int()',
    concept: 'predict_int_conversion',
    learning_objective: 'Predict the result of converting a string of digits to an integer before addition.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\ntext_num = "42"\nresult = int(text_num) + 8\nprint(result)\n```',
    codeSnippet: 'text_num = "42"\nresult = int(text_num) + 8\nprint(result)',
    expected_output: '50',
    options: [
      { id: 'opt_1', text: '50', isCorrect: true, explanation: 'int("42") converts the string to the integer 42. Then 42 + 8 = 50.' },
      { id: 'opt_2', text: '428', isCorrect: false, explanation: 'Because text_num was converted to int(), mathematical addition is performed, not string concatenation.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'int("42") is a valid number, so adding 8 is valid math.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: '"50"', isCorrect: false, explanation: 'The result is an integer, printed without quotation marks.', misconception_tag: 'STRING_VS_NUMBER' }
    ],
    correct_answer: '50',
    explanation: '`int("42")` parses the string `"42"` into the integer `42`. Then `42 + 8` evaluates mathematically to `50`.',
    hint: 'int("42") changes the string into the number 42.',
    mental_model: 'int() strips away the quotation marks and interprets the digits inside as an actual number.',
    relevant_line: 'result = int(text_num) + 8',
    misconception_tag: 'INPUT_IS_STRING',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_6_2',
    unit: 'unit_02',
    lesson: '2.7',
    section: '5. Common conversion errors',
    concept: 'value_error_conversion',
    learning_objective: 'Recognize that int() cannot convert non-numeric text.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Look at the following code:\n```python\nval = int("hello")\nprint(val)\n```\nWhat happens when this program runs?',
    codeSnippet: 'val = int("hello")\nprint(val)',
    expected_output: 'ValueError',
    options: [
      { id: 'opt_1', text: 'ValueError: invalid literal for int() with base 10', isCorrect: true, explanation: 'Python cannot convert arbitrary words like "hello" into base-10 integers.' },
      { id: 'opt_2', text: '0', isCorrect: false, explanation: 'Python does not quietly turn invalid text into 0; it raises an explicit error.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_3', text: 'hello', isCorrect: false, explanation: 'int() converts to numbers, it does not keep the text string.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: 'None', isCorrect: false, explanation: 'Python raises a ValueError on invalid conversion.', misconception_tag: 'WRONG_TYPE' }
    ],
    correct_answer: 'ValueError: invalid literal for int() with base 10',
    explanation: '`int()` requires the string to contain valid digits (like `"123"` or `"-5"`). Passing `"hello"` triggers a `ValueError`.',
    hint: 'Can you turn the word "hello" into a number?',
    misconception_tag: 'WRONG_TYPE',
    xp: 15,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_6_3',
    unit: 'unit_02',
    lesson: '2.7',
    section: '3. str()',
    concept: 'str_conversion_syntax',
    learning_objective: 'Complete a statement using str() to convert a number for output.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to convert the integer `items` to text so it can concatenate with the string:\n```python\nitems = 5\nmsg = "Cart items: " + ____(items)\nprint(msg)\n```',
    codeSnippet: 'items = 5\nmsg = "Cart items: " + ____(items)\nprint(msg)',
    accepted_answers: ['str'],
    correct_answer: 'str',
    explanation: '`str()` is the built-in function that converts any value into its string representation.',
    hint: 'Use the 3-letter abbreviation for string: str',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_6_4',
    unit: 'unit_02',
    lesson: '2.7',
    section: '2. float()',
    concept: 'float_vs_int_decimal_string',
    learning_objective: 'Explain why int("3.14") fails whereas float("3.14") succeeds.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at these two statements:\n```python\na = float("3.14")  # Line 1: Works\nb = int("3.14")    # Line 2: Crashes\n```\nWhy does line 2 crash with a ValueError?',
    options: [
      { id: 'opt_1', text: 'int() only converts strings containing pure integer digits; it cannot parse a decimal point directly from a string', isCorrect: true, explanation: 'The string "3.14" contains a decimal point, which int() rejects. To convert "3.14" to an integer, you must first do float("3.14") then int().' },
      { id: 'opt_2', text: '3.14 is a negative number in Python', isCorrect: false, explanation: '3.14 is a positive decimal number.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_3', text: 'Strings cannot be converted to floats', isCorrect: false, explanation: 'float("3.14") works completely fine.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: 'Variable b was not defined', isCorrect: false, explanation: 'b is being defined on that line.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: 'int() only converts strings containing pure integer digits; it cannot parse a decimal point directly from a string',
    explanation: '`int()` expects only digits `0-9` (and optional sign) in a string literal. A decimal point `.` causes an immediate ValueError unless parsed by `float()` first.',
    hint: 'int() does not understand a decimal point when parsing directly from a string.',
    misconception_tag: 'WRONG_TYPE',
    xp: 20,
    estimated_time: 60,
    order: 4
  },
  {
    id: 'py_fnd_6_5',
    unit: 'unit_02',
    lesson: '2.7',
    section: '4. Why conversion matters',
    concept: 'write_type_conversion_calc',
    learning_objective: 'Convert a string price to a float and calculate the total with tax.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'You have a string price `price_str = "10.0"`. Write code that:\n1. Sets `price_str = "10.0"`\n2. Converts it to a float `price = float(price_str)`\n3. Adds `2.5` for shipping: `total = price + 2.5`\n4. Prints `total`',
    starter_code: '# Convert string price and add shipping\n',
    solution_code: 'price_str = "10.0"\nprice = float(price_str)\ntotal = price + 2.5\nprint(total)',
    expected_output: '12.5',
    test_cases: [
      {
        id: 'tc_1',
        description: 'total equals 12.5 and prints 12.5',
        expectedOutput: '12.5',
        assertionPython: "assert _user_namespace.get('total') == 12.5 and _raw_stdout.strip() == '12.5'"
      },
      {
        id: 'tc_2',
        description: 'Uses float conversion',
        expectedOutput: '12.5',
        assertionPython: "assert 'float(' in _user_code",
        hidden: true
      }
    ],
    explanation: '`float("10.0")` converts the text to `10.0`, allowing arithmetic addition of `2.5` to yield `12.5`.',
    hint: 'price = float(price_str), total = price + 2.5, print(total)',
    misconception_tag: 'WRONG_TYPE',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_6_6',
    unit: 'unit_02',
    lesson: '2.7',
    section: '5. Common conversion errors',
    concept: 'debug_missing_int_conversion',
    learning_objective: 'Debug a program missing int() conversion before multiplication.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A store clerk calculates the cost of 3 tickets at $15 each. But the program below prints `151515` because `quantity` was multiplied by a string! Fix it so it prints `45`.',
    starter_code: 'price = "15"\nquantity = 3\ntotal = price * quantity\nprint(total)',
    solution_code: 'price = "15"\nquantity = 3\ntotal = int(price) * quantity\nprint(total)',
    expected_output: '45',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints 45 instead of repeating string',
        expectedOutput: '45',
        assertionPython: "assert _raw_stdout.strip() == '45' and _user_namespace.get('total') == 45"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying int conversion and total',
        expectedOutput: '45',
        assertionPython: "assert _user_namespace.get('total') == 45 and _raw_stdout.strip() == '45'",
        hidden: true
      }
    ],
    progressive_hints: [
      'In Python, string * 3 repeats the text: "15" * 3 = "151515".',
      'Convert price from text to an integer using int(price) before multiplying.',
      'Change line 3 to: total = int(price) * quantity'
    ],
    explanation: 'Multiplying a string by an integer repeats the string (`"15" * 3 = "151515"`). Converting with `int(price)` performs mathematical multiplication (`15 * 3 = 45`).',
    hint: 'Convert price with int(price): total = int(price) * quantity',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 20,
    estimated_time: 60,
    order: 6
  },
  {
    id: 'py_fnd_6_7',
    unit: 'unit_02',
    lesson: '2.7',
    section: '4. Why conversion matters',
    concept: 'trace_conversion_types',
    learning_objective: 'Trace variable types across string, integer, and float conversions.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `val` step by step:\n```python\nval = "10"\nval = int(val) * 2\nval = str(val) + "!"\n```\nWhat is the value of `val` after each line?',
    trace_steps: [
      { step: 1, line: 1, code: 'val = "10"', variable: 'Value of val', expectedValue: '10', hint: 'String "10"' },
      { step: 2, line: 2, code: 'val = int(val) * 2', variable: 'Value of val', expectedValue: '20', hint: 'Converted to integer 10 and multiplied by 2' },
      { step: 3, line: 3, code: 'val = str(val) + "!"', variable: 'Value of val', expectedValue: '20!', hint: 'Converted back to string "20" and concatenated with "!"' }
    ],
    explanation: '`val` starts as the string `"10"`. Next, `int("10") * 2` yields the integer `20`. Finally, `str(20) + "!"` creates the string `"20!"`.',
    hint: 'Watch how the data type changes from string to integer and back to string.',
    misconception_tag: 'WRONG_TYPE',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_6_8',
    unit: 'unit_02',
    lesson: '2.7',
    section: '4. Why conversion matters',
    concept: 'apply_bus_fare',
    learning_objective: 'Apply int() and str() to calculate bus ticket total and format a confirmation.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'Write a program for a bus ticket machine:\n1. Set `riders_str = "4"`\n2. Set `fare_per_rider = 5`\n3. Calculate `total_fare = int(riders_str) * fare_per_rider`\n4. Print: `Total: $20`',
    starter_code: '# Calculate and print total bus fare\n',
    solution_code: 'riders_str = "4"\nfare_per_rider = 5\ntotal_fare = int(riders_str) * fare_per_rider\nprint("Total: $" + str(total_fare))',
    expected_output: 'Total: $20',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Computes total fare of 20 and prints formatted Total: $20',
        expectedOutput: 'Total: $20',
        assertionPython: "assert _raw_stdout.strip() == 'Total: $20' and _user_namespace.get('total_fare') == 20"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying calculation of total_fare',
        expectedOutput: 'Total: $20',
        assertionPython: "assert _user_namespace.get('total_fare') == 20 and _raw_stdout.strip() == 'Total: $20'",
        hidden: true
      }
    ],
    explanation: 'We convert `riders_str` with `int()`, compute `4 * 5 = 20`, and convert back with `str(total_fare)` for printing.',
    hint: 'total_fare = int(riders_str) * fare_per_rider, print("Total: $" + str(total_fare))',
    misconception_tag: 'WRONG_TYPE',
    xp: 25,
    estimated_time: 75,
    order: 8
  },
  {
    id: 'py_fnd_6_9',
    unit: 'unit_02',
    lesson: '2.7',
    section: '5. Common conversion errors',
    concept: 'debug_float_string_to_int',
    learning_objective: 'Debug an int() crash on a float string by using float() first.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'The code below crashes with `ValueError: invalid literal for int() with base 10: \'19.99\'`. Fix it so it converts using `float()` instead of `int()`.',
    starter_code: 'price_text = "19.99"\nprice = int(price_text)\nprint(price)',
    solution_code: 'price_text = "19.99"\nprice = float(price_text)\nprint(price)',
    expected_output: '19.99',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Successfully converts decimal string using float()',
        expectedOutput: '19.99',
        assertionPython: "assert float(_raw_stdout.strip()) == 19.99 and 'float(' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying price variable as float',
        expectedOutput: '19.99',
        assertionPython: "assert float(_user_namespace.get('price')) == 19.99 and 'float(' in _user_code",
        hidden: true
      }
    ],
    progressive_hints: [
      'The string "19.99" contains a decimal point, which int() cannot parse directly from text.',
      'Use float() to parse decimal numbers.',
      'Change line 2 to: price = float(price_text)'
    ],
    explanation: '`int()` fails on `"19.99"` because of the decimal point. Using `float(price_text)` properly parses decimal numbers.',
    hint: 'Replace int(price_text) with float(price_text)',
    misconception_tag: 'WRONG_TYPE',
    xp: 20,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_6_10',
    unit: 'unit_02',
    lesson: '2.7',
    section: '1. int()',
    concept: 'identify_valid_int_conversions',
    learning_objective: 'Identify which string values can be safely converted with int().',
    difficulty: 'easy',
    question_type: 'MULTIPLE_CHOICE',
    prompt: 'Which of the following values can be safely converted to an integer using `int(x)` without raising an error?',
    options: [
      { id: 'opt_1', text: '"-10"', isCorrect: true, explanation: 'int() safely handles negative and positive integers in strings, like "-10" or "42".' },
      { id: 'opt_2', text: '"3.5"', isCorrect: false, explanation: '"3.5" contains a decimal point and raises a ValueError in int().', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_3', text: '"one"', isCorrect: false, explanation: 'Words cannot be converted to numbers without custom mapping.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: '"$50"', isCorrect: false, explanation: 'The dollar symbol ($) is not a digit and causes a ValueError.', misconception_tag: 'WRONG_TYPE' }
    ],
    correct_answer: '"-10"',
    explanation: '`int()` can convert positive and negative whole numbers in string form (`"-10"` -> `-10`). Decimals, symbols, and words will raise a `ValueError`.',
    hint: 'Look for whole numbers without decimals or currency symbols.',
    misconception_tag: 'WRONG_TYPE',
    xp: 15,
    estimated_time: 30,
    order: 10
  }
];

export const LESSON_06: LessonStructure = {
  id: '2.7',
  unitId: 'unit_02',
  unitTitle: 'Unit 2: Variables and Data',
  title: 'Type Conversion (Casting)',
  slug: 'type-conversion-casting',
  order: 7,
  description: 'Master int(), float(), and str() conversions and understand why data types cannot be mixed blindly in Python.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. int()',
    '2. float()',
    '3. str()',
    '4. Why conversion matters',
    '5. Common conversion errors'
  ],
  questions: LESSON_06_QUESTIONS
};

export const LESSON_07_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_7_1',
    unit: 'unit_03',
    lesson: '3.4',
    section: '5. ==',
    concept: 'predict_equality_operator',
    learning_objective: 'Predict the boolean output of the equality comparison == operator.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Predict the outcome when comparing variable score to the number 10 using ==:\n```python\nscore = 10\nprint(score == 10)\n```',
    codeSnippet: 'score = 10\nprint(score == 10)',
    expected_output: 'True',
    options: [
      { id: 'opt_1', text: 'True', isCorrect: true, explanation: 'The double equals (==) tests for equality. Because score is 10, the comparison evaluates to True.' },
      { id: 'opt_2', text: '10', isCorrect: false, explanation: 'Comparison operators return booleans (True or False), not numbers.', misconception_tag: 'ASSIGNMENT_VS_COMPARISON' },
      { id: 'opt_3', text: 'False', isCorrect: false, explanation: '10 is equal to 10, so the result is True.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'SyntaxError', isCorrect: false, explanation: 'score == 10 is standard comparison syntax.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'True',
    explanation: '`==` asks a question: "Are these two values equal?". Because `10 == 10`, Python produces the boolean value `True`. Single `=` would be assignment.',
    hint: 'Double equals (==) tests whether two values are equal and answers True or False.',
    mental_model: 'Single = is a command: "Put this value in that box!". Double == is a question: "Are these two values the same?".',
    relevant_line: 'print(score == 10)',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    repair_concept: 'assignment_vs_comparison',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_7_2',
    unit: 'unit_03',
    lesson: '3.4',
    section: '1. >',
    concept: 'predict_boundary_condition',
    learning_objective: 'Predict strictly greater than (>) behavior at the exact boundary number.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\npoints = 100\nprint(points > 100)\n```',
    codeSnippet: 'points = 100\nprint(points > 100)',
    expected_output: 'False',
    options: [
      { id: 'opt_1', text: 'False', isCorrect: true, explanation: '100 is NOT strictly greater than 100. It is equal to 100, so points > 100 is False.' },
      { id: 'opt_2', text: 'True', isCorrect: false, explanation: '> means strictly greater than. For 100 to be included, you would need greater than or equal to (>=).', misconception_tag: 'CONDITION_BOUNDARY' },
      { id: 'opt_3', text: '100', isCorrect: false, explanation: 'Comparisons return True or False.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'Numerical comparisons are fully valid.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'False',
    explanation: 'Strict inequality `>` requires the left number to be larger than the right. Since 100 is not larger than 100, `points > 100` evaluates to `False`. To include 100, use `>=`.',
    hint: 'Is 100 bigger than 100? No, they are equal.',
    mental_model: '> is exclusive (must be strictly bigger). >= is inclusive (can be equal).',
    relevant_line: 'print(points > 100)',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 15,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_7_3',
    unit: 'unit_03',
    lesson: '3.4',
    section: '5. ==',
    concept: 'complete_equality_check',
    learning_objective: 'Complete a comparison statement using the double equals (==) operator.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to check if `status` is equal to `"active"`:\n```python\nstatus = "active"\nis_ready = status ____ "active"\nprint(is_ready)\n```',
    codeSnippet: 'status = "active"\nis_ready = status ____ "active"\nprint(is_ready)',
    accepted_answers: ['=='],
    correct_answer: '==',
    explanation: 'In Python, `==` tests for equality. Using a single `=` here would be an assignment, not a comparison.',
    hint: 'Use two equals signs: ==',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_7_4',
    unit: 'unit_03',
    lesson: '3.4',
    section: '5. ==',
    concept: 'reason_single_equals_syntax_error',
    learning_objective: 'Explain why using a single equals sign in a condition is invalid.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\nage = 18\nif age = 18:\n    print("Adult")\n```\nWhy does Python raise a `SyntaxError: invalid syntax` on line 2?',
    options: [
      { id: 'opt_1', text: 'Single equals (=) is used to assign values to variables, whereas double equals (==) is required to test equality in conditions', isCorrect: true, explanation: 'Python forbids assignment statements inside if conditions to prevent accidental bugs.' },
      { id: 'opt_2', text: '18 cannot be compared to a variable', isCorrect: false, explanation: 'Numbers can easily be compared using ==.', misconception_tag: 'ASSIGNMENT_VS_COMPARISON' },
      { id: 'opt_3', text: 'The word "Adult" is not a valid string', isCorrect: false, explanation: '"Adult" is a valid string literal.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_4', text: 'Python requires semicolons after if statements', isCorrect: false, explanation: 'Python uses colons (:), which is already present.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Single equals (=) is used to assign values to variables, whereas double equals (==) is required to test equality in conditions',
    explanation: 'Single `=` means assignment: `x = 5`. To compare values in Python, you must use `==`: `if age == 18:`. Python intentionally raises a SyntaxError to prevent accidental assignments in conditionals.',
    hint: 'Assignment uses =, comparison uses ==.',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    xp: 20,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_7_5',
    unit: 'unit_03',
    lesson: '3.4',
    section: '3. >=',
    concept: 'write_comparison_code',
    learning_objective: 'Write code comparing age against an adult threshold of 18 inclusive.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that:\n1. Sets `age = 20`\n2. Sets `can_enter = age >= 18`\n3. Prints `can_enter`',
    starter_code: '# Write comparison for age threshold\n',
    solution_code: 'age = 20\ncan_enter = age >= 18\nprint(can_enter)',
    expected_output: 'True',
    test_cases: [
      {
        id: 'tc_1',
        description: 'can_enter evaluates to True',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('can_enter') is True and _raw_stdout.strip() == 'True'"
      },
      {
        id: 'tc_2',
        description: 'Uses greater-than-or-equal operator >=',
        expectedOutput: 'True',
        assertionPython: "assert '>=' in _user_code",
        hidden: true
      }
    ],
    explanation: '`age >= 18` checks if age is at least 18. Because 20 >= 18 is True, `can_enter` holds `True`.',
    hint: 'can_enter = age >= 18, then print(can_enter)',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_7_6',
    unit: 'unit_03',
    lesson: '3.4',
    section: '5. ==',
    concept: 'debug_assignment_in_conditional',
    learning_objective: 'Debug an accidental single equals assignment in a conditional check.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the bug in the code below. It crashes with `SyntaxError: invalid syntax. Maybe you meant \'==\' or \':=\' instead of \'=\'?` because it accidentally used assignment.',
    starter_code: 'score = 100\nif score = 100:\n    print("Perfect")',
    solution_code: 'score = 100\nif score == 100:\n    print("Perfect")',
    expected_output: 'Perfect',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "Perfect" using comparison ==',
        expectedOutput: 'Perfect',
        assertionPython: "assert _raw_stdout.strip() == 'Perfect' and 'score == 100' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying conditional statement syntax',
        expectedOutput: 'Perfect',
        assertionPython: "assert _raw_stdout.strip() == 'Perfect' and '==' in _user_code",
        hidden: true
      }
    ],
    progressive_hints: [
      'Look at line 2: if score = 100:',
      'In an if statement, you test equality using ==, not =.',
      'Change score = 100 to score == 100 on line 2.'
    ],
    explanation: 'In Python conditions, you must test equality using `==`. Using `=` is an assignment and causes a SyntaxError.',
    hint: 'Change if score = 100: to if score == 100:',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    xp: 20,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_7_7',
    unit: 'unit_03',
    lesson: '3.4',
    section: '6. !=',
    concept: 'trace_comparison_operators',
    learning_objective: 'Trace the boolean outcomes of multiple comparison expressions.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the output for each comparison line:\n```python\nx = 5\ny = 8\nprint(x < y)\nprint(x == y)\nprint(x != y)\n```\nWhat boolean is printed by each line?',
    trace_steps: [
      { step: 1, line: 3, code: 'print(x < y)', variable: 'Output line 1', expectedValue: 'True', hint: 'Is 5 less than 8?' },
      { step: 2, line: 4, code: 'print(x == y)', variable: 'Output line 2', expectedValue: 'False', hint: 'Is 5 equal to 8?' },
      { step: 3, line: 5, code: 'print(x != y)', variable: 'Output line 3', expectedValue: 'True', hint: 'Is 5 not equal to 8?' }
    ],
    explanation: '5 < 8 is True. 5 == 8 is False. 5 != 8 (not equal) is True.',
    hint: '!= means "not equal to".',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_7_8',
    unit: 'unit_03',
    lesson: '3.4',
    section: '3. >=',
    concept: 'apply_free_shipping_check',
    learning_objective: 'Apply comparison logic to check if an order qualifies for free shipping.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'An online store gives free shipping for orders of at least $50. Write a program that:\n1. Sets `cart_total = 50`\n2. Sets `free_shipping = cart_total >= 50`\n3. Prints `free_shipping`',
    starter_code: '# Check free shipping eligibility\n',
    solution_code: 'cart_total = 50\nfree_shipping = cart_total >= 50\nprint(free_shipping)',
    expected_output: 'True',
    test_cases: [
      {
        id: 'tc_1',
        description: 'free_shipping is True for cart_total of 50',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('free_shipping') is True and _raw_stdout.strip() == 'True'"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying free_shipping boolean variable',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('free_shipping') is True",
        hidden: true
      }
    ],
    explanation: 'Because the threshold is "at least 50", an order of exactly 50 qualifies! Thus `>=` is the correct operator, returning `True`.',
    hint: 'Use >= for "at least": free_shipping = cart_total >= 50',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 25,
    estimated_time: 60,
    order: 8
  },
  {
    id: 'py_fnd_7_9',
    unit: 'unit_03',
    lesson: '3.4',
    section: '5. ==',
    concept: 'predict_type_mismatch_equality',
    learning_objective: 'Predict equality comparison between a string and an integer.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Notice the quotation marks around the first value. What happens when comparing string "10" to integer 10 with ==?\n```python\nprint("10" == 10)\n```',
    codeSnippet: 'print("10" == 10)',
    expected_output: 'False',
    options: [
      { id: 'opt_1', text: 'False', isCorrect: true, explanation: 'In Python, strings and integers are completely different types. A string is never equal to a number, even if they contain the same digits.' },
      { id: 'opt_2', text: 'True', isCorrect: false, explanation: 'Python does not coerce types during == comparisons (unlike JavaScript). "10" is a string; 10 is an integer.', misconception_tag: 'STRING_VS_NUMBER' },
      { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'Comparing with == across types does not crash; it safely returns False.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: '10', isCorrect: false, explanation: '== produces a boolean (True or False).', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: 'False',
    explanation: 'In Python, values of different types are not equal. `"10"` (str) and `10` (int) have different types, so `"10" == 10` is always `False`.',
    hint: 'Python never pretends a string is a number during == comparisons.',
    mental_model: 'A picture of a dog is not an actual dog. The text "10" is not the mathematical number 10.',
    relevant_line: 'print("10" == 10)',
    misconception_tag: 'STRING_VS_NUMBER',
    xp: 15,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_7_10',
    unit: 'unit_03',
    lesson: '3.4',
    section: '3. >=',
    concept: 'debug_boundary_cutoff',
    learning_objective: 'Debug an off-by-one boundary error where 18-year-olds were excluded.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A voting system allows people aged 18 and older to vote. But when `age = 18`, the code below prints `False`! Fix the comparison operator so 18-year-olds are included.',
    starter_code: 'age = 18\ncan_vote = age > 18\nprint(can_vote)',
    solution_code: 'age = 18\ncan_vote = age >= 18\nprint(can_vote)',
    expected_output: 'True',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints True for age 18 using >=',
        expectedOutput: 'True',
        assertionPython: "assert _raw_stdout.strip() == 'True' and '>=' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying can_vote variable for boundary age',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('can_vote') is True and '>=' in _user_code",
        hidden: true
      }
    ],
    progressive_hints: [
      'age > 18 requires age to be 19 or older. 18 is not greater than 18.',
      'To include 18, use greater than or equal to: >=.',
      'Change line 2 to: can_vote = age >= 18'
    ],
    explanation: '`>` excludes the boundary number (18 > 18 is False). `>=` includes the boundary (18 >= 18 is True).',
    hint: 'Replace > with >=',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_07: LessonStructure = {
  id: '3.4',
  unitId: 'unit_03',
  unitTitle: 'Unit 3: Operators and Math',
  title: 'Comparison Operators',
  slug: 'comparison-operators',
  order: 4,
  description: 'Master comparison operators, understand the crucial difference between = and ==, and conquer boundary conditions.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. >',
    '2. <',
    '3. >=',
    '4. <=',
    '5. ==',
    '6. !='
  ],
  questions: LESSON_07_QUESTIONS
};

export const LESSON_08_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_8_1',
    unit: 'unit_03',
    lesson: '3.5',
    section: '2. and',
    concept: 'predict_and_logic',
    learning_objective: 'Predict the outcome of an and operation when one operand is False.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nhas_ticket = True\nhas_id = False\nprint(has_ticket and has_id)\n```',
    codeSnippet: 'has_ticket = True\nhas_id = False\nprint(has_ticket and has_id)',
    expected_output: 'False',
    options: [
      { id: 'opt_1', text: 'False', isCorrect: true, explanation: 'The and operator requires BOTH sides to be True. Because has_id is False, the result is False.' },
      { id: 'opt_2', text: 'True', isCorrect: false, explanation: 'and requires all conditions to be satisfied, not just one.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'None', isCorrect: false, explanation: 'Boolean logic produces True or False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'and is a built-in Python keyword operator.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'False',
    explanation: '`A and B` evaluates to `True` if and only if both `A` and `B` are True. If either operand is False, the result is `False`.',
    hint: 'Both sides must be True for and to produce True.',
    mental_model: 'and is like a two-key vault: you need BOTH keys to open the door.',
    relevant_line: 'print(has_ticket and has_id)',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_8_2',
    unit: 'unit_03',
    lesson: '3.5',
    section: '3. or',
    concept: 'predict_or_logic',
    learning_objective: 'Predict the outcome of an or operation when at least one operand is True.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nis_weekend = False\nis_holiday = True\nprint(is_weekend or is_holiday)\n```',
    codeSnippet: 'is_weekend = False\nis_holiday = True\nprint(is_weekend or is_holiday)',
    expected_output: 'True',
    options: [
      { id: 'opt_1', text: 'True', isCorrect: true, explanation: 'The or operator requires AT LEAST ONE side to be True. Because is_holiday is True, the result is True.' },
      { id: 'opt_2', text: 'False', isCorrect: false, explanation: 'or only evaluates to False if BOTH sides are False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'True or False', isCorrect: false, explanation: 'Python evaluates the expression to a single boolean value.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'or is a valid Python keyword operator.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'True',
    explanation: '`A or B` evaluates to `True` if at least one operand is True. Since `is_holiday` is True, `is_weekend or is_holiday` evaluates to `True`.',
    hint: 'Only one side needs to be True for or to evaluate to True.',
    mental_model: 'or is like having two different doors into a room: if EITHER door is unlocked, you can enter.',
    relevant_line: 'print(is_weekend or is_holiday)',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_8_3',
    unit: 'unit_03',
    lesson: '3.5',
    section: '2. and',
    concept: 'truth_table_reasoning_and',
    learning_objective: 'Reason through truth table conditions for the and operator.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Under what exact circumstances does `condition_A and condition_B` evaluate to `True` in Python?',
    options: [
      { id: 'opt_1', text: 'When both condition_A and condition_B are True simultaneously', isCorrect: true, explanation: 'and strictly requires both operands to be truthy.' },
      { id: 'opt_2', text: 'When at least one of the conditions is True', isCorrect: false, explanation: 'That is the definition of the or operator, not and.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'When both conditions are False', isCorrect: false, explanation: 'False and False evaluates to False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'When condition_A is True, regardless of condition_B', isCorrect: false, explanation: 'If condition_B is False, True and False evaluates to False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' }
    ],
    correct_answer: 'When both condition_A and condition_B are True simultaneously',
    explanation: 'The logical `and` operator only yields `True` when both left and right expressions evaluate to `True`. If either one is `False`, the entire expression is `False`.',
    hint: 'Both conditions must be met at the same time.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 3
  },
  {
    id: 'py_fnd_8_4',
    unit: 'unit_03',
    lesson: '3.5',
    section: '5. combining comparisons',
    concept: 'complete_range_condition',
    learning_objective: 'Complete a range check combining two comparisons with the and operator.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to check if `age` is a teenager (at least 13 AND at most 19):\n```python\nage = 15\nis_teen = (age >= 13) ____ (age <= 19)\nprint(is_teen)\n```',
    codeSnippet: 'age = 15\nis_teen = (age >= 13) ____ (age <= 19)\nprint(is_teen)',
    accepted_answers: ['and'],
    correct_answer: 'and',
    explanation: 'To check if a number lies within a range [13, 19], both conditions must be satisfied simultaneously, which requires the `and` operator.',
    hint: 'We need both conditions to hold: use and.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 15,
    estimated_time: 30,
    order: 4
  },
  {
    id: 'py_fnd_8_5',
    unit: 'unit_03',
    lesson: '3.5',
    section: '5. combining comparisons',
    concept: 'write_compound_boolean_check',
    learning_objective: 'Write code using and to check if a temperature is in the comfortable range.',
    difficulty: 'easy',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that:\n1. Sets `temp = 72`\n2. Sets `is_comfortable = temp >= 68 and temp <= 78`\n3. Prints `is_comfortable`',
    starter_code: '# Check comfortable temperature range\n',
    solution_code: 'temp = 72\nis_comfortable = temp >= 68 and temp <= 78\nprint(is_comfortable)',
    expected_output: 'True',
    test_cases: [
      {
        id: 'tc_1',
        description: 'is_comfortable evaluates to True for 72 degrees',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('is_comfortable') is True and _raw_stdout.strip() == 'True'"
      },
      {
        id: 'tc_2',
        description: 'Uses the and operator',
        expectedOutput: 'True',
        assertionPython: "assert ' and ' in _user_code",
        hidden: true
      }
    ],
    explanation: 'Because 72 is >= 68 (True) and <= 78 (True), `True and True` evaluates to `True`.',
    hint: 'temp = 72, is_comfortable = temp >= 68 and temp <= 78, print(is_comfortable)',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_8_6',
    unit: 'unit_03',
    lesson: '3.5',
    section: '2. and',
    concept: 'debug_and_or_confusion',
    learning_objective: 'Debug logic when or was incorrectly used instead of and.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'To enter a secure building, an employee must have a valid badge AND know the pin. But the program below currently lets people in if they only have a badge! Fix line 3 to require BOTH.',
    starter_code: 'has_badge = True\nknows_pin = False\ncan_enter = has_badge or knows_pin\nprint(can_enter)',
    solution_code: 'has_badge = True\nknows_pin = False\ncan_enter = has_badge and knows_pin\nprint(can_enter)',
    expected_output: 'False',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints False because knows_pin is False and both are required',
        expectedOutput: 'False',
        assertionPython: "assert _raw_stdout.strip() == 'False' and ' and ' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying can_enter evaluates to False with and',
        expectedOutput: 'False',
        assertionPython: "assert _user_namespace.get('can_enter') is False and ' and ' in _user_code",
        hidden: true
      }
    ],
    progressive_hints: [
      'Currently line 3 uses or. or will be True if either condition is met.',
      'The security requirement states they must have a badge AND know the pin.',
      'Replace or with and on line 3: can_enter = has_badge and knows_pin'
    ],
    explanation: 'When both requirements are mandatory, you must use `and`. Using `or` allows entry even when `knows_pin` is False.',
    hint: 'Replace or with and.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_8_7',
    unit: 'unit_03',
    lesson: '3.5',
    section: '4. not',
    concept: 'trace_boolean_not',
    learning_objective: 'Trace the inversion effect of the not operator on boolean variables.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the boolean value of `flag` across these lines:\n```python\nflag = True\nflag = not flag\nflag = not flag\n```\nWhat is `flag` after each line finishes?',
    trace_steps: [
      { step: 1, line: 1, code: 'flag = True', variable: 'Value of flag', expectedValue: 'True', hint: 'Initial assignment' },
      { step: 2, line: 2, code: 'flag = not flag', variable: 'Value of flag', expectedValue: 'False', hint: 'not True becomes False' },
      { step: 3, line: 3, code: 'flag = not flag', variable: 'Value of flag', expectedValue: 'True', hint: 'not False inverts back to True' }
    ],
    explanation: 'The `not` operator inverts a boolean. `not True` becomes `False`. Applying `not` again flips `False` back to `True`.',
    hint: 'not flips True to False, and False to True.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_8_8',
    unit: 'unit_03',
    lesson: '3.5',
    section: '5. combining comparisons',
    concept: 'apply_vip_discount',
    learning_objective: 'Apply compound boolean logic to evaluate discount qualification.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'A customer qualifies for a special discount if:\n- They are a member (`is_member = True`)\n- AND their purchase is over 50 dollars (`spend = 75`)\n\nWrite code that checks both conditions and prints the resulting boolean.',
    starter_code: '# Check discount qualification\n',
    solution_code: 'is_member = True\nspend = 75\nqualifies = is_member and spend > 50\nprint(qualifies)',
    expected_output: 'True',
    test_cases: [
      {
        id: 'tc_1',
        description: 'qualifies evaluates to True',
        expectedOutput: 'True',
        assertionPython: "assert _raw_stdout.strip() == 'True' and _user_namespace.get('qualifies') is True"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying qualifies boolean variable',
        expectedOutput: 'True',
        assertionPython: "assert _user_namespace.get('qualifies') is True",
        hidden: true
      }
    ],
    explanation: '`is_member and spend > 50` evaluates both conditions: `True and True` produces `True`.',
    hint: 'qualifies = is_member and spend > 50',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 25,
    estimated_time: 60,
    order: 8
  },
  {
    id: 'py_fnd_8_9',
    unit: 'unit_03',
    lesson: '3.5',
    section: '4. not',
    concept: 'predict_not_comparison',
    learning_objective: 'Predict the outcome of not applied to a comparison expression.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nx = 3\nprint(not (x > 5))\n```',
    codeSnippet: 'x = 3\nprint(not (x > 5))',
    expected_output: 'True',
    options: [
      { id: 'opt_1', text: 'True', isCorrect: true, explanation: 'x > 5 is False (3 is not > 5). Then not False flips to True.' },
      { id: 'opt_2', text: 'False', isCorrect: false, explanation: 'x > 5 is False, but not inverts it to True.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: '3', isCorrect: false, explanation: 'not returns a boolean, not the number x.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' },
      { id: 'opt_4', text: 'Error', isCorrect: false, explanation: 'not (x > 5) is completely valid Python.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'True',
    explanation: 'Inside the parentheses, `3 > 5` evaluates to `False`. The `not` operator in front flips `False` to `True`.',
    hint: 'First evaluate 3 > 5. Then apply not.',
    mental_model: 'not reverses whatever boolean follows it.',
    relevant_line: 'print(not (x > 5))',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 15,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_8_10',
    unit: 'unit_03',
    lesson: '3.5',
    section: '5. combining comparisons',
    concept: 'reason_boolean_precedence',
    learning_objective: 'Reason through boolean operator precedence between not, and, and or.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following expression:\n```python\nresult = True or False and False\n```\nWhat does this evaluate to, and why?',
    options: [
      { id: 'opt_1', text: 'True, because and has higher precedence than or in Python, so (False and False) is evaluated first', isCorrect: true, explanation: 'In Python boolean algebra: not has highest precedence, then and, then or. So True or (False and False) -> True or False -> True.' },
      { id: 'opt_2', text: 'False, because it evaluates strictly left to right: (True or False) is True, then True and False is False', isCorrect: false, explanation: 'Python does not evaluate boolean operators strictly left-to-right without precedence; and binds tighter than or.', misconception_tag: 'PRECEDENCE_CONFUSION' },
      { id: 'opt_3', text: 'Error: Cannot combine and and or without parentheses', isCorrect: false, explanation: 'Python allows mixing and and or, following precedence rules.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'None', isCorrect: false, explanation: 'Boolean expressions always evaluate to True or False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' }
    ],
    correct_answer: 'True, because and has higher precedence than or in Python, so (False and False) is evaluated first',
    explanation: 'In Python, `and` has higher precedence than `or`. Therefore `True or False and False` is interpreted as `True or (False and False)`, which is `True or False = True`.',
    hint: 'and binds tighter than or, just like multiplication binds tighter than addition.',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 10
  }
];

export const LESSON_08: LessonStructure = {
  id: '3.5',
  unitId: 'unit_03',
  unitTitle: 'Unit 3: Operators and Math',
  title: 'Logical Operators',
  slug: 'logical-operators',
  order: 5,
  description: 'Master True/False truth tables, and, or, not operators, and compound condition precedence.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. True / False',
    '2. and',
    '3. or',
    '4. not',
    '5. combining comparisons'
  ],
  questions: LESSON_08_QUESTIONS
};

export const LESSON_09_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_9_1',
    unit: 'unit_05',
    lesson: '5.1',
    section: '2. if/else',
    concept: 'predict_if_else_branch',
    learning_objective: 'Predict which branch executes when the if condition evaluates to False.',
    difficulty: 'easy',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'Look at the following code:\n```python\nage = 18\nif age > 18:\n    print("A")\nelse:\n    print("B")\n```\nWhat will this program print?',
    codeSnippet: 'age = 18\nif age > 18:\n    print("A")\nelse:\n    print("B")',
    expected_output: 'B',
    options: [
      { id: 'opt_1', text: 'B', isCorrect: true, explanation: '18 > 18 is False (18 is not strictly greater than 18). Because the if condition is False, Python executes the else block.' },
      { id: 'opt_2', text: 'A', isCorrect: false, explanation: '18 is equal to 18, so age > 18 evaluates to False, skipping the if block.', misconception_tag: 'CONDITION_BOUNDARY' },
      { id: 'opt_3', text: 'Both A and B', isCorrect: false, explanation: 'if and else are mutually exclusive. Exactly one branch runs.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'Nothing', isCorrect: false, explanation: 'The else branch always catches cases where the condition is False.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' }
    ],
    correct_answer: 'B',
    explanation: '`18 > 18` is `False`. When an `if` condition is False, Python skips the indented `if` block and jumps straight to the `else` block, printing `"B"`.',
    hint: 'Is 18 greater than 18? If not, Python runs the else block.',
    mental_model: 'if/else is a fork in the road: the signpost says "age > 18". If True, take path A; if False, take path B.',
    relevant_line: 'if age > 18:',
    misconception_tag: 'CONDITION_BOUNDARY',
    repair_concept: 'if_else_branching',
    xp: 15,
    estimated_time: 45,
    order: 1
  },
  {
    id: 'py_fnd_9_2',
    unit: 'unit_05',
    lesson: '5.1',
    section: '3. elif',
    concept: 'predict_elif_short_circuit',
    learning_objective: 'Understand that elif stops checking conditions once the first match is found.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nscore = 85\nif score >= 80:\n    print("Silver")\nelif score >= 70:\n    print("Bronze")\nelse:\n    print("Try Again")\n```',
    codeSnippet: 'score = 85\nif score >= 80:\n    print("Silver")\nelif score >= 70:\n    print("Bronze")\nelse:\n    print("Try Again")',
    expected_output: 'Silver',
    options: [
      { id: 'opt_1', text: 'Silver', isCorrect: true, explanation: 'Because score >= 80 is True, "Silver" is printed and Python exits the entire if-elif-else chain immediately.' },
      { id: 'opt_2', text: 'Silver and Bronze', isCorrect: false, explanation: 'In an if/elif chain, once a branch succeeds, Python skips all subsequent elif and else branches.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'Bronze', isCorrect: false, explanation: 'The first branch (score >= 80) already matched, so elif is not evaluated.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'Try Again', isCorrect: false, explanation: 'else only runs if all preceding if and elif conditions fail.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' }
    ],
    correct_answer: 'Silver',
    explanation: 'In Python, `elif` chains evaluate top-to-bottom and stop at the very first True condition. Since `85 >= 80` is True, `"Silver"` prints, and the rest of the chain is skipped.',
    hint: 'Only the first matching branch in an if-elif-else chain will execute.',
    mental_model: 'An if-elif-else chain is like a staircase with a trap door: as soon as you step on a True stair, you fall through to the end of the chain.',
    relevant_line: 'if score >= 80:',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 2
  },
  {
    id: 'py_fnd_9_3',
    unit: 'unit_05',
    lesson: '5.1',
    section: '3. elif',
    concept: 'complete_elif_syntax',
    learning_objective: 'Complete an elif clause with proper keyword and colon syntax.',
    difficulty: 'easy',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the statement to test an alternative condition in Python:\n```python\nspeed = 45\nif speed > 60:\n    print("Fast")\n____ speed > 30:\n    print("Normal")\nelse:\n    print("Slow")\n```',
    codeSnippet: 'speed = 45\nif speed > 60:\n    print("Fast")\n____ speed > 30:\n    print("Normal")\nelse:\n    print("Slow")',
    accepted_answers: ['elif'],
    correct_answer: 'elif',
    explanation: '`elif` (short for "else if") is the Python keyword for testing another condition when the previous `if` was False.',
    hint: 'Python combines "else if" into a 4-letter keyword: elif',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 15,
    estimated_time: 30,
    order: 3
  },
  {
    id: 'py_fnd_9_4',
    unit: 'unit_05',
    lesson: '5.1',
    section: '1. Basic if',
    concept: 'reason_indentation_block',
    learning_objective: 'Explain why indentation defines code blocks in Python.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following code:\n```python\nif True:\nprint("Hello")\n```\nWhy does Python raise `IndentationError: expected an indented block`?',
    options: [
      { id: 'opt_1', text: 'Python uses indentation (whitespace) instead of curly braces {} to define which code belongs inside a block', isCorrect: true, explanation: 'Every statement controlled by an if, elif, else, or loop must be indented (typically by 4 spaces).' },
      { id: 'opt_2', text: 'True cannot be used in an if condition', isCorrect: false, explanation: 'if True: is completely valid.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'The colon is in the wrong position', isCorrect: false, explanation: 'The colon is placed correctly after the condition.', misconception_tag: 'SYNTAX_ERROR' },
      { id: 'opt_4', text: 'Python requires parentheses around the condition', isCorrect: false, explanation: 'Parentheses around if conditions are optional in Python.', misconception_tag: 'SYNTAX_ERROR' }
    ],
    correct_answer: 'Python uses indentation (whitespace) instead of curly braces {} to define which code belongs inside a block',
    explanation: 'Unlike languages that use `{}` braces, Python relies on consistent indentation (usually 4 spaces) to determine which statements belong inside an `if` block.',
    hint: 'Python uses whitespace indentation to know what code belongs to the if statement.',
    misconception_tag: 'INDENTATION_ERROR',
    xp: 15,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_9_5',
    unit: 'unit_05',
    lesson: '5.1',
    section: '4. multiple conditions',
    concept: 'write_grade_classifier',
    learning_objective: 'Write an if-elif-else structure to classify an exam score into grade letters.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that classifies an exam score:\n1. Set `score = 85`\n2. If `score >= 90`, print `"A"`\n3. Elif `score >= 80`, print `"B"`\n4. Else, print `"C"`',
    starter_code: '# Classify the exam score\n',
    solution_code: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
    expected_output: 'B',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly outputs B for score of 85',
        expectedOutput: 'B',
        assertionPython: "assert _raw_stdout.strip() == 'B'"
      },
      {
        id: 'tc_2',
        description: 'Uses if, elif, and else keywords',
        expectedOutput: 'B',
        assertionPython: "assert 'if ' in _user_code and 'elif ' in _user_code and 'else:' in _user_code",
        hidden: true
      }
    ],
    explanation: 'The code checks `score >= 90` (False), then checks `score >= 80` (True), executing `print("B")`.',
    hint: 'if score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 25,
    estimated_time: 75,
    order: 5
  },
  {
    id: 'py_fnd_9_6',
    unit: 'unit_05',
    lesson: '5.1',
    section: '1. Basic if',
    concept: 'debug_missing_colon_and_indent',
    learning_objective: 'Debug syntax and indentation errors in an if statement.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'Fix the two syntax bugs in the code below:\n1. An if statement must end with a colon `:`\n2. The statement inside the if block must be indented',
    starter_code: 'logged_in = True\nif logged_in\nprint("Welcome back!")',
    solution_code: 'logged_in = True\nif logged_in:\n    print("Welcome back!")',
    expected_output: 'Welcome back!',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Successfully prints "Welcome back!" with colon and 4-space indentation',
        expectedOutput: 'Welcome back!',
        assertionPython: "assert _raw_stdout.strip() == 'Welcome back!' and 'if logged_in:' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying syntax and output',
        expectedOutput: 'Welcome back!',
        assertionPython: "assert _raw_stdout.strip() == 'Welcome back!'",
        hidden: true
      }
    ],
    progressive_hints: [
      'Line 2 is missing a colon at the end: if logged_in:',
      'Line 3 must be indented by 4 spaces under the if statement.',
      'Change line 2 to if logged_in: and indent line 3 with 4 spaces:     print("Welcome back!")'
    ],
    explanation: 'Every `if` condition must end with a colon `:`. The code block that executes when the condition is True must be indented by spaces.',
    hint: 'Add : after logged_in and indent the print line.',
    misconception_tag: 'SYNTAX_ERROR',
    xp: 20,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_9_7',
    unit: 'unit_05',
    lesson: '5.1',
    section: '4. multiple conditions',
    concept: 'trace_branch_path',
    learning_objective: 'Trace which specific branch executes based on input variable values.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the path executed for this program:\n```python\nx = 15\nif x < 10:\n    res = "Small"\nelif x < 20:\n    res = "Medium"\nelse:\n    res = "Large"\n```\nWhat is `res` after each evaluation line?',
    trace_steps: [
      { step: 1, line: 2, code: 'if x < 10:', variable: 'Condition 1 (x < 10)', expectedValue: 'False', hint: '15 is not < 10' },
      { step: 2, line: 4, code: 'elif x < 20:', variable: 'Condition 2 (x < 20)', expectedValue: 'True', hint: '15 is < 20!' },
      { step: 3, line: 5, code: 'res = "Medium"', variable: 'Final value of res', expectedValue: 'Medium', hint: 'This branch runs' }
    ],
    explanation: '`x < 10` is False, so Python tests `elif x < 20`, which is True. Therefore `res` becomes `"Medium"`. The `else` block is skipped.',
    hint: 'Evaluate each condition in order.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_9_8',
    unit: 'unit_05',
    lesson: '5.1',
    section: '2. if/else',
    concept: 'apply_cinema_admission',
    learning_objective: 'Apply if/else logic to gate cinema admission by age.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'You are writing the door check for a cinema. A customer can enter only if their age is at least 18.\nWrite a program that:\n1. Sets `age = 17`\n2. If `age >= 18`, prints `"Allowed"`\n3. Else, prints `"Denied"`',
    starter_code: '# Check cinema age requirement\n',
    solution_code: 'age = 17\nif age >= 18:\n    print("Allowed")\nelse:\n    print("Denied")',
    expected_output: 'Denied',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Outputs Denied for age of 17',
        expectedOutput: 'Denied',
        assertionPython: "assert _raw_stdout.strip() == 'Denied'"
      },
      {
        id: 'tc_2',
        description: 'Uses if/else conditional check',
        expectedOutput: 'Denied',
        assertionPython: "assert 'if ' in _user_code and 'else:' in _user_code",
        hidden: true
      }
    ],
    explanation: '`17 >= 18` is False, so the program routes directly to the `else` block and prints `"Denied"`.',
    hint: 'if age >= 18:\n    print("Allowed")\nelse:\n    print("Denied")',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 25,
    estimated_time: 60,
    order: 8
  },
  {
    id: 'py_fnd_9_9',
    unit: 'unit_05',
    lesson: '5.1',
    section: '4. multiple conditions',
    concept: 'debug_multiple_ifs_vs_elif',
    learning_objective: 'Debug an issue where multiple separate if statements execute instead of an elif chain.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A temperature app should print ONLY ONE message. But currently, when `temp = 25`, it prints both `Warm` and `Normal` because it used two separate `if` statements instead of `elif`! Fix line 4 to use `elif`.',
    starter_code: 'temp = 25\nif temp >= 20:\n    print("Warm")\nif temp >= 10:\n    print("Normal")',
    solution_code: 'temp = 25\nif temp >= 20:\n    print("Warm")\nelif temp >= 10:\n    print("Normal")',
    expected_output: 'Warm',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints only "Warm" using elif on line 4',
        expectedOutput: 'Warm',
        assertionPython: "assert _raw_stdout.strip() == 'Warm' and 'elif temp >= 10:' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying elif prevents dual prints',
        expectedOutput: 'Warm',
        assertionPython: "assert 'Normal' not in _raw_stdout and _raw_stdout.strip() == 'Warm'",
        hidden: true
      }
    ],
    progressive_hints: [
      'Two separate if statements are completely independent; both can run if both conditions are True.',
      'To make them part of the same mutually exclusive chain, replace the second if with elif.',
      'Change line 4 to: elif temp >= 10:'
    ],
    explanation: 'Using separate `if` statements means both conditions are evaluated independently. Using `elif` links them so only the first matching branch runs.',
    hint: 'Change the second if to elif.',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_9_10',
    unit: 'unit_05',
    lesson: '5.1',
    section: '5. nesting only where appropriate',
    concept: 'predict_nested_conditionals',
    learning_objective: 'Predict execution of a nested if condition.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nis_weekend = True\nis_sunny = False\nif is_weekend:\n    if is_sunny:\n        print("Beach")\n    else:\n        print("Movies")\nelse:\n    print("Work")\n```',
    codeSnippet: 'is_weekend = True\nis_sunny = False\nif is_weekend:\n    if is_sunny:\n        print("Beach")\n    else:\n        print("Movies")\nelse:\n    print("Work")',
    expected_output: 'Movies',
    options: [
      { id: 'opt_1', text: 'Movies', isCorrect: true, explanation: 'is_weekend is True, entering the outer block. Inside, is_sunny is False, which triggers the inner else block, printing "Movies".' },
      { id: 'opt_2', text: 'Beach', isCorrect: false, explanation: 'is_sunny is False, so the inner if does not run.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_3', text: 'Work', isCorrect: false, explanation: 'The outer else is skipped because is_weekend is True.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' },
      { id: 'opt_4', text: 'Movies\nWork', isCorrect: false, explanation: 'The outer else block will not execute.', misconception_tag: 'BOOLEAN_LOGIC_CONFUSION' }
    ],
    correct_answer: 'Movies',
    explanation: 'The outer condition `is_weekend` is `True`, stepping into the nested block. The nested condition `is_sunny` is `False`, taking the inner `else` branch and printing `"Movies"`.',
    hint: 'Step into the first if because is_weekend is True. Then check is_sunny.',
    mental_model: 'Nested ifs are like rooms within rooms: you only check the inner door if you entered the outer room.',
    relevant_line: 'if is_sunny:',
    misconception_tag: 'BOOLEAN_LOGIC_CONFUSION',
    xp: 20,
    estimated_time: 45,
    order: 10
  }
];

export const LESSON_09: LessonStructure = {
  id: '5.1',
  unitId: 'unit_05',
  unitTitle: 'Unit 5: Conditional Logic',
  title: 'The if Statement',
  slug: 'the-if-statement',
  order: 1,
  description: 'Master branch decision making, mutally exclusive elif chains, and clean indentation structure.',
  estimatedMinutes: 10,
  xpReward: 30,
  sections: [
    '1. Basic if',
    '2. if/else',
    '3. elif',
    '4. multiple conditions',
    '5. nesting only where appropriate'
  ],
  questions: LESSON_09_QUESTIONS
};

export const LESSON_10_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_10_1',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'predict_full_pipeline',
    learning_objective: 'Predict the output of a multi-step program combining variables, conversion, arithmetic, and if/else.',
    difficulty: 'medium',
    question_type: 'PREDICT_OUTPUT',
    prompt: 'What will this program print?\n```python\nraw_price = "40"\nquantity = 2\ntotal = int(raw_price) * quantity\n\nif total >= 100:\n    print("Free Shipping")\nelse:\n    print("Add $10 Shipping")\n```',
    codeSnippet: 'raw_price = "40"\nquantity = 2\ntotal = int(raw_price) * quantity\n\nif total >= 100:\n    print("Free Shipping")\nelse:\n    print("Add $10 Shipping")',
    expected_output: 'Add $10 Shipping',
    options: [
      { id: 'opt_1', text: 'Add $10 Shipping', isCorrect: true, explanation: 'int("40") * 2 is 80. Since 80 is not >= 100, the else branch executes.' },
      { id: 'opt_2', text: 'Free Shipping', isCorrect: false, explanation: '80 is less than 100, so the if condition evaluates to False.', misconception_tag: 'CONDITION_BOUNDARY' },
      { id: 'opt_3', text: '4040', isCorrect: false, explanation: 'int("40") was converted to a number, so math multiplication happened.', misconception_tag: 'INPUT_IS_STRING' },
      { id: 'opt_4', text: 'TypeError', isCorrect: false, explanation: 'All conversions and comparisons are completely valid.', misconception_tag: 'WRONG_TYPE' }
    ],
    correct_answer: 'Add $10 Shipping',
    explanation: '`int("40") * 2` calculates `80`. Then `80 >= 100` evaluates to `False`, executing the `else` block to print `"Add $10 Shipping"`.',
    hint: 'Calculate total first: 40 * 2 = 80. Then check 80 >= 100.',
    mental_model: 'Follow the data flow: string -> integer -> arithmetic result -> condition check -> output.',
    relevant_line: 'if total >= 100:',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 20,
    estimated_time: 60,
    order: 1
  },
  {
    id: 'py_fnd_10_2',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'complete_cart_discount',
    learning_objective: 'Complete conditional discount calculation logic.',
    difficulty: 'medium',
    question_type: 'CODE_COMPLETION',
    prompt: 'Complete the condition to give a discount if `subtotal` is greater than or equal to `50`:\n```python\nsubtotal = 65\nif subtotal ____ 50:\n    discount = 10\nelse:\n    discount = 0\nprint(discount)\n```',
    codeSnippet: 'subtotal = 65\nif subtotal ____ 50:\n    discount = 10\nelse:\n    discount = 0\nprint(discount)',
    accepted_answers: ['>='],
    correct_answer: '>=',
    explanation: '`>=` checks if `subtotal` is at least 50.',
    hint: 'Use the greater-than-or-equal operator: >=',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 15,
    estimated_time: 30,
    order: 2
  },
  {
    id: 'py_fnd_10_3',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'write_temp_converter',
    learning_objective: 'Write a program converting Fahrenheit to Celsius and printing the result.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'Write a Python program that converts `68` degrees Fahrenheit to Celsius:\nFormula: `celsius = (fahrenheit - 32) * 5 / 9`\n1. Set `fahrenheit = 68`\n2. Compute `celsius = (fahrenheit - 32) * 5 / 9`\n3. Print `celsius`',
    starter_code: '# Convert Fahrenheit to Celsius\n',
    solution_code: 'fahrenheit = 68\ncelsius = (fahrenheit - 32) * 5 / 9\nprint(celsius)',
    expected_output: '20.0',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Computes celsius as 20.0',
        expectedOutput: '20.0',
        assertionPython: "assert float(_raw_stdout.strip()) == 20.0 and _user_namespace.get('celsius') == 20.0"
      },
      {
        id: 'tc_2',
        description: 'Uses parentheses to enforce subtraction before multiplication',
        expectedOutput: '20.0',
        assertionPython: "assert '(' in _user_code and ')' in _user_code",
        hidden: true
      }
    ],
    explanation: '`(68 - 32)` computes `36` first due to parentheses, then `36 * 5 / 9 = 20.0`.',
    hint: 'celsius = (fahrenheit - 32) * 5 / 9',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    xp: 25,
    estimated_time: 75,
    order: 3
  },
  {
    id: 'py_fnd_10_4',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'debug_password_validator',
    learning_objective: 'Debug password length verification to include passwords of exact cutoff length 8.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A security rule requires passwords to be at least 8 characters long. When `length = 8`, the code below prints `Too Short`! Fix the comparison operator so 8-character passwords are accepted as `Valid`.',
    starter_code: 'length = 8\nif length > 8:\n    print("Valid")\nelse:\n    print("Too Short")',
    solution_code: 'length = 8\nif length >= 8:\n    print("Valid")\nelse:\n    print("Too Short")',
    expected_output: 'Valid',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "Valid" for length of 8 using >=',
        expectedOutput: 'Valid',
        assertionPython: "assert _raw_stdout.strip() == 'Valid' and '>=' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying comparison operator includes 8',
        expectedOutput: 'Valid',
        assertionPython: "assert _raw_stdout.strip() == 'Valid'",
        hidden: true
      }
    ],
    progressive_hints: [
      'length > 8 excludes 8! 8 is not greater than 8.',
      'Change > to >= (greater than or equal to).',
      'Change line 2 to: if length >= 8:'
    ],
    explanation: '`length > 8` rejected passwords of length 8. Replacing with `length >= 8` accepts 8 and above.',
    hint: 'Use >= instead of > on line 2.',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 20,
    estimated_time: 45,
    order: 4
  },
  {
    id: 'py_fnd_10_5',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'trace_ledger_transaction',
    learning_objective: 'Trace a ledger balance across deposit, withdrawal, and fee operations.',
    difficulty: 'medium',
    question_type: 'TRACE_CODE',
    prompt: 'Trace the value of variable `balance` across this bank transaction ledger:\n```python\nbalance = 100\nbalance = balance + 50\nbalance = balance - 30\nbalance = balance - 5\n```\nWhat is `balance` after each line?',
    trace_steps: [
      { step: 1, line: 1, code: 'balance = 100', variable: 'Value of balance', expectedValue: '100', hint: 'Initial balance' },
      { step: 2, line: 2, code: 'balance = balance + 50', variable: 'Value of balance', expectedValue: '150', hint: 'Deposit 50' },
      { step: 3, line: 3, code: 'balance = balance - 30', variable: 'Value of balance', expectedValue: '120', hint: 'Withdrawal 30' },
      { step: 4, line: 4, code: 'balance = balance - 5', variable: 'Value of balance', expectedValue: '115', hint: 'Fee 5' }
    ],
    explanation: '`100 + 50 = 150`, then `150 - 30 = 120`, then `120 - 5 = 115`.',
    hint: 'Track each balance update sequentially.',
    misconception_tag: 'VARIABLE_VALUE_CONFUSION',
    xp: 20,
    estimated_time: 60,
    order: 5
  },
  {
    id: 'py_fnd_10_6',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'reason_tax_exemption_boundary',
    learning_objective: 'Reason through boundary conditions in income tax bracket evaluation.',
    difficulty: 'medium',
    question_type: 'TRUE_FALSE_WITH_REASONING',
    prompt: 'Look at the following tax code:\n```python\nincome = 10000\nif income <= 10000:\n    rate = 0.0\nelse:\n    rate = 0.15\n```\nWhat rate does a taxpayer making exactly $10,000 receive, and why?',
    options: [
      { id: 'opt_1', text: '0.0, because <= includes 10000', isCorrect: true, explanation: 'The less-than-or-equal operator <= evaluates to True when income is exactly 10000.' },
      { id: 'opt_2', text: '0.15, because 10000 triggers the higher tax bracket', isCorrect: false, explanation: '10000 is <= 10000, so the if block runs, not the else.', misconception_tag: 'CONDITION_BOUNDARY' },
      { id: 'opt_3', text: 'Error, decimals cannot be stored in variables', isCorrect: false, explanation: 'Python fully supports floating-point decimals like 0.0 and 0.15.', misconception_tag: 'WRONG_TYPE' },
      { id: 'opt_4', text: 'None', isCorrect: false, explanation: 'rate is assigned 0.0.', misconception_tag: 'VARIABLE_VALUE_CONFUSION' }
    ],
    correct_answer: '0.0, because <= includes 10000',
    explanation: '`income <= 10000` evaluates to `True` when `income` is `10000`. Therefore `rate` becomes `0.0`.',
    hint: '<= means less than OR equal to.',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 15,
    estimated_time: 45,
    order: 6
  },
  {
    id: 'py_fnd_10_7',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'write_delivery_fee_calc',
    learning_objective: 'Calculate delivery fee based on order distance and minimum spend.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'Write a program to calculate delivery fee:\n1. Set `order_total = 40`\n2. If `order_total >= 50`, set `fee = 0`\n3. Else, set `fee = 5`\n4. Print `fee`',
    starter_code: '# Calculate delivery fee\n',
    solution_code: 'order_total = 40\nif order_total >= 50:\n    fee = 0\nelse:\n    fee = 5\nprint(fee)',
    expected_output: '5',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Outputs 5 for order under 50',
        expectedOutput: '5',
        assertionPython: "assert _raw_stdout.strip() == '5' and _user_namespace.get('fee') == 5"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying fee variable calculation',
        expectedOutput: '5',
        assertionPython: "assert _user_namespace.get('fee') == 5",
        hidden: true
      }
    ],
    explanation: 'Since `40 >= 50` is False, the `else` block sets `fee = 5` and prints `5`.',
    hint: 'if order_total >= 50:\n    fee = 0\nelse:\n    fee = 5\nprint(fee)',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 20,
    estimated_time: 60,
    order: 7
  },
  {
    id: 'py_fnd_10_8',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'apply_game_health_resolver',
    learning_objective: 'Apply arithmetic and conditional logic to resolve game character health and status.',
    difficulty: 'medium',
    question_type: 'APPLY',
    prompt: 'A hero has `50` HP and takes `20` damage. If their remaining HP is greater than `0`, they survive.\nWrite a Python program that:\n1. Sets `hp = 50`\n2. Subtracts `20`: `hp = hp - 20`\n3. If `hp > 0`, prints `"Alive"`\n4. Else, prints `"Defeated"`',
    starter_code: '# Resolve player damage and status\n',
    solution_code: 'hp = 50\nhp = hp - 20\nif hp > 0:\n    print("Alive")\nelse:\n    print("Defeated")',
    expected_output: 'Alive',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly prints Alive with remaining hp 30',
        expectedOutput: 'Alive',
        assertionPython: "assert _raw_stdout.strip() == 'Alive' and _user_namespace.get('hp') == 30"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying hp variable calculation',
        expectedOutput: 'Alive',
        assertionPython: "assert _user_namespace.get('hp') == 30",
        hidden: true
      }
    ],
    explanation: '`50 - 20 = 30`. Since `30 > 0` is True, `"Alive"` is printed.',
    hint: 'hp = 50\nhp = hp - 20\nif hp > 0:\n    print("Alive")\nelse:\n    print("Defeated")',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 25,
    estimated_time: 75,
    order: 8
  },
  {
    id: 'py_fnd_10_9',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'debug_discount_coupon_code',
    learning_objective: 'Debug conditional coupon verification requiring exact string and minimum cart spend.',
    difficulty: 'medium',
    question_type: 'DEBUG_CODE',
    prompt: 'A coupon is valid ONLY if the code is `"SAVE10"` AND the `cart` is at least 50. But the program below currently accepts any coupon code! Fix line 3 to require both.',
    starter_code: 'code = "SAVE10"\ncart = 60\nif code = "SAVE10" and cart >= 50:\n    print("Discount Applied")',
    solution_code: 'code = "SAVE10"\ncart = 60\nif code == "SAVE10" and cart >= 50:\n    print("Discount Applied")',
    expected_output: 'Discount Applied',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Uses == for string comparison in if condition',
        expectedOutput: 'Discount Applied',
        assertionPython: "assert _raw_stdout.strip() == 'Discount Applied' and 'code == \"SAVE10\"' in _user_code"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying code equality syntax',
        expectedOutput: 'Discount Applied',
        assertionPython: "assert _raw_stdout.strip() == 'Discount Applied' and '==' in _user_code",
        hidden: true
      }
    ],
    progressive_hints: [
      'Line 3 has an assignment (=) instead of a comparison (==).',
      'Change code = "SAVE10" to code == "SAVE10".',
      'Update line 3: if code == "SAVE10" and cart >= 50:'
    ],
    explanation: 'Testing equality requires `==`. Using `=` inside an `if` condition triggers a SyntaxError.',
    hint: 'Replace code = "SAVE10" with code == "SAVE10".',
    misconception_tag: 'ASSIGNMENT_VS_COMPARISON',
    xp: 20,
    estimated_time: 45,
    order: 9
  },
  {
    id: 'py_fnd_10_10',
    unit: 'unit_05',
    lesson: '5.6',
    section: 'Foundations Synthesis',
    concept: 'write_atm_withdrawal_validator',
    learning_objective: 'Build an ATM withdrawal validator testing positive amount and sufficient funds.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'You are writing the core validator for an ATM:\n1. Set `balance = 500`\n2. Set `withdraw_amount = 200`\n3. If `withdraw_amount > 0 and withdraw_amount <= balance`, print `"Transaction Approved"`\n4. Else, print `"Transaction Declined"`',
    starter_code: '# ATM Withdrawal Validator\n',
    solution_code: 'balance = 500\nwithdraw_amount = 200\nif withdraw_amount > 0 and withdraw_amount <= balance:\n    print("Transaction Approved")\nelse:\n    print("Transaction Declined")',
    expected_output: 'Transaction Approved',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Prints "Transaction Approved" for valid withdrawal',
        expectedOutput: 'Transaction Approved',
        assertionPython: "assert _raw_stdout.strip() == 'Transaction Approved'"
      },
      {
        id: 'tc_2',
        description: 'Uses compound condition with and',
        expectedOutput: 'Transaction Approved',
        assertionPython: "assert ' and ' in _user_code",
        hidden: true
      }
    ],
    explanation: '`withdraw_amount > 0` (True) and `withdraw_amount <= balance` (200 <= 500 is True). Both are True, so the transaction is approved.',
    hint: 'if withdraw_amount > 0 and withdraw_amount <= balance:\n    print("Transaction Approved")\nelse:\n    print("Transaction Declined")',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 30,
    estimated_time: 90,
    order: 10
  }
];

export const LESSON_10: LessonStructure = {
  id: '5.6',
  unitId: 'unit_05',
  unitTitle: 'Unit 5: Conditional Logic',
  title: 'Project: Interactive Calculator',
  slug: 'project-interactive-calculator',
  order: 6,
  description: 'Synthesize variables, input, type conversion, arithmetic, comparisons, and conditional branching in deliberate challenge drills.',
  estimatedMinutes: 12,
  xpReward: 50,
  sections: [
    '1. Variables synthesis',
    '2. Input & conversion',
    '3. Arithmetic expressions',
    '4. Comparisons & boundaries',
    '5. Full program integration'
  ],
  questions: LESSON_10_QUESTIONS
};

export const FINAL_CHALLENGE_QUESTIONS: QuestionMetadata[] = [
  {
    id: 'py_fnd_final_1',
    unit: 'unit_05',
    lesson: 'unit_05_checkpoint',
    section: 'Final Challenge 1: Input & Conversion',
    concept: 'input_conversion_arithmetic',
    learning_objective: 'Convert string inputs, perform percentage arithmetic, and format the final total.',
    difficulty: 'medium',
    question_type: 'WRITE_CODE',
    prompt: 'Create a tip calculator program:\n1. Set `bill_text = "50"`\n2. Set `tip_percent = 20`\n3. Convert `bill_text` to an integer, calculate the `tip_amount` (`bill * tip_percent / 100`)\n4. Calculate `total = bill + tip_amount`\n5. Print `total` (should print 60.0)',
    starter_code: '# Calculate tip and total bill\n',
    solution_code: 'bill_text = "50"\ntip_percent = 20\nbill = int(bill_text)\ntip_amount = bill * tip_percent / 100\ntotal = bill + tip_amount\nprint(total)',
    expected_output: '60.0',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Computes total of 60.0 and stores in variable total',
        expectedOutput: '60.0',
        assertionPython: "assert float(_raw_stdout.strip()) == 60.0 and _user_namespace.get('total') == 60.0"
      },
      {
        id: 'tc_2',
        description: 'Uses int conversion on bill_text',
        expectedOutput: '60.0',
        assertionPython: "assert 'int(' in _user_code and _user_namespace.get('bill') == 50",
        hidden: true
      }
    ],
    explanation: '`int("50")` yields `50`. Then `50 * 20 / 100 = 10.0`. Finally `50 + 10.0 = 60.0`.',
    hint: 'bill = int(bill_text), tip_amount = bill * tip_percent / 100, total = bill + tip_amount, print(total)',
    misconception_tag: 'WRONG_TYPE',
    xp: 35,
    estimated_time: 90,
    order: 1
  },
  {
    id: 'py_fnd_final_2',
    unit: 'unit_05',
    lesson: 'unit_05_checkpoint',
    section: 'Final Challenge 2: Arithmetic Precedence',
    concept: 'bmi_metric_formula',
    learning_objective: 'Compute Body Mass Index (BMI) using weight in kg and height in meters.',
    difficulty: 'hard',
    question_type: 'WRITE_CODE',
    prompt: 'Calculate BMI: `bmi = weight / (height * height)`\n1. Set `weight = 70` (in kg)\n2. Set `height = 1.75` (in meters)\n3. Compute `bmi = weight / (height * height)`\n4. If `bmi >= 25`, print `"Overweight"`\n5. Else, print `"Healthy"` (prints "Healthy")',
    starter_code: '# Calculate BMI and health category\n',
    solution_code: 'weight = 70\nheight = 1.75\nbmi = weight / (height * height)\nif bmi >= 25:\n    print("Overweight")\nelse:\n    print("Healthy")',
    expected_output: 'Healthy',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly outputs "Healthy" for BMI ~22.86 and computes bmi variable',
        expectedOutput: 'Healthy',
        assertionPython: "assert _raw_stdout.strip() == 'Healthy' and _user_namespace.get('bmi') is not None and abs(_user_namespace.get('bmi') - (70 / (1.75 * 1.75))) < 0.01"
      },
      {
        id: 'tc_2',
        description: 'Uses parenthesis in denominator to enforce height squared',
        expectedOutput: 'Healthy',
        assertionPython: "assert '(' in _user_code and ')' in _user_code",
        hidden: true
      }
    ],
    explanation: '`70 / (1.75 * 1.75)` computes `70 / 3.0625 = 22.86`. Because `22.86 < 25`, the program prints `"Healthy"`.',
    hint: 'Wrap (height * height) in parentheses so division happens after the multiplication.',
    misconception_tag: 'PRECEDENCE_CONFUSION',
    xp: 40,
    estimated_time: 100,
    order: 2
  },
  {
    id: 'py_fnd_final_3',
    unit: 'unit_05',
    lesson: 'unit_05_checkpoint',
    section: 'Final Challenge 3: Comparison & Boundary',
    concept: 'overtime_pay_calculator',
    learning_objective: 'Calculate regular and overtime pay with a 40-hour boundary cutoff.',
    difficulty: 'hard',
    question_type: 'WRITE_CODE',
    prompt: 'An employee earns $20/hour for regular hours (up to 40) and $30/hour (1.5x) for overtime hours beyond 40.\nWrite a program that:\n1. Set `hours = 45`\n2. Set `hourly_rate = 20`\n3. If `hours > 40`:\n   - Set `regular_pay = 40 * hourly_rate`\n   - Set `overtime_pay = (hours - 40) * (hourly_rate * 1.5)`\n   - Set `total_pay = regular_pay + overtime_pay`\n4. Else:\n   - Set `total_pay = hours * hourly_rate`\n5. Print `total_pay` (should print 950.0)',
    starter_code: '# Calculate overtime and total pay\n',
    solution_code: 'hours = 45\nhourly_rate = 20\nif hours > 40:\n    regular_pay = 40 * hourly_rate\n    overtime_pay = (hours - 40) * (hourly_rate * 1.5)\n    total_pay = regular_pay + overtime_pay\nelse:\n    total_pay = hours * hourly_rate\nprint(total_pay)',
    expected_output: '950.0',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Computes total pay as 950.0 and stores in total_pay variable',
        expectedOutput: '950.0',
        assertionPython: "assert float(_raw_stdout.strip()) == 950.0 and _user_namespace.get('total_pay') == 950.0"
      },
      {
        id: 'tc_2',
        description: 'Hidden test verifying overtime calculation and total_pay',
        expectedOutput: '950.0',
        assertionPython: "assert _user_namespace.get('overtime_pay') == 150.0 and _user_namespace.get('total_pay') == 950.0",
        hidden: true
      }
    ],
    explanation: '40 hours * $20 = $800. 5 overtime hours * $30 = $150. Total pay = $950.0.',
    hint: 'Check if hours > 40, calculate 40 * 20 plus 5 * 30.',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 45,
    estimated_time: 120,
    order: 3
  },
  {
    id: 'py_fnd_final_4',
    unit: 'unit_05',
    lesson: 'unit_05_checkpoint',
    section: 'Final Challenge 4: Condition & Logic',
    concept: 'tiered_shipping_calculator',
    learning_objective: 'Implement a tiered shipping rates calculation using if/elif/else.',
    difficulty: 'hard',
    question_type: 'WRITE_CODE',
    prompt: 'Calculate shipping cost based on weight:\n- If `weight <= 2`, shipping is `5`\n- Elif `weight <= 5`, shipping is `10`\n- Else, shipping is `15`\n\nWrite a program where `weight = 3.5`, sets `shipping`, and prints `shipping` (should print 10).',
    starter_code: '# Tiered shipping cost\n',
    solution_code: 'weight = 3.5\nif weight <= 2:\n    shipping = 5\nelif weight <= 5:\n    shipping = 10\nelse:\n    shipping = 15\nprint(shipping)',
    expected_output: '10',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Correctly outputs 10 for weight 3.5 and sets shipping variable',
        expectedOutput: '10',
        assertionPython: "assert _raw_stdout.strip() == '10' and _user_namespace.get('shipping') == 10"
      },
      {
        id: 'tc_2',
        description: 'Uses if, elif, and else',
        expectedOutput: '10',
        assertionPython: "assert 'if ' in _user_code and 'elif ' in _user_code and 'else:' in _user_code",
        hidden: true
      }
    ],
    explanation: '3.5 is not <= 2 (False), but is <= 5 (True), so shipping is set to 10.',
    hint: 'if weight <= 2:\n    shipping = 5\nelif weight <= 5:\n    shipping = 10\nelse:\n    shipping = 15\nprint(shipping)',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 40,
    estimated_time: 100,
    order: 4
  },
  {
    id: 'py_fnd_final_5',
    unit: 'unit_05',
    lesson: 'unit_05_checkpoint',
    section: 'Final Challenge 5: Small Real-World Program',
    concept: 'parking_fee_with_cap',
    learning_objective: 'Write a full parking garage fee calculator with hourly rate and a daily maximum cap.',
    difficulty: 'hard',
    question_type: 'WRITE_CODE',
    prompt: 'A parking garage charges $4 per hour, but caps the daily fee at a maximum of $25.\nWrite a Python program that:\n1. Sets `hours_parked = 8`\n2. Calculates `fee = hours_parked * 4`\n3. If `fee > 25`, sets `fee = 25` (capped at max)\n4. Prints: `Parking Fee: $25`',
    starter_code: '# Parking garage fee calculator\n',
    solution_code: 'hours_parked = 8\nfee = hours_parked * 4\nif fee > 25:\n    fee = 25\nprint("Parking Fee: $" + str(fee))',
    expected_output: 'Parking Fee: $25',
    test_cases: [
      {
        id: 'tc_1',
        description: 'Outputs Parking Fee: $25 with capped fee',
        expectedOutput: 'Parking Fee: $25',
        assertionPython: "assert _raw_stdout.strip() == 'Parking Fee: $25' and _user_namespace.get('fee') == 25"
      },
      {
        id: 'tc_2',
        description: 'Caps fee variable at 25',
        expectedOutput: 'Parking Fee: $25',
        assertionPython: "assert _user_namespace.get('fee') == 25",
        hidden: true
      }
    ],
    explanation: '`8 * 4 = 32`. Since `32 > 25`, the conditional caps `fee` at `25`, printing `"Parking Fee: $25"`.',
    hint: 'Calculate fee = hours_parked * 4, if fee > 25: fee = 25, print("Parking Fee: $" + str(fee))',
    misconception_tag: 'CONDITION_BOUNDARY',
    xp: 50,
    estimated_time: 120,
    order: 5
  }
];
