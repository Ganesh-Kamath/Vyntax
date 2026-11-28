import { Project } from './projectsData';

function makeCppProject(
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
    whatYouAreBuilding: `${shortDescription} Built with Modern C++20, RAII ownership, zero Undefined Behavior, and GoogleTest + ASan/UBSan verification.`,
    goal: `Master ${skills.slice(0, 3).join(', ')} by engineering ${title} in C++20.`,
    learningObjectives: [
      `Design RAII-safe C++ classes, templates, and ownership models for ${title}.`,
      'Eliminate memory leaks, dangling pointers, and Undefined Behavior.',
      'Build with CMake and verify with GoogleTest + AddressSanitizer/UBSan.'
    ],
    prerequisites:
      difficulty === 'beginner'
        ? ['C++ Unit 1–5: Foundations, Control Flow, Functions, Arrays & Pointers']
        : difficulty === 'intermediate'
        ? ['C++ Unit 6–12: RAII, Smart Pointers, OOP, Templates, STL & Modern C++20']
        : ['C++ Unit 13–24: Data Structures, Algorithms, Concurrency, Sockets & Systems'],
    requirements,
    suggestedArchitecture: architecture,
    milestones: [
      `1. Design C++20 headers, RAII types, and CMakeLists.txt for ${title}.`,
      '2. Implement core algorithms/systems with const& and smart pointers.',
      '3. Compile with -Wall -Wextra -fsanitize=address,undefined and pass unit tests.'
    ],
    testRequirements,
    skills,
    topics,
    thinkingPoints: [
      'Who owns each heap allocation, and how is it freed deterministically on error paths?',
      'Which hot loops benefit from contiguous memory (std::vector) over node-based structures?'
    ],
    extensions: [
      'Add Google Benchmark microbenchmarks compiled with -O3.',
      'Enable ThreadSanitizer (-fsanitize=thread) for concurrent paths.'
    ],
    estimatedTime,
    language: 'cpp'
  };
}

