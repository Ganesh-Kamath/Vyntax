import { ConceptRepairDrill } from './types';

export const assignmentVsComparisonDrill: ConceptRepairDrill = {
  tag: 'ASSIGNMENT_VS_COMPARISON',
  friendlyTitle: 'Mixing up = and ==',
  description: 'In Python, = assigns a value to a variable, while == checks if two values are equal.',
  category: 'Operators & Conditionals',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Single = assigns a value; double == tests equality',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'What is wrong with this code?\n```python\nscore = 10\nif score = 10:\n    print("Winner")\n```',
      codeSnippet: 'score = 10\nif score = 10:\n    print("Winner")',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'Line 2 uses = (assignment) instead of == (comparison)', isCorrect: true, explanation: '= is used to store values, not test conditions. Python throws a SyntaxError.' },
        { id: 'opt_2', text: 'score cannot be set to 10', isCorrect: false, explanation: 'Setting score = 10 on line 1 is valid assignment.' },
        { id: 'opt_3', text: 'The print statement is missing parentheses', isCorrect: false, explanation: 'print("Winner") has proper parentheses.' }
      ],
      progressiveHints: [
        'Look closely at line 2 inside the `if` header.',
        'Python forbids single = inside condition checks.',
        'Single = assigns; double == compares equality.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Assignment box vs Equality question',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which line checks if `points` is equal to 50 without modifying it?',
      explanationText: 'Single = stores a value into a variable, like dropping data into a box. Double == asks a question: "Are these two sides equal?" and returns True or False. Putting = in an `if` header is a syntax error because Python prevents accidental overwrites.',
      diagram: `Assignment:  x = 5    [x] <--- 5  (stores 5 in x)
Comparison:  x == 5   [x] == 5 ?   (returns True / False)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'points = 50', isCorrect: false, explanation: 'This overwrites points with 50.' },
        { id: 'opt_2', text: 'points == 50', isCorrect: true, explanation: 'Double == checks equality without changing points.' },
        { id: 'opt_3', text: 'points === 50', isCorrect: false, explanation: 'Python does not have a === operator (that is JavaScript).' }
      ],
      progressiveHints: [
        'Think about which operator checks equality.',
        'Python uses == for comparison.',
        'points == 50 tests equality without changing points.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Repairing the assignment in condition',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so the `if` statement correctly compares `status` with `"active"`:',
      starterCode: learnerSnippet || 'status = "active"\nif status = "active":\n    print("Welcome back")',
      referenceSolution: 'status = "active"\nif status == "active":\n    print("Welcome back")',
      testCases: [
        { id: 't1', description: 'Outputs Welcome back when status is active', expectedOutput: 'Welcome back' },
        { id: 't2', description: 'Uses equality comparison ==', assertionPython: 'assert status == "active"' }
      ],
      progressiveHints: [
        'Notice line 2 has `status = "active"` inside the if condition.',
        'Change single `=` to double `==`.',
        'Use: `if status == "active":`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Transferring = vs == into a fresh security verification check',
      questionType: 'WRITE_CODE',
      prompt: 'Create a variable `pin = 4321`. Then write an `if` statement checking if `pin == 4321`. If true, print `"Access granted"`.',
      starterCode: '# Set pin to 4321 and verify with ==:\n',
      referenceSolution: 'pin = 4321\nif pin == 4321:\n    print("Access granted")',
      testCases: [
        { id: 't1', description: 'Outputs Access granted', expectedOutput: 'Access granted' },
        { id: 't2', description: 'pin variable set to 4321', assertionPython: 'assert pin == 4321, "pin must equal 4321"' }
      ],
      progressiveHints: [
        'First define pin = 4321 using a single = for variable assignment.',
        'Then test if pin == 4321: using double == for comparison.',
        'Write:\npin = 4321\nif pin == 4321:\n    print("Access granted")'
      ]
    }
  ]
};

export const stringVsNumberDrill: ConceptRepairDrill = {
  tag: 'STRING_VS_NUMBER',
  friendlyTitle: 'Combining Strings and Numbers',
  description: 'In Python, + adds numbers or joins strings, but mixing a string with an integer throws a TypeError.',
  category: 'Types & Input',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing TypeError when mixing text and integers with +',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'What happens when this Python code runs?\n```python\nage = 25\nprint("Age: " + age)\n```',
      codeSnippet: 'age = 25\nprint("Age: " + age)',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'Prints "Age: 25"', isCorrect: false, explanation: 'Unlike JavaScript, Python does not automatically coerce integers to strings when using +.' },
        { id: 'opt_2', text: 'Raises a TypeError: can only concatenate str to str', isCorrect: true, explanation: 'Python is strongly typed and refuses to add a string and integer without explicit conversion.' },
        { id: 'opt_3', text: 'Prints "Age: "', isCorrect: false, explanation: 'The program crashes before printing because the expression fails evaluation.' }
      ],
      progressiveHints: [
        'Examine the types being combined on line 2: `"Age: "` is a str, `age` is an int.',
        'Python requires both sides of + to be the same general type.',
        'A TypeError occurs because Python will not guess how to convert the number.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Strongly typed operator resolution',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which of the following is the standard way to combine text and a number in Python without an error?',
      explanationText: 'In Python, the `+` operator has two distinct meanings: math addition for numbers, and text joining for strings. When Python sees a string plus an integer, it halts with a TypeError rather than guessing your intent. You must explicitly convert numbers using `str()` or format them.',
      diagram: `"Score: " + 10       --> 💥 TypeError (string + integer not allowed)
"Score: " + str(10)  --> "Score: 10" (string + string works!)`,
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'print("Score: " + str(points))', isCorrect: true, explanation: 'str(points) converts the integer to a string, allowing valid concatenation.' },
        { id: 'opt_2', text: 'print("Score: " ++ points)', isCorrect: false, explanation: 'Python does not have a ++ concatenation operator.' },
        { id: 'opt_3', text: 'print("Score: " + (int)points)', isCorrect: false, explanation: 'C-style casting (int) is invalid Python syntax.' }
      ],
      progressiveHints: [
        'Think about which function converts a value into a string.',
        'Use str(...) to turn numbers into text.',
        'print("Score: " + str(points)) converts points first.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Converting integer to string with str() before concatenation',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so the code prints `"Level: 5"` without raising a TypeError:',
      starterCode: learnerSnippet || 'level = 5\nprint("Level: " + level)',
      referenceSolution: 'level = 5\nprint("Level: " + str(level))',
      testCases: [
        { id: 't1', description: 'Outputs Level: 5', expectedOutput: 'Level: 5' },
        { id: 't2', description: 'Uses str() conversion or valid output', assertionPython: 'assert "Level: 5" in _raw_stdout' }
      ],
      progressiveHints: [
        'Look at line 2: `level` is an int, but `"Level: "` is a str.',
        'Wrap `level` inside `str(level)`.',
        'Change line 2 to: `print("Level: " + str(level))`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Building a dynamic string message from variables',
      questionType: 'WRITE_CODE',
      prompt: 'Create a variable `items = 3`. Print `"Items remaining: "` joined with `items` converted to a string using `str()`.',
      starterCode: '# Define items and print message:\n',
      referenceSolution: 'items = 3\nprint("Items remaining: " + str(items))',
      testCases: [
        { id: 't1', description: 'Outputs Items remaining: 3', expectedOutput: 'Items remaining: 3' },
        { id: 't2', description: 'items variable set to 3', assertionPython: 'assert items == 3' }
      ],
      progressiveHints: [
        'Set `items = 3`.',
        'Use `str(items)` to convert the integer to text.',
        'Write:\nitems = 3\nprint("Items remaining: " + str(items))'
      ]
    }
  ]
};

export const inputIsStringDrill: ConceptRepairDrill = {
  tag: 'INPUT_IS_STRING',
  friendlyTitle: 'Remembering input() returns Text',
  description: 'In Python, input() always produces a string, even if the user typed digits. Wrap with int() or float() before math.',
  category: 'Types & Input',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing string repetition when expecting numeric arithmetic',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What will this Python code print?\n```python\nnum_text = "5"\nprint(num_text * 2)\n```',
      codeSnippet: 'num_text = "5"\nprint(num_text * 2)',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: '55', isCorrect: true, explanation: 'Because num_text is a string, * repeats the string twice rather than doing numeric math.' },
        { id: 'opt_2', text: '10', isCorrect: false, explanation: '10 would only be printed if num_text were converted to an integer with int().' },
        { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'Python permits string * integer, which performs text repetition.' }
      ],
      progressiveHints: [
        'Notice quotes around `"5"`: it is a string.',
        'Multiplying text by 2 repeats the characters.',
        '"5" repeated twice results in "55".'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Keystroke text vs Numeric value',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'How do you turn user input text into a number that you can do math with?',
      explanationText: 'The `input()` function reads raw keyboard input as characters, so typing 42 returns `"42"`. When Python calculates `"42" + 1`, it crashes; when it calculates `"42" * 2`, it repeats text into `"4242"`. Wrapping the input in `int(...)` parses the string into a genuine numeric integer.',
      diagram: `User types '5':  input()  --> "5" (string)
Math calculation: "5" * 2  --> "55" (repeated text)
With int():       int("5") * 2 --> 10 (arithmetic!)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'input(int)', isCorrect: false, explanation: 'The argument to input() is only a prompt message.' },
        { id: 'opt_2', text: 'int(user_text)', isCorrect: true, explanation: 'int() parses text containing digits into a Python integer.' },
        { id: 'opt_3', text: 'number(user_text)', isCorrect: false, explanation: 'Python does not have a built-in number() function.' }
      ],
      progressiveHints: [
        'Which built-in Python function converts text to whole numbers?',
        'Use int() for whole numbers or float() for decimals.',
        'int(user_text) converts the string to an integer.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Converting string variable with int() before addition',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so that `score` becomes the number `15` instead of crashing:',
      starterCode: learnerSnippet || 'raw_input = "10"\nscore = raw_input + 5\nprint(score)',
      referenceSolution: 'raw_input = "10"\nscore = int(raw_input) + 5\nprint(score)',
      testCases: [
        { id: 't1', description: 'Outputs 15', expectedOutput: '15' },
        { id: 't2', description: 'Computes numerical sum', assertionPython: 'assert score == 15' }
      ],
      progressiveHints: [
        'Line 2 attempts `"10" + 5`, mixing a str and an int.',
        'Wrap `raw_input` inside `int(raw_input)` on line 2.',
        'Use: `score = int(raw_input) + 5`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Handling string numbers and computing scaled values',
      questionType: 'WRITE_CODE',
      prompt: 'Given `typed = "8"`, convert `typed` to an integer using `int()` and print its product with `3` (should output `24`).',
      starterCode: 'typed = "8"\n# Convert typed to int and print product with 3:\n',
      referenceSolution: 'typed = "8"\nprint(int(typed) * 3)',
      testCases: [
        { id: 't1', description: 'Outputs 24', expectedOutput: '24' },
        { id: 't2', description: 'Correct numeric calculation', assertionPython: 'assert int(typed) * 3 == 24' }
      ],
      progressiveHints: [
        'Use `int(typed)` to convert `"8"` to the number 8.',
        'Multiply by 3: `int(typed) * 3`.',
        'Write:\nprint(int(typed) * 3)'
      ]
    }
  ]
};

