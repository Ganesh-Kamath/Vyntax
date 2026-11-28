import { Project } from './projectsData';

function makeJavaProject(
  id: string,
  title: string,
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  shortDescription: string,
  skills: string[],
  topics: string[],
  estimatedTime: string,
  requirements: string[],
  architecture: string[],
  testRequirements: string[]
): Project {
  return {
    id,
    title,
    difficulty,
    shortDescription,
    whatYouAreBuilding: `${shortDescription} Engineered with clean Java OOP, explicit exception handling, and JUnit 5 verification.`,
    goal: `Master ${skills.slice(0, 3).join(', ')} by architecting and testing ${title} in Java.`,
    learningObjectives: [
      `Design modular Java classes, interfaces, and packages for ${title}.`,
      'Guard nullability, validate inputs, and use appropriate Collections.',
      'Write deterministic JUnit 5 unit tests covering edge cases.'
    ],
    prerequisites:
      difficulty === 'beginner'
        ? ['Java Unit 1–5: Foundations, Control Flow, Arrays, Methods & OOP']
        : difficulty === 'intermediate'
        ? ['Java Unit 6–11: Inheritance, Collections, Streams, File I/O & Concurrency']
        : ['Java Unit 12–19: DSA, Maven/JUnit, JDBC, Spring Boot, Kafka & Distributed Systems'],
    requirements,
    suggestedArchitecture: architecture,
    milestones: [
      `1. Design domain classes, interfaces, and custom exceptions for ${title}.`,
      '2. Implement core business logic with clean encapsulation and Collections.',
      '3. Add JUnit 5 tests, logging, and edge-case validation.'
    ],
    testRequirements,
    skills,
    topics,
    thinkingPoints: [
      'Which responsibilities belong in domain entities vs service classes?',
      'What happens when invalid input, null references, or concurrent updates occur?'
    ],
    extensions: [
      'Package with Maven/Gradle and add parameterized JUnit 5 tests.',
      'Add structured SLF4J logging and Javadoc comments.'
    ],
    estimatedTime,
    language: 'java'
  };
}

