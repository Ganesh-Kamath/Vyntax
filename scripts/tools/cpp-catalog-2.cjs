/**
 * Units 9–16: Templates & STL, Lambdas/Exceptions/Move Semantics, Modern C++11–23,
 * Data Structures (Core & Advanced), Algorithms & Graph/DP Mastery.
 */
const CPP_UNIT_SPECS_2 = [
  {
    unitNum: 9, title: 'Templates & the Standard Template Library (STL)',
    lessons: [
      { id: '9.1', title: 'Function & Class Templates', slug: 'cpp_templates', concept: 'cpp_templates',
        code1: 'template <typename T> T maxVal(T a, T b) { return a > b ? a : b; }\nstd::cout << maxVal(3, 7) << "\\n";', out1: '7',
        code2: 'std::cout << "Templates instantiate at compile time\\n";', out2: 'Templates instantiate at compile time',
        mcq: ['When does the C++ compiler generate machine code for a `template <typename T>` function?', ['At compile time, instantiating a specialized version for each concrete type `T` used', 'At runtime via reflection', 'In the linker only', 'Never'], 'At compile time, instantiating a specialized version for each concrete type `T` used'],
        blank: ['Declare a template parameter list in C++ using `___ <typename T>`.', 'template'],
        fix: ['Fix `Pair<A, B>` template struct so `first` has type `A` and `second` has type `B`.', 'template <typename A, typename B>\nstruct Pair { A first; A second; };\n', 'template <typename A, typename B>\nstruct Pair { A first; B second; };\n', 'Generic Pair<A, B>', ['B second;']],
        write: ['Write `template <typename T> T clampT(T v, T lo, T hi)` clamping `v` to `[lo, hi]`.', 'template <typename T>\nT clampT(T v, T lo, T hi) {\n    \n}\n', 'template <typename T>\nT clampT(T v, T lo, T hi) {\n    if (v < lo) return lo;\n    if (v > hi) return hi;\n    return v;\n}\n', 'Generic clamp template', ['template <typename T>', 'v < lo']]
      },
      { id: '9.2', title: 'Template Specialization & Variadic Templates', slug: 'cpp_template_specialization', concept: 'cpp_specialization',
        code1: 'std::cout << "if constexpr (std::is_integral_v<T>)\\n";', out1: 'if constexpr (std::is_integral_v<T>)',
        code2: 'std::cout << "C++17 fold expression: (args + ...)\\n";', out2: 'C++17 fold expression: (args + ...)',
        mcq: ['What does C++17 `if constexpr` allow inside templates that regular `if` does not?', ['Discards untaken branches at compile time so invalid operations on `T` in the untaken branch do not fail compilation', 'Runs faster at runtime only', 'Allocates on heap', 'Creates virtual functions'], 'Discards untaken branches at compile time so invalid operations on `T` in the untaken branch do not fail compilation'],
        blank: ['Sum a variadic parameter pack `Args... args` in C++17 with a fold expression: `(args + ___)`.', '...'],
        fix: ['Fix `sumAll(Args... args)` using a C++17 fold expression.', 'template <typename... Args>\nauto sumAll(Args... args) { return 0; }\n', 'template <typename... Args>\nauto sumAll(Args... args) { return (args + ... + 0); }\n', 'Fold expression sum', ['(args + ... + 0)']],
        write: ['Write `template <typename T> bool isPointerType()` returning `std::is_pointer_v<T>`.', 'template <typename T>\nbool isPointerType() {\n    \n}\n', 'template <typename T>\nbool isPointerType() {\n    return std::is_pointer_v<T>;\n}\n', 'Type trait check', ['std::is_pointer_v<T>']]
      },
      { id: '9.3', title: 'STL Containers: vector, deque, map, unordered_map', slug: 'cpp_stl_containers', concept: 'cpp_stl_containers',
        code1: 'std::cout << "vector: contiguous; map: O(log n) RB-tree; unordered_map: O(1) avg hash\\n";', out1: 'vector: contiguous; map: O(log n) RB-tree; unordered_map: O(1) avg hash',
        code2: 'std::cout << "emplace_back constructs in place\\n";', out2: 'emplace_back constructs in place',
        mcq: ['Why does `std::vector::push_back()` invalidate iterators and pointers to elements when capacity is exceeded?', ['Reallocating a larger contiguous buffer moves all elements to a new memory address and frees the old buffer', 'It clears the vector', 'It sorts elements', 'It uses `std::list`'], 'Reallocating a larger contiguous buffer moves all elements to a new memory address and frees the old buffer'],
        blank: ['Use `m.___(k)` instead of `m[k]` when checking a `const std::unordered_map` because `m[k]` inserts a default entry if missing.', 'find'],
        fix: ['Fix `getOrZero(const std::unordered_map<std::string, int>& m, const std::string& k)` using `m.find(k)`.', 'int getOrZero(const std::unordered_map<std::string, int>& m, const std::string& k) {\n    return m[k];\n}\n', 'int getOrZero(const std::unordered_map<std::string, int>& m, const std::string& k) {\n    auto it = m.find(k);\n    return it != m.end() ? it->second : 0;\n}\n', 'Const-safe map lookup', ['m.find(k)', 'it->second']],
        write: ['Write `std::unordered_map<int, int> freqMap(const std::vector<int>& nums)` counting occurrences.', 'std::unordered_map<int, int> freqMap(const std::vector<int>& nums) {\n    \n}\n', 'std::unordered_map<int, int> freqMap(const std::vector<int>& nums) {\n    std::unordered_map<int, int> f;\n    for (int x : nums) ++f[x];\n    return f;\n}\n', 'STL frequency map', ['std::unordered_map<int, int>', '++f[x]']]
      },
      { id: '9.4', title: 'STL Iterators & Iterator Categories', slug: 'cpp_stl_iterators', concept: 'cpp_iterators',
        code1: 'std::cout << "RandomAccess > Bidirectional > Forward > Input/Output\\n";', out1: 'RandomAccess > Bidirectional > Forward > Input/Output',
        code2: 'std::cout << "std::advance / std::next\\n";', out2: 'std::advance / std::next',
        mcq: ['Why does `std::sort(list.begin(), list.end())` fail to compile on `std::list`?', ['`std::sort` requires RandomAccessIterators (`+`, `-`, `<`), whereas `std::list` only provides BidirectionalIterators (use `list.sort()`)', '`std::list` has no `.begin()`', '`std::sort` only sorts `int[]`', 'Iterators are `const`'], '`std::sort` requires RandomAccessIterators (`+`, `-`, `<`), whereas `std::list` only provides BidirectionalIterators (use `list.sort()`)'],
        blank: ['Obtain a read-only iterator pair on any container using `v.___()` and `v.cend()`.', 'cbegin'],
        fix: ['Fix `reverseVector(std::vector<int>& v)` using `std::reverse(v.begin(), v.end())`.', 'void reverseVector(std::vector<int>& v) {\n    std::reverse(v.begin(), v.begin());\n}\n', 'void reverseVector(std::vector<int>& v) {\n    std::reverse(v.begin(), v.end());\n}\n', 'Correct half-open range', ['v.begin(), v.end()']],
        write: ['Write `bool allPositive(const std::vector<int>& v)` using `std::all_of`.', 'bool allPositive(const std::vector<int>& v) {\n    \n}\n', 'bool allPositive(const std::vector<int>& v) {\n    return std::all_of(v.begin(), v.end(), [](int x) { return x > 0; });\n}\n', 'STL all_of predicate', ['std::all_of', 'x > 0']]
      },
      { id: '9.5', title: 'STL <algorithm> & Erase-Remove Idiom', slug: 'cpp_stl_algorithms', concept: 'cpp_stl_algo',
        code1: 'std::cout << "std::erase_if(vec, pred) in C++20\\n";', out1: 'std::erase_if(vec, pred) in C++20',
        code2: 'std::cout << "std::accumulate in <numeric>\\n";', out2: 'std::accumulate in <numeric>',
        mcq: ['Why does `std::remove(v.begin(), v.end(), val)` alone NOT shrink `v.size()`?', ['`std::remove` only shifts kept elements to the front and returns the new logical end iterator; you must call `v.erase(newEnd, v.end())` (or C++20 `std::erase`)', '`std::remove` deletes memory', 'Iterators are immutable', '`v.size()` is `const`'], '`std::remove` only shifts kept elements to the front and returns the new logical end iterator; you must call `v.erase(newEnd, v.end())` (or C++20 `std::erase`)'],
        blank: ['In C++20, remove all matching elements from `std::vector` in one call using `std::___(v, val)`.', 'erase'],
        fix: ['Fix `removeZeros(std::vector<int>& v)` using erase-remove.', 'void removeZeros(std::vector<int>& v) {\n    std::remove(v.begin(), v.end(), 0);\n}\n', 'void removeZeros(std::vector<int>& v) {\n    v.erase(std::remove(v.begin(), v.end(), 0), v.end());\n}\n', 'Erase-remove idiom', ['v.erase(std::remove']],
        write: ['Write `int countMatches(const std::vector<int>& v, int target)` using `std::count`.', 'int countMatches(const std::vector<int>& v, int target) {\n    \n}\n', 'int countMatches(const std::vector<int>& v, int target) {\n    return static_cast<int>(std::count(v.begin(), v.end(), target));\n}\n', 'STL std::count', ['std::count', 'v.begin(), v.end()']]
      }
    ]
  },
  {
    unitNum: 10, title: 'Lambdas, Exceptions, Headers & Move Semantics',
    lessons: [
      { id: '10.1', title: 'Lambda Expressions & Capture Clauses', slug: 'cpp_lambdas', concept: 'cpp_lambdas',
        code1: 'auto add = [](int a, int b) { return a + b; };\nstd::cout << add(2, 3) << "\\n";', out1: '5',
        code2: 'std::cout << "[&] ref capture, [=] value capture\\n";', out2: '[&] ref capture, [=] value capture',
        mcq: ['What is the danger of returning a lambda capturing `[&]` (by reference) from a function?', ['The captured local variables are destroyed when the function returns, leaving dangling references inside the lambda', 'It fails to compile', 'It copies too much', 'It leaks heap memory'], 'The captured local variables are destroyed when the function returns, leaving dangling references inside the lambda'],
        blank: ['Allow a value-captured `[x]` lambda to modify its internal copy of `x` by adding the `___` keyword after `()`.', 'mutable'],
        fix: ['Fix `makeAdder(int k)` so `k` is captured by value `[k]` instead of dangling reference `[&]`.', 'auto makeAdder(int k) {\n    return [&](int x) { return x + k; };\n}\n', 'auto makeAdder(int k) {\n    return [k](int x) { return x + k; };\n}\n', 'Safe by-value capture', ['[k](int x)']],
        write: ['Write `int countIfGreater(const std::vector<int>& v, int thresh)` using `std::count_if` and `[thresh]` capture.', 'int countIfGreater(const std::vector<int>& v, int thresh) {\n    \n}\n', 'int countIfGreater(const std::vector<int>& v, int thresh) {\n    return static_cast<int>(std::count_if(v.begin(), v.end(), [thresh](int x) { return x > thresh; }));\n}\n', 'Lambda with value capture', ['std::count_if', '[thresh]']]
      },
      { id: '10.2', title: 'Exceptions, Stack Unwinding & noexcept', slug: 'cpp_exceptions_noexcept', concept: 'cpp_exceptions',
        code1: 'std::cout << "Catch exceptions by const std::exception&\\n";', out1: 'Catch exceptions by const std::exception&',
        code2: 'std::cout << "Destructors should be noexcept\\n";', out2: 'Destructors should be noexcept',
        mcq: ['Why catch C++ exceptions by `const std::exception& e` instead of by value `std::exception e`?', ['Catching by value slices derived exception types (like `std::runtime_error`), losing dynamic type info and message details', 'Catching by value does not compile', 'References are faster to throw', 'Value catches `int`'], 'Catching by value slices derived exception types (like `std::runtime_error`), losing dynamic type info and message details'],
        blank: ['Mark move constructors and destructors `___` so `std::vector` can safely move elements instead of copying during reallocation.', 'noexcept'],
        fix: ['Fix `safeDivideThrow(int a, int b)` throwing `std::invalid_argument` on `b == 0`.', 'int safeDivideThrow(int a, int b) {\n    return a / b;\n}\n', 'int safeDivideThrow(int a, int b) {\n    if (b == 0) throw std::invalid_argument("Division by zero");\n    return a / b;\n}\n', 'Throws std::invalid_argument', ['std::invalid_argument']],
        write: ['Write `int parseOrDefault(const std::string& s, int fallback)` catching `const std::exception&` around `std::stoi(s)`.', 'int parseOrDefault(const std::string& s, int fallback) {\n    \n}\n', 'int parseOrDefault(const std::string& s, int fallback) {\n    try { return std::stoi(s); } catch (const std::exception&) { return fallback; }\n}\n', 'Exception-safe stoi', ['try {', 'std::stoi(s)', 'catch (const std::exception&)']]
      },
      { id: '10.3', title: 'Namespaces, Header Files & Separate Compilation', slug: 'cpp_namespaces_headers', concept: 'cpp_headers',
        code1: 'std::cout << "#pragma once prevents double inclusion\\n";', out1: '#pragma once prevents double inclusion',
        code2: 'std::cout << "Never put using namespace std; in a header!\\n";', out2: 'Never put using namespace std; in a header!',
        mcq: ['Why should you NEVER write `using namespace std;` in a `.h` header file?', ['Pollutes the global namespace of every `.cpp` file that `#include`s it, causing silent name collisions', 'Headers forbid `namespace`', 'It slows down runtime', 'It disables `std::vector`'], 'Pollutes the global namespace of every `.cpp` file that `#include`s it, causing silent name collisions'],
        blank: ['Prevent a header from being processed multiple times in one translation unit with `#pragma ___` or `#ifndef` include guards.', 'once'],
        fix: ['Fix `vyntax::math::doubleVal(int x)` inside nested namespace `vyntax::math`.', 'int doubleVal(int x) { return x * 2; }\n', 'namespace vyntax::math {\n    int doubleVal(int x) { return x * 2; }\n}\n', 'C++17 nested namespace', ['namespace vyntax::math']],
        write: ['Write `namespace app { inline int version() { return 1; } }`.', '// Define namespace app\n', 'namespace app {\n    inline int version() { return 1; }\n}\n', 'Namespace helper', ['namespace app', 'inline int version()']]
      },
      { id: '10.4', title: 'Value Categories: Lvalues, Rvalues & &&', slug: 'cpp_lvalues_rvalues', concept: 'cpp_rvalues',
        code1: 'std::cout << "lvalue has identity/address; rvalue is temporary\\n";', out1: 'lvalue has identity/address; rvalue is temporary',
        code2: 'std::cout << "std::move casts lvalue to rvalue reference T&&\\n";', out2: 'std::move casts lvalue to rvalue reference T&&',
        mcq: ['What does `std::move(x)` actually do at runtime?', ['Nothing by itself—it is purely a compile-time cast to an rvalue reference `T&&` enabling move constructors/assignments', 'Copies `x` on the heap', 'Deletes `x` immediately', 'Swaps pointers'], 'Nothing by itself—it is purely a compile-time cast to an rvalue reference `T&&` enabling move constructors/assignments'],
        blank: ['An rvalue reference parameter is written with two ampersands: `MyBuffer(___&& other) noexcept`.', 'MyBuffer'],
        fix: ['Fix `takeVector(std::vector<int>& dst, std::vector<int> src)` to move `src` into `dst`.', 'void takeVector(std::vector<int>& dst, std::vector<int> src) {\n    dst = src;\n}\n', 'void takeVector(std::vector<int>& dst, std::vector<int> src) {\n    dst = std::move(src);\n}\n', 'Moves src into dst', ['std::move(src)']],
        write: ['Write `std::string concatMove(std::string a, const std::string& b)` appending `b` to `a` and returning `a` (NRVO/move).', 'std::string concatMove(std::string a, const std::string& b) {\n    \n}\n', 'std::string concatMove(std::string a, const std::string& b) {\n    a += b;\n    return a;\n}\n', 'Move-friendly string append', ['a += b;', 'return a;']]
      },
      { id: '10.5', title: 'Copy vs Move Semantics & Perfect Forwarding', slug: 'cpp_copy_move_forwarding', concept: 'cpp_move_semantics',
        code1: 'std::cout << "Move leaves source in valid-but-unspecified state\\n";', out1: 'Move leaves source in valid-but-unspecified state',
        code2: 'std::cout << "std::forward<T>(arg) preserves value category\\n";', out2: 'std::forward<T>(arg) preserves value category',
        mcq: ['Why does `std::vector` require a `noexcept` move constructor to move elements during growth instead of copying them?', ['Strong exception safety: if a move threw halfway through reallocation, the original buffer would already be partially pilfered', 'C++ forbids throwing constructors', 'Copies are faster', 'Noexcept saves RAM'], 'Strong exception safety: if a move threw halfway through reallocation, the original buffer would already be partially pilfered'],
        blank: ['Preserve lvalue/rvalue-ness in a forwarding-reference template `T&&` using `std::___<T>(arg)`.', 'forward'],
        fix: ['Fix `Buffer` move constructor to steal `data_` and null out `other.data_`.', 'struct Buffer {\n    int* data_;\n    explicit Buffer(int v) : data_(new int(v)) {}\n    Buffer(Buffer&& other) noexcept : data_(other.data_) {}\n    ~Buffer() { delete data_; }\n};\n', 'struct Buffer {\n    int* data_;\n    explicit Buffer(int v) : data_(new int(v)) {}\n    Buffer(Buffer&& other) noexcept : data_(other.data_) { other.data_ = nullptr; }\n    ~Buffer() { delete data_; }\n};\n', 'Nulls moved-from pointer', ['other.data_ = nullptr']],
        write: ['Write `template <typename T> T&& forwardOrReturn(T& x)`? No, write `void swapStrings(std::string& a, std::string& b)` using `std::move`.', 'void swapStrings(std::string& a, std::string& b) {\n    \n}\n', 'void swapStrings(std::string& a, std::string& b) {\n    std::string tmp = std::move(a);\n    a = std::move(b);\n    b = std::move(tmp);\n}\n', 'Move-based swap', ['std::move(a)', 'std::move(b)']]
      }
    ]
  },
  {
    unitNum: 11, title: 'Modern C++11–17: auto, constexpr, optional, variant & string_view',
    lessons: [
      { id: '11.1', title: 'auto, Structured Bindings & Type Deduction', slug: 'cpp_auto_structured_bindings', concept: 'cpp_auto',
        code1: 'std::cout << "auto [key, val] = *it; (C++17)\\n";', out1: 'auto [key, val] = *it; (C++17)',
        code2: 'std::cout << "auto drops top-level const and &\\n";', out2: 'auto drops top-level const and &',
        mcq: ['Given `const std::string& ref = s; auto x = ref;`, what is the deduced type of `x`?', ['`std::string` (a full copy, because plain `auto` strips `const` and `&`)', '`const std::string&`', '`const char*`', '`std::string_view`'], '`std::string` (a full copy, because plain `auto` strips `const` and `&`)'],
        blank: ['Unpack a `std::pair` or `struct` cleanly in C++17 using `const auto& [first, second] ___ pair;`.', '='],
        fix: ['Fix `sumMapValues(const std::unordered_map<int, int>& m)` using `const auto& [k, v]` structured binding.', 'int sumMapValues(const std::unordered_map<int, int>& m) {\n    int s = 0;\n    for (auto p : m) s += p.second;\n    return s;\n}\n', 'int sumMapValues(const std::unordered_map<int, int>& m) {\n    int s = 0;\n    for (const auto& [k, v] : m) { (void)k; s += v; }\n    return s;\n}\n', 'C++17 structured binding', ['const auto& [k, v]']],
        write: ['Write `std::pair<int, int> minMaxPair(int a, int b)` returning `{std::min(a, b), std::max(a, b)}`.', 'std::pair<int, int> minMaxPair(int a, int b) {\n    \n}\n', 'std::pair<int, int> minMaxPair(int a, int b) {\n    return {a < b ? a : b, a > b ? a : b};\n}\n', 'Pair return for structured binding', ['std::pair<int, int>', 'return {']]
      },
      { id: '11.2', title: 'constexpr & Compile-Time Computation', slug: 'cpp_constexpr', concept: 'cpp_constexpr',
        code1: 'constexpr int sq = 12 * 12;\nstd::cout << sq << "\\n";', out1: '144',
        code2: 'std::cout << "constexpr evaluates at compile time when args are constant\\n";', out2: 'constexpr evaluates at compile time when args are constant',
        mcq: ['What does `consteval` (C++20) enforce compared to `constexpr` (C++11)?', ['`consteval` guarantees the function MUST be evaluated at compile time (compile error otherwise), whereas `constexpr` can also run at runtime', '`consteval` runs at runtime only', 'They are identical', '`consteval` disables recursion'], '`consteval` guarantees the function MUST be evaluated at compile time (compile error otherwise), whereas `constexpr` can also run at runtime'],
        blank: ['Verify a compile-time constant expression in C++ using `____assert(expr, "msg")`.', 'static'],
        fix: ['Fix `cube(int x)` to be `constexpr`.', 'int cube(int x) { return x * x * x; }\n', 'constexpr int cube(int x) { return x * x * x; }\n', 'Compile-time constexpr', ['constexpr int cube']],
        write: ['Write `constexpr long long factorialConst(int n)` computing `n!` at compile time.', 'constexpr long long factorialConst(int n) {\n    \n}\n', 'constexpr long long factorialConst(int n) {\n    long long r = 1;\n    for (int i = 2; i <= n; ++i) r *= i;\n    return r;\n}\n', 'Compile-time factorial', ['constexpr long long', 'return r']]
      },
      { id: '11.3', title: 'std::optional<T> for Nullable Values', slug: 'cpp_std_optional', concept: 'cpp_optional',
        code1: 'std::cout << "std::optional<int> has_value() / value_or(0)\\n";', out1: 'std::optional<int> has_value() / value_or(0)',
        code2: 'std::cout << "std::nullopt represents empty optional\\n";', out2: 'std::nullopt represents empty optional',
        mcq: ['How does `std::optional<T>` store `T` in memory?', ['Inline on the stack inside the `optional` object (zero heap allocation)', 'Via `std::shared_ptr`', 'Via `new T`', 'In a global map'], 'Inline on the stack inside the `optional` object (zero heap allocation)'],
        blank: ['Return an empty `std::optional<T>` using `return std::___;`.', 'nullopt'],
        fix: ['Fix `findPositive(const std::vector<int>& v)` returning `std::optional<int>`.', 'std::optional<int> findPositive(const std::vector<int>& v) {\n    for (int x : v) if (x > 0) return x;\n    return 0;\n}\n', 'std::optional<int> findPositive(const std::vector<int>& v) {\n    for (int x : v) if (x > 0) return x;\n    return std::nullopt;\n}\n', 'Returns std::nullopt', ['std::nullopt']],
        write: ['Write `int unwrapOr(const std::optional<int>& opt, int fallback)` using `opt.value_or(fallback)`.', 'int unwrapOr(const std::optional<int>& opt, int fallback) {\n    \n}\n', 'int unwrapOr(const std::optional<int>& opt, int fallback) {\n    return opt.value_or(fallback);\n}\n', 'Uses value_or()', ['opt.value_or(fallback)']]
      },
      { id: '11.4', title: 'std::variant & Type-Safe Unions', slug: 'cpp_std_variant', concept: 'cpp_variant',
        code1: 'std::cout << "std::variant<int, std::string> replaces unsafe C unions\\n";', out1: 'std::variant<int, std::string> replaces unsafe C unions',
        code2: 'std::cout << "std::holds_alternative<int>(v)\\n";', out2: 'std::holds_alternative<int>(v)',
        mcq: ['Why is `std::variant<int, double, std::string>` safer than a C `union`?', ['`std::variant` tracks the active type index at runtime and throws `std::bad_variant_access` on type mismatch, plus supports non-trivial types like `std::string`', 'C unions are slower', '`std::variant` uses heap memory', 'C unions cannot hold `int`'], '`std::variant` tracks the active type index at runtime and throws `std::bad_variant_access` on type mismatch, plus supports non-trivial types like `std::string`'],
        blank: ['Check whether `std::variant v` currently holds an `int` via `std::___<int>(v)`.', 'holds_alternative'],
        fix: ['Fix `readIntOrZero(const std::variant<int, std::string>& v)` using `std::get_if<int>(&v)`.', 'int readIntOrZero(const std::variant<int, std::string>& v) {\n    return std::get<int>(v);\n}\n', 'int readIntOrZero(const std::variant<int, std::string>& v) {\n    if (auto* p = std::get_if<int>(&v)) return *p;\n    return 0;\n}\n', 'Safe std::get_if', ['std::get_if<int>(&v)']],
        write: ['Write `bool isIntVariant(const std::variant<int, double>& v)` returning `std::holds_alternative<int>(v)`.', 'bool isIntVariant(const std::variant<int, double>& v) {\n    \n}\n', 'bool isIntVariant(const std::variant<int, double>& v) {\n    return std::holds_alternative<int>(v);\n}\n', 'Checks active variant', ['std::holds_alternative<int>(v)']]
      },
      { id: '11.5', title: 'std::string_view & Non-Owning Slices', slug: 'cpp_std_string_view', concept: 'cpp_string_view',
        code1: 'std::cout << "string_view = (const char* ptr, size_t len) — 0 allocs\\n";', out1: 'string_view = (const char* ptr, size_t len) — 0 allocs',
        code2: 'std::cout << "Never outlive the underlying string!\\n";', out2: 'Never outlive the underlying string!',
        mcq: ['When is `std::string_view` dangerous to return from a function?', ['When returning a `string_view` to a local `std::string` created inside that function (dangling pointer!)', 'When passing a string literal `"hello"`', 'When slicing with `.substr()`', 'Never'], 'When returning a `string_view` to a local `std::string` created inside that function (dangling pointer!)'],
        blank: ['Pass read-only string parameters by value as `std::___` (16 bytes, zero heap allocation).', 'string_view'],
        fix: ['Fix `trimPrefix(std::string_view sv, std::size_t n)` using `sv.remove_prefix`.', 'std::string_view trimPrefix(std::string_view sv, std::size_t n) {\n    sv.remove_prefix(n);\n    return sv;\n}\n', 'std::string_view trimPrefix(std::string_view sv, std::size_t n) {\n    sv.remove_prefix(n < sv.size() ? n : sv.size());\n    return sv;\n}\n', 'Bounds-safe remove_prefix', ['n < sv.size()']],
        write: ['Write `bool hasCsvHeader(std::string_view line)` returning `line.starts_with("id,")` (C++20).', 'bool hasCsvHeader(std::string_view line) {\n    \n}\n', 'bool hasCsvHeader(std::string_view line) {\n    return line.starts_with("id,");\n}\n', 'C++20 string_view::starts_with', ['starts_with("id,")']]
      }
    ]
  },
  {
    unitNum: 12, title: 'Modern C++20–23: Concepts, Ranges, Span & Coroutines',
    lessons: [
      { id: '12.1', title: 'C++20 Concepts & requires Clauses', slug: 'cpp20_concepts', concept: 'cpp_concepts',
        code1: 'std::cout << "template <std::integral T> T add(T a, T b)\\n";', out1: 'template <std::integral T> T add(T a, T b)',
        code2: 'std::cout << "Readable compiler diagnostics vs SFINAE\\n";', out2: 'Readable compiler diagnostics vs SFINAE',
        mcq: ['What problem do C++20 Concepts solve compared to SFINAE (`std::enable_if`)?', ['Constrain template parameters declaratively at the interface, producing clear 1-line compiler errors instead of pages of template instantiation noise', 'They run at runtime', 'They replace `virtual`', 'They disable `auto`'], 'Constrain template parameters declaratively at the interface, producing clear 1-line compiler errors instead of pages of template instantiation noise'],
        blank: ['Constrain a template `T` to built-in integer types using `<concepts>` `std::___`.', 'integral'],
        fix: ['Fix `doubleInt<T>` by constraining `T` with `std::integral`.', 'template <typename T>\nT doubleInt(T x) { return x * 2; }\n', 'template <std::integral T>\nT doubleInt(T x) { return x * 2; }\n', 'Constrained with std::integral', ['std::integral T']],
        write: ['Write `template <std::floating_point T> T halfOf(T x)` returning `x / 2`.', 'template <std::floating_point T>\nT halfOf(T x) {\n    \n}\n', 'template <std::floating_point T>\nT halfOf(T x) {\n    return x / static_cast<T>(2);\n}\n', 'Floating-point concept', ['std::floating_point T', 'return x /']]
      },
      { id: '12.2', title: 'C++20 Ranges & Lazy Views', slug: 'cpp20_ranges_views', concept: 'cpp_ranges',
        code1: 'std::cout << "nums | std::views::filter(...) | std::views::transform(...)\\n";', out1: 'nums | std::views::filter(...) | std::views::transform(...)',
        code2: 'std::cout << "Views are lazy and non-owning\\n";', out2: 'Views are lazy and non-owning',
        mcq: ['Why can `nums | std::views::filter(p) | std::views::take(3)` stop early after finding 3 matching items?', ['Range views are lazily evaluated on demand rather than allocating intermediate `std::vector`s', 'Views spawn threads', 'Views sort first', 'Views copy everything'], 'Range views are lazily evaluated on demand rather than allocating intermediate `std::vector`s'],
        blank: ['Compose lazy range adaptors in C++20 using the pipe operator `|` with `std::___::filter`.', 'views'],
        fix: ['Fix `sortRange(std::vector<int>& v)` using `std::ranges::sort(v)`.', 'void sortRange(std::vector<int>& v) {\n    std::sort(v);\n}\n', 'void sortRange(std::vector<int>& v) {\n    std::ranges::sort(v);\n}\n', 'Uses std::ranges::sort', ['std::ranges::sort(v)']],
        write: ['Write `int maxInRange(const std::vector<int>& v)` using `std::ranges::max(v)` (return `0` if empty).', 'int maxInRange(const std::vector<int>& v) {\n    \n}\n', 'int maxInRange(const std::vector<int>& v) {\n    return v.empty() ? 0 : std::ranges::max(v);\n}\n', 'C++20 ranges::max', ['std::ranges::max(v)']]
      },
      { id: '12.3', title: 'std::span<T> for Contiguous Views', slug: 'cpp20_std_span', concept: 'cpp_span',
        code1: 'std::cout << "std::span<const int> accepts vector, array, or C-array\\n";', out1: 'std::span<const int> accepts vector, array, or C-array',
        code2: 'std::cout << "Zero-copy contiguous slice\\n";', out2: 'Zero-copy contiguous slice',
        mcq: ['What is the advantage of taking `std::span<const int>` instead of `const std::vector<int>&` in a library API?', ['Accepts `std::vector`, `std::array`, and raw `(ptr, size)` buffers uniformly with zero allocations', '`std::span` owns memory', '`std::span` works on `std::list`', '`std::span` resizes arrays'], 'Accepts `std::vector`, `std::array`, and raw `(ptr, size)` buffers uniformly with zero allocations'],
        blank: ['Slice the first `k` elements of a `std::span s` with `s.___(k)`.', 'first'],
        fix: ['Fix `sumSpanSafe(std::span<const int> s)` summing all elements.', 'long long sumSpanSafe(std::span<const int> s) {\n    return 0;\n}\n', 'long long sumSpanSafe(std::span<const int> s) {\n    long long sum = 0;\n    for (int x : s) sum += x;\n    return sum;\n}\n', 'Iterates std::span', ['std::span<const int>', 'sum += x']],
        write: ['Write `int firstOr(std::span<const int> s, int fallback)` returning `s.empty() ? fallback : s.front()`.', 'int firstOr(std::span<const int> s, int fallback) {\n    \n}\n', 'int firstOr(std::span<const int> s, int fallback) {\n    return s.empty() ? fallback : s.front();\n}\n', 'Safe std::span access', ['s.empty()', 's.front()']]
      },
      { id: '12.4', title: 'C++20 Coroutines Fundamentals', slug: 'cpp20_coroutines', concept: 'cpp_coroutines',
        code1: 'std::cout << "co_await / co_yield / co_return\\n";', out1: 'co_await / co_yield / co_return',
        code2: 'std::cout << "Stackless coroutines suspend in a heap/elided frame\\n";', out2: 'Stackless coroutines suspend in a heap/elided frame',
        mcq: ['What makes a C++20 function a coroutine?', ['Using `co_await`, `co_yield`, or `co_return` inside its body', 'Adding `async` keyword', 'Using `std::thread`', 'Returning `void*`'], 'Using `co_await`, `co_yield`, or `co_return` inside its body'],
        blank: ['Emit a value from a lazy C++20 generator coroutine and suspend execution using `co____ value;`.', 'yield'],
        fix: ['Fix `coroKeywordsCount()` returning `3` for `co_await`, `co_yield`, `co_return`.', 'int coroKeywordsCount() { return 1; }\n', 'int coroKeywordsCount() { return 3; }\n', '3 coroutine keywords', ['return 3;']],
        write: ['Write `bool isCoroKeyword(std::string_view w)` returning `true` for `"co_await"`, `"co_yield"`, or `"co_return"`.', 'bool isCoroKeyword(std::string_view w) {\n    \n}\n', 'bool isCoroKeyword(std::string_view w) {\n    return w == "co_await" || w == "co_yield" || w == "co_return";\n}\n', 'Coroutine keyword matcher', ['co_await', 'co_yield', 'co_return']]
      },
      { id: '12.5', title: 'C++23 Fundamentals: std::expected & std::print', slug: 'cpp23_expected_print', concept: 'cpp23_features',
        code1: 'std::cout << "std::expected<T, E> = value OR typed error (no throw)\\n";', out1: 'std::expected<T, E> = value OR typed error (no throw)',
        code2: 'std::cout << "std::print(\\"Value: {}\\n\\", x);\\n";', out2: 'std::print("Value: {}\\n", x);',
        mcq: ['Why do systems/embedded C++ teams love C++23 `std::expected<T, E>`?', ['Provides Rust/Result-style explicit error handling with deterministic `O(1)` overhead and zero exception-table unwinding', 'It replaces `std::vector`', 'It runs in Python', 'It disables `const`'], 'Provides Rust/Result-style explicit error handling with deterministic `O(1)` overhead and zero exception-table unwinding'],
        blank: ['Check whether a `std::expected<T, E> res` holds a success value with `res.___()` (or `bool(res)`).', 'has_value'],
        fix: ['Fix `divideResult(int a, int b)` returning `std::pair<bool, int>` (`{false, 0}` on `b == 0`).', 'std::pair<bool, int> divideResult(int a, int b) {\n    return {true, a / b};\n}\n', 'std::pair<bool, int> divideResult(int a, int b) {\n    if (b == 0) return {false, 0};\n    return {true, a / b};\n}\n', 'Expected-style error return', ['b == 0', '{false, 0}']],
        write: ['Write `int valueOrNeg1(bool hasVal, int val)` returning `hasVal ? val : -1`.', 'int valueOrNeg1(bool hasVal, int val) {\n    \n}\n', 'int valueOrNeg1(bool hasVal, int val) {\n    return hasVal ? val : -1;\n}\n', 'Fallback helper', ['hasVal ? val : -1']]
      }
    ]
  },
  {
    unitNum: 13, title: 'Data Structures in C++: Lists, Stacks, Queues, Hash Tables & Trees',
    lessons: [
      { id: '13.1', title: 'Linked Lists & Pointer Ownership', slug: 'cpp_ds_linked_lists', concept: 'cpp_ds_linked_list',
        code1: 'std::cout << "Intrusive / Node* linked list\\n";', out1: 'Intrusive / Node* linked list',
        code2: 'std::cout << "Fast/slow pointers O(1) space\\n";', out2: 'Fast/slow pointers O(1) space',
        mcq: ['Why is `std::vector<int>` usually faster than `std::list<int>` even for mid-size insertions?', ['`std::vector` is contiguous in CPU cache, whereas `std::list` chases heap-allocated node pointers causing cache misses', '`std::list` is `O(n)` at head', '`std::vector` never reallocates', '`std::list` has no iterators'], '`std::vector` is contiguous in CPU cache, whereas `std::list` chases heap-allocated node pointers causing cache misses'],
        blank: ['Use a ___ head node before `head` to simplify linked list insertion/deletion at index 0.', 'dummy'],
        fix: ['Fix `reverseList(ListNode* head)` iteratively in `O(1)` space.', 'struct ListNode { int val; ListNode* next; ListNode(int v) : val(v), next(nullptr) {} };\nListNode* reverseList(ListNode* head) {\n    return head;\n}\n', 'struct ListNode { int val; ListNode* next; ListNode(int v) : val(v), next(nullptr) {} };\nListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    while (head) { ListNode* nxt = head->next; head->next = prev; prev = head; head = nxt; }\n    return prev;\n}\n', 'O(1)-space reverse', ['head->next = prev', 'return prev']],
        write: ['Write `int listLength(const ListNode* head)` in `O(n)` time and `O(1)` space.', 'int listLength(const ListNode* head) {\n    \n}\n', 'int listLength(const ListNode* head) {\n    int len = 0;\n    while (head) { ++len; head = head->next; }\n    return len;\n}\n', 'Linked list length', ['while (head)', 'head = head->next']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '13.2', title: 'Stacks, Queues & Monotonic Deques', slug: 'cpp_ds_stacks_queues', concept: 'cpp_ds_stack_queue',
        code1: 'std::cout << "std::stack / std::queue / std::deque\\n";', out1: 'std::stack / std::queue / std::deque',
        code2: 'std::cout << "Monotonic deque solves sliding window max in O(n)\\n";', out2: 'Monotonic deque solves sliding window max in O(n)',
        mcq: ['What underlying container does `std::stack<T>` wrap by default in C++?', ['`std::deque<T>`', '`std::list<T>`', '`std::set<T>`', '`std::map<T, T>`'], '`std::deque<T>`'],
        blank: ['In `std::stack`, `s.pop()` returns `void`; read the top element first with `s.___()`.', 'top'],
        fix: ['Fix `isBalancedParens(const std::string& s)` checking `!st.empty()` before `st.top()`.', 'bool isBalancedParens(const std::string& s) {\n    std::stack<char> st;\n    for (char c : s) { if (c == \'(\') st.push(\')\'); else { if (st.top() != c) return false; st.pop(); } }\n    return st.empty();\n}\n', 'bool isBalancedParens(const std::string& s) {\n    std::stack<char> st;\n    for (char c : s) { if (c == \'(\') st.push(\')\'); else { if (st.empty() || st.top() != c) return false; st.pop(); } }\n    return st.empty();\n}\n', 'Guards empty stack before top()', ['st.empty() || st.top()']],
        write: ['Write `std::vector<int> nextGreaterRight(const std::vector<int>& a)` using a monotonic stack in `O(n)` time.', 'std::vector<int> nextGreaterRight(const std::vector<int>& a) {\n    \n}\n', 'std::vector<int> nextGreaterRight(const std::vector<int>& a) {\n    std::vector<int> res(a.size(), -1);\n    std::stack<int> st;\n    for (std::size_t i = 0; i < a.size(); ++i) {\n        while (!st.empty() && a[st.top()] < a[i]) { res[st.top()] = a[i]; st.pop(); }\n        st.push(static_cast<int>(i));\n    }\n    return res;\n}\n', 'Monotonic stack O(n)', ['a[st.top()] < a[i]', 'st.pop()']], tc: 'O(n)', sc: 'O(n)'
      },
      { id: '13.3', title: 'Hash Tables, Load Factor & Custom Hashers', slug: 'cpp_ds_hash_tables', concept: 'cpp_ds_hashing',
        code1: 'std::cout << "unordered_map average O(1), worst O(n) on collisions\\n";', out1: 'unordered_map average O(1), worst O(n) on collisions',
        code2: 'std::cout << "splitmix64 custom hash beats anti-hash tests\\n";', out2: 'splitmix64 custom hash beats anti-hash tests',
        mcq: ['Why do competitive programmers use a custom `splitmix64` hash functor with `std::unordered_map`?', ['`std::hash<int>` is often the identity function, which anti-hash contest tests exploit to trigger `O(n^2)` collisions', 'It sorts keys', 'It uses less memory', 'C++ forbids `std::hash<int>`'], '`std::hash<int>` is often the identity function, which anti-hash contest tests exploit to trigger `O(n^2)` collisions'],
        blank: ['Pre-allocate buckets in `std::unordered_map` using `m.___(n)` to avoid mid-loop rehashing.', 'reserve'],
        fix: ['Fix `hasTwoSum(const std::vector<int>& nums, int target)` in `O(n)` time.', 'bool hasTwoSum(const std::vector<int>& nums, int target) {\n    return false;\n}\n', 'bool hasTwoSum(const std::vector<int>& nums, int target) {\n    std::unordered_set<int> seen;\n    for (int x : nums) { if (seen.count(target - x)) return true; seen.insert(x); }\n    return false;\n}\n', 'O(n) hash lookup', ['seen.count(target - x)']],
        write: ['Write `int firstUnique(const std::vector<int>& nums)` returning the first element with frequency 1, or `-1`.', 'int firstUnique(const std::vector<int>& nums) {\n    \n}\n', 'int firstUnique(const std::vector<int>& nums) {\n    std::unordered_map<int, int> freq;\n    for (int x : nums) ++freq[x];\n    for (int x : nums) if (freq[x] == 1) return x;\n    return -1;\n}\n', 'O(n) two-pass hash', ['unordered_map', 'freq[x] == 1']], tc: 'O(n)', sc: 'O(n)'
      },
      { id: '13.4', title: 'Binary Trees & Binary Search Trees (BST)', slug: 'cpp_ds_trees_bst', concept: 'cpp_ds_trees',
        code1: 'std::cout << "BST: left < root < right\\n";', out1: 'BST: left < root < right',
        code2: 'std::cout << "std::set / std::map are balanced Red-Black Trees\\n";', out2: 'std::set / std::map are balanced Red-Black Trees',
        mcq: ['What balanced BST backs `std::map` and `std::set` in standard C++ libraries?', ['Red-Black Tree (`O(log n)` worst-case insert/erase/find)', 'AVL Tree only', 'Min-Heap', 'Trie'], 'Red-Black Tree (`O(log n)` worst-case insert/erase/find)'],
        blank: ['In `std::set<int> s`, find the first element `>= x` in `O(log n)` using `s.___(x)`.', 'lower_bound'],
        fix: ['Fix `treeHeight(const TreeNode* root)` returning `0` on `nullptr`.', 'struct TreeNode { int val; TreeNode* left; TreeNode* right; };\nint treeHeight(const TreeNode* root) {\n    return 1 + std::max(treeHeight(root->left), treeHeight(root->right));\n}\n', 'struct TreeNode { int val; TreeNode* left; TreeNode* right; };\nint treeHeight(const TreeNode* root) {\n    if (!root) return 0;\n    return 1 + std::max(treeHeight(root->left), treeHeight(root->right));\n}\n', 'Null base case', ['if (!root) return 0;']],
        write: ['Write `bool bstContains(const TreeNode* root, int target)` iteratively in `O(h)` time and `O(1)` space.', 'bool bstContains(const TreeNode* root, int target) {\n    \n}\n', 'bool bstContains(const TreeNode* root, int target) {\n    while (root) {\n        if (root->val == target) return true;\n        root = (target < root->val) ? root->left : root->right;\n    }\n    return false;\n}\n', 'Iterative O(h) BST search', ['target < root->val', 'root->right']], tc: 'O(h)', sc: 'O(1)'
      },
      { id: '13.5', title: 'Heaps & std::priority_queue', slug: 'cpp_ds_heaps', concept: 'cpp_ds_heaps',
        code1: 'std::cout << "std::priority_queue<int> is a Max-Heap by default!\\n";', out1: 'std::priority_queue<int> is a Max-Heap by default!',
        code2: 'std::cout << "Min-Heap: priority_queue<int, vector<int>, greater<int>>\\n";', out2: 'Min-Heap: priority_queue<int, vector<int>, greater<int>>',
        mcq: ['How does C++ `std::priority_queue<int>` differ from Java `PriorityQueue<Integer>` by default?', ['C++ `std::priority_queue<int>` is a **Max-Heap** by default (whereas Java is a Min-Heap)', 'C++ is a Min-Heap', 'Both are Min-Heaps', 'C++ sorts in `O(1)`'], 'C++ `std::priority_queue<int>` is a **Max-Heap** by default (whereas Java is a Min-Heap)'],
        blank: ['Declare a Min-Heap of `int` in C++ as `std::priority_queue<int, std::vector<int>, std::___<int>>`.', 'greater'],
        fix: ['Fix `kthSmallest(const std::vector<int>& nums, int k)` using a Max-Heap of size `k`.', 'int kthSmallest(const std::vector<int>& nums, int k) {\n    std::priority_queue<int> pq;\n    for (int x : nums) pq.push(x);\n    return pq.top();\n}\n', 'int kthSmallest(const std::vector<int>& nums, int k) {\n    std::priority_queue<int> pq;\n    for (int x : nums) { pq.push(x); if (static_cast<int>(pq.size()) > k) pq.pop(); }\n    return pq.top();\n}\n', 'O(n log k) Max-Heap', ['> k', 'pq.pop()']],
        write: ['Write `int kthLargest(const std::vector<int>& nums, int k)` using a Min-Heap (`std::greater<int>`).', 'int kthLargest(const std::vector<int>& nums, int k) {\n    \n}\n', 'int kthLargest(const std::vector<int>& nums, int k) {\n    std::priority_queue<int, std::vector<int>, std::greater<int>> pq;\n    for (int x : nums) { pq.push(x); if (static_cast<int>(pq.size()) > k) pq.pop(); }\n    return pq.top();\n}\n', 'Min-Heap top-K', ['std::greater<int>', 'pq.pop()']], tc: 'O(n log k)', sc: 'O(k)'
      }
    ]
  },
  {
    unitNum: 14, title: 'Advanced Data Structures: Tries, Graphs, DSU, Segment Trees & BIT',
    lessons: [
      { id: '14.1', title: 'Tries (Prefix Trees)', slug: 'cpp_ds_tries', concept: 'cpp_ds_trie',
        code1: 'std::cout << "Trie insert/search: O(L) where L = word length\\n";', out1: 'Trie insert/search: O(L) where L = word length',
        code2: 'std::cout << "Flat array[26] per node or vector<array<int, 26>>\\n";', out2: 'Flat array[26] per node or vector<array<int, 26>>',
        mcq: ['Why store Trie nodes in a contiguous `std::vector<Node>` using integer indices instead of `new Node()` pointers?', ['Eliminates per-node heap allocations, improves cache locality, and frees the entire Trie in `O(1)` when the vector destructs', 'C++ forbids `new` in Tries', 'Indices are larger than pointers', 'It sorts strings'], 'Eliminates per-node heap allocations, improves cache locality, and frees the entire Trie in `O(1)` when the vector destructs'],
        blank: ['Each Trie node for lowercase ASCII `a..z` tracks `26` child transitions and a boolean `___` flag.', 'isEnd'],
        fix: ['Fix `TrieNode` initialization so all 26 child indices default to `-1`.', 'struct TrieNode { int next[26]; bool isEnd = false; };\n', 'struct TrieNode { std::array<int, 26> next; bool isEnd = false; TrieNode() { next.fill(-1); } };\n', 'Initializes transitions to -1', ['next.fill(-1)']],
        write: ['Write `int charIndex(char c)` mapping `\'a\'..\'z\'` to `0..25`.', 'int charIndex(char c) {\n    \n}\n', 'int charIndex(char c) {\n    return c - \'a\';\n}\n', 'Alphabet index', ['c - \'a\'']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '14.2', title: 'Graph Representations & Traversals', slug: 'cpp_ds_graphs', concept: 'cpp_ds_graphs',
        code1: 'std::cout << "vector<vector<int>> adj(n) — O(V + E)\\n";', out1: 'vector<vector<int>> adj(n) — O(V + E)',
        code2: 'std::cout << "BFS shortest unweighted path uses std::queue\\n";', out2: 'BFS shortest unweighted path uses std::queue',
        mcq: ['When is an adjacency matrix `V x V` preferred over an adjacency list `vector<vector<int>>`?', ['Only on dense graphs (`E ~ V^2`) with small `V` where `O(1)` edge-existence queries `adj[u][v]` are needed', 'Always on sparse graphs with `V = 10^5`', 'For BFS trees', 'Never'], 'Only on dense graphs (`E ~ V^2`) with small `V` where `O(1)` edge-existence queries `adj[u][v]` are needed'],
        blank: ['Mark a vertex visited BEFORE pushing it onto the BFS `std::queue` to prevent ___ pushes of the same node.', 'duplicate'],
        fix: ['Fix `bfsDistances(int n, const std::vector<std::vector<int>>& adj, int src)` initializing `dist` to `-1`.', 'std::vector<int> bfsDistances(int n, const std::vector<std::vector<int>>& adj, int src) {\n    std::vector<int> dist(n, 0);\n    return dist;\n}\n', 'std::vector<int> bfsDistances(int n, const std::vector<std::vector<int>>& adj, int src) {\n    std::vector<int> dist(n, -1);\n    std::queue<int> q;\n    dist[src] = 0; q.push(src);\n    while (!q.empty()) { int u = q.front(); q.pop(); for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); } }\n    return dist;\n}\n', 'O(V + E) BFS', ['dist(n, -1)', 'dist[v] == -1']],
        write: ['Write `void addUndirectedEdge(std::vector<std::vector<int>>& adj, int u, int v)` pushing both directions.', 'void addUndirectedEdge(std::vector<std::vector<int>>& adj, int u, int v) {\n    \n}\n', 'void addUndirectedEdge(std::vector<std::vector<int>>& adj, int u, int v) {\n    adj[u].push_back(v);\n    adj[v].push_back(u);\n}\n', 'Undirected edge helper', ['adj[u].push_back(v)', 'adj[v].push_back(u)']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '14.3', title: 'Disjoint Set Union (DSU / Union-Find)', slug: 'cpp_ds_dsu', concept: 'cpp_ds_dsu',
        code1: 'std::cout << "Path compression + union by rank = O(alpha(n)) ~ O(1)\\n";', out1: 'Path compression + union by rank = O(alpha(n)) ~ O(1)',
        code2: 'std::cout << "Kruskal MST & dynamic connectivity use DSU\\n";', out2: 'Kruskal MST & dynamic connectivity use DSU',
        mcq: ['What is the amortized time complexity per operation of DSU with BOTH path compression and union by rank/size?', ['`O(alpha(n))` (inverse Ackermann function, <= 4 for all practical `n`)', '`O(n)`', '`O(n log n)`', '`O(sqrt(n))`'], '`O(alpha(n))` (inverse Ackermann function, <= 4 for all practical `n`)'],
        blank: ['Flatten parent pointers during `find(x)` via `return parent[x] = ___(parent[x]);` (path compression).', 'find'],
        fix: ['Fix `DSU::find(int x)` to apply path compression.', 'struct DSU {\n    std::vector<int> p;\n    explicit DSU(int n) : p(n) { std::iota(p.begin(), p.end(), 0); }\n    int find(int x) { return p[x] == x ? x : find(p[x]); }\n};\n', 'struct DSU {\n    std::vector<int> p;\n    explicit DSU(int n) : p(n) { std::iota(p.begin(), p.end(), 0); }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n};\n', 'Path compression', ['p[x] = find(p[x])']],
        write: ['Write `bool unite(int a, int b)` on `DSU` merging roots by rank/size and returning `false` if already connected.', 'struct DSU {\n    std::vector<int> p, sz;\n    explicit DSU(int n) : p(n), sz(n, 1) { for (int i = 0; i < n; ++i) p[i] = i; }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n    bool unite(int a, int b) {\n        \n    }\n};\n', 'struct DSU {\n    std::vector<int> p, sz;\n    explicit DSU(int n) : p(n), sz(n, 1) { for (int i = 0; i < n; ++i) p[i] = i; }\n    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\n    bool unite(int a, int b) {\n        a = find(a); b = find(b);\n        if (a == b) return false;\n        if (sz[a] < sz[b]) std::swap(a, b);\n        p[b] = a; sz[a] += sz[b];\n        return true;\n    }\n};\n', 'Union by size', ['a == b', 'sz[a] < sz[b]']], tc: 'O(alpha(n))', sc: 'O(n)'
      },
      { id: '14.4', title: 'Segment Trees for Range Queries & Point Updates', slug: 'cpp_ds_segment_tree', concept: 'cpp_ds_segtree',
        code1: 'std::cout << "Segment Tree: build O(n), query O(log n), update O(log n)\\n";', out1: 'Segment Tree: build O(n), query O(log n), update O(log n)',
        code2: 'std::cout << "Size 4 * n array stores binary tree\\n";', out2: 'Size 4 * n array stores binary tree',
        mcq: ['How much array space should you allocate for a standard 1-indexed recursive Segment Tree of `n` elements?', ['`4 * n`', '`n`', '`n * log(n)`', '`n^2`'], '`4 * n`'],
        blank: ['Combine left child `2 * node` and right child `2 * node + 1` in a Segment Tree `build` / `update`.', '1'],
        fix: ['Fix `SegTree::query` base case when `[l, r]` is completely outside `[ql, qr]`.', 'long long query(int node, int l, int r, int ql, int qr, const std::vector<long long>& tree) {\n    if (ql <= l && r <= qr) return tree[node];\n    int mid = (l + r) / 2;\n    return query(node * 2, l, mid, ql, qr, tree) + query(node * 2 + 1, mid + 1, r, ql, qr, tree);\n}\n', 'long long query(int node, int l, int r, int ql, int qr, const std::vector<long long>& tree) {\n    if (qr < l || r < ql) return 0;\n    if (ql <= l && r <= qr) return tree[node];\n    int mid = (l + r) / 2;\n    return query(node * 2, l, mid, ql, qr, tree) + query(node * 2 + 1, mid + 1, r, ql, qr, tree);\n}\n', 'Disjoint range returns 0', ['qr < l || r < ql']],
        write: ['Write `int segTreeSize(int n)` returning `4 * n`.', 'int segTreeSize(int n) {\n    \n}\n', 'int segTreeSize(int n) {\n    return 4 * n;\n}\n', '4n allocation', ['4 * n']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '14.5', title: 'Fenwick Trees (Binary Indexed Trees)', slug: 'cpp_ds_fenwick_bit', concept: 'cpp_ds_bit',
        code1: 'std::cout << "BIT uses i += (i & -i) and i -= (i & -i)\\n";', out1: 'BIT uses i += (i & -i) and i -= (i & -i)',
        code2: 'std::cout << "1-indexed BIT: O(log n) update & prefix sum, O(n) space\\n";', out2: '1-indexed BIT: O(log n) update & prefix sum, O(n) space',
        mcq: ['What does `i & -i` compute in two\'s complement arithmetic for a 1-indexed Fenwick Tree?', ['The lowest set bit (least significant 1-bit) of `i`', 'The highest bit', 'Modulo 2', 'Bitwise NOT'], 'The lowest set bit (least significant 1-bit) of `i`'],
        blank: ['A Fenwick Tree must be ___-indexed because `0 & -0 == 0` would loop forever.', '1'],
        fix: ['Fix `BIT::add(int i, long long delta)` stepping by `i += (i & -i)`.', 'void add(int i, long long delta, std::vector<long long>& bit) {\n    for (; i < static_cast<int>(bit.size()); i += 1) bit[i] += delta;\n}\n', 'void add(int i, long long delta, std::vector<long long>& bit) {\n    for (; i < static_cast<int>(bit.size()); i += (i & -i)) bit[i] += delta;\n}\n', 'Lowest-bit Fenwick step', ['i += (i & -i)']],
        write: ['Write `long long prefixSum(int i, const std::vector<long long>& bit)` stepping with `i -= (i & -i)`.', 'long long prefixSum(int i, const std::vector<long long>& bit) {\n    \n}\n', 'long long prefixSum(int i, const std::vector<long long>& bit) {\n    long long s = 0;\n    for (; i > 0; i -= (i & -i)) s += bit[i];\n    return s;\n}\n', 'O(log n) Fenwick prefix query', ['i -= (i & -i)', 'return s']], tc: 'O(log n)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 15, title: 'Algorithms: Complexity, Two Pointers, Sliding Window & Backtracking',
    lessons: [
      { id: '15.1', title: 'Asymptotic Complexity & Operation Budgets', slug: 'cpp_algo_complexity', concept: 'cpp_algo_complexity',
        code1: 'std::cout << "~10^8 simple ops per second in C++\\n";', out1: '~10^8 simple ops per second in C++',
        code2: 'std::cout << "n <= 10^5 -> O(n log n) or O(n)\\n";', out2: 'n <= 10^5 -> O(n log n) or O(n)',
        mcq: ['If `n <= 200,000` and the time limit is 1 second, which time complexity will Pass vs TLE (Time Limit Exceeded)?', ['`O(n log n)` passes (~3.5M ops); `O(n^2)` TLEs (~40 billion ops)', '`O(n^2)` passes', '`O(2^n)` passes', '`O(n!)` passes'], '`O(n log n)` passes (~3.5M ops); `O(n^2)` TLEs (~40 billion ops)'],
        blank: ['An `O(n^2)` algorithm with `n = 10^5` performs roughly `10^___` operations and will TLE.', '10'],
        fix: ['Fix `fitsInOneSec(long long n, bool isQuadratic)` checking `n <= 10000` for quadratic.', 'bool fitsInOneSec(long long n, bool isQuadratic) {\n    return true;\n}\n', 'bool fitsInOneSec(long long n, bool isQuadratic) {\n    return isQuadratic ? (n * n <= 100000000LL) : (n <= 100000000LL);\n}\n', 'Operation budget check', ['100000000LL']],
        write: ['Write `long long prefixRangeSum(const std::vector<long long>& pref, int l, int r)` returning `pref[r + 1] - pref[l]`.', 'long long prefixRangeSum(const std::vector<long long>& pref, int l, int r) {\n    \n}\n', 'long long prefixRangeSum(const std::vector<long long>& pref, int l, int r) {\n    return pref[r + 1] - pref[l];\n}\n', 'O(1) prefix sum query', ['pref[r + 1] - pref[l]']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '15.2', title: 'Two Pointers & Sliding Window', slug: 'cpp_algo_two_pointers', concept: 'cpp_algo_two_pointers',
        code1: 'std::cout << "Two pointers: O(n) time, O(1) space\\n";', out1: 'Two pointers: O(n) time, O(1) space',
        code2: 'std::cout << "Expand r, shrink l while invalid\\n";', out2: 'Expand r, shrink l while invalid',
        mcq: ['Why is a sliding window `for r: while (invalid) l++;` `O(n)` instead of `O(n^2)`?', ['Both `l` and `r` only move forward at most `n` times total across the entire loop', 'The inner loop runs once', 'C++ parallelizes `while`', 'It uses binary search'], 'Both `l` and `r` only move forward at most `n` times total across the entire loop'],
        blank: ['In a sliding window, each element enters the window once (at `r`) and leaves at most once (at `l`), giving ___ `O(n)` time.', 'amortized'],
        fix: ['Fix `maxSubarrayLenAtMostK(const std::vector<int>& a, int k)` shrinking `l` while `sum > k`.', 'int maxSubarrayLenAtMostK(const std::vector<int>& a, int k) {\n    int l = 0, sum = 0, best = 0;\n    for (int r = 0; r < static_cast<int>(a.size()); ++r) { sum += a[r]; best = std::max(best, r - l + 1); }\n    return best;\n}\n', 'int maxSubarrayLenAtMostK(const std::vector<int>& a, int k) {\n    int l = 0, sum = 0, best = 0;\n    for (int r = 0; r < static_cast<int>(a.size()); ++r) {\n        sum += a[r];\n        while (sum > k && l <= r) sum -= a[l++];\n        best = std::max(best, r - l + 1);\n    }\n    return best;\n}\n', 'O(n) sliding window', ['while (sum > k']],
        write: ['Write `int removeDupesSorted(std::vector<int>& nums)` returning the count of unique elements in-place in `O(n)` time.', 'int removeDupesSorted(std::vector<int>& nums) {\n    \n}\n', 'int removeDupesSorted(std::vector<int>& nums) {\n    if (nums.empty()) return 0;\n    std::size_t w = 1;\n    for (std::size_t r = 1; r < nums.size(); ++r) if (nums[r] != nums[w - 1]) nums[w++] = nums[r];\n    return static_cast<int>(w);\n}\n', 'In-place two-pointer dedup', ['nums[r] != nums[w - 1]', 'nums[w++]']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '15.3', title: 'Binary Search & Monotonic Predicates', slug: 'cpp_algo_binary_search', concept: 'cpp_algo_binary_search',
        code1: 'std::cout << "int mid = lo + (hi - lo) / 2;\\n";', out1: 'int mid = lo + (hi - lo) / 2;',
        code2: 'std::cout << "std::lower_bound / std::upper_bound\\n";', out2: 'std::lower_bound / std::upper_bound',
        mcq: ['What does `std::upper_bound(v.begin(), v.end(), x) - std::lower_bound(v.begin(), v.end(), x)` compute on a sorted vector?', ['The exact count of elements equal to `x` in `O(log n)` time', 'The sum of elements', 'The median', 'The index of `x`'], 'The exact count of elements equal to `x` in `O(log n)` time'],
        blank: ['Avoid signed overflow when computing the midpoint of `[lo, hi]` using `lo + (hi - lo) / ___`.', '2'],
        fix: ['Fix `firstTrue(int lo, int hi)` finding the smallest `x` where `x * x >= target`.', 'int firstTrue(int target) {\n    int lo = 0, hi = target;\n    while (lo < hi) { int mid = lo + (hi - lo) / 2; if (1LL * mid * mid >= target) hi = mid - 1; else lo = mid + 1; }\n    return lo;\n}\n', 'int firstTrue(int target) {\n    int lo = 0, hi = target;\n    while (lo < hi) { int mid = lo + (hi - lo) / 2; if (1LL * mid * mid >= target) hi = mid; else lo = mid + 1; }\n    return lo;\n}\n', 'Keeps feasible mid with hi = mid', ['hi = mid;']],
        write: ['Write `int binarySearchIdx(const std::vector<int>& v, int target)` returning index or `-1`.', 'int binarySearchIdx(const std::vector<int>& v, int target) {\n    \n}\n', 'int binarySearchIdx(const std::vector<int>& v, int target) {\n    int lo = 0, hi = static_cast<int>(v.size()) - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (v[mid] == target) return mid;\n        if (v[mid] < target) lo = mid + 1; else hi = mid - 1;\n    }\n    return -1;\n}\n', 'O(log n) binary search', ['lo + (hi - lo) / 2', 'return mid']], tc: 'O(log n)', sc: 'O(1)'
      },
      { id: '15.4', title: 'Recursion & Backtracking', slug: 'cpp_algo_backtracking', concept: 'cpp_algo_backtracking',
        code1: 'std::cout << "push_back -> recurse -> pop_back\\n";', out1: 'push_back -> recurse -> pop_back',
        code2: 'std::cout << "Pruning cuts exponential branches early\\n";', out2: 'Pruning cuts exponential branches early',
        mcq: ['What is the time complexity of generating all subsets of an `n`-element array?', ['`O(n * 2^n)`', '`O(n^2)`', '`O(n log n)`', '`O(2^n / n)`'], '`O(n * 2^n)`'],
        blank: ['Undo the last choice in C++ backtracking on `std::vector<int> path` using `path.___()`.', 'pop_back'],
        fix: ['Fix `genSubsets` to pop_back after the include branch.', 'void genSubsets(const std::vector<int>& a, std::size_t i, std::vector<int>& path, std::vector<std::vector<int>>& out) {\n    if (i == a.size()) { out.push_back(path); return; }\n    genSubsets(a, i + 1, path, out);\n    path.push_back(a[i]);\n    genSubsets(a, i + 1, path, out);\n}\n', 'void genSubsets(const std::vector<int>& a, std::size_t i, std::vector<int>& path, std::vector<std::vector<int>>& out) {\n    if (i == a.size()) { out.push_back(path); return; }\n    genSubsets(a, i + 1, path, out);\n    path.push_back(a[i]);\n    genSubsets(a, i + 1, path, out);\n    path.pop_back();\n}\n', 'Restores path via pop_back()', ['path.pop_back()']],
        write: ['Write `long long nChooseK(int n, int k)` computing binomial coefficient `C(n, k)` without overflow for small `n <= 30`.', 'long long nChooseK(int n, int k) {\n    \n}\n', 'long long nChooseK(int n, int k) {\n    if (k < 0 || k > n) return 0;\n    if (k > n - k) k = n - k;\n    long long res = 1;\n    for (int i = 1; i <= k; ++i) res = res * (n - k + i) / i;\n    return res;\n}\n', 'Exact binomial coefficient', ['res * (n - k + i) / i']], tc: 'O(k)', sc: 'O(1)'
      },
      { id: '15.5', title: 'Divide and Conquer & Merge Inversion Count', slug: 'cpp_algo_divide_conquer', concept: 'cpp_algo_dnc',
        code1: 'std::cout << "T(n) = 2T(n/2) + O(n) -> O(n log n)\\n";', out1: 'T(n) = 2T(n/2) + O(n) -> O(n log n)',
        code2: 'std::cout << "Master Theorem divides & combines\\n";', out2: 'Master Theorem divides & combines',
        mcq: ['By the Master Theorem, what is the solution to `T(n) = 2T(n/2) + O(n)`?', ['`O(n log n)`', '`O(n)`', '`O(n^2)`', '`O(log n)`'], '`O(n log n)`'],
        blank: ['MergeSort counts array inversions in `O(n log n)` by adding `(mid - i + 1)` whenever `right[j] ___ left[i]`.', '<'],
        fix: ['Fix `mergeStep` so remaining elements of `a` and `b` are copied.', 'std::vector<int> mergeSorted(const std::vector<int>& a, const std::vector<int>& b) {\n    std::vector<int> out;\n    std::size_t i = 0, j = 0;\n    while (i < a.size() && j < b.size()) out.push_back(a[i] <= b[j] ? a[i++] : b[j++]);\n    return out;\n}\n', 'std::vector<int> mergeSorted(const std::vector<int>& a, const std::vector<int>& b) {\n    std::vector<int> out;\n    out.reserve(a.size() + b.size());\n    std::size_t i = 0, j = 0;\n    while (i < a.size() && j < b.size()) out.push_back(a[i] <= b[j] ? a[i++] : b[j++]);\n    while (i < a.size()) out.push_back(a[i++]);\n    while (j < b.size()) out.push_back(b[j++]);\n    return out;\n}\n', 'Drains both tails', ['while (i < a.size())', 'while (j < b.size())']],
        write: ['Write `long long fastModPow(long long base, long long exp, long long mod)` in `O(log exp)` time.', 'long long fastModPow(long long base, long long exp, long long mod) {\n    \n}\n', 'long long fastModPow(long long base, long long exp, long long mod) {\n    long long res = 1;\n    base %= mod;\n    while (exp > 0) {\n        if (exp & 1) res = (res * base) % mod;\n        base = (base * base) % mod;\n        exp >>= 1;\n    }\n    return res;\n}\n', 'Modular exponentiation', ['exp & 1', 'exp >>= 1']], tc: 'O(log exp)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 16, title: 'Algorithms: Greedy, Dynamic Programming, Shortest Paths & MSTs',
    lessons: [
      { id: '16.1', title: 'Greedy Algorithms & Exchange Arguments', slug: 'cpp_algo_greedy', concept: 'cpp_algo_greedy',
        code1: 'std::cout << "Activity selection: sort by end time\\n";', out1: 'Activity selection: sort by end time',
        code2: 'std::cout << "Exchange argument proves greedy optimality\\n";', out2: 'Exchange argument proves greedy optimality',
        mcq: ['How do you prove a greedy algorithm is globally optimal?', ['Show the greedy choice property (via an exchange argument) and optimal substructure', 'Test 3 random inputs', 'Sort descending always', 'Use recursion'], 'Show the greedy choice property (via an exchange argument) and optimal substructure'],
        blank: ['Sort pairs `{start, end}` by `a.second < b.second` to greedily maximize non-overlapping ___.', 'intervals'],
        fix: ['Fix `maxNonOverlapping(std::vector<std::pair<int,int>> ivals)` sorting by `.second`.', 'int maxNonOverlapping(std::vector<std::pair<int,int>> ivals) {\n    if (ivals.empty()) return 0;\n    std::sort(ivals.begin(), ivals.end());\n    int cnt = 1, end = ivals[0].second;\n    for (std::size_t i = 1; i < ivals.size(); ++i) if (ivals[i].first >= end) { ++cnt; end = ivals[i].second; }\n    return cnt;\n}\n', 'int maxNonOverlapping(std::vector<std::pair<int,int>> ivals) {\n    if (ivals.empty()) return 0;\n    std::sort(ivals.begin(), ivals.end(), [](const auto& a, const auto& b) { return a.second < b.second; });\n    int cnt = 1, end = ivals[0].second;\n    for (std::size_t i = 1; i < ivals.size(); ++i) if (ivals[i].first >= end) { ++cnt; end = ivals[i].second; }\n    return cnt;\n}\n', 'Sorts by end time .second', ['a.second < b.second']],
        write: ['Write `int assignCookies(std::vector<int> greed, std::vector<int> sizes)` maximizing satisfied children in `O(n log n)`.', 'int assignCookies(std::vector<int> greed, std::vector<int> sizes) {\n    \n}\n', 'int assignCookies(std::vector<int> greed, std::vector<int> sizes) {\n    std::sort(greed.begin(), greed.end());\n    std::sort(sizes.begin(), sizes.end());\n    std::size_t i = 0, j = 0;\n    while (i < greed.size() && j < sizes.size()) { if (sizes[j] >= greed[i]) ++i; ++j; }\n    return static_cast<int>(i);\n}\n', 'Greedy two-pointer match', ['std::sort', 'sizes[j] >= greed[i]']], tc: 'O(n log n)', sc: 'O(1)'
      },
      { id: '16.2', title: '1D & 2D Dynamic Programming', slug: 'cpp_algo_dp', concept: 'cpp_algo_dp',
        code1: 'std::cout << "State + Transition + Base Case\\n";', out1: 'State + Transition + Base Case',
        code2: 'std::cout << "Space-optimized rolling DP O(n) -> O(1)\\n";', out2: 'Space-optimized rolling DP O(n) -> O(1)',
        mcq: ['What are the three essential components of every Dynamic Programming formulation?', ['State definition, recurrence transition, and base cases', 'Pointers, threads, and mutexes', 'Hash, sort, and print', 'Heap, stack, and queue'], 'State definition, recurrence transition, and base cases'],
        blank: ['In 0/1 Knapsack compressed to 1D `dp[w]`, iterate `w` from `W` down to `wt[i]` so each item is picked at most ___.', 'once'],
        fix: ['Fix `climbStairs(int n)` in `O(n)` time and `O(1)` space.', 'long long climbStairs(int n) {\n    return n;\n}\n', 'long long climbStairs(int n) {\n    if (n <= 2) return n;\n    long long a = 1, b = 2;\n    for (int i = 3; i <= n; ++i) { long long c = a + b; a = b; b = c; }\n    return b;\n}\n', 'O(1)-space DP', ['a + b', 'return b']],
        write: ['Write `long long maxNonAdjacentSum(const std::vector<int>& a)` (House Robber) in `O(n)` time and `O(1)` space.', 'long long maxNonAdjacentSum(const std::vector<int>& a) {\n    \n}\n', 'long long maxNonAdjacentSum(const std::vector<int>& a) {\n    long long p2 = 0, p1 = 0;\n    for (int x : a) { long long cur = std::max(p1, p2 + x); p2 = p1; p1 = cur; }\n    return p1;\n}\n', 'House Robber DP', ['std::max(p1, p2 + x)', 'return p1']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '16.3', title: 'Shortest Paths: Dijkstra & Bellman-Ford', slug: 'cpp_algo_shortest_paths', concept: 'cpp_algo_dijkstra',
        code1: 'std::cout << "Dijkstra: O((V + E) log V) with Min-Heap\\n";', out1: 'Dijkstra: O((V + E) log V) with Min-Heap',
        code2: 'std::cout << "Skip stale PQ entries: if (d > dist[u]) continue;\\n";', out2: 'Skip stale PQ entries: if (d > dist[u]) continue;',
        mcq: ['Why must Dijkstra check `if (d > dist[u]) continue;` after popping `(d, u)` from `std::priority_queue`?', ['C++ `priority_queue` has no `decrease-key`, so multiple outdated distances for `u` may sit in the heap; skipping stale ones keeps time `O((V+E) log V)`', 'It prevents negative cycles', 'It sorts edges', 'It saves heap memory'], 'C++ `priority_queue` has no `decrease-key`, so multiple outdated distances for `u` may sit in the heap; skipping stale ones keeps time `O((V+E) log V)`'],
        blank: ['Use `const long long INF = 4e18;` instead of `LLONG_MAX` in Dijkstra so `dist[u] + w` never ___.', 'overflows'],
        fix: ['Fix `dijkstraRelax(std::vector<long long>& dist, int u, int v, long long w)`.', 'bool dijkstraRelax(std::vector<long long>& dist, int u, int v, long long w) {\n    dist[v] = dist[u] + w;\n    return true;\n}\n', 'bool dijkstraRelax(std::vector<long long>& dist, int u, int v, long long w) {\n    if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; return true; }\n    return false;\n}\n', 'Relaxation check', ['dist[u] + w < dist[v]']],
        write: ['Write `bool isUnreachable(long long d, long long inf)` returning `d >= inf`.', 'bool isUnreachable(long long d, long long inf) {\n    \n}\n', 'bool isUnreachable(long long d, long long inf) {\n    return d >= inf;\n}\n', 'Infinity check', ['d >= inf']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '16.4', title: 'Minimum Spanning Trees: Kruskal & Prim', slug: 'cpp_algo_mst', concept: 'cpp_algo_mst',
        code1: 'std::cout << "Kruskal: sort E edges + DSU -> O(E log E)\\n";', out1: 'Kruskal: sort E edges + DSU -> O(E log E)',
        code2: 'std::cout << "MST of V vertices has exactly V - 1 edges\\n";', out2: 'MST of V vertices has exactly V - 1 edges',
        mcq: ['How many edges does a Minimum Spanning Tree of a connected undirected graph with `V` vertices have?', ['`V - 1` edges', '`V` edges', '`E` edges', '`2V` edges'], '`V - 1` edges'],
        blank: ['Kruskal\'s algorithm sorts all edges by weight ascending and uses a ___ to skip edges that would form a cycle.', 'DSU'],
        fix: ['Fix `isValidMstEdgeCount(int vertices, int edgesUsed)` returning `true` when `edgesUsed == vertices - 1`.', 'bool isValidMstEdgeCount(int vertices, int edgesUsed) {\n    return edgesUsed == vertices;\n}\n', 'bool isValidMstEdgeCount(int vertices, int edgesUsed) {\n    return vertices > 0 && edgesUsed == vertices - 1;\n}\n', 'V - 1 MST edges', ['edgesUsed == vertices - 1']],
        write: ['Write `long long totalEdgeWeight(const std::vector<int>& weights)` summing `weights` in 64-bit `long long`.', 'long long totalEdgeWeight(const std::vector<int>& weights) {\n    \n}\n', 'long long totalEdgeWeight(const std::vector<int>& weights) {\n    long long s = 0;\n    for (int w : weights) s += w;\n    return s;\n}\n', 'MST weight sum', ['long long s = 0', 's += w']], tc: 'O(E)', sc: 'O(1)'
      },
      { id: '16.5', title: 'Topological Sort & DAG DP', slug: 'cpp_algo_toposort', concept: 'cpp_algo_toposort',
        code1: 'std::cout << "Kahn BFS processes indegree == 0 nodes\\n";', out1: 'Kahn BFS processes indegree == 0 nodes',
        code2: 'std::cout << "DAG shortest/longest path in O(V + E)\\n";', out2: 'DAG shortest/longest path in O(V + E)',
        mcq: ['If Kahn\'s topological sort visits fewer than `V` vertices, what does that prove about the directed graph?', ['The graph contains at least one directed cycle (it is NOT a DAG)', 'The graph is disconnected', 'All weights are negative', 'It is a tree'], 'The graph contains at least one directed cycle (it is NOT a DAG)'],
        blank: ['A Directed ___ Graph (DAG) always has at least one valid topological ordering.', 'Acyclic'],
        fix: ['Fix `kahnCount` decrementing `indeg[v]` and pushing when `indeg[v] == 0`.', 'void processNeighbor(int v, std::vector<int>& indeg, std::queue<int>& q) {\n    --indeg[v];\n    q.push(v);\n}\n', 'void processNeighbor(int v, std::vector<int>& indeg, std::queue<int>& q) {\n    if (--indeg[v] == 0) q.push(v);\n}\n', 'Push only when indegree reaches 0', ['--indeg[v] == 0']],
        write: ['Write `bool isDag(int totalNodes, int topoVisited)` returning `topoVisited == totalNodes`.', 'bool isDag(int totalNodes, int topoVisited) {\n    \n}\n', 'bool isDag(int totalNodes, int topoVisited) {\n    return topoVisited == totalNodes;\n}\n', 'DAG check', ['topoVisited == totalNodes']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  }
];

module.exports = { CPP_UNIT_SPECS_2 };