export const conditionBoundaryDrill: ConceptRepairDrill = {
  tag: 'CONDITION_BOUNDARY',
  friendlyTitle: 'Inclusive vs Exclusive Boundaries (< vs <=)',
  description: 'In Python, < and > exclude the exact threshold value, while <= and >= include it.',
  category: 'Conditionals & Logic',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing boundary exclusion with strict comparison operators',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What will this Python code print?\n```python\nage = 18\nif age > 18:\n    print("Can vote")\nelse:\n    print("Too young")\n```',
      codeSnippet: 'age = 18\nif age > 18:\n    print("Can vote")\nelse:\n    print("Too young")',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'Can vote', isCorrect: false, explanation: '18 > 18 is False because > strictly requires age to exceed 18.' },
        { id: 'opt_2', text: 'Too young', isCorrect: true, explanation: 'Because > is strict, 18 is not greater than 18. The else branch executes.' },
        { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'Both sides are valid integers, so no error occurs.' }
      ],
      progressiveHints: [
        'Notice the comparison `age > 18` when `age` equals exactly 18.',
        'Is 18 strictly greater than 18? No, they are equal.',
        'Since the condition is False, the else block runs, printing "Too young".'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Strict inequality vs Inclusive inequality',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which operator should you use if you want a score of 70 or higher to pass an exam?',
      explanationText: 'Strict operators (`<` and `>`) test whether one number is strictly smaller or larger, never equal. To include the boundary number itself, append an equals sign: `>=` means "greater than or equal to", and `<=` means "less than or equal to".',
      diagram: `Strict:     x > 18   --> 19, 20, 21... (18 is EXCLUDED)
Inclusive:  x >= 18  --> 18, 19, 20... (18 is INCLUDED!)`,
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'score >= 70', isCorrect: true, explanation: '>= includes 70 and anything higher.' },
        { id: 'opt_2', text: 'score > 70', isCorrect: false, explanation: '> excludes 70, requiring at least 71 to pass.' },
        { id: 'opt_3', text: 'score => 70', isCorrect: false, explanation: '=> is a syntax error in Python; the equals sign always comes second.' }
      ],
      progressiveHints: [
        'You want to include 70 as passing.',
        'Use the greater-than-or-equal operator.',
        'score >= 70 includes 70.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Changing strict > to inclusive >= in boundary check',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so that a score of 100 prints `"Perfect score!"`:',
      starterCode: learnerSnippet || 'score = 100\nif score > 100:\n    print("Perfect score!")',
      referenceSolution: 'score = 100\nif score >= 100:\n    print("Perfect score!")',
      testCases: [
        { id: 't1', description: 'Outputs Perfect score! when score is 100', expectedOutput: 'Perfect score!' },
        { id: 't2', description: 'Includes boundary value', assertionPython: 'assert score >= 100' }
      ],
      progressiveHints: [
        'Line 2 tests `score > 100`, which is False when score is 100.',
        'Change `>` to `>=`.',
        'Use: `if score >= 100:`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Applying inclusive boundary check to freezing temperatures',
      questionType: 'WRITE_CODE',
      prompt: 'Set `temp = 32`. Write an `if` statement checking if `temp <= 32`. If true, print `"Freezing"`.',
      starterCode: '# Set temp to 32 and check <= 32:\n',
      referenceSolution: 'temp = 32\nif temp <= 32:\n    print("Freezing")',
      testCases: [
        { id: 't1', description: 'Outputs Freezing', expectedOutput: 'Freezing' },
        { id: 't2', description: 'temp variable set to 32', assertionPython: 'assert temp <= 32' }
      ],
      progressiveHints: [
        'Define `temp = 32`.',
        'Check `if temp <= 32:` to include 32.',
        'Write:\ntemp = 32\nif temp <= 32:\n    print("Freezing")'
      ]
    }
  ]
};

