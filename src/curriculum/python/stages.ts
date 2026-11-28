export interface CurriculumStage {
  id: string;
  code: string;
  title: string;
  description: string;
  unitNumbers: number[];
}

export const PYTHON_STAGES: CurriculumStage[] = [
  {
    id: 'stage_a',
    code: 'Stage A',
    title: 'Absolute Foundations',
    description: 'How Python works, syntax, variables, data types, operators, and I/O.',
    unitNumbers: [1, 2, 3, 4],
  },
  {
    id: 'stage_b',
    code: 'Stage B',
    title: 'Control Flow',
    description: 'Boolean logic, conditionals, while/for loops, and loop control.',
    unitNumbers: [5, 6],
  },
  {
    id: 'stage_c',
    code: 'Stage C',
    title: 'Data Structures',
    description: 'Strings, lists, tuples, sets, dictionaries, and nested structures.',
    unitNumbers: [7, 8, 9, 10],
  },
  {
    id: 'stage_d',
    code: 'Stage D',
    title: 'Functions & Design',
    description: 'Functions, scope, debugging, file I/O, JSON, *args/**kwargs, and comprehensions.',
    unitNumbers: [11, 12, 13, 14, 15, 16],
  },
  {
    id: 'stage_e',
    code: 'Stage E',
    title: 'Intermediate Python',
    description: 'Modules, environments, exceptions, regex, iterators, and generators.',
    unitNumbers: [17, 18, 19, 23],
  },
  {
    id: 'stage_f',
    code: 'Stage F',
    title: 'Object-Oriented Programming',
    description: 'Classes, inheritance, polymorphism, composition, dunder methods, and dataclasses.',
    unitNumbers: [20, 21, 22],
  },
  {
    id: 'stage_g',
    code: 'Stage G',
    title: 'Advanced Python & Concurrency',
    description: 'Async/await, asyncio, threading, multiprocessing, and performance profiling.',
    unitNumbers: [28, 29],
  },
  {
    id: 'stage_h',
    code: 'Stage H',
    title: 'Professional Python Development',
    description: 'Testing with pytest, clean code, Git workflows, logging, mocking, patterns, and CI/CD.',
    unitNumbers: [24, 44],
  },
  {
    id: 'stage_i',
    code: 'Stage I',
    title: 'Backend Development',
    description: 'HTTP, REST APIs, FastAPI, Flask, JWT auth, RBAC, SQLAlchemy, PostgreSQL, and Docker.',
    unitNumbers: [25, 26, 27, 45],
  },
  {
    id: 'stage_j',
    code: 'Stage J',
    title: 'Data Science',
    description: 'NumPy, Pandas, data cleaning, GroupBy, statistics, Matplotlib, and EDA.',
    unitNumbers: [46],
  },
  {
    id: 'stage_k',
    code: 'Stage K',
    title: 'AI & Machine Learning',
    description: 'Linear algebra, calculus, probability, Scikit-Learn, trees, clustering, and deployment.',
    unitNumbers: [47, 48],
  },
  {
    id: 'stage_l',
    code: 'Stage L',
    title: 'Deep Learning & Modern AI',
    description: 'Neural networks, backprop, PyTorch, CNNs, RNNs, Transformers, LLMs, and RAG.',
    unitNumbers: [49, 50],
  },
  {
    id: 'stage_m',
    code: 'Stage M',
    title: 'Algorithms & Complexity',
    description: 'Problem-solving methodology, Big O, arrays, hashing, stacks, queues, and linked lists.',
    unitNumbers: [30, 31, 32, 33, 34, 35],
  },
  {
    id: 'stage_n',
    code: 'Stage N',
    title: 'Trees, Graphs & Patterns',
    description: 'Recursion, backtracking, binary search, sorting, trees, graphs, heaps, and DP.',
    unitNumbers: [36, 37, 38, 39, 40, 41],
  },
  {
    id: 'stage_o',
    code: 'Stage O',
    title: 'Capstones & Python Mastery',
    description: 'End-to-end production capstones, large-scale refactoring, and architectural mastery.',
    unitNumbers: [42, 43],
  },
];

const UNIT_STAGE_MAP = new Map<number, CurriculumStage>();
for (const stage of PYTHON_STAGES) {
  for (const u of stage.unitNumbers) {
    UNIT_STAGE_MAP.set(u, stage);
  }
}

export function getStageForUnit(unitNumber: number): CurriculumStage | undefined {
  return UNIT_STAGE_MAP.get(unitNumber);
}