export const JAVA_PROJECTS_DATA: Project[] = [
  // ================= BEGINNER (7) =================
  makeJavaProject(
    'java_proj_1', 'Console Scientific Calculator', 'beginner',
    'Menu-driven Java calculator supporting arithmetic, powers, factorials, and safe division-by-zero guards.',
    ['Methods', 'Switch Expressions', 'Exception Handling'], ['Calculator', 'Core Java', 'Validation'], '35-50 mins',
    ['Validate numeric input and handle division by zero with IllegalArgumentException.', 'Separate math operations into testable static methods.', 'Support continuous calculation loop until exit.'],
    ['Main.java — CLI loop', 'MathOps.java — Pure calculation methods'],
    ['Verify division by zero throws or reports an error cleanly without crashing.']
  ),
  makeJavaProject(
    'java_proj_2', 'Bank Account Simulation', 'beginner',
    'Encapsulated banking simulator with deposits, withdrawals, overdraft protection, and transaction history.',
    ['Encapsulation', 'Custom Exceptions', 'ArrayList'], ['Banking', 'OOP', 'Invariants'], '45-60 mins',
    ['Keep balance private; reject <= 0 deposits.', 'Throw InsufficientFundsException on overdraft.', 'Record immutable Transaction records in a List.'],
    ['BankAccount.java', 'Transaction.java', 'InsufficientFundsException.java'],
    ['Verify balance never becomes negative and history records every operation.']
  ),
  makeJavaProject(
    'java_proj_3', 'Student Management System', 'beginner',
    'CLI & service layer managing student enrollments, GPA calculation, and sorting by Comparator.',
    ['Classes', 'ArrayList', 'Comparator'], ['Students', 'Collections', 'OOP'], '45-65 mins',
    ['Model Student with ID, name, and course grades.', 'Compute weighted GPA accurately.', 'Sort students by GPA descending and name ascending.'],
    ['Student.java', 'StudentRegistry.java', 'Main.java'],
    ['Verify duplicate student IDs are rejected and sorting uses Comparator.']
  ),
  makeJavaProject(
    'java_proj_4', 'Library Management System', 'beginner',
    'Book catalog and borrowing tracker enforcing availability invariants, due dates, and ISBN lookup via HashMap.',
    ['HashMap', 'OOP', 'LocalDate'], ['Library', 'Collections', 'Domain Modeling'], '50-70 mins',
    ['Index books by ISBN in O(1) via HashMap.', 'Prevent borrowing an already checked-out copy.', 'Track borrow/return dates with java.time.LocalDate.'],
    ['Book.java', 'Loan.java', 'LibraryService.java'],
    ['Verify double-checkout throws IllegalStateException and return restores availability.']
  ),
  makeJavaProject(
    'java_proj_5', 'Interactive Quiz Application', 'beginner',
    'Timed Java quiz engine loading questions, shuffling options, scoring answers, and displaying detailed explanations.',
    ['Records', 'Collections.shuffle', 'Scanner'], ['Quiz', 'Records', 'Core Java'], '40-55 mins',
    ['Model Question as a Java record with options and correctIndex.', 'Validate user choice bounds.', 'Print per-question feedback and final percentage.'],
    ['Question.java', 'QuizEngine.java', 'Main.java'],
    ['Verify out-of-range answers prompt retry without throwing IndexOutOfBoundsException.']
  ),
  makeJavaProject(
    'java_proj_6', 'Contact Book & Prefix Search', 'beginner',
    'Address book supporting add/edit/delete, case-insensitive prefix search, and duplicate phone detection via HashSet.',
    ['HashSet', 'Strings', 'Collections'], ['Contacts', 'Search', 'Java'], '40-55 mins',
    ['Enforce unique phone numbers using HashSet.', 'Implement case-insensitive search by name prefix.', 'Sort contacts alphabetically.'],
    ['Contact.java', 'AddressBook.java'],
    ['Verify searching "al" matches "Alice" and duplicate phones are blocked.']
  ),
  makeJavaProject(
    'java_proj_7', 'Gradebook & Statistics Analyzer', 'beginner',
    'Array and Stream-based grade analyzer computing mean, median, min/max, and letter-grade distribution.',
    ['Arrays', 'Sorting', 'Streams'], ['Analytics', 'Arrays', 'Java'], '40-55 mins',
    ['Handle empty arrays safely.', 'Compute exact median for both odd and even lengths.', 'Bucket scores into A/B/C/D/F counts.'],
    ['GradeStats.java', 'GradeStatsTest.java'],
    ['Verify median([10, 20, 30, 40]) === 25.0 without integer truncation.']
  ),

  // ================= INTERMEDIATE (10) =================
  makeJavaProject(
    'java_proj_8', 'Inventory & Warehouse Manager', 'intermediate',
    'SKU inventory tracker with low-stock alerts, Stream reporting, and atomic stock reservation.',
    ['Streams', 'Optional', 'HashMap'], ['Inventory', 'Streams', 'OOP'], '65-90 mins',
    ['Prevent stock from dropping below zero.', 'Use Streams to list all SKUs below reorder threshold.', 'Return Optional<Product> on SKU lookups.'],
    ['Product.java', 'InventoryService.java', 'InventoryTest.java'],
    ['Verify concurrent/sequential reservations cannot oversell stock.']
  ),
  makeJavaProject(
    'java_proj_9', 'Expense Management & Budget Tracker', 'intermediate',
    'Personal/team expense ledger storing amounts in long cents, grouping by category with Collectors.groupingBy.',
    ['Collectors.groupingBy', 'Records', 'BigDecimal/long'], ['Finance', 'Streams', 'Java'], '70-95 mins',
    ['Store money in integer cents (long) to avoid floating-point drift.', 'Group expenses by category and month.', 'Flag categories exceeding monthly budget cap.'],
    ['Expense.java', 'BudgetService.java', 'CsvExporter.java'],
    ['Verify groupingBy sums match total ledger balance in cents.']
  ),
  makeJavaProject(
    'java_proj_10', 'High-Throughput File Processing Pipeline', 'intermediate',
    'NIO.2 streaming log/CSV processor using BufferedReader, try-with-resources, and UTF-8 charset safety.',
    ['NIO.2', 'Try-With-Resources', 'BufferedReader'], ['File I/O', 'Streams', 'Performance'], '65-90 mins',
    ['Stream large files line-by-line in O(1) memory.', 'Always specify StandardCharsets.UTF_8.', 'Isolate malformed CSV lines into an error report without aborting valid rows.'],
    ['CsvParser.java', 'FileProcessor.java', 'ProcessorTest.java'],
    ['Verify all streams close via AutoCloseable even on malformed lines.']
  ),
  makeJavaProject(
    'java_proj_11', 'Multithreaded Concurrent Downloader', 'intermediate',
    'Parallel download coordinator using ExecutorService, CompletableFuture, and AtomicInteger progress tracking.',
    ['ExecutorService', 'CompletableFuture', 'AtomicInteger'], ['Concurrency', 'Threads', 'Java'], '80-110 mins',
    ['Bound concurrency with a fixed/virtual thread pool.', 'Track completed bytes atomically.', 'Always shut down the ExecutorService cleanly in finally.'],
    ['DownloadTask.java', 'DownloadManager.java'],
    ['Verify failed single task does not hang CompletableFuture.allOf().']
  ),
  makeJavaProject(
    'java_proj_12', 'JDBC PostgreSQL DAO Application', 'intermediate',
    'Relational CRUD application using HikariCP, PreparedStatement, explicit transactions, and RowMapper.',
    ['JDBC', 'PreparedStatement', 'Transactions'], ['Database', 'SQL', 'PostgreSQL'], '85-115 mins',
    ['Use PreparedStatement ? placeholders on every query.', 'Wrap multi-table writes in setAutoCommit(false) + commit/rollback.', 'Close ResultSet/Statement/Connection with try-with-resources.'],
    ['DbConfig.java', 'UserDao.java', 'TxRunner.java'],
    ['Verify SQL injection payloads are treated as literal strings and rollback undoes partial writes.']
  ),
  makeJavaProject(
    'java_proj_13', 'Employee Payroll & Role System', 'intermediate',
    'Polymorphic payroll engine using interfaces, sealed/abstract hierarchy, and Strategy tax rules.',
    ['Polymorphism', 'Interfaces', 'SOLID'], ['Payroll', 'Design Patterns', 'OOP'], '70-95 mins',
    ['Model Salaried, Hourly, and Contractor pay strategies via interface.', 'Apply Strategy pattern for regional tax rules.', 'Enforce Open/Closed Principle for new pay types.'],
    ['Payable.java', 'TaxStrategy.java', 'PayrollService.java'],
    ['Verify adding a new pay strategy requires zero changes to PayrollService.']
  ),
  makeJavaProject(
    'java_proj_14', 'LRU Cache Implementation (DSA)', 'intermediate',
    'Thread-safe O(1) get/put Least Recently Used cache combining HashMap and Doubly Linked List.',
    ['HashMap', 'Doubly Linked List', 'Generics'], ['DSA', 'Caching', 'Interview Prep'], '75-100 mins',
    ['Achieve O(1) get and O(1) put time complexity.', 'Evict the least recently used entry when capacity is exceeded.', 'Write JUnit 5 tests for eviction order and capacity=1.'],
    ['LruCache.java', 'LruCacheTest.java'],
    ['Verify get() promotes key to most-recently-used and capacity is never exceeded.']
  ),
  makeJavaProject(
    'java_proj_15', 'Trie Autocomplete & Spell Checker (DSA)', 'intermediate',
    'Prefix tree supporting O(L) insert, search, and top-K prefix suggestions.',
    ['Trie', 'DFS', 'PriorityQueue'], ['DSA', 'Trees', 'Search'], '75-105 mins',
    ['Support insert, exact search, and startsWith in O(L) time.', 'Return lexicographically sorted suggestions for any prefix.', 'Handle empty prefix and missing words gracefully.'],
    ['TrieNode.java', 'AutocompleteTrie.java'],
    ['Verify startsWith("ja") returns ["java", "jar"] and non-existent prefix returns [].']
  ),
  makeJavaProject(
    'java_proj_16', 'Graph Route Planner (Dijkstra & BFS)', 'intermediate',
    'Weighted city/network shortest-path solver implementing BFS (hops) and Dijkstra (weighted cost) with PriorityQueue.',
    ['Graphs', 'Dijkstra', 'PriorityQueue'], ['DSA', 'Graphs', 'Algorithms'], '80-110 mins',
    ['Represent graph as adjacency list of Edge(to, weight).', 'Implement Dijkstra in O((V + E) log V).', 'Reconstruct the full shortest path list from parent pointers.'],
    ['Graph.java', 'ShortestPathSolver.java'],
    ['Verify unreachable targets return empty path and shortest weighted path beats fewer-hop longer path.']
  ),
  makeJavaProject(
    'java_proj_17', 'JUnit 5 & Mockito Testing Suite', 'intermediate',
    'Comprehensive test harness demonstrating parameterized tests, Mockito stubs/verifications, and coverage targets.',
    ['JUnit 5', 'Mockito', 'Clean Code'], ['Testing', 'Quality', 'Java'], '65-90 mins',
    ['Write @ParameterizedTest cases for boundary inputs.', 'Stub repository calls with when(...).thenReturn(...).', 'Verify side effects with verify(..., times(1)) and never().'],
    ['OrderService.java', 'OrderServiceTest.java'],
    ['Verify failure paths never invoke the email/payment mock.']
  ),

  // ================= ADVANCED (9) =================
  makeJavaProject(
    'java_proj_18', 'Spring Boot REST API & OpenAPI Service', 'advanced',
    'Production-structured Spring Boot 3 REST API with constructor DI, @Valid DTOs, @RestControllerAdvice, and Actuator.',
    ['Spring Boot', 'Spring MVC', 'Validation'], ['REST API', 'Spring', 'Backend'], '110-145 mins',
    ['Use constructor injection exclusively.', 'Validate incoming DTOs with @Valid and return ProblemDetail on errors.', 'Expose /actuator/health readiness probe.'],
    ['controller/', 'service/', 'dto/', 'exception/GlobalHandler.java'],
    ['Verify invalid payloads return 400 ProblemDetail without exposing stack traces.']
  ),
  makeJavaProject(
    'java_proj_19', 'Spring Security JWT Authentication Service', 'advanced',
    'Stateless JWT auth service with BCryptPasswordEncoder, refresh token rotation, and @PreAuthorize RBAC.',
    ['Spring Security', 'JWT', 'BCrypt', 'RBAC'], ['Authentication', 'Security', 'Spring'], '120-155 mins',
    ['Configure SessionCreationPolicy.STATELESS.', 'Hash passwords with BCrypt.', 'Protect admin routes with @PreAuthorize("hasRole(\'ADMIN\')").'],
    ['security/JwtFilter.java', 'service/AuthService.java', 'config/SecurityConfig.java'],
    ['Verify unauthenticated requests return 401 and insufficient roles return 403.']
  ),
  makeJavaProject(
    'java_proj_20', 'E-Commerce Backend (Spring Data JPA + Flyway)', 'advanced',
    'Full e-commerce API with Flyway PostgreSQL migrations, @Transactional inventory reservation, and DTO projections.',
    ['Spring Data JPA', 'Flyway', 'Transactions'], ['E-Commerce', 'PostgreSQL', 'Backend'], '130-165 mins',
    ['Manage schema with versioned Flyway V1__*.sql scripts.', 'Reserve inventory atomically inside @Transactional.', 'Never return @Entity directly from controllers.'],
    ['db/migration/', 'entity/', 'repository/', 'service/CheckoutService.java'],
    ['Verify concurrent checkouts cannot oversell inventory and N+1 queries are avoided.']
  ),
  makeJavaProject(
    'java_proj_21', 'Core Banking Ledger Backend', 'advanced',
    'Double-entry accounting backend with optimistic locking (@Version), idempotency keys, and audit logs.',
    ['Optimistic Locking', 'Idempotency', 'ACID'], ['Banking', 'Transactions', 'Java'], '130-165 mins',
    ['Record immutable debit/credit ledger entries for every transfer.', 'Prevent lost updates with @Version optimistic concurrency.', 'Deduplicate retried transfers via Idempotency-Key.'],
    ['LedgerEntry.java', 'TransferService.java', 'IdempotencyStore.java'],
    ['Verify duplicate transfer with same Idempotency-Key returns original result without double-charging.']
  ),
  makeJavaProject(
    'java_proj_22', 'Real-Time Notification & Kafka Event Service', 'advanced',
    'Event-driven Spring Kafka consumer/producer with partition keys, idempotent deduplication, and DLQ routing.',
    ['Kafka', 'Idempotency', 'DLQ'], ['Messaging', 'Event-Driven', 'Backend'], '115-150 mins',
    ['Key messages by userId/orderId to preserve partition ordering.', 'Deduplicate processed eventIds.', 'Route poison-pill messages to a Dead-Letter Queue after retries.'],
    ['producer/EventPublisher.java', 'consumer/NotificationConsumer.java'],
    ['Verify duplicate Kafka deliveries produce at-most-once user notifications.']
  ),
  makeJavaProject(
    'java_proj_23', 'Distributed Redis-Cached Rate Limiter & Gateway', 'advanced',
    'Sliding-window rate limiter and Redis Cache-Aside service with jittered TTLs and circuit-breaker fallback.',
    ['Redis', 'Rate Limiting', 'Resilience4j'], ['Caching', 'Microservices', 'Performance'], '110-145 mins',
    ['Implement sliding-window quota checks.', 'Add TTL jitter to prevent cache stampedes.', 'Trip CircuitBreaker to fallback when Redis/downstream fails.'],
    ['limiter/SlidingWindowLimiter.java', 'cache/CacheAsideClient.java'],
    ['Verify requests exceeding quota return 429 Too Many Requests.']
  ),
  makeJavaProject(
    'java_proj_24', 'Microservice Suite with Transactional Outbox', 'advanced',
    'Order + Inventory microservices communicating reliably via Transactional Outbox and Docker Compose.',
    ['Microservices', 'Outbox Pattern', 'Docker'], ['Distributed Systems', 'Architecture'], '140-175 mins',
    ['Write order + outbox event in the same PostgreSQL transaction.', 'Publish outbox rows asynchronously with idempotent relay.', 'Package with multi-stage JRE Dockerfile.'],
    ['order-service/', 'inventory-service/', 'Dockerfile'],
    ['Verify broker downtime never drops committed order events.']
  ),
  makeJavaProject(
    'java_proj_25', 'Distributed Job Processing & Virtual Threads Engine', 'advanced',
    'High-throughput job queue worker built with Java 21 Virtual Threads, exponential backoff, and graceful shutdown.',
    ['Virtual Threads', 'Backoff', 'Graceful Shutdown'], ['Concurrency', 'Jobs', 'Java 21'], '120-155 mins',
    ['Execute I/O jobs on Executors.newVirtualThreadPerTaskExecutor().', 'Retry transient failures with capped exponential backoff.', 'Drain active jobs cleanly on SIGTERM.'],
    ['JobWorker.java', 'BackoffPolicy.java', 'WorkerPool.java'],
    ['Verify graceful shutdown waits for in-flight jobs before terminating.']
  ),
  makeJavaProject(
    'java_proj_26', 'Complete Production-Ready Java Backend Platform', 'advanced',
    'Enterprise capstone uniting Spring Boot, PostgreSQL/Flyway, Redis, Kafka, JWT/RBAC, Micrometer/OTel, and CI/CD.',
    ['Spring Boot', 'Observability', 'Security', 'CI/CD'], ['Enterprise', 'Production', 'Mastery'], '150-180 mins',
    ['Wire Micrometer metrics with low-cardinality tags and MDC traceId.', 'Run unit + Testcontainers integration tests in Maven verify.', 'Configure multi-stage Docker with -XX:MaxRAMPercentage=75.0 and graceful shutdown.'],
    ['src/main/java/', 'src/main/resources/db/migration/', 'src/test/java/', 'Dockerfile'],
    ['Verify all CI gates pass (compile, unit, Testcontainers, >=80% coverage).']
  )
];