export const precedenceConfusionDrill: ConceptRepairDrill = {
  tag: 'PRECEDENCE_CONFUSION',
  friendlyTitle: 'Operator Precedence and Parentheses',
  description: 'In Python, multiplication and division evaluate before addition and subtraction unless grouped with parentheses.',
  category: 'Operators & Conditionals',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing unintended division-first evaluation order',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What does this Python code print?\n```python\nresult = 10 + 20 / 2\nprint(result)\n```',
      codeSnippet: 'result = 10 + 20 / 2\nprint(result)',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: '20.0', isCorrect: true, explanation: 'Python evaluates division before addition: 20 / 2 is 10.0, then 10 + 10.0 is 20.0.' },
        { id: 'opt_2', text: '15.0', isCorrect: false, explanation: '15.0 would require parentheses around (10 + 20) / 2.' },
        { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'Numbers can be added and divided without any type error.' }
      ],
      progressiveHints: [
        'Recall standard order of operations (PEMDAS).',
        'Division (/) happens before addition (+).',
        '20 / 2 is evaluated first (10.0), then added to 10 to make 20.0.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Parentheses override evaluation precedence',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which expression correctly calculates the mathematical average of two numbers `a` and `b`?',
      explanationText: 'Python strictly follows algebraic order of operations: Multiplication and Division precede Addition and Subtraction. If you write `a + b / 2`, Python only divides `b`. Wrapping `(a + b)` in parentheses forces Python to compute the sum before dividing.',
      diagram: `Without grouping:  10 + 20 / 2    --> 10 + 10.0 = 20.0
With grouping:     (10 + 20) / 2  --> 30 / 2 = 15.0 (Correct average!)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'a + b / 2', isCorrect: false, explanation: 'Only b is divided by 2.' },
        { id: 'opt_2', text: '(a + b) / 2', isCorrect: true, explanation: 'Parentheses force a + b to evaluate first, then divide by 2.' },
        { id: 'opt_3', text: '[a + b] / 2', isCorrect: false, explanation: 'Square brackets create a list in Python, not grouping.' }
      ],
      progressiveHints: [
        'You need both numbers added together before dividing by 2.',
        'Use round parentheses ( ) to group addition.',
        '(a + b) / 2 computes the correct average.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Adding parentheses to force addition before multiplication',
      questionType: 'DEBUG_CODE',
      prompt: 'Add parentheses to line 1 so that `val` equals `20` instead of `14`:',
      starterCode: learnerSnippet || 'val = 2 + 3 * 4\nprint(val)',
      referenceSolution: 'val = (2 + 3) * 4\nprint(val)',
      testCases: [
        { id: 't1', description: 'Outputs 20', expectedOutput: '20' },
        { id: 't2', description: 'val equals 20', assertionPython: 'assert val == 20' }
      ],
      progressiveHints: [
        'Currently 3 * 4 runs first, giving 12 + 2 = 14.',
        'Group (2 + 3) so 5 is multiplied by 4.',
        'Change line 1 to: `val = (2 + 3) * 4`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Calculating grouped average of two variables',
      questionType: 'WRITE_CODE',
      prompt: 'Set `x = 40` and `y = 60`. Calculate the average `(x + y) / 2` and print the result (should output `50.0`).',
      starterCode: 'x = 40\ny = 60\n# Calculate average and print:\n',
      referenceSolution: 'x = 40\ny = 60\nprint((x + y) / 2)',
      testCases: [
        { id: 't1', description: 'Outputs 50.0', expectedOutput: '50.0' },
        { id: 't2', description: 'Calculates correct grouped average', assertionPython: 'assert (x + y) / 2 == 50.0' }
      ],
      progressiveHints: [
        'Wrap `(x + y)` inside parentheses.',
        'Divide by 2: `(x + y) / 2`.',
        'Write:\nprint((x + y) / 2)'
      ]
    }
  ]
};

export const variableValueConfusionDrill: ConceptRepairDrill = {
  tag: 'VARIABLE_VALUE_CONFUSION',
  friendlyTitle: 'Variables vs Literal Strings ("name" vs name)',
  description: 'In Python, quotes create literal text, while unquoted words look up variable values.',
  category: 'Variables & Scope',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing literal string output instead of variable value evaluation',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What does this Python code print?\n```python\nplayer = "Zara"\nprint("player")\n```',
      codeSnippet: 'player = "Zara"\nprint("player")',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'Zara', isCorrect: false, explanation: 'To print Zara, you must pass the variable name player without quotes.' },
        { id: 'opt_2', text: 'player', isCorrect: true, explanation: 'Because "player" is in quotes, Python treats it as literal characters rather than inspecting the variable.' },
        { id: 'opt_3', text: 'NameError', isCorrect: false, explanation: 'Literal strings never cause NameErrors.' }
      ],
      progressiveHints: [
        'Notice quotes inside `print("player")`.',
        'Quotes tell Python: "Print these exact letters".',
        'It prints the literal word "player", not "Zara".'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Quoted literal characters vs Variable reference',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'How do you tell Python to print the contents stored inside variable `score`?',
      explanationText: 'Quotation marks (`" "` or `\' \'`) tell Python: "Treat this as verbatim text characters". When you want Python to inspect memory and retrieve the data stored in a variable, write the variable identifier with NO quotation marks.',
      diagram: `With quotes:     print("score")  --> prints exact letters 'score'
Without quotes:  print(score)    --> fetches value inside score: 100`,
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'print(score)', isCorrect: true, explanation: 'Passing the variable identifier without quotes retrieves its value.' },
        { id: 'opt_2', text: 'print("score")', isCorrect: false, explanation: 'This prints the literal string "score".' },
        { id: 'opt_3', text: 'print($score)', isCorrect: false, explanation: 'Python does not use $ prefix for variables (that is PHP or Bash).' }
      ],
      progressiveHints: [
        'Do you want the literal word or the stored contents?',
        'Drop quotes to evaluate the variable.',
        'Use print(score).'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Removing quotes from variable call in print statement',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so it prints the value stored in `greeting` instead of the literal word `"greeting"`:',
      starterCode: learnerSnippet || 'greeting = "Welcome aboard"\nprint("greeting")',
      referenceSolution: 'greeting = "Welcome aboard"\nprint(greeting)',
      testCases: [
        { id: 't1', description: 'Outputs Welcome aboard', expectedOutput: 'Welcome aboard' },
        { id: 't2', description: 'Prints variable value', assertionPython: 'assert greeting == "Welcome aboard"' }
      ],
      progressiveHints: [
        'Line 2 has `"greeting"` wrapped in quotes.',
        'Remove the quotes from `"greeting"`.',
        'Change line 2 to: `print(greeting)`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Referencing variables cleanly in output',
      questionType: 'WRITE_CODE',
      prompt: 'Create a variable `city = "Tokyo"`. Print the value of `city` without quotes.',
      starterCode: '# Define city and print its value:\n',
      referenceSolution: 'city = "Tokyo"\nprint(city)',
      testCases: [
        { id: 't1', description: 'Outputs Tokyo', expectedOutput: 'Tokyo' },
        { id: 't2', description: 'city is Tokyo', assertionPython: 'assert city == "Tokyo"' }
      ],
      progressiveHints: [
        'Assign `city = "Tokyo"`.',
        'Print without quotes: `print(city)`.',
        'Write:\ncity = "Tokyo"\nprint(city)'
      ]
    }
  ]
};

