/**
 * Units 1–7: Foundations, Control Flow, Arrays & Strings, Methods,
 * OOP Core, OOP Inheritance/Interfaces, Generics & Collections.
 */
const JAVA_UNIT_SPECS_1 = [
  {
    unitNum: 1, title: 'Java Foundations, JVM & Core Syntax',
    lessons: [
      { id: '1.1', title: 'What Java Is: JDK, JRE & JVM', slug: 'java_jdk_jre_jvm', concept: 'java_jvm',
        code1: 'System.out.println("Write once, run anywhere");', out1: 'Write once, run anywhere',
        code2: 'System.out.println("JVM Bytecode");', out2: 'JVM Bytecode',
        mcq: ['Which component executes compiled `.class` bytecode files on any operating system?', ['JVM (Java Virtual Machine)', 'javac source parser only', 'HTML DOM', 'Gradle wrapper'], 'JVM (Java Virtual Machine)'],
        blank: ['Compile a Java source file `Main.java` into `.class` bytecode using `___ Main.java`.', 'javac'],
        fix: ['Fix `Main` so `main` prints `"Hello, Java!"`.', 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hi");\n    }\n}\n', 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}\n', 'Hello, Java!', ['System.out.println', 'Hello, Java!']],
        write: ['Write `public static String greet(String name)` returning `"Hello, " + name + "!"`.', 'public static String greet(String name) {\n    \n}\n', 'public static String greet(String name) {\n    return "Hello, " + name + "!";\n}\n', 'Hello, Ada!', ['String greet', 'return', '+']]
      },
      { id: '1.2', title: 'Variables, Primitive Data Types & Type Casting', slug: 'java_variables_primitives', concept: 'java_primitives',
        code1: 'int age = 25;\ndouble rate = 3.5;\nSystem.out.println(age + " " + rate);', out1: '25 3.5',
        code2: 'int x = (int) 9.8;\nSystem.out.println(x);', out2: '9',
        mcq: ['How many primitive data types exist in Java (boolean, byte, short, char, int, long, float, double)?', ['8 primitive types', '4 primitive types', '12 primitive types', '2 primitive types'], '8 primitive types'],
        blank: ['Declare a 64-bit integer literal in Java with the `L` suffix, e.g. `long pop = 8000000000___;`.', 'L'],
        fix: ['Fix `average(int a, int b)` so it returns a `double` without integer division truncation.', 'public static double average(int a, int b) {\n    return (a + b) / 2;\n}\n', 'public static double average(int a, int b) {\n    return (a + b) / 2.0;\n}\n', '2.5 for (2,3)', ['2.0', 'return']],
        write: ['Write `public static int toCents(double dollars)` rounding `dollars * 100` with `Math.round`.', 'public static int toCents(double dollars) {\n    \n}\n', 'public static int toCents(double dollars) {\n    return (int) Math.round(dollars * 100);\n}\n', '1999 for 19.99', ['Math.round', '(int)', 'return']]
      },
      { id: '1.3', title: 'Operators, Expressions & Precedence', slug: 'java_operators_expressions', concept: 'java_operators',
        code1: 'System.out.println(7 / 2);', out1: '3',
        code2: 'System.out.println(7 % 2);', out2: '1',
        mcq: ['What does `5 / 2` evaluate to in Java when both operands are `int`?', ['2 (integer division truncates the fractional part)', '2.5', '3', 'Compile error'], '2 (integer division truncates the fractional part)'],
        blank: ['Use the modulo operator `___` to compute the remainder of integer division.', '%'],
        fix: ['Fix `isEven(int n)` so it returns `true` for even integers.', 'public static boolean isEven(int n) {\n    return n % 2 == 1;\n}\n', 'public static boolean isEven(int n) {\n    return n % 2 == 0;\n}\n', 'true for 4', ['n % 2 == 0']],
        write: ['Write `public static int celsiusToFahrenheit(int c)` returning `(c * 9 / 5) + 32`.', 'public static int celsiusToFahrenheit(int c) {\n    \n}\n', 'public static int celsiusToFahrenheit(int c) {\n    return (c * 9 / 5) + 32;\n}\n', '212 for 100', ['c * 9 / 5', '+ 32', 'return']]
      },
      { id: '1.4', title: 'Console Input/Output & Scanner Fundamentals', slug: 'java_io_scanner', concept: 'java_scanner',
        code1: 'System.out.println("Line 1");', out1: 'Line 1',
        code2: 'String fmt = String.format("%s:%d", "port", 8080);\nSystem.out.println(fmt);', out2: 'port:8080',
        mcq: ['Why does calling `scanner.nextLine()` right after `scanner.nextInt()` often read an empty string?', ['`nextInt()` leaves the trailing newline `\\n` in the buffer, which `nextLine()` consumes immediately', 'Scanner closes after `nextInt()`', 'Java forbids `nextLine()`', 'Integers delete strings'], '`nextInt()` leaves the trailing newline `\\n` in the buffer, which `nextLine()` consumes immediately'],
        blank: ['Import `java.util.___` to read tokenized input from `System.in`.', 'Scanner'],
        fix: ['Fix `formatPrice(String item, int cents)` returning `"item: $X.XX"`.', 'public static String formatPrice(String item, int cents) {\n    return item;\n}\n', 'public static String formatPrice(String item, int cents) {\n    return String.format("%s: $%.2f", item, cents / 100.0);\n}\n', 'Book: $12.50', ['String.format', '100.0']],
        write: ['Write `public static String formatRow(String key, int val)` returning `"key=val"`.', 'public static String formatRow(String key, int val) {\n    \n}\n', 'public static String formatRow(String key, int val) {\n    return key + "=" + val;\n}\n', 'id=7', ['return', '"="']]
      },
      { id: '1.5', title: 'Comments, Javadoc & Basic Debugging', slug: 'java_comments_debugging', concept: 'java_debugging',
        code1: '// Single-line comment\nSystem.out.println("Debugged");', out1: 'Debugged',
        code2: 'System.out.println("No NullPointerException");', out2: 'No NullPointerException',
        mcq: ['What is the difference between a compile-time error and a runtime exception in Java?', ['Compile-time errors are caught by `javac` before bytecode is produced; runtime exceptions occur while the JVM executes', 'Runtime errors happen before compilation', 'They are identical', 'Javadoc prevents runtime errors'], 'Compile-time errors are caught by `javac` before bytecode is produced; runtime exceptions occur while the JVM executes'],
        blank: ['Write API documentation comments in Java starting with `___` so `javadoc` can generate HTML docs.', '/**'],
        fix: ['Fix `safeDivide(int a, int b)` so `b == 0` returns `0` instead of throwing `ArithmeticException`.', 'public static int safeDivide(int a, int b) {\n    return a / b;\n}\n', 'public static int safeDivide(int a, int b) {\n    if (b == 0) return 0;\n    return a / b;\n}\n', '0 when b == 0', ['b == 0', 'return 0']],
        write: ['Write `public static int absDiff(int a, int b)` returning `Math.abs(a - b)`.', 'public static int absDiff(int a, int b) {\n    \n}\n', 'public static int absDiff(int a, int b) {\n    return Math.abs(a - b);\n}\n', '5 for (3,8)', ['Math.abs', 'return']]
      }
    ]
  },
  {
    unitNum: 2, title: 'Control Flow, Switch & Pattern Loops',
    lessons: [
      { id: '2.1', title: 'Boolean Expressions & Conditional Branching', slug: 'java_conditionals', concept: 'java_if_else',
        code1: 'int score = 85;\nSystem.out.println(score >= 60 ? "PASS" : "FAIL");', out1: 'PASS',
        code2: 'boolean ok = true && !false;\nSystem.out.println(ok);', out2: 'true',
        mcq: ['Why does `if (obj != null && obj.length() > 0)` avoid a `NullPointerException` when `obj` is `null`?', ['`&&` short-circuits and never evaluates `obj.length()` when `obj != null` is `false`', 'Java ignores null in `if`', '`||` runs both sides', '`.length()` returns 0 on null'], '`&&` short-circuits and never evaluates `obj.length()` when `obj != null` is `false`'],
        blank: ['Java `if` conditions strictly require a `___` expression (integers like `1` do not compile).', 'boolean'],
        fix: ['Fix `grade(int score)` so `>=90` is `"A"`, `>=80` is `"B"`, `>=70` is `"C"`, else `"F"`.', 'public static String grade(int score) {\n    if (score >= 70) return "C";\n    if (score >= 90) return "A";\n    return "F";\n}\n', 'public static String grade(int score) {\n    if (score >= 90) return "A";\n    if (score >= 80) return "B";\n    if (score >= 70) return "C";\n    return "F";\n}\n', 'A for 95', ['score >= 90', 'score >= 80']],
        write: ['Write `public static boolean isLeapYear(int y)` returning `true` for leap years (`y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)`).', 'public static boolean isLeapYear(int y) {\n    \n}\n', 'public static boolean isLeapYear(int y) {\n    return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);\n}\n', 'true for 2024', ['y % 400', 'y % 100', 'return']]
      },
      { id: '2.2', title: 'Switch Statements & Modern Switch Expressions', slug: 'java_switch', concept: 'java_switch',
        code1: 'System.out.println("HTTP 200 OK");', out1: 'HTTP 200 OK',
        code2: 'System.out.println("Arrow switch no fallthrough");', out2: 'Arrow switch no fallthrough',
        mcq: ['What bug does Java\'s modern arrow `switch` (`case 1 -> "One";`) eliminate compared to classic `case 1:`?', ['Accidental fall-through when a `break;` statement is forgotten', 'Type checking', 'Default branches', 'String switching'], 'Accidental fall-through when a `break;` statement is forgotten'],
        blank: ['In classic `switch` statements, use `___;` at the end of each case block to prevent fall-through.', 'break'],
        fix: ['Fix `httpMessage(int code)` so `200` returns `"OK"`, `404` returns `"Not Found"`, else `"Other"`.', 'public static String httpMessage(int code) {\n    switch (code) {\n        case 200: return "OK";\n        default: return "Other";\n    }\n}\n', 'public static String httpMessage(int code) {\n    switch (code) {\n        case 200: return "OK";\n        case 404: return "Not Found";\n        default: return "Other";\n    }\n}\n', 'Not Found for 404', ['case 404', 'Not Found']],
        write: ['Write `public static int daysInMonth(int month)` returning `28` for 2, `30` for 4/6/9/11, else `31`.', 'public static int daysInMonth(int month) {\n    \n}\n', 'public static int daysInMonth(int month) {\n    switch (month) {\n        case 2: return 28;\n        case 4: case 6: case 9: case 11: return 30;\n        default: return 31;\n    }\n}\n', '30 for 4', ['switch', 'case 2', 'return 30']]
      },
      { id: '2.3', title: 'for, while & do-while Loops', slug: 'java_loops', concept: 'java_loops',
        code1: 'int sum = 0;\nfor (int i = 1; i <= 4; i++) sum += i;\nSystem.out.println(sum);', out1: '10',
        code2: 'int n = 3;\nwhile (n > 0) n--;\nSystem.out.println(n);', out2: '0',
        mcq: ['When does a `do { ... } while (cond);` loop differ from a `while (cond) { ... }` loop?', ['`do-while` always executes its body at least once before checking `cond`', '`do-while` runs faster', '`while` runs forever', '`do-while` has no condition'], '`do-while` always executes its body at least once before checking `cond`'],
        blank: ['Iterate cleanly over every element `x` in an array `nums` using the enhanced `for (int x ___ nums)` loop.', ':'],
        fix: ['Fix `factorial(int n)` so `n == 0` returns `1` and `n > 0` computes `1 * 2 * ... * n`.', 'public static long factorial(int n) {\n    long res = 0;\n    for (int i = 1; i <= n; i++) res *= i;\n    return res;\n}\n', 'public static long factorial(int n) {\n    long res = 1;\n    for (int i = 2; i <= n; i++) res *= i;\n    return res;\n}\n', '120 for 5', ['long res = 1', 'res *= i']],
        write: ['Write `public static int sumRange(int start, int end)` summing integers from `start` through `end` inclusive.', 'public static int sumRange(int start, int end) {\n    \n}\n', 'public static int sumRange(int start, int end) {\n    int sum = 0;\n    for (int i = start; i <= end; i++) sum += i;\n    return sum;\n}\n', '15 for (1,5)', ['for', 'sum += i', 'return sum']]
      },
      { id: '2.4', title: 'break, continue & Loop Control', slug: 'java_break_continue', concept: 'java_break_continue',
        code1: 'System.out.println("Found at index 2");', out1: 'Found at index 2',
        code2: 'System.out.println("Skipped negatives");', out2: 'Skipped negatives',
        mcq: ['What does `continue;` do inside a `for` loop in Java?', ['Skips the remainder of the current iteration and jumps to the loop update (`i++`) and next condition check', 'Exits the entire method', 'Exits the loop completely', 'Restarts from `i = 0`'], 'Skips the remainder of the current iteration and jumps to the loop update (`i++`) and next condition check'],
        blank: ['Exit a loop immediately as soon as a target element is found using `___;`.', 'break'],
        fix: ['Fix `firstNegativeIndex(int[] nums)` returning the index of the first `< 0` element or `-1`.', 'public static int firstNegativeIndex(int[] nums) {\n    int idx = -1;\n    for (int i = 0; i < nums.length; i++) if (nums[i] < 0) idx = i;\n    return idx;\n}\n', 'public static int firstNegativeIndex(int[] nums) {\n    for (int i = 0; i < nums.length; i++) {\n        if (nums[i] < 0) return i;\n    }\n    return -1;\n}\n', '1 for [2,-3,-4]', ['return i', 'return -1']],
        write: ['Write `public static int sumOddSkipEven(int n)` summing odd integers in `1..n` using `continue` for evens.', 'public static int sumOddSkipEven(int n) {\n    \n}\n', 'public static int sumOddSkipEven(int n) {\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n        if (i % 2 == 0) continue;\n        sum += i;\n    }\n    return sum;\n}\n', '9 for 5', ['continue', 'sum += i']]
      },
      { id: '2.5', title: 'Nested Loops & Pattern Drills', slug: 'java_nested_loops_patterns', concept: 'java_nested_loops',
        code1: 'System.out.println("***");', out1: '***',
        code2: 'System.out.println("3x3 grid = 9");', out2: '3x3 grid = 9',
        mcq: ['If an outer loop runs `N` times and an inner loop runs `M` times, how many times does the inner body execute?', ['`N * M` times', '`N + M` times', '`N` times', '`1` time'], '`N * M` times'],
        blank: ['Use a `StringBuilder` inside nested pattern loops rather than `+=` String concatenation to avoid `O(n²)` ___ allocation.', 'String'],
        fix: ['Fix `rightTriangle(int rows)` returning `rows` lines of `*` separated by `\\n`.', 'public static String rightTriangle(int rows) {\n    return "*";\n}\n', 'public static String rightTriangle(int rows) {\n    StringBuilder sb = new StringBuilder();\n    for (int r = 1; r <= rows; r++) {\n        for (int c = 0; c < r; c++) sb.append(\'*\');\n        if (r < rows) sb.append(\'\\n\');\n    }\n    return sb.toString();\n}\n', '*\\n**\\n***', ['StringBuilder', 'sb.append']],
        write: ['Write `public static int countPairs(int n)` counting `(i, j)` pairs with `0 <= i < j < n`.', 'public static int countPairs(int n) {\n    \n}\n', 'public static int countPairs(int n) {\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n; j++) count++;\n    }\n    return count;\n}\n', '6 for n=4', ['for', 'j = i + 1', 'return count']]
      }
    ]
  },
  {
    unitNum: 3, title: 'Arrays, Matrices & String Manipulation',
    lessons: [
      { id: '3.1', title: '1D Arrays, Bounds & Traversal', slug: 'java_1d_arrays', concept: 'java_arrays',
        code1: 'int[] a = {10, 20, 30};\nSystem.out.println(a.length);', out1: '3',
        code2: 'System.out.println(java.util.Arrays.toString(new int[]{1, 2}));', out2: '[1, 2]',
        mcq: ['What exception does the JVM throw if you access `arr[arr.length]`?', ['ArrayIndexOutOfBoundsException', 'NullPointerException', 'ArithmeticException', 'ClassCastException'], 'ArrayIndexOutOfBoundsException'],
        blank: ['Get the number of elements in a Java array `nums` using the `nums.___` field (no parentheses).', 'length'],
        fix: ['Fix `maxElement(int[] nums)` handling negative numbers and throwing `IllegalArgumentException` on null/empty.', 'public static int maxElement(int[] nums) {\n    int max = 0;\n    for (int n : nums) if (n > max) max = n;\n    return max;\n}\n', 'public static int maxElement(int[] nums) {\n    if (nums == null || nums.length == 0) throw new IllegalArgumentException("Empty");\n    int max = nums[0];\n    for (int i = 1; i < nums.length; i++) if (nums[i] > max) max = nums[i];\n    return max;\n}\n', '-2 for [-5,-2]', ['nums[0]', 'IllegalArgumentException']],
        write: ['Write `public static void reverseInPlace(int[] arr)` reversing `arr` using two pointers.', 'public static void reverseInPlace(int[] arr) {\n    \n}\n', 'public static void reverseInPlace(int[] arr) {\n    if (arr == null) return;\n    int l = 0, r = arr.length - 1;\n    while (l < r) {\n        int tmp = arr[l]; arr[l] = arr[r]; arr[r] = tmp;\n        l++; r--;\n    }\n}\n', 'Reversed array', ['while (l < r)', 'tmp = arr[l]']]
      },
      { id: '3.2', title: 'Multidimensional Arrays (2D Matrices)', slug: 'java_2d_arrays', concept: 'java_2d_arrays',
        code1: 'int[][] m = {{1, 2}, {3, 4}};\nSystem.out.println(m[1][0]);', out1: '3',
        code2: 'System.out.println("2x2 matrix");', out2: '2x2 matrix',
        mcq: ['How are 2D arrays (`int[][] matrix`) represented in Java memory?', ['An array of references to 1D `int[]` row arrays (allowing jagged rows)', 'A single contiguous flat C struct', 'A HashMap', 'A LinkedList'], 'An array of references to 1D `int[]` row arrays (allowing jagged rows)'],
        blank: ['In `int[][] grid`, access the number of columns in row `r` via `grid[r].___`.', 'length'],
        fix: ['Fix `diagonalSum(int[][] m)` summing main diagonal `m[i][i]`.', 'public static int diagonalSum(int[][] m) {\n    int s = 0;\n    for (int i = 0; i < m.length; i++) s += m[i][0];\n    return s;\n}\n', 'public static int diagonalSum(int[][] m) {\n    int s = 0;\n    for (int i = 0; i < m.length; i++) s += m[i][i];\n    return s;\n}\n', '5 for [[1,2],[3,4]]', ['m[i][i]']],
        write: ['Write `public static int sumMatrix(int[][] m)` summing every cell.', 'public static int sumMatrix(int[][] m) {\n    \n}\n', 'public static int sumMatrix(int[][] m) {\n    int total = 0;\n    for (int[] row : m) for (int val : row) total += val;\n    return total;\n}\n', '10 for [[1,2],[3,4]]', ['for (int[] row', 'total += val']]
      },
      { id: '3.3', title: 'Strings, Immutability & String Pool', slug: 'java_strings_pool', concept: 'java_strings',
        code1: 'String s = "java";\nSystem.out.println(s.toUpperCase());', out1: 'JAVA',
        code2: 'System.out.println("abc".equals("abc"));', out2: 'true',
        mcq: ['Why does `"hello".toUpperCase()` not modify the original `String` variable in Java?', ['`String` is immutable in Java; methods return a brand-new `String` instance', '`toUpperCase()` is a no-op', 'Strings are primitives', 'JVM freezes `main()`'], '`String` is immutable in Java; methods return a brand-new `String` instance'],
        blank: ['Compare two Strings ignoring uppercase/lowercase differences using `a.___(b)`.', 'equalsIgnoreCase'],
        fix: ['Fix `isPalindrome(String s)` using `.equals()` instead of `==`.', 'public static boolean isPalindrome(String s) {\n    String rev = new StringBuilder(s).reverse().toString();\n    return s == rev;\n}\n', 'public static boolean isPalindrome(String s) {\n    if (s == null) return false;\n    String rev = new StringBuilder(s).reverse().toString();\n    return s.equals(rev);\n}\n', 'true for "radar"', ['s.equals(rev)']],
        write: ['Write `public static int countVowels(String s)` counting `a, e, i, o, u` (case-insensitive).', 'public static int countVowels(String s) {\n    \n}\n', 'public static int countVowels(String s) {\n    if (s == null) return 0;\n    int count = 0;\n    for (char c : s.toLowerCase().toCharArray()) {\n        if ("aeiou".indexOf(c) >= 0) count++;\n    }\n    return count;\n}\n', '2 for "Java"', ['toLowerCase()', 'indexOf', 'return count']]
      },
      { id: '3.4', title: 'StringBuilder & StringBuffer', slug: 'java_stringbuilder_stringbuffer', concept: 'java_stringbuilder',
        code1: 'StringBuilder sb = new StringBuilder("Ja");\nsb.append("va");\nSystem.out.println(sb.toString());', out1: 'Java',
        code2: 'System.out.println("StringBuilder = fast single-thread");', out2: 'StringBuilder = fast single-thread',
        mcq: ['When should you choose `StringBuilder` over `StringBuffer` in Java?', ['In single-threaded code and local methods, because `StringBuilder` avoids synchronization lock overhead', 'When you need thread-safe synchronization', 'Never', 'Only for integers'], 'In single-threaded code and local methods, because `StringBuilder` avoids synchronization lock overhead'],
        blank: ['Convert a `StringBuilder sb` back to an immutable `String` by calling `sb.___()`.', 'toString'],
        fix: ['Fix `joinWithComma(String[] parts)` using `StringBuilder` without a trailing comma.', 'public static String joinWithComma(String[] parts) {\n    StringBuilder sb = new StringBuilder();\n    for (String p : parts) sb.append(p).append(",");\n    return sb.toString();\n}\n', 'public static String joinWithComma(String[] parts) {\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i < parts.length; i++) {\n        if (i > 0) sb.append(",");\n        sb.append(parts[i]);\n    }\n    return sb.toString();\n}\n', '"a,b"', ['if (i > 0)', 'sb.append']],
        write: ['Write `public static String repeatWord(String word, int n)` using `StringBuilder`.', 'public static String repeatWord(String word, int n) {\n    \n}\n', 'public static String repeatWord(String word, int n) {\n    StringBuilder sb = new StringBuilder();\n    for (int i = 0; i < n; i++) sb.append(word);\n    return sb.toString();\n}\n', '"ababab"', ['StringBuilder', 'sb.append', 'toString()']]
      },
      { id: '3.5', title: 'Array Searching & Sorting Fundamentals', slug: 'java_array_search_sort', concept: 'java_array_sort',
        code1: 'int[] a = {3, 1, 2};\njava.util.Arrays.sort(a);\nSystem.out.println(a[0]);', out1: '1',
        code2: 'System.out.println("Arrays.binarySearch");', out2: 'Arrays.binarySearch',
        mcq: ['What precondition must hold before calling `Arrays.binarySearch(arr, target)`?', ['`arr` must already be sorted in ascending order', '`arr` must contain only negatives', '`arr` must be a `String`', '`arr` length must be even'], '`arr` must already be sorted in ascending order'],
        blank: ['Sort a primitive array `nums` in-place using `java.util.Arrays.___(nums)`.', 'sort'],
        fix: ['Fix `linearSearch(int[] arr, int target)` returning the first matching index or `-1`.', 'public static int linearSearch(int[] arr, int target) {\n    for (int i = 0; i < arr.length; i++) if (arr[i] == target) return arr[i];\n    return -1;\n}\n', 'public static int linearSearch(int[] arr, int target) {\n    for (int i = 0; i < arr.length; i++) if (arr[i] == target) return i;\n    return -1;\n}\n', 'index i', ['return i', 'return -1']],
        write: ['Write `public static boolean isSorted(int[] arr)` returning `true` if `arr` is non-decreasing.', 'public static boolean isSorted(int[] arr) {\n    \n}\n', 'public static boolean isSorted(int[] arr) {\n    for (int i = 1; i < arr.length; i++) if (arr[i] < arr[i - 1]) return false;\n    return true;\n}\n', 'true for [1,2,2,5]', ['arr[i] < arr[i - 1]', 'return true']]
      }
    ]
  },
  {
    unitNum: 4, title: 'Methods, Overloading, Recursion & Varargs',
    lessons: [
      { id: '4.1', title: 'Method Declarations, Parameters & Return Types', slug: 'java_methods_basics', concept: 'java_methods',
        code1: 'System.out.println("Pass-by-value in Java");', out1: 'Pass-by-value in Java',
        code2: 'System.out.println("void returns nothing");', out2: 'void returns nothing',
        mcq: ['How are arguments passed to methods in Java?', ['Strictly pass-by-value (for objects, a copy of the object reference value is passed)', 'Pass-by-reference for primitives', 'Macro expansion', 'Global stack'], 'Strictly pass-by-value (for objects, a copy of the object reference value is passed)'],
        blank: ['Use the `___` return type when a Java method performs an action and returns no value.', 'void'],
        fix: ['Fix `square(int n)` so its return type matches `int`.', 'public static void square(int n) {\n    return n * n;\n}\n', 'public static int square(int n) {\n    return n * n;\n}\n', '25 for 5', ['static int square', 'return n * n']],
        write: ['Write `public static double circleArea(double r)` returning `Math.PI * r * r`.', 'public static double circleArea(double r) {\n    \n}\n', 'public static double circleArea(double r) {\n    return Math.PI * r * r;\n}\n', 'PI * r^2', ['Math.PI', 'return']]
      },
      { id: '4.2', title: 'Method Overloading & Signature Resolution', slug: 'java_method_overloading', concept: 'java_overloading',
        code1: 'System.out.println("Same name, different params");', out1: 'Same name, different params',
        code2: 'System.out.println("Compile-time polymorphism");', out2: 'Compile-time polymorphism',
        mcq: ['Can two overloaded methods in the same Java class differ ONLY by their return type?', ['No; overloaded methods must differ in parameter count, types, or order', 'Yes, always', 'Only if `static`', 'Only in interfaces'], 'No; overloaded methods must differ in parameter count, types, or order'],
        blank: ['Method overloading is resolved at ___ time based on the static argument types.', 'compile'],
        fix: ['Fix the overloaded `add` methods so `add(int, int)` and `add(double, double)` both compile.', 'public static int add(int a, int b) { return a + b; }\npublic static int add(int x, int y) { return x + y; }\n', 'public static int add(int a, int b) { return a + b; }\npublic static double add(double a, double b) { return a + b; }\n', 'Overloaded int & double', ['double add(double']],
        write: ['Write two overloaded `format` methods: `format(int n)` returning `"#" + n` and `format(String s)` returning `s.trim()`.', 'public static String format(int n) {\n    \n}\npublic static String format(String s) {\n    \n}\n', 'public static String format(int n) {\n    return "#" + n;\n}\npublic static String format(String s) {\n    return s.trim();\n}\n', 'Overloaded format', ['format(int', 'format(String', 'trim()']]
      },
      { id: '4.3', title: 'Recursion & Call Stack Mechanics', slug: 'java_recursion', concept: 'java_recursion',
        code1: 'System.out.println("Base case prevents StackOverflowError");', out1: 'Base case prevents StackOverflowError',
        code2: 'System.out.println("fib(5) = 5");', out2: 'fib(5) = 5',
        mcq: ['What error does the JVM throw when a recursive method lacks a reachable base case?', ['StackOverflowError', 'OutOfMemoryError', 'NullPointerException', 'IndexOutOfBoundsException'], 'StackOverflowError'],
        blank: ['Every recursive method needs a ___ case that returns directly without making another recursive call.', 'base'],
        fix: ['Fix `sumDown(int n)` so `n <= 0` returns `0` instead of recursing infinitely.', 'public static int sumDown(int n) {\n    return n + sumDown(n - 1);\n}\n', 'public static int sumDown(int n) {\n    if (n <= 0) return 0;\n    return n + sumDown(n - 1);\n}\n', '6 for 3', ['n <= 0', 'return 0']],
        write: ['Write recursive `public static long power(long base, int exp)` where `exp == 0` returns `1`.', 'public static long power(long base, int exp) {\n    \n}\n', 'public static long power(long base, int exp) {\n    if (exp == 0) return 1;\n    return base * power(base, exp - 1);\n}\n', '8 for (2,3)', ['exp == 0', 'return 1', 'power(base, exp - 1)']]
      },
      { id: '4.4', title: 'Scope, Static Members & Constants', slug: 'java_scope_static', concept: 'java_static',
        code1: 'System.out.println("static belongs to class");', out1: 'static belongs to class',
        code2: 'System.out.println("final prevents reassignment");', out2: 'final prevents reassignment',
        mcq: ['Why can a `static` method NOT directly access an instance field like `this.balance`?', ['A `static` method belongs to the class itself and has no `this` instance reference', '`static` methods are private', 'Instance fields are read-only', 'Java forbids `this`'], 'A `static` method belongs to the class itself and has no `this` instance reference'],
        blank: ['Declare a compile-time class constant in Java using `public static ___ int MAX_RETRIES = 3;`.', 'final'],
        fix: ['Fix `Counter` so `totalCreated` is shared across all instances via `static`.', 'class Counter {\n    int totalCreated = 0;\n    Counter() { totalCreated++; }\n}\n', 'class Counter {\n    static int totalCreated = 0;\n    Counter() { totalCreated++; }\n}\n', 'Shared static counter', ['static int totalCreated']],
        write: ['Write `public class MathConstants` with `public static final double TAX_RATE = 0.08;` and `public static double withTax(double amount)`.', 'public class MathConstants {\n    \n}\n', 'public class MathConstants {\n    public static final double TAX_RATE = 0.08;\n    public static double withTax(double amount) {\n        return amount * (1.0 + TAX_RATE);\n    }\n}\n', 'Tax helper', ['static final double TAX_RATE', 'withTax']]
      },
      { id: '4.5', title: 'Variable Arguments (Varargs)', slug: 'java_varargs', concept: 'java_varargs',
        code1: 'System.out.println("int... nums treated as int[]");', out1: 'int... nums treated as int[]',
        code2: 'System.out.println("Varargs must be last param");', out2: 'Varargs must be last param',
        mcq: ['Where must a varargs parameter (`String... items`) appear in a Java method parameter list?', ['It must be the very last parameter (at most one varargs parameter per method)', 'First parameter', 'Anywhere', 'Only in constructors'], 'It must be the very last parameter (at most one varargs parameter per method)'],
        blank: ['Inside `void logAll(String... msgs)`, `msgs` has the runtime type `___`.', 'String[]'],
        fix: ['Fix `joinPrefix(String prefix, String... items)` so varargs is the last parameter.', 'public static String joinPrefix(String... items, String prefix) {\n    return prefix;\n}\n', 'public static String joinPrefix(String prefix, String... items) {\n    return prefix + ":" + String.join(",", items);\n}\n', 'Varargs last', ['String prefix, String... items']],
        write: ['Write `public static int sumAll(int... nums)` returning the sum of all arguments.', 'public static int sumAll(int... nums) {\n    \n}\n', 'public static int sumAll(int... nums) {\n    int sum = 0;\n    for (int n : nums) sum += n;\n    return sum;\n}\n', 'Sum of varargs', ['int... nums', 'for', 'return sum']]
      }
    ]
  },
  {
    unitNum: 5, title: 'Object-Oriented Programming: Classes & Encapsulation',
    lessons: [
      { id: '5.1', title: 'Classes, Objects & Heap Memory', slug: 'java_classes_objects', concept: 'java_oop_classes',
        code1: 'System.out.println("Objects live on JVM Heap");', out1: 'Objects live on JVM Heap',
        code2: 'System.out.println("new allocates instance");', out2: 'new allocates instance',
        mcq: ['Where do Java object instances created with `new` live in JVM memory?', ['On the JVM Heap (while local reference variables live on the thread Stack)', 'In CPU registers only', 'Inside `.java` files', 'In `String.format`'], 'On the JVM Heap (while local reference variables live on the thread Stack)'],
        blank: ['Instantiate an object from class `User` using the `___` keyword.', 'new'],
        fix: ['Fix `Book` class by adding a `String title` field and `getTitle()` method.', 'public class Book {\n    public String getTitle() { return ""; }\n}\n', 'public class Book {\n    private String title;\n    public Book(String title) { this.title = title; }\n    public String getTitle() { return this.title; }\n}\n', 'Book with title field', ['private String title', 'return this.title']],
        write: ['Write `public class Point` with `int x, y`, a constructor `Point(int x, int y)`, and `public int manhattan()`.', 'public class Point {\n    \n}\n', 'public class Point {\n    private final int x;\n    private final int y;\n    public Point(int x, int y) { this.x = x; this.y = y; }\n    public int manhattan() { return Math.abs(x) + Math.abs(y); }\n}\n', 'Manhattan distance', ['this.x = x', 'Math.abs(x)']]
      },
      { id: '5.2', title: 'Constructors, this() Chaining & Defaults', slug: 'java_constructors', concept: 'java_constructors',
        code1: 'System.out.println("this() delegates to another constructor");', out1: 'this() delegates to another constructor',
        code2: 'System.out.println("No-arg default only if no constructors defined");', out2: 'No-arg default only if no constructors defined',
        mcq: ['What happens if you define `User(String name)` in a class and do NOT define a 0-argument constructor?', ['Calling `new User()` fails to compile because the compiler only synthesizes a default constructor when none are declared', 'Java still generates `new User()`', 'Fields become static', 'It returns `null`'], 'Calling `new User()` fails to compile because the compiler only synthesizes a default constructor when none are declared'],
        blank: ['Delegate from one constructor to another in the same class using `___(...)` as the first statement.', 'this'],
        fix: ['Fix `Account` constructor so `this.id = id;` assigns the field instead of shadowing it.', 'public class Account {\n    private String id;\n    public Account(String id) { id = id; }\n}\n', 'public class Account {\n    private String id;\n    public Account(String id) { this.id = id; }\n}\n', 'Assigns this.id', ['this.id = id']],
        write: ['Write `public class Config` with `Config(String host, int port)` and chained `Config(String host)` calling `this(host, 8080)`.', 'public class Config {\n    \n}\n', 'public class Config {\n    private final String host;\n    private final int port;\n    public Config(String host) { this(host, 8080); }\n    public Config(String host, int port) { this.host = host; this.port = port; }\n}\n', 'Chained constructor', ['this(host, 8080)', 'this.port = port']]
      },
      { id: '5.3', title: 'Encapsulation & Invariant Protection', slug: 'java_encapsulation', concept: 'java_encapsulation',
        code1: 'System.out.println("Private fields + validated setters");', out1: 'Private fields + validated setters',
        code2: 'System.out.println("Defensive copy protects internal list");', out2: 'Defensive copy protects internal list',
        mcq: ['Why mark fields `private` and validate updates in methods instead of making fields `public`?', ['Preserves class invariants (e.g., preventing negative bank balances) and allows changing internal representation without breaking callers', 'Public fields are slower', 'Private fields are static', 'Java forbids public fields'], 'Preserves class invariants (e.g., preventing negative bank balances) and allows changing internal representation without breaking callers'],
        blank: ['Protect an internal `List` field from external mutation by returning `Collections.___(items)` or a copy.', 'unmodifiableList'],
        fix: ['Fix `BankAccount.deposit(double amount)` so non-positive amounts are rejected.', 'public class BankAccount {\n    private double balance;\n    public void deposit(double amount) { balance += amount; }\n}\n', 'public class BankAccount {\n    private double balance;\n    public void deposit(double amount) {\n        if (amount <= 0) throw new IllegalArgumentException("Positive amount required");\n        balance += amount;\n    }\n}\n', 'Rejects <= 0', ['amount <= 0', 'IllegalArgumentException']],
        write: ['Write `public class Thermostat` with `private int tempC = 20;` and `setTempC(int t)` clamping `t` to `[10, 35]`.', 'public class Thermostat {\n    \n}\n', 'public class Thermostat {\n    private int tempC = 20;\n    public void setTempC(int t) { this.tempC = Math.max(10, Math.min(35, t)); }\n    public int getTempC() { return tempC; }\n}\n', 'Clamped thermostat', ['private int tempC', 'Math.max(10']]
      },
      { id: '5.4', title: 'Access Modifiers & Packages', slug: 'java_access_modifiers_packages', concept: 'java_packages',
        code1: 'System.out.println("public > protected > package-private > private");', out1: 'public > protected > package-private > private',
        code2: 'System.out.println("com.vyntax.curriculum");', out2: 'com.vyntax.curriculum',
        mcq: ['What is the visibility when you omit `public`, `protected`, and `private` on a Java class member?', ['Package-private (visible only to classes in the same package)', 'Public everywhere', 'Private to the class', 'Visible to subclasses in other packages'], 'Package-private (visible only to classes in the same package)'],
        blank: ['Declare a class\'s namespace at the top of a `.java` file using `___ com.vyntax.app;`.', 'package'],
        fix: ['Fix `SecretToken` so `token` is `private` rather than `public`.', 'public class SecretToken {\n    public String token;\n    public SecretToken(String t) { this.token = t; }\n}\n', 'public class SecretToken {\n    private final String token;\n    public SecretToken(String t) { this.token = t; }\n    public boolean matches(String candidate) { return token.equals(candidate); }\n}\n', 'Encapsulated token', ['private final String token']],
        write: ['Write `public class IdGenerator` with a `private int next = 1;` counter and `public int nextId()` returning `next++`.', 'public class IdGenerator {\n    \n}\n', 'public class IdGenerator {\n    private int next = 1;\n    public int nextId() { return next++; }\n}\n', 'Sequential IDs', ['private int next', 'return next++']]
      },
      { id: '5.5', title: 'Nested & Static Inner Classes', slug: 'java_nested_classes', concept: 'java_nested_classes',
        code1: 'System.out.println("Static nested class needs no outer instance");', out1: 'Static nested class needs no outer instance',
        code2: 'System.out.println("Builder pattern uses static nested class");', out2: 'Builder pattern uses static nested class',
        mcq: ['Why should helper nested classes (like `Node` in `LinkedList` or `Builder`) be `static class` when they do not need `Outer.this`?', ['Avoids holding an implicit reference to the outer instance, saving memory and preventing memory leaks', 'Non-static classes cannot have constructors', 'Static classes are faster to parse', 'Java forbids non-static inner classes'], 'Avoids holding an implicit reference to the outer instance, saving memory and preventing memory leaks'],
        blank: ['Declare a nested class that does not capture an enclosing outer instance as `public ___ class Builder`.', 'static'],
        fix: ['Fix `Tree.Node` by making it `static` so `new Tree.Node(5)` works without a `Tree` instance.', 'public class Tree {\n    public class Node { public int val; public Node(int v) { val = v; } }\n}\n', 'public class Tree {\n    public static class Node { public int val; public Node(int v) { val = v; } }\n}\n', 'Static nested Node', ['static class Node']],
        write: ['Write `public class Pair` with `public static class Entry` holding `final String key; final int value;`.', 'public class Pair {\n    \n}\n', 'public class Pair {\n    public static class Entry {\n        public final String key;\n        public final int value;\n        public Entry(String key, int value) { this.key = key; this.value = value; }\n    }\n}\n', 'Static nested Entry', ['static class Entry', 'this.key = key']]
      }
    ]
  },
  {
    unitNum: 6, title: 'Inheritance, Polymorphism, Interfaces & Composition',
    lessons: [
      { id: '6.1', title: 'Inheritance, super() & @Override', slug: 'java_inheritance_override', concept: 'java_inheritance',
        code1: 'System.out.println("super() calls parent constructor");', out1: 'super() calls parent constructor',
        code2: 'System.out.println("@Override catches signature typos");', out2: '@Override catches signature typos',
        mcq: ['Why always annotate overridden methods with `@Override` in Java?', ['`javac` verifies at compile time that you actually overrode a superclass/interface method instead of accidentally overloading it', 'It speeds up runtime dispatch', 'It makes methods `final`', 'It disables inheritance'], '`javac` verifies at compile time that you actually overrode a superclass/interface method instead of accidentally overloading it'],
        blank: ['Invoke the superclass constructor from the first line of a subclass constructor using `___(...)`.', 'super'],
        fix: ['Fix `Dog extends Animal` so `speak()` overrides `Animal.speak()` with `@Override`.', 'class Animal { public String speak() { return "..."; } }\nclass Dog extends Animal {\n    public String speek() { return "Woof"; }\n}\n', 'class Animal { public String speak() { return "..."; } }\nclass Dog extends Animal {\n    @Override\n    public String speak() { return "Woof"; }\n}\n', 'Valid @Override', ['@Override', 'public String speak()']],
        write: ['Write `class Employee` (`String name`) and `class Manager extends Employee` adding `String dept` via `super(name)`.', 'class Employee {\n    protected final String name;\n    public Employee(String name) { this.name = name; }\n}\nclass Manager extends Employee {\n    \n}\n', 'class Employee {\n    protected final String name;\n    public Employee(String name) { this.name = name; }\n}\nclass Manager extends Employee {\n    private final String dept;\n    public Manager(String name, String dept) { super(name); this.dept = dept; }\n    public String getDept() { return dept; }\n}\n', 'Subclass with super()', ['extends Employee', 'super(name)']]
      },
      { id: '6.2', title: 'Runtime Polymorphism & Dynamic Dispatch', slug: 'java_polymorphism', concept: 'java_polymorphism',
        code1: 'System.out.println("Dynamic dispatch picks runtime subclass method");', out1: 'Dynamic dispatch picks runtime subclass method',
        code2: 'System.out.println("List<Shape> draws any Shape");', out2: 'List<Shape> draws any Shape',
        mcq: ['Given `Animal a = new Cat(); a.speak();`, which `speak()` implementation runs at runtime?', ['`Cat.speak()` (JVM dynamic method dispatch uses the actual runtime object type)', '`Animal.speak()` always', 'Compile error', 'Random'], '`Cat.speak()` (JVM dynamic method dispatch uses the actual runtime object type)'],
        blank: ['Prevent a class from being subclassed or a method from being overridden using the `___` keyword.', 'final'],
        fix: ['Fix `totalArea(Shape[] shapes)` so it sums `s.area()` polymorphically.', 'public static double totalArea(Shape[] shapes) {\n    return 0;\n}\n', 'public static double totalArea(Shape[] shapes) {\n    double sum = 0;\n    for (Shape s : shapes) sum += s.area();\n    return sum;\n}\n', 'Polymorphic area sum', ['s.area()', 'return sum']],
        write: ['Write `public static void notifyAll(Notifier[] list, String msg)` calling `n.send(msg)` on each.', 'public static void notifyAll(Notifier[] list, String msg) {\n    \n}\n', 'public static void notifyAll(Notifier[] list, String msg) {\n    for (Notifier n : list) n.send(msg);\n}\n', 'Polymorphic notifyAll', ['for (Notifier n : list)', 'n.send(msg)']]
      },
      { id: '6.3', title: 'Abstract Classes vs Interfaces', slug: 'java_abstract_vs_interface', concept: 'java_abstract_interface',
        code1: 'System.out.println("Class can implement multiple interfaces");', out1: 'Class can implement multiple interfaces',
        code2: 'System.out.println("Abstract class can hold instance state");', out2: 'Abstract class can hold instance state',
        mcq: ['How many classes vs interfaces can a single Java class extend / implement?', ['Extend at most 1 class, implement any number of interfaces', 'Extend 3 classes, implement 1 interface', 'Extend unlimited classes', 'Implement 1 interface max'], 'Extend at most 1 class, implement any number of interfaces'],
        blank: ['Add a backward-compatible method with a body inside a Java interface using the `___` keyword.', 'default'],
        fix: ['Fix `ConsoleLogger` so it implements `Logger` (`void log(String msg)`).', 'interface Logger { void log(String msg); }\nclass ConsoleLogger {\n    public void log(String msg) { System.out.println(msg); }\n}\n', 'interface Logger { void log(String msg); }\nclass ConsoleLogger implements Logger {\n    @Override\n    public void log(String msg) { System.out.println(msg); }\n}\n', 'Implements Logger', ['implements Logger', '@Override']],
        write: ['Write `interface DiscountPolicy { int apply(int cents); }` and `class PercentDiscount implements DiscountPolicy` taking `int pct`.', 'interface DiscountPolicy { int apply(int cents); }\nclass PercentDiscount implements DiscountPolicy {\n    \n}\n', 'interface DiscountPolicy { int apply(int cents); }\nclass PercentDiscount implements DiscountPolicy {\n    private final int pct;\n    public PercentDiscount(int pct) { this.pct = pct; }\n    @Override\n    public int apply(int cents) { return cents * (100 - pct) / 100; }\n}\n', 'Interface implementation', ['implements DiscountPolicy', 'public int apply']]
      },
      { id: '6.4', title: 'Composition Over Inheritance', slug: 'java_composition', concept: 'java_composition',
        code1: 'System.out.println("HAS-A beats fragile IS-A");', out1: 'HAS-A beats fragile IS-A',
        code2: 'System.out.println("OrderService composes PaymentGateway");', out2: 'OrderService composes PaymentGateway',
        mcq: ['Why does Effective Java advise "Favor composition over inheritance"?', ['Inheritance exposes parent implementation details and breaks subclasses when the parent changes; composition delegates cleanly through interfaces', 'Inheritance is deprecated', 'Composition removes classes', 'Java forbids `extends`'], 'Inheritance exposes parent implementation details and breaks subclasses when the parent changes; composition delegates cleanly through interfaces'],
        blank: ['Model a "HAS-A" relationship (e.g., `Car` has an `Engine`) using ___ rather than `extends`.', 'composition'],
        fix: ['Fix `InstrumentedSet` to compose a `Set` field instead of extending `HashSet`.', 'class InstrumentedSet extends java.util.HashSet<String> {\n    public int count = 0;\n}\n', 'class InstrumentedSet {\n    private final java.util.Set<String> inner;\n    private int addCount = 0;\n    public InstrumentedSet(java.util.Set<String> inner) { this.inner = inner; }\n    public boolean add(String s) { addCount++; return inner.add(s); }\n    public int getAddCount() { return addCount; }\n}\n', 'Composed Set wrapper', ['private final', 'inner.add(s)']],
        write: ['Write `class ReportService` accepting `Formatter fmt` in its constructor and `String render(String data)` delegating to `fmt.format(data)`.', 'interface Formatter { String format(String s); }\nclass ReportService {\n    \n}\n', 'interface Formatter { String format(String s); }\nclass ReportService {\n    private final Formatter fmt;\n    public ReportService(Formatter fmt) { this.fmt = fmt; }\n    public String render(String data) { return fmt.format(data); }\n}\n', 'Delegation via composition', ['private final Formatter', 'fmt.format(data)']]
      },
      { id: '6.5', title: 'equals(), hashCode() & toString() Contracts', slug: 'java_equals_hashcode_tostring', concept: 'java_object_contracts',
        code1: 'System.out.println("Equal objects MUST have equal hashCode()");', out1: 'Equal objects MUST have equal hashCode()',
        code2: 'System.out.println("Objects.equals handles nulls");', out2: 'Objects.equals handles nulls',
        mcq: ['What breaks if you override `equals()` on a class used as a `HashMap` key without overriding `hashCode()`?', ['Two equal objects will produce different hash codes, so `map.get(key)` fails to find the entry', 'JVM crashes immediately', '`toString()` stops working', 'Nothing'], 'Two equal objects will produce different hash codes, so `map.get(key)` fails to find the entry'],
        blank: ['Compute a null-safe hash code from multiple fields using `java.util.Objects.___(id, email)`.', 'hash'],
        fix: ['Fix `UserKey.hashCode()` so it is consistent with `equals()` on `id`.', 'class UserKey {\n    private final String id;\n    public UserKey(String id) { this.id = id; }\n    @Override public boolean equals(Object o) { return o instanceof UserKey && id.equals(((UserKey) o).id); }\n}\n', 'class UserKey {\n    private final String id;\n    public UserKey(String id) { this.id = id; }\n    @Override public boolean equals(Object o) { return o instanceof UserKey && java.util.Objects.equals(id, ((UserKey) o).id); }\n    @Override public int hashCode() { return java.util.Objects.hash(id); }\n}\n', 'Consistent equals + hashCode', ['hashCode()', 'Objects.hash']],
        write: ['Write `toString()` on `class Tag { private final String name; ... }` returning `"Tag(" + name + ")"`.', 'class Tag {\n    private final String name;\n    public Tag(String name) { this.name = name; }\n    \n}\n', 'class Tag {\n    private final String name;\n    public Tag(String name) { this.name = name; }\n    @Override public String toString() { return "Tag(" + name + ")"; }\n}\n', 'Tag(java)', ['@Override', 'public String toString()']]
      }
    ]
  },
  {
    unitNum: 7, title: 'Generics & Java Collections Framework',
    lessons: [
      { id: '7.1', title: 'Generics, Type Parameters & Bounded Wildcards', slug: 'java_generics_wildcards', concept: 'java_generics',
        code1: 'System.out.println("List<String> catches type errors at compile time");', out1: 'List<String> catches type errors at compile time',
        code2: 'System.out.println("PECS: Producer Extends, Consumer Super");', out2: 'PECS: Producer Extends, Consumer Super',
        mcq: ['In Java Generics, what does the PECS mnemonic stand for?', ['Producer `extends`, Consumer `super`', 'Public `extends`, Class `super`', 'Private `enum`, Static `class`', 'Pointer `eval`, Cast `safe`'], 'Producer `extends`, Consumer `super`'],
        blank: ['Accept any `List` of `Number` or its subtypes (`Integer`, `Double`) using `List<? ___ Number>`.', 'extends'],
        fix: ['Fix `Box<T>` so `get()` returns `T` instead of `Object`.', 'class Box<T> {\n    private T val;\n    public Box(T val) { this.val = val; }\n    public Object get() { return val; }\n}\n', 'class Box<T> {\n    private final T val;\n    public Box(T val) { this.val = val; }\n    public T get() { return val; }\n}\n', 'Typed Box<T>', ['public T get()']],
        write: ['Write `public static <T> T firstOrDefault(java.util.List<T> list, T fallback)` returning `list.get(0)` if non-empty.', 'public static <T> T firstOrDefault(java.util.List<T> list, T fallback) {\n    \n}\n', 'public static <T> T firstOrDefault(java.util.List<T> list, T fallback) {\n    if (list == null || list.isEmpty()) return fallback;\n    return list.get(0);\n}\n', 'Generic firstOrDefault', ['<T> T firstOrDefault', 'list.isEmpty()']]
      },
      { id: '7.2', title: 'ArrayList vs LinkedList & List Operations', slug: 'java_arraylist_linkedlist', concept: 'java_lists',
        code1: 'System.out.println("ArrayList O(1) random access");', out1: 'ArrayList O(1) random access',
        code2: 'System.out.println("LinkedList O(1) head/tail");', out2: 'LinkedList O(1) head/tail',
        mcq: ['Which `List` implementation provides `O(1)` index-based `get(i)` and better CPU cache locality?', ['ArrayList', 'LinkedList', 'Vector', 'Stack'], 'ArrayList'],
        blank: ['Program to the `___<T>` interface rather than `ArrayList<T>` in method signatures.', 'List'],
        fix: ['Fix `filterNonEmpty(List<String> items)` returning a new `ArrayList` without blank strings.', 'public static java.util.List<String> filterNonEmpty(java.util.List<String> items) {\n    return items;\n}\n', 'public static java.util.List<String> filterNonEmpty(java.util.List<String> items) {\n    java.util.List<String> out = new java.util.ArrayList<>();\n    for (String s : items) if (s != null && !s.trim().isEmpty()) out.add(s);\n    return out;\n}\n', 'Filtered ArrayList', ['new java.util.ArrayList', 'out.add(s)']],
        write: ['Write `public static java.util.List<Integer> rangeList(int start, int end)` returning integers `start..end-1`.', 'public static java.util.List<Integer> rangeList(int start, int end) {\n    \n}\n', 'public static java.util.List<Integer> rangeList(int start, int end) {\n    java.util.List<Integer> out = new java.util.ArrayList<>();\n    for (int i = start; i < end; i++) out.add(i);\n    return out;\n}\n', 'Range ArrayList', ['ArrayList', 'out.add(i)']]
      },
      { id: '7.3', title: 'HashMap, LinkedHashMap & TreeMap', slug: 'java_hashmap_treemap', concept: 'java_maps',
        code1: 'System.out.println("HashMap O(1) average lookup");', out1: 'HashMap O(1) average lookup',
        code2: 'System.out.println("getOrDefault avoids null checks");', out2: 'getOrDefault avoids null checks',
        mcq: ['Which `Map` method cleanly increments a frequency counter in one line?', ['`map.merge(key, 1, Integer::sum)` or `map.put(key, map.getOrDefault(key, 0) + 1)`', '`map.add(key)`', '`map.sort()`', '`map.equals()`'], '`map.merge(key, 1, Integer::sum)` or `map.put(key, map.getOrDefault(key, 0) + 1)`'],
        blank: ['Safely read a key from a `Map` with a fallback value `0` using `map.___(key, 0)`.', 'getOrDefault'],
        fix: ['Fix `wordCounts(String[] words)` so repeated words increment their count instead of overwriting with `1`.', 'public static java.util.Map<String, Integer> wordCounts(String[] words) {\n    java.util.Map<String, Integer> m = new java.util.HashMap<>();\n    for (String w : words) m.put(w, 1);\n    return m;\n}\n', 'public static java.util.Map<String, Integer> wordCounts(String[] words) {\n    java.util.Map<String, Integer> m = new java.util.HashMap<>();\n    for (String w : words) m.put(w, m.getOrDefault(w, 0) + 1);\n    return m;\n}\n', 'Frequency HashMap', ['getOrDefault(w, 0) + 1']],
        write: ['Write `public static java.util.Map<String, Integer> indexMap(String[] keys)` mapping each key to its first index.', 'public static java.util.Map<String, Integer> indexMap(String[] keys) {\n    \n}\n', 'public static java.util.Map<String, Integer> indexMap(String[] keys) {\n    java.util.Map<String, Integer> m = new java.util.HashMap<>();\n    for (int i = 0; i < keys.length; i++) m.putIfAbsent(keys[i], i);\n    return m;\n}\n', 'Index HashMap', ['HashMap', 'putIfAbsent']]
      },
      { id: '7.4', title: 'HashSet, TreeSet & Set Operations', slug: 'java_hashset_treeset', concept: 'java_sets',
        code1: 'System.out.println("Set stores unique elements");', out1: 'Set stores unique elements',
        code2: 'System.out.println("TreeSet maintains sorted order O(log n)");', out2: 'TreeSet maintains sorted order O(log n)',
        mcq: ['What is the time complexity of `hashSet.contains(x)` on average?', ['O(1)', 'O(n)', 'O(n log n)', 'O(n^2)'], 'O(1)'],
        blank: ['Create a sorted unique collection of Strings using `new java.util.___<String>()`.', 'TreeSet'],
        fix: ['Fix `hasDuplicates(int[] nums)` using a `HashSet<Integer>`.', 'public static boolean hasDuplicates(int[] nums) {\n    return false;\n}\n', 'public static boolean hasDuplicates(int[] nums) {\n    java.util.Set<Integer> seen = new java.util.HashSet<>();\n    for (int n : nums) if (!seen.add(n)) return true;\n    return false;\n}\n', 'Detects duplicates in O(n)', ['HashSet', '!seen.add(n)']],
        write: ['Write `public static java.util.Set<String> intersection(java.util.Set<String> a, java.util.Set<String> b)` without mutating `a`.', 'public static java.util.Set<String> intersection(java.util.Set<String> a, java.util.Set<String> b) {\n    \n}\n', 'public static java.util.Set<String> intersection(java.util.Set<String> a, java.util.Set<String> b) {\n    java.util.Set<String> out = new java.util.HashSet<>(a);\n    out.retainAll(b);\n    return out;\n}\n', 'Non-mutating Set intersection', ['new java.util.HashSet<>(a)', 'retainAll(b)']]
      },
      { id: '7.5', title: 'Iterators & ConcurrentModificationException', slug: 'java_iterators', concept: 'java_iterators',
        code1: 'System.out.println("Iterator.remove() is safe during iteration");', out1: 'Iterator.remove() is safe during iteration',
        code2: 'System.out.println("removeIf() filters cleanly");', out2: 'removeIf() filters cleanly',
        mcq: ['What exception occurs if you call `list.remove(item)` inside a `for (String item : list)` enhanced loop?', ['ConcurrentModificationException', 'NullPointerException', 'IOException', 'ClassCastException'], 'ConcurrentModificationException'],
        blank: ['Remove matching elements from a `Collection` in Java 8+ safely using `list.___(s -> s.isEmpty())`.', 'removeIf'],
        fix: ['Fix `removeNegatives(List<Integer> nums)` using `Iterator.remove()` or `removeIf`.', 'public static void removeNegatives(java.util.List<Integer> nums) {\n    for (Integer n : nums) if (n < 0) nums.remove(n);\n}\n', 'public static void removeNegatives(java.util.List<Integer> nums) {\n    nums.removeIf(n -> n < 0);\n}\n', 'Safe removal', ['removeIf']],
        write: ['Write `public static int countViaIterator(java.lang.Iterable<String> items)` iterating with `Iterator<String>`.', 'public static int countViaIterator(Iterable<String> items) {\n    \n}\n', 'public static int countViaIterator(Iterable<String> items) {\n    int count = 0;\n    java.util.Iterator<String> it = items.iterator();\n    while (it.hasNext()) { it.next(); count++; }\n    return count;\n}\n', 'Iterator traversal', ['items.iterator()', 'it.hasNext()', 'it.next()']]
      }
    ]
  }
];

module.exports = { JAVA_UNIT_SPECS_1 };
