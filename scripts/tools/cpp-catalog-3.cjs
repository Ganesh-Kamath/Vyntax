/**
 * Units 17–24: Systems Programming & Concurrency, Professional C++ Engineering,
 * Advanced Systems Applications, and Dedicated Competitive Programming Track (Units 20–24).
 */
const CPP_UNIT_SPECS_3 = [
  {
    unitNum: 17, title: 'Systems Programming, Concurrency, Sockets & OS',
    lessons: [
      { id: '17.1', title: 'Process Virtual Memory Layout (Text, Data, Heap, Stack)', slug: 'cpp_memory_layout', concept: 'cpp_mem_layout',
        code1: 'std::cout << "Text -> Data/BSS -> Heap (grows up) ... Stack (grows down)\\n";', out1: 'Text -> Data/BSS -> Heap (grows up) ... Stack (grows down)',
        code2: 'std::cout << "Virtual memory pages + MMU\\n";', out2: 'Virtual memory pages + MMU',
        mcq: ['In a process\'s virtual address space, which segment holds compiled machine instructions and is typically read-only/executable?', ['Text (code) segment', 'Heap', 'Stack', 'BSS'], 'Text (code) segment'],
        blank: ['Uninitialized global/static variables are placed in the ___ segment and zero-initialized by the OS before `main()`.', 'BSS'],
        fix: ['Fix `alignUp(std::size_t bytes, std::size_t pageSize)` rounding up to a page boundary.', 'std::size_t alignUp(std::size_t bytes, std::size_t pageSize) {\n    return bytes;\n}\n', 'std::size_t alignUp(std::size_t bytes, std::size_t pageSize) {\n    return ((bytes + pageSize - 1) / pageSize) * pageSize;\n}\n', 'Page-aligned size', ['bytes + pageSize - 1']],
        write: ['Write `std::size_t pagesNeeded(std::size_t bytes, std::size_t pageSize)` returning `ceil(bytes / pageSize)`.', 'std::size_t pagesNeeded(std::size_t bytes, std::size_t pageSize) {\n    \n}\n', 'std::size_t pagesNeeded(std::size_t bytes, std::size_t pageSize) {\n    return (bytes + pageSize - 1) / pageSize;\n}\n', 'Page count formula', ['(bytes + pageSize - 1) / pageSize']]
      },
      { id: '17.2', title: 'std::thread, std::jthread & Mutex Synchronization', slug: 'cpp_threads_mutex', concept: 'cpp_threads',
        code1: 'std::cout << "std::lock_guard<std::mutex> lk(mtx); (RAII)\\n";', out1: 'std::lock_guard<std::mutex> lk(mtx); (RAII)',
        code2: 'std::cout << "C++20 std::jthread auto-joins on destruction\\n";', out2: 'C++20 std::jthread auto-joins on destruction',
        mcq: ['What happens if a `std::thread` goes out of scope while still joinable (neither `.join()` nor `.detach()` was called)?', ['`~thread()` calls `std::terminate()`, crashing the process immediately (use C++20 `std::jthread` to auto-join)', 'It auto-detaches silently', 'It leaks silently', 'It sleeps'], '`~thread()` calls `std::terminate()`, crashing the process immediately (use C++20 `std::jthread` to auto-join)'],
        blank: ['Acquire multiple mutexes simultaneously without deadlock in C++17 using `std::___(m1, m2)`.', 'scoped_lock'],
        fix: ['Fix `SafeCounter::inc()` using `std::lock_guard<std::mutex>`.', 'struct SafeCounter {\n    int n = 0;\n    std::mutex m;\n    void inc() { ++n; }\n};\n', 'struct SafeCounter {\n    int n = 0;\n    std::mutex m;\n    void inc() { std::lock_guard<std::mutex> lk(m); ++n; }\n};\n', 'RAII mutex lock', ['std::lock_guard<std::mutex>']],
        write: ['Write `struct ThreadSafeVal { std::mutex m; int v = 0; void set(int x); int get(); };`.', 'struct ThreadSafeVal {\n    \n};\n', 'struct ThreadSafeVal {\n    std::mutex m;\n    int v = 0;\n    void set(int x) { std::lock_guard<std::mutex> lk(m); v = x; }\n    int get() { std::lock_guard<std::mutex> lk(m); return v; }\n};\n', 'Mutex-guarded getter/setter', ['std::lock_guard<std::mutex>']]
      },
      { id: '17.3', title: 'std::atomic & Lock-Free Memory Ordering', slug: 'cpp_atomics', concept: 'cpp_atomics',
        code1: 'std::cout << "std::atomic<int> prevents data races (UB)\\n";', out1: 'std::atomic<int> prevents data races (UB)',
        code2: 'std::cout << "fetch_add(1, std::memory_order_relaxed)\\n";', out2: 'fetch_add(1, std::memory_order_relaxed)',
        mcq: ['What is a data race in C++?', ['Two threads accessing the same non-atomic memory location concurrently where at least one is a write — this is Undefined Behavior', 'Slow mutexes', 'Using `std::atomic`', 'Thread creation'], 'Two threads accessing the same non-atomic memory location concurrently where at least one is a write — this is Undefined Behavior'],
        blank: ['Increment a `std::atomic<int> cnt` lock-free and read the previous value via `cnt.___(1)`.', 'fetch_add'],
        fix: ['Fix `AtomicCounter` by replacing raw `int` with `std::atomic<int>`.', 'struct AtomicCounter {\n    int val = 0;\n    int inc() { return ++val; }\n};\n', 'struct AtomicCounter {\n    std::atomic<int> val{0};\n    int inc() { return ++val; }\n};\n', 'Race-free atomic counter', ['std::atomic<int>']],
        write: ['Write `struct StopFlag { std::atomic<bool> stop{false}; void request(); bool requested() const; };`.', 'struct StopFlag {\n    \n};\n', 'struct StopFlag {\n    std::atomic<bool> stop{false};\n    void request() { stop.store(true); }\n    bool requested() const { return stop.load(); }\n};\n', 'Atomic stop flag', ['stop.store(true)', 'stop.load()']]
      },
      { id: '17.4', title: 'Networking Fundamentals & Socket Programming', slug: 'cpp_sockets_networking', concept: 'cpp_sockets',
        code1: 'std::cout << "socket() -> bind() -> listen() -> accept()\\n";', out1: 'socket() -> bind() -> listen() -> accept()',
        code2: 'std::cout << "Network byte order = Big-Endian (htons/htonl)\\n";', out2: 'Network byte order = Big-Endian (htons/htonl)',
        mcq: ['Why must multi-byte integers (like TCP ports) be converted with `htons()` / `htonl()` before sending over sockets?', ['x86/ARM CPUs are typically Little-Endian, whereas network protocols standardize on Big-Endian ("network byte order")', 'TCP only accepts strings', 'Sockets shift bits left', 'It encrypts headers'], 'x86/ARM CPUs are typically Little-Endian, whereas network protocols standardize on Big-Endian ("network byte order")'],
        blank: ['A server monitors thousands of socket file descriptors on Linux in `O(1)` per event using `___` (instead of `select`).', 'epoll'],
        fix: ['Fix `swapBytes16(std::uint16_t v)` converting host-to-network 16-bit order.', 'std::uint16_t swapBytes16(std::uint16_t v) {\n    return v;\n}\n', 'std::uint16_t swapBytes16(std::uint16_t v) {\n    return static_cast<std::uint16_t>((v << 8) | (v >> 8));\n}\n', '16-bit endianness swap', ['(v << 8) | (v >> 8)']],
        write: ['Write `bool isValidPort(int port)` returning `port >= 1 && port <= 65535`.', 'bool isValidPort(int port) {\n    \n}\n', 'bool isValidPort(int port) {\n    return port >= 1 && port <= 65535;\n}\n', 'TCP/UDP port range', ['port >= 1 && port <= 65535']]
      },
      { id: '17.5', title: 'std::filesystem, OS Interactions & Performance', slug: 'cpp_filesystem_perf', concept: 'cpp_filesystem',
        code1: 'std::cout << "std::filesystem::path p = \\"logs\\" / \\"app.log\\";\\n";', out1: 'std::filesystem::path p = "logs" / "app.log";',
        code2: 'std::cout << "Avoid syscalls in hot loops; batch I/O\\n";', out2: 'Avoid syscalls in hot loops; batch I/O',
        mcq: ['Why does C++17 `std::filesystem::path` overload `operator/`?', ['Joins path segments cleanly with OS-appropriate separators (`/` on POSIX, `\\` on Windows)', 'Divides file sizes', 'Compresses files', 'Deletes directories'], 'Joins path segments cleanly with OS-appropriate separators (`/` on POSIX, `\\` on Windows)'],
        blank: ['Join two `std::filesystem::path` segments portably using the `___` operator (`dir / file`).', '/'],
        fix: ['Fix `kbToBytes(std::size_t kb)` returning `kb * 1024ULL`.', 'std::size_t kbToBytes(std::size_t kb) { return kb; }\n', 'std::size_t kbToBytes(std::size_t kb) { return kb * 1024ULL; }\n', 'Bytes conversion', ['kb * 1024ULL']],
        write: ['Write `std::size_t remainingBuffer(std::size_t cap, std::size_t used)` returning `used < cap ? cap - used : 0`.', 'std::size_t remainingBuffer(std::size_t cap, std::size_t used) {\n    \n}\n', 'std::size_t remainingBuffer(std::size_t cap, std::size_t used) {\n    return used < cap ? (cap - used) : 0;\n}\n', 'Underflow-safe buffer math', ['used < cap ? (cap - used) : 0']]
      }
    ]
  },
  {
    unitNum: 18, title: 'Professional C++: CMake, GoogleTest, Sanitizers & CI/CD',
    lessons: [
      { id: '18.1', title: 'CMake Build System & Target-Based Modern CMake', slug: 'cpp_cmake', concept: 'cpp_cmake',
        code1: 'std::cout << "target_link_libraries(app PRIVATE core)\\n";', out1: 'target_link_libraries(app PRIVATE core)',
        code2: 'std::cout << "cmake -B build && cmake --build build\\n";', out2: 'cmake -B build && cmake --build build',
        mcq: ['In Modern CMake, why use `target_include_directories` and `target_link_libraries` instead of global `include_directories()`?', ['Scopes flags and headers to specific targets (`PRIVATE`/`PUBLIC`/`INTERFACE`), keeping dependency graphs clean and modular', 'Global commands are deleted', 'It skips compiling', 'CMake requires `PRIVATE` only'], 'Scopes flags and headers to specific targets (`PRIVATE`/`PUBLIC`/`INTERFACE`), keeping dependency graphs clean and modular'],
        blank: ['Set the C++ standard on a CMake target cleanly via `target_compile_features(app PRIVATE cxx_std____)`.', '20'],
        fix: ['Fix `cmakeBuildCmd(bool release)` returning `"cmake --build build --config Release"` when `release` is true.', 'std::string cmakeBuildCmd(bool release) {\n    return "cmake --build build";\n}\n', 'std::string cmakeBuildCmd(bool release) {\n    return release ? "cmake --build build --config Release" : "cmake --build build";\n}\n', 'CMake release build', ['--config Release']],
        write: ['Write `bool isValidCppStd(int stdYear)` returning `true` for `11, 14, 17, 20, 23`.', 'bool isValidCppStd(int stdYear) {\n    \n}\n', 'bool isValidCppStd(int stdYear) {\n    return stdYear == 11 || stdYear == 14 || stdYear == 17 || stdYear == 20 || stdYear == 23;\n}\n', 'C++ standard check', ['stdYear == 20', 'stdYear == 23']]
      },
      { id: '18.2', title: 'Unit Testing with GoogleTest (GTest)', slug: 'cpp_googletest', concept: 'cpp_gtest',
        code1: 'std::cout << "TEST(MathSuite, AddsCorrectly) { EXPECT_EQ(add(2,3), 5); }\\n";', out1: 'TEST(MathSuite, AddsCorrectly) { EXPECT_EQ(add(2,3), 5); }',
        code2: 'std::cout << "EXPECT_* continues; ASSERT_* aborts current test\\n";', out2: 'EXPECT_* continues; ASSERT_* aborts current test',
        mcq: ['What is the difference between `EXPECT_EQ(a, b)` and `ASSERT_EQ(a, b)` in GoogleTest?', ['`EXPECT_EQ` records a failure and continues the test; `ASSERT_EQ` aborts the current test function immediately', 'They are identical', '`ASSERT_EQ` only runs in Debug', '`EXPECT_EQ` skips floats'], '`EXPECT_EQ` records a failure and continues the test; `ASSERT_EQ` aborts the current test function immediately'],
        blank: ['Use `____TRUE(ptr != nullptr)` before dereferencing `ptr` in a GoogleTest so the test aborts cleanly instead of segfaulting.', 'ASSERT'],
        fix: ['Fix `approxEqual(double a, double b, double eps)` checking `std::abs(a - b) <= eps`.', 'bool approxEqual(double a, double b, double eps) {\n    return a == b;\n}\n', 'bool approxEqual(double a, double b, double eps) {\n    double d = a - b; if (d < 0) d = -d; return d <= eps;\n}\n', 'Epsilon float comparison', ['d <= eps']],
        write: ['Write `bool allTestsPassed(int total, int failed)` returning `total > 0 && failed == 0`.', 'bool allTestsPassed(int total, int failed) {\n    \n}\n', 'bool allTestsPassed(int total, int failed) {\n    return total > 0 && failed == 0;\n}\n', 'GTest suite gate', ['total > 0 && failed == 0']]
      },
      { id: '18.3', title: 'Sanitizers (ASan, UBSan, TSan) & Static Analysis', slug: 'cpp_sanitizers_static', concept: 'cpp_sanitizers',
        code1: 'std::cout << "ASan + UBSan + TSan + clang-tidy\\n";', out1: 'ASan + UBSan + TSan + clang-tidy',
        code2: 'std::cout << "Zero warnings with -Werror in CI\\n";', out2: 'Zero warnings with -Werror in CI',
        mcq: ['Which sanitizer detects data races between threads at runtime?', ['ThreadSanitizer (`-fsanitize=thread`)', 'AddressSanitizer', 'UBSan', 'Valgrind only'], 'ThreadSanitizer (`-fsanitize=thread`)'],
        blank: ['Promote all compiler warnings to hard build errors in CI with `-Wall -Wextra -___`.', 'Werror'],
        fix: ['Fix `sanitizerFlags(bool tsan)` returning `"-fsanitize=thread"` if `tsan`, else `"-fsanitize=address,undefined"`.', 'std::string sanitizerFlags(bool tsan) {\n    return "-fsanitize=address";\n}\n', 'std::string sanitizerFlags(bool tsan) {\n    return tsan ? "-fsanitize=thread" : "-fsanitize=address,undefined";\n}\n', 'Sanitizer flag builder', ['-fsanitize=thread']],
        write: ['Write `bool isCleanRun(int asanErrors, int ubsanErrors)` returning `asanErrors == 0 && ubsanErrors == 0`.', 'bool isCleanRun(int asanErrors, int ubsanErrors) {\n    \n}\n', 'bool isCleanRun(int asanErrors, int ubsanErrors) {\n    return asanErrors == 0 && ubsanErrors == 0;\n}\n', 'Sanitizer gate', ['asanErrors == 0 && ubsanErrors == 0']]
      },
      { id: '18.4', title: 'C++ Design Patterns & Clean Architecture', slug: 'cpp_design_patterns', concept: 'cpp_patterns',
        code1: 'std::cout << "PIMPL hides private ABI + speeds up recompiles\\n";', out1: 'PIMPL hides private ABI + speeds up recompiles',
        code2: 'std::cout << "CRTP: static polymorphism without vtable\\n";', out2: 'CRTP: static polymorphism without vtable',
        mcq: ['What is the PIMPL (Pointer to Implementation) idiom used for in C++ libraries?', ['Hides private implementation details behind a `std::unique_ptr<Impl>`, preserving binary ABI stability and reducing header rebuilds', 'Eliminates classes', 'Disables destructors', 'Forces multiple inheritance'], 'Hides private implementation details behind a `std::unique_ptr<Impl>`, preserving binary ABI stability and reducing header rebuilds'],
        blank: ['The Curiously Recurring Template Pattern (`class Derived : public Base<Derived>`) is abbreviated ___.', 'CRTP'],
        fix: ['Fix `Factory::create(bool fast)` returning `1` or `2`.', 'int createMode(bool fast) { return 0; }\n', 'int createMode(bool fast) { return fast ? 1 : 2; }\n', 'Factory mode selection', ['fast ? 1 : 2']],
        write: ['Write `template <typename Derived> struct PrintableBase { int id() const { return static_cast<const Derived*>(this)->getId(); } };`.', 'template <typename Derived>\nstruct PrintableBase {\n    \n};\n', 'template <typename Derived>\nstruct PrintableBase {\n    int id() const { return static_cast<const Derived*>(this)->getId(); }\n};\n', 'CRTP static dispatch', ['static_cast<const Derived*>(this)']]
      },
      { id: '18.5', title: 'Profiling, Benchmarking & CI/CD', slug: 'cpp_profiling_cicd', concept: 'cpp_cicd',
        code1: 'std::cout << "perf / Google Benchmark / Release -O3\\n";', out1: 'perf / Google Benchmark / Release -O3',
        code2: 'std::cout << "Never benchmark -O0 debug builds!\\n";', out2: 'Never benchmark -O0 debug builds!',
        mcq: ['Why must you ALWAYS benchmark `-O2`/`-O3` Release builds rather than `-O0` Debug builds?', ['`-O0` disables inlining, register allocation, and loop optimizations, distorting hot paths completely', '`-O3` skips `main()`', '`-O0` is faster', 'Debug builds use Python'], '`-O0` disables inlining, register allocation, and loop optimizations, distorting hot paths completely'],
        blank: ['Prevent the optimizing compiler from deleting a benchmarked computation in Google Benchmark using `benchmark::___(val)`.', 'DoNotOptimize'],
        fix: ['Fix `speedupRatio(double oldMs, double newMs)` returning `oldMs / newMs` safely.', 'double speedupRatio(double oldMs, double newMs) {\n    return oldMs / newMs;\n}\n', 'double speedupRatio(double oldMs, double newMs) {\n    return newMs > 0.0 ? (oldMs / newMs) : 0.0;\n}\n', 'Guards division by 0', ['newMs > 0.0']],
        write: ['Write `bool ciReleaseReady(bool testsOk, bool asanOk, bool warningsZero)` returning `testsOk && asanOk && warningsZero`.', 'bool ciReleaseReady(bool testsOk, bool asanOk, bool warningsZero) {\n    \n}\n', 'bool ciReleaseReady(bool testsOk, bool asanOk, bool warningsZero) {\n    return testsOk && asanOk && warningsZero;\n}\n', 'C++ CI gate', ['testsOk && asanOk && warningsZero']]
      }
    ]
  },
  {
    unitNum: 19, title: 'Advanced Systems Applications: Game, Graphics, HPC & Embedded',
    lessons: [
      { id: '19.1', title: 'Game Loop, Fixed Timestep & ECS Fundamentals', slug: 'cpp_game_loop_ecs', concept: 'cpp_game_ecs',
        code1: 'std::cout << "Fixed timestep physics: while (acc >= dt) step(dt);\\n";', out1: 'Fixed timestep physics: while (acc >= dt) step(dt);',
        code2: 'std::cout << "ECS: SoA components for cache-friendly iteration\\n";', out2: 'ECS: SoA components for cache-friendly iteration',
        mcq: ['Why use a fixed physics timestep `dt` (e.g. `1/60s`) with an accumulator instead of variable `frameDelta`?', ['Makes physics deterministic and framerate-independent across 60Hz, 144Hz, and slow frames', 'Uses less RAM', 'Disables rendering', 'Removes vectors'], 'Makes physics deterministic and framerate-independent across 60Hz, 144Hz, and slow frames'],
        blank: ['Entity Component System (`___`) stores component arrays contiguously (Struct-of-Arrays) for cache efficiency.', 'ECS'],
        fix: ['Fix `physicsSteps(double& acc, double dt)` counting steps while `acc >= dt`.', 'int physicsSteps(double& acc, double dt) {\n    return 1;\n}\n', 'int physicsSteps(double& acc, double dt) {\n    int steps = 0;\n    while (dt > 0.0 && acc >= dt) { acc -= dt; ++steps; }\n    return steps;\n}\n', 'Fixed-timestep accumulator', ['while (dt > 0.0 && acc >= dt)']],
        write: ['Write `double advancePos(double pos, double vel, double dt)` returning `pos + vel * dt`.', 'double advancePos(double pos, double vel, double dt) {\n    \n}\n', 'double advancePos(double pos, double vel, double dt) {\n    return pos + vel * dt;\n}\n', 'Euler integration step', ['pos + vel * dt']]
      },
      { id: '19.2', title: 'Graphics & Rendering Pipeline Fundamentals', slug: 'cpp_graphics_pipeline', concept: 'cpp_graphics',
        code1: 'std::cout << "Vertex -> Rasterizer -> Fragment -> Framebuffer\\n";', out1: 'Vertex -> Rasterizer -> Fragment -> Framebuffer',
        code2: 'std::cout << "Double buffering prevents screen tearing\\n";', out2: 'Double buffering prevents screen tearing',
        mcq: ['What does the Z-buffer (depth buffer) solve in 3D rasterization?', ['Per-pixel visibility testing so closer triangles occlude farther triangles regardless of draw order', 'Anti-aliasing', 'Texture compression', 'Audio sync'], 'Per-pixel visibility testing so closer triangles occlude farther triangles regardless of draw order'],
        blank: ['Transform 3D model coordinates into clip space via `MVP = Projection * View * ___`.', 'Model'],
        fix: ['Fix `packRgba(std::uint8_t r, std::uint8_t g, std::uint8_t b, std::uint8_t a)` packing 32-bit RGBA.', 'std::uint32_t packRgba(std::uint8_t r, std::uint8_t g, std::uint8_t b, std::uint8_t a) {\n    return r;\n}\n', 'std::uint32_t packRgba(std::uint8_t r, std::uint8_t g, std::uint8_t b, std::uint8_t a) {\n    return (static_cast<std::uint32_t>(r) << 24) | (static_cast<std::uint32_t>(g) << 16) | (static_cast<std::uint32_t>(b) << 8) | a;\n}\n', 'Bit-packed RGBA8888', ['<< 24', '<< 16', '<< 8']],
        write: ['Write `bool passesDepthTest(float fragZ, float bufZ)` returning `fragZ < bufZ`.', 'bool passesDepthTest(float fragZ, float bufZ) {\n    \n}\n', 'bool passesDepthTest(float fragZ, float bufZ) {\n    return fragZ < bufZ;\n}\n', 'Z-buffer depth check', ['fragZ < bufZ']]
      },
      { id: '19.3', title: 'High-Performance Multithreaded Servers', slug: 'cpp_hp_servers', concept: 'cpp_hp_servers',
        code1: 'std::cout << "Thread pool + lock-free ring buffer / work queue\\n";', out1: 'Thread pool + lock-free ring buffer / work queue',
        code2: 'std::cout << "alignas(64) prevents false sharing between cores\\n";', out2: 'alignas(64) prevents false sharing between cores',
        mcq: ['What is "false sharing" in multithreaded C++ on multi-core CPUs?', ['Two threads modify independent variables that happen to sit on the same 64-byte CPU cache line, causing constant cache invalidations', 'Two threads share a mutex', 'Using `std::shared_ptr`', 'Stack overflow'], 'Two threads modify independent variables that happen to sit on the same 64-byte CPU cache line, causing constant cache invalidations'],
        blank: ['Pad hot per-thread counters with `___(64)` to place each counter on its own CPU cache line.', 'alignas'],
        fix: ['Fix `ringNext(std::size_t idx, std::size_t cap)` wrapping around a power-of-2 or general ring buffer.', 'std::size_t ringNext(std::size_t idx, std::size_t cap) {\n    return idx + 1;\n}\n', 'std::size_t ringNext(std::size_t idx, std::size_t cap) {\n    return (idx + 1) % cap;\n}\n', 'Ring buffer wrap', ['(idx + 1) % cap']],
        write: ['Write `bool isRingFull(std::size_t head, std::size_t tail, std::size_t cap)` returning `((tail + 1) % cap) == head`.', 'bool isRingFull(std::size_t head, std::size_t tail, std::size_t cap) {\n    \n}\n', 'bool isRingFull(std::size_t head, std::size_t tail, std::size_t cap) {\n    return ((tail + 1) % cap) == head;\n}\n', 'SPSC ring buffer full check', ['(tail + 1) % cap', '== head']]
      },
      { id: '19.4', title: 'High-Performance Computing & SIMD Basics', slug: 'cpp_hpc_simd', concept: 'cpp_hpc',
        code1: 'std::cout << "Contiguous loops enable compiler auto-vectorization (SIMD)\\n";', out1: 'Contiguous loops enable compiler auto-vectorization (SIMD)',
        code2: 'std::cout << "SoA (Struct of Arrays) beats AoS for SIMD\\n";', out2: 'SoA (Struct of Arrays) beats AoS for SIMD',
        mcq: ['Why does Struct-of-Arrays (SoA) auto-vectorize better than Array-of-Structs (AoS)?', ['Same-typed fields sit contiguously in memory, allowing a single AVX/NEON SIMD instruction to load 4–16 elements at once', 'AoS does not compile', 'SoA uses `std::list`', 'SIMD only works on `char`'], 'Same-typed fields sit contiguously in memory, allowing a single AVX/NEON SIMD instruction to load 4–16 elements at once'],
        blank: ['SIMD stands for Single Instruction, ___ Data.', 'Multiple'],
        fix: ['Fix `dotProduct(const std::vector<double>& a, const std::vector<double>& b)` for vectorizable loop.', 'double dotProduct(const std::vector<double>& a, const std::vector<double>& b) {\n    return 0.0;\n}\n', 'double dotProduct(const std::vector<double>& a, const std::vector<double>& b) {\n    double sum = 0.0;\n    std::size_t n = std::min(a.size(), b.size());\n    for (std::size_t i = 0; i < n; ++i) sum += a[i] * b[i];\n    return sum;\n}\n', 'Contiguous dot product', ['sum += a[i] * b[i]']],
        write: ['Write `void scaleArray(std::vector<double>& a, double factor)` multiplying every element by `factor`.', 'void scaleArray(std::vector<double>& a, double factor) {\n    \n}\n', 'void scaleArray(std::vector<double>& a, double factor) {\n    for (double& x : a) x *= factor;\n}\n', 'Vectorizable scale loop', ['x *= factor']]
      },
      { id: '19.5', title: 'Embedded C++ & Deterministic Resource Budgets', slug: 'cpp_embedded_systems', concept: 'cpp_embedded',
        code1: 'std::cout << "-fno-exceptions -fno-rtti + static/arena allocation\\n";', out1: '-fno-exceptions -fno-rtti + static/arena allocation',
        code2: 'std::cout << "volatile for memory-mapped hardware registers\\n";', out2: 'volatile for memory-mapped hardware registers',
        mcq: ['In embedded C++, what is `volatile` actually for (and NOT for)?', ['Prevents compiler optimization on memory-mapped hardware I/O registers; it is NOT a substitute for `std::atomic` across threads', 'Makes variables thread-safe', 'Allocates on heap', 'Speeds up loops'], 'Prevents compiler optimization on memory-mapped hardware I/O registers; it is NOT a substitute for `std::atomic` across threads'],
        blank: ['Fixed-capacity `std::array` and arena allocators eliminate heap fragmentation in ___ -critical embedded systems.', 'real-time'],
        fix: ['Fix `setBit(std::uint32_t reg, int bit)` setting bit `bit` (`0..31`).', 'std::uint32_t setBit(std::uint32_t reg, int bit) {\n    return reg;\n}\n', 'std::uint32_t setBit(std::uint32_t reg, int bit) {\n    return reg | (1U << bit);\n}\n', 'Bitwise register set', ['1U << bit']],
        write: ['Write `bool isBitSet(std::uint32_t reg, int bit)` returning `((reg >> bit) & 1U) != 0`.', 'bool isBitSet(std::uint32_t reg, int bit) {\n    \n}\n', 'bool isBitSet(std::uint32_t reg, int bit) {\n    return ((reg >> bit) & 1U) != 0;\n}\n', 'Bitwise flag check', ['(reg >> bit) & 1U']]
      }
    ]
  },
  // ================= COMPETITIVE PROGRAMMING TRACK (UNITS 20–24) =================
  {
    unitNum: 20, title: 'CP Track: Mathematics & Number Theory',
    lessons: [
      { id: '20.1', title: 'Modular Arithmetic & Modular Inverse', slug: 'cp_modular_arithmetic', concept: 'cp_mod_math',
        code1: 'std::cout << "((a % M) + M) % M handles negative modulo\\n";', out1: '((a % M) + M) % M handles negative modulo',
        code2: 'std::cout << "Fermat Little Theorem: a^(M-2) mod M (M prime)\\n";', out2: 'Fermat Little Theorem: a^(M-2) mod M (M prime)',
        mcq: ['Under prime modulus `MOD = 10^9 + 7`, how do you compute `(a / b) % MOD`?', ['Multiply `a * modPow(b, MOD - 2, MOD) % MOD` (Fermat\'s Little Theorem)', 'Divide `(a % MOD) / (b % MOD)`', 'Use `double`', 'Add `MOD`'], 'Multiply `a * modPow(b, MOD - 2, MOD) % MOD` (Fermat\'s Little Theorem)'],
        blank: ['The most common prime modulus in competitive programming is `1000000007` (`1e9 + ___`).', '7'],
        fix: ['Fix `normMod(long long x, long long m)` so negative `x` wraps into `[0, m - 1]`.', 'long long normMod(long long x, long long m) {\n    return x % m;\n}\n', 'long long normMod(long long x, long long m) {\n    return ((x % m) + m) % m;\n}\n', 'Non-negative modulo', ['((x % m) + m) % m']],
        write: ['Write `long long modAdd(long long a, long long b, long long m)` returning `((a % m) + (b % m)) % m`.', 'long long modAdd(long long a, long long b, long long m) {\n    \n}\n', 'long long modAdd(long long a, long long b, long long m) {\n    return ((a % m) + (b % m) + m) % m;\n}\n', 'Overflow-safe modAdd', ['a % m', 'b % m']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '20.2', title: 'Sieve of Eratosthenes & Prime Factorization', slug: 'cp_sieve_primes', concept: 'cp_sieve',
        code1: 'std::cout << "Sieve of Eratosthenes: O(n log log n)\\n";', out1: 'Sieve of Eratosthenes: O(n log log n)',
        code2: 'std::cout << "Start marking multiples from p * p\\n";', out2: 'Start marking multiples from p * p',
        mcq: ['What is the time complexity of the Sieve of Eratosthenes up to `n`?', ['`O(n log log n)`', '`O(n^2)`', '`O(n sqrt(n))`', '`O(log n)`'], '`O(n log log n)`'],
        blank: ['In the Sieve of Eratosthenes, mark multiples of prime `p` starting at `p * ___` because smaller multiples were already marked.', 'p'],
        fix: ['Fix `sieveCount(int n)` counting primes `<= n` (`0` and `1` are not prime).', 'int sieveCount(int n) {\n    if (n < 2) return 0;\n    std::vector<bool> p(n + 1, true);\n    for (int i = 2; 1LL * i * i <= n; ++i) if (p[i]) for (int j = i * i; j <= n; j += i) p[j] = false;\n    int c = 0; for (int i = 0; i <= n; ++i) if (p[i]) ++c; return c;\n}\n', 'int sieveCount(int n) {\n    if (n < 2) return 0;\n    std::vector<bool> p(n + 1, true);\n    p[0] = p[1] = false;\n    for (int i = 2; 1LL * i * i <= n; ++i) if (p[i]) for (int j = i * i; j <= n; j += i) p[j] = false;\n    int c = 0; for (int i = 2; i <= n; ++i) if (p[i]) ++c; return c;\n}\n', 'Marks 0 and 1 non-prime', ['p[0] = p[1] = false']],
        write: ['Write `int countPrimeFactors(long long n)` counting prime factors with multiplicity in `O(sqrt(n))`.', 'int countPrimeFactors(long long n) {\n    \n}\n', 'int countPrimeFactors(long long n) {\n    int cnt = 0;\n    for (long long d = 2; d * d <= n; ++d) {\n        while (n % d == 0) { ++cnt; n /= d; }\n    }\n    if (n > 1) ++cnt;\n    return cnt;\n}\n', 'O(sqrt(n)) trial division', ['d * d <= n', 'n > 1']], tc: 'O(sqrt(n))', sc: 'O(1)'
      },
      { id: '20.3', title: 'GCD, LCM & Extended Euclidean Algorithm', slug: 'cp_gcd_lcm_ext', concept: 'cp_gcd_lcm',
        code1: 'std::cout << "lcm(a, b) = (a / gcd(a, b)) * b\\n";', out1: 'lcm(a, b) = (a / gcd(a, b)) * b',
        code2: 'std::cout << "std::gcd / std::lcm in <numeric> (C++17)\\n";', out2: 'std::gcd / std::lcm in <numeric> (C++17)',
        mcq: ['Why compute `lcm(a, b)` as `(a / gcd(a, b)) * b` instead of `(a * b) / gcd(a, b)`?', ['Dividing first avoids intermediate 64-bit integer overflow when `a * b > LLONG_MAX`', 'Division is faster', 'C++ forbids `a * b`', 'It handles `0`'], 'Dividing first avoids intermediate 64-bit integer overflow when `a * b > LLONG_MAX`'],
        blank: ['C++17 provides `std::gcd` and `std::lcm` in the `<___>` header.', 'numeric'],
        fix: ['Fix `safeLcm(long long a, long long b)` dividing before multiplying.', 'long long safeLcm(long long a, long long b) {\n    return (a * b) / std::gcd(a, b);\n}\n', 'long long safeLcm(long long a, long long b) {\n    if (a == 0 || b == 0) return 0;\n    return (a / std::gcd(a, b)) * b;\n}\n', 'Overflow-safe LCM', ['a / std::gcd(a, b)']],
        write: ['Write `bool areCoprime(long long a, long long b)` returning `std::gcd(a, b) == 1`.', 'bool areCoprime(long long a, long long b) {\n    \n}\n', 'bool areCoprime(long long a, long long b) {\n    return std::gcd(a, b) == 1;\n}\n', 'Coprime check', ['std::gcd(a, b) == 1']], tc: 'O(log min(a,b))', sc: 'O(1)'
      },
      { id: '20.4', title: 'Combinatorics & Precomputed Factorials', slug: 'cp_combinatorics', concept: 'cp_combinatorics',
        code1: 'std::cout << "fact[n] * invFact[k] % M * invFact[n-k] % M\\n";', out1: 'fact[n] * invFact[k] % M * invFact[n-k] % M',
        code2: 'std::cout << "O(1) nCr query after O(N) precomputation\\n";', out2: 'O(1) nCr query after O(N) precomputation',
        mcq: ['How can you answer `Q = 10^5` `nCr(n, k) % MOD` queries in `O(1)` per query for `n <= 10^6`?', ['Precompute `fact[0..N]` and `invFact[0..N]` once in `O(N)` time', 'Run Pascal triangle `O(N^2)`', 'Recompute factorials per query', 'Use `double`'], 'Precompute `fact[0..N]` and `invFact[0..N]` once in `O(N)` time'],
        blank: ['Compute `invFact[i - 1] = invFact[i] * i % MOD` backwards from `invFact[N]` in `O(N)` total time instead of `O(N log MOD)` modular ___.', 'inverses'],
        fix: ['Fix `countSubarrayPairs(long long n)` returning `n * (n + 1) / 2`.', 'long long countSubarrayPairs(long long n) {\n    return n * n / 2;\n}\n', 'long long countSubarrayPairs(long long n) {\n    return n * (n + 1) / 2;\n}\n', 'Non-empty subarrays count', ['n * (n + 1) / 2']],
        write: ['Write `long long starsAndBars(int n, int k)` returning `n + k - 1` (helper for `C(n + k - 1, k - 1)` top term).', 'int starsAndBarsTop(int n, int k) {\n    \n}\n', 'int starsAndBarsTop(int n, int k) {\n    return n + k - 1;\n}\n', 'Combinatorics helper', ['n + k - 1']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '20.5', title: 'Bit Manipulation & Submasks', slug: 'cp_bit_manipulation', concept: 'cp_bitmask',
        code1: 'std::cout << "std::popcount(mask) in <bit> (C++20)\\n";', out1: 'std::popcount(mask) in <bit> (C++20)',
        code2: 'std::cout << "for (int s = m; s; s = (s - 1) & m)\\n";', out2: 'for (int s = m; s; s = (s - 1) & m)',
        mcq: ['What is the total number of submasks visited across all masks `0 <= m < 2^n` using `for (s = m; s; s = (s - 1) & m)`?', ['`O(3^n)`', '`O(4^n)`', '`O(2^n)`', '`O(n!)`'], '`O(3^n)`'],
        blank: ['Test if the `k`-th bit of integer `mask` is set using `(mask >> k) & ___`.', '1'],
        fix: ['Fix `isPowerOfTwo(long long x)` guarding `x > 0`.', 'bool isPowerOfTwo(long long x) {\n    return (x & (x - 1)) == 0;\n}\n', 'bool isPowerOfTwo(long long x) {\n    return x > 0 && (x & (x - 1)) == 0;\n}\n', 'Guards x > 0', ['x > 0 &&']],
        write: ['Write `int setBitMask(int mask, int k)` returning `mask | (1 << k)`.', 'int setBitMask(int mask, int k) {\n    \n}\n', 'int setBitMask(int mask, int k) {\n    return mask | (1 << k);\n}\n', 'Sets k-th bit', ['mask | (1 << k)']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 21, title: 'CP Track: Prefix Sums, Difference Arrays & Binary Search on Answer',
    lessons: [
      { id: '21.1', title: '1D & 2D Prefix Sums', slug: 'cp_prefix_sums', concept: 'cp_prefix_sums',
        code1: 'std::cout << "2D inclusion-exclusion: p[r2][c2] - p[r1][c2] - p[r2][c1] + p[r1][c1]\\n";', out1: '2D inclusion-exclusion: p[r2][c2] - p[r1][c2] - p[r2][c1] + p[r1][c1]',
        code2: 'std::cout << "O(1) submatrix sum after O(R*C) build\\n";', out2: 'O(1) submatrix sum after O(R*C) build',
        mcq: ['Why add `p[r1][c1]` back in the 2D prefix sum rectangle formula?', ['Because subtracting both top and left rectangles subtracted the top-left overlap `[0..r1, 0..c1]` twice', 'To avoid `0`', 'For 1-indexing', 'To prevent overflow'], 'Because subtracting both top and left rectangles subtracted the top-left overlap `[0..r1, 0..c1]` twice'],
        blank: ['Build 1D prefix sums of size `n + 1` with `pref[0] = 0` so `[l, r]` queries need no `l == 0` ___ case.', 'special'],
        fix: ['Fix `buildPrefix(const std::vector<int>& a)` sizing `n + 1`.', 'std::vector<long long> buildPrefix(const std::vector<int>& a) {\n    std::vector<long long> p(a.size());\n    for (std::size_t i = 0; i < a.size(); ++i) p[i] = a[i];\n    return p;\n}\n', 'std::vector<long long> buildPrefix(const std::vector<int>& a) {\n    std::vector<long long> p(a.size() + 1, 0);\n    for (std::size_t i = 0; i < a.size(); ++i) p[i + 1] = p[i] + a[i];\n    return p;\n}\n', 'n + 1 prefix array', ['a.size() + 1', 'p[i] + a[i]']],
        write: ['Write `long long query1D(const std::vector<long long>& pref, int l, int r)` for 0-based inclusive `[l, r]`.', 'long long query1D(const std::vector<long long>& pref, int l, int r) {\n    \n}\n', 'long long query1D(const std::vector<long long>& pref, int l, int r) {\n    return pref[r + 1] - pref[l];\n}\n', 'O(1) 1D query', ['pref[r + 1] - pref[l]']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '21.2', title: 'Difference Arrays & Sweep Line', slug: 'cp_difference_arrays', concept: 'cp_diff_array',
        code1: 'std::cout << "Range add [l, r] += v -> diff[l] += v; diff[r + 1] -= v;\\n";', out1: 'Range add [l, r] += v -> diff[l] += v; diff[r + 1] -= v;',
        code2: 'std::cout << "Sweep line events: (+1 start, -1 end)\\n";', out2: 'Sweep line events: (+1 start, -1 end)',
        mcq: ['What is the complexity of applying `Q` range-add updates `[l, r] += v` followed by reading the final array of size `n` using a difference array?', ['`O(Q + n)`', '`O(Q * n)`', '`O(Q log n)`', '`O(n^2)`'], '`O(Q + n)`'],
        blank: ['Apply `+v` to `[l, r]` on a difference array `d` via `d[l] += v; d[r + 1] ___= v;`.', '-'],
        fix: ['Fix `applyRangeAdd(std::vector<long long>& diff, int l, int r, long long v)` guarding `r + 1 < diff.size()`.', 'void applyRangeAdd(std::vector<long long>& diff, int l, int r, long long v) {\n    diff[l] += v;\n    diff[r + 1] -= v;\n}\n', 'void applyRangeAdd(std::vector<long long>& diff, int l, int r, long long v) {\n    diff[l] += v;\n    if (r + 1 < static_cast<int>(diff.size())) diff[r + 1] -= v;\n}\n', 'Bounds-safe diff[r + 1]', ['r + 1 < static_cast<int>(diff.size())']],
        write: ['Write `int maxConcurrent(const std::vector<std::pair<int, int>>& events)` sweeping `{time, delta}` pairs.', 'int maxConcurrent(const std::vector<std::pair<int, int>>& events) {\n    \n}\n', 'int maxConcurrent(const std::vector<std::pair<int, int>>& events) {\n    int cur = 0, best = 0;\n    for (const auto& [t, d] : events) { (void)t; cur += d; best = std::max(best, cur); }\n    return best;\n}\n', 'Sweep-line max overlap', ['cur += d', 'std::max(best, cur)']], tc: 'O(n)', sc: 'O(1)'
      },
      { id: '21.3', title: 'Binary Search on the Answer', slug: 'cp_binary_search_answer', concept: 'cp_bs_answer',
        code1: 'std::cout << "Monotonic predicate: F F F T T T -> find first T\\n";', out1: 'Monotonic predicate: F F F T T T -> find first T',
        code2: 'std::cout << "O(n log MAX_ANS)\\n";', out2: 'O(n log MAX_ANS)',
        mcq: ['When can you apply "Binary Search on the Answer"?', ['Whenever feasibility `can(ans)` is monotonic (`false...false, true...true` or vice versa)', 'Only on sorted arrays', 'Only when `n <= 20`', 'Never on graphs'], 'Whenever feasibility `can(ans)` is monotonic (`false...false, true...true` or vice versa)'],
        blank: ['Find the minimum feasible answer `ans` when `can(mid)` is `false..true` by setting `hi = ___` when `can(mid)` is true.', 'mid'],
        fix: ['Fix `minSpeedOk(const std::vector<int>& piles, int h, int speed)` computing ceiling hours.', 'bool minSpeedOk(const std::vector<int>& piles, int h, int speed) {\n    long long hrs = 0;\n    for (int p : piles) hrs += p / speed;\n    return hrs <= h;\n}\n', 'bool minSpeedOk(const std::vector<int>& piles, int h, int speed) {\n    long long hrs = 0;\n    for (int p : piles) hrs += (p + speed - 1) / speed;\n    return hrs <= h;\n}\n', 'Ceiling division (p + speed - 1) / speed', ['(p + speed - 1) / speed']],
        write: ['Write `long long ceilDiv(long long a, long long b)` returning `(a + b - 1) / b` for `a >= 0, b > 0`.', 'long long ceilDiv(long long a, long long b) {\n    \n}\n', 'long long ceilDiv(long long a, long long b) {\n    return (a + b - 1) / b;\n}\n', 'Exact integer ceil division', ['(a + b - 1) / b']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '21.4', title: 'Coordinate Compression', slug: 'cp_coordinate_compression', concept: 'cp_coord_comp',
        code1: 'std::cout << "sort + unique + erase maps 10^9 coords to 0..n-1\\n";', out1: 'sort + unique + erase maps 10^9 coords to 0..n-1',
        code2: 'std::cout << "Essential before BIT / Segment Tree on large values\\n";', out2: 'Essential before BIT / Segment Tree on large values',
        mcq: ['Why apply coordinate compression before using a Fenwick Tree on values up to `10^9`?', ['Maps up to `n` distinct values into `0..n-1` preserving relative order, reducing memory from `10^9` to `O(n)`', 'Makes sorting `O(n)`', 'Removes duplicates only', 'Converts floats to strings'], 'Maps up to `n` distinct values into `0..n-1` preserving relative order, reducing memory from `10^9` to `O(n)`'],
        blank: ['Deduplicate a sorted vector `vals` in-place via `vals.erase(std::___(vals.begin(), vals.end()), vals.end())`.', 'unique'],
        fix: ['Fix `compressIndex(const std::vector<int>& sortedUniq, int x)` using `std::lower_bound`.', 'int compressIndex(const std::vector<int>& sortedUniq, int x) {\n    return x;\n}\n', 'int compressIndex(const std::vector<int>& sortedUniq, int x) {\n    return static_cast<int>(std::lower_bound(sortedUniq.begin(), sortedUniq.end(), x) - sortedUniq.begin());\n}\n', 'O(log n) compressed index', ['std::lower_bound']],
        write: ['Write `std::vector<int> dedupSorted(std::vector<int> v)` returning sorted unique elements.', 'std::vector<int> dedupSorted(std::vector<int> v) {\n    \n}\n', 'std::vector<int> dedupSorted(std::vector<int> v) {\n    std::sort(v.begin(), v.end());\n    v.erase(std::unique(v.begin(), v.end()), v.end());\n    return v;\n}\n', 'Sort + unique + erase', ['std::sort', 'std::unique']], tc: 'O(n log n)', sc: 'O(n)'
      },
      { id: '21.5', title: 'Meet-in-the-Middle & Two-Sum Extensions', slug: 'cp_meet_in_middle', concept: 'cp_mim',
        code1: 'std::cout << "Split N=40 into two halves of N=20 -> O(2^(N/2))\\n";', out1: 'Split N=40 into two halves of N=20 -> O(2^(N/2))',
        code2: 'std::cout << "2^20 ~ 10^6 fits easily in 1s\\n";', out2: '2^20 ~ 10^6 fits easily in 1s',
        mcq: ['How does Meet-in-the-Middle solve subset sum for `N = 40` when `2^40` is way too slow?', ['Splits into two halves of size `20`, enumerates `2^20` sums per half, and binary-searches/merges in `O(2^(N/2) * N)`', 'Uses `O(N^2)` DP', 'Uses greedy', 'Sorts `N`'], 'Splits into two halves of size `20`, enumerates `2^20` sums per half, and binary-searches/merges in `O(2^(N/2) * N)`'],
        blank: ['Splitting `N = 40` in half reduces `2^40` (~10^12) down to `2 * 2^___` (~2 * 10^6).', '20'],
        fix: ['Fix `hasSumPair(const std::vector<long long>& left, const std::vector<long long>& rightSorted, long long target)`.', 'bool hasSumPair(const std::vector<long long>& left, const std::vector<long long>& rightSorted, long long target) {\n    return false;\n}\n', 'bool hasSumPair(const std::vector<long long>& left, const std::vector<long long>& rightSorted, long long target) {\n    for (long long x : left) if (std::binary_search(rightSorted.begin(), rightSorted.end(), target - x)) return true;\n    return false;\n}\n', 'Meet-in-the-middle binary search', ['std::binary_search', 'target - x']],
        write: ['Write `long long halfCount(int n)` returning `1LL << (n / 2)`.', 'long long halfCount(int n) {\n    \n}\n', 'long long halfCount(int n) {\n    return 1LL << (n / 2);\n}\n', '2^(n/2) states', ['1LL << (n / 2)']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 22, title: 'CP Track: Advanced Contest Dynamic Programming',
    lessons: [
      { id: '22.1', title: 'Bitmask DP (TSP & Subset Transitions)', slug: 'cp_bitmask_dp', concept: 'cp_bitmask_dp',
        code1: 'std::cout << "dp[mask][u]: O(2^n * n^2) for n <= 20\\n";', out1: 'dp[mask][u]: O(2^n * n^2) for n <= 20',
        code2: 'std::cout << "mask | (1 << v) transitions to unvisited v\\n";', out2: 'mask | (1 << v) transitions to unvisited v',
        mcq: ['For what input constraint `n` is `O(2^n * n)` or `O(2^n * n^2)` Bitmask DP typically intended in contests?', ['`n <= 18..20`', '`n <= 10^5`', '`n <= 1000`', '`n <= 10^9`'], '`n <= 18..20`'],
        blank: ['Check whether node `v` is NOT yet visited in `mask` using `!(mask & (1 << ___))`.', 'v'],
        fix: ['Fix `allVisitedMask(int n)` returning `(1 << n) - 1`.', 'int allVisitedMask(int n) {\n    return 1 << n;\n}\n', 'int allVisitedMask(int n) {\n    return (1 << n) - 1;\n}\n', 'Full n-bit mask', ['(1 << n) - 1']],
        write: ['Write `bool isVisited(int mask, int v)` returning `(mask & (1 << v)) != 0`.', 'bool isVisited(int mask, int v) {\n    \n}\n', 'bool isVisited(int mask, int v) {\n    return (mask & (1 << v)) != 0;\n}\n', 'Mask membership check', ['mask & (1 << v)']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '22.2', title: 'Longest Increasing Subsequence (LIS) in O(n log n)', slug: 'cp_lis_nlogn', concept: 'cp_lis',
        code1: 'std::cout << "Patience sorting tails[] + std::lower_bound\\n";', out1: 'Patience sorting tails[] + std::lower_bound',
        code2: 'std::cout << "Use upper_bound for non-decreasing subsequence\\n";', out2: 'Use upper_bound for non-decreasing subsequence',
        mcq: ['Why does `std::lower_bound` on `tails[]` compute strictly increasing LIS in `O(n log n)`?', ['`tails[k]` stores the smallest possible ending value of an increasing subsequence of length `k + 1`, keeping `tails` sorted', '`tails` stores the actual LIS', 'It skips binary search', 'It sorts the input'], '`tails[k]` stores the smallest possible ending value of an increasing subsequence of length `k + 1`, keeping `tails` sorted'],
        blank: ['Switch from `std::lower_bound` to `std::___` to find the Longest Non-Decreasing Subsequence.', 'upper_bound'],
        fix: ['Fix `lisLength(const std::vector<int>& a)` using `std::lower_bound`.', 'int lisLength(const std::vector<int>& a) {\n    std::vector<int> tails;\n    for (int x : a) tails.push_back(x);\n    return static_cast<int>(tails.size());\n}\n', 'int lisLength(const std::vector<int>& a) {\n    std::vector<int> tails;\n    for (int x : a) {\n        auto it = std::lower_bound(tails.begin(), tails.end(), x);\n        if (it == tails.end()) tails.push_back(x); else *it = x;\n    }\n    return static_cast<int>(tails.size());\n}\n', 'O(n log n) LIS', ['std::lower_bound', '*it = x']],
        write: ['Write `int minRemovalsToSort(const std::vector<int>& a)` returning `a.size() - lisLength` (given `lisLen`).', 'int minRemovalsFromLis(int n, int lisLen) {\n    \n}\n', 'int minRemovalsFromLis(int n, int lisLen) {\n    return n - lisLen;\n}\n', 'LIS complement', ['n - lisLen']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '22.3', title: 'Tree DP (Subtree Sizes & Rerooting)', slug: 'cp_tree_dp', concept: 'cp_tree_dp',
        code1: 'std::cout << "dfs(u, parent): sz[u] = 1 + sum(sz[v])\\n";', out1: 'dfs(u, parent): sz[u] = 1 + sum(sz[v])',
        code2: 'std::cout << "Pass parent p to avoid revisiting parent\\n";', out2: 'Pass parent p to avoid revisiting parent',
        mcq: ['Why does DFS on a tree only need `(int u, int p)` instead of a `visited[]` array?', ['Trees have no cycles, so skipping `v == p` guarantees every node is visited once in `O(n)`', 'Trees have directed edges', '`visited` is slower to compile', 'C++ forbids `vector<bool>`'], 'Trees have no cycles, so skipping `v == p` guarantees every node is visited once in `O(n)`'],
        blank: ['In Tree DP, compute `sz[u] = 1 + sum(sz[v])` for all children `v != ___`.', 'parent'],
        fix: ['Fix `subtreeSize` to skip `v == p`.', 'int subtreeSize(int u, int p, const std::vector<std::vector<int>>& adj, std::vector<int>& sz) {\n    sz[u] = 1;\n    for (int v : adj[u]) sz[u] += subtreeSize(v, u, adj, sz);\n    return sz[u];\n}\n', 'int subtreeSize(int u, int p, const std::vector<std::vector<int>>& adj, std::vector<int>& sz) {\n    sz[u] = 1;\n    for (int v : adj[u]) if (v != p) sz[u] += subtreeSize(v, u, adj, sz);\n    return sz[u];\n}\n', 'Skips parent v == p', ['if (v != p)']],
        write: ['Write `long long rerootDelta(long long ansU, int n, int subV)` returning `ansU + (n - subV) - subV`.', 'long long rerootDelta(long long ansU, int n, int subV) {\n    \n}\n', 'long long rerootDelta(long long ansU, int n, int subV) {\n    return ansU + (n - subV) - subV;\n}\n', 'O(1) rerooting transition', ['ansU + (n - subV) - subV']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '22.4', title: 'Digit DP & Counting Numbers in [L, R]', slug: 'cp_digit_dp', concept: 'cp_digit_dp',
        code1: 'std::cout << "count(L, R) = solve(R) - solve(L - 1)\\n";', out1: 'count(L, R) = solve(R) - solve(L - 1)',
        code2: 'std::cout << "State: (pos, tight, state...)\\n";', out2: 'State: (pos, tight, state...)',
        mcq: ['What does the boolean `tight` parameter represent in Digit DP?', ['Whether the prefix chosen so far matches the upper bound `N`\'s digits, capping the next digit at `N[pos]` instead of `9`', 'Whether leading zeros exist', 'Whether `N` is prime', 'Whether DP is 1D'], 'Whether the prefix chosen so far matches the upper bound `N`\'s digits, capping the next digit at `N[pos]` instead of `9`'],
        blank: ['Compute Digit DP count over `[L, R]` as `solve(R) - solve(L - ___)` (or handle `L` string).', '1'],
        fix: ['Fix `digitLimit(bool tight, int boundDigit)` returning `boundDigit` if `tight`, else `9`.', 'int digitLimit(bool tight, int boundDigit) {\n    return 9;\n}\n', 'int digitLimit(bool tight, int boundDigit) {\n    return tight ? boundDigit : 9;\n}\n', 'Tight upper digit bound', ['tight ? boundDigit : 9']],
        write: ['Write `bool nextTight(bool tight, int d, int boundDigit)` returning `tight && (d == boundDigit)`.', 'bool nextTight(bool tight, int d, int boundDigit) {\n    \n}\n', 'bool nextTight(bool tight, int d, int boundDigit) {\n    return tight && (d == boundDigit);\n}\n', 'Tight state transition', ['tight && (d == boundDigit)']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '22.5', title: 'LCS, Edit Distance & Interval DP', slug: 'cp_lcs_interval_dp', concept: 'cp_interval_dp',
        code1: 'std::cout << "Interval DP iterates length len = 2..n\\n";', out1: 'Interval DP iterates length len = 2..n',
        code2: 'std::cout << "dp[i][j] = min over split k in [i, j-1]\\n";', out2: 'dp[i][j] = min over split k in [i, j-1]',
        mcq: ['Why must Interval DP iterate by increasing subarray length `len = 2..n` in the outer loop?', ['Computing `dp[l][r]` requires all shorter subintervals `dp[l][k]` and `dp[k+1][r]` to already be finalized', 'It saves memory', 'C++ requires `len` first', 'It runs in `O(n)`'], 'Computing `dp[l][r]` requires all shorter subintervals `dp[l][k]` and `dp[k+1][r]` to already be finalized'],
        blank: ['Longest Common Subsequence (LCS) of strings of lengths `m` and `n` runs in `O(m * n)` time and `O(___(m, n))` space.', 'min'],
        fix: ['Fix `lcsTransition(int diag, int up, int left, bool match)` returning `diag + 1` on match, else `std::max(up, left)`.', 'int lcsTransition(int diag, int up, int left, bool match) {\n    return std::max(up, left);\n}\n', 'int lcsTransition(int diag, int up, int left, bool match) {\n    return match ? (diag + 1) : std::max(up, left);\n}\n', 'LCS recurrence', ['match ? (diag + 1)']],
        write: ['Write `int editDistTransition(int diag, int ins, int del, bool same)` returning `same ? diag : 1 + std::min({diag, ins, del})`.', 'int editDistTransition(int diag, int ins, int del, bool same) {\n    \n}\n', 'int editDistTransition(int diag, int ins, int del, bool same) {\n    if (same) return diag;\n    return 1 + std::min(diag, std::min(ins, del));\n}\n', 'Levenshtein recurrence', ['if (same) return diag', 'std::min']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 23, title: 'CP Track: Contest Graphs, LCA, SCC & Lazy Segment Trees',
    lessons: [
      { id: '23.1', title: 'Lowest Common Ancestor (LCA) via Binary Lifting', slug: 'cp_lca_binary_lifting', concept: 'cp_lca',
        code1: 'std::cout << "up[u][k] = up[up[u][k-1]][k-1]\\n";', out1: 'up[u][k] = up[up[u][k-1]][k-1]',
        code2: 'std::cout << "O(n log n) build, O(log n) LCA query\\n";', out2: 'O(n log n) build, O(log n) LCA query',
        mcq: ['What is the time complexity of building the binary lifting table `up[n][LOG]` and answering each LCA query?', ['`O(n log n)` build, `O(log n)` per query', '`O(n^2)` build, `O(1)` query', '`O(n)` build, `O(n)` query', '`O(log n)` build'], '`O(n log n)` build, `O(log n)` per query'],
        blank: ['Lift the deeper node `u` up by `depth[u] - depth[v]` steps using binary bits of `diff` before lifting both toward their ___.', 'LCA'],
        fix: ['Fix `treeDist(int du, int dv, int dlca)` returning `du + dv - 2 * dlca`.', 'int treeDist(int du, int dv, int dlca) {\n    return du + dv;\n}\n', 'int treeDist(int du, int dv, int dlca) {\n    return du + dv - 2 * dlca;\n}\n', 'Tree distance via LCA', ['du + dv - 2 * dlca']],
        write: ['Write `int liftBitCount(int n)` returning `1 + floor(log2(n))` (at least `1`).', 'int liftBitCount(int n) {\n    \n}\n', 'int liftBitCount(int n) {\n    int lg = 1;\n    while ((1 << lg) <= n) ++lg;\n    return lg;\n}\n', 'Binary lifting table width', ['(1 << lg) <= n']], tc: 'O(log n)', sc: 'O(1)'
      },
      { id: '23.2', title: 'Strongly Connected Components (Kosaraju & Tarjan)', slug: 'cp_scc_tarjan', concept: 'cp_scc',
        code1: 'std::cout << "Condensing SCCs turns any directed graph into a DAG\\n";', out1: 'Condensing SCCs turns any directed graph into a DAG',
        code2: 'std::cout << "Tarjan tracks tin[u] and low[u] in one DFS: O(V + E)\\n";', out2: 'Tarjan tracks tin[u] and low[u] in one DFS: O(V + E)',
        mcq: ['What property does the condensation graph (contracting each Strongly Connected Component into one node) always satisfy?', ['It is always a Directed Acyclic Graph (DAG)', 'It is always a tree', 'It is undirected', 'It has cycles'], 'It is always a Directed Acyclic Graph (DAG)'],
        blank: ['In Tarjan\'s SCC algorithm, node `u` is the root of an SCC when `low[u] == ___[u]`.', 'tin'],
        fix: ['Fix `isSccRoot(int u, const std::vector<int>& tin, const std::vector<int>& low)` returning `low[u] == tin[u]`.', 'bool isSccRoot(int u, const std::vector<int>& tin, const std::vector<int>& low) {\n    return low[u] < tin[u];\n}\n', 'bool isSccRoot(int u, const std::vector<int>& tin, const std::vector<int>& low) {\n    return low[u] == tin[u];\n}\n', 'Tarjan SCC root condition', ['low[u] == tin[u]']],
        write: ['Write `bool isBridge(int tinU, int lowV)` returning `lowV > tinU` in undirected bridge-finding.', 'bool isBridge(int tinU, int lowV) {\n    \n}\n', 'bool isBridge(int tinU, int lowV) {\n    return lowV > tinU;\n}\n', 'Tarjan bridge condition', ['lowV > tinU']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '23.3', title: 'Lazy Propagation in Segment Trees', slug: 'cp_lazy_segtree', concept: 'cp_lazy_segtree',
        code1: 'std::cout << "push(node, l, r) before descending to children\\n";', out1: 'push(node, l, r) before descending to children',
        code2: 'std::cout << "Range update + Range query in O(log n)\\n";', out2: 'Range update + Range query in O(log n)',
        mcq: ['Why does Lazy Propagation keep range updates `O(log n)` instead of `O(n)`?', ['Stores pending updates in `lazy[node]` for fully-covered segments and pushes them down only when a child is later visited', 'It skips updates', 'It uses `O(n^2)` memory', 'It updates leaf 0 only'], 'Stores pending updates in `lazy[node]` for fully-covered segments and pushes them down only when a child is later visited'],
        blank: ['Always call `___(node, l, r)` before recursing into `2 * node` and `2 * node + 1` in a Lazy Segment Tree.', 'push'],
        fix: ['Fix `applyLazyAdd(long long& sum, long long& lazy, int l, int r, long long val)` scaling by segment length `(r - l + 1)`.', 'void applyLazyAdd(long long& sum, long long& lazy, int l, int r, long long val) {\n    sum += val;\n    lazy += val;\n}\n', 'void applyLazyAdd(long long& sum, long long& lazy, int l, int r, long long val) {\n    sum += val * (r - l + 1);\n    lazy += val;\n}\n', 'Scales range sum by (r - l + 1)', ['(r - l + 1)']],
        write: ['Write `int segLen(int l, int r)` returning `r - l + 1`.', 'int segLen(int l, int r) {\n    \n}\n', 'int segLen(int l, int r) {\n    return r - l + 1;\n}\n', 'Segment length', ['r - l + 1']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '23.4', title: 'Euler Tour & Flattening Trees for Subtree Queries', slug: 'cp_euler_tour', concept: 'cp_euler_tour',
        code1: 'std::cout << "Subtree of u = contiguous range [tin[u], tout[u]]\\n";', out1: 'Subtree of u = contiguous range [tin[u], tout[u]]',
        code2: 'std::cout << "Converts subtree updates/queries into BIT/SegTree range ops\\n";', out2: 'Converts subtree updates/queries into BIT/SegTree range ops',
        mcq: ['What does an Euler Tour (`tin[u]` and `tout[u]` entry/exit timestamps) turn every subtree of a rooted tree into?', ['A contiguous interval `[tin[u], tout[u]]` in a flat array, enabling Fenwick/Segment Tree subtree queries in `O(log n)`', 'A hash table', 'A linked list', 'A priority queue'], 'A contiguous interval `[tin[u], tout[u]]` in a flat array, enabling Fenwick/Segment Tree subtree queries in `O(log n)`'],
        blank: ['Node `u` is an ancestor of `v` iff `tin[u] <= tin[v]` and `tout[v] <= ___[u]`.', 'tout'],
        fix: ['Fix `isAncestor(int u, int v, const std::vector<int>& tin, const std::vector<int>& tout)`.', 'bool isAncestor(int u, int v, const std::vector<int>& tin, const std::vector<int>& tout) {\n    return tin[u] <= tin[v];\n}\n', 'bool isAncestor(int u, int v, const std::vector<int>& tin, const std::vector<int>& tout) {\n    return tin[u] <= tin[v] && tout[v] <= tout[u];\n}\n', 'O(1) ancestor check', ['tout[v] <= tout[u]']],
        write: ['Write `int subtreeCountFromTour(int tinU, int toutU)` returning `toutU - tinU + 1`.', 'int subtreeCountFromTour(int tinU, int toutU) {\n    \n}\n', 'int subtreeCountFromTour(int tinU, int toutU) {\n    return toutU - tinU + 1;\n}\n', 'Subtree size from Euler tour', ['toutU - tinU + 1']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '23.5', title: '0-1 BFS & Multi-Source BFS', slug: 'cp_01_bfs', concept: 'cp_01_bfs',
        code1: 'std::cout << "0-1 BFS uses std::deque: push_front(0), push_back(1) -> O(V + E)\\n";', out1: '0-1 BFS uses std::deque: push_front(0), push_back(1) -> O(V + E)',
        code2: 'std::cout << "Multi-source BFS seeds all sources at dist 0\\n";', out2: 'Multi-source BFS seeds all sources at dist 0',
        mcq: ['How does 0-1 BFS beat Dijkstra on graphs whose edge weights are only `0` or `1`?', ['Uses a `std::deque` (`push_front` for weight 0, `push_back` for weight 1) to achieve `O(V + E)` without the `log V` heap factor', 'It skips visited checks', 'It uses `std::map`', 'It runs in `O(1)`'], 'Uses a `std::deque` (`push_front` for weight 0, `push_back` for weight 1) to achieve `O(V + E)` without the `log V` heap factor'],
        blank: ['In 0-1 BFS, relax a weight-0 edge by calling `dq.___(v)` and a weight-1 edge by calling `dq.push_back(v)`.', 'push_front'],
        fix: ['Fix `push01Bfs(std::deque<int>& dq, int v, int w)` pushing front for `w == 0`.', 'void push01Bfs(std::deque<int>& dq, int v, int w) {\n    dq.push_back(v);\n}\n', 'void push01Bfs(std::deque<int>& dq, int v, int w) {\n    if (w == 0) dq.push_front(v); else dq.push_back(v);\n}\n', '0-1 BFS deque push', ['dq.push_front(v)']],
        write: ['Write `bool shouldRelax(int curDist, int w, int nextDist)` returning `curDist + w < nextDist`.', 'bool shouldRelax(int curDist, int w, int nextDist) {\n    \n}\n', 'bool shouldRelax(int curDist, int w, int nextDist) {\n    return curDist + w < nextDist;\n}\n', 'Relaxation helper', ['curDist + w < nextDist']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  },
  {
    unitNum: 24, title: 'CP Track: Contest Strategy, Fast I/O & Stress Testing',
    lessons: [
      { id: '24.1', title: 'Fast I/O & Contest Template Discipline', slug: 'cp_fast_io_template', concept: 'cp_fast_io',
        code1: 'std::cout << "ios::sync_with_stdio(false); cin.tie(nullptr);\\n";', out1: 'ios::sync_with_stdio(false); cin.tie(nullptr);',
        code2: 'std::cout << "Never mix scanf/printf with sync_with_stdio(false)\\n";', out2: 'Never mix scanf/printf with sync_with_stdio(false)',
        mcq: ['What breaks if you call `std::ios::sync_with_stdio(false);` and then mix `scanf`/`printf` with `cin`/`cout`?', ['Desynchronized buffers produce interleaved/corrupted I/O order', 'Fails to compile', 'Turns `int` into `long`', 'Disables `std::vector`'], 'Desynchronized buffers produce interleaved/corrupted I/O order'],
        blank: ['Untie `std::cin` from `std::cout` to avoid flushing `cout` before every `cin >>` read using `std::cin.___(nullptr);`.', 'tie'],
        fix: ['Fix `fastFlushNeeded(bool interactive)` returning `true` only for interactive problems.', 'bool fastFlushNeeded(bool interactive) { return true; }\n', 'bool fastFlushNeeded(bool interactive) { return interactive; }\n', 'Flush only when interactive', ['return interactive;']],
        write: ['Write `long long safeSquare(int x)` casting `x` to `long long` before squaring.', 'long long safeSquare(int x) {\n    \n}\n', 'long long safeSquare(int x) {\n    return static_cast<long long>(x) * x;\n}\n', 'Overflow-safe squaring', ['static_cast<long long>(x) * x']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '24.2', title: 'Stress Testing Against Brute Force', slug: 'cp_stress_testing', concept: 'cp_stress_test',
        code1: 'std::cout << "mt19937_64 rng(seed) + brute vs fast\\n";', out1: 'mt19937_64 rng(seed) + brute vs fast',
        code2: 'std::cout << "Find minimal counterexample with small N\\n";', out2: 'Find minimal counterexample with small N',
        mcq: ['When you get Wrong Answer (WA) on a hidden contest test, what is the fastest way to find your bug?', ['Write a small `N <= 8` brute-force solver, generate random tests with `mt19937`, and diff `brute == fast` until a tiny counterexample fails', 'Guess randomly', 'Rewrite in `double`', 'Remove `fast I/O`'], 'Write a small `N <= 8` brute-force solver, generate random tests with `mt19937`, and diff `brute == fast` until a tiny counterexample fails'],
        blank: ['Prefer `std::___` (Mersenne Twister) over `rand()` in C++ stress-test generators.', 'mt19937'],
        fix: ['Fix `matchesBrute(long long fastAns, long long bruteAns)` returning `fastAns == bruteAns`.', 'bool matchesBrute(long long fastAns, long long bruteAns) { return true; }\n', 'bool matchesBrute(long long fastAns, long long bruteAns) { return fastAns == bruteAns; }\n', 'Diff oracle', ['fastAns == bruteAns']],
        write: ['Write `int nextSeed(int cur)` returning `(cur * 1103515245 + 12345) & 0x7fffffff`.', 'int nextSeed(int cur) {\n    \n}\n', 'int nextSeed(int cur) {\n    return static_cast<int>((1LL * cur * 1103515245 + 12345) & 0x7fffffff);\n}\n', 'Deterministic LCG seed', ['0x7fffffff']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '24.3', title: 'Interactive Contest Problems', slug: 'cp_interactive_problems', concept: 'cp_interactive',
        code1: 'std::cout << "? 5" << std::endl; // MUST flush!\\n', out1: '? 5',
        code2: 'std::cout << "Idleness Limit Exceeded = forgot to flush\\n";', out2: 'Idleness Limit Exceeded = forgot to flush',
        mcq: ['What verdict do you get on an interactive problem if you print `? 5\\n` without flushing `std::cout`?', ['Idleness Limit Exceeded (the judge waits forever for your buffered query)', 'Accepted', 'Memory Limit Exceeded', 'Compile Error'], 'Idleness Limit Exceeded (the judge waits forever for your buffered query)'],
        blank: ['In interactive problems, flush `std::cout` after every query using `std::endl` or `std::___`.', 'flush'],
        fix: ['Fix `withinQueryLimit(int used, int maxAllowed)` checking `used <= maxAllowed`.', 'bool withinQueryLimit(int used, int maxAllowed) { return used < maxAllowed; }\n', 'bool withinQueryLimit(int used, int maxAllowed) { return used <= maxAllowed; }\n', 'Inclusive query budget', ['used <= maxAllowed']],
        write: ['Write `int maxBinaryQueries(long long n)` returning `ceil(log2(n))` (`while ((1LL << q) < n) ++q`).', 'int maxBinaryQueries(long long n) {\n    \n}\n', 'int maxBinaryQueries(long long n) {\n    int q = 0;\n    while ((1LL << q) < n) ++q;\n    return q;\n}\n', 'Interactive query budget', ['(1LL << q) < n']], tc: 'O(log n)', sc: 'O(1)'
      },
      { id: '24.4', title: 'Edge Cases & Common Contest Pitfalls', slug: 'cp_edge_cases', concept: 'cp_edge_cases',
        code1: 'std::cout << "Check n=0, n=1, negative numbers, disconnected graphs\\n";', out1: 'Check n=0, n=1, negative numbers, disconnected graphs',
        code2: 'std::cout << "Reset per-test-case arrays on multi-test T\\n";', out2: 'Reset per-test-case arrays on multi-test T',
        mcq: ['What is the #1 bug when a solution passes single-test samples but fails multi-test-case (`while (t--)`) system tests?', ['Forgetting to clear global `adj`, `dp`, or `visited` state between test cases (or clearing `O(N_MAX)` instead of `O(n)` causing TLE)', 'Using `std::vector`', 'Using `long long`', 'Printing `"\\n"`'], 'Forgetting to clear global `adj`, `dp`, or `visited` state between test cases (or clearing `O(N_MAX)` instead of `O(n)` causing TLE)'],
        blank: ['Avoid `memset` across `N_MAX = 2e5` inside `while (t--)` when `sum(n) <= 2e5`; reset only `0..___` per test case.', 'n'],
        fix: ['Fix `solveCaseSum(const std::vector<int>& a)` avoiding stale global state by using a local accumulator.', 'long long gSum = 0;\nlong long solveCaseSum(const std::vector<int>& a) {\n    for (int x : a) gSum += x;\n    return gSum;\n}\n', 'long long solveCaseSum(const std::vector<int>& a) {\n    long long sum = 0;\n    for (int x : a) sum += x;\n    return sum;\n}\n', 'Local per-test-case state', ['long long sum = 0;']],
        write: ['Write `bool isValidGridCell(int r, int c, int R, int C)` checking `0 <= r < R && 0 <= c < C`.', 'bool isValidGridCell(int r, int c, int R, int C) {\n    \n}\n', 'bool isValidGridCell(int r, int c, int R, int C) {\n    return r >= 0 && r < R && c >= 0 && c < C;\n}\n', 'Grid bounds check', ['r >= 0 && r < R', 'c >= 0 && c < C']], tc: 'O(1)', sc: 'O(1)'
      },
      { id: '24.5', title: 'Contest Mastery & Timed Problem-Solving Protocol', slug: 'cp_timed_mastery', concept: 'cp_mastery',
        code1: 'std::cout << "Read constraints -> Deduce complexity -> Prove -> Code -> Stress\\n";', out1: 'Read constraints -> Deduce complexity -> Prove -> Code -> Stress',
        code2: 'std::cout << "CPP_SYSTEMS_AND_CP_MASTERED\\n";', out2: 'CPP_SYSTEMS_AND_CP_MASTERED',
        mcq: ['Before coding a contest problem, what should you always do right after reading the problem statement?', ['Inspect the constraints (`N`, `M`, values, time/memory limits) to deduce the required target complexity first', 'Start typing `main()` blindly', 'Copy-paste Segment Tree immediately', 'Ignore `N = 1`'], 'Inspect the constraints (`N`, `M`, values, time/memory limits) to deduce the required target complexity first'],
        blank: ['From `n <= 20` deduce `O(2^n)`; from `n <= 10^5` deduce `O(n ___ n)` or `O(n)`.', 'log'],
        fix: ['Fix `deduceMaxN(int targetOps)` for `O(n^2)` returning `10000` for `1e8` ops.', 'int maxNForQuadratic(long long opsBudget) {\n    return static_cast<int>(opsBudget);\n}\n', 'int maxNForQuadratic(long long opsBudget) {\n    int n = 0;\n    while (1LL * (n + 1) * (n + 1) <= opsBudget) ++n;\n    return n;\n}\n', 'Quadratic N bound', ['1LL * (n + 1) * (n + 1)']],
        write: ['Write `bool fitsMemoryLimitMb(long long bytesUsed, int limitMb)` returning `bytesUsed <= static_cast<long long>(limitMb) * 1024 * 1024`.', 'bool fitsMemoryLimitMb(long long bytesUsed, int limitMb) {\n    \n}\n', 'bool fitsMemoryLimitMb(long long bytesUsed, int limitMb) {\n    return bytesUsed <= static_cast<long long>(limitMb) * 1024 * 1024;\n}\n', 'Contest memory limit check', ['1024 * 1024']], tc: 'O(1)', sc: 'O(1)'
      }
    ]
  }
];

module.exports = { CPP_UNIT_SPECS_3 };