export const syntaxErrorDrill: ConceptRepairDrill = {
  tag: 'SYNTAX_ERROR',
  friendlyTitle: 'Missing Colons and Unmatched Quotes',
  description: 'In Python, header statements (like if, else, for) must terminate with a colon (:), and all quotes and parentheses must match.',
  category: 'Syntax & Structure',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Spotting missing colons on statement headers',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'What causes a SyntaxError in this code?\n```python\nscore = 80\nif score >= 70\n    print("Passed")\n```',
      codeSnippet: 'score = 80\nif score >= 70\n    print("Passed")',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'Line 2 is missing a colon (:) at the end of the if header', isCorrect: true, explanation: 'All if, else, elif, for, and def lines must end with a colon.' },
        { id: 'opt_2', text: 'score cannot be compared with 70', isCorrect: false, explanation: '>= comparison between integers is completely valid.' },
        { id: 'opt_3', text: 'print statement should be capitalized', isCorrect: false, explanation: 'print() is lowercase in Python.' }
      ],
      progressiveHints: [
        'Inspect the end of line 2: `if score >= 70`.',
        'Python requires a specific punctuation mark to introduce an indented block.',
        'Add a colon `:` at the end of the header.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Colons introduce code suites',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which statement header has valid Python syntax?',
      explanationText: 'In Python, the colon (`:`) acts as a gateway introducing an indented suite of code. It tells the parser: "I have finished specifying the condition or header; now expect the indented actions on the next line." Leaving it off causes an immediate SyntaxError before execution starts.',
      diagram: `if condition:        <-- Colon introduces indented block
    print("Action")  <-- Indented block executes when True`,
      referenceSolution: 'opt_3',
      options: [
        { id: 'opt_1', text: 'if count > 0 then', isCorrect: false, explanation: 'Python does not use "then" keywords (that is Pascal or Lua).' },
        { id: 'opt_2', text: 'if (count > 0) {', isCorrect: false, explanation: 'Python does not use curly braces { } for blocks (that is C or JavaScript).' },
        { id: 'opt_3', text: 'if count > 0:', isCorrect: true, explanation: 'Python uses a colon at the end of the condition header.' }
      ],
      progressiveHints: [
        'Python syntax uses a colon instead of "then" or curly braces.',
        'Look for the statement ending with `:`',
        'if count > 0: is valid Python.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Adding missing colon to if header',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so this code executes without a SyntaxError:',
      starterCode: learnerSnippet || 'level = 2\nif level == 2\n    print("Stage 2 active")',
      referenceSolution: 'level = 2\nif level == 2:\n    print("Stage 2 active")',
      testCases: [
        { id: 't1', description: 'Outputs Stage 2 active', expectedOutput: 'Stage 2 active' },
        { id: 't2', description: 'Syntax is valid', assertionPython: 'assert level == 2' }
      ],
      progressiveHints: [
        'Check the end of line 2.',
        'Add a `:` after `level == 2`.',
        'Use: `if level == 2:`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Writing an if statement with valid colon and quotes',
      questionType: 'WRITE_CODE',
      prompt: 'Set `active = True`. Write an `if active == True:` statement (with a colon) that prints `"System online"`.',
      starterCode: '# Set active and verify with if statement:\n',
      referenceSolution: 'active = True\nif active == True:\n    print("System online")',
      testCases: [
        { id: 't1', description: 'Outputs System online', expectedOutput: 'System online' },
        { id: 't2', description: 'active is True', assertionPython: 'assert active is True' }
      ],
      progressiveHints: [
        'Define `active = True`.',
        'Write `if active == True:` with a colon at the end.',
        'Write:\nactive = True\nif active == True:\n    print("System online")'
      ]
    }
  ]
};

