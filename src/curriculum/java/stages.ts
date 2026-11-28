import type { CurriculumStage } from '../python/stages';

export const JAVA_STAGES: CurriculumStage[] = [
  {
    id: 'java_stage_a',
    code: 'Stage A',
    title: 'Java Foundations',
    description: 'JDK/JRE/JVM, javac compilation, syntax, variables, primitives, casting, operators, and I/O.',
    unitNumbers: [1],
  },
  {
    id: 'java_stage_b',
    code: 'Stage B',
    title: 'Control Flow & Loops',
    description: 'Conditionals, switch expressions, for/while/do-while loops, nested loops, break/continue, and patterns.',
    unitNumbers: [2],
  },
  {
    id: 'java_stage_c',
    code: 'Stage C',
    title: 'Arrays & Strings',
    description: '1D & 2D arrays, String immutability, StringBuilder/StringBuffer, searching, and sorting.',
    unitNumbers: [3],
  },
  {
    id: 'java_stage_d',
    code: 'Stage D',
    title: 'Methods & Recursion',
    description: 'Method declarations, parameters, overloading, recursion, scope, static methods, and varargs.',
    unitNumbers: [4],
  },
  {
    id: 'java_stage_e',
    code: 'Stage E',
    title: 'Object-Oriented Programming',
    description: 'Classes, objects, constructors, encapsulation, inheritance, polymorphism, interfaces, and abstract classes.',
    unitNumbers: [5, 6],
  },
  {
    id: 'java_stage_f',
    code: 'Stage F',
    title: 'Generics & Collections',
    description: 'Generics, ArrayList, LinkedList, HashMap, HashSet, Iterators, Comparable, Comparator, Enums, and Records.',
    unitNumbers: [7, 8],
  },
  {
    id: 'java_stage_g',
    code: 'Stage G',
    title: 'Exceptions & File I/O',
    description: 'Throwable hierarchy, checked/unchecked exceptions, custom exceptions, NIO.2, and serialization.',
    unitNumbers: [9],
  },
  {
    id: 'java_stage_h',
    code: 'Stage H',
    title: 'Modern Java',
    description: 'Lambda expressions, functional interfaces, Stream API, Optional, method references, and pattern matching.',
    unitNumbers: [10],
  },
  {
    id: 'java_stage_i',
    code: 'Stage I',
    title: 'Concurrency & Virtual Threads',
    description: 'Threads, Runnable, synchronization, locks, Executors, CompletableFuture, and Project Loom virtual threads.',
    unitNumbers: [11],
  },
  {
    id: 'java_stage_j',
    code: 'Stage J',
    title: 'DSA: Linear Structures',
    description: 'Big-O complexity, arrays, linked lists, stacks, queues, and hash tables in Java.',
    unitNumbers: [12],
  },
  {
    id: 'java_stage_k',
    code: 'Stage K',
    title: 'DSA: Trees, Graphs & Sorting',
    description: 'Trees, BSTs, heaps, graph representations, sorting algorithms, and binary search.',
    unitNumbers: [13],
  },
  {
    id: 'java_stage_l',
    code: 'Stage L',
    title: 'DSA: Algorithms & Interview Prep',
    description: 'Recursion, backtracking, greedy algorithms, dynamic programming, and shortest paths.',
    unitNumbers: [14],
  },
  {
    id: 'java_stage_m',
    code: 'Stage M',
    title: 'Professional Java & Patterns',
    description: 'Maven, Gradle, Git, JUnit 5, Mockito, SLF4J logging, SOLID principles, and design patterns.',
    unitNumbers: [15],
  },
  {
    id: 'java_stage_n',
    code: 'Stage N',
    title: 'Backend: JDBC, SQL & Spring Boot',
    description: 'HTTP, REST APIs, JDBC, PostgreSQL, Spring Boot, DI, Spring MVC, Spring Data JPA, and Spring Security.',
    unitNumbers: [16, 17],
  },
  {
    id: 'java_stage_o',
    code: 'Stage O',
    title: 'Enterprise & Microservices',
    description: 'Microservices, Kafka/messaging, Redis caching, Docker, and CI/CD pipelines.',
    unitNumbers: [18],
  },
  {
    id: 'java_stage_p',
    code: 'Stage P',
    title: 'Observability & JVM Mastery',
    description: 'Metrics/tracing, JVM garbage collection & tuning, distributed systems, and production architecture.',
    unitNumbers: [19],
  },
];

const JAVA_UNIT_STAGE_MAP = new Map<number, CurriculumStage>();
for (const stage of JAVA_STAGES) {
  for (const u of stage.unitNumbers) {
    JAVA_UNIT_STAGE_MAP.set(u, stage);
  }
}

export function getJavaStageForUnit(unitNumber: number): CurriculumStage | undefined {
  return JAVA_UNIT_STAGE_MAP.get(unitNumber);
}
