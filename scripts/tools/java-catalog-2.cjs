/**
 * Units 8–13: Comparable/Enums/Records/Annotations/Reflection, Exceptions & File I/O,
 * Modern Java (Lambdas/Streams/Optional/Pattern Matching), Concurrency & Virtual Threads,
 * DSA Linear Structures, DSA Trees/Heaps/Graphs/Sorting.
 */
const JAVA_UNIT_SPECS_2 = [
  {
    unitNum: 8, title: 'Comparable, Enums, Records, Annotations & Reflection',
    lessons: [
      { id: '8.1', title: 'Comparable vs Comparator', slug: 'java_comparable_comparator', concept: 'java_comparator',
        code1: 'System.out.println("Comparator.comparingInt(User::age)");', out1: 'Comparator.comparingInt(User::age)',
        code2: 'System.out.println("Integer.compare avoids overflow");', out2: 'Integer.compare avoids overflow',
        mcq: ['Why use `Integer.compare(a, b)` instead of `a - b` inside a Java `Comparator`?', ['`a - b` can suffer signed 32-bit integer overflow when `a` and `b` have opposite signs near `Integer.MAX_VALUE`', '`a - b` does not compile', '`Integer.compare` returns a boolean', 'It sorts descending'], '`a - b` can suffer signed 32-bit integer overflow when `a` and `b` have opposite signs near `Integer.MAX_VALUE`'],
        blank: ['Chain secondary sort keys in Java 8+ using `Comparator.comparing(User::role).___(User::name)`.', 'thenComparing'],
        fix: ['Fix `compareIntsSafe(int a, int b)` using `Integer.compare`.', 'public static int compareIntsSafe(int a, int b) {\n    return a - b;\n}\n', 'public static int compareIntsSafe(int a, int b) {\n    return Integer.compare(a, b);\n}\n', 'Overflow-safe compare', ['Integer.compare(a, b)']],
        write: ['Write `public static void sortByLength(java.util.List<String> words)` sorting shortest-first with `Comparator.comparingInt(String::length)`.', 'public static void sortByLength(java.util.List<String> words) {\n    \n}\n', 'public static void sortByLength(java.util.List<String> words) {\n    words.sort(java.util.Comparator.comparingInt(String::length));\n}\n', 'Sort by length', ['words.sort', 'comparingInt']]
      },
      { id: '8.2', title: 'Rich Java Enums & EnumSet/EnumMap', slug: 'java_enums', concept: 'java_enums',
        code1: 'System.out.println("Java enums are full classes");', out1: 'Java enums are full classes',
        code2: 'System.out.println("EnumMap uses bit-packed array");', out2: 'EnumMap uses bit-packed array',
        mcq: ['Why is `EnumMap<Status, Handler>` faster and more compact than `HashMap<Status, Handler>`?', ['`EnumMap` is backed by a flat array indexed by `enum.ordinal()`, requiring zero hashing', '`EnumMap` skips keys', '`HashMap` forbids enums', '`EnumMap` is immutable'], '`EnumMap` is backed by a flat array indexed by `enum.ordinal()`, requiring zero hashing'],
        blank: ['Retrieve an enum constant from its exact String name using `Status.___("ACTIVE")`.', 'valueOf'],
        fix: ['Fix `OrderStatus` enum to attach an `int code` field to each constant.', 'enum OrderStatus { PENDING, PAID }\n', 'enum OrderStatus {\n    PENDING(1), PAID(2);\n    private final int code;\n    OrderStatus(int code) { this.code = code; }\n    public int getCode() { return code; }\n}\n', 'Rich enum with field', ['PENDING(1)', 'private final int code']],
        write: ['Write `enum Priority { LOW(1), MEDIUM(2), HIGH(3); ... }` with `public int weight()` returning the int value.', 'enum Priority {\n    \n}\n', 'enum Priority {\n    LOW(1), MEDIUM(2), HIGH(3);\n    private final int w;\n    Priority(int w) { this.w = w; }\n    public int weight() { return w; }\n}\n', 'Weighted enum', ['LOW(1)', 'weight()']]
      },
      { id: '8.3', title: 'Java Records & Compact Constructors', slug: 'java_records', concept: 'java_records',
        code1: 'System.out.println("record Point(int x, int y) {}");', out1: 'record Point(int x, int y) {}',
        code2: 'System.out.println("Records auto-generate equals/hashCode/toString");', out2: 'Records auto-generate equals/hashCode/toString',
        mcq: ['What does `public record Money(long cents, String currency) {}` automatically generate?', ['`final` fields, canonical constructor, accessor methods (`cents()`, `currency()`), `equals()`, `hashCode()`, and `toString()`', 'Mutable setters', 'SQL tables', 'A `main` method'], '`final` fields, canonical constructor, accessor methods (`cents()`, `currency()`), `equals()`, `hashCode()`, and `toString()`'],
        blank: ['Validate record components concisely using a ___ constructor (`public Money { if (cents < 0) throw ...; }`).', 'compact'],
        fix: ['Fix `UserDto` record compact constructor to reject blank `email`.', 'public record UserDto(String email) {\n    public UserDto(String email) { this.email = email; }\n}\n', 'public record UserDto(String email) {\n    public UserDto {\n        if (email == null || email.trim().isEmpty()) throw new IllegalArgumentException("Email required");\n    }\n}\n', 'Validated compact constructor', ['IllegalArgumentException', 'public UserDto']],
        write: ['Write `public record LineItem(String sku, int qty, int unitCents)` with `public int totalCents() { return qty * unitCents; }`.', 'public record LineItem(String sku, int qty, int unitCents) {\n    \n}\n', 'public record LineItem(String sku, int qty, int unitCents) {\n    public int totalCents() { return qty * unitCents; }\n}\n', 'Record method', ['record LineItem', 'totalCents()']]
      },
      { id: '8.4', title: 'Annotations & Compile-Time Metadata', slug: 'java_annotations', concept: 'java_annotations',
        code1: 'System.out.println("@Retention(RetentionPolicy.RUNTIME)");', out1: '@Retention(RetentionPolicy.RUNTIME)',
        code2: 'System.out.println("@Target(ElementType.METHOD)");', out2: '@Target(ElementType.METHOD)',
        mcq: ['Which `@Retention` policy must a custom annotation use if Spring or JUnit needs to inspect it at runtime?', ['RetentionPolicy.RUNTIME', 'RetentionPolicy.SOURCE', 'RetentionPolicy.CLASS', 'RetentionPolicy.NONE'], 'RetentionPolicy.RUNTIME'],
        blank: ['Restrict where a custom annotation can be placed (e.g., methods only) using `@___(ElementType.METHOD)`.', 'Target'],
        fix: ['Fix `@Timed` annotation so it is retained at runtime.', '@interface Timed {}\n', '@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME)\n@interface Timed {}\n', 'Runtime retention', ['RetentionPolicy.RUNTIME']],
        write: ['Write `@interface RoleRequired { String value(); }` with `@Retention(RetentionPolicy.RUNTIME)`.', '// Define @RoleRequired\n', '@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME)\n@interface RoleRequired {\n    String value();\n}\n', 'Custom annotation', ['@interface RoleRequired', 'String value()']]
      },
      { id: '8.5', title: 'Reflection Fundamentals', slug: 'java_reflection', concept: 'java_reflection',
        code1: 'System.out.println(String.class.getSimpleName());', out1: 'String',
        code2: 'System.out.println("Reflection inspects Class<?> at runtime");', out2: 'Reflection inspects Class<?> at runtime',
        mcq: ['How do frameworks like Jackson and Spring discover fields and annotations on arbitrary classes?', ['Using the Java Reflection API (`obj.getClass().getDeclaredFields()`, `getAnnotation(...)`)', 'By reading `.java` files on disk', 'By running `javac` at runtime', 'Using CSS selectors'], 'Using the Java Reflection API (`obj.getClass().getDeclaredFields()`, `getAnnotation(...)`)'],
        blank: ['Obtain the runtime `Class<?>` metadata object of `User` via `User.___`.', 'class'],
        fix: ['Fix `classNameOf(Object obj)` returning `"null"` if `obj == null`, else `obj.getClass().getSimpleName()`.', 'public static String classNameOf(Object obj) {\n    return obj.getClass().getSimpleName();\n}\n', 'public static String classNameOf(Object obj) {\n    return obj == null ? "null" : obj.getClass().getSimpleName();\n}\n', 'Null-safe class name', ['obj == null', 'getSimpleName()']],
        write: ['Write `public static int countDeclaredMethods(Class<?> clazz)` returning `clazz.getDeclaredMethods().length`.', 'public static int countDeclaredMethods(Class<?> clazz) {\n    \n}\n', 'public static int countDeclaredMethods(Class<?> clazz) {\n    return clazz.getDeclaredMethods().length;\n}\n', 'Count declared methods', ['getDeclaredMethods().length']]
      }
    ]
  },
  {
    unitNum: 9, title: 'Exception Handling, File I/O & NIO.2',
    lessons: [
      { id: '9.1', title: 'Exception Hierarchy: Checked vs Unchecked', slug: 'java_exception_hierarchy', concept: 'java_exceptions',
        code1: 'System.out.println("RuntimeException = unchecked");', out1: 'RuntimeException = unchecked',
        code2: 'System.out.println("IOException = checked");', out2: 'IOException = checked',
        mcq: ['What is the difference between checked exceptions (`IOException`) and unchecked exceptions (`RuntimeException`)?', ['Checked exceptions must be caught or declared with `throws`; unchecked exceptions represent programming/validation errors and do not require `throws`', 'Unchecked exceptions cannot be caught', 'Checked exceptions crash `javac`', 'There is no difference'], 'Checked exceptions must be caught or declared with `throws`; unchecked exceptions represent programming/validation errors and do not require `throws`'],
        blank: ['All exceptions and errors in Java inherit from `java.lang.___`.', 'Throwable'],
        fix: ['Fix `parseIntSafe(String s, int fallback)` so `NumberFormatException` returns `fallback`.', 'public static int parseIntSafe(String s, int fallback) {\n    return Integer.parseInt(s);\n}\n', 'public static int parseIntSafe(String s, int fallback) {\n    try {\n        return Integer.parseInt(s);\n    } catch (NumberFormatException e) {\n        return fallback;\n    }\n}\n', 'Catches NumberFormatException', ['NumberFormatException', 'return fallback']],
        write: ['Write `public static void requireNonBlank(String val, String field)` throwing `IllegalArgumentException` if null or blank.', 'public static void requireNonBlank(String val, String field) {\n    \n}\n', 'public static void requireNonBlank(String val, String field) {\n    if (val == null || val.trim().isEmpty()) {\n        throw new IllegalArgumentException(field + " must not be blank");\n    }\n}\n', 'Throws IllegalArgumentException', ['IllegalArgumentException', 'trim().isEmpty()']]
      },
      { id: '9.2', title: 'Custom Domain Exceptions & Try-With-Resources', slug: 'java_custom_exceptions_twr', concept: 'java_try_with_resources',
        code1: 'System.out.println("AutoCloseable closes automatically");', out1: 'AutoCloseable closes automatically',
        code2: 'System.out.println("try (var r = open()) { ... }");', out2: 'try (var r = open()) { ... }',
        mcq: ['What interface must a resource implement to be used inside `try (Resource r = ...)`?', ['java.lang.AutoCloseable', 'java.io.Serializable', 'java.lang.Comparable', 'java.lang.Cloneable'], 'java.lang.AutoCloseable'],
        blank: ['Use `try (BufferedReader br = ...)` (try-with-___) so streams close automatically even when exceptions occur.', 'resources'],
        fix: ['Fix `InsufficientFundsException` so it extends `RuntimeException` and stores `shortfall`.', 'class InsufficientFundsException {}\n', 'class InsufficientFundsException extends RuntimeException {\n    private final double shortfall;\n    public InsufficientFundsException(double shortfall) {\n        super("Shortfall: " + shortfall);\n        this.shortfall = shortfall;\n    }\n    public double getShortfall() { return shortfall; }\n}\n', 'Custom RuntimeException', ['extends RuntimeException', 'super(']],
        write: ['Write `class NotFoundException extends RuntimeException` with constructor `(String entity, String id)`.', 'class NotFoundException extends RuntimeException {\n    \n}\n', 'class NotFoundException extends RuntimeException {\n    public NotFoundException(String entity, String id) {\n        super(entity + " not found: " + id);\n    }\n}\n', 'Custom NotFoundException', ['extends RuntimeException', 'super(']]
      },
      { id: '9.3', title: 'Classic File I/O & Buffered Streams', slug: 'java_file_io_streams', concept: 'java_file_io',
        code1: 'System.out.println("BufferedReader reduces syscalls");', out1: 'BufferedReader reduces syscalls',
        code2: 'System.out.println("UTF-8 explicit charset");', out2: 'UTF-8 explicit charset',
        mcq: ['Why always specify `StandardCharsets.UTF_8` when reading/writing text files in Java?', ['Avoids platform-dependent default encoding bugs between Windows, macOS, and Linux', 'UTF-8 is binary', 'Removes `IOException`', 'Compresses files'], 'Avoids platform-dependent default encoding bugs between Windows, macOS, and Linux'],
        blank: ['Wrap `FileReader` in a `___Reader` to buffer disk reads and use `.readLine()`.', 'Buffered'],
        fix: ['Fix `countNonEmptyLines(java.util.List<String> lines)` counting trimmed non-empty lines.', 'public static int countNonEmptyLines(java.util.List<String> lines) {\n    return lines.size();\n}\n', 'public static int countNonEmptyLines(java.util.List<String> lines) {\n    int c = 0;\n    for (String l : lines) if (l != null && !l.trim().isEmpty()) c++;\n    return c;\n}\n', 'Counts non-empty lines', ['!l.trim().isEmpty()']],
        write: ['Write `public static String toCsvLine(String... cols)` joining columns with `","`.', 'public static String toCsvLine(String... cols) {\n    \n}\n', 'public static String toCsvLine(String... cols) {\n    return String.join(",", cols);\n}\n', 'CSV row helper', ['String.join']]
      },
      { id: '9.4', title: 'Modern Java NIO.2 (Path, Files)', slug: 'java_nio2_files', concept: 'java_nio',
        code1: 'System.out.println("Path.of(\\"data\\", \\"app.json\\")");', out1: 'Path.of("data", "app.json")',
        code2: 'System.out.println("Files.readString(path)");', out2: 'Files.readString(path)',
        mcq: ['Which modern NIO.2 method reads an entire UTF-8 text file into a `String` in one line?', ['`Files.readString(Path.of("..."))`', '`new File().readAll()`', '`System.in.readString()`', '`Arrays.read()`'], '`Files.readString(Path.of("..."))`'],
        blank: ['Construct OS-independent file paths in Java 11+ using `Path.___("logs", "app.log")`.', 'of'],
        fix: ['Fix `hasExtension(String fileName, String ext)` matching case-insensitively.', 'public static boolean hasExtension(String fileName, String ext) {\n    return fileName.endsWith(ext);\n}\n', 'public static boolean hasExtension(String fileName, String ext) {\n    if (fileName == null || ext == null) return false;\n    return fileName.toLowerCase().endsWith(ext.toLowerCase());\n}\n', 'Case-insensitive extension check', ['toLowerCase().endsWith']],
        write: ['Write `public static String sanitizeFileName(String raw)` replacing non-alphanumeric chars (except `.` and `-`) with `_`.', 'public static String sanitizeFileName(String raw) {\n    \n}\n', 'public static String sanitizeFileName(String raw) {\n    return raw.replaceAll("[^a-zA-Z0-9._-]", "_");\n}\n', 'Safe filename sanitizer', ['replaceAll']]
      },
      { id: '9.5', title: 'Serialization & JSON Alternatives', slug: 'java_serialization', concept: 'java_serialization',
        code1: 'System.out.println("transient excludes field from serialization");', out1: 'transient excludes field from serialization',
        code2: 'System.out.println("Prefer JSON/Protobuf over Java ObjectInputStream");', out2: 'Prefer JSON/Protobuf over Java ObjectInputStream',
        mcq: ['Why do modern security guidelines warn against deserializing untrusted bytes with `ObjectInputStream`?', ['Java native deserialization can trigger arbitrary gadget-chain code execution; prefer JSON (Jackson) or Protobuf', 'It is too fast', 'It loses `int` values', 'It only works on Windows'], 'Java native deserialization can trigger arbitrary gadget-chain code execution; prefer JSON (Jackson) or Protobuf'],
        blank: ['Mark sensitive fields (like `password`) with `___` so Java serialization skips them.', 'transient'],
        fix: ['Fix `SessionData` so `secretKey` is `transient`.', 'class SessionData implements java.io.Serializable {\n    private String userId;\n    private String secretKey;\n}\n', 'class SessionData implements java.io.Serializable {\n    private static final long serialVersionUID = 1L;\n    private String userId;\n    private transient String secretKey;\n}\n', 'Transient secretKey', ['transient String secretKey']],
        write: ['Write `public static String toJsonKv(String key, String val)` returning `{"key":"val"}`.', 'public static String toJsonKv(String key, String val) {\n    \n}\n', 'public static String toJsonKv(String key, String val) {\n    return "{\\"" + key + "\\":\\"" + val + "\\"}";\n}\n', 'Simple JSON builder', ['return', '\\":\\"']]
      }
    ]
  },
  {
    unitNum: 10, title: 'Modern Java: Lambdas, Streams, Optional & Pattern Matching',
    lessons: [
      { id: '10.1', title: 'Lambda Expressions & Functional Interfaces', slug: 'java_lambdas_functional', concept: 'java_lambdas',
        code1: 'System.out.println("@FunctionalInterface has 1 abstract method");', out1: '@FunctionalInterface has 1 abstract method',
        code2: 'System.out.println("Predicate, Function, Consumer, Supplier");', out2: 'Predicate, Function, Consumer, Supplier',
        mcq: ['What qualifies an interface to be implemented by a Java lambda expression?', ['It is a `@FunctionalInterface` with exactly one abstract method', 'It has zero methods', 'It extends `Thread`', 'It has 5 abstract methods'], 'It is a `@FunctionalInterface` with exactly one abstract method'],
        blank: ['Standard functional interface `___<T, R>` takes a `T` and returns an `R`.', 'Function'],
        fix: ['Fix `@FunctionalInterface interface IntOp` so it has only one abstract method.', '@FunctionalInterface\ninterface IntOp { int apply(int a, int b); int extra(); }\n', '@FunctionalInterface\ninterface IntOp { int apply(int a, int b); }\n', 'Valid FunctionalInterface', ['@FunctionalInterface', 'int apply(int a, int b)']],
        write: ['Write `public static int applyTwice(int x, java.util.function.IntUnaryOperator fn)` returning `fn.applyAsInt(fn.applyAsInt(x))`.', 'public static int applyTwice(int x, java.util.function.IntUnaryOperator fn) {\n    \n}\n', 'public static int applyTwice(int x, java.util.function.IntUnaryOperator fn) {\n    return fn.applyAsInt(fn.applyAsInt(x));\n}\n', 'Higher-order Java function', ['applyAsInt(fn.applyAsInt(x))']]
      },
      { id: '10.2', title: 'Stream API Pipelines (filter, map, collect)', slug: 'java_stream_api', concept: 'java_streams',
        code1: 'System.out.println("Streams are lazy until terminal op");', out1: 'Streams are lazy until terminal op',
        code2: 'System.out.println(".stream().filter(...).map(...).toList()");', out2: '.stream().filter(...).map(...).toList()',
        mcq: ['When do intermediate Stream operations like `.filter()` and `.map()` actually execute?', ['Lazily, only when a terminal operation (`.toList()`, `.collect()`, `.count()`, `.forEach()`) is invoked', 'Immediately on `.filter()`', 'In a separate JVM', 'Never'], 'Lazily, only when a terminal operation (`.toList()`, `.collect()`, `.count()`, `.forEach()`) is invoked'],
        blank: ['Flatten nested `List<List<T>>` into a single `Stream<T>` using `.___(Collection::stream)`.', 'flatMap'],
        fix: ['Fix `upperNames(List<String> names)` so it filters out nulls and maps to uppercase.', 'public static java.util.List<String> upperNames(java.util.List<String> names) {\n    return names.stream().map(String::toUpperCase).toList();\n}\n', 'public static java.util.List<String> upperNames(java.util.List<String> names) {\n    return names.stream().filter(java.util.Objects::nonNull).map(String::toUpperCase).toList();\n}\n', 'Null-safe Stream pipeline', ['filter(', 'map(String::toUpperCase)']],
        write: ['Write `public static long countEven(java.util.List<Integer> nums)` using `nums.stream().filter(...).count()`.', 'public static long countEven(java.util.List<Integer> nums) {\n    \n}\n', 'public static long countEven(java.util.List<Integer> nums) {\n    return nums.stream().filter(n -> n != null && n % 2 == 0).count();\n}\n', 'Stream countEven', ['.stream()', '.filter(', '.count()']]
      },
      { id: '10.3', title: 'Optional<T> & Null-Safe Design', slug: 'java_optional', concept: 'java_optional',
        code1: 'System.out.println("Optional.ofNullable(x).orElse(default)");', out1: 'Optional.ofNullable(x).orElse(default)',
        code2: 'System.out.println("Never call .get() without check");', out2: 'Never call .get() without check',
        mcq: ['What is the difference between `opt.orElse(compute())` and `opt.orElseGet(() -> compute())`?', ['`orElse()` ALWAYS evaluates `compute()` eagerly even when `opt` is present; `orElseGet()` invokes the lambda lazily only when empty', 'They are identical', '`orElseGet` throws', '`orElse` is lazy'], '`orElse()` ALWAYS evaluates `compute()` eagerly even when `opt` is present; `orElseGet()` invokes the lambda lazily only when empty'],
        blank: ['Wrap a value that might be `null` into an `Optional` using `Optional.___(val)`.', 'ofNullable'],
        fix: ['Fix `firstNameOrAnon(Optional<String> name)` so blank strings also fall back to `"Anonymous"`.', 'public static String firstNameOrAnon(java.util.Optional<String> name) {\n    return name.get();\n}\n', 'public static String firstNameOrAnon(java.util.Optional<String> name) {\n    return name.map(String::trim).filter(s -> !s.isEmpty()).orElse("Anonymous");\n}\n', 'Safe Optional chain', ['.orElse("Anonymous")']],
        write: ['Write `public static java.util.Optional<Integer> parsePositive(String raw)` returning `Optional.empty()` on invalid or `<= 0`.', 'public static java.util.Optional<Integer> parsePositive(String raw) {\n    \n}\n', 'public static java.util.Optional<Integer> parsePositive(String raw) {\n    try {\n        int v = Integer.parseInt(raw);\n        return v > 0 ? java.util.Optional.of(v) : java.util.Optional.empty();\n    } catch (NumberFormatException e) {\n        return java.util.Optional.empty();\n    }\n}\n', 'Optional parser', ['Optional.of', 'Optional.empty()']]
      },
      { id: '10.4', title: 'Method References (::) & Collectors', slug: 'java_method_references', concept: 'java_method_refs',
        code1: 'System.out.println("String::trim == s -> s.trim()");', out1: 'String::trim == s -> s.trim()',
        code2: 'System.out.println("Collectors.groupingBy(User::role)");', out2: 'Collectors.groupingBy(User::role)',
        mcq: ['Which lambda expression is equivalent to the method reference `Integer::parseInt`?', ['`s -> Integer.parseInt(s)`', '`() -> new Integer()`', '`i -> i.toString()`', '`a, b -> a + b`'], '`s -> Integer.parseInt(s)`'],
        blank: ['Group a `Stream<T>` into a `Map<K, List<T>>` using `Collectors.___(T::getKey)`.', 'groupingBy'],
        fix: ['Fix `sumViaStream(List<Integer> nums)` using `mapToInt(Integer::intValue).sum()`.', 'public static int sumViaStream(java.util.List<Integer> nums) {\n    return 0;\n}\n', 'public static int sumViaStream(java.util.List<Integer> nums) {\n    return nums.stream().mapToInt(Integer::intValue).sum();\n}\n', 'Primitive IntStream sum', ['mapToInt(Integer::intValue)', '.sum()']],
        write: ['Write `public static java.util.List<String> trimAll(java.util.List<String> items)` using `String::trim`.', 'public static java.util.List<String> trimAll(java.util.List<String> items) {\n    \n}\n', 'public static java.util.List<String> trimAll(java.util.List<String> items) {\n    return items.stream().map(String::trim).toList();\n}\n', 'Method reference map', ['String::trim', '.stream()']]
      },
      { id: '10.5', title: 'Sealed Classes & Pattern Matching (Java 17–21)', slug: 'java_sealed_pattern_matching', concept: 'java_modern_patterns',
        code1: 'System.out.println("sealed interface permits A, B");', out1: 'sealed interface permits A, B',
        code2: 'System.out.println("if (obj instanceof String s)");', out2: 'if (obj instanceof String s)',
        mcq: ['What does declaring `public sealed interface Payment permits Card, Cash {}` enable?', ['Restricts which classes can implement `Payment`, allowing exhaustive `switch` expressions without a `default` branch', 'Makes `Payment` mutable', 'Disables records', 'Forces reflection'], 'Restricts which classes can implement `Payment`, allowing exhaustive `switch` expressions without a `default` branch'],
        blank: ['Specify the allowed subtypes of a `sealed` class or interface using the `___` clause.', 'permits'],
        fix: ['Fix `describeObj(Object o)` using pattern matching `instanceof String s` and `instanceof Integer i`.', 'public static String describeObj(Object o) {\n    return String.valueOf(o);\n}\n', 'public static String describeObj(Object o) {\n    if (o instanceof String s) return "str:" + s.length();\n    if (o instanceof Integer i) return "int:" + (i * 2);\n    return "other";\n}\n', 'Pattern matching instanceof', ['instanceof String s', 'instanceof Integer i']],
        write: ['Write `public static int evalToken(Object tok)` returning `s.length()` for `String s`, `n` for `Integer n`, else `0`.', 'public static int evalToken(Object tok) {\n    \n}\n', 'public static int evalToken(Object tok) {\n    if (tok instanceof String s) return s.length();\n    if (tok instanceof Integer n) return n;\n    return 0;\n}\n', 'Pattern matching helper', ['instanceof String s', 'instanceof Integer n']]
      }
    ]
  },
  {
    unitNum: 11, title: 'Concurrency, Multithreading & Virtual Threads',
    lessons: [
      { id: '11.1', title: 'Threads, Runnable & Thread Lifecycle', slug: 'java_threads_runnable', concept: 'java_threads',
        code1: 'System.out.println("t.start() spawns new OS/virtual thread");', out1: 't.start() spawns new OS/virtual thread',
        code2: 'System.out.println("Never call t.run() directly to spawn");', out2: 'Never call t.run() directly to spawn',
        mcq: ['What happens if you call `thread.run()` instead of `thread.start()` in Java?', ['`run()` executes synchronously on the current calling thread instead of starting a new concurrent thread', 'It throws an exception', 'It creates 2 threads', 'It skips `run()`'], '`run()` executes synchronously on the current calling thread instead of starting a new concurrent thread'],
        blank: ['Prefer implementing `___` (or passing a lambda) over extending `Thread` so your class remains free to extend another class.', 'Runnable'],
        fix: ['Fix `spawnThread(Runnable task)` so it calls `start()` instead of `run()`.', 'public static Thread spawnThread(Runnable task) {\n    Thread t = new Thread(task);\n    t.run();\n    return t;\n}\n', 'public static Thread spawnThread(Runnable task) {\n    Thread t = new Thread(task);\n    t.start();\n    return t;\n}\n', 'Starts new thread', ['t.start()']],
        write: ['Write `public static Thread startNamed(String name, Runnable task)` creating a named `Thread`, starting it, and returning it.', 'public static Thread startNamed(String name, Runnable task) {\n    \n}\n', 'public static Thread startNamed(String name, Runnable task) {\n    Thread t = new Thread(task, name);\n    t.start();\n    return t;\n}\n', 'Named thread starter', ['new Thread(task, name)', 't.start()']]
      },
      { id: '11.2', title: 'Race Conditions, synchronized & ReentrantLock', slug: 'java_synchronization_locks', concept: 'java_sync_locks',
        code1: 'System.out.println("count++ is NOT atomic");', out1: 'count++ is NOT atomic',
        code2: 'System.out.println("AtomicInteger uses CAS");', out2: 'AtomicInteger uses CAS',
        mcq: ['Why is `count++` unsafe across multiple threads without synchronization?', ['`count++` is three separate steps (read, add 1, write), so concurrent threads can overwrite each other\'s updates', 'Java forbids `++` in threads', '`int` overflows at 100', 'JVM pauses `++`'], '`count++` is three separate steps (read, add 1, write), so concurrent threads can overwrite each other\'s updates'],
        blank: ['Use `java.util.concurrent.atomic.___` for lock-free thread-safe integer counters.', 'AtomicInteger'],
        fix: ['Fix `SafeCounter` by synchronizing `increment()` and `get()`.', 'class SafeCounter {\n    private int count = 0;\n    public void increment() { count++; }\n    public int get() { return count; }\n}\n', 'class SafeCounter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public synchronized int get() { return count; }\n}\n', 'Thread-safe counter', ['synchronized void increment', 'synchronized int get']],
        write: ['Write `class AtomicCounter` wrapping `java.util.concurrent.atomic.AtomicInteger` with `inc()` and `get()`.', 'class AtomicCounter {\n    \n}\n', 'class AtomicCounter {\n    private final java.util.concurrent.atomic.AtomicInteger val = new java.util.concurrent.atomic.AtomicInteger(0);\n    public int inc() { return val.incrementAndGet(); }\n    public int get() { return val.get(); }\n}\n', 'Lock-free counter', ['AtomicInteger', 'incrementAndGet()']]
      },
      { id: '11.3', title: 'Executors, Thread Pools & Callable/Future', slug: 'java_executors_futures', concept: 'java_executors',
        code1: 'System.out.println("Executors.newFixedThreadPool(4)");', out1: 'Executors.newFixedThreadPool(4)',
        code2: 'System.out.println("Always shutdown() ExecutorService");', out2: 'Always shutdown() ExecutorService',
        mcq: ['How does `Callable<T>` differ from `Runnable` when submitting tasks to an `ExecutorService`?', ['`Callable<T>` returns a typed result `T` (wrapped in `Future<T>`) and can throw checked exceptions', '`Callable` runs on the UI thread only', '`Runnable` returns `int`', 'They are identical'], '`Callable<T>` returns a typed result `T` (wrapped in `Future<T>`) and can throw checked exceptions'],
        blank: ['Stop accepting new tasks and let queued tasks finish on an `ExecutorService` by calling `pool.___()`.', 'shutdown'],
        fix: ['Fix `poolSizeForIo(int cores)` returning `cores * 2` (at least 2) instead of `0`.', 'public static int poolSizeForIo(int cores) {\n    return 0;\n}\n', 'public static int poolSizeForIo(int cores) {\n    return Math.max(2, cores * 2);\n}\n', 'Bounded pool sizing', ['Math.max(2']],
        write: ['Write `public static java.util.concurrent.Callable<Integer> sumTask(int a, int b)` returning a `Callable` that computes `a + b`.', 'public static java.util.concurrent.Callable<Integer> sumTask(int a, int b) {\n    \n}\n', 'public static java.util.concurrent.Callable<Integer> sumTask(int a, int b) {\n    return () -> a + b;\n}\n', 'Callable lambda', ['return () -> a + b']]
      },
      { id: '11.4', title: 'CompletableFuture & Async Pipelines', slug: 'java_completable_future', concept: 'java_completable_future',
        code1: 'System.out.println("supplyAsync -> thenApply -> exceptionally");', out1: 'supplyAsync -> thenApply -> exceptionally',
        code2: 'System.out.println("CompletableFuture.allOf(f1, f2)");', out2: 'CompletableFuture.allOf(f1, f2)',
        mcq: ['Which `CompletableFuture` method transforms the resolved value without blocking the current thread?', ['thenApply(fn)', 'get()', 'join()', 'sleep()'], 'thenApply(fn)'],
        blank: ['Recover from an async failure inside a `CompletableFuture` chain using `.___(ex -> fallback)`.', 'exceptionally'],
        fix: ['Fix `doubleAsync(int n)` using `CompletableFuture.completedFuture(n).thenApply(x -> x * 2)`.', 'public static java.util.concurrent.CompletableFuture<Integer> doubleAsync(int n) {\n    return null;\n}\n', 'public static java.util.concurrent.CompletableFuture<Integer> doubleAsync(int n) {\n    return java.util.concurrent.CompletableFuture.completedFuture(n).thenApply(x -> x * 2);\n}\n', 'Non-blocking thenApply', ['completedFuture', 'thenApply']],
        write: ['Write `public static java.util.concurrent.CompletableFuture<String> greetAsync(String name)` returning `"Hello, " + name`.', 'public static java.util.concurrent.CompletableFuture<String> greetAsync(String name) {\n    \n}\n', 'public static java.util.concurrent.CompletableFuture<String> greetAsync(String name) {\n    return java.util.concurrent.CompletableFuture.completedFuture("Hello, " + name);\n}\n', 'Async greeting future', ['completedFuture', 'Hello, ']]
      },
      { id: '11.5', title: 'Concurrent Collections, Deadlocks & Virtual Threads', slug: 'java_concurrent_virtual_threads', concept: 'java_virtual_threads',
        code1: 'System.out.println("Threads.ofVirtual() / newVirtualThreadPerTaskExecutor()");', out1: 'Threads.ofVirtual() / newVirtualThreadPerTaskExecutor()',
        code2: 'System.out.println("Lock ordering prevents deadlocks");', out2: 'Lock ordering prevents deadlocks',
        mcq: ['Why are Java 21 Virtual Threads (`Executors.newVirtualThreadPerTaskExecutor()`) ideal for high-concurrency I/O services?', ['Millions of lightweight virtual threads can park on blocking I/O without tying up scarce OS platform threads', 'They speed up `for` loops 100x on 1 CPU', 'They replace `HashMap`', 'They disable GC'], 'Millions of lightweight virtual threads can park on blocking I/O without tying up scarce OS platform threads'],
        blank: ['Prevent lock-ordering deadlocks by acquiring multiple locks in a consistent global ___.', 'order'],
        fix: ['Fix `incrementKey(ConcurrentMap<String, Integer> m, String key)` atomically using `merge`.', 'public static void incrementKey(java.util.concurrent.ConcurrentMap<String, Integer> m, String key) {\n    m.put(key, m.getOrDefault(key, 0) + 1);\n}\n', 'public static void incrementKey(java.util.concurrent.ConcurrentMap<String, Integer> m, String key) {\n    m.merge(key, 1, Integer::sum);\n}\n', 'Atomic ConcurrentMap merge', ['m.merge(key, 1, Integer::sum)']],
        write: ['Write `public static boolean locksInOrder(int idA, int idB)` returning `idA < idB` to enforce canonical lock ordering.', 'public static boolean locksInOrder(int idA, int idB) {\n    \n}\n', 'public static boolean locksInOrder(int idA, int idB) {\n    return idA < idB;\n}\n', 'Canonical lock order', ['return idA < idB']]
      }
    ]
  },
  {
    unitNum: 12, title: 'DSA in Java: Complexity, Arrays, Lists, Stacks, Queues & Hashing',
    lessons: [
      { id: '12.1', title: 'Time/Space Complexity & Two-Pointer Arrays', slug: 'java_dsa_arrays_two_pointers', concept: 'java_dsa_arrays',
        code1: 'System.out.println("Two pointers: O(n) time, O(1) space");', out1: 'Two pointers: O(n) time, O(1) space',
        code2: 'System.out.println("Prefix sums answer range queries in O(1)");', out2: 'Prefix sums answer range queries in O(1)',
        mcq: ['What is the time and space complexity of a two-pointer palindrome check on an `int[]` of length `n`?', ['O(n) time, O(1) space', 'O(n^2) time, O(1) space', 'O(n) time, O(n) space', 'O(log n) time, O(n) space'], 'O(n) time, O(1) space'],
        blank: ['A single pass over an array of size `n` with constant extra variables has `O(n)` time and `___` space.', 'O(1)'],
        fix: ['Fix `hasPairSumSorted(int[] arr, int target)` in `O(n)` time using two pointers.', 'public static boolean hasPairSumSorted(int[] arr, int target) {\n    return false;\n}\n', 'public static boolean hasPairSumSorted(int[] arr, int target) {\n    int l = 0, r = arr.length - 1;\n    while (l < r) {\n        int sum = arr[l] + arr[r];\n        if (sum == target) return true;\n        if (sum < target) l++; else r--;\n    }\n    return false;\n}\n', 'O(n) two-pointer sum', ['while (l < r)', 'l++', 'r--']],
        write: ['Write `public static int maxSubarrayKadane(int[] nums)` in `O(n)` time and `O(1)` space.', 'public static int maxSubarrayKadane(int[] nums) {\n    \n}\n', 'public static int maxSubarrayKadane(int[] nums) {\n    int cur = nums[0], best = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n        cur = Math.max(nums[i], cur + nums[i]);\n        best = Math.max(best, cur);\n    }\n    return best;\n}\n', 'Kadane O(n) time', ['Math.max(nums[i]', 'Math.max(best, cur)']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '12.2', title: 'Singly Linked Lists & Fast/Slow Pointers', slug: 'java_dsa_linked_lists', concept: 'java_dsa_linked_list',
        code1: 'System.out.println("Floyd cycle detection: O(n) time, O(1) space");', out1: 'Floyd cycle detection: O(n) time, O(1) space',
        code2: 'System.out.println("Dummy head simplifies edge cases");', out2: 'Dummy head simplifies edge cases',
        mcq: ['How do you find the middle node of a singly linked list in a single pass with O(1) extra space?', ['Advance `slow` by 1 step and `fast` by 2 steps; when `fast` reaches the end, `slow` is at the middle', 'Copy into an `ArrayList`', 'Sort the list', 'Use recursion with `O(n)` stack'], 'Advance `slow` by 1 step and `fast` by 2 steps; when `fast` reaches the end, `slow` is at the middle'],
        blank: ['Use a sentinel ___ node before `head` to eliminate special cases when deleting or inserting at index 0.', 'dummy'],
        fix: ['Fix `reverseList(ListNode head)` so it reverses pointers iteratively in `O(1)` space.', 'class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\npublic static ListNode reverseList(ListNode head) {\n    return head;\n}\n', 'class ListNode { int val; ListNode next; ListNode(int v) { val = v; } }\npublic static ListNode reverseList(ListNode head) {\n    ListNode prev = null, cur = head;\n    while (cur != null) { ListNode nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }\n    return prev;\n}\n', 'Iterative O(1)-space reverse', ['cur.next = prev', 'return prev']],
        write: ['Write `public static boolean hasCycle(ListNode head)` using Floyd\'s slow/fast pointers in `O(1)` space.', 'public static boolean hasCycle(ListNode head) {\n    \n}\n', 'public static boolean hasCycle(ListNode head) {\n    ListNode slow = head, fast = head;\n    while (fast != null && fast.next != null) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow == fast) return true;\n    }\n    return false;\n}\n', 'Floyd cycle detection', ['fast.next.next', 'slow == fast']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '12.3', title: 'Stacks & Monotonic Stack Patterns', slug: 'java_dsa_stacks', concept: 'java_dsa_stack',
        code1: 'System.out.println("Prefer ArrayDeque over legacy Stack");', out1: 'Prefer ArrayDeque over legacy Stack',
        code2: 'System.out.println("LIFO: Last-In First-Out");', out2: 'LIFO: Last-In First-Out',
        mcq: ['Why does Java\'s Javadoc recommend `Deque<T> stack = new ArrayDeque<>()` over `java.util.Stack`?', ['`Stack` extends `Vector` and synchronizes every operation, adding unnecessary lock overhead', '`Stack` is FIFO', '`ArrayDeque` is thread-safe', '`Stack` cannot hold Strings'], '`Stack` extends `Vector` and synchronizes every operation, adding unnecessary lock overhead'],
        blank: ['Use an `___` as both a fast LIFO stack (`push`/`pop`) and FIFO queue (`offer`/`poll`) in Java.', 'ArrayDeque'],
        fix: ['Fix `isValidParens(String s)` so unbalanced closing brackets return `false` instead of throwing.', 'public static boolean isValidParens(String s) {\n    java.util.Deque<Character> st = new java.util.ArrayDeque<>();\n    for (char c : s.toCharArray()) {\n        if (c == \'(\') st.push(\')\');\n        else if (st.pop() != c) return false;\n    }\n    return st.isEmpty();\n}\n', 'public static boolean isValidParens(String s) {\n    java.util.Deque<Character> st = new java.util.ArrayDeque<>();\n    for (char c : s.toCharArray()) {\n        if (c == \'(\') st.push(\')\');\n        else if (st.isEmpty() || st.pop() != c) return false;\n    }\n    return st.isEmpty();\n}\n', 'Checks st.isEmpty() before pop', ['st.isEmpty() || st.pop()']],
        write: ['Write `public static int evalRpnSimple(String[] tokens)` evaluating `+` and `*` with an `ArrayDeque<Integer>`.', 'public static int evalRpnSimple(String[] tokens) {\n    \n}\n', 'public static int evalRpnSimple(String[] tokens) {\n    java.util.Deque<Integer> st = new java.util.ArrayDeque<>();\n    for (String t : tokens) {\n        if (t.equals("+")) st.push(st.pop() + st.pop());\n        else if (t.equals("*")) st.push(st.pop() * st.pop());\n        else st.push(Integer.parseInt(t));\n    }\n    return st.pop();\n}\n', 'RPN stack evaluator', ['ArrayDeque', 'st.push', 'st.pop()']], tc: 'O(n)', sc: 'O(n)'
      },
      { id: '12.4', title: 'Queues, Deques & Sliding Window', slug: 'java_dsa_queues_sliding_window', concept: 'java_dsa_queue',
        code1: 'System.out.println("FIFO: First-In First-Out");', out1: 'FIFO: First-In First-Out',
        code2: 'System.out.println("Sliding window runs in O(n)");', out2: 'Sliding window runs in O(n)',
        mcq: ['What is the difference between `queue.poll()` and `queue.remove()` on an empty `Queue`?', ['`poll()` returns `null` safely; `remove()` throws `NoSuchElementException`', '`poll()` throws', '`remove()` returns `null`', 'They are identical'], '`poll()` returns `null` safely; `remove()` throws `NoSuchElementException`'],
        blank: ['Enqueue an element into a Java `Queue` without throwing on capacity-bounded queues using `q.___(val)`.', 'offer'],
        fix: ['Fix `maxWindowSum(int[] arr, int k)` in `O(n)` using a sliding window.', 'public static int maxWindowSum(int[] arr, int k) {\n    return 0;\n}\n', 'public static int maxWindowSum(int[] arr, int k) {\n    int win = 0;\n    for (int i = 0; i < k; i++) win += arr[i];\n    int best = win;\n    for (int i = k; i < arr.length; i++) { win += arr[i] - arr[i - k]; best = Math.max(best, win); }\n    return best;\n}\n', 'O(n) sliding window', ['arr[i] - arr[i - k]']],
        write: ['Write `public static int minSubarrayLen(int target, int[] nums)` finding minimal length with sum >= `target` in `O(n)`.', 'public static int minSubarrayLen(int target, int[] nums) {\n    \n}\n', 'public static int minSubarrayLen(int target, int[] nums) {\n    int l = 0, sum = 0, best = Integer.MAX_VALUE;\n    for (int r = 0; r < nums.length; r++) {\n        sum += nums[r];\n        while (sum >= target) { best = Math.min(best, r - l + 1); sum -= nums[l++]; }\n    }\n    return best == Integer.MAX_VALUE ? 0 : best;\n}\n', 'Variable sliding window', ['while (sum >= target)', 'r - l + 1']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '12.5', title: 'Hashing Patterns: Two Sum, Anagrams & Frequency Maps', slug: 'java_dsa_hashing', concept: 'java_dsa_hashing',
        code1: 'System.out.println("Two Sum via HashMap: O(n) time, O(n) space");', out1: 'Two Sum via HashMap: O(n) time, O(n) space',
        code2: 'System.out.println("int[26] beats HashMap for lowercase ASCII");', out2: 'int[26] beats HashMap for lowercase ASCII',
        mcq: ['Why does `HashMap` reduce Two Sum from `O(n^2)` brute force to `O(n)`?', ['Each complement lookup `map.containsKey(target - nums[i])` runs in `O(1)` average time', 'HashMap sorts the array', 'HashMap uses O(1) space', 'Java parallelizes HashMap'], 'Each complement lookup `map.containsKey(target - nums[i])` runs in `O(1)` average time'],
        blank: ['For lowercase English letters `a..z`, a fixed `new int[___]` array gives `O(1)` space frequency counting.', '26'],
        fix: ['Fix `isAnagram(String a, String b)` checking lengths and `int[26]` balance.', 'public static boolean isAnagram(String a, String b) {\n    return a.length() == b.length();\n}\n', 'public static boolean isAnagram(String a, String b) {\n    if (a.length() != b.length()) return false;\n    int[] cnt = new int[26];\n    for (int i = 0; i < a.length(); i++) { cnt[a.charAt(i) - \'a\']++; cnt[b.charAt(i) - \'a\']--; }\n    for (int c : cnt) if (c != 0) return false;\n    return true;\n}\n', 'O(n) anagram check', ['new int[26]', 'c != 0']],
        write: ['Write `public static int[] twoSum(int[] nums, int target)` returning indices `[i, j]` in `O(n)` time.', 'public static int[] twoSum(int[] nums, int target) {\n    \n}\n', 'public static int[] twoSum(int[] nums, int target) {\n    java.util.Map<Integer, Integer> seen = new java.util.HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        int need = target - nums[i];\n        if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n        seen.put(nums[i], i);\n    }\n    return new int[]{};\n}\n', 'O(n) Two Sum', ['HashMap', 'target - nums[i]', 'containsKey']], tc: 'O(n)', sc: 'O(n)'
      }
    ]
  },
  {
    unitNum: 13, title: 'DSA in Java: Trees, BSTs, Heaps, Graphs & Sorting',
    lessons: [
      { id: '13.1', title: 'Binary Trees, DFS Traversals & BFS Level Order', slug: 'java_dsa_binary_trees', concept: 'java_dsa_trees',
        code1: 'System.out.println("Inorder of BST = sorted ascending");', out1: 'Inorder of BST = sorted ascending',
        code2: 'System.out.println("BFS uses Queue<TreeNode>");', out2: 'BFS uses Queue<TreeNode>',
        mcq: ['Which traversal visits Left -> Root -> Right and yields sorted order on a Binary Search Tree?', ['Inorder traversal', 'Preorder traversal', 'Postorder traversal', 'Level-order BFS'], 'Inorder traversal'],
        blank: ['Compute the height of a binary tree recursively as `1 + Math.___(height(left), height(right))`.', 'max'],
        fix: ['Fix `maxDepth(TreeNode root)` so a `null` node returns `0`.', 'class TreeNode { int val; TreeNode left, right; TreeNode(int v) { val = v; } }\npublic static int maxDepth(TreeNode root) {\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}\n', 'class TreeNode { int val; TreeNode left, right; TreeNode(int v) { val = v; } }\npublic static int maxDepth(TreeNode root) {\n    if (root == null) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}\n', 'Base case root == null', ['if (root == null) return 0']],
        write: ['Write `public static int countNodes(TreeNode root)` counting total nodes in `O(n)` time.', 'public static int countNodes(TreeNode root) {\n    \n}\n', 'public static int countNodes(TreeNode root) {\n    if (root == null) return 0;\n    return 1 + countNodes(root.left) + countNodes(root.right);\n}\n', 'O(n) tree node count', ['root == null', 'countNodes(root.left)']], tc: 'O(n)', sc: 'O(h)'
      },
      { id: '13.2', title: 'Binary Search Trees (BST) & Validation', slug: 'java_dsa_bst', concept: 'java_dsa_bst',
        code1: 'System.out.println("BST search: O(h) = O(log n) balanced");', out1: 'BST search: O(h) = O(log n) balanced',
        code2: 'System.out.println("Validate BST with (min, max) bounds");', out2: 'Validate BST with (min, max) bounds',
        mcq: ['Why is checking only `left.val < root.val < right.val` insufficient to validate a BST?', ['Every node in the entire left subtree must be `< root.val`, not just its immediate child; pass `(min, max)` bounds down', 'BSTs allow duplicates', 'Right child can be smaller', 'Recursion cannot check trees'], 'Every node in the entire left subtree must be `< root.val`, not just its immediate child; pass `(min, max)` bounds down'],
        blank: ['Pass `long` `(min, max)` bounds (`Long.MIN_VALUE`, `Long.MAX_VALUE`) when validating a BST to avoid `Integer.MIN_VALUE` ___ issues.', 'overflow'],
        fix: ['Fix `searchBst(TreeNode root, int target)` returning `true` if `target` exists.', 'public static boolean searchBst(TreeNode root, int target) {\n    if (root == null) return false;\n    return root.val == target;\n}\n', 'public static boolean searchBst(TreeNode root, int target) {\n    while (root != null) {\n        if (root.val == target) return true;\n        root = target < root.val ? root.left : root.right;\n    }\n    return false;\n}\n', 'Iterative O(h) BST search', ['target < root.val', 'root.right']],
        write: ['Write `public static boolean isValidBst(TreeNode root, long min, long max)` validating strict BST ordering.', 'public static boolean isValidBst(TreeNode root, long min, long max) {\n    \n}\n', 'public static boolean isValidBst(TreeNode root, long min, long max) {\n    if (root == null) return true;\n    if (root.val <= min || root.val >= max) return false;\n    return isValidBst(root.left, min, root.val) && isValidBst(root.right, root.val, max);\n}\n', 'BST bounds validator', ['root.val <= min', 'isValidBst(root.left']], tc: 'O(n)', sc: 'O(h)'
      },
      { id: '13.3', title: 'Heaps & PriorityQueue (Top-K Problems)', slug: 'java_dsa_heaps', concept: 'java_dsa_heaps',
        code1: 'System.out.println("Java PriorityQueue is a Min-Heap by default");', out1: 'Java PriorityQueue is a Min-Heap by default',
        code2: 'System.out.println("Top-K largest: O(n log k) with Min-Heap of size k");', out2: 'Top-K largest: O(n log k) with Min-Heap of size k',
        mcq: ['How do you create a Max-Heap of integers in Java?', ['`new PriorityQueue<>(Comparator.reverseOrder())`', '`new PriorityQueue<>()`', '`new TreeSet<>()`', '`new ArrayDeque<>()`'], '`new PriorityQueue<>(Comparator.reverseOrder())`'],
        blank: ['Peek at the smallest element in a `PriorityQueue` in `O(1)` time without removing it via `pq.___()`.', 'peek'],
        fix: ['Fix `kthLargest(int[] nums, int k)` keeping a Min-Heap of size `k`.', 'public static int kthLargest(int[] nums, int k) {\n    java.util.PriorityQueue<Integer> pq = new java.util.PriorityQueue<>();\n    for (int n : nums) pq.offer(n);\n    return pq.peek();\n}\n', 'public static int kthLargest(int[] nums, int k) {\n    java.util.PriorityQueue<Integer> pq = new java.util.PriorityQueue<>();\n    for (int n : nums) { pq.offer(n); if (pq.size() > k) pq.poll(); }\n    return pq.peek();\n}\n', 'O(n log k) Min-Heap', ['pq.size() > k', 'pq.poll()']],
        write: ['Write `public static int minCostConnectRopes(int[] ropes)` using a `PriorityQueue<Integer>` summing two smallest at each step.', 'public static int minCostConnectRopes(int[] ropes) {\n    \n}\n', 'public static int minCostConnectRopes(int[] ropes) {\n    java.util.PriorityQueue<Integer> pq = new java.util.PriorityQueue<>();\n    for (int r : ropes) pq.offer(r);\n    int cost = 0;\n    while (pq.size() > 1) { int merged = pq.poll() + pq.poll(); cost += merged; pq.offer(merged); }\n    return cost;\n}\n', 'Greedy Min-Heap merge', ['PriorityQueue', 'pq.poll() + pq.poll()']], tc: 'O(n log n)', sc: 'O(n)'
      },
      { id: '13.4', title: 'Graphs: Adjacency Lists, BFS & DFS', slug: 'java_dsa_graphs', concept: 'java_dsa_graphs',
        code1: 'System.out.println("Adjacency List: O(V + E) space");', out1: 'Adjacency List: O(V + E) space',
        code2: 'System.out.println("visited[] prevents infinite cycles");', out2: 'visited[] prevents infinite cycles',
        mcq: ['What is the time complexity of BFS/DFS on a graph with `V` vertices and `E` edges represented as an adjacency list?', ['O(V + E)', 'O(V * E)', 'O(V^2)', 'O(log V)'], 'O(V + E)'],
        blank: ['Track already-explored vertices in a `boolean[] ___` array to prevent infinite loops on cyclic graphs.', 'visited'],
        fix: ['Fix `countComponents(int n, int[][] edges)` so undirected edges are added in BOTH directions.', 'public static void addEdge(java.util.List<java.util.List<Integer>> adj, int u, int v) {\n    adj.get(u).add(v);\n}\n', 'public static void addEdge(java.util.List<java.util.List<Integer>> adj, int u, int v) {\n    adj.get(u).add(v);\n    adj.get(v).add(u);\n}\n', 'Bidirectional adjacency list', ['adj.get(v).add(u)']],
        write: ['Write `public static boolean hasPathDfs(java.util.List<java.util.List<Integer>> adj, int src, int dst, boolean[] vis)`.', 'public static boolean hasPathDfs(java.util.List<java.util.List<Integer>> adj, int src, int dst, boolean[] vis) {\n    \n}\n', 'public static boolean hasPathDfs(java.util.List<java.util.List<Integer>> adj, int src, int dst, boolean[] vis) {\n    if (src == dst) return true;\n    vis[src] = true;\n    for (int nxt : adj.get(src)) {\n        if (!vis[nxt] && hasPathDfs(adj, nxt, dst, vis)) return true;\n    }\n    return false;\n}\n', 'O(V + E) DFS reachability', ['vis[src] = true', 'hasPathDfs']], tc: 'O(V + E)', sc: 'O(V)'
      },
      { id: '13.5', title: 'Sorting & Binary Search in Java', slug: 'java_dsa_sorting_binary_search', concept: 'java_dsa_binary_search',
        code1: 'System.out.println("mid = lo + (hi - lo) / 2 avoids overflow");', out1: 'mid = lo + (hi - lo) / 2 avoids overflow',
        code2: 'System.out.println("MergeSort: O(n log n) worst-case, stable");', out2: 'MergeSort: O(n log n) worst-case, stable',
        mcq: ['Why write `int mid = lo + (hi - lo) / 2;` instead of `(lo + hi) / 2` in binary search?', ['Prevents signed integer overflow when `lo + hi > Integer.MAX_VALUE`', 'It is 2x faster', 'It handles unsorted arrays', 'Java forbids `(lo + hi)`'], 'Prevents signed integer overflow when `lo + hi > Integer.MAX_VALUE`'],
        blank: ['A sorting algorithm that preserves the relative order of equal keys (like MergeSort / `Arrays.sort(Object[])`) is called ___.', 'stable'],
        fix: ['Fix `binarySearch(int[] nums, int target)` so `lo <= hi` checks the single-element case too.', 'public static int binarySearch(int[] nums, int target) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n    }\n    return -1;\n}\n', 'public static int binarySearch(int[] nums, int target) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] == target) return mid;\n        if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n    }\n    return -1;\n}\n', 'Overflow-safe binary search', ['while (lo <= hi)']],
        write: ['Write `public static int lowerBound(int[] nums, int target)` returning the first index with `nums[i] >= target`.', 'public static int lowerBound(int[] nums, int target) {\n    \n}\n', 'public static int lowerBound(int[] nums, int target) {\n    int lo = 0, hi = nums.length;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (nums[mid] < target) lo = mid + 1; else hi = mid;\n    }\n    return lo;\n}\n', 'O(log n) lower bound', ['lo + (hi - lo) / 2', 'return lo']], tc: 'O(log n)', sc: 'O(1)'
      }
    ]
  }
];

module.exports = { JAVA_UNIT_SPECS_2 };