export const indentationErrorDrill: ConceptRepairDrill = {
  tag: 'INDENTATION_ERROR',
  friendlyTitle: 'Indentation Errors (IndentationError)',
  description: 'In Python, code blocks inside if statements and functions must be indented consistently with 4 spaces.',
  category: 'Syntax & Structure',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing IndentationError when a block body is not indented',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'What error occurs when this Python code runs?\n```python\nvalid = True\nif valid:\nprint("Success")\n```',
      codeSnippet: 'valid = True\nif valid:\nprint("Success")',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'IndentationError: expected an indented block after "if"', isCorrect: true, explanation: 'Python requires every line inside an if body to be indented.' },
        { id: 'opt_2', text: 'NameError: valid is not defined', isCorrect: false, explanation: 'valid is defined on line 1.' },
        { id: 'opt_3', text: 'Prints "Success"', isCorrect: false, explanation: 'The code halts with an IndentationError before execution.' }
      ],
      progressiveHints: [
        'Look at line 3: notice where `print("Success")` starts.',
        'It is lined up at column 0 with `if valid:`.',
        'Python requires an indented block under an if header.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Significant whitespace defining code hierarchy',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'How does Python know which lines belongs inside an `if` statement block?',
      explanationText: 'Unlike languages that use curly braces `{ }` to enclose code blocks, Python uses whitespace indentation. Lines indented under a colon belong to that block; when indentation returns to the previous level, the block ends.',
      diagram: `if condition:
    line_1  <-- 4 spaces: inside if block
    line_2  <-- 4 spaces: inside if block
line_3      <-- 0 spaces: outside if block`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'By looking for an "end" statement', isCorrect: false, explanation: 'Python does not use "end" keywords (that is Ruby or MATLAB).' },
        { id: 'opt_2', text: 'By inspecting indentation (typically 4 spaces)', isCorrect: true, explanation: 'Consistent whitespace indentation defines block structure in Python.' },
        { id: 'opt_3', text: 'By semicolons at line ends', isCorrect: false, explanation: 'Semicolons are not required or used for blocks in Python.' }
      ],
      progressiveHints: [
        'How does Python delimit blocks?',
        'Python relies on whitespace indentation.',
        'Indentation (4 spaces) defines the block.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Indenting the body of an if statement with 4 spaces',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 3 by indenting `print("Active")` with 4 spaces so it runs inside the `if` block:',
      starterCode: learnerSnippet || 'status = True\nif status:\nprint("Active")',
      referenceSolution: 'status = True\nif status:\n    print("Active")',
      testCases: [
        { id: 't1', description: 'Outputs Active', expectedOutput: 'Active' },
        { id: 't2', description: 'Code runs without indentation error', assertionPython: 'assert status is True' }
      ],
      progressiveHints: [
        'Look at line 3.',
        'Add 4 spaces at the start of line 3 before `print("Active")`.',
        'Use: `    print("Active")`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Writing an indented conditional branch',
      questionType: 'WRITE_CODE',
      prompt: 'Set `coins = 5`. Write an `if coins > 0:` block that indents and prints `"Has coins"`.',
      starterCode: '# Set coins and write indented if block:\n',
      referenceSolution: 'coins = 5\nif coins > 0:\n    print("Has coins")',
      testCases: [
        { id: 't1', description: 'Outputs Has coins', expectedOutput: 'Has coins' },
        { id: 't2', description: 'coins is 5', assertionPython: 'assert coins == 5' }
      ],
      progressiveHints: [
        'Define `coins = 5`.',
        'Write `if coins > 0:` then indent the next line with 4 spaces.',
        'Write:\ncoins = 5\nif coins > 0:\n    print("Has coins")'
      ]
    }
  ]
};

