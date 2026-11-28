/**
 * Units 1–8: C++ Foundations, Control Flow, Functions, Arrays & Strings,
 * Pointers & Memory, RAII & Smart Pointers, OOP Core, Inheritance/Virtual/Operators.
 */
const CPP_UNIT_SPECS_1 = [
  {
    unitNum: 1, title: 'C++ Foundations, Compilation & Core Syntax',
    lessons: [
      { id: '1.1', title: 'C++ Compilation Pipeline: Preprocessor, Compiler & Linker', slug: 'cpp_compilation_pipeline', concept: 'cpp_compilation',
        code1: 'std::cout << "Preprocessor -> Compiler -> Linker\\n";', out1: 'Preprocessor -> Compiler -> Linker',
        code2: 'std::cout << "Return 0 indicates success\\n";', out2: 'Return 0 indicates success',
        mcq: ['What are the three main stages when building a C++ executable from `.cpp` source files?', ['Preprocessing (`#include`/`#define`), Compilation (to `.o` object code), and Linking (combining `.o` and libraries into a binary)', 'Interpreting in JVM', 'Transpiling to HTML', 'Running CSS'], 'Preprocessing (`#include`/`#define`), Compilation (to `.o` object code), and Linking (combining `.o` and libraries into a binary)'],
        blank: ['Include the standard input/output stream header at the top of a C++ file with `#include <___>`.', 'iostream'],
        fix: ['Fix `square(int x)` so it returns `x * x` instead of missing a `return`.', 'int square(int x) {\n    x * x;\n}\n', 'int square(int x) {\n    return x * x;\n}\n', 'Returns x * x', ['return x * x']],
        write: ['Write `int addInts(int a, int b)` returning `a + b`.', 'int addInts(int a, int b) {\n    \n}\n', 'int addInts(int a, int b) {\n    return a + b;\n}\n', 'Sum of two ints', ['return a + b']]
      },
      { id: '1.2', title: 'Variables, Primitive Types, sizeof & Overflow', slug: 'cpp_variables_types', concept: 'cpp_types',
        code1: 'int a = 10; double b = 2.5;\nstd::cout << a << " " << b << "\\n";', out1: '10 2.5',
        code2: 'std::cout << (sizeof(char) == 1) << "\\n";', out2: '1',
        mcq: ['In C++, what is signed integer overflow (`INT_MAX + 1`) according to the C++ standard?', ['Undefined Behavior (UB) — the compiler may assume it never happens and optimize aggressively', 'Guaranteed wrap-around', 'Throws an exception', 'Promotes to `double`'], 'Undefined Behavior (UB) — the compiler may assume it never happens and optimize aggressively'],
        blank: ['Use `___` (64-bit signed integer) instead of `int` when values can exceed `2 * 10^9`.', 'long long'],
        fix: ['Fix `safeMultiply(int a, int b)` returning `long long` without 32-bit overflow.', 'long long safeMultiply(int a, int b) {\n    return a * b;\n}\n', 'long long safeMultiply(int a, int b) {\n    return static_cast<long long>(a) * b;\n}\n', '64-bit cast before multiply', ['static_cast<long long>(a)']],
        write: ['Write `double toDollars(long long cents)` returning `cents / 100.0`.', 'double toDollars(long long cents) {\n    \n}\n', 'double toDollars(long long cents) {\n    return cents / 100.0;\n}\n', 'Floating-point division', ['cents / 100.0']]
      },
      { id: '1.3', title: 'Operators, Conversions & static_cast', slug: 'cpp_operators_casts', concept: 'cpp_operators',
        code1: 'std::cout << (7 / 2) << "\\n";', out1: '3',
        code2: 'std::cout << static_cast<int>(9.9) << "\\n";', out2: '9',
        mcq: ['Why prefer `static_cast<double>(x)` over C-style `(double)x` in C++?', ['`static_cast` is explicit, searchable, and checked by the compiler against accidental `const` removal or unrelated pointer casts', 'C-style casts do not compile', '`static_cast` runs faster', 'C-style casts allocate heap memory'], '`static_cast` is explicit, searchable, and checked by the compiler against accidental `const` removal or unrelated pointer casts'],
        blank: ['Perform explicit compile-time checked numeric conversions in C++ using `____cast<Target>(expr)`.', 'static'],
        fix: ['Fix `avgTwo(int a, int b)` so it returns `2.5` for `(2, 3)`.', 'double avgTwo(int a, int b) {\n    return (a + b) / 2;\n}\n', 'double avgTwo(int a, int b) {\n    return (a + b) / 2.0;\n}\n', '2.5 for (2,3)', ['2.0']],
        write: ['Write `bool isDivisible(int n, int d)` returning `d != 0 && n % d == 0`.', 'bool isDivisible(int n, int d) {\n    \n}\n', 'bool isDivisible(int n, int d) {\n    return d != 0 && n % d == 0;\n}\n', 'Modulo guard', ['d != 0', 'n % d == 0']]
      },
      { id: '1.4', title: 'Standard I/O (cin, cout, getline) & Formatting', slug: 'cpp_io_streams', concept: 'cpp_io',
        code1: 'std::cout << "Fast I/O\\n";', out1: 'Fast I/O',
        code2: 'std::cout << "Prefer \\\\n over std::endl in loops\\n";', out2: 'Prefer \\n over std::endl in loops',
        mcq: ['Why is `"\\n"` much faster than `std::endl` when printing thousands of lines?', ['`std::endl` forces an OS buffer flush on every line, whereas `"\\n"` lets the stream buffer batch writes', '`std::endl` allocates a `std::string`', '`"\\n"` skips `cout`', '`std::endl` sleeps 1ms'], '`std::endl` forces an OS buffer flush on every line, whereas `"\\n"` lets the stream buffer batch writes'],
        blank: ['Disable C stdio synchronization in competitive C++ with `std::ios::___(false);`.', 'sync_with_stdio'],
        fix: ['Fix `absDiff(int a, int b)` returning `std::abs(a - b)` cleanly.', 'int absDiff(int a, int b) {\n    return a - b;\n}\n', 'int absDiff(int a, int b) {\n    return a >= b ? (a - b) : (b - a);\n}\n', 'Non-negative diff', ['a >= b', 'b - a']],
        write: ['Write `int clampPercent(int p)` clamping `p` to `[0, 100]`.', 'int clampPercent(int p) {\n    \n}\n', 'int clampPercent(int p) {\n    if (p < 0) return 0;\n    if (p > 100) return 100;\n    return p;\n}\n', 'Clamped 0..100', ['p < 0', 'p > 100']]
      },
      { id: '1.5', title: 'Comments, Warnings (-Wall -Wextra) & Debugging', slug: 'cpp_warnings_debugging', concept: 'cpp_debugging',
        code1: '// Compiler warnings catch bugs early\nstd::cout << "Clean build\\n";', out1: 'Clean build',
        code2: 'std::cout << "Initialize every variable\\n";', out2: 'Initialize every variable',
        mcq: ['What happens if you read an uninitialized local `int x;` on the stack in C++?', ['Undefined Behavior — `x` holds indeterminate garbage bits and the compiler may optimize away branches depending on it', 'C++ zero-initializes local primitives', 'It throws `NullReference`', 'It equals `-1`'], 'Undefined Behavior — `x` holds indeterminate garbage bits and the compiler may optimize away branches depending on it'],
        blank: ['Compile with `-Wall -___` in GCC/Clang to catch uninitialized variables, signed/unsigned mismatches, and missing returns.', 'Wextra'],
        fix: ['Fix `sumInitialized()` so `total` is initialized to `0` before adding.', 'int sumInitialized(int a, int b) {\n    int total;\n    total += a + b;\n    return total;\n}\n', 'int sumInitialized(int a, int b) {\n    int total = 0;\n    total += a + b;\n    return total;\n}\n', 'Initialized accumulator', ['int total = 0']],
        write: ['Write `int safeDiv(int a, int b)` returning `0` when `b == 0`, else `a / b`.', 'int safeDiv(int a, int b) {\n    \n}\n', 'int safeDiv(int a, int b) {\n    if (b == 0) return 0;\n    return a / b;\n}\n', 'Guards b == 0', ['b == 0', 'return 0']]
      }
    ]
  },
  {
    unitNum: 2, title: 'Control Flow, Loops & Pattern Algorithms',
    lessons: [
      { id: '2.1', title: 'Conditionals, Short-Circuiting & Ternary', slug: 'cpp_conditionals', concept: 'cpp_if_else',
        code1: 'int s = 92;\nstd::cout << (s >= 60 ? "PASS" : "FAIL") << "\\n";', out1: 'PASS',
        code2: 'bool ok = true && !false;\nstd::cout << ok << "\\n";', out2: '1',
        mcq: ['In `if (x = 5)` (single `=` instead of `==`), what does C++ do?', ['Assigns `5` to `x` and evaluates `5` as `true`, which is why `-Wall` warns on assignments inside `if`', 'Fails to compile always', 'Compares `x` to `5`', 'Throws an exception'], 'Assigns `5` to `x` and evaluates `5` as `true`, which is why `-Wall` warns on assignments inside `if`'],
        blank: ['Use C++17 `if (auto it = m.find(k); it != m.end())` to scope a variable to the `if`/`else` ___ .', 'statement'],
        fix: ['Fix `maxOfThree(int a, int b, int c)` returning the largest.', 'int maxOfThree(int a, int b, int c) {\n    return a > b ? a : b;\n}\n', 'int maxOfThree(int a, int b, int c) {\n    int m = a > b ? a : b;\n    return c > m ? c : m;\n}\n', 'Max of 3 ints', ['c > m ? c : m']],
        write: ['Write `bool isLeapYear(int y)` returning `true` for Gregorian leap years.', 'bool isLeapYear(int y) {\n    \n}\n', 'bool isLeapYear(int y) {\n    return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);\n}\n', 'Leap year check', ['y % 400 == 0', 'y % 100 != 0']]
      },
      { id: '2.2', title: 'Switch Statements & Fallthrough', slug: 'cpp_switch', concept: 'cpp_switch',
        code1: 'std::cout << "switch on integral/enum types\\n";', out1: 'switch on integral/enum types',
        code2: 'std::cout << "[[fallthrough]]; documents intentional fallthrough\\n";', out2: '[[fallthrough]]; documents intentional fallthrough',
        mcq: ['What types can be switched on in a C++ `switch (expr)` statement?', ['Integral and `enum` / `enum class` types (not `std::string` or `double`)', '`std::string` directly', '`double` and `float`', '`std::vector`'], 'Integral and `enum` / `enum class` types (not `std::string` or `double`)'],
        blank: ['Use C++17 `[[___]];` when a switch case intentionally falls through to suppress compiler warnings.', 'fallthrough'],
        fix: ['Fix `daysInMonth(int m)` so `2` returns `28`, `4/6/9/11` return `30`, else `31`.', 'int daysInMonth(int m) {\n    switch (m) {\n        case 2: return 28;\n        default: return 31;\n    }\n}\n', 'int daysInMonth(int m) {\n    switch (m) {\n        case 2: return 28;\n        case 4: case 6: case 9: case 11: return 30;\n        default: return 31;\n    }\n}\n', '30-day months handled', ['case 4:', 'return 30']],
        write: ['Write `int applyOp(int a, int b, char op)` supporting `+`, `-`, `*`, `/` (safe div by 0 -> 0).', 'int applyOp(int a, int b, char op) {\n    \n}\n', 'int applyOp(int a, int b, char op) {\n    switch (op) {\n        case \'+\': return a + b;\n        case \'-\': return a - b;\n        case \'*\': return a * b;\n        case \'/\': return b == 0 ? 0 : a / b;\n        default: return 0;\n    }\n}\n', 'Switch calculator', ['switch (op)', 'case \'+\'']]
      },
      { id: '2.3', title: 'for, while, do-while & Range-Based for', slug: 'cpp_loops', concept: 'cpp_loops',
        code1: 'int s = 0;\nfor (int i = 1; i <= 5; ++i) s += i;\nstd::cout << s << "\\n";', out1: '15',
        code2: 'std::cout << "Range-for: for (const auto& x : vec)\\n";', out2: 'Range-for: for (const auto& x : vec)',
        mcq: ['Why write `for (const auto& item : items)` instead of `for (auto item : items)` for non-primitive containers?', ['Avoids copying every element on each iteration while preventing accidental mutation', 'Copies faster', 'Changes loop order', 'Only works on `int`'], 'Avoids copying every element on each iteration while preventing accidental mutation'],
        blank: ['Prefer pre-increment `___i` over post-increment `i++` for complex STL iterators because it avoids a temporary copy.', '++'],
        fix: ['Fix `factorial(int n)` so `res` starts at `1LL` instead of `0`.', 'long long factorial(int n) {\n    long long res = 0;\n    for (int i = 2; i <= n; ++i) res *= i;\n    return res;\n}\n', 'long long factorial(int n) {\n    long long res = 1;\n    for (int i = 2; i <= n; ++i) res *= i;\n    return res;\n}\n', '120 for 5', ['long long res = 1']],
        write: ['Write `int countDigits(long long n)` counting decimal digits (return `1` when `n == 0`).', 'int countDigits(long long n) {\n    \n}\n', 'int countDigits(long long n) {\n    if (n == 0) return 1;\n    if (n < 0) n = -n;\n    int c = 0;\n    while (n > 0) { n /= 10; ++c; }\n    return c;\n}\n', 'Digit counter', ['while (n > 0)', 'n /= 10']]
      },
      { id: '2.4', title: 'break, continue & Loop Invariants', slug: 'cpp_break_continue', concept: 'cpp_break_continue',
        code1: 'std::cout << "break exits innermost loop\\n";', out1: 'break exits innermost loop',
        code2: 'std::cout << "continue jumps to next iteration\\n";', out2: 'continue jumps to next iteration',
        mcq: ['In nested loops, which loop does `break;` exit?', ['Only the innermost enclosing loop (use a flag or helper `return` to exit outer loops)', 'All loops in the function', 'The whole program', 'None'], 'Only the innermost enclosing loop (use a flag or helper `return` to exit outer loops)'],
        blank: ['Skip the rest of the current loop body and proceed to the next iteration with `___;`.', 'continue'],
        fix: ['Fix `sumEvens(int n)` using `continue` to skip odd numbers.', 'int sumEvens(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; ++i) s += i;\n    return s;\n}\n', 'int sumEvens(int n) {\n    int s = 0;\n    for (int i = 1; i <= n; ++i) { if (i % 2 != 0) continue; s += i; }\n    return s;\n}\n', 'Sum of evens 1..n', ['continue', 's += i']],
        write: ['Write `int firstMultiple(int start, int k)` returning the first integer `>= start` divisible by `k` (`k > 0`).', 'int firstMultiple(int start, int k) {\n    \n}\n', 'int firstMultiple(int start, int k) {\n    for (int x = start; ; ++x) {\n        if (x % k == 0) return x;\n    }\n}\n', 'First multiple >= start', ['x % k == 0', 'return x']]
      },
      { id: '2.5', title: 'Nested Loops & Pattern Algorithms', slug: 'cpp_nested_loops_patterns', concept: 'cpp_nested_loops',
        code1: 'std::cout << "O(N^2) nested grid\\n";', out1: 'O(N^2) nested grid',
        code2: 'std::cout << "GCD via Euclidean algorithm: O(log min(a,b))\\n";', out2: 'GCD via Euclidean algorithm: O(log min(a,b))',
        mcq: ['What is the time complexity of checking if an `int n` is prime by testing divisors up to `sqrt(n)`?', ['O(sqrt(n))', 'O(n)', 'O(n^2)', 'O(1)'], 'O(sqrt(n))'],
        blank: ['Test primality in `O(sqrt(n))` by looping `for (long long d = 2; d * d ___ n; ++d)`.', '<='],
        fix: ['Fix `isPrime(long long n)` so `n <= 1` returns `false`.', 'bool isPrime(long long n) {\n    for (long long d = 2; d * d <= n; ++d) if (n % d == 0) return false;\n    return true;\n}\n', 'bool isPrime(long long n) {\n    if (n <= 1) return false;\n    for (long long d = 2; d * d <= n; ++d) if (n % d == 0) return false;\n    return true;\n}\n', 'O(sqrt(n)) prime check', ['n <= 1', 'd * d <= n']],
        write: ['Write `long long gcd(long long a, long long b)` using Euclidean division.', 'long long gcd(long long a, long long b) {\n    \n}\n', 'long long gcd(long long a, long long b) {\n    while (b != 0) { long long r = a % b; a = b; b = r; }\n    return a;\n}\n', 'Euclidean GCD', ['while (b != 0)', 'a % b']]
      }
    ]
  },
  {
    unitNum: 3, title: 'Functions, References, Overloading & Recursion',
    lessons: [
      { id: '3.1', title: 'Declarations, Definitions & Pass-by-Reference', slug: 'cpp_functions_refs', concept: 'cpp_functions',
        code1: 'std::cout << "void swapInts(int& a, int& b)\\n";', out1: 'void swapInts(int& a, int& b)',
        code2: 'std::cout << "const T& avoids copy\\n";', out2: 'const T& avoids copy',
        mcq: ['What is the difference between `void f(int x)` and `void f(int& x)`?', ['`int x` passes a copy (caller is unchanged); `int& x` passes an alias to the caller\'s variable', '`int& x` copies twice', '`int x` mutates caller', 'They are identical'], '`int x` passes a copy (caller is unchanged); `int& x` passes an alias to the caller\'s variable'],
        blank: ['Separate a function\'s prototype in a `.h` header from its ___ in a `.cpp` file to enable separate compilation.', 'definition'],
        fix: ['Fix `swapValues(int& a, int& b)` so it mutates the caller\'s variables by reference.', 'void swapValues(int a, int b) {\n    int tmp = a; a = b; b = tmp;\n}\n', 'void swapValues(int& a, int& b) {\n    int tmp = a; a = b; b = tmp;\n}\n', 'Pass-by-reference swap', ['int& a, int& b']],
        write: ['Write `void incrementBy(int& target, int delta)` adding `delta` to `target`.', 'void incrementBy(int& target, int delta) {\n    \n}\n', 'void incrementBy(int& target, int delta) {\n    target += delta;\n}\n', 'In-place reference update', ['int& target', 'target += delta']]
      },
      { id: '3.2', title: 'Function Overloading & Default Arguments', slug: 'cpp_overloading_defaults', concept: 'cpp_overloading',
        code1: 'std::cout << "Default args trail right-to-left\\n";', out1: 'Default args trail right-to-left',
        code2: 'std::cout << "Overload resolution at compile time\\n";', out2: 'Overload resolution at compile time',
        mcq: ['What causes an ambiguous overload error when calling `f(10)` with `void f(int x)` and `void f(int x, int y = 0)`?', ['Both overloads match a single `int` argument equally well, so the compiler cannot pick one', 'Default args are illegal in C++', '`10` is a `double`', 'Linker error'], 'Both overloads match a single `int` argument equally well, so the compiler cannot pick one'],
        blank: ['Default argument values in C++ must be placed on the ___ parameters in the parameter list.', 'trailing'],
        fix: ['Fix `powInt(int base, int exp = 2)` so `exp` defaults to `2`.', 'int powInt(int exp = 2, int base) {\n    return base;\n}\n', 'int powInt(int base, int exp = 2) {\n    int r = 1;\n    for (int i = 0; i < exp; ++i) r *= base;\n    return r;\n}\n', 'Trailing default arg', ['int base, int exp = 2']],
        write: ['Write overloaded `area(int side)` and `area(int w, int h)` returning `int`.', 'int area(int side) {\n    \n}\nint area(int w, int h) {\n    \n}\n', 'int area(int side) {\n    return side * side;\n}\nint area(int w, int h) {\n    return w * h;\n}\n', 'Overloaded area', ['area(int side)', 'area(int w, int h)']]
      },
      { id: '3.3', title: 'Recursion & Stack Frames', slug: 'cpp_recursion', concept: 'cpp_recursion',
        code1: 'std::cout << "Each recursive call pushes a stack frame\\n";', out1: 'Each recursive call pushes a stack frame',
        code2: 'std::cout << "Tail recursion can be optimized with -O2\\n";', out2: 'Tail recursion can be optimized with -O2',
        mcq: ['What happens if a C++ function recurses 10,000,000 levels deep without tail-call optimization?', ['Stack overflow (segmentation fault / crash) because thread stack size is bounded (typically 1–8 MB)', 'Heap auto-expands', 'It switches to `std::vector`', 'It returns `0`'], 'Stack overflow (segmentation fault / crash) because thread stack size is bounded (typically 1–8 MB)'],
        blank: ['Avoid exponential `O(2^n)` recomputation in recursive Fibonacci by using ___ or iterative DP.', 'memoization'],
        fix: ['Fix `sumToN(int n)` so `n <= 0` returns `0` cleanly.', 'int sumToN(int n) {\n    return n + sumToN(n - 1);\n}\n', 'int sumToN(int n) {\n    if (n <= 0) return 0;\n    return n + sumToN(n - 1);\n}\n', 'Base case n <= 0', ['if (n <= 0) return 0']],
        write: ['Write recursive `long long fastPow(long long base, long long exp)` in `O(log exp)` time.', 'long long fastPow(long long base, long long exp) {\n    \n}\n', 'long long fastPow(long long base, long long exp) {\n    if (exp == 0) return 1;\n    long long half = fastPow(base, exp / 2);\n    return (exp % 2 == 0) ? half * half : half * half * base;\n}\n', 'O(log exp) binary exponentiation', ['exp / 2', 'half * half']]
      },
      { id: '3.4', title: 'inline Functions & ODR (One Definition Rule)', slug: 'cpp_inline_odr', concept: 'cpp_inline',
        code1: 'std::cout << "inline allows header definitions across TUs\\n";', out1: 'inline allows header definitions across TUs',
        code2: 'std::cout << "constexpr implies inline\\n";', out2: 'constexpr implies inline',
        mcq: ['In modern C++, what is the primary guarantee of the `inline` keyword on a function in a `.h` header?', ['Permits multiple translation units to include the definition without violating the One Definition Rule (ODR) at link time', 'Forces CPU to inline every call', 'Disables stack frames', 'Makes functions `virtual`'], 'Permits multiple translation units to include the definition without violating the One Definition Rule (ODR) at link time'],
        blank: ['Every `constexpr` function in C++ is implicitly `___` so it can be defined in headers.', 'inline'],
        fix: ['Fix `maxInt` header helper by marking it `inline`.', 'int maxInt(int a, int b) { return a > b ? a : b; }\n', 'inline int maxInt(int a, int b) { return a > b ? a : b; }\n', 'ODR-safe inline helper', ['inline int maxInt']],
        write: ['Write `inline bool inRange(int x, int lo, int hi)` returning `x >= lo && x <= hi`.', 'inline bool inRange(int x, int lo, int hi) {\n    \n}\n', 'inline bool inRange(int x, int lo, int hi) {\n    return x >= lo && x <= hi;\n}\n', 'Inline bounds check', ['inline bool inRange', 'x >= lo && x <= hi']]
      },
      { id: '3.5', title: 'Function Pointers & std::function', slug: 'cpp_function_pointers', concept: 'cpp_fn_pointers',
        code1: 'std::cout << "int (*op)(int, int) = &add;\\n";', out1: 'int (*op)(int, int) = &add;',
        code2: 'std::cout << "std::function<int(int)> holds lambdas too\\n";', out2: 'std::function<int(int)> holds lambdas too',
        mcq: ['When is a template parameter `template <typename Fn>` faster than `std::function<int(int)>`?', ['Template parameters let the compiler inline the callable directly with zero heap allocation or type-erasure overhead', '`std::function` cannot take lambdas', 'Templates run at runtime', 'Function pointers are slower than virtual calls'], 'Template parameters let the compiler inline the callable directly with zero heap allocation or type-erasure overhead'],
        blank: ['Include `<___>` to use `std::function<R(Args...)>` in C++.', 'functional'],
        fix: ['Fix `applyOp(int a, int b, int (*fn)(int, int))` to invoke `fn(a, b)`.', 'int applyOp(int a, int b, int (*fn)(int, int)) {\n    return a + b;\n}\n', 'int applyOp(int a, int b, int (*fn)(int, int)) {\n    return fn(a, b);\n}\n', 'Invokes function pointer', ['return fn(a, b)']],
        write: ['Write `int applyTwice(int x, int (*fn)(int))` returning `fn(fn(x))`.', 'int applyTwice(int x, int (*fn)(int)) {\n    \n}\n', 'int applyTwice(int x, int (*fn)(int)) {\n    return fn(fn(x));\n}\n', 'Composed function pointer', ['fn(fn(x))']]
      }
    ]
  },
  {
    unitNum: 4, title: 'Arrays, std::array & std::string',
    lessons: [
      { id: '4.1', title: 'C-Style Arrays vs std::array', slug: 'cpp_arrays_std_array', concept: 'cpp_arrays',
        code1: 'std::cout << "std::array<int, 4> knows its .size()\\n";', out1: 'std::array<int, 4> knows its .size()',
        code2: 'std::cout << "C-arrays decay to pointers when passed\\n";', out2: 'C-arrays decay to pointers when passed',
        mcq: ['Why does `std::array<int, 5>` beat raw `int arr[5]` in modern C++?', ['`std::array` has zero overhead, does NOT silently decay to a pointer, knows `.size()`, and supports `.at()` bounds checking', '`std::array` allocates on the heap', '`int arr[5]` is slower', '`std::array` resizes dynamically'], '`std::array` has zero overhead, does NOT silently decay to a pointer, knows `.size()`, and supports `.at()` bounds checking'],
        blank: ['Include `<___>` to use `std::array<T, N>` in C++.', 'array'],
        fix: ['Fix `arraySum(const int* arr, std::size_t n)` guarding `arr == nullptr`.', 'int arraySum(const int* arr, std::size_t n) {\n    int s = 0;\n    for (std::size_t i = 0; i < n; ++i) s += arr[i];\n    return s;\n}\n', 'int arraySum(const int* arr, std::size_t n) {\n    if (!arr) return 0;\n    int s = 0;\n    for (std::size_t i = 0; i < n; ++i) s += arr[i];\n    return s;\n}\n', 'Null-safe C-array sum', ['if (!arr) return 0']],
        write: ['Write `int findMax(const std::vector<int>& v)` returning `0` if empty, else the maximum element.', 'int findMax(const std::vector<int>& v) {\n    \n}\n', 'int findMax(const std::vector<int>& v) {\n    if (v.empty()) return 0;\n    int mx = v[0];\n    for (std::size_t i = 1; i < v.size(); ++i) if (v[i] > mx) mx = v[i];\n    return mx;\n}\n', 'Vector max', ['v.empty()', 'v[i] > mx']]
      },
      { id: '4.2', title: 'Multidimensional Arrays & Row-Major Cache Locality', slug: 'cpp_2d_arrays_cache', concept: 'cpp_2d_arrays',
        code1: 'std::cout << "C++ stores 2D arrays in row-major order\\n";', out1: 'C++ stores 2D arrays in row-major order',
        code2: 'std::cout << "Row-by-row traversal hits CPU cache lines\\n";', out2: 'Row-by-row traversal hits CPU cache lines',
        mcq: ['Why is row-major traversal (`for r: for c: grid[r][c]`) dramatically faster than column-major traversal in C++?', ['Adjacent elements in a row sit contiguously in CPU L1 cache lines, maximizing spatial locality and hardware prefetching', 'Columns use heap pointers', 'Row loops skip bounds checks', 'C++ forbids column loops'], 'Adjacent elements in a row sit contiguously in CPU L1 cache lines, maximizing spatial locality and hardware prefetching'],
        blank: ['Flatten an `R x C` matrix into a single `std::vector<int>(R * C)` and index `(r, c)` as `r * C + ___`.', 'c'],
        fix: ['Fix `traceMatrix(const std::vector<std::vector<int>>& m)` summing `m[i][i]`.', 'int traceMatrix(const std::vector<std::vector<int>>& m) {\n    int s = 0;\n    for (std::size_t i = 0; i < m.size(); ++i) s += m[i][0];\n    return s;\n}\n', 'int traceMatrix(const std::vector<std::vector<int>>& m) {\n    int s = 0;\n    for (std::size_t i = 0; i < m.size(); ++i) if (i < m[i].size()) s += m[i][i];\n    return s;\n}\n', 'Main diagonal sum', ['m[i][i]']],
        write: ['Write `long long sumGrid(const std::vector<std::vector<int>>& g)` iterating row-by-row.', 'long long sumGrid(const std::vector<std::vector<int>>& g) {\n    \n}\n', 'long long sumGrid(const std::vector<std::vector<int>>& g) {\n    long long s = 0;\n    for (const auto& row : g) for (int x : row) s += x;\n    return s;\n}\n', 'Row-major 2D sum', ['const auto& row', 's += x']]
      },
      { id: '4.3', title: 'C-Strings vs std::string & SSO', slug: 'cpp_cstrings_std_string', concept: 'cpp_strings',
        code1: 'std::string s = "C++";\nstd::cout << s.size() << "\\n";', out1: '3',
        code2: 'std::cout << "SSO stores short strings without heap alloc\\n";', out2: 'SSO stores short strings without heap alloc',
        mcq: ['What is Small String Optimization (SSO) in `std::string`?', ['Short strings (typically <= 15–22 bytes) are stored inline inside the `std::string` object itself with zero heap allocation', 'Strings are compressed with gzip', 'C-strings are converted to `int`', 'SSO disables `push_back`'], 'Short strings (typically <= 15–22 bytes) are stored inline inside the `std::string` object itself with zero heap allocation'],
        blank: ['Every valid C-style `const char*` string must end with the null terminator character `\'___\'`.', '\\0'],
        fix: ['Fix `startsWithPrefix(const std::string& s, const std::string& p)` checking `s.size() >= p.size()`.', 'bool startsWithPrefix(const std::string& s, const std::string& p) {\n    return s.compare(0, p.size(), p) == 0;\n}\n', 'bool startsWithPrefix(const std::string& s, const std::string& p) {\n    return s.size() >= p.size() && s.compare(0, p.size(), p) == 0;\n}\n', 'Bounds-safe prefix check', ['s.size() >= p.size()']],
        write: ['Write `bool isPalindrome(const std::string& s)` using two pointers in `O(n)` time and `O(1)` space.', 'bool isPalindrome(const std::string& s) {\n    \n}\n', 'bool isPalindrome(const std::string& s) {\n    std::size_t l = 0, r = s.size();\n    while (l < r) { if (s[l++] != s[--r]) return false; }\n    return true;\n}\n', 'O(1)-space palindrome', ['while (l < r)', 's[l++] != s[--r]']]
      },
      { id: '4.4', title: 'String Manipulation & Parsing', slug: 'cpp_string_manipulation', concept: 'cpp_string_ops',
        code1: 'std::cout << "s.find(sub) == std::string::npos when missing\\n";', out1: 's.find(sub) == std::string::npos when missing',
        code2: 'std::cout << "reserve() avoids reallocations\\n";', out2: 'reserve() avoids reallocations',
        mcq: ['What does `str.find("xyz")` return when `"xyz"` is NOT found in `std::string str`?', ['`std::string::npos`', '`-1` as `int`', '`nullptr`', 'Throws `out_of_range`'], '`std::string::npos`'],
        blank: ['Pre-allocate capacity on a `std::string` or `std::vector` before appending in a loop using `.____(n)`.', 'reserve'],
        fix: ['Fix `containsSub(const std::string& s, const std::string& sub)` checking `!= std::string::npos`.', 'bool containsSub(const std::string& s, const std::string& sub) {\n    return s.find(sub) > 0;\n}\n', 'bool containsSub(const std::string& s, const std::string& sub) {\n    return s.find(sub) != std::string::npos;\n}\n', 'Checks std::string::npos', ['!= std::string::npos']],
        write: ['Write `int countChar(const std::string& s, char target)` returning occurrences of `target`.', 'int countChar(const std::string& s, char target) {\n    \n}\n', 'int countChar(const std::string& s, char target) {\n    int c = 0;\n    for (char ch : s) if (ch == target) ++c;\n    return c;\n}\n', 'Character frequency', ['for (char ch : s)', 'ch == target']]
      },
      { id: '4.5', title: 'Searching & Sorting with <algorithm>', slug: 'cpp_searching_sorting', concept: 'cpp_algo_basics',
        code1: 'std::cout << "std::sort runs in O(n log n) Introsort\\n";', out1: 'std::sort runs in O(n log n) Introsort',
        code2: 'std::cout << "std::binary_search requires sorted range\\n";', out2: 'std::binary_search requires sorted range',
        mcq: ['What algorithm does `std::sort` typically use under the hood to guarantee `O(n log n)` worst-case time?', ['Introsort (QuickSort + HeapSort fallback + InsertionSort for small partitions)', 'BubbleSort', 'SelectionSort', 'CountingSort'], 'Introsort (QuickSort + HeapSort fallback + InsertionSort for small partitions)'],
        blank: ['Sort a `std::vector<int> v` in ascending order using `std::___(v.begin(), v.end())`.', 'sort'],
        fix: ['Fix `sortDescending(std::vector<int>& v)` using `std::greater<int>{}`.', 'void sortDescending(std::vector<int>& v) {\n    std::sort(v.begin(), v.end());\n}\n', 'void sortDescending(std::vector<int>& v) {\n    std::sort(v.begin(), v.end(), std::greater<int>{});\n}\n', 'Descending std::sort', ['std::greater<int>']],
        write: ['Write `bool containsSorted(const std::vector<int>& v, int target)` using `std::binary_search`.', 'bool containsSorted(const std::vector<int>& v, int target) {\n    \n}\n', 'bool containsSorted(const std::vector<int>& v, int target) {\n    return std::binary_search(v.begin(), v.end(), target);\n}\n', 'O(log n) binary_search', ['std::binary_search', 'v.begin(), v.end()']]
      }
    ]
  },
  {
    unitNum: 5, title: 'Pointers, References, Stack vs Heap & Undefined Behavior',
    lessons: [
      { id: '5.1', title: 'Memory Addresses, Pointers & Dereferencing', slug: 'cpp_pointers_addresses', concept: 'cpp_pointers',
        code1: 'int x = 42; int* p = &x;\nstd::cout << *p << "\\n";', out1: '42',
        code2: 'std::cout << "Always initialize pointers to nullptr\\n";', out2: 'Always initialize pointers to nullptr',
        mcq: ['What happens if you dereference a `nullptr` pointer (`*p`) in C++?', ['Undefined Behavior (typically an immediate segmentation fault / crash)', 'Returns `0`', 'Throws `NullPointerException`', 'Allocates memory'], 'Undefined Behavior (typically an immediate segmentation fault / crash)'],
        blank: ['Use the type-safe null pointer literal `___` instead of `NULL` or `0` in modern C++.', 'nullptr'],
        fix: ['Fix `readPtrOrZero(const int* p)` so `nullptr` is guarded before dereferencing.', 'int readPtrOrZero(const int* p) {\n    return *p;\n}\n', 'int readPtrOrZero(const int* p) {\n    return p ? *p : 0;\n}\n', 'Null-safe dereference', ['p ? *p : 0']],
        write: ['Write `void addIfNotNull(int* p, int delta)` adding `delta` to `*p` only when `p != nullptr`.', 'void addIfNotNull(int* p, int delta) {\n    \n}\n', 'void addIfNotNull(int* p, int delta) {\n    if (p != nullptr) *p += delta;\n}\n', 'Safe pointer mutation', ['p != nullptr', '*p += delta']]
      },
      { id: '5.2', title: 'Pointer Arithmetic & Contiguous Buffers', slug: 'cpp_pointer_arithmetic', concept: 'cpp_ptr_arith',
        code1: 'std::cout << "p + 1 advances by sizeof(*p) bytes\\n";', out1: 'p + 1 advances by sizeof(*p) bytes',
        code2: 'std::cout << "Pointer past-the-end is valid to form, UB to dereference\\n";', out2: 'Pointer past-the-end is valid to form, UB to dereference',
        mcq: ['If `int* p` holds address `0x1000` and `sizeof(int) == 4`, what address does `p + 3` hold?', ['`0x100C` (`0x1000 + 3 * 4` bytes)', '`0x1003`', '`0x1004`', 'Compile error'], '`0x100C` (`0x1000 + 3 * 4` bytes)'],
        blank: ['Compute the number of elements between `end` and `begin` pointers in the same array as `end ___ begin`.', '-'],
        fix: ['Fix `sumSpan(const int* begin, const int* end)` iterating safely while `p < end`.', 'int sumSpan(const int* begin, const int* end) {\n    int s = 0;\n    for (const int* p = begin; p <= end; ++p) s += *p;\n    return s;\n}\n', 'int sumSpan(const int* begin, const int* end) {\n    int s = 0;\n    for (const int* p = begin; p < end; ++p) s += *p;\n    return s;\n}\n', 'Half-open [begin, end) loop', ['p < end']],
        write: ['Write `std::ptrdiff_t countElements(const int* begin, const int* end)` returning `end - begin`.', 'std::ptrdiff_t countElements(const int* begin, const int* end) {\n    \n}\n', 'std::ptrdiff_t countElements(const int* begin, const int* end) {\n    return end - begin;\n}\n', 'Pointer distance', ['end - begin']]
      },
      { id: '5.3', title: 'References vs Pointers', slug: 'cpp_references_vs_pointers', concept: 'cpp_references',
        code1: 'std::cout << "References cannot be null or reseated\\n";', out1: 'References cannot be null or reseated',
        code2: 'std::cout << "Never return a reference to a local stack variable\\n";', out2: 'Never return a reference to a local stack variable',
        mcq: ['What happens if a function returns `int&` bound to a local variable `int x = 5;` declared inside that function?', ['Dangling reference (Undefined Behavior), because `x` is destroyed when the stack frame pops', 'C++ extends `x` onto the heap', 'Returns a copy', 'Fails to link'], 'Dangling reference (Undefined Behavior), because `x` is destroyed when the stack frame pops'],
        blank: ['Use a ___ when a parameter is optional (can be `nullptr`), and a reference when it must always refer to an object.', 'pointer'],
        fix: ['Fix `pickLarger(int& a, int& b)` returning a reference to the larger int.', 'int pickLarger(int& a, int& b) {\n    return a > b ? a : b;\n}\n', 'int& pickLarger(int& a, int& b) {\n    return a > b ? a : b;\n}\n', 'Returns int&', ['int& pickLarger']],
        write: ['Write `const int& maxRef(const int& a, const int& b)` returning `a > b ? a : b`.', 'const int& maxRef(const int& a, const int& b) {\n    \n}\n', 'const int& maxRef(const int& a, const int& b) {\n    return a > b ? a : b;\n}\n', 'Const reference return', ['const int& maxRef', 'a > b ? a : b']]
      },
      { id: '5.4', title: 'Stack vs Heap & Dynamic Allocation (new/delete)', slug: 'cpp_stack_heap_new_delete', concept: 'cpp_stack_heap',
        code1: 'std::cout << "Stack: LIFO automatic, fast; Heap: dynamic lifetime\\n";', out1: 'Stack: LIFO automatic, fast; Heap: dynamic lifetime',
        code2: 'std::cout << "new[] must pair with delete[]\\n";', out2: 'new[] must pair with delete[]',
        mcq: ['What occurs if you allocate `int* arr = new int[100];` and later call `delete arr;` instead of `delete[] arr;`?', ['Undefined Behavior (heap corruption / destructor mismatch)', 'C++ automatically calls `delete[]`', 'Frees only index 0 safely', 'Throws `std::bad_alloc`'], 'Undefined Behavior (heap corruption / destructor mismatch)'],
        blank: ['Every manual `new` must pair with `delete`, and every `new[]` must pair with `___`.', 'delete[]'],
        fix: ['Fix `allocAndSum(int a, int b)` so it deletes the heap int before returning (no leak).', 'int allocAndSum(int a, int b) {\n    int* p = new int(a + b);\n    return *p;\n}\n', 'int allocAndSum(int a, int b) {\n    int* p = new int(a + b);\n    int res = *p;\n    delete p;\n    return res;\n}\n', 'Deletes heap allocation', ['delete p']],
        write: ['Write `void safeDelete(int*& p)` deleting `p` and setting `p = nullptr` to prevent dangling pointers.', 'void safeDelete(int*& p) {\n    \n}\n', 'void safeDelete(int*& p) {\n    delete p;\n    p = nullptr;\n}\n', 'Zeroes pointer after delete', ['delete p;', 'p = nullptr;']]
      },
      { id: '5.5', title: 'Memory Leaks, Dangling Pointers & Undefined Behavior', slug: 'cpp_leaks_dangling_ub', concept: 'cpp_ub',
        code1: 'std::cout << "Use-after-free is Undefined Behavior\\n";', out1: 'Use-after-free is Undefined Behavior',
        code2: 'std::cout << "AddressSanitizer catches leaks and UAF\\n";', out2: 'AddressSanitizer catches leaks and UAF',
        mcq: ['What is a "use-after-free" bug?', ['Reading or writing through a pointer after `delete` has already freed its heap memory', 'Allocating 0 bytes', 'Calling `std::vector::clear()`', 'Using `const`'], 'Reading or writing through a pointer after `delete` has already freed its heap memory'],
        blank: ['Compile with `-fsanitize=___,undefined` during testing to detect memory leaks, out-of-bounds, and use-after-free.', 'address'],
        fix: ['Fix `readAfterCheck(const int* p, bool freed)` returning `0` if `freed` or `p == nullptr`.', 'int readAfterCheck(const int* p, bool freed) {\n    return *p;\n}\n', 'int readAfterCheck(const int* p, bool freed) {\n    if (freed || p == nullptr) return 0;\n    return *p;\n}\n', 'Guards freed pointer', ['freed || p == nullptr']],
        write: ['Write `bool isAligned(std::uintptr_t addr, std::size_t align)` returning `(addr % align) == 0`.', 'bool isAligned(std::uintptr_t addr, std::size_t align) {\n    \n}\n', 'bool isAligned(std::uintptr_t addr, std::size_t align) {\n    return align > 0 && (addr % align) == 0;\n}\n', 'Memory alignment check', ['(addr % align) == 0']]
      }
    ]
  },
  {
    unitNum: 6, title: 'RAII, Ownership & Smart Pointers',
    lessons: [
      { id: '6.1', title: 'RAII (Resource Acquisition Is Initialization)', slug: 'cpp_raii', concept: 'cpp_raii',
        code1: 'std::cout << "RAII ties resource lifetime to object scope\\n";', out1: 'RAII ties resource lifetime to object scope',
        code2: 'std::cout << "Destructors run even on exceptions\\n";', out2: 'Destructors run even on exceptions',
        mcq: ['Why is RAII superior to manual `open()` / `close()` or `new` / `delete` pairs in C++?', ['Destructors are guaranteed by the language to run on every exit path—including early returns and thrown exceptions', 'RAII uses a garbage collector', 'RAII disables exceptions', 'RAII allocates on the stack only'], 'Destructors are guaranteed by the language to run on every exit path—including early returns and thrown exceptions'],
        blank: ['In RAII, resources are acquired in the ___ and deterministically released in the destructor.', 'constructor'],
        fix: ['Fix `ScopeFlag` RAII guard so its destructor resets `flag` to `false`.', 'struct ScopeFlag {\n    bool& flag;\n    ScopeFlag(bool& f) : flag(f) { flag = true; }\n};\n', 'struct ScopeFlag {\n    bool& flag;\n    ScopeFlag(bool& f) : flag(f) { flag = true; }\n    ~ScopeFlag() { flag = false; }\n};\n', 'RAII destructor cleanup', ['~ScopeFlag()', 'flag = false']],
        write: ['Write `struct IntGuard` holding `int* ptr;` that `delete ptr;` in `~IntGuard()`.', 'struct IntGuard {\n    \n};\n', 'struct IntGuard {\n    int* ptr;\n    explicit IntGuard(int* p) : ptr(p) {}\n    ~IntGuard() { delete ptr; }\n};\n', 'RAII pointer wrapper', ['~IntGuard()', 'delete ptr']]
      },
      { id: '6.2', title: 'std::unique_ptr & Exclusive Ownership', slug: 'cpp_unique_ptr', concept: 'cpp_unique_ptr',
        code1: 'std::cout << "std::make_unique<T>(args...)\\n";', out1: 'std::make_unique<T>(args...)',
        code2: 'std::cout << "unique_ptr is move-only, zero overhead\\n";', out2: 'unique_ptr is move-only, zero overhead',
        mcq: ['Why can you NOT copy a `std::unique_ptr<T>` (`auto b = a;`)?', ['`unique_ptr` enforces single exclusive ownership; copying would create two owners and cause a double-delete', '`unique_ptr` is `const`', 'C++ forbids copying templates', 'It uses `shared_ptr`'], '`unique_ptr` enforces single exclusive ownership; copying would create two owners and cause a double-delete'],
        blank: ['Transfer ownership of a `std::unique_ptr` `p` into a function or container using `std::___(p)`.', 'move'],
        fix: ['Fix `makeBoxedInt(int v)` using `std::make_unique<int>(v)`.', 'std::unique_ptr<int> makeBoxedInt(int v) {\n    return nullptr;\n}\n', 'std::unique_ptr<int> makeBoxedInt(int v) {\n    return std::make_unique<int>(v);\n}\n', 'Uses std::make_unique', ['std::make_unique<int>(v)']],
        write: ['Write `int readUniqueOrZero(const std::unique_ptr<int>& p)` returning `p ? *p : 0`.', 'int readUniqueOrZero(const std::unique_ptr<int>& p) {\n    \n}\n', 'int readUniqueOrZero(const std::unique_ptr<int>& p) {\n    return p ? *p : 0;\n}\n', 'Non-owning const unique_ptr& borrow', ['const std::unique_ptr<int>&', 'p ? *p : 0']]
      },
      { id: '6.3', title: 'std::shared_ptr & Reference Counting', slug: 'cpp_shared_ptr', concept: 'cpp_shared_ptr',
        code1: 'std::cout << "std::make_shared allocates object + control block together\\n";', out1: 'std::make_shared allocates object + control block together',
        code2: 'std::cout << "Atomic refcount in control block\\n";', out2: 'Atomic refcount in control block',
        mcq: ['Why is `std::make_shared<T>(...)` preferred over `std::shared_ptr<T>(new T(...))`?', ['Performs a single combined heap allocation for both `T` and the reference-counting control block, improving cache locality and exception safety', 'It avoids reference counting', 'It converts to `unique_ptr`', 'It disables destructors'], 'Performs a single combined heap allocation for both `T` and the reference-counting control block, improving cache locality and exception safety'],
        blank: ['Check how many `shared_ptr` owners currently share an object via `sp.___()`.', 'use_count'],
        fix: ['Fix `createSharedVal(int v)` using `std::make_shared<int>(v)`.', 'std::shared_ptr<int> createSharedVal(int v) {\n    return std::shared_ptr<int>();\n}\n', 'std::shared_ptr<int> createSharedVal(int v) {\n    return std::make_shared<int>(v);\n}\n', 'Uses std::make_shared', ['std::make_shared<int>(v)']],
        write: ['Write `long sharedOwners(const std::shared_ptr<int>& p)` returning `p.use_count()`.', 'long sharedOwners(const std::shared_ptr<int>& p) {\n    \n}\n', 'long sharedOwners(const std::shared_ptr<int>& p) {\n    return p.use_count();\n}\n', 'Queries use_count()', ['p.use_count()']]
      },
      { id: '6.4', title: 'std::weak_ptr & Breaking Reference Cycles', slug: 'cpp_weak_ptr', concept: 'cpp_weak_ptr',
        code1: 'std::cout << "weak_ptr breaks A <-> B shared_ptr leaks\\n";', out1: 'weak_ptr breaks A <-> B shared_ptr leaks',
        code2: 'std::cout << "if (auto sp = wp.lock()) { ... }\\n";', out2: 'if (auto sp = wp.lock()) { ... }',
        mcq: ['How do you safely access the object observed by a `std::weak_ptr<T> wp`?', ['Call `if (auto sp = wp.lock())` to atomically promote it to a temporary `shared_ptr` if still alive', 'Dereference `*wp` directly', 'Cast `wp` to `T*`', 'Call `wp.get()`'], 'Call `if (auto sp = wp.lock())` to atomically promote it to a temporary `shared_ptr` if still alive'],
        blank: ['Atomically check liveness and obtain a `shared_ptr` from a `weak_ptr` using `wp.___()`.', 'lock'],
        fix: ['Fix `readWeakOr(const std::weak_ptr<int>& wp, int fallback)` using `.lock()`.', 'int readWeakOr(const std::weak_ptr<int>& wp, int fallback) {\n    return fallback;\n}\n', 'int readWeakOr(const std::weak_ptr<int>& wp, int fallback) {\n    if (auto sp = wp.lock()) return *sp;\n    return fallback;\n}\n', 'Safe weak_ptr::lock()', ['wp.lock()']],
        write: ['Write `bool isExpired(const std::weak_ptr<int>& wp)` returning `wp.expired()`.', 'bool isExpired(const std::weak_ptr<int>& wp) {\n    \n}\n', 'bool isExpired(const std::weak_ptr<int>& wp) {\n    return wp.expired();\n}\n', 'Checks weak_ptr::expired()', ['wp.expired()']]
      },
      { id: '6.5', title: 'Ownership & Lifetime Guidelines', slug: 'cpp_ownership_lifetime', concept: 'cpp_ownership',
        code1: 'std::cout << "Borrow with T& / const T& / T*, own with unique_ptr/value\\n";', out1: 'Borrow with T& / const T& / T*, own with unique_ptr/value',
        code2: 'std::cout << "Rule of Zero: let STL/smart pointers manage resources\\n";', out2: 'Rule of Zero: let STL/smart pointers manage resources',
        mcq: ['In modern C++, what should a function parameter look like if it only reads an object without taking ownership?', ['`const T&` (or `T*` if nullable), never `std::unique_ptr<T>` by value unless transferring ownership', '`std::shared_ptr<T>` always', '`void*`', '`T**`'], '`const T&` (or `T*` if nullable), never `std::unique_ptr<T>` by value unless transferring ownership'],
        blank: ['Prefer storing objects by value or `std::___` before reaching for `shared_ptr`.', 'unique_ptr'],
        fix: ['Fix `Node` parent pointer to `std::weak_ptr<Node>` to prevent a parent/child cycle.', 'struct Node {\n    std::shared_ptr<Node> child;\n    std::shared_ptr<Node> parent;\n};\n', 'struct Node {\n    std::shared_ptr<Node> child;\n    std::weak_ptr<Node> parent;\n};\n', 'Cycle-free tree pointers', ['std::weak_ptr<Node> parent']],
        write: ['Write `int borrowSum(const int& a, const int* b)` returning `a + (b ? *b : 0)`.', 'int borrowSum(const int& a, const int* b) {\n    \n}\n', 'int borrowSum(const int& a, const int* b) {\n    return a + (b ? *b : 0);\n}\n', 'Non-owning borrow params', ['b ? *b : 0']]
      }
    ]
  },
  {
    unitNum: 7, title: 'Object-Oriented C++: Classes, Destructors & Rule of 0/3/5',
    lessons: [
      { id: '7.1', title: 'Classes, Structs & Access Specifiers', slug: 'cpp_classes_structs', concept: 'cpp_classes',
        code1: 'std::cout << "struct defaults public; class defaults private\\n";', out1: 'struct defaults public; class defaults private',
        code2: 'std::cout << "const member methods promise not to mutate *this\\n";', out2: 'const member methods promise not to mutate *this',
        mcq: ['What is the ONLY technical difference between `struct` and `class` in C++?', ['Default member and base-class visibility (`public` for `struct`, `private` for `class`)', '`struct` cannot have methods', '`class` cannot be on the stack', '`struct` has no constructors'], 'Default member and base-class visibility (`public` for `struct`, `private` for `class`)'],
        blank: ['Mark getter methods that do not modify member state with `___` after the parameter list (`int get() const`).', 'const'],
        fix: ['Fix `Counter::get() const` so it can be called on `const Counter&`.', 'class Counter {\n    int n = 0;\npublic:\n    void inc() { ++n; }\n    int get() { return n; }\n};\n', 'class Counter {\n    int n = 0;\npublic:\n    void inc() { ++n; }\n    int get() const { return n; }\n};\n', 'const-qualified getter', ['int get() const']],
        write: ['Write `class Point` with `private: int x_, y_;` and `public: Point(int x, int y) : x_(x), y_(y) {}` + `int manhattan() const`.', 'class Point {\n    \n};\n', 'class Point {\n    int x_, y_;\npublic:\n    Point(int x, int y) : x_(x), y_(y) {}\n    int manhattan() const { return (x_ < 0 ? -x_ : x_) + (y_ < 0 ? -y_ : y_); }\n};\n', 'Member initializer list + const method', [': x_(x), y_(y)', 'manhattan() const']]
      },
      { id: '7.2', title: 'Constructors, Member Initializer Lists & explicit', slug: 'cpp_constructors_explicit', concept: 'cpp_constructors',
        code1: 'std::cout << "Member initializer lists initialize directly (no default+assign)\\n";', out1: 'Member initializer lists initialize directly (no default+assign)',
        code2: 'std::cout << "explicit prevents accidental implicit conversions\\n";', out2: 'explicit prevents accidental implicit conversions',
        mcq: ['Why mark single-argument constructors `explicit` (e.g. `explicit Buffer(std::size_t size)`)?', ['Prevents the compiler from silently converting an `int` into a temporary `Buffer` when passing arguments', 'Makes constructors faster', 'Disables destructors', 'Required for `struct`'], 'Prevents the compiler from silently converting an `int` into a temporary `Buffer` when passing arguments'],
        blank: ['Members in a constructor initializer list are always initialized in their ___ order in the class, not the list order.', 'declaration'],
        fix: ['Fix `Account` constructor to use `explicit` and a member initializer list.', 'class Account {\n    double bal;\npublic:\n    Account(double b) { bal = b; }\n};\n', 'class Account {\n    double bal;\npublic:\n    explicit Account(double b) : bal(b) {}\n    double balance() const { return bal; }\n};\n', 'explicit + initializer list', ['explicit Account', ': bal(b)']],
        write: ['Write `class Range` with `int lo, hi;` initialized via `Range(int l, int h) : lo(l), hi(h) {}` and `int width() const`.', 'class Range {\n    \n};\n', 'class Range {\n    int lo, hi;\npublic:\n    Range(int l, int h) : lo(l), hi(h) {}\n    int width() const { return hi >= lo ? (hi - lo) : 0; }\n};\n', 'Range class', [': lo(l), hi(h)', 'width() const']]
      },
      { id: '7.3', title: 'Destructors & Rule of Zero / Three / Five', slug: 'cpp_destructors_rule_of_5', concept: 'cpp_rule_of_5',
        code1: 'std::cout << "Rule of Zero: use std::vector/unique_ptr, write 0 special members\\n";', out1: 'Rule of Zero: use std::vector/unique_ptr, write 0 special members',
        code2: 'std::cout << "Rule of Five: ~T, copy ctor, copy=, move ctor, move=\\n";', out2: 'Rule of Five: ~T, copy ctor, copy=, move ctor, move=',
        mcq: ['What happens if a class owns a raw `int* data` and defines a `~MyClass()` destructor, but forgets to define/delete copy constructor and `operator=`?', ['The default shallow copy duplicates the raw pointer, causing a double-free crash when both objects destruct', 'C++ deep-copies `data` automatically', 'Copying fails to compile', 'Destructor runs once'], 'The default shallow copy duplicates the raw pointer, causing a double-free crash when both objects destruct'],
        blank: ['Disable copying on a resource-owning class by writing `MyClass(const MyClass&) = ___;`.', 'delete'],
        fix: ['Fix `NonCopyableBuf` by deleting copy constructor and copy assignment.', 'class NonCopyableBuf {\n    int* p;\npublic:\n    explicit NonCopyableBuf(int v) : p(new int(v)) {}\n    ~NonCopyableBuf() { delete p; }\n};\n', 'class NonCopyableBuf {\n    int* p;\npublic:\n    explicit NonCopyableBuf(int v) : p(new int(v)) {}\n    NonCopyableBuf(const NonCopyableBuf&) = delete;\n    NonCopyableBuf& operator=(const NonCopyableBuf&) = delete;\n    ~NonCopyableBuf() { delete p; }\n};\n', 'Prevents double-free via = delete', ['= delete']],
        write: ['Write a Rule-of-Zero `class IntBag` wrapping `std::vector<int> data_;` with `void add(int x)` and `std::size_t size() const`.', 'class IntBag {\n    \n};\n', 'class IntBag {\n    std::vector<int> data_;\npublic:\n    void add(int x) { data_.push_back(x); }\n    std::size_t size() const { return data_.size(); }\n};\n', 'Rule of Zero wrapper', ['std::vector<int> data_', 'size() const']]
      },
      { id: '7.4', title: 'Encapsulation & Invariant Enforcement', slug: 'cpp_encapsulation', concept: 'cpp_encapsulation',
        code1: 'std::cout << "Private data + public validated interface\\n";', out1: 'Private data + public validated interface',
        code2: 'std::cout << "Invariants hold after every public call\\n";', out2: 'Invariants hold after every public call',
        mcq: ['How does encapsulation help maintain class invariants in C++?', ['Making data `private` guarantees all state transitions go through validated constructors and member functions', 'It makes structs faster', 'It disables `const`', 'It removes constructors'], 'Making data `private` guarantees all state transitions go through validated constructors and member functions'],
        blank: ['Grant a non-member operator (like `operator<<`) access to private fields using the `___` keyword inside the class.', 'friend'],
        fix: ['Fix `Wallet::withdraw(int cents)` so balance never goes negative.', 'class Wallet {\n    int cents_ = 0;\npublic:\n    explicit Wallet(int c) : cents_(c > 0 ? c : 0) {}\n    bool withdraw(int c) { cents_ -= c; return true; }\n};\n', 'class Wallet {\n    int cents_ = 0;\npublic:\n    explicit Wallet(int c) : cents_(c > 0 ? c : 0) {}\n    bool withdraw(int c) { if (c <= 0 || c > cents_) return false; cents_ -= c; return true; }\n    int balance() const { return cents_; }\n};\n', 'Protects balance >= 0', ['c > cents_', 'return false']],
        write: ['Write `class BoundedCounter` with `int val_ = 0, max_;` where `inc()` increments only if `val_ < max_`.', 'class BoundedCounter {\n    \n};\n', 'class BoundedCounter {\n    int val_ = 0;\n    int max_;\npublic:\n    explicit BoundedCounter(int maxVal) : max_(maxVal > 0 ? maxVal : 0) {}\n    void inc() { if (val_ < max_) ++val_; }\n    int value() const { return val_; }\n};\n', 'Bounded invariant', ['val_ < max_', '++val_']]
      },
      { id: '7.5', title: 'Static Members & Object Composition', slug: 'cpp_static_composition', concept: 'cpp_composition',
        code1: 'std::cout << "inline static int count = 0; (C++17)\\n";', out1: 'inline static int count = 0; (C++17)',
        code2: 'std::cout << "Composition embeds members by value\\n";', out2: 'Composition embeds members by value',
        mcq: ['Why is embedding member objects by value (`class Car { Engine eng_; };`) idiomatic in C++?', ['Zero pointer indirection, better cache locality, and automatic construction/destruction in deterministic order', 'Members must be pointers', 'C++ forbids `new` in classes', 'It enables multiple inheritance'], 'Zero pointer indirection, better cache locality, and automatic construction/destruction in deterministic order'],
        blank: ['Define a static class variable directly inside a C++17 class without an out-of-line `.cpp` definition using `___ static`.', 'inline'],
        fix: ['Fix `IdGen::next()` as a `static` counter method.', 'struct IdGen {\n    int next() { static int id = 0; return ++id; }\n};\n', 'struct IdGen {\n    static int next() { static int id = 0; return ++id; }\n};\n', 'Static class method', ['static int next()']],
        write: ['Write `struct Engine { int hp; };` and `class Car { Engine eng_; public: explicit Car(int hp) : eng_{hp} {} int horsepower() const { return eng_.hp; } };`.', 'struct Engine { int hp; };\nclass Car {\n    \n};\n', 'struct Engine { int hp; };\nclass Car {\n    Engine eng_;\npublic:\n    explicit Car(int hp) : eng_{hp} {}\n    int horsepower() const { return eng_.hp; }\n};\n', 'Value composition', ['Engine eng_', 'horsepower() const']]
      }
    ]
  },
  {
    unitNum: 8, title: 'Inheritance, Polymorphism, Virtual Tables & Operators',
    lessons: [
      { id: '8.1', title: 'Inheritance, Virtual Functions & vtable', slug: 'cpp_inheritance_virtual', concept: 'cpp_virtual',
        code1: 'std::cout << "virtual enables dynamic dispatch via vptr/vtable\\n";', out1: 'virtual enables dynamic dispatch via vptr/vtable',
        code2: 'std::cout << "Base class with virtual methods MUST have virtual ~Base()\\n";', out2: 'Base class with virtual methods MUST have virtual ~Base()',
        mcq: ['What happens if you `delete basePtr;` where `basePtr` points to a `Derived` object and `~Base()` is NOT `virtual`?', ['Undefined Behavior — `~Derived()` never runs, leaking derived resources', 'C++ calls `~Derived()` anyway', 'Fails to compile', 'Destroys `Base` twice'], 'Undefined Behavior — `~Derived()` never runs, leaking derived resources'],
        blank: ['Always mark overriding methods in derived classes with `___` so the compiler catches signature mismatches.', 'override'],
        fix: ['Fix `Shape` base class by adding `virtual ~Shape() = default;` and `virtual double area() const`.', 'struct Shape {\n    double area() const { return 0; }\n};\n', 'struct Shape {\n    virtual ~Shape() = default;\n    virtual double area() const { return 0; }\n};\n', 'Virtual destructor + virtual method', ['virtual ~Shape() = default', 'virtual double area()']],
        write: ['Write `struct Base { virtual ~Base() = default; virtual int code() const { return 1; } };` and `struct Sub : Base` overriding `code()` to return `2`.', 'struct Base { virtual ~Base() = default; virtual int code() const { return 1; } };\nstruct Sub : Base {\n    \n};\n', 'struct Base { virtual ~Base() = default; virtual int code() const { return 1; } };\nstruct Sub : Base {\n    int code() const override { return 2; }\n};\n', 'Polymorphic override', ['int code() const override']]
      },
      { id: '8.2', title: 'Abstract Classes & Pure Virtual Interfaces', slug: 'cpp_abstract_classes', concept: 'cpp_abstract',
        code1: 'std::cout << "virtual void run() = 0; makes class abstract\\n";', out1: 'virtual void run() = 0; makes class abstract',
        code2: 'std::cout << "Pass interfaces by Interface& or unique_ptr<Interface>\\n";', out2: 'Pass interfaces by Interface& or unique_ptr<Interface>',
        mcq: ['What is object slicing in C++?', ['Passing or copying a `Derived` object by value into a `Base` parameter, stripping away all `Derived` fields and vtable', 'Splitting a `std::vector`', 'Using `std::string_view`', 'Calling `delete[]`'], 'Passing or copying a `Derived` object by value into a `Base` parameter, stripping away all `Derived` fields and vtable'],
        blank: ['Declare a pure virtual method (making the class abstract) by appending `= ___` to the virtual signature.', '0'],
        fix: ['Fix `Serializer` to be an abstract interface with pure virtual `serialize() const = 0`.', 'struct Serializer {\n    virtual ~Serializer() = default;\n    virtual int size() const;\n};\n', 'struct Serializer {\n    virtual ~Serializer() = default;\n    virtual int size() const = 0;\n};\n', 'Pure virtual = 0', ['= 0;']],
        write: ['Write `struct Metric { virtual ~Metric() = default; virtual int value() const = 0; };` and `struct ConstMetric : Metric`.', 'struct Metric { virtual ~Metric() = default; virtual int value() const = 0; };\nstruct ConstMetric : Metric {\n    \n};\n', 'struct Metric { virtual ~Metric() = default; virtual int value() const = 0; };\nstruct ConstMetric : Metric {\n    int v;\n    explicit ConstMetric(int val) : v(val) {}\n    int value() const override { return v; }\n};\n', 'Concrete implementation', ['value() const override']]
      },
      { id: '8.3', title: 'Operator Overloading & Spaceship (<=>)', slug: 'cpp_operator_overloading', concept: 'cpp_operators_overload',
        code1: 'std::cout << "Vec2 operator+(const Vec2& o) const\\n";', out1: 'Vec2 operator+(const Vec2& o) const',
        code2: 'std::cout << "C++20 auto operator<=>(const T&) const = default;\\n";', out2: 'C++20 auto operator<=>(const T&) const = default;',
        mcq: ['In C++20, what does `auto operator<=>(const Point&) const = default;` automatically synthesize?', ['All six relational comparison operators (`==`, `!=`, `<`, `<=`, `>`, `>=`) in member declaration order', 'Only `+` and `-`', 'A destructor', 'Stream `<<`'], 'All six relational comparison operators (`==`, `!=`, `<`, `<=`, `>`, `>=`) in member declaration order'],
        blank: ['In C++20, the three-way comparison operator `___` is nicknamed the spaceship operator.', '<=>'],
        fix: ['Fix `Vec2::operator+` to return a new `Vec2` without mutating `*this`.', 'struct Vec2 {\n    int x, y;\n    Vec2 operator+(const Vec2& o) { x += o.x; y += o.y; return *this; }\n};\n', 'struct Vec2 {\n    int x, y;\n    Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }\n};\n', 'Pure const operator+', ['operator+(const Vec2& o) const']],
        write: ['Write `struct Money { long long cents; bool operator==(const Money& o) const { return cents == o.cents; } };`.', 'struct Money {\n    \n};\n', 'struct Money {\n    long long cents;\n    bool operator==(const Money& o) const { return cents == o.cents; }\n};\n', 'Equality operator', ['operator==', 'const']]
      },
      { id: '8.4', title: 'Multiple Inheritance & Virtual Base Classes', slug: 'cpp_multiple_inheritance', concept: 'cpp_multiple_inheritance',
        code1: 'std::cout << "Multiple pure interfaces = safe; diamond state = virtual base\\n";', out1: 'Multiple pure interfaces = safe; diamond state = virtual base',
        code2: 'std::cout << "Mixins and pure interfaces in C++\\n";', out2: 'Mixins and pure interfaces in C++',
        mcq: ['When is multiple inheritance considered clean and idiomatic in C++?', ['When inheriting from multiple pure-virtual abstract interfaces (no shared mutable diamond state)', 'When inheriting 3 concrete classes with data', 'Never', 'Only for `int`'], 'When inheriting from multiple pure-virtual abstract interfaces (no shared mutable diamond state)'],
        blank: ['Resolve the diamond inheritance problem for shared base state using `___` inheritance (`class B : virtual public A`).', 'virtual'],
        fix: ['Fix `LoggerReader` to inherit both `ILogger` and `IReader` publicly.', 'struct ILogger { virtual ~ILogger() = default; virtual void log() = 0; };\nstruct IReader { virtual ~IReader() = default; virtual int read() = 0; };\nclass LoggerReader : ILogger, IReader {\npublic:\n    void log() override {}\n    int read() override { return 1; }\n};\n', 'struct ILogger { virtual ~ILogger() = default; virtual void log() = 0; };\nstruct IReader { virtual ~IReader() = default; virtual int read() = 0; };\nclass LoggerReader : public ILogger, public IReader {\npublic:\n    void log() override {}\n    int read() override { return 1; }\n};\n', 'Public multiple interface inheritance', ['public ILogger, public IReader']],
        write: ['Write `struct Printable { virtual ~Printable() = default; virtual int len() const = 0; };` and `struct Doc : public Printable` returning `5`.', 'struct Printable { virtual ~Printable() = default; virtual int len() const = 0; };\nstruct Doc : public Printable {\n    \n};\n', 'struct Printable { virtual ~Printable() = default; virtual int len() const = 0; };\nstruct Doc : public Printable {\n    int len() const override { return 5; }\n};\n', 'Interface override', ['len() const override']]
      },
      { id: '8.5', title: 'RTTI, dynamic_cast & Safe Downcasting', slug: 'cpp_rtti_dynamic_cast', concept: 'cpp_dynamic_cast',
        code1: 'std::cout << "dynamic_cast<Derived*>(basePtr) returns nullptr on mismatch\\n";', out1: 'dynamic_cast<Derived*>(basePtr) returns nullptr on mismatch',
        code2: 'std::cout << "Prefer virtual dispatch over dynamic_cast\\n";', out2: 'Prefer virtual dispatch over dynamic_cast',
        mcq: ['What does `dynamic_cast<Derived*>(basePtr)` return if `basePtr` does NOT actually point to a `Derived` instance?', ['`nullptr` (allowing safe runtime checking)', 'Throws `std::bad_alloc`', 'Crashes immediately', 'Casts unsafely'], '`nullptr` (allowing safe runtime checking)'],
        blank: ['Use `____cast<Derived*>(basePtr)` when downcasting polymorphic pointers safely at runtime.', 'dynamic'],
        fix: ['Fix `asSubValue(Base* b)` using `dynamic_cast<Sub*>(b)` and returning `-1` on `nullptr`.', 'int asSubValue(Base* b) {\n    return static_cast<Sub*>(b)->val;\n}\n', 'int asSubValue(Base* b) {\n    if (auto* s = dynamic_cast<Sub*>(b)) return s->val;\n    return -1;\n}\n', 'Safe dynamic_cast check', ['dynamic_cast<Sub*>(b)']],
        write: ['Write `bool isTargetType(const Base* b)` returning `dynamic_cast<const Sub*>(b) != nullptr`.', 'bool isTargetType(const Base* b) {\n    \n}\n', 'bool isTargetType(const Base* b) {\n    return dynamic_cast<const Sub*>(b) != nullptr;\n}\n', 'RTTI type check', ['dynamic_cast<const Sub*>(b)']]
      }
    ]
  }
];

module.exports = { CPP_UNIT_SPECS_1 };
