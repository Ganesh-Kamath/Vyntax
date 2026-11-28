/**
 * Units 14–19: DSA Backtracking/Greedy/DP/Shortest Paths, Professional Java (Maven/Gradle/JUnit/SOLID),
 * Backend HTTP/JDBC/PostgreSQL, Spring Boot/MVC/JPA/Security, Microservices/Kafka/Redis/Docker,
 * Observability/JVM Tuning/Distributed Systems.
 */
const JAVA_UNIT_SPECS_3 = [
  {
    unitNum: 14, title: 'DSA & Interview Prep: Backtracking, Greedy, DP & Shortest Paths',
    lessons: [
      { id: '14.1', title: 'Backtracking: Subsets, Permutations & Pruning', slug: 'java_dsa_backtracking', concept: 'java_dsa_backtracking',
        code1: 'System.out.println("Choose -> Explore -> Unchoose");', out1: 'Choose -> Explore -> Unchoose',
        code2: 'System.out.println("Copy path with new ArrayList<>(path)");', out2: 'Copy path with new ArrayList<>(path)',
        mcq: ['Why must you add `new ArrayList<>(path)` instead of `result.add(path)` when recording a backtracking solution?', ['`path` is mutated in-place during recursion, so adding the reference directly would leave all entries empty at the end', '`ArrayList` is immutable', 'Java forbids adding lists', 'It reduces time complexity'], '`path` is mutated in-place during recursion, so adding the reference directly would leave all entries empty at the end'],
        blank: ['In backtracking, after recursing, undo the last choice via `path.___(path.size() - 1)` before the next branch.', 'remove'],
        fix: ['Fix `subsetsDfs` so it copies `path` when adding to `res`.', 'public static void subsetsDfs(int[] nums, int idx, java.util.List<Integer> path, java.util.List<java.util.List<Integer>> res) {\n    res.add(path);\n    for (int i = idx; i < nums.length; i++) { path.add(nums[i]); subsetsDfs(nums, i + 1, path, res); path.remove(path.size() - 1); }\n}\n', 'public static void subsetsDfs(int[] nums, int idx, java.util.List<Integer> path, java.util.List<java.util.List<Integer>> res) {\n    res.add(new java.util.ArrayList<>(path));\n    for (int i = idx; i < nums.length; i++) { path.add(nums[i]); subsetsDfs(nums, i + 1, path, res); path.remove(path.size() - 1); }\n}\n', 'Snapshots path copy', ['new java.util.ArrayList<>(path)']],
        write: ['Write `public static int countSubsets(int n)` returning `1 << n` (2^n) for `0 <= n <= 30`.', 'public static int countSubsets(int n) {\n    \n}\n', 'public static int countSubsets(int n) {\n    return 1 << n;\n}\n', '2^n subsets', ['1 << n']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '14.2', title: 'Greedy Algorithms & Interval Scheduling', slug: 'java_dsa_greedy', concept: 'java_dsa_greedy',
        code1: 'System.out.println("Sort intervals by end time for max non-overlapping");', out1: 'Sort intervals by end time for max non-overlapping',
        code2: 'System.out.println("Greedy choice property");', out2: 'Greedy choice property',
        mcq: ['To schedule the maximum number of non-overlapping meetings, how should you sort the intervals?', ['By earliest end time ascending', 'By start time descending', 'By duration descending', 'Randomly'], 'By earliest end time ascending'],
        blank: ['Greedy algorithms run in `O(n log n)` when dominated by ___ intervals before a single linear pass.', 'sorting'],
        fix: ['Fix `canJump(int[] nums)` greedily tracking `farthest` reachable index.', 'public static boolean canJump(int[] nums) {\n    return nums[0] > 0;\n}\n', 'public static boolean canJump(int[] nums) {\n    int far = 0;\n    for (int i = 0; i < nums.length; i++) {\n        if (i > far) return false;\n        far = Math.max(far, i + nums[i]);\n    }\n    return true;\n}\n', 'O(n) greedy Jump Game', ['if (i > far) return false', 'Math.max(far']],
        write: ['Write `public static int maxMeetings(int[][] intervals)` sorting by `a[1] - b[1]` (`Integer.compare(a[1], b[1])`).', 'public static int maxMeetings(int[][] intervals) {\n    \n}\n', 'public static int maxMeetings(int[][] intervals) {\n    if (intervals.length == 0) return 0;\n    java.util.Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));\n    int count = 1, end = intervals[0][1];\n    for (int i = 1; i < intervals.length; i++) {\n        if (intervals[i][0] >= end) { count++; end = intervals[i][1]; }\n    }\n    return count;\n}\n', 'Greedy interval scheduling', ['Integer.compare(a[1], b[1])', 'intervals[i][0] >= end']], tc: 'O(n log n)', sc: 'O(1)'
      },
      { id: '14.3', title: 'Dynamic Programming: Memoization & Tabulation', slug: 'java_dsa_dp', concept: 'java_dsa_dp',
        code1: 'System.out.println("DP = Overlapping Subproblems + Optimal Substructure");', out1: 'DP = Overlapping Subproblems + Optimal Substructure',
        code2: 'System.out.println("Bottom-up tabulation avoids recursion stack");', out2: 'Bottom-up tabulation avoids recursion stack',
        mcq: ['What reduces exponential `O(2^n)` recursion in Fibonacci/Climbing Stairs to `O(n)` time?', ['Caching subproblem results (top-down memoization or bottom-up `dp[]` tabulation)', 'Using `double`', 'Using `Thread`', 'Using `StringBuilder`'], 'Caching subproblem results (top-down memoization or bottom-up `dp[]` tabulation)'],
        blank: ['Rolling two variables `prev1, prev2` reduces `O(n)` DP table space to ___ space.', 'O(1)'],
        fix: ['Fix `climbStairs(int n)` in `O(n)` time and `O(1)` space.', 'public static int climbStairs(int n) {\n    return n;\n}\n', 'public static int climbStairs(int n) {\n    if (n <= 2) return n;\n    int a = 1, b = 2;\n    for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }\n    return b;\n}\n', 'O(n) time, O(1) space DP', ['a + b', 'return b']],
        write: ['Write `public static int houseRobber(int[] nums)` in `O(n)` time and `O(1)` space.', 'public static int houseRobber(int[] nums) {\n    \n}\n', 'public static int houseRobber(int[] nums) {\n    int prev2 = 0, prev1 = 0;\n    for (int n : nums) { int cur = Math.max(prev1, prev2 + n); prev2 = prev1; prev1 = cur; }\n    return prev1;\n}\n', 'House Robber DP', ['Math.max(prev1, prev2 + n)', 'return prev1']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '14.4', title: '2D DP & Coin Change / Knapsack', slug: 'java_dsa_2d_dp', concept: 'java_dsa_2d_dp',
        code1: 'System.out.println("Coin Change: dp[a] = min(dp[a], 1 + dp[a - c])");', out1: 'Coin Change: dp[a] = min(dp[a], 1 + dp[a - c])',
        code2: 'System.out.println("LCS: 2D DP O(m * n)");', out2: 'LCS: 2D DP O(m * n)',
        mcq: ['In Coin Change (minimum coins for `amount`), why initialize `dp[1..amount]` to `amount + 1` instead of `Integer.MAX_VALUE`?', ['Adding `1 + dp[a - c]` to `Integer.MAX_VALUE` would overflow to a negative number', 'Java forbids `MAX_VALUE`', '`amount + 1` is faster', 'Arrays cannot hold `MAX_VALUE`'], 'Adding `1 + dp[a - c]` to `Integer.MAX_VALUE` would overflow to a negative number'],
        blank: ['In 0/1 Knapsack compressed to a 1D `dp[]` array, iterate capacity `w` from `W` ___ to `weight[i]` so each item is used at most once.', 'down'],
        fix: ['Fix `coinChange(int[] coins, int amount)` using `amount + 1` sentinel.', 'public static int coinChange(int[] coins, int amount) {\n    int[] dp = new int[amount + 1];\n    java.util.Arrays.fill(dp, Integer.MAX_VALUE);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) for (int c : coins) if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n    return dp[amount] == Integer.MAX_VALUE ? -1 : dp[amount];\n}\n', 'public static int coinChange(int[] coins, int amount) {\n    int[] dp = new int[amount + 1];\n    java.util.Arrays.fill(dp, amount + 1);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) for (int c : coins) if (c <= a) dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n    return dp[amount] > amount ? -1 : dp[amount];\n}\n', 'Overflow-safe Coin Change', ['amount + 1', 'dp[amount] > amount']],
        write: ['Write `public static int uniquePaths(int m, int n)` using 1D DP in `O(n)` space.', 'public static int uniquePaths(int m, int n) {\n    \n}\n', 'public static int uniquePaths(int m, int n) {\n    int[] dp = new int[n];\n    java.util.Arrays.fill(dp, 1);\n    for (int r = 1; r < m; r++) for (int c = 1; c < n; c++) dp[c] += dp[c - 1];\n    return dp[n - 1];\n}\n', 'O(m*n) time, O(n) space', ['dp[c] += dp[c - 1]', 'return dp[n - 1]']], tc: 'O(m * n)', sc: 'O(n)'
      },
      { id: '14.5', title: 'Advanced Graphs: Topological Sort & Dijkstra', slug: 'java_dsa_dijkstra_topo', concept: 'java_dsa_dijkstra',
        code1: 'System.out.println("Dijkstra: O((V + E) log V) with PriorityQueue");', out1: 'Dijkstra: O((V + E) log V) with PriorityQueue',
        code2: 'System.out.println("Kahn BFS detects cycles in DAG");', out2: 'Kahn BFS detects cycles in DAG',
        mcq: ['What happens if you run Dijkstra\'s algorithm on a graph containing negative edge weights?', ['Dijkstra may finalize a suboptimal distance early; use Bellman-Ford for negative weights', 'Dijkstra throws `IllegalArgumentException`', 'PriorityQueue reverses order', 'It runs in O(1)'], 'Dijkstra may finalize a suboptimal distance early; use Bellman-Ford for negative weights'],
        blank: ['Kahn\'s topological sort algorithm tracks each node\'s ___ (number of incoming edges) and processes 0-indegree nodes in a `Queue`.', 'indegree'],
        fix: ['Fix `relaxEdge(int[] dist, int u, int v, int w)` returning `true` if `dist[v]` improved.', 'public static boolean relaxEdge(int[] dist, int u, int v, int w) {\n    dist[v] = dist[u] + w;\n    return true;\n}\n', 'public static boolean relaxEdge(int[] dist, int u, int v, int w) {\n    if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {\n        dist[v] = dist[u] + w;\n        return true;\n    }\n    return false;\n}\n', 'Edge relaxation check', ['dist[u] + w < dist[v]']],
        write: ['Write `public static boolean hasCycleTopo(int n, int processedCount)` returning `processedCount < n`.', 'public static boolean hasCycleTopo(int n, int processedCount) {\n    \n}\n', 'public static boolean hasCycleTopo(int n, int processedCount) {\n    return processedCount < n;\n}\n', 'DAG cycle detection', ['processedCount < n']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 15, title: 'Professional Java: Maven, Gradle, JUnit 5, Mockito & SOLID',
    lessons: [
      { id: '15.1', title: 'Build Tools: Maven (pom.xml) & Gradle', slug: 'java_maven_gradle', concept: 'java_build_tools',
        code1: 'System.out.println("Maven coordinates: groupId:artifactId:version");', out1: 'Maven coordinates: groupId:artifactId:version',
        code2: 'System.out.println("./gradlew test --no-daemon");', out2: './gradlew test --no-daemon',
        mcq: ['Why commit the Maven/Gradle Wrapper (`mvnw` / `gradlew`) to Git?', ['Ensures every developer and CI runner builds with the exact same build-tool version without manual installation', 'It compiles C++', 'It replaces `javac`', 'It stores passwords'], 'Ensures every developer and CI runner builds with the exact same build-tool version without manual installation'],
        blank: ['In Maven `pom.xml`, dependencies needed only for unit tests use `<scope>___</scope>`.', 'test'],
        fix: ['Fix `isSnapshotVersion(String ver)` returning `true` if `ver` ends with `"-SNAPSHOT"`.', 'public static boolean isSnapshotVersion(String ver) {\n    return ver != null;\n}\n', 'public static boolean isSnapshotVersion(String ver) {\n    return ver != null && ver.endsWith("-SNAPSHOT");\n}\n', 'Maven SNAPSHOT check', ['endsWith("-SNAPSHOT")']],
        write: ['Write `public static String mavenCoord(String group, String artifact, String version)` returning `"group:artifact:version"`.', 'public static String mavenCoord(String group, String artifact, String version) {\n    \n}\n', 'public static String mavenCoord(String group, String artifact, String version) {\n    return group + ":" + artifact + ":" + version;\n}\n', 'GAV coordinate formatter', ['group + ":" + artifact']]
      },
      { id: '15.2', title: 'Unit Testing with JUnit 5 & Parameterized Tests', slug: 'java_junit5', concept: 'java_junit',
        code1: 'System.out.println("@Test void calculatesTotal() { assertEquals(10, sum(4, 6)); }");', out1: '@Test void calculatesTotal() { assertEquals(10, sum(4, 6)); }',
        code2: 'System.out.println("assertThrows(IllegalArgumentException.class, ...)");', out2: 'assertThrows(IllegalArgumentException.class, ...)',
        mcq: ['In JUnit 5, which annotation runs a single test method across multiple input datasets?', ['@ParameterizedTest with @CsvSource / @ValueSource', '@BeforeAll', '@Disabled', '@SpringBootApplication'], '@ParameterizedTest with @CsvSource / @ValueSource'],
        blank: ['Verify that a method throws an expected exception in JUnit 5 using `___(IllegalArgumentException.class, () -> ...)`.', 'assertThrows'],
        fix: ['Fix `assertApprox(double expected, double actual, double eps)` checking `Math.abs(expected - actual) <= eps`.', 'public static boolean assertApprox(double expected, double actual, double eps) {\n    return expected == actual;\n}\n', 'public static boolean assertApprox(double expected, double actual, double eps) {\n    return Math.abs(expected - actual) <= eps;\n}\n', 'Delta assertion helper', ['Math.abs(expected - actual) <= eps']],
        write: ['Write `public static String formatTestSummary(int passed, int failed)` returning `"PASS: X, FAIL: Y"`.', 'public static String formatTestSummary(int passed, int failed) {\n    \n}\n', 'public static String formatTestSummary(int passed, int failed) {\n    return "PASS: " + passed + ", FAIL: " + failed;\n}\n', 'Test summary formatter', ['"PASS: "', '", FAIL: "']]
      },
      { id: '15.3', title: 'Mocking Dependencies with Mockito', slug: 'java_mockito', concept: 'java_mockito',
        code1: 'System.out.println("when(repo.findById(1L)).thenReturn(Optional.of(u))");', out1: 'when(repo.findById(1L)).thenReturn(Optional.of(u))',
        code2: 'System.out.println("verify(mailer, times(1)).send(...)");', out2: 'verify(mailer, times(1)).send(...)',
        mcq: ['In Mockito, what is the difference between `when(...).thenReturn(...)` and `verify(...).method(...)`?', ['`when` stubs a dependency\'s return value before running the unit under test; `verify` asserts the interaction occurred afterward', 'They are identical', '`verify` runs before the test', '`when` deletes mocks'], '`when` stubs a dependency\'s return value before running the unit under test; `verify` asserts the interaction occurred afterward'],
        blank: ['Verify that a mock method was NEVER called during a failure path using `verify(mailer, ___()).send(any())`.', 'never'],
        fix: ['Fix `FakeUserRepo` in-memory test double so `findById` returns `Optional.empty()` when absent.', 'class FakeUserRepo {\n    private final java.util.Map<String, String> db = new java.util.HashMap<>();\n    public String findById(String id) { return db.get(id); }\n}\n', 'class FakeUserRepo {\n    private final java.util.Map<String, String> db = new java.util.HashMap<>();\n    public void save(String id, String name) { db.put(id, name); }\n    public java.util.Optional<String> findById(String id) { return java.util.Optional.ofNullable(db.get(id)); }\n}\n', 'Optional-returning fake', ['Optional.ofNullable(db.get(id))']],
        write: ['Write `class SpyNotifier` recording sent messages in a `List<String>` and exposing `int count()`.', 'class SpyNotifier {\n    \n}\n', 'class SpyNotifier {\n    private final java.util.List<String> sent = new java.util.ArrayList<>();\n    public void send(String msg) { sent.add(msg); }\n    public int count() { return sent.size(); }\n}\n', 'Spy test double', ['sent.add(msg)', 'sent.size()']]
      },
      { id: '15.4', title: 'Logging (SLF4J/Logback) & Clean Code', slug: 'java_logging_clean_code', concept: 'java_logging',
        code1: 'System.out.println("log.info(\\"Order {} created\\", orderId)");', out1: 'log.info("Order {} created", orderId)',
        code2: 'System.out.println("Never log passwords or JWTs");', out2: 'Never log passwords or JWTs',
        mcq: ['Why write `log.debug("User {}", userId)` with `{}` placeholders instead of `"User " + userId` in SLF4J?', ['SLF4J skips string concatenation entirely when DEBUG logging is disabled, saving CPU and heap allocations', 'Concatenation does not compile', '`{}` encrypts logs', 'SLF4J forbids `+`'], 'SLF4J skips string concatenation entirely when DEBUG logging is disabled, saving CPU and heap allocations'],
        blank: ['Use SLF4J `___` (Mapped Diagnostic Context) to attach a `requestId` to every log line in the current thread.', 'MDC'],
        fix: ['Fix `maskToken(String token)` so only the last 4 characters are visible (`"***abcd"`).', 'public static String maskToken(String token) {\n    return token;\n}\n', 'public static String maskToken(String token) {\n    if (token == null || token.length() <= 4) return "****";\n    return "***" + token.substring(token.length() - 4);\n}\n', 'Redacts secret prefix', ['substring(token.length() - 4)']],
        write: ['Write `public static String formatLog(String level, String reqId, String msg)` returning `"[LEVEL] [reqId] msg"`.', 'public static String formatLog(String level, String reqId, String msg) {\n    \n}\n', 'public static String formatLog(String level, String reqId, String msg) {\n    return "[" + level.toUpperCase() + "] [" + reqId + "] " + msg;\n}\n', 'Structured log formatter', ['level.toUpperCase()', 'reqId']]
      },
      { id: '15.5', title: 'SOLID Principles & Java Design Patterns', slug: 'java_solid_patterns', concept: 'java_solid',
        code1: 'System.out.println("S-O-L-I-D: Single Resp, Open/Closed, Liskov, Interface Seg, DIP");', out1: 'S-O-L-I-D: Single Resp, Open/Closed, Liskov, Interface Seg, DIP',
        code2: 'System.out.println("Strategy + Builder + Factory");', out2: 'Strategy + Builder + Factory',
        mcq: ['Which SOLID principle states that classes should be open for extension (e.g. new `DiscountStrategy` implementations) but closed for modification?', ['Open/Closed Principle (OCP)', 'Single Responsibility Principle', 'Liskov Substitution', 'Interface Segregation'], 'Open/Closed Principle (OCP)'],
        blank: ['Split fat interfaces into small role-specific ones according to the Interface ___ Principle (ISP).', 'Segregation'],
        fix: ['Fix `QueryBuilder` so `.limit(int n)` returns `this` for fluent chaining.', 'class QueryBuilder {\n    private int limit = 20;\n    public void limit(int n) { this.limit = n; }\n    public int getLimit() { return limit; }\n}\n', 'class QueryBuilder {\n    private int limit = 20;\n    public QueryBuilder limit(int n) { this.limit = n; return this; }\n    public int getLimit() { return limit; }\n}\n', 'Fluent Builder method', ['public QueryBuilder limit', 'return this']],
        write: ['Write `interface TaxRule { int taxCents(int subtotal); }` and `class FlatTax implements TaxRule` computing `subtotal * ratePct / 100`.', 'interface TaxRule { int taxCents(int subtotal); }\nclass FlatTax implements TaxRule {\n    \n}\n', 'interface TaxRule { int taxCents(int subtotal); }\nclass FlatTax implements TaxRule {\n    private final int ratePct;\n    public FlatTax(int ratePct) { this.ratePct = ratePct; }\n    @Override public int taxCents(int subtotal) { return subtotal * ratePct / 100; }\n}\n', 'Strategy pattern in Java', ['implements TaxRule', 'public int taxCents']]
      }
    ]
  },
  {
    unitNum: 16, title: 'Backend Java: HTTP, REST, JDBC, SQL & PostgreSQL',
    lessons: [
      { id: '16.1', title: 'HTTP Fundamentals & Java HttpClient', slug: 'java_http_client', concept: 'java_http',
        code1: 'System.out.println("java.net.http.HttpClient (Java 11+)");', out1: 'java.net.http.HttpClient (Java 11+)',
        code2: 'System.out.println("200 OK, 201 Created, 404 Not Found, 500 Error");', out2: '200 OK, 201 Created, 404 Not Found, 500 Error',
        mcq: ['Which HTTP status code should a REST API return after successfully creating a new resource via `POST`?', ['201 Created', '204 No Content', '304 Not Modified', '400 Bad Request'], '201 Created'],
        blank: ['Configure a request timeout on `HttpRequest.newBuilder()` via `.timeout(Duration.___(5))`.', 'ofSeconds'],
        fix: ['Fix `isRetryableStatus(int status)` returning `true` for `429` and `500..599`.', 'public static boolean isRetryableStatus(int status) {\n    return status == 500;\n}\n', 'public static boolean isRetryableStatus(int status) {\n    return status == 429 || (status >= 500 && status < 600);\n}\n', 'Retryable HTTP codes', ['status == 429', 'status >= 500']],
        write: ['Write `public static String bearerHeader(String token)` returning `"Bearer " + token`.', 'public static String bearerHeader(String token) {\n    \n}\n', 'public static String bearerHeader(String token) {\n    return "Bearer " + token;\n}\n', 'Bearer auth header', ['"Bearer " + token']]
      },
      { id: '16.2', title: 'JDBC, PreparedStatement & SQL Injection Defense', slug: 'java_jdbc_prepared_statement', concept: 'java_jdbc',
        code1: 'System.out.println("PreparedStatement ps = conn.prepareStatement(\\"SELECT * FROM users WHERE id = ?\\")");', out1: 'PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE id = ?")',
        code2: 'System.out.println("HikariCP connection pooling");', out2: 'HikariCP connection pooling',
        mcq: ['Why must you ALWAYS use `PreparedStatement` with `?` placeholders instead of `Statement` string concatenation?', ['Prevents SQL Injection attacks and lets the database precompile & cache query plans', 'String concatenation is forbidden in Java', 'Statement returns JSON', 'PreparedStatement skips transactions'], 'Prevents SQL Injection attacks and lets the database precompile & cache query plans'],
        blank: ['Bind the first `?` parameter in a `PreparedStatement` (1-indexed!) with `ps.___(1, email)`.', 'setString'],
        fix: ['Fix `buildParameterizedSelect(String table)` to use `?` instead of concatenating user input.', 'public static String buildParameterizedSelect(String email) {\n    return "SELECT id FROM users WHERE email = \'" + email + "\'";\n}\n', 'public static String buildParameterizedSelect() {\n    return "SELECT id, email FROM users WHERE email = ?";\n}\n', 'Parameterized SQL query', ['WHERE email = ?']],
        write: ['Write `public static String buildInsertSql(String table, String... cols)` returning `"INSERT INTO <table> (c1, c2) VALUES (?, ?)"`.', 'public static String buildInsertSql(String table, String... cols) {\n    \n}\n', 'public static String buildInsertSql(String table, String... cols) {\n    String colList = String.join(", ", cols);\n    String qMarks = String.join(", ", java.util.Collections.nCopies(cols.length, "?"));\n    return "INSERT INTO " + table + " (" + colList + ") VALUES (" + qMarks + ")";\n}\n', 'Parameterized INSERT builder', ['VALUES (', 'nCopies']]
      },
      { id: '16.3', title: 'PostgreSQL Indexes, Transactions & ACID', slug: 'java_postgresql_transactions', concept: 'java_postgres',
        code1: 'System.out.println("conn.setAutoCommit(false); ... conn.commit();");', out1: 'conn.setAutoCommit(false); ... conn.commit();',
        code2: 'System.out.println("catch (SQLException e) { conn.rollback(); }");', out2: 'catch (SQLException e) { conn.rollback(); }',
        mcq: ['What must you call before executing multi-statement JDBC transactions so statements do not commit individually?', ['`connection.setAutoCommit(false)`', '`connection.close()`', '`connection.readOnly()`', '`Statement.execute()`'], '`connection.setAutoCommit(false)`'],
        blank: ['Undo partial database changes inside a `catch` block by calling `connection.___()`.', 'rollback'],
        fix: ['Fix `canCommitTx(boolean step1Ok, boolean step2Ok)` returning `true` only when both succeed.', 'public static boolean canCommitTx(boolean step1Ok, boolean step2Ok) {\n    return step1Ok || step2Ok;\n}\n', 'public static boolean canCommitTx(boolean step1Ok, boolean step2Ok) {\n    return step1Ok && step2Ok;\n}\n', 'Atomic commit condition', ['step1Ok && step2Ok']],
        write: ['Write `public static int calcOffset(int page, int size)` for 1-based SQL `OFFSET` (`Math.max(0, page - 1) * size`).', 'public static int calcOffset(int page, int size) {\n    \n}\n', 'public static int calcOffset(int page, int size) {\n    return Math.max(0, page - 1) * size;\n}\n', 'SQL OFFSET math', ['Math.max(0, page - 1) * size']]
      },
      { id: '16.4', title: 'Connection Pooling & N+1 Query Prevention', slug: 'java_connection_pooling_n1', concept: 'java_n1_pool',
        code1: 'System.out.println("JOIN FETCH / batch IN() solves N+1");', out1: 'JOIN FETCH / batch IN() solves N+1',
        code2: 'System.out.println("HikariCP maxPoolSize tuning");', out2: 'HikariCP maxPoolSize tuning',
        mcq: ['What is the N+1 query problem when loading 100 orders and their items?', ['Executing 1 query for 100 orders plus 100 separate queries for each order\'s items instead of 1 JOIN or `WHERE order_id IN (...)` query', 'Running 1 query total', 'Pool size too small', 'Missing primary key'], 'Executing 1 query for 100 orders plus 100 separate queries for each order\'s items instead of 1 JOIN or `WHERE order_id IN (...)` query'],
        blank: ['Spring Boot\'s default high-performance JDBC connection pool is ___CP.', 'Hikari'],
        fix: ['Fix `queriesExecuted(int orderCount, boolean batched)` returning `2` when batched, else `1 + orderCount`.', 'public static int queriesExecuted(int orderCount, boolean batched) {\n    return 1;\n}\n', 'public static int queriesExecuted(int orderCount, boolean batched) {\n    return batched ? 2 : 1 + orderCount;\n}\n', 'Models N+1 vs batched', ['batched ? 2 : 1 + orderCount']],
        write: ['Write `public static int recommendedPoolSize(int cpuCores)` returning `(cpuCores * 2) + 1`.', 'public static int recommendedPoolSize(int cpuCores) {\n    \n}\n', 'public static int recommendedPoolSize(int cpuCores) {\n    return Math.max(2, cpuCores * 2 + 1);\n}\n', 'Pool sizing formula', ['cpuCores * 2 + 1']]
      },
      { id: '16.5', title: 'Database Migrations (Flyway / Liquibase)', slug: 'java_flyway_migrations', concept: 'java_flyway',
        code1: 'System.out.println("V1__init_schema.sql");', out1: 'V1__init_schema.sql',
        code2: 'System.out.println("Never edit an already-applied Flyway migration");', out2: 'Never edit an already-applied Flyway migration',
        mcq: ['Why does Flyway fail startup if you modify an already-applied `V1__init.sql` file?', ['Flyway stores a SHA-256 checksum in `flyway_schema_history` and detects checksum mismatches to protect schema integrity', 'SQL files are read-only', 'Java forbids editing `.sql`', 'PostgreSQL deletes tables'], 'Flyway stores a SHA-256 checksum in `flyway_schema_history` and detects checksum mismatches to protect schema integrity'],
        blank: ['Name versioned Flyway SQL scripts as `V1___create_users.sql` (note the double underscore).', '__'],
        fix: ['Fix `isValidFlywayName(String name)` checking `V<digits>__<desc>.sql`.', 'public static boolean isValidFlywayName(String name) {\n    return name.endsWith(".sql");\n}\n', 'public static boolean isValidFlywayName(String name) {\n    return name != null && name.matches("^V\\\\d+__[a-zA-Z0-9_]+\\\\.sql$");\n}\n', 'Flyway naming regex', ['matches(', '__']],
        write: ['Write `public static String nextMigrationName(int version, String desc)` returning `"V" + version + "__" + desc + ".sql"`.', 'public static String nextMigrationName(int version, String desc) {\n    \n}\n', 'public static String nextMigrationName(int version, String desc) {\n    return "V" + version + "__" + desc + ".sql";\n}\n', 'Flyway filename builder', ['"V" + version + "__"']]
      }
    ]
  },
  {
    unitNum: 17, title: 'Spring Boot, Dependency Injection, JPA & Spring Security',
    lessons: [
      { id: '17.1', title: 'Spring IoC Container & Constructor Injection', slug: 'java_spring_di', concept: 'java_spring_di',
        code1: 'System.out.println("@Service + constructor injection");', out1: '@Service + constructor injection',
        code2: 'System.out.println("Prefer constructor injection over @Autowired fields");', out2: 'Prefer constructor injection over @Autowired fields',
        mcq: ['Why does the Spring team recommend constructor injection over `@Autowired` field injection?', ['Allows `final` immutable fields, makes dependencies explicit, and lets unit tests instantiate the class with `new` without a Spring container', 'Field injection is removed in Java 21', 'Constructor injection is required for SQL', 'Field injection is slower'], 'Allows `final` immutable fields, makes dependencies explicit, and lets unit tests instantiate the class with `new` without a Spring container'],
        blank: ['Mark a Spring business-logic bean with `@___` and a REST controller with `@RestController`.', 'Service'],
        fix: ['Fix `OrderService` to use `private final` constructor injection.', 'class OrderService {\n    private OrderRepo repo;\n}\n', 'class OrderService {\n    private final OrderRepo repo;\n    public OrderService(OrderRepo repo) { this.repo = repo; }\n}\n', 'Constructor DI', ['private final OrderRepo', 'public OrderService(OrderRepo']],
        write: ['Write `class BillingService` with `private final PaymentPort port;` injected via constructor and `boolean charge(int cents)`.', 'interface PaymentPort { boolean pay(int cents); }\nclass BillingService {\n    \n}\n', 'interface PaymentPort { boolean pay(int cents); }\nclass BillingService {\n    private final PaymentPort port;\n    public BillingService(PaymentPort port) { this.port = port; }\n    public boolean charge(int cents) { return cents > 0 && port.pay(cents); }\n}\n', 'Constructor-injected service', ['private final PaymentPort', 'port.pay(cents)']]
      },
      { id: '17.2', title: 'Spring MVC, @RestController & Validation', slug: 'java_spring_mvc_rest', concept: 'java_spring_mvc',
        code1: 'System.out.println("@GetMapping(\\"/api/users/{id}\\")");', out1: '@GetMapping("/api/users/{id}")',
        code2: 'System.out.println("@Valid @RequestBody CreateUserReq req");', out2: '@Valid @RequestBody CreateUserReq req',
        mcq: ['Which Spring annotation binds a JSON request body to a Java record/DTO and triggers Bean Validation?', ['`@Valid @RequestBody`', '`@PathVariable`', '`@RequestParam`', '`@Bean`'], '`@Valid @RequestBody`'],
        blank: ['Return custom HTTP status codes and headers from a Spring MVC controller using `Response___<T>`.', 'Entity'],
        fix: ['Fix `validateCreateTitle(String title)` returning `true` when non-null and length 1..100.', 'public static boolean validateCreateTitle(String title) {\n    return title != null;\n}\n', 'public static boolean validateCreateTitle(String title) {\n    return title != null && !title.trim().isEmpty() && title.trim().length() <= 100;\n}\n', 'Title validation', ['!title.trim().isEmpty()', '<= 100']],
        write: ['Write `public static String buildLocationUri(String basePath, String id)` returning `basePath + "/" + id`.', 'public static String buildLocationUri(String basePath, String id) {\n    \n}\n', 'public static String buildLocationUri(String basePath, String id) {\n    return basePath + "/" + id;\n}\n', '201 Location header URI', ['basePath + "/" + id']]
      },
      { id: '17.3', title: 'Spring Data JPA, Repositories & DTO Projections', slug: 'java_spring_data_jpa', concept: 'java_jpa',
        code1: 'System.out.println("interface UserRepo extends JpaRepository<User, Long>");', out1: 'interface UserRepo extends JpaRepository<User, Long>',
        code2: 'System.out.println("Map @Entity to DTO before returning JSON");', out2: 'Map @Entity to DTO before returning JSON',
        mcq: ['Why avoid returning JPA `@Entity` objects directly from `@RestController` endpoints?', ['Risks exposing sensitive columns (`passwordHash`), triggering lazy-loading `LazyInitializationException`s, and coupling API contracts to DB tables', 'Entities cannot serialize to JSON', 'JPA forbids REST', 'DTOs are slower'], 'Risks exposing sensitive columns (`passwordHash`), triggering lazy-loading `LazyInitializationException`s, and coupling API contracts to DB tables'],
        blank: ['Annotate a Spring service method that modifies multiple entities atomically with `@___`.', 'Transactional'],
        fix: ['Fix `toUserDto` so `passwordHash` is never copied into the DTO.', 'record UserEntity(Long id, String email, String passwordHash) {}\nrecord UserDto(Long id, String email, String passwordHash) {}\n', 'record UserEntity(Long id, String email, String passwordHash) {}\nrecord UserDto(Long id, String email) {}\npublic static UserDto toUserDto(UserEntity e) { return new UserDto(e.id(), e.email()); }\n', 'Safe Entity -> DTO projection', ['UserDto(Long id, String email)', 'toUserDto']],
        write: ['Write `public static String jpaOrderByClause(String field, boolean asc)` returning `field + (asc ? " ASC" : " DESC")`.', 'public static String jpaOrderByClause(String field, boolean asc) {\n    \n}\n', 'public static String jpaOrderByClause(String field, boolean asc) {\n    return field + (asc ? " ASC" : " DESC");\n}\n', 'Sort direction builder', ['" ASC"', '" DESC"']]
      },
      { id: '17.4', title: 'Spring Security, JWT & Method-Level RBAC', slug: 'java_spring_security', concept: 'java_spring_security',
        code1: 'System.out.println("BCryptPasswordEncoder hashes passwords");', out1: 'BCryptPasswordEncoder hashes passwords',
        code2: 'System.out.println("@PreAuthorize(\\"hasRole(\'ADMIN\')\\")");', out2: '@PreAuthorize("hasRole(\'ADMIN\')")',
        mcq: ['Why configure `SessionCreationPolicy.STATELESS` in a JWT-based Spring Security API?', ['Prevents Spring from creating HTTP sessions (`JSESSIONID`), ensuring every request authenticates via its `Authorization: Bearer` token', 'Disables HTTPS', 'Allows anonymous admin access', 'Caches passwords in plain text'], 'Prevents Spring from creating HTTP sessions (`JSESSIONID`), ensuring every request authenticates via its `Authorization: Bearer` token'],
        blank: ['Hash user passwords securely in Spring Security using `___PasswordEncoder` (never plain SHA-256).', 'BCrypt'],
        fix: ['Fix `hasAnyRole(String userRole, String... allowed)` checking equality safely.', 'public static boolean hasAnyRole(String userRole, String... allowed) {\n    return true;\n}\n', 'public static boolean hasAnyRole(String userRole, String... allowed) {\n    if (userRole == null) return false;\n    for (String r : allowed) if (userRole.equals(r)) return true;\n    return false;\n}\n', 'Safe RBAC check', ['userRole.equals(r)']],
        write: ['Write `public static String extractBearerToken(String header)` returning the token or `null`.', 'public static String extractBearerToken(String header) {\n    \n}\n', 'public static String extractBearerToken(String header) {\n    if (header == null || !header.startsWith("Bearer ")) return null;\n    String tok = header.substring(7).trim();\n    return tok.isEmpty() ? null : tok;\n}\n', 'JWT header extractor', ['startsWith("Bearer ")', 'substring(7)']]
      },
      { id: '17.5', title: 'Global @RestControllerAdvice, OpenAPI & Deployment', slug: 'java_spring_advice_openapi', concept: 'java_spring_ops',
        code1: 'System.out.println("@RestControllerAdvice + @ExceptionHandler");', out1: '@RestControllerAdvice + @ExceptionHandler',
        code2: 'System.out.println("Spring Boot Actuator /actuator/health");', out2: 'Spring Boot Actuator /actuator/health',
        mcq: ['What does `@RestControllerAdvice` provide in a Spring Boot REST API?', ['Centralizes exception-to-HTTP-JSON mapping (`ProblemDetail` / error DTO) across all controllers', 'Generates SQL tables', 'Replaces Maven', 'Compresses images'], 'Centralizes exception-to-HTTP-JSON mapping (`ProblemDetail` / error DTO) across all controllers'],
        blank: ['Expose production health and readiness probes in Spring Boot via `spring-boot-starter-___`.', 'actuator'],
        fix: ['Fix `actuatorStatus(boolean dbUp, boolean diskOk)` returning `"UP"` only when both are true.', 'public static String actuatorStatus(boolean dbUp, boolean diskOk) {\n    return "UP";\n}\n', 'public static String actuatorStatus(boolean dbUp, boolean diskOk) {\n    return (dbUp && diskOk) ? "UP" : "DOWN";\n}\n', 'Health check status', ['dbUp && diskOk', '"DOWN"']],
        write: ['Write `public static String problemJson(int status, String title)` returning JSON `{"status":X,"title":"Y"}`.', 'public static String problemJson(int status, String title) {\n    \n}\n', 'public static String problemJson(int status, String title) {\n    return "{\\"status\\":" + status + ",\\"title\\":\\"" + title + "\\"}";\n}\n', 'RFC 7807 ProblemDetail JSON', ['\\"status\\"', '\\"title\\"']]
      }
    ]
  },
  {
    unitNum: 18, title: 'Enterprise Java: Microservices, Kafka, Redis & Docker',
    lessons: [
      { id: '18.1', title: 'Microservices Boundaries & Circuit Breakers', slug: 'java_microservices_resilience', concept: 'java_microservices',
        code1: 'System.out.println("Resilience4j CircuitBreaker prevents cascading failure");', out1: 'Resilience4j CircuitBreaker prevents cascading failure',
        code2: 'System.out.println("Database-per-service pattern");', out2: 'Database-per-service pattern',
        mcq: ['What is the purpose of a Circuit Breaker (like Resilience4j) between microservices?', ['Trips `OPEN` after repeated failures so callers fail fast instead of exhausting threads waiting on a down service', 'Encrypts TCP packets', 'Replaces PostgreSQL', 'Merges services into a monolith'], 'Trips `OPEN` after repeated failures so callers fail fast instead of exhausting threads waiting on a down service'],
        blank: ['A Circuit Breaker transitions `CLOSED` -> `OPEN` -> `___-OPEN` to probe recovery.', 'HALF'],
        fix: ['Fix `shouldTripBreaker(int failures, int total, double thresholdPct)` checking `total >= 5`.', 'public static boolean shouldTripBreaker(int failures, int total, double thresholdPct) {\n    return failures > 0;\n}\n', 'public static boolean shouldTripBreaker(int failures, int total, double thresholdPct) {\n    if (total < 5) return false;\n    return (failures * 100.0 / total) >= thresholdPct;\n}\n', 'Circuit breaker threshold', ['total < 5', 'failures * 100.0 / total']],
        write: ['Write `public static long backoffWithCapMs(int attempt, long baseMs, long maxMs)` returning `Math.min(maxMs, baseMs * (1L << Math.min(attempt, 20)))`.', 'public static long backoffWithCapMs(int attempt, long baseMs, long maxMs) {\n    \n}\n', 'public static long backoffWithCapMs(int attempt, long baseMs, long maxMs) {\n    return Math.min(maxMs, baseMs * (1L << Math.min(attempt, 20)));\n}\n', 'Bounded exponential backoff', ['Math.min(maxMs', '1L <<']]
      },
      { id: '18.2', title: 'Event-Driven Messaging & Kafka Fundamentals', slug: 'java_kafka_messaging', concept: 'java_kafka',
        code1: 'System.out.println("Kafka partition key preserves per-entity order");', out1: 'Kafka partition key preserves per-entity order',
        code2: 'System.out.println("Idempotent consumer handles at-least-once delivery");', out2: 'Idempotent consumer handles at-least-once delivery',
        mcq: ['Why set `orderId` as the Kafka message key when publishing order events?', ['All events for the same `orderId` route to the same partition, guaranteeing strict ordering per order', 'It compresses JSON', 'It deletes old topics', 'It skips serialization'], 'All events for the same `orderId` route to the same partition, guaranteeing strict ordering per order'],
        blank: ['Route poison-pill messages that repeatedly fail processing to a Dead-___ Queue (`DLQ`).', 'Letter'],
        fix: ['Fix `partitionForKey(String key, int numPartitions)` using `Math.floorMod(key.hashCode(), numPartitions)`.', 'public static int partitionForKey(String key, int numPartitions) {\n    return key.hashCode() % numPartitions;\n}\n', 'public static int partitionForKey(String key, int numPartitions) {\n    return Math.floorMod(key.hashCode(), numPartitions);\n}\n', 'Non-negative partition index', ['Math.floorMod']],
        write: ['Write `public static boolean isDuplicateEvent(java.util.Set<String> seenIds, String eventId)` returning `true` if already seen, else recording it.', 'public static boolean isDuplicateEvent(java.util.Set<String> seenIds, String eventId) {\n    \n}\n', 'public static boolean isDuplicateEvent(java.util.Set<String> seenIds, String eventId) {\n    return !seenIds.add(eventId);\n}\n', 'Idempotent event deduplication', ['!seenIds.add(eventId)']]
      },
      { id: '18.3', title: 'Distributed Caching with Redis', slug: 'java_redis_caching', concept: 'java_redis',
        code1: 'System.out.println("@Cacheable + TTL prevents stale cache");', out1: '@Cacheable + TTL prevents stale cache',
        code2: 'System.out.println("Cache-Aside: check Redis -> miss -> DB -> SETEX");', out2: 'Cache-Aside: check Redis -> miss -> DB -> SETEX',
        mcq: ['What is a "Cache Stampede" and how do you mitigate it?', ['Many concurrent requests miss an expired hot key simultaneously and overwhelm the DB; mitigate with jittered TTLs or single-flight locking', 'Redis runs out of keys', 'Cache hits 100%', 'SQL deletes indexes'], 'Many concurrent requests miss an expired hot key simultaneously and overwhelm the DB; mitigate with jittered TTLs or single-flight locking'],
        blank: ['Evict or update a Spring cache entry when data is mutated using `@Cache___`.', 'Evict'],
        fix: ['Fix `cacheKey(String namespace, String id)` normalizing whitespace and lowercase.', 'public static String cacheKey(String ns, String id) {\n    return ns + id;\n}\n', 'public static String cacheKey(String ns, String id) {\n    return ns.trim().toLowerCase() + ":" + id.trim();\n}\n', 'Canonical Redis key', ['toLowerCase()', '":"']]
        ,
        write: ['Write `public static double cacheHitRate(long hits, long misses)` returning `0.0` if total is `0`, else `(double) hits / (hits + misses)`.', 'public static double cacheHitRate(long hits, long misses) {\n    \n}\n', 'public static double cacheHitRate(long hits, long misses) {\n    long total = hits + misses;\n    return total == 0 ? 0.0 : (double) hits / total;\n}\n', 'Cache hit rate metric', ['total == 0', '(double) hits / total']]
      },
      { id: '18.4', title: 'Containerizing Java with Multi-Stage Docker', slug: 'java_docker_containers', concept: 'java_docker',
        code1: 'System.out.println("Multi-stage: maven:3.9-eclipse-temurin-21 -> eclipse-temurin:21-jre");', out1: 'Multi-stage: maven:3.9-eclipse-temurin-21 -> eclipse-temurin:21-jre',
        code2: 'System.out.println("-XX:MaxRAMPercentage=75.0");', out2: '-XX:MaxRAMPercentage=75.0',
        mcq: ['Why use a multi-stage Dockerfile (`JDK` build stage -> `JRE` runtime stage) for Spring Boot apps?', ['Keeps final production images small and reduces attack surface by excluding `javac`, Maven, and source code', 'JRE cannot run `.jar` files', 'Docker forbids JDK', 'It disables ports'], 'Keeps final production images small and reduces attack surface by excluding `javac`, Maven, and source code'],
        blank: ['Configure JVM heap sizing relative to container memory limits using `-XX:MaxRAM___=75.0`.', 'Percentage'],
        fix: ['Fix `containerHeapMb(long limitMb, double pct)` computing integer MB.', 'public static long containerHeapMb(long limitMb, double pct) {\n    return limitMb;\n}\n', 'public static long containerHeapMb(long limitMb, double pct) {\n    return Math.round(limitMb * (pct / 100.0));\n}\n', 'Container heap calculation', ['pct / 100.0']],
        write: ['Write `public static String dockerRunFlag(String key, String val)` returning `"-e " + key + "=" + val`.', 'public static String dockerRunFlag(String key, String val) {\n    \n}\n', 'public static String dockerRunFlag(String key, String val) {\n    return "-e " + key + "=" + val;\n}\n', 'Docker env flag formatter', ['"-e " + key']]
      },
      { id: '18.5', title: 'CI/CD Pipelines & Automated Quality Gates', slug: 'java_cicd_pipelines', concept: 'java_cicd',
        code1: 'System.out.println("mvn verify -> testcontainers -> docker build");', out1: 'mvn verify -> testcontainers -> docker build',
        code2: 'System.out.println("Testcontainers runs real PostgreSQL in CI");', out2: 'Testcontainers runs real PostgreSQL in CI',
        mcq: ['Why use Testcontainers (real PostgreSQL in Docker) for repository integration tests instead of H2 in-memory DB?', ['Tests run against real PostgreSQL SQL dialects, constraints, and Flyway migrations, catching production-only bugs', 'H2 does not support Java', 'Testcontainers skips SQL', 'It runs in CSS'], 'Tests run against real PostgreSQL SQL dialects, constraints, and Flyway migrations, catching production-only bugs'],
        blank: ['Run both unit and integration tests in Maven lifecycle using `mvn ___`.', 'verify'],
        fix: ['Fix `allGatesPass(boolean compile, boolean unit, boolean integration, double cov)` requiring `cov >= 80.0`.', 'public static boolean allGatesPass(boolean compile, boolean unit, boolean integration, double cov) {\n    return compile && unit;\n}\n', 'public static boolean allGatesPass(boolean compile, boolean unit, boolean integration, double cov) {\n    return compile && unit && integration && cov >= 80.0;\n}\n', 'Full CI gate', ['integration && cov >= 80.0']],
        write: ['Write `public static boolean isSemverRelease(String tag)` returning `true` for tags matching `^v\\d+\\.\\d+\\.\\d+$`.', 'public static boolean isSemverRelease(String tag) {\n    \n}\n', 'public static boolean isSemverRelease(String tag) {\n    return tag != null && tag.matches("^v\\\\d+\\\\.\\\\d+\\\\.\\\\d+$");\n}\n', 'Semver tag validator', ['matches(']]
      }
    ]
  },
  {
    unitNum: 19, title: 'Observability, JVM Performance & Distributed Architecture',
    lessons: [
      { id: '19.1', title: 'Metrics, Micrometer & Distributed Tracing', slug: 'java_observability_micrometer', concept: 'java_observability',
        code1: 'System.out.println("Prometheus + OpenTelemetry traceId");', out1: 'Prometheus + OpenTelemetry traceId',
        code2: 'System.out.println("Low-cardinality tags on metrics");', out2: 'Low-cardinality tags on metrics',
        mcq: ['Why should you NEVER put unbounded values like `userId` or `orderId` into Prometheus/Micrometer metric tags?', ['Causes unbounded time-series cardinality explosion that can crash your metrics server; put IDs in logs/traces instead', 'Micrometer forbids Strings', 'Prometheus only accepts ints', 'It slows down `javac`'], 'Causes unbounded time-series cardinality explosion that can crash your metrics server; put IDs in logs/traces instead'],
        blank: ['The three pillars of observability are Logs, Metrics, and Distributed ___.', 'Traces'],
        fix: ['Fix `errorRatePct(long errors, long total)` returning percentage `0.0..100.0`.', 'public static double errorRatePct(long errors, long total) {\n    return (double) errors / total;\n}\n', 'public static double errorRatePct(long errors, long total) {\n    if (total <= 0) return 0.0;\n    return (errors * 100.0) / total;\n}\n', 'Safe error rate %', ['total <= 0', 'errors * 100.0']],
        write: ['Write `public static long p99Latency(long[] sortedLatencies)` returning the 99th percentile value.', 'public static long p99Latency(long[] sortedLatencies) {\n    \n}\n', 'public static long p99Latency(long[] sortedLatencies) {\n    if (sortedLatencies == null || sortedLatencies.length == 0) return 0L;\n    int idx = (int) Math.floor(0.99 * (sortedLatencies.length - 1));\n    return sortedLatencies[idx];\n}\n', 'p99 latency index', ['0.99 *', 'sortedLatencies[idx]']]
      },
      { id: '19.2', title: 'JVM Garbage Collection & Memory Tuning', slug: 'java_jvm_gc_tuning', concept: 'java_jvm_gc',
        code1: 'System.out.println("G1GC (default) vs ZGC (sub-ms pauses)");', out1: 'G1GC (default) vs ZGC (sub-ms pauses)',
        code2: 'System.out.println("Young Gen -> Old Gen promotion");', out2: 'Young Gen -> Old Gen promotion',
        mcq: ['What causes an `OutOfMemoryError: Java heap space` even with garbage collection enabled?', ['Unbounded caches, static collections, or unclosed listeners retaining live object references so GC cannot reclaim them', 'Too many local `int` variables', 'Using `StringBuilder`', 'Fast CPUs'], 'Unbounded caches, static collections, or unclosed listeners retaining live object references so GC cannot reclaim them'],
        blank: ['Enable the ultra-low-latency Generational Z Garbage Collector in Java 21+ with `-XX:+Use___`.', 'ZGC'],
        fix: ['Fix `heapUsagePct(long usedBytes, long maxBytes)` returning `0..100`.', 'public static double heapUsagePct(long usedBytes, long maxBytes) {\n    return usedBytes / maxBytes;\n}\n', 'public static double heapUsagePct(long usedBytes, long maxBytes) {\n    if (maxBytes <= 0) return 0.0;\n    return (usedBytes * 100.0) / maxBytes;\n}\n', 'Heap usage percentage', ['usedBytes * 100.0']],
        write: ['Write `public static boolean needsGcAlert(long usedMb, long maxMb)` returning `true` if usage >= 85%.', 'public static boolean needsGcAlert(long usedMb, long maxMb) {\n    \n}\n', 'public static boolean needsGcAlert(long usedMb, long maxMb) {\n    return maxMb > 0 && (usedMb * 100.0 / maxMb) >= 85.0;\n}\n', 'Heap threshold alert', ['>= 85.0']]
      },
      { id: '19.3', title: 'Performance Profiling & Allocation Hygiene', slug: 'java_performance_profiling', concept: 'java_perf',
        code1: 'System.out.println("JFR (Java Flight Recorder) + JMH microbenchmarks");', out1: 'JFR (Java Flight Recorder) + JMH microbenchmarks',
        code2: 'System.out.println("Pre-size HashMap/ArrayList when size known");', out2: 'Pre-size HashMap/ArrayList when size known',
        mcq: ['Why use JMH (Java Microbenchmark Harness) instead of a simple `System.nanoTime()` loop to benchmark Java code?', ['JMH handles JVM warmup, JIT dead-code elimination, and GC noise automatically', '`nanoTime()` is broken', 'JMH compiles to Python', 'Loops cannot measure ms'], 'JMH handles JVM warmup, JIT dead-code elimination, and GC noise automatically'],
        blank: ['Profile production JVM CPU and allocation hotspots with low overhead using Java ___ Recorder (`JFR`).', 'Flight'],
        fix: ['Fix `buildCsvFast(int n)` using `StringBuilder` instead of `String +=` in a loop.', 'public static String buildCsvFast(int n) {\n    String s = "";\n    for (int i = 0; i < n; i++) s += i + ",";\n    return s;\n}\n', 'public static String buildCsvFast(int n) {\n    StringBuilder sb = new StringBuilder(n * 4);\n    for (int i = 0; i < n; i++) { if (i > 0) sb.append(","); sb.append(i); }\n    return sb.toString();\n}\n', 'Pre-sized StringBuilder', ['new StringBuilder(']],
        write: ['Write `public static int initialMapCapacity(int expectedItems)` returning `(int) Math.ceil(expectedItems / 0.75) + 1`.', 'public static int initialMapCapacity(int expectedItems) {\n    \n}\n', 'public static int initialMapCapacity(int expectedItems) {\n    return (int) Math.ceil(expectedItems / 0.75) + 1;\n}\n', 'HashMap load-factor sizing', ['0.75', 'Math.ceil']]
      },
      { id: '19.4', title: 'Distributed Systems: CAP, Idempotency & Outbox', slug: 'java_distributed_systems', concept: 'java_distributed',
        code1: 'System.out.println("Transactional Outbox guarantees DB + Kafka atomicity");', out1: 'Transactional Outbox guarantees DB + Kafka atomicity',
        code2: 'System.out.println("Rate limiting + Idempotency-Key");', out2: 'Rate limiting + Idempotency-Key',
        mcq: ['What problem does the Transactional Outbox pattern solve in Java microservices?', ['Writes the domain row AND the outbox event row in the same local DB transaction, preventing lost Kafka events if the broker is momentarily down', 'Replaces PostgreSQL', 'Disables transactions', 'Eliminates HTTP'], 'Writes the domain row AND the outbox event row in the same local DB transaction, preventing lost Kafka events if the broker is momentarily down'],
        blank: ['Under a network partition, the ___ Theorem forces a trade-off between Consistency (`C`) and Availability (`A`).', 'CAP'],
        fix: ['Fix `quorumSize(int totalNodes)` returning `totalNodes / 2 + 1`.', 'public static int quorumSize(int totalNodes) {\n    return totalNodes / 2;\n}\n', 'public static int quorumSize(int totalNodes) {\n    return (totalNodes / 2) + 1;\n}\n', 'Majority quorum', ['(totalNodes / 2) + 1']],
        write: ['Write `public static boolean hasQuorum(int acks, int totalNodes)` returning `acks >= (totalNodes / 2) + 1`.', 'public static boolean hasQuorum(int acks, int totalNodes) {\n    \n}\n', 'public static boolean hasQuorum(int acks, int totalNodes) {\n    return acks >= (totalNodes / 2) + 1;\n}\n', 'Quorum check', ['acks >=', '/ 2) + 1']]
      },
      { id: '19.5', title: 'Production Java Architecture & Capstone Review', slug: 'java_production_architecture', concept: 'java_prod_mastery',
        code1: 'System.out.println("Clean Architecture + Spring Boot + Postgres + Redis + JFR");', out1: 'Clean Architecture + Spring Boot + Postgres + Redis + JFR',
        code2: 'System.out.println("JAVA_PRODUCTION_READY");', out2: 'JAVA_PRODUCTION_READY',
        mcq: ['Which checklist best describes a production-ready Java backend service?', ['Constructor DI, parameterized SQL/JPA DTOs, JWT/BCrypt security, Flyway migrations, Resilience4j timeouts, Micrometer metrics, and JUnit/Testcontainers CI', 'Field `@Autowired`, returning `@Entity`, no timeouts', 'Catching `Exception` silently', 'Hardcoded DB passwords'], 'Constructor DI, parameterized SQL/JPA DTOs, JWT/BCrypt security, Flyway migrations, Resilience4j timeouts, Micrometer metrics, and JUnit/Testcontainers CI'],
        blank: ['Configure graceful shutdown (`server.shutdown=___`) so in-flight HTTP requests finish before container termination.', 'graceful'],
        fix: ['Fix `productionScore(int passedChecks, int totalChecks)` returning `0..100`.', 'public static int productionScore(int passedChecks, int totalChecks) {\n    return passedChecks;\n}\n', 'public static int productionScore(int passedChecks, int totalChecks) {\n    if (totalChecks <= 0) return 0;\n    return (int) Math.round((passedChecks * 100.0) / totalChecks);\n}\n', 'Readiness score %', ['Math.round']],
        write: ['Write `public static boolean isProdReady(boolean tls, boolean auth, boolean tests, boolean metrics)` returning `tls && auth && tests && metrics`.', 'public static boolean isProdReady(boolean tls, boolean auth, boolean tests, boolean metrics) {\n    \n}\n', 'public static boolean isProdReady(boolean tls, boolean auth, boolean tests, boolean metrics) {\n    return tls && auth && tests && metrics;\n}\n', 'Production readiness gate', ['tls && auth && tests && metrics']]
      }
    ]
  }
];

module.exports = { JAVA_UNIT_SPECS_3 };