export const wrongOperatorDrill: ConceptRepairDrill = {
  tag: 'WRONG_OPERATOR',
  friendlyTitle: 'Choosing the Right Operator (/ vs // vs %)',
  description: 'In Python, / is true float division, // is integer floor division, and % is the modulo remainder.',
  category: 'Operators & Conditionals',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing floor division discarding fractional remainders',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What does this Python code print?\n```python\nresult = 7 // 2\nprint(result)\n```',
      codeSnippet: 'result = 7 // 2\nprint(result)',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: '3', isCorrect: true, explanation: '// is floor division, which drops the 0.5 decimal and returns integer 3.' },
        { id: 'opt_2', text: '3.5', isCorrect: false, explanation: 'Single slash / gives 3.5; double slash // discards fractions.' },
        { id: 'opt_3', text: '1', isCorrect: false, explanation: '1 is the remainder produced by the modulo operator %.' }
      ],
      progressiveHints: [
        'Notice the double slash `//` operator.',
        'Double slash discards any decimal portion.',
        '7 divided by 2 is 3.5, so // returns 3.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Float division vs Floor division vs Modulo',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which operator finds the remainder left over after dividing two integers?',
      explanationText: 'Python distinguishes three types of division: Single slash `/` always returns a float with decimals (e.g., `7 / 2 = 3.5`). Double slash `//` truncates down to the nearest whole integer (`7 // 2 = 3`). Percent `%` calculates the remainder (`7 % 2 = 1`), which is often used to test even/odd numbers.',
      diagram: `Float division:    7 / 2   --> 3.5 (keeps decimal)
Floor division:    7 // 2  --> 3   (discards decimal)
Modulo remainder:  7 % 2   --> 1   (leftover remainder)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: '// (double slash)', isCorrect: false, explanation: '// returns the whole quotient, not the remainder.' },
        { id: 'opt_2', text: '% (percent / modulo)', isCorrect: true, explanation: '% calculates the remainder left over from division.' },
        { id: 'opt_3', text: 'mod', isCorrect: false, explanation: 'Python uses % for modulo; mod is not an operator.' }
      ],
      progressiveHints: [
        'Which symbol represents the modulo operator in Python?',
        'Look for the percent sign.',
        '% returns the remainder.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Changing division operator to floor division //',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 1 so that `pairs` gets integer floor division `3` instead of float `3.5`:',
      starterCode: learnerSnippet || 'pairs = 7 / 2\nprint(pairs)',
      referenceSolution: 'pairs = 7 // 2\nprint(pairs)',
      testCases: [
        { id: 't1', description: 'Outputs 3', expectedOutput: '3' },
        { id: 't2', description: 'pairs equals integer 3', assertionPython: 'assert pairs == 3' }
      ],
      progressiveHints: [
        'Single slash / results in 3.5.',
        'Use double slash // for whole numbers.',
        'Change line 1 to: `pairs = 7 // 2`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Using modulo % to detect odd remainder',
      questionType: 'WRITE_CODE',
      prompt: 'Set `num = 11`. Calculate its remainder when divided by 2 using `%` and print the result (should output `1`).',
      starterCode: 'num = 11\n# Calculate num % 2 and print:\n',
      referenceSolution: 'num = 11\nprint(num % 2)',
      testCases: [
        { id: 't1', description: 'Outputs 1', expectedOutput: '1' },
        { id: 't2', description: 'Remainder is 1', assertionPython: 'assert num % 2 == 1' }
      ],
      progressiveHints: [
        'Use the `%` operator: `num % 2`.',
        'Print the calculation.',
        'Write:\nnum = 11\nprint(num % 2)'
      ]
    }
  ]
};

