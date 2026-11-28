import type { CurriculumStage } from '../python/stages';

export const TS_STAGES: CurriculumStage[] = [
  {
    id: 'ts_stage_a',
    code: 'Stage A',
    title: 'TypeScript Foundations',
    description: 'Static typing, JS vs TS, tsc compilation, tsconfig.json, type inference, and annotations.',
    unitNumbers: [1],
  },
  {
    id: 'ts_stage_b',
    code: 'Stage B',
    title: 'Core Types & Narrowing',
    description: 'Primitives, arrays, tuples, enums, any vs unknown, never/void, literal, union, and intersection types.',
    unitNumbers: [2],
  },
  {
    id: 'ts_stage_c',
    code: 'Stage C',
    title: 'Functions & Objects',
    description: 'Function signatures, optional/default/rest params, overloads, interfaces vs type aliases, readonly, and index signatures.',
    unitNumbers: [3],
  },
  {
    id: 'ts_stage_d',
    code: 'Stage D',
    title: 'Generics & Type Operators',
    description: 'Generic functions/classes, constraints, keyof, typeof, as const, satisfies, and type predicates.',
    unitNumbers: [4],
  },
  {
    id: 'ts_stage_e',
    code: 'Stage E',
    title: 'Advanced Type Manipulation',
    description: 'Conditional types, infer, mapped types, template literal types, and built-in utility types.',
    unitNumbers: [5],
  },
  {
    id: 'ts_stage_f',
    code: 'Stage F',
    title: 'Discriminated Unions & Guards',
    description: 'Exhaustive never checks, assertion functions, control-flow narrowing, and eliminating unsafe any.',
    unitNumbers: [6],
  },
  {
    id: 'ts_stage_g',
    code: 'Stage G',
    title: 'Object-Oriented TypeScript',
    description: 'Classes, access modifiers, inheritance, abstract classes, implements, composition, and dependency injection.',
    unitNumbers: [7],
  },
  {
    id: 'ts_stage_h',
    code: 'Stage H',
    title: 'Modules, Declarations & Builds',
    description: 'ESM & import type, .d.ts declarations, @types/*, strict compiler flags, and project references.',
    unitNumbers: [8],
  },
  {
    id: 'ts_stage_i',
    code: 'Stage I',
    title: 'Validation, Testing & Debugging',
    description: 'Result<T, E> error handling, Zod runtime schemas, Vitest typed tests, and compiler error debugging.',
    unitNumbers: [9],
  },
  {
    id: 'ts_stage_j',
    code: 'Stage J',
    title: 'Frontend TS: React',
    description: 'Typed props, useState/useReducer/useRef, DOM event types, typed Context, and generic components.',
    unitNumbers: [10],
  },
  {
    id: 'ts_stage_k',
    code: 'Stage K',
    title: 'Frontend TS: APIs & Next.js',
    description: 'Typed fetch contracts, forms, state stores, Next.js App Router & Server Actions, and component libraries.',
    unitNumbers: [11],
  },
  {
    id: 'ts_stage_l',
    code: 'Stage L',
    title: 'Backend TS: Node.js & Express',
    description: 'Typed Node.js env/FS, Express Request/Response, typed middleware, auth/RBAC, and error handlers.',
    unitNumbers: [12],
  },
  {
    id: 'ts_stage_m',
    code: 'Stage M',
    title: 'Backend TS: Databases & Prisma',
    description: 'Typed SQL, Prisma schema & generated types, GetPayload relations, repositories, and transactions.',
    unitNumbers: [13],
  },
  {
    id: 'ts_stage_n',
    code: 'Stage N',
    title: 'Advanced TS Engineering',
    description: 'Monorepos, OpenAPI contracts, legacy JS refactoring, CI/CD tsc checks, and production architecture.',
    unitNumbers: [14, 15, 16],
  },
];

const TS_UNIT_STAGE_MAP = new Map<number, CurriculumStage>();
for (const stage of TS_STAGES) {
  for (const u of stage.unitNumbers) {
    TS_UNIT_STAGE_MAP.set(u, stage);
  }
}

export function getTsStageForUnit(unitNumber: number): CurriculumStage | undefined {
  return TS_UNIT_STAGE_MAP.get(unitNumber);
}