export const CPP_PROJECTS_DATA: Project[] = [
  // ================= BEGINNER (6) =================
  makeCppProject(
    'cpp_proj_1', 'Console Scientific Calculator', 'beginner',
    'Menu-driven C++ calculator with expression parsing, safe division-by-zero checks, and history vector.',
    ['Functions', 'Switch', 'Error Handling'], ['Calculator', 'Core C++', 'CLI'], '35-50 mins',
    ['Validate numeric inputs and guard division by zero.', 'Use std::vector<std::string> for calculation history.', 'Compile cleanly under -Wall -Wextra.'],
    ['main.cpp — REPL loop', 'calc.hpp / calc.cpp — Pure math functions'],
    ['Verify division by zero returns an error state without Undefined Behavior.']
  ),
  makeCppProject(
    'cpp_proj_2', 'Number Guessing Game (mt19937)', 'beginner',
    'Interactive guessing game using <random> std::mt19937 instead of rand(), with binary-search hint feedback.',
    ['std::mt19937', 'Loops', 'Input Validation'], ['Game', 'Random', 'C++'], '30-45 mins',
    ['Seed std::mt19937 with std::random_device.', 'Handle non-integer cin failures cleanly with cin.clear().', 'Track attempts and best score.'],
    ['main.cpp — Game loop & input sanitizer'],
    ['Verify invalid text input does not cause an infinite loop.']
  ),
  makeCppProject(
    'cpp_proj_3', 'Student Records Manager', 'beginner',
    'In-memory & file-persisted student record manager using structs, std::vector, and std::sort comparators.',
    ['Structs', 'std::vector', 'std::sort'], ['Records', 'STL', 'File I/O'], '45-65 mins',
    ['Store Student records by value in std::vector.', 'Sort by GPA descending and name ascending using lambdas.', 'Save/load records from CSV via std::ifstream/ofstream.'],
    ['student.hpp', 'registry.cpp', 'main.cpp'],
    ['Verify sorting stability and CSV round-trip persistence.']
  ),
  makeCppProject(
    'cpp_proj_4', 'RAII Banking Simulation', 'beginner',
    'Encapsulated banking engine enforcing balance >= 0 invariants, std::optional lookups, and immutable ledger entries.',
    ['Classes', 'Encapsulation', 'std::optional'], ['Banking', 'OOP', 'Invariants'], '45-65 mins',
    ['Keep balance private; validate deposit > 0 and withdraw <= balance.', 'Return std::optional<Account> on account lookups.', 'Use long long cents to avoid floating-point drift.'],
    ['account.hpp', 'bank.hpp', 'main.cpp'],
    ['Verify overdrafts fail safely and balance remains exact in integer cents.']
  ),
  makeCppProject(
    'cpp_proj_5', 'Text-Based Adventure Engine', 'beginner',
    'Room-graph adventure game powered by std::unordered_map, smart pointers, and command parser.',
    ['std::unique_ptr', 'unordered_map', 'Strings'], ['Game', 'Graphs', 'Smart Pointers'], '50-70 mins',
    ['Represent rooms and exits cleanly without raw owning pointers.', 'Parse commands via std::string_view.', 'Track player inventory and win/loss conditions.'],
    ['world.hpp', 'parser.hpp', 'main.cpp'],
    ['Verify ASan reports 0 memory leaks on exit.']
  ),
  makeCppProject(
    'cpp_proj_6', 'Matrix & Vector Math Toolkit', 'beginner',
    'Row-major flat-vector 2D Matrix class with operator+, operator*, and bounds-checked .at(r, c).',
    ['Operator Overloading', 'Row-Major Cache', 'const&'], ['Linear Algebra', 'Performance'], '45-65 mins',
    ['Store R x C elements in a single contiguous std::vector<double>.', 'Overload operator+ and operator* cleanly.', 'Throw std::out_of_range on invalid indices.'],
    ['matrix.hpp', 'matrix_test.cpp'],
    ['Verify A * B checks dimension compatibility and matches expected product.']
  ),

  // ================= INTERMEDIATE (10) =================
  makeCppProject(
    'cpp_proj_7', 'Huffman File Compression Utility', 'intermediate',
    'Lossless file compressor/decompressor implementing Huffman trees with std::priority_queue and bit-packing.',
    ['PriorityQueue', 'Bit Manipulation', 'Binary I/O'], ['Compression', 'Algorithms', 'Files'], '80-110 mins',
    ['Build frequency table and Min-Heap Huffman tree.', 'Pack variable-length bit codes into bytes.', 'Verify round-trip decompress(compress(data)) == data.'],
    ['huffman.hpp', 'bitstream.hpp', 'main.cpp'],
    ['Verify empty files, single-character files, and binary files round-trip identically.']
  ),
  makeCppProject(
    'cpp_proj_8', 'Contact Manager with Trie Prefix Search', 'intermediate',
    'Fast contact book using flat-vector Trie nodes for O(L) prefix autocomplete and std::unordered_map storage.',
    ['Trie', 'std::string_view', 'RAII'], ['Data Structures', 'Search', 'C++'], '70-95 mins',
    ['Store Trie nodes in contiguous std::vector<Node> (no raw new Node).', 'Support case-insensitive prefix autocomplete.', 'Persist contacts cleanly on destruction/save.'],
    ['trie.hpp', 'contacts.hpp', 'main.cpp'],
    ['Verify ASan reports 0 leaks and prefix search returns sorted matches.']
  ),
  makeCppProject(
    'cpp_proj_9', 'Warehouse Inventory System (Rule of Zero)', 'intermediate',
    'High-performance inventory tracker using std::unordered_map, custom hash, and C++20 ranges filtering.',
    ['unordered_map', 'C++20 Ranges', 'Rule of Zero'], ['Inventory', 'STL', 'Modern C++'], '70-95 mins',
    ['Implement O(1) SKU lookup and low-stock range views.', 'Support atomic batch reservations (all-or-nothing).', 'Use std::expected/optional style error returns.'],
    ['inventory.hpp', 'inventory_test.cpp'],
    ['Verify failed batch reservation leaves all SKU counts unchanged.']
  ),
  makeCppProject(
    'cpp_proj_10', 'Library Management System with Polymorphic Items', 'intermediate',
    'OOP catalog supporting Books, Journals, and Media via virtual interfaces, unique_ptr, and loan rules.',
    ['Virtual Dispatch', 'unique_ptr', 'Interfaces'], ['Library', 'OOP', 'Polymorphism'], '75-100 mins',
    ['Define abstract Loanable base with virtual ~Loanable() = default.', 'Store catalog as std::vector<std::unique_ptr<Loanable>>.', 'Enforce borrow limits and late-fee policies polymorphically.'],
    ['loanable.hpp', 'catalog.hpp', 'library_test.cpp'],
    ['Verify virtual destructors run cleanly under AddressSanitizer.']
  ),
  makeCppProject(
    'cpp_proj_11', 'Custom STL-Compatible Data Structures Library', 'intermediate',
    'Templated Vector<T>, DSU, FenwickTree, and SegmentTree library with C++20 Concepts and move semantics.',
    ['Templates', 'Move Semantics', 'Concepts', 'DSA'], ['Library', 'Data Structures', 'Generic C++'], '95-130 mins',
    ['Implement Vector<T> with noexcept move constructor and Rule of Five.', 'Implement DSU (path compression + union by size) and BIT.', 'Constrain numeric templates with C++20 Concepts.'],
    ['include/ds/vector.hpp', 'include/ds/dsu.hpp', 'include/ds/segtree.hpp', 'tests/'],
    ['Verify Vector<std::string> moves instead of copying on reallocation and passes ASan/UBSan.']
  ),
  makeCppProject(
    'cpp_proj_12', 'Multithreaded Log & File Processor', 'intermediate',
    'Concurrent file analyzer using std::jthread, work-stealing/mutex queue, and std::atomic counters.',
    ['std::jthread', 'std::mutex', 'std::atomic'], ['Concurrency', 'Systems', 'File I/O'], '80-110 mins',
    ['Distribute files across N worker threads.', 'Guard shared queue with std::unique_lock and std::condition_variable.', 'Accumulate line/error counts with std::atomic<long long>.'],
    ['thread_pool.hpp', 'processor.cpp', 'main.cpp'],
    ['Verify zero data races under ThreadSanitizer (-fsanitize=thread).']
  ),
  makeCppProject(
    'cpp_proj_13', 'Competitive Programming Stress-Test Harness', 'intermediate',
    'Automated contest oracle runner comparing fast O(n log n) solutions against O(2^n) brute-force with mt19937_64.',
    ['mt19937_64', 'Algorithms', 'Benchmarking'], ['Competitive Prog', 'Testing', 'C++20'], '65-90 mins',
    ['Generate edge-case random graphs, trees, and arrays.', 'Diff fast vs brute outputs across 10,000 iterations.', 'Print minimal failing counterexample on mismatch.'],
    ['gen.hpp', 'brute.hpp', 'fast.hpp', 'stress.cpp'],
    ['Verify seeded RNG reproduces the exact same counterexample deterministically.']
  ),
  makeCppProject(
    'cpp_proj_14', 'JSON Lexer & Recursive-Descent Parser', 'intermediate',
    'Zero-copy std::string_view JSON tokenizer and std::variant-backed AST parser.',
    ['std::variant', 'std::string_view', 'Recursion'], ['Parsing', 'Modern C++', 'AST'], '85-115 mins',
    ['Tokenize strings, numbers, booleans, null, arrays, and objects using string_view.', 'Represent JsonValue with std::variant.', 'Report line/column syntax errors cleanly.'],
    ['lexer.hpp', 'parser.hpp', 'json_test.cpp'],
    ['Verify nested objects/arrays parse accurately and malformed JSON returns error without crashing.']
  ),
  makeCppProject(
    'cpp_proj_15', 'Lock-Free SPSC Ring Buffer', 'intermediate',
    'Cache-line-aligned (alignas(64)) Single-Producer Single-Consumer ring buffer using std::atomic acquire/release.',
    ['std::atomic', 'Memory Ordering', 'alignas(64)'], ['Lock-Free', 'HPC', 'Concurrency'], '85-115 mins',
    ['Separate head and tail indices onto distinct 64-byte cache lines.', 'Use memory_order_acquire/release instead of seq_cst where valid.', 'Support try_push and try_pop without locks.'],
    ['spsc_ring.hpp', 'ring_test.cpp'],
    ['Verify 10M producer/consumer items transfer in exact FIFO order under TSan.']
  ),
  makeCppProject(
    'cpp_proj_16', 'Graph & Shortest-Path Benchmark Suite', 'intermediate',
    'Competitive C++ graph engine implementing Dijkstra, Kruskal MST, Tarjan SCC, and Binary Lifting LCA.',
    ['Dijkstra', 'Kruskal DSU', 'Tarjan SCC', 'LCA'], ['Graphs', 'Algorithms', 'CP Track'], '90-120 mins',
    ['Implement O((V+E) log V) Dijkstra with stale-entry skip.', 'Implement Tarjan SCC + DAG condensation.', 'Implement O(log n) Binary Lifting LCA.'],
    ['graph.hpp', 'dijkstra.hpp', 'tarjan.hpp', 'lca.hpp'],
    ['Verify against brute-force Floyd-Warshall / naive LCA on random graphs.']
  ),

  // ================= ADVANCED (10) =================
  makeCppProject(
    'cpp_proj_17', 'Multithreaded HTTP/1.1 Server', 'advanced',
    'Raw BSD/POSIX socket HTTP server with thread pool, Keep-Alive parsing, static file serving, and RAII socket descriptors.',
    ['Sockets', 'RAII', 'Thread Pool', 'HTTP'], ['Networking', 'Systems', 'Server'], '130-170 mins',
    ['Wrap socket file descriptors in an RAII UniqueFd class.', 'Parse HTTP/1.1 request lines and headers with std::string_view.', 'Prevent path traversal (`..`) when serving static files.'],
    ['net/socket.hpp', 'http/parser.hpp', 'server/thread_pool.hpp', 'main.cpp'],
    ['Verify concurrent curl requests return 200/404 cleanly with zero fd leaks.']
  ),
  makeCppProject(
    'cpp_proj_18', 'Real-Time Multi-Room TCP Chat Server', 'advanced',
    'Concurrent epoll/select-based TCP chat server supporting rooms, nicknames, broadcasts, and graceful disconnect.',
    ['Sockets', 'Concurrency', 'Protocol'], ['Networking', 'Chat', 'Systems'], '125-160 mins',
    ['Handle partial TCP reads/writes with per-client framing buffers.', 'Broadcast room messages safely without holding locks across slow I/O.', 'Clean up disconnected clients deterministically.'],
    ['server.cpp', 'client_session.hpp', 'room_hub.hpp'],
    ['Verify abrupt client disconnects do not crash or deadlock remaining clients.']
  ),
  makeCppProject(
    'cpp_proj_19', 'Custom Arena & Pool Memory Allocator', 'advanced',
    'High-speed arena/bump allocator and fixed-size slab/free-list allocator with alignment and ASan poisoning.',
    ['Pointers', 'Alignment', 'Memory Layout'], ['Allocators', 'Systems', 'Performance'], '120-155 mins',
    ['Align every allocation to alignof(std::max_align_t) or requested power-of-2.', 'Implement O(1) free-list slab allocation and O(1) arena reset.', 'Avoid strict-aliasing Undefined Behavior.'],
    ['arena.hpp', 'pool_allocator.hpp', 'alloc_test.cpp'],
    ['Verify all returned pointers satisfy requested alignment and pass UBSan.']
  ),
  makeCppProject(
    'cpp_proj_20', 'Mini B-Tree / LSM Key-Value Database Engine', 'advanced',
    'Persistent append-only WAL + in-memory MemTable/B-Tree key-value store with crash recovery.',
    ['File Systems', 'WAL', 'B-Tree / SSTable'], ['Database', 'Storage', 'Systems'], '140-180 mins',
    ['Write every put/delete to a Write-Ahead Log (WAL) before applying to index.', 'Replay WAL on startup to recover state after simulated crash.', 'Support point get, range scan, and compaction.'],
    ['wal.hpp', 'memtable.hpp', 'db_engine.cpp'],
    ['Verify committed writes survive restart and corrupted trailing WAL records are safely truncated.']
  ),
  makeCppProject(
    'cpp_proj_21', 'POSIX Command-Line Shell', 'advanced',
    'Interactive Unix/Windows-compatible shell supporting pipelines (`|`), I/O redirection (`>`, `<`), and background jobs.',
    ['Processes', 'Pipes', 'Parsing', 'RAII'], ['OS', 'Shell', 'Systems'], '130-165 mins',
    ['Parse quoted arguments, pipes, and redirections cleanly.', 'Manage child process PIDs and reap zombies.', 'Implement built-ins (`cd`, `exit`, `pwd`).'],
    ['parser.hpp', 'executor.cpp', 'shell.cpp'],
    ['Verify multi-stage pipelines (`cat file | grep x | wc -l`) close unused pipe ends cleanly.']
  ),
  makeCppProject(
    'cpp_proj_22', 'Bytecode Virtual Machine & Language Interpreter', 'advanced',
    'Stack-based bytecode compiler and VM for a typed expression/control-flow language with AST and disassembly.',
    ['AST', 'Bytecode VM', 'std::variant'], ['Compilers', 'Interpreters', 'C++20'], '140-180 mins',
    ['Lex and parse expressions, variables, if/else, and while loops.', 'Compile AST to compact uint8_t bytecode chunks.', 'Execute bytecode in a tight switch/dispatch loop.'],
    ['lexer.hpp', 'ast.hpp', 'compiler.cpp', 'vm.cpp'],
    ['Verify recursive functions and loops execute accurately and stack underflows are caught.']
  ),
  makeCppProject(
    'cpp_proj_23', '2D Game Engine Core (ECS + Fixed Timestep)', 'advanced',
    'Data-oriented Entity Component System with sparse-set storage, fixed-timestep physics, and AABB collision.',
    ['ECS', 'Cache Locality', 'Templates'], ['Game Engine', 'HPC', 'C++20'], '125-160 mins',
    ['Store components in contiguous packed arrays using sparse sets.', 'Implement fixed-timestep physics accumulator loop.', 'Detect AABB collisions in O(n log n) sweep-and-prune.'],
    ['ecs/registry.hpp', 'physics/aabb.hpp', 'engine.cpp'],
    ['Verify entity destruction swaps-and-pops cleanly without invalidating component handles.']
  ),
  makeCppProject(
    'cpp_proj_24', 'High-Performance Inverted Index Search Engine', 'advanced',
    'Multi-threaded document indexer and BM25-ranked query engine using std::string_view, arena strings, and top-K min-heap.',
    ['Inverted Index', 'Concurrency', 'PriorityQueue'], ['Search Engine', 'HPC', 'Algorithms'], '125-160 mins',
    ['Index documents concurrently and merge postings lists.', 'Score multi-term queries with TF-IDF / BM25.', 'Return top-K results using O(n log k) min-heap.'],
    ['tokenizer.hpp', 'index.hpp', 'bm25.hpp'],
    ['Verify top-K ranking matches exact score order and scales to 100k+ tokens.']
  ),
  makeCppProject(
    'cpp_proj_25', 'Work-Stealing Concurrent Task Scheduler', 'advanced',
    'Thread-pool task scheduler supporting std::future<R> tasks, priorities, and graceful shutdown.',
    ['Concurrency', 'Templates', 'std::future'], ['Scheduler', 'Systems', 'C++20'], '120-155 mins',
    ['Return std::future<std::invoke_result_t<F, Args...>> from submit().', 'Drain queued tasks cleanly on destructor/shutdown.', 'Avoid deadlocks when tasks submit nested subtasks.'],
    ['scheduler.hpp', 'scheduler_test.cpp'],
    ['Verify all submitted futures resolve accurately under TSan.']
  ),
  makeCppProject(
    'cpp_proj_26', 'Systems-Level Async Network Proxy & Rate Limiter', 'advanced',
    'Non-blocking TCP reverse proxy with token-bucket rate limiting, health checks, and structured telemetry.',
    ['Networking', 'Token Bucket', 'RAII', 'CMake'], ['Systems', 'Proxy', 'Production C++'], '140-180 mins',
    ['Forward TCP streams non-blockingly with bounded buffers.', 'Enforce per-IP token-bucket rate limits.', 'Build with CMake + GoogleTest + ASan/UBSan in CI.'],
    ['CMakeLists.txt', 'src/proxy.cpp', 'src/limiter.hpp', 'tests/'],
    ['Verify rate limiter caps burst traffic and ASan/UBSan report 0 errors.']
  )
];