export const booleanLogicConfusionDrill: ConceptRepairDrill = {
  tag: 'BOOLEAN_LOGIC_CONFUSION',
  friendlyTitle: 'Combining Conditions with and vs or',
  description: 'In Python, `and` requires both sides to be True, while `or` succeeds if at least one side is True.',
  category: 'Conditionals & Logic',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing when `and` fails because one operand is False',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What will this Python code print?\n```python\nscore = 85\nif score >= 90 and score >= 80:\n    print("Top tier")\nelse:\n    print("Standard")\n```',
      codeSnippet: 'score = 85\nif score >= 90 and score >= 80:\n    print("Top tier")\nelse:\n    print("Standard")',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'Top tier', isCorrect: false, explanation: '85 >= 90 is False, and `and` requires both conditions to be True.' },
        { id: 'opt_2', text: 'Standard', isCorrect: true, explanation: 'Because 85 >= 90 is False, the `and` expression evaluates to False, entering the else branch.' },
        { id: 'opt_3', text: 'TypeError', isCorrect: false, explanation: 'Boolean logic between comparison expressions is completely valid.' }
      ],
      progressiveHints: [
        'Check both sides of the `and` keyword.',
        'Is 85 >= 90? No, that is False.',
        'With `and`, if any part is False, the entire condition is False.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Conjunction (and) vs Disjunction (or)',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which operator should you use if a user can log in with EITHER a password OR an email magic link?',
      explanationText: 'The `and` keyword demands that every condition holds True simultaneously. The `or` keyword succeeds as long as at least one condition is True. Use `and` when both requirements are compulsory (e.g. valid username AND valid password). Use `or` when either alternative suffices.',
      diagram: `True and False --> False  (ALL must be True)
True or False  --> True   (AT LEAST ONE must be True)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'and', isCorrect: false, explanation: 'and would demand both methods simultaneously.' },
        { id: 'opt_2', text: 'or', isCorrect: true, explanation: 'or permits either login method to succeed.' },
        { id: 'opt_3', text: '||', isCorrect: false, explanation: 'Python uses the English word "or", not ||.' }
      ],
      progressiveHints: [
        'Can the user pick either one?',
        'Use the operator that allows alternatives.',
        'Use `or`.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Changing `and` to `or` for alternative permissions',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 3 so that editors or admins can access the panel (change `and` to `or`):',
      starterCode: learnerSnippet || 'is_admin = False\nis_editor = True\nif is_admin and is_editor:\n    print("Access granted")',
      referenceSolution: 'is_admin = False\nis_editor = True\nif is_admin or is_editor:\n    print("Access granted")',
      testCases: [
        { id: 't1', description: 'Outputs Access granted', expectedOutput: 'Access granted' },
        { id: 't2', description: 'Permits access when is_editor is True', assertionPython: 'assert is_admin or is_editor' }
      ],
      progressiveHints: [
        'Currently line 3 requires BOTH is_admin and is_editor.',
        'Change `and` to `or`.',
        'Use: `if is_admin or is_editor:`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Enforcing range boundary check with `and`',
      questionType: 'WRITE_CODE',
      prompt: 'Set `hour = 12`. Write an `if hour >= 9 and hour <= 17:` statement that prints `"Open"`.',
      starterCode: 'hour = 12\n# Write if statement checking hour is between 9 and 17:\n',
      referenceSolution: 'hour = 12\nif hour >= 9 and hour <= 17:\n    print("Open")',
      testCases: [
        { id: 't1', description: 'Outputs Open', expectedOutput: 'Open' },
        { id: 't2', description: 'hour is between 9 and 17', assertionPython: 'assert hour >= 9 and hour <= 17' }
      ],
      progressiveHints: [
        'Use `and` to ensure both `hour >= 9` and `hour <= 17`.',
        'Indent the print statement under the if condition.',
        'Write:\nhour = 12\nif hour >= 9 and hour <= 17:\n    print("Open")'
      ]
    }
  ]
};

export const wrongTypeDrill: ConceptRepairDrill = {
  tag: 'WRONG_TYPE',
  friendlyTitle: 'Type Conversion with int(), float(), and str()',
  description: 'In Python, values possess fixed types. Use float() for decimal strings and int() for whole number strings.',
  category: 'Types & Input',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing ValueError when passing decimals to int()',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'What happens when this Python code runs?\n```python\nprice = "19.99"\ntotal = int(price)\nprint(total)\n```',
      codeSnippet: 'price = "19.99"\ntotal = int(price)\nprint(total)',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'Prints 19', isCorrect: false, explanation: 'int() cannot parse strings with decimal points directly; it does not truncate decimal strings.' },
        { id: 'opt_2', text: 'Raises a ValueError: invalid literal for int()', isCorrect: true, explanation: 'int() only accepts whole number strings. Decimal strings must use float().' },
        { id: 'opt_3', text: 'Prints 19.99', isCorrect: false, explanation: 'int() converts to integers, not decimals, but throws an error here first.' }
      ],
      progressiveHints: [
        'Notice that `"19.99"` has a decimal point inside the string.',
        '`int()` expects strings composed purely of digits (like `"19"`).',
        'Passing a decimal string directly to `int()` raises a ValueError.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Decimal strings require float() conversion',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Which function converts a decimal string like `"4.50"` into a number Python can calculate with?',
      explanationText: 'Python distinguishes whole integers (`int`) from fractional decimals (`float`). If you have a string with a decimal point like `"4.50"`, `int()` cannot parse the decimal point and raises a ValueError. Using `float("4.50")` correctly parses it into a floating-point number.',
      diagram: `int("4.50")    --> 💥 ValueError (has decimal point!)
float("4.50")  --> 4.5  (successfully parsed decimal!)`,
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'float(price_str)', isCorrect: true, explanation: 'float() parses decimal numbers with floating-point precision.' },
        { id: 'opt_2', text: 'int(price_str)', isCorrect: false, explanation: 'int() crashes on decimal strings.' },
        { id: 'opt_3', text: 'str(price_str)', isCorrect: false, explanation: 'str() keeps it as text, which cannot do math.' }
      ],
      progressiveHints: [
        'You need a decimal number type.',
        'Python calls decimal numbers "floats".',
        'Use float().'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Changing int() to float() for decimal string parsing',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix line 2 so that `amount` is converted with `float()` and outputs `35.5`:',
      starterCode: learnerSnippet || 'val_str = "25.5"\namount = int(val_str) + 10\nprint(amount)',
      referenceSolution: 'val_str = "25.5"\namount = float(val_str) + 10\nprint(amount)',
      testCases: [
        { id: 't1', description: 'Outputs 35.5', expectedOutput: '35.5' },
        { id: 't2', description: 'amount is a float', assertionPython: 'assert amount == 35.5' }
      ],
      progressiveHints: [
        'Line 2 calls `int(val_str)`, which fails on `"25.5"`.',
        'Replace `int` with `float`.',
        'Use: `amount = float(val_str) + 10`'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Parsing integer strings and multiplying safely',
      questionType: 'WRITE_CODE',
      prompt: 'Given `cost = "15"`, convert `cost` to an integer using `int()` and print its product with 4 (should output `60`).',
      starterCode: 'cost = "15"\n# Convert cost to int and print product with 4:\n',
      referenceSolution: 'cost = "15"\nprint(int(cost) * 4)',
      testCases: [
        { id: 't1', description: 'Outputs 60', expectedOutput: '60' },
        { id: 't2', description: 'Correct product computed', assertionPython: 'assert int(cost) * 4 == 60' }
      ],
      progressiveHints: [
        'Use `int(cost)` to convert `"15"` to integer 15.',
        'Multiply by 4: `int(cost) * 4`.',
        'Write:\nprint(int(cost) * 4)'
      ]
    }
  ]
};

export const offByOneDrill: ConceptRepairDrill = {
  tag: 'OFF_BY_ONE',
  friendlyTitle: 'Off-by-One in Loops & range()',
  description: 'In Python, range(start, stop) excludes the stop value. range(1, 5) produces 1, 2, 3, 4 — not 5.',
  category: 'Loops & Iteration',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Recognizing that range(start, stop) excludes the stop argument',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What will this Python loop print?\n```python\nfor i in range(1, 5):\n    print(i, end=" ")\n```',
      codeSnippet: 'for i in range(1, 5):\n    print(i, end=" ")',
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: '1 2 3 4 ', isCorrect: true, explanation: 'range(1, 5) stops before 5, yielding 1, 2, 3, 4.' },
        { id: 'opt_2', text: '1 2 3 4 5 ', isCorrect: false, explanation: 'In Python, the upper bound is exclusive. 5 is never reached.' },
        { id: 'opt_3', text: '0 1 2 3 4 ', isCorrect: false, explanation: 'The start argument is 1, so iteration begins at 1, not 0.' }
      ],
      progressiveHints: [
        'Look at the second number in range(1, 5).',
        'Python ranges run up to, but NOT including, the stop value.',
        'The loop produces: 1, 2, 3, 4.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Half-open interval [start, stop)',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'If you need a loop to execute for numbers 1 through 10 inclusive, which range expression is required?',
      explanationText: 'Python uses half-open intervals: [start, stop). That means the start is included, but stop is excluded. To include the number N at the end, the stop parameter must be N + 1.',
      diagram: `range(1, 5)  --> [1, 2, 3, 4]     (length: 5 - 1 = 4)
range(1, 6)  --> [1, 2, 3, 4, 5]  (includes 5!)`,
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: 'range(1, 10)', isCorrect: false, explanation: 'range(1, 10) stops at 9, leaving out 10.' },
        { id: 'opt_2', text: 'range(1, 11)', isCorrect: true, explanation: 'range(1, 11) runs through 1, 2, ..., 10 inclusive.' },
        { id: 'opt_3', text: 'range(0, 10)', isCorrect: false, explanation: 'This starts at 0 and stops at 9.' }
      ],
      progressiveHints: [
        'You want 10 to be included.',
        'Because stop is exclusive, provide 10 + 1.',
        'Use range(1, 11).'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Fixing upper bound in countdown loop',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix the range so this loop prints numbers 1 through 5 on separate lines:',
      starterCode: learnerSnippet || 'for num in range(1, 5):\n    print(num)',
      referenceSolution: 'for num in range(1, 6):\n    print(num)',
      testCases: [
        { id: 't1', description: 'Outputs 1 through 5', expectedOutput: '1\n2\n3\n4\n5' },
        { id: 't2', description: 'Proper stop value', assertionPython: 'assert list(range(1, 6)) == [1, 2, 3, 4, 5]' }
      ],
      progressiveHints: [
        'Notice range(1, 5) only goes up to 4.',
        'Change 5 to 6 so 5 is included.',
        'Write: for num in range(1, 6):'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Writing an inclusive loop counting from 1 to 3',
      questionType: 'WRITE_CODE',
      prompt: 'Write a `for` loop using `range()` that prints the numbers 1, 2, and 3, each on its own line.',
      starterCode: '# Print 1, 2, 3 using a for loop:\n',
      referenceSolution: 'for i in range(1, 4):\n    print(i)',
      testCases: [
        { id: 't1', description: 'Prints 1, 2, and 3', expectedOutput: '1\n2\n3' },
        { id: 't2', description: 'Starts at 1 and stops before 4', assertionPython: 'assert list(range(1, 4)) == [1, 2, 3]' }
      ],
      progressiveHints: [
        'Start at 1.',
        'To include 3, set stop to 4.',
        'Write:\nfor i in range(1, 4):\n    print(i)'
      ]
    }
  ]
};

export const loopExecutionConfusionDrill: ConceptRepairDrill = {
  tag: 'LOOP_EXECUTION_CONFUSION',
  friendlyTitle: 'While Loop Control Flow & Counter Update',
  description: 'A while loop evaluates its condition before every iteration. If the counter update is missing or out of order, the loop behaves unexpectedly or never terminates.',
  category: 'Loops & Iteration',
  getSteps: (learnerSnippet) => [
    {
      stepNumber: 1,
      title: 'SPOT IT',
      whatWereFixing: 'Predicting counter value after a while loop finishes',
      questionType: 'PREDICT_OUTPUT',
      prompt: 'What will this Python code print?\n```python\ncount = 0\nwhile count < 3:\n    count += 1\nprint(count)\n```',
      codeSnippet: 'count = 0\nwhile count < 3:\n    count += 1\nprint(count)',
      referenceSolution: 'opt_2',
      options: [
        { id: 'opt_1', text: '2', isCorrect: false, explanation: 'When count is 2, 2 < 3 is True, so the body executes once more, setting count to 3.' },
        { id: 'opt_2', text: '3', isCorrect: true, explanation: 'The loop terminates when count reaches 3 because 3 < 3 is False. The final printed value is 3.' },
        { id: 'opt_3', text: '0 1 2', isCorrect: false, explanation: 'print(count) is outside the while loop, so it prints only once.' }
      ],
      progressiveHints: [
        'Trace the value of count: 0 -> 1 -> 2 -> 3.',
        'At count = 3, does 3 < 3 evaluate to True or False?',
        'It is False, so the loop exits and prints the final count: 3.'
      ]
    },
    {
      stepNumber: 2,
      title: 'UNDERSTAND WHY',
      whatWereFixing: 'Mental model: Pre-condition check and loop state progression',
      questionType: 'MULTIPLE_CHOICE',
      prompt: 'Why does a while loop require a state update (such as `x += 1` or `x -= 1`) inside its body?',
      explanationText: 'A while loop repeatedly executes while the condition remains True. If no variables in the condition are modified within the loop body, the condition remains permanently True, creating an infinite loop that freezes execution.',
      diagram: `Start -> [Condition True?] --Yes--> [Run Body & Update State] -> Re-check Condition
                     |
                    No
                     v
                [Exit Loop]`,
      referenceSolution: 'opt_1',
      options: [
        { id: 'opt_1', text: 'To ensure the condition eventually becomes False so the loop terminates', isCorrect: true, explanation: 'Without progressing state toward termination, the loop runs infinitely.' },
        { id: 'opt_2', text: 'Python syntax requires at least one math operator inside every while loop', isCorrect: false, explanation: 'Python does not enforce operators syntactically; it is logical progression.' },
        { id: 'opt_3', text: 'While loops only accept integer increment statements', isCorrect: false, explanation: 'Any condition or update logic can control a while loop.' }
      ],
      progressiveHints: [
        'Think about what happens if the variable never changes.',
        'The condition would stay True forever.',
        'The update makes the condition eventually evaluate to False.'
      ]
    },
    {
      stepNumber: 3,
      title: 'FIX IT',
      whatWereFixing: 'Adding missing counter increment inside while loop body',
      questionType: 'DEBUG_CODE',
      prompt: 'Fix the while loop so that it increments `count` by 1 each time and prints 0, 1, 2:',
      starterCode: learnerSnippet || 'count = 0\nwhile count < 3:\n    print(count)\n    # Add counter update below:',
      referenceSolution: 'count = 0\nwhile count < 3:\n    print(count)\n    count += 1',
      testCases: [
        { id: 't1', description: 'Outputs 0, 1, 2 on separate lines', expectedOutput: '0\n1\n2' },
        { id: 't2', description: 'count reaches 3', assertionPython: 'assert count == 3' }
      ],
      progressiveHints: [
        'The loop currently prints 0 forever because count is never incremented.',
        'Add `count += 1` inside the loop body.',
        'Ensure `count += 1` is indented under the while loop.'
      ]
    },
    {
      stepNumber: 4,
      title: 'PROVE IT',
      whatWereFixing: 'Writing a countdown while loop from 3 down to 1',
      questionType: 'WRITE_CODE',
      prompt: 'Initialize `n = 3`. Write a `while` loop that runs while `n > 0`, prints `n`, and decrements `n -= 1`.',
      starterCode: '# Initialize n = 3 and countdown with while loop:\n',
      referenceSolution: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1',
      testCases: [
        { id: 't1', description: 'Prints countdown 3, 2, 1', expectedOutput: '3\n2\n1' },
        { id: 't2', description: 'n ends at 0', assertionPython: 'assert n == 0' }
      ],
      progressiveHints: [
        'Set `n = 3`.',
        'Check `while n > 0:`.',
        'Inside the loop: `print(n)` then `n -= 1`.'
      ]
    }
  ]
};
