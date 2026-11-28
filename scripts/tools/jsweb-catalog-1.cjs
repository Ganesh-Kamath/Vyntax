const { buildJsLesson } = require('./jsweb-builder.cjs');

/**
 * Generates rich, topic-authentic 16-item lessons for Units 1–18
 * (Stages A–G: JS Foundations, Core JS, Advanced JS, HTML, CSS, Browser/DOM).
 */
const UNIT_SPECS_1 = [
  {
    unitNum: 1,
    title: 'Programming & JavaScript Foundations',
    lessons: [
      { id: '1.1', title: 'What Is Programming & How JS Works', slug: 'what_is_programming_js', concept: 'js_engines',
        code1: 'console.log("Hello, VYNTAX!");\nconsole.log(2 + 3);', out1: 'Hello, VYNTAX!\n5',
        code2: 'const engine = "V8";\nconsole.log(engine.toLowerCase());', out2: 'v8',
        mcq: ['Which JavaScript engine powers Google Chrome and Node.js?', ['V8', 'SpiderMonkey', 'CPython', 'JVM'], 'V8'],
        blank: ['Print a message to the JavaScript console:\n`console.___("Ready");`', 'log'],
        fix: ['Fix the syntax error so it logs `"JS Ready"`.', 'console.log("JS Ready)', 'console.log("JS Ready");', 'JS Ready'],
        write: ['Write `greet(name)` returning `"Hello, <name>!"`.', 'function greet(name) {\n  \n}\n', 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n', 'assert(greet("Ada") === "Hello, Ada!");']
      },
      { id: '1.2', title: 'Browser Console & Node.js Runtime', slug: 'browser_console_nodejs', concept: 'js_runtime',
        code1: 'const env = typeof window === "undefined" ? "Node" : "Browser";\nconsole.log(typeof env);', out1: 'string',
        code2: 'console.log("Step 1");\nconsole.log("Step 2");', out2: 'Step 1\nStep 2',
        mcq: ['Which global object exists in browsers for DOM access, but NOT in Node.js?', ['document', 'JSON', 'Math', 'Array'], 'document'],
        blank: ['Check the runtime type of a value using the `___` operator.', 'typeof'],
        fix: ['Fix `isNodeEnv()` so it checks `typeof window === "undefined"`.', 'function isNodeEnv() {\n  return window === undefined;\n}\n', 'function isNodeEnv() {\n  return typeof window === "undefined";\n}\n', 'assert(typeof isNodeEnv() === "boolean");'],
        write: ['Write `formatLog(tag, msg)` returning `"[TAG] msg"` with `tag` uppercased.', 'function formatLog(tag, msg) {\n  \n}\n', 'function formatLog(tag, msg) {\n  return `[${tag.toUpperCase()}] ${msg}`;\n}\n', 'assert(formatLog("info", "started") === "[INFO] started");']
      },
      { id: '1.3', title: 'Variables: let, const & var', slug: 'variables_let_const_var', concept: 'js_variables',
        code1: 'const port = 3000;\nlet count = 1;\ncount += 2;\nconsole.log(port, count);', out1: '3000 3',
        code2: 'let x = 10;\n{ let x = 20; }\nconsole.log(x);', out2: '10',
        mcq: ['Which declaration creates a block-scoped variable whose binding cannot be reassigned?', ['const', 'let', 'var', 'static'], 'const'],
        blank: ['Use `___` by default unless the variable must be reassigned.', 'const'],
        fix: ['Fix the code so `total` can be updated from 10 to 15.', 'const total = 10;\ntotal = 15;\nconsole.log(total);', 'let total = 10;\ntotal = 15;\nconsole.log(total);', '15'],
        write: ['Write `swapValues(a, b)` returning `[b, a]`.', 'function swapValues(a, b) {\n  \n}\n', 'function swapValues(a, b) {\n  return [b, a];\n}\n', 'assert(JSON.stringify(swapValues(1, 2)) === "[2,1]");']
      },
      { id: '1.4', title: 'Data Types & Type Coercion', slug: 'data_types_coercion', concept: 'js_coercion',
        code1: 'console.log("5" + 2, "5" - 2);', out1: '52 3',
        code2: 'console.log(Number("42") + 8);', out2: '50',
        mcq: ['What does `"5" + 3` evaluate to in JavaScript?', ['"53"', '8', 'NaN', 'TypeError'], '"53"'],
        blank: ['Convert string `"99"` to a number explicitly using `___("99")`.', 'Number'],
        fix: ['Fix `addNumbers(a, b)` so string inputs like `"4"` and `"6"` add numerically to `10`.', 'function addNumbers(a, b) {\n  return a + b;\n}\n', 'function addNumbers(a, b) {\n  return Number(a) + Number(b);\n}\n', 'assert(addNumbers("4", "6") === 10);'],
        write: ['Write `safeToInt(str, fallback)` returning `Number.parseInt(str, 10)` or `fallback` if `Number.isNaN`.', 'function safeToInt(str, fallback) {\n  \n}\n', 'function safeToInt(str, fallback) {\n  const n = Number.parseInt(str, 10);\n  return Number.isNaN(n) ? fallback : n;\n}\n', 'assert(safeToInt("42", 0) === 42 && safeToInt("abc", -1) === -1);']
      },
      { id: '1.5', title: 'Operators, Expressions & Debugging', slug: 'operators_expressions_debugging', concept: 'js_operators',
        code1: 'console.log(5 === "5", 5 == "5");', out1: 'false true',
        code2: 'console.log(10 % 3, 2 ** 4);', out2: '1 16',
        mcq: ['Which operator checks both value AND type without implicit coercion?', ['===', '==', '=', '!='], '==='],
        blank: ['Always prefer strict equality `___` over loose `==`.', '==='],
        fix: ['Fix `isExactMatch(a, b)` to use strict equality so `5` and `"5"` return `false`.', 'function isExactMatch(a, b) {\n  return a == b;\n}\n', 'function isExactMatch(a, b) {\n  return a === b;\n}\n', 'assert(isExactMatch(5, "5") === false && isExactMatch(5, 5) === true);'],
        write: ['Write `inRange(n, min, max)` returning `true` if `min <= n && n <= max`.', 'function inRange(n, min, max) {\n  \n}\n', 'function inRange(n, min, max) {\n  return n >= min && n <= max;\n}\n', 'assert(inRange(5, 1, 10) === true && inRange(12, 1, 10) === false);']
      }
    ]
  },
  {
    unitNum: 2,
    title: 'Control Flow & Loops',
    lessons: [
      { id: '2.1', title: 'Conditionals: if, else & switch', slug: 'conditionals_if_else_switch', concept: 'js_conditionals',
        code1: 'const score = 85;\nconsole.log(score >= 90 ? "A" : "B");', out1: 'B',
        code2: 'const role = "admin";\nswitch (role) { case "admin": console.log("full"); break; default: console.log("limited"); }', out2: 'full',
        mcq: ['What happens if you omit `break;` inside a `switch` case?', ['Execution falls through into the next case block', 'SyntaxError', 'The loop exits', 'JavaScript throws ReferenceError'], 'Execution falls through into the next case block'],
        blank: ['The conditional (ternary) operator uses `?` and `___`.', ':'],
        fix: ['Fix `getGrade(score)` so `90` returns `"A"` instead of `"B"`.', 'function getGrade(score) {\n  if (score > 90) return "A";\n  return "B";\n}\n', 'function getGrade(score) {\n  if (score >= 90) return "A";\n  return "B";\n}\n', 'assert(getGrade(90) === "A" && getGrade(89) === "B");'],
        write: ['Write `classifyTemp(c)` returning `"freezing"` if `c <= 0`, `"warm"` if `c >= 25`, else `"mild"`.', 'function classifyTemp(c) {\n  \n}\n', 'function classifyTemp(c) {\n  if (c <= 0) return "freezing";\n  if (c >= 25) return "warm";\n  return "mild";\n}\n', 'assert(classifyTemp(0) === "freezing" && classifyTemp(30) === "warm" && classifyTemp(18) === "mild");']
      },
      { id: '2.2', title: 'Truthy, Falsy & Short-Circuiting', slug: 'truthy_falsy_short_circuit', concept: 'js_truthiness',
        code1: 'console.log(Boolean(""), Boolean("0"), Boolean(0));', out1: 'false true false',
        code2: 'const name = "" || "Guest";\nconsole.log(name);', out2: 'Guest',
        mcq: ['Which of these values is TRUTHY in JavaScript?', ['"0"', '0', '""', 'null'], '"0"'],
        blank: ['In JavaScript, `""`, `0`, `null`, `undefined`, `NaN`, and `false` are the 6 ___ values.', 'falsy'],
        fix: ['Fix `defaultPort(port)` using `??` so `0` is preserved instead of replaced by `3000`.', 'function defaultPort(port) {\n  return port || 3000;\n}\n', 'function defaultPort(port) {\n  return port ?? 3000;\n}\n', 'assert(defaultPort(0) === 0 && defaultPort(null) === 3000);'],
        write: ['Write `firstTruthy(a, b, fallback)` returning the first truthy value or `fallback`.', 'function firstTruthy(a, b, fallback) {\n  \n}\n', 'function firstTruthy(a, b, fallback) {\n  return a || b || fallback;\n}\n', 'assert(firstTruthy("", "ok", "fb") === "ok" && firstTruthy(0, "", "fb") === "fb");']
      },
      { id: '2.3', title: 'for & while Loops', slug: 'for_and_while_loops', concept: 'js_loops',
        code1: 'let sum = 0;\nfor (let i = 1; i <= 4; i++) sum += i;\nconsole.log(sum);', out1: '10',
        code2: 'let n = 3;\nwhile (n > 0) { n--; }\nconsole.log(n);', out2: '0',
        mcq: ['Which loop iterates directly over the VALUES of an array or string?', ['for...of', 'for...in', 'while', 'do...switch'], 'for...of'],
        blank: ['Iterate over array values with `for (const item ___ items)`.', 'of'],
        fix: ['Fix `sumRange(n)` so it includes `n` (1 + 2 + ... + n).', 'function sumRange(n) {\n  let s = 0;\n  for (let i = 1; i < n; i++) s += i;\n  return s;\n}\n', 'function sumRange(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) s += i;\n  return s;\n}\n', 'assert(sumRange(5) === 15);'],
        write: ['Write `countEvens(nums)` returning how many even integers are in `nums`.', 'function countEvens(nums) {\n  \n}\n', 'function countEvens(nums) {\n  let c = 0;\n  for (const n of nums) if (n % 2 === 0) c++;\n  return c;\n}\n', 'assert(countEvens([1, 2, 3, 4, 6]) === 3);']
      },
      { id: '2.4', title: 'Loop Control: break, continue & Nested Loops', slug: 'break_continue_nested_loops', concept: 'js_loop_control',
        code1: 'for (let i = 0; i < 5; i++) { if (i === 2) continue; if (i === 4) break; console.log(i); }', out1: '0\n1\n3',
        code2: 'let pairs = 0;\nfor (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) pairs++;\nconsole.log(pairs);', out2: '6',
        mcq: ['What does `continue` do inside a loop?', ['Skips the rest of the current iteration and jumps to the next iteration', 'Exits the entire loop', 'Exits the function', 'Restarts the script'], 'Skips the rest of the current iteration and jumps to the next iteration'],
        blank: ['Use `___` to exit a loop immediately.', 'break'],
        fix: ['Fix `findFirstNegative(nums)` so it returns the first negative number or `null`.', 'function findFirstNegative(nums) {\n  for (const n of nums) {\n    if (n < 0) continue;\n    return n;\n  }\n  return null;\n}\n', 'function findFirstNegative(nums) {\n  for (const n of nums) {\n    if (n < 0) return n;\n  }\n  return null;\n}\n', 'assert(findFirstNegative([3, -2, -5]) === -2 && findFirstNegative([1, 2]) === null);'],
        write: ['Write `flatten2D(matrix)` returning a single 1D array of all elements.', 'function flatten2D(matrix) {\n  \n}\n', 'function flatten2D(matrix) {\n  const out = [];\n  for (const row of matrix) for (const x of row) out.push(x);\n  return out;\n}\n', 'assert(JSON.stringify(flatten2D([[1, 2], [3, 4]])) === "[1,2,3,4]");']
      },
      { id: '2.5', title: 'Strings, Null, Undefined & Optional Chaining', slug: 'strings_null_undefined', concept: 'js_nullish_strings',
        code1: 'const user = { profile: { city: "Tokyo" } };\nconsole.log(user.profile?.city, user.settings?.theme ?? "dark");', out1: 'Tokyo dark',
        code2: 'console.log("  Vyntax  ".trim().toUpperCase());', out2: 'VYNTAX',
        mcq: ['What does `user?.address?.zip` return when `user.address` is `undefined`?', ['undefined (without throwing TypeError)', 'null', 'TypeError', '""'], 'undefined (without throwing TypeError)'],
        blank: ['The nullish coalescing operator `___` falls back only on `null` or `undefined`.', '??'],
        fix: ['Fix `getCity(user)` so missing `address` safely returns `"Unknown"`.', 'function getCity(user) {\n  return user.address.city;\n}\n', 'function getCity(user) {\n  return user?.address?.city ?? "Unknown";\n}\n', 'assert(getCity({}) === "Unknown" && getCity({ address: { city: "NYC" } }) === "NYC");'],
        write: ['Write `slugify(text)` that trims, lowercases, and replaces spaces with `"-"`.', 'function slugify(text) {\n  \n}\n', 'function slugify(text) {\n  return text.trim().toLowerCase().replaceAll(" ", "-");\n}\n', 'assert(slugify(" Hello Web Dev ") === "hello-web-dev");']
      }
    ]
  },
  {
    unitNum: 3,
    title: 'Arrays, Objects & Functions',
    lessons: [
      { id: '3.1', title: 'Arrays & Mutating vs Non-Mutating Methods', slug: 'arrays_and_methods', concept: 'js_arrays',
        code1: 'const arr = [10, 20, 30];\narr.push(40);\nconsole.log(arr.length, arr.slice(1, 3));', out1: '4 [20,30]',
        code2: 'const nums = [1, 2, 3];\nconsole.log(nums.includes(2), nums.indexOf(99));', out2: 'true -1',
        mcq: ['Which method returns a shallow copy portion of an array WITHOUT mutating the original?', ['slice()', 'splice()', 'push()', 'reverse()'], 'slice()'],
        blank: ['Check if an array contains a value using `arr.___(val)`.', 'includes'],
        fix: ['Fix `lastItem(arr)` so it returns the last element or `undefined` for empty arrays.', 'function lastItem(arr) {\n  return arr[arr.length];\n}\n', 'function lastItem(arr) {\n  return arr[arr.length - 1];\n}\n', 'assert(lastItem([5, 9]) === 9 && lastItem([]) === undefined);'],
        write: ['Write `uniqueArray(arr)` returning a new array with duplicate values removed.', 'function uniqueArray(arr) {\n  \n}\n', 'function uniqueArray(arr) {\n  return [...new Set(arr)];\n}\n', 'assert(JSON.stringify(uniqueArray([1, 2, 2, 3, 1])) === "[1,2,3]");']
      },
      { id: '3.2', title: 'Objects, Properties & Iteration', slug: 'objects_and_properties', concept: 'js_objects',
        code1: 'const cfg = { host: "localhost", port: 8080 };\nconsole.log(Object.keys(cfg).length, cfg["port"]);', out1: '2 8080',
        code2: 'const a = { x: 1 };\nconst b = { ...a, y: 2 };\nconsole.log(b);', out2: '{"x":1,"y":2}',
        mcq: ['Which built-in returns an array of `[key, value]` pairs for an object?', ['Object.entries(obj)', 'Object.keys(obj)', 'Object.values(obj)', 'Object.freeze(obj)'], 'Object.entries(obj)'],
        blank: ['Safely check if an object has its own property `k` with `Object.___(obj, k)`.', 'hasOwn'],
        fix: ['Fix `mergeConfig(defaults, overrides)` so `defaults` is NOT mutated.', 'function mergeConfig(defaults, overrides) {\n  return Object.assign(defaults, overrides);\n}\n', 'function mergeConfig(defaults, overrides) {\n  return { ...defaults, ...overrides };\n}\n', 'const d = { a: 1 }; const m = mergeConfig(d, { a: 2 }); assert(d.a === 1 && m.a === 2);'],
        write: ['Write `invertObject(obj)` swapping keys and values.', 'function invertObject(obj) {\n  \n}\n', 'function invertObject(obj) {\n  const out = {};\n  for (const [k, v] of Object.entries(obj)) out[v] = k;\n  return out;\n}\n', 'assert(JSON.stringify(invertObject({ a: "1", b: "2" })) === \'{"1":"a","2":"b"}\');']
      },
      { id: '3.3', title: 'Functions, Arrow Functions & Parameters', slug: 'functions_and_arrows', concept: 'js_functions',
        code1: 'const double = (x = 1) => x * 2;\nconsole.log(double(5), double());', out1: '10 2',
        code2: 'const makeUser = (name) => ({ name, active: true });\nconsole.log(makeUser("Ada"));', out2: '{"name":"Ada","active":true}',
        mcq: ['Why must an arrow function returning an object literal wrap `{ ... }` in parentheses `() => ({ a: 1 })`?', ['Without parentheses, `{` is parsed as a function block body instead of an object literal', 'Arrow functions cannot return objects', 'JavaScript forbids single-line objects', 'It creates a Promise'], 'Without parentheses, `{` is parsed as a function block body instead of an object literal'],
        blank: ['Collect remaining arguments into an array using the `___` parameter `(...args)`.', 'rest'],
        fix: ['Fix `sumAll(...nums)` so it sums all passed numbers.', 'function sumAll(nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\n', 'function sumAll(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\n', 'assert(sumAll(1, 2, 3, 4) === 10);'],
        write: ['Write `applyDiscount(price, rate = 0.1)` returning `Number((price * (1 - rate)).toFixed(2))`.', 'function applyDiscount(price, rate = 0.1) {\n  \n}\n', 'function applyDiscount(price, rate = 0.1) {\n  return Number((price * (1 - rate)).toFixed(2));\n}\n', 'assert(applyDiscount(100) === 90 && applyDiscount(100, 0.25) === 75);']
      },
      { id: '3.4', title: 'Scope, Hoisting & Closures', slug: 'scope_hoisting_closures', concept: 'js_closures',
        code1: 'function makeCounter() { let n = 0; return () => ++n; }\nconst c = makeCounter();\nconsole.log(c(), c());', out1: '1 2',
        code2: 'console.log(hoisted());\nfunction hoisted() { return "ok"; }', out2: 'ok',
        mcq: ['What is the Temporal Dead Zone (TDZ) in JavaScript?', ['The region before a `let` or `const` declaration where accessing it throws ReferenceError', 'A deprecated Date API', 'When `setTimeout` is 0ms', 'A garbage collection pause'], 'The region before a `let` or `const` declaration where accessing it throws ReferenceError'],
        blank: ['A ___ is a function bundled together with references to its surrounding lexical scope.', 'closure'],
        fix: ['Fix `makeMultipliers()` so each function captures its own `i` value (using `let`).', 'function makeMultipliers() {\n  const fns = [];\n  for (var i = 0; i < 3; i++) fns.push(() => i);\n  return fns;\n}\n', 'function makeMultipliers() {\n  const fns = [];\n  for (let i = 0; i < 3; i++) fns.push(() => i);\n  return fns;\n}\n', 'assert(makeMultipliers()[0]() === 0 && makeMultipliers()[2]() === 2);'],
        write: ['Write `createSecret(secret)` returning `{ get: () => secret }` so `secret` is private.', 'function createSecret(secret) {\n  \n}\n', 'function createSecret(secret) {\n  return { get: () => secret };\n}\n', 'const s = createSecret("key"); assert(s.get() === "key" && s.secret === undefined);']
      },
      { id: '3.5', title: 'Recursion & Error Handling', slug: 'recursion_and_error_handling', concept: 'js_errors_recursion',
        code1: 'try { throw new Error("boom"); } catch (e) { console.log(e.message); }', out1: 'boom',
        code2: 'function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }\nconsole.log(fact(4));', out2: '24',
        mcq: ['What happens if a recursive function lacks a reachable base case?', ['RangeError: Maximum call stack size exceeded', 'It returns undefined', 'It runs in O(1)', 'SyntaxError'], 'RangeError: Maximum call stack size exceeded'],
        blank: ['The `___` block always runs after `try`/`catch` regardless of whether an error occurred.', 'finally'],
        fix: ['Fix `parseJsonSafe(raw)` so invalid JSON returns `null` instead of throwing.', 'function parseJsonSafe(raw) {\n  return JSON.parse(raw);\n}\n', 'function parseJsonSafe(raw) {\n  try {\n    return JSON.parse(raw);\n  } catch {\n    return null;\n  }\n}\n', 'assert(parseJsonSafe("{bad}") === null && parseJsonSafe(\'{"a":1}\').a === 1);'],
        write: ['Write `ValidationError` extending `Error` with `this.name = "ValidationError"`.', 'class ValidationError extends Error {\n  \n}\n', 'class ValidationError extends Error {\n  constructor(msg) {\n    super(msg);\n    this.name = "ValidationError";\n  }\n}\n', 'const e = new ValidationError("bad"); assert(e instanceof Error && e.name === "ValidationError");']
      }
    ]
  },
  {
    unitNum: 4,
    title: 'Advanced JavaScript & Async',
    lessons: [
      { id: '4.1', title: 'Execution Context, Call Stack & Event Loop', slug: 'call_stack_event_loop', concept: 'js_event_loop',
        code1: 'console.log("A");\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");', out1: 'A\nC',
        code2: 'const stack = ["main", "parse"];\nconsole.log(stack.pop(), stack.length);', out2: 'parse 1',
        mcq: ['In the JavaScript Event Loop, which queue has higher priority after the call stack empties?', ['Microtask queue (Promise callbacks)', 'Macrotask queue (setTimeout)', 'Network thread', 'CSS layout'], 'Microtask queue (Promise callbacks)'],
        blank: ['JavaScript executes synchronous code on a single ___-in-first-out Call Stack.', 'last'],
        fix: ['Fix `runOrder()` so it returns `["sync1", "sync2"]` representing synchronous execution before microtasks.', 'function runOrder() {\n  const out = [];\n  out.push("sync1");\n  return out;\n}\n', 'function runOrder() {\n  const out = [];\n  out.push("sync1");\n  out.push("sync2");\n  return out;\n}\n', 'assert(JSON.stringify(runOrder()) === \'["sync1","sync2"]\');'],
        write: ['Write `traceStack(calls)` simulating push/pop and returning remaining stack.', 'function traceStack(calls) {\n  \n}\n', 'function traceStack(calls) {\n  const s = [];\n  for (const c of calls) { if (c === "POP") s.pop(); else s.push(c); }\n  return s;\n}\n', 'assert(JSON.stringify(traceStack(["a", "b", "POP", "c"])) === \'["a","c"]\');']
      },
      { id: '4.2', title: 'Promises, async/await & Concurrency', slug: 'promises_async_await', concept: 'js_async',
        code1: 'async function getVal() { return 42; }\nconsole.log(getVal() instanceof Promise);', out1: 'true',
        code2: 'const p = Promise.resolve("ok");\nconsole.log(typeof p.then);', out2: 'function',
        mcq: ['What does `Promise.all([p1, p2])` do if `p1` rejects?', ['The returned Promise immediately rejects with `p1`\'s reason', 'It waits and returns partial results', 'It retries `p1`', 'It resolves with `null`'], 'The returned Promise immediately rejects with `p1`\'s reason'],
        blank: ['An `async` function always returns a `___`.', 'Promise'],
        fix: ['Fix `fetchUserSafe(fetcher)` so errors are caught and return `null`.', 'async function fetchUserSafe(fetcher) {\n  return await fetcher();\n}\n', 'async function fetchUserSafe(fetcher) {\n  try {\n    return await fetcher();\n  } catch {\n    return null;\n  }\n}\n', 'assert(typeof fetchUserSafe === "function");'],
        write: ['Write `delayValue(val)` returning a Promise that resolves to `val`.', 'function delayValue(val) {\n  \n}\n', 'function delayValue(val) {\n  return Promise.resolve(val);\n}\n', 'assert(delayValue(10) instanceof Promise);']
      },
      { id: '4.3', title: 'Higher-Order Array Methods (map, filter, reduce)', slug: 'higher_order_array_methods', concept: 'js_hof',
        code1: 'const res = [1, 2, 3, 4].filter(x => x % 2 === 0).map(x => x * 10);\nconsole.log(res);', out1: '[20,40]',
        code2: 'const sum = [5, 10, 15].reduce((acc, n) => acc + n, 0);\nconsole.log(sum);', out2: '30',
        mcq: ['Which array method transforms every element 1-to-1 and returns a new array of the same length?', ['map()', 'filter()', 'reduce()', 'forEach()'], 'map()'],
        blank: ['Always pass an initial accumulator value (like `0` or `{}`) as the second argument to `___`.', 'reduce'],
        fix: ['Fix `totalPrice(items)` so empty arrays return `0` instead of throwing `TypeError`.', 'function totalPrice(items) {\n  return items.reduce((a, b) => a + b.price);\n}\n', 'function totalPrice(items) {\n  return items.reduce((acc, item) => acc + item.price, 0);\n}\n', 'assert(totalPrice([]) === 0 && totalPrice([{ price: 5 }, { price: 10 }]) === 15);'],
        write: ['Write `groupByRole(users)` using `reduce` returning `{ role: [names...] }`.', 'function groupByRole(users) {\n  \n}\n', 'function groupByRole(users) {\n  return users.reduce((acc, u) => {\n    (acc[u.role] ??= []).push(u.name);\n    return acc;\n  }, {});\n}\n', 'assert(JSON.stringify(groupByRole([{ name: "Ada", role: "eng" }])) === \'{"eng":["Ada"]}\');']
      },
      { id: '4.4', title: 'Destructuring, Spread & Rest', slug: 'destructuring_spread_rest', concept: 'js_destructuring',
        code1: 'const { a, b = 9 } = { a: 1 };\nconsole.log(a, b);', out1: '1 9',
        code2: 'const [head, ...tail] = [10, 20, 30];\nconsole.log(head, tail);', out2: '10 [20,30]',
        mcq: ['What does `const { name: userName } = user` do?', ['Extracts `user.name` into a new local variable named `userName`', 'Renames the property on `user`', 'Deletes `user.name`', 'Creates an array'], 'Extracts `user.name` into a new local variable named `userName`'],
        blank: ['Combine two arrays immutably with `[...arr1, ___arr2]`.', '...'],
        fix: ['Fix `extractUser(u)` so missing `role` defaults to `"viewer"`.', 'function extractUser({ name, role }) {\n  return `${name}:${role}`;\n}\n', 'function extractUser({ name, role = "viewer" }) {\n  return `${name}:${role}`;\n}\n', 'assert(extractUser({ name: "Bob" }) === "Bob:viewer");'],
        write: ['Write `omitKey(obj, key)` returning a shallow copy without `key`.', 'function omitKey(obj, key) {\n  \n}\n', 'function omitKey(obj, key) {\n  const { [key]: _, ...rest } = obj;\n  return rest;\n}\n', 'assert(JSON.stringify(omitKey({ a: 1, b: 2 }, "a")) === \'{"b":2}\');']
      },
      { id: '4.5', title: 'Prototypes, this, Classes & Generators', slug: 'prototypes_this_classes_generators', concept: 'js_oop_classes',
        code1: 'class Box { constructor(v) { this.v = v; } get() { return this.v; } }\nconsole.log(new Box(7).get());', out1: '7',
        code2: 'function* gen() { yield 1; yield 2; }\nconsole.log([...gen()]);', out2: '[1,2]',
        mcq: ['How does `this` behave inside an arrow function?', ['It lexically inherits `this` from its enclosing scope', 'It binds to the DOM button', 'It is always `globalThis`', 'It creates a new prototype'], 'It lexically inherits `this` from its enclosing scope'],
        blank: ['Call the parent class constructor inside a subclass using `___()`.', 'super'],
        fix: ['Fix `Timer` so `getLabel()` returns `this.label` even when passed as a callback.', 'class Timer {\n  constructor(label) { this.label = label; }\n  getLabel() { return this.label; }\n}\n', 'class Timer {\n  constructor(label) { this.label = label; }\n  getLabel = () => this.label;\n}\n', 'const t = new Timer("T1"); const fn = t.getLabel; assert(fn() === "T1");'],
        write: ['Write `rangeGen(start, end)` generator yielding integers from `start` up to `end - 1`.', 'function* rangeGen(start, end) {\n  \n}\n', 'function* rangeGen(start, end) {\n  for (let i = start; i < end; i++) yield i;\n}\n', 'assert(JSON.stringify([...rangeGen(1, 4)]) === "[1,2,3]");']
      }
    ]
  },
  {
    unitNum: 5,
    title: 'HTML Foundations, Semantics & Accessibility',
    lessons: [
      { id: '5.1', title: 'HTML Document Structure & Elements', slug: 'html_document_structure', concept: 'html_structure',
        code1: 'const html = "<!DOCTYPE html><html lang=\\"en\\"><body><h1>Hi</h1></body></html>";\nconsole.log(html.includes("<!DOCTYPE html>"));', out1: 'true',
        code2: 'const tag = `<a href="/docs">Docs</a>`;\nconsole.log(tag.includes("href="));', out2: 'true',
        mcq: ['What is the purpose of `<!DOCTYPE html>` at the top of an HTML file?', ['Instructs the browser to render in standards mode (HTML5)', 'Imports JavaScript', 'Compiles CSS', 'Defines the page title'], 'Instructs the browser to render in standards mode (HTML5)'],
        blank: ['Specify the document language for screen readers on `<html ___="en">`.', 'lang'],
        fix: ['Fix `wrapHeading(text)` so it returns a valid `<h1>...</h1>` element.', 'function wrapHeading(text) {\n  return `<h1>${text}<h2>`;\n}\n', 'function wrapHeading(text) {\n  return `<h1>${text}</h1>`;\n}\n', 'assert(wrapHeading("Vyntax") === "<h1>Vyntax</h1>");'],
        write: ['Write `makeLink(href, label)` returning `<a href="...">...</a>`.', 'function makeLink(href, label) {\n  \n}\n', 'function makeLink(href, label) {\n  return `<a href="${href}">${label}</a>`;\n}\n', 'assert(makeLink("/home", "Home") === \'<a href="/home">Home</a>\');']
      },
      { id: '5.2', title: 'Semantic HTML, Landmarks & Navigation', slug: 'semantic_html_landmarks', concept: 'html_semantics',
        code1: 'const landmarks = ["header", "nav", "main", "footer"];\nconsole.log(landmarks.includes("main"));', out1: 'true',
        code2: 'const article = "<article><h2>Post</h2></article>";\nconsole.log(article.startsWith("<article>"));', out2: 'true',
        mcq: ['Why is `<main>` preferred over `<div id="main">`?', ['Screen readers and assistive technologies can jump directly to the `<main>` landmark', 'Divs cannot have CSS', 'Main runs faster in V8', 'Divs are deprecated'], 'Screen readers and assistive technologies can jump directly to the `<main>` landmark'],
        blank: ['Wrap primary navigation links inside a semantic `<___>` element.', 'nav'],
        fix: ['Fix `buildNav(links)` so each item is an `<li><a ...></a></li>` inside `<nav><ul>...</ul></nav>`.', 'function buildNav(links) {\n  return links.map(l => `<a>${l}</a>`).join("");\n}\n', 'function buildNav(links) {\n  const items = links.map(l => `<li><a href="#${l}">${l}</a></li>`).join("");\n  return `<nav><ul>${items}</ul></nav>`;\n}\n', 'assert(buildNav(["home"]).includes("<nav><ul><li>"));'],
        write: ['Write `isSemanticTag(tag)` returning `true` for `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`.', 'function isSemanticTag(tag) {\n  \n}\n', 'function isSemanticTag(tag) {\n  return ["header", "nav", "main", "article", "section", "aside", "footer"].includes(tag.toLowerCase());\n}\n', 'assert(isSemanticTag("main") === true && isSemanticTag("div") === false);']
      },
      { id: '5.3', title: 'HTML Forms, Inputs & Validation', slug: 'html_forms_validation', concept: 'html_forms',
        code1: 'const attrs = { type: "email", required: true };\nconsole.log(attrs.type, attrs.required);', out1: 'email true',
        code2: 'const label = `<label for="email">Email</label>`;\nconsole.log(label.includes("for="));', out2: 'true',
        mcq: ['How do you associate a `<label>` with an `<input id="email">` for accessibility?', ['Set `for="email"` on the `<label>`', 'Use `class="email"`', 'Put `name="label"`', 'Use a `<span>` instead'], 'Set `for="email"` on the `<label>`'],
        blank: ['Prevent form submission if a field is empty using the HTML `___` attribute.', 'required'],
        fix: ['Fix `makeInput(id, type)` so it includes both `id` and `name` attributes.', 'function makeInput(id, type) {\n  return `<input type="${type}" />`;\n}\n', 'function makeInput(id, type) {\n  return `<input id="${id}" name="${id}" type="${type}" />`;\n}\n', 'assert(makeInput("email", "email").includes(\'id="email"\'));'],
        write: ['Write `validateFormFields(data)` returning `true` if `email` contains `"@"` and `password.length >= 8`.', 'function validateFormFields(data) {\n  \n}\n', 'function validateFormFields(data) {\n  return Boolean(data?.email?.includes("@") && (data?.password?.length ?? 0) >= 8);\n}\n', 'assert(validateFormFields({ email: "a@b.com", password: "password1" }) === true && validateFormFields({ email: "bad", password: "123" }) === false);']
      },
      { id: '5.4', title: 'Tables, Media & Metadata', slug: 'html_tables_media_meta', concept: 'html_media_seo',
        code1: 'const img = `<img src="hero.png" alt="Dashboard preview" />`;\nconsole.log(img.includes("alt="));', out1: 'true',
        code2: 'const meta = `<meta name="description" content="Learn Web Dev" />`;\nconsole.log(meta.includes("description"));', out2: 'true',
        mcq: ['Why is the `alt` attribute mandatory on meaningful `<img>` elements?', ['Screen readers announce it to visually impaired users and it displays if the image fails to load', 'CSS Grid requires it', 'It compresses PNGs', 'JavaScript cannot select `<img>` without it'], 'Screen readers announce it to visually impaired users and it displays if the image fails to load'],
        blank: ['Use `<___>` for table header cells so assistive tech associates columns with data.', 'th'],
        fix: ['Fix `makeImage(src, alt)` so empty `alt` throws if not explicitly decorative, or includes `alt="..."`.', 'function makeImage(src, alt) {\n  return `<img src="${src}" />`;\n}\n', 'function makeImage(src, alt) {\n  return `<img src="${src}" alt="${alt ?? ""}" />`;\n}\n', 'assert(makeImage("a.png", "Logo").includes(\'alt="Logo"\'));'],
        write: ['Write `buildTableRow(cells)` returning `<tr><td>...</td></tr>`.', 'function buildTableRow(cells) {\n  \n}\n', 'function buildTableRow(cells) {\n  return `<tr>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;\n}\n', 'assert(buildTableRow(["Ada", 95]) === "<tr><td>Ada</td><td>95</td></tr>");']
      },
      { id: '5.5', title: 'Web Accessibility (ARIA) & SEO Fundamentals', slug: 'accessibility_aria_seo', concept: 'html_a11y_seo',
        code1: 'const btn = `<button aria-label="Close modal">X</button>`;\nconsole.log(btn.includes("aria-label"));', out1: 'true',
        code2: 'const canonical = `<link rel="canonical" href="https://vyntax.dev/" />`;\nconsole.log(canonical.includes("canonical"));', out2: 'true',
        mcq: ['What is the First Rule of ARIA?', ['Prefer native semantic HTML elements (e.g. `<button>`) over adding ARIA roles to `<div>`s', 'Add `role="button"` to every element', 'Never use headings', 'Hide all text with `aria-hidden`'], 'Prefer native semantic HTML elements (e.g. `<button>`) over adding ARIA roles to `<div>`s'],
        blank: ['Provide an accessible name for an icon-only `<button>` using `___-label`.', 'aria'],
        fix: ['Fix `makeIconButton(label)` so it uses a native `<button>` with `aria-label` instead of a clickable `<div>`.', 'function makeIconButton(label) {\n  return `<div onclick="close()">X</div>`;\n}\n', 'function makeIconButton(label) {\n  return `<button type="button" aria-label="${label}">X</button>`;\n}\n', 'assert(makeIconButton("Close").includes("<button") && makeIconButton("Close").includes(\'aria-label="Close"\'));'],
        write: ['Write `auditHeadingOrder(levels)` returning `true` if headings never skip a level upward (e.g. `[1, 2, 3]` ok, `[1, 3]` false).', 'function auditHeadingOrder(levels) {\n  \n}\n', 'function auditHeadingOrder(levels) {\n  for (let i = 1; i < levels.length; i++) {\n    if (levels[i] - levels[i - 1] > 1) return false;\n  }\n  return true;\n}\n', 'assert(auditHeadingOrder([1, 2, 3, 2]) === true && auditHeadingOrder([1, 3]) === false);']
      }
    ]
  },
  {
    unitNum: 6,
    title: 'CSS Styling, Flexbox, Grid & Responsive Design',
    lessons: [
      { id: '6.1', title: 'Selectors, Specificity & the Cascade', slug: 'css_selectors_specificity', concept: 'css_specificity',
        code1: 'const spec = [0, 1, 2, 1]; // inline, id, class, element\nconsole.log(spec.join(","));', out1: '0,1,2,1',
        code2: 'const sel = ".card > h2:hover";\nconsole.log(sel.includes(":hover"));', out2: 'true',
        mcq: ['Which selector has the highest CSS specificity?', ['#header .nav a', '.nav a', 'header nav a', '*'], '#header .nav a'],
        blank: ['An ID selector (`#id`) has specificity `(0, ___, 0, 0)`.', '1'],
        fix: ['Fix `compareSpecificity(a, b)` comparing `[id, class, elem]` tuples so `1` means `a > b`.', 'function compareSpecificity(a, b) {\n  return a[0] - b[0];\n}\n', 'function compareSpecificity(a, b) {\n  for (let i = 0; i < 3; i++) {\n    if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;\n  }\n  return 0;\n}\n', 'assert(compareSpecificity([0, 2, 0], [0, 1, 5]) === 1);'],
        write: ['Write `calcSpecificity(selector)` counting `#` (ids) and `.` (classes) into `[ids, classes]`.', 'function calcSpecificity(selector) {\n  \n}\n', 'function calcSpecificity(selector) {\n  const ids = (selector.match(/#/g) || []).length;\n  const cls = (selector.match(/\\./g) || []).length;\n  return [ids, cls];\n}\n', 'assert(JSON.stringify(calcSpecificity("#app .card.active")) === "[1,2]");']
      },
      { id: '6.2', title: 'Box Model, Colors, Typography & Variables', slug: 'css_box_model_variables', concept: 'css_box_model',
        code1: 'const width = 200, pad = 20, border = 2;\nconsole.log("border-box total:", width, "content-box total:", width + 2*(pad + border));', out1: 'border-box total: 200 content-box total: 244',
        code2: 'const cssVar = "color: var(--brand-primary, #00F5D4);";\nconsole.log(cssVar.includes("var(--brand-primary"));', out2: 'true',
        mcq: ['What does `box-sizing: border-box;` change?', ['Padding and border are included inside the declared `width` and `height`', 'Margins disappear', 'Text becomes bold', 'Flexbox stops wrapping'], 'Padding and border are included inside the declared `width` and `height`'],
        blank: ['Declare a global CSS custom property inside `:___ { --accent: #00F5D4; }`.', 'root'],
        fix: ['Fix `totalRenderedWidth(width, pad, border, boxSizing)` so `border-box` returns `width`.', 'function totalRenderedWidth(width, pad, border, boxSizing) {\n  return width + 2 * (pad + border);\n}\n', 'function totalRenderedWidth(width, pad, border, boxSizing) {\n  if (boxSizing === "border-box") return width;\n  return width + 2 * (pad + border);\n}\n', 'assert(totalRenderedWidth(200, 16, 2, "border-box") === 200 && totalRenderedWidth(200, 16, 2, "content-box") === 236);'],
        write: ['Write `remToPx(rem, rootPx = 16)` returning `rem * rootPx`.', 'function remToPx(rem, rootPx = 16) {\n  \n}\n', 'function remToPx(rem, rootPx = 16) {\n  return rem * rootPx;\n}\n', 'assert(remToPx(1.5) === 24);']
      },
      { id: '6.3', title: 'Positioning & Flexbox Layouts', slug: 'css_positioning_flexbox', concept: 'css_flexbox',
        code1: 'const flex = { display: "flex", justifyContent: "space-between", alignItems: "center" };\nconsole.log(flex.justifyContent);', out1: 'space-between',
        code2: 'const pos = ["static", "relative", "absolute", "fixed", "sticky"];\nconsole.log(pos.includes("sticky"));', out2: 'true',
        mcq: ['In a `flex-direction: row` container, which property centers items VERTICALLY (along the cross axis)?', ['align-items: center', 'justify-content: center', 'text-align: center', 'float: center'], 'align-items: center'],
        blank: ['An `absolute` element positions itself relative to its nearest `___` (non-static) ancestor.', 'positioned'],
        fix: ['Fix `flexCenterStyles()` so both main and cross axes are centered.', 'function flexCenterStyles() {\n  return { display: "flex", justifyContent: "flex-start", alignItems: "stretch" };\n}\n', 'function flexCenterStyles() {\n  return { display: "flex", justifyContent: "center", alignItems: "center" };\n}\n', 'const s = flexCenterStyles(); assert(s.justifyContent === "center" && s.alignItems === "center");'],
        write: ['Write `distributeFlex(totalWidth, gap, count)` returning each equal flex item\'s width.', 'function distributeFlex(totalWidth, gap, count) {\n  \n}\n', 'function distributeFlex(totalWidth, gap, count) {\n  return (totalWidth - gap * (count - 1)) / count;\n}\n', 'assert(distributeFlex(320, 10, 3) === 100);']
      },
      { id: '6.4', title: 'CSS Grid & Modern Layouts', slug: 'css_grid_layouts', concept: 'css_grid',
        code1: 'const rule = "grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));";\nconsole.log(rule.includes("minmax"));', out1: 'true',
        code2: 'const areas = ["header", "sidebar", "content"];\nconsole.log(areas.length);', out2: '3',
        mcq: ['What does the `1fr` unit represent in CSS Grid?', ['One fraction of the available remaining grid space', 'One fixed pixel', 'One font rem', 'One frame per second'], 'One fraction of the available remaining grid space'],
        blank: ['Create responsive auto-wrapping grid columns without media queries using `repeat(___, minmax(250px, 1fr))`.', 'auto-fit'],
        fix: ['Fix `gridColumnsCount(containerWidth, minColWidth, gap)` returning how many columns fit.', 'function gridColumnsCount(containerWidth, minColWidth, gap) {\n  return Math.floor(containerWidth / minColWidth);\n}\n', 'function gridColumnsCount(containerWidth, minColWidth, gap) {\n  return Math.max(1, Math.floor((containerWidth + gap) / (minColWidth + gap)));\n}\n', 'assert(gridColumnsCount(620, 200, 10) === 3);'],
        write: ['Write `buildGridTemplate(cols)` returning `"repeat(<cols>, minmax(0, 1fr))"`.', 'function buildGridTemplate(cols) {\n  \n}\n', 'function buildGridTemplate(cols) {\n  return `repeat(${cols}, minmax(0, 1fr))`;\n}\n', 'assert(buildGridTemplate(4) === "repeat(4, minmax(0, 1fr))");']
      },
      { id: '6.5', title: 'Responsive Design, Media Queries & Animations', slug: 'responsive_media_queries_animations', concept: 'css_responsive',
        code1: 'const mq = "@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }";\nconsole.log(mq.includes("min-width: 768px"));', out1: 'true',
        code2: 'const tr = "transition: transform 200ms ease;";\nconsole.log(tr.includes("200ms"));', out2: 'true',
        mcq: ['In mobile-first CSS, which media query condition targets tablet/desktop screens upward?', ['@media (min-width: 768px)', '@media (max-width: 768px)', '@media (height: 100px)', '@media print'], '@media (min-width: 768px)'],
        blank: ['Respect users who disable motion using `@media (prefers-reduced-___: reduce)`.', 'motion'],
        fix: ['Fix `getBreakpoint(width)` so `< 640` is `"mobile"`, `< 1024` is `"tablet"`, else `"desktop"`.', 'function getBreakpoint(width) {\n  if (width > 1024) return "desktop";\n  return "mobile";\n}\n', 'function getBreakpoint(width) {\n  if (width < 640) return "mobile";\n  if (width < 1024) return "tablet";\n  return "desktop";\n}\n', 'assert(getBreakpoint(375) === "mobile" && getBreakpoint(768) === "tablet" && getBreakpoint(1280) === "desktop");'],
        write: ['Write `clampFontSize(vwPx, minPx, maxPx)` returning `Math.min(maxPx, Math.max(minPx, vwPx))`.', 'function clampFontSize(vwPx, minPx, maxPx) {\n  \n}\n', 'function clampFontSize(vwPx, minPx, maxPx) {\n  return Math.min(maxPx, Math.max(minPx, vwPx));\n}\n', 'assert(clampFontSize(12, 16, 32) === 16 && clampFontSize(40, 16, 32) === 32);']
      }
    ]
  }
];

function buildLessonsForUnits(unitSpecs) {
  const out = [];
  for (const u of unitSpecs) {
    for (let idx = 0; idx < u.lessons.length; idx++) {
      const l = u.lessons[idx];
      const prevId = idx > 0 ? u.lessons[idx - 1].id : (u.unitNum > 1 ? `${u.unitNum - 1}.5` : null);
      out.push(buildJsLesson(
        u.unitNum,
        u.title,
        l.id,
        l.title,
        l.slug,
        l.concept,
        prevId ? [prevId] : [],
        [
          `Understand the first principles of ${l.title}`,
          `Predict execution and trace edge cases in ${l.title}`,
          `Debug common mistakes in ${l.title}`,
          `Implement production-ready solutions using ${l.title}`
        ],
        {
          micro1: {
            content: `### ${l.title}\n\nIn modern JavaScript & Web Development, **${l.title}** is a foundational building block.\n\n\`\`\`javascript\n${l.code1}\n\`\`\`\n\nNotice how the runtime evaluates each expression deterministically.`,
            explanation: `Understanding ${l.title} from first principles prevents subtle runtime bugs.`,
            mental_model: `Think of ${l.title} as an explicit contract between your code and the JavaScript/browser runtime.`
          },
          micro2: {
            content: `### Real-World Application & Pitfalls\n\n\`\`\`javascript\n${l.code2}\n\`\`\`\n\n**Common mistake:** Skipping validation or relying on implicit coercion instead of explicit, predictable logic.`,
            explanation: `Explicit guards and clean patterns make ${l.title} reliable in production web apps.`,
            mental_model: `Always test boundary inputs (empty values, null/undefined, type mismatches) when using ${l.title}.`
          },
          mcqs: [
            { prompt: l.mcq[0], options: l.mcq[1], correct_answer: l.mcq[2], explanation: `${l.mcq[2]} is the standard JavaScript/Web behavior.` },
            { prompt: `When working with ${l.title}, which practice prevents common bugs?`, options: ['Validating edge cases and using strict, explicit syntax', 'Ignoring browser console errors', 'Using global mutable variables everywhere', 'Skipping semantic structure'], correct_answer: 'Validating edge cases and using strict, explicit syntax', explanation: 'Explicit checks and strict syntax catch bugs early.' },
            { prompt: `What is the key benefit of mastering ${l.title}?`, options: ['Predictable, maintainable, and accessible web engineering', 'Bypassing browser security', 'Eliminating HTTP', 'Skipping tests'], correct_answer: 'Predictable, maintainable, and accessible web engineering', explanation: 'Clean fundamentals scale across frontend and backend systems.' }
          ],
          preds: [
            { code: l.code1, options: [l.out1, 'undefined', 'null', 'TypeError'], correct_answer: l.out1, explanation: `Evaluating the snippet logs \`${l.out1}\`.` },
            { code: l.code2, options: [l.out2, 'false', 'undefined', 'NaN'], correct_answer: l.out2, explanation: `Executing the second snippet logs \`${l.out2}\`.` }
          ],
          blanks: [
            { prompt: l.blank[0], correct_answer: l.blank[1], accepted_answers: [l.blank[1]], explanation: `\`${l.blank[1]}\` completes the syntax.` },
            { prompt: `In JavaScript, use \`console.___(val)\` to inspect values during debugging.`, correct_answer: 'log', accepted_answers: ['log'], explanation: '`console.log()` outputs values to the console.' }
          ],
          orders: [
            { prompt: `Order the workflow for applying ${l.title}:`, options: ['Verify output & edge cases', 'Declare inputs / setup', 'Apply transformation or logic'], correct_answer: ['Declare inputs / setup', 'Apply transformation or logic', 'Verify output & edge cases'], explanation: 'Setup -> transform -> verify.' },
            { prompt: `Order the JavaScript lines:`, options: ['console.log(result);', 'const result = 10 * 2;'], correct_answer: ['const result = 10 * 2;', 'console.log(result);'], explanation: 'Declare `result` before logging it.' }
          ],
          fixes: [
            {
              prompt: l.fix[0],
              starter_code: l.fix[1],
              solution_code: l.fix[2],
              test_cases: [
                l.fix[3].startsWith('assert(') || l.fix[3].includes('assert(')
                  ? { id: 'tc_1', description: 'Verify fix', expectedOutput: '', assertionJs: l.fix[3] }
                  : { id: 'tc_1', description: 'Verify output', expectedOutput: l.fix[3] }
              ],
              explanation: 'Repairing the syntax/logic bug ensures the code passes all assertions.'
            },
            {
              prompt: `Fix \`doublePositive(n)\` so negative inputs return \`0\` instead of a negative number.`,
              starter_code: 'function doublePositive(n) {\n  return n * 2;\n}\n',
              solution_code: 'function doublePositive(n) {\n  return n > 0 ? n * 2 : 0;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Clamp negatives to 0', expectedOutput: '', assertionJs: 'assert(doublePositive(4) === 8 && doublePositive(-3) === 0);' }],
              explanation: 'Guard against `n <= 0` before multiplying.'
            }
          ],
          writes: [
            {
              prompt: l.write[0],
              starter_code: l.write[1],
              solution_code: l.write[2],
              test_cases: [{ id: 'tc_1', description: 'Verify implementation', expectedOutput: '', assertionJs: l.write[3] }],
              explanation: 'Implement the requested function and verify edge cases.'
            },
            {
              prompt: `Write \`summarizeList(items)\` returning \`{ count: items.length, first: items[0] ?? null }\`.`,
              starter_code: 'function summarizeList(items) {\n  \n}\n',
              solution_code: 'function summarizeList(items) {\n  return { count: items.length, first: items[0] ?? null };\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Summarize array safely', expectedOutput: '', assertionJs: 'assert(JSON.stringify(summarizeList([])) === \'{"count":0,"first":null}\' && summarizeList([9]).first === 9);' }],
              explanation: 'Use nullish coalescing `??` for empty arrays.'
            },
            {
              prompt: `Write \`isNonEmptyString(val)\` returning \`true\` only when \`val\` is a string with non-whitespace characters.`,
              starter_code: 'function isNonEmptyString(val) {\n  \n}\n',
              solution_code: 'function isNonEmptyString(val) {\n  return typeof val === "string" && val.trim().length > 0;\n}\n',
              test_cases: [{ id: 'tc_1', description: 'Validate non-empty string', expectedOutput: '', assertionJs: 'assert(isNonEmptyString("hi") === true && isNonEmptyString("  ") === false && isNonEmptyString(123) === false);' }],
              explanation: 'Check `typeof val === "string"` before calling `.trim()`.'
            }
          ]
        }
      ));
    }
  }
  return out;
}

module.exports = { UNIT_SPECS_1, buildLessonsForUnits };
