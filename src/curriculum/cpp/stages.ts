import type { CurriculumStage } from '../python/stages';

export const CPP_STAGES: CurriculumStage[] = [
  {
    id: 'cpp_stage_a',
    code: 'Stage A',
    title: 'Programming Foundations',
    description: 'C++ compilation/linking pipeline, main(), I/O, variables, primitive types, operators, and debugging.',
    unitNumbers: [1],
  },
  {
    id: 'cpp_stage_b',
    code: 'Stage B',
    title: 'Control Flow & Loops',
    description: 'Conditionals, switch, for/while/do-while loops, nested loops, break/continue, and pattern algorithms.',
    unitNumbers: [2],
  },
  {
    id: 'cpp_stage_c',
    code: 'Stage C',
    title: 'Functions & Callbacks',
    description: 'Declarations vs definitions, pass-by-value/ref/const-ref, overloading, recursion, inline, and function pointers.',
    unitNumbers: [3],
  },
  {
    id: 'cpp_stage_d',
    code: 'Stage D',
    title: 'Arrays & Strings',
    description: 'std::array, C-arrays, 2D arrays, C-strings vs std::string, searching, and sorting.',
    unitNumbers: [4],
  },
  {
    id: 'cpp_stage_e',
    code: 'Stage E',
    title: 'Pointers, Memory & RAII',
    description: 'Addresses, pointers, references, stack vs heap, new/delete, UB, smart pointers, and RAII ownership.',
    unitNumbers: [5, 6],
  },
  {
    id: 'cpp_stage_f',
    code: 'Stage F',
    title: 'Object-Oriented C++',
    description: 'Classes, constructors/destructors, Rule of 0/3/5, inheritance, virtual/vtable, abstract classes, and operators.',
    unitNumbers: [7, 8],
  },
  {
    id: 'cpp_stage_g',
    code: 'Stage G',
    title: 'Templates, STL & Move Semantics',
    description: 'Function/class templates, STL containers, iterators, algorithms, lambdas, exceptions, headers, and move semantics.',
    unitNumbers: [9, 10],
  },
  {
    id: 'cpp_stage_h',
    code: 'Stage H',
    title: 'Modern C++ (C++11–C++23)',
    description: 'auto, constexpr, structured bindings, optional/variant/string_view, concepts, ranges, span, and coroutines.',
    unitNumbers: [11, 12],
  },
  {
    id: 'cpp_stage_i',
    code: 'Stage I',
    title: 'Data Structures in C++',
    description: 'Linked lists, stacks, queues, hash tables, BSTs, heaps, tries, graphs, DSU, Segment Trees, and Fenwick Trees.',
    unitNumbers: [13, 14],
  },
  {
    id: 'cpp_stage_j',
    code: 'Stage J',
    title: 'Algorithms & Complexity',
    description: 'Big-O, binary search, two pointers, sliding window, backtracking, greedy, DP, shortest paths, and MSTs.',
    unitNumbers: [15, 16],
  },
  {
    id: 'cpp_stage_k',
    code: 'Stage K',
    title: 'Systems Programming & Concurrency',
    description: 'Virtual memory layout, processes/threads, mutexes, atomics, BSD sockets, file systems, and OS performance.',
    unitNumbers: [17],
  },
  {
    id: 'cpp_stage_l',
    code: 'Stage L',
    title: 'Professional C++ Engineering',
    description: 'CMake, Git, GoogleTest, GDB, Sanitizers (ASan/UBSan/TSan), clang-tidy, design patterns, and CI/CD.',
    unitNumbers: [18],
  },
  {
    id: 'cpp_stage_m',
    code: 'Stage M',
    title: 'Advanced Systems Applications',
    description: 'Game loops & ECS, graphics pipelines, high-performance networking, SIMD/cache locality, and embedded C++.',
    unitNumbers: [19],
  },
  {
    id: 'cpp_stage_n',
    code: 'Stage N',
    title: 'CP Track: Math & Number Theory',
    description: 'Primes, Sieve of Eratosthenes, modular exponentiation, modular inverse, GCD/LCM, and combinatorics.',
    unitNumbers: [20],
  },
  {
    id: 'cpp_stage_o',
    code: 'Stage O',
    title: 'CP Track: Prefix Sums & Binary Search',
    description: '1D/2D prefix sums, difference arrays, binary search on answer, and coordinate compression.',
    unitNumbers: [21],
  },
  {
    id: 'cpp_stage_p',
    code: 'Stage P',
    title: 'CP Track: Advanced Contest DP',
    description: 'Bitmask DP, Tree DP, LIS in O(n log n), digit DP, and knapsack optimizations.',
    unitNumbers: [22],
  },
  {
    id: 'cpp_stage_q',
    code: 'Stage Q',
    title: 'CP Track: Contest Graphs & Queries',
    description: 'LCA with binary lifting, Tarjan SCC & bridges, lazy segment trees, and Euler tour.',
    unitNumbers: [23],
  },
  {
    id: 'cpp_stage_r',
    code: 'Stage R',
    title: 'CP Track: Contest Strategy & Stress Testing',
    description: 'Complexity budgets, fast I/O, brute-force stress testing, interactive problems, and editorial mastery.',
    unitNumbers: [24],
  },
];

const CPP_UNIT_STAGE_MAP = new Map<number, CurriculumStage>();
for (const stage of CPP_STAGES) {
  for (const u of stage.unitNumbers) {
    CPP_UNIT_STAGE_MAP.set(u, stage);
  }
}

export function getCppStageForUnit(unitNumber: number): CurriculumStage | undefined {
  return CPP_UNIT_STAGE_MAP.get(unitNumber);
}
