import { Project } from './projectsData';

function makeTsProject(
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
    whatYouAreBuilding: `${shortDescription} Engineered with strict TypeScript (\`strict: true\`), zero \`any\` escapes, and compile-time domain invariants.`,
    goal: `Master ${skills.slice(0, 3).join(', ')} by architecting ${title} in strict TypeScript.`,
    learningObjectives: [
      `Design strict-mode TypeScript interfaces, unions, and generics for ${title}.`,
      'Eliminate unsafe `any` and validate external boundaries with type guards.',
      'Verify both compile-time contracts (`tsc --noEmit`) and runtime behavior.'
    ],
    prerequisites:
      difficulty === 'beginner'
        ? ['TS Unit 1–3: Foundations, Core Types, Functions & Objects']
        : difficulty === 'intermediate'
        ? ['TS Unit 4–9: Generics, Utility Types, Unions & Zod Validation']
        : ['TS Unit 10–16: React/Next.js, Node/Express, Prisma, Monorepos & Clean Architecture'],
    requirements,
    suggestedArchitecture: architecture,
    milestones: [
      `1. Define strict domain types and discriminated unions for ${title}.`,
      '2. Implement core typed functions/classes with zero `any` usage.',
      '3. Add boundary validation, unit tests, and verify `tsc --noEmit` passes.'
    ],
    testRequirements,
    skills,
    topics,
    thinkingPoints: [
      'Which domain invariants can be enforced at compile time using discriminated unions or branded types?',
      'Where are the untrusted I/O boundaries that require runtime validation?'
    ],
    extensions: [
      'Add type-level unit tests using `@ts-expect-error` or `expectTypeOf`.',
      'Enable `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.'
    ],
    estimatedTime,
    language: 'typescript'
  };
}

export const TS_PROJECTS_DATA: Project[] = [
  // ================= BEGINNER (6) =================
  makeTsProject(
    'ts_proj_1', 'Type-Safe Scientific Calculator', 'beginner',
    'Discriminated-union expression evaluator and calculator returning Result<number, CalcError> with zero any.',
    ['Discriminated Unions', 'Result<T, E>', 'Exhaustive Switch'], ['Calculator', 'Narrowing', 'Strict Mode'], '40-55 mins',
    ['Model operations as a discriminated union (`add`, `sub`, `mul`, `div`).', 'Return `{ ok: true; value: number } | { ok: false; error: "DIV_ZERO" | "NAN" }`.', 'Enforce exhaustive handling with a `never` helper.'],
    ['types.ts — Operation union & Result<T, E>', 'calculator.ts — Pure evaluate()'],
    ['Verify division by zero returns `{ ok: false, error: "DIV_ZERO" }` and compiles in strict mode.']
  ),
  makeTsProject(
    'ts_proj_2', 'Typed Task Manager CLI / Engine', 'beginner',
    'Immutable task manager using ReadonlyArray, literal status unions, and Partial<Task> updates.',
    ['Interfaces', 'Readonly', 'Partial<T>'], ['Task Manager', 'Immutability', 'TypeScript'], '45-60 mins',
    ['Define `Task` with `readonly id: string` and status union `"todo" | "doing" | "done"`.', 'Implement `updateTask(tasks, id, patch: Partial<Omit<Task, "id">>)`.', 'Prevent mutating input arrays with `readonly Task[]`.'],
    ['models.ts — Task & TaskPatch types', 'store.ts — Pure CRUD functions'],
    ['Verify `id` cannot be overwritten via `patch` at compile time.']
  ),
  makeTsProject(
    'ts_proj_3', 'Strict Env & Config Loader', 'beginner',
    'Startup environment parser converting `Record<string, string | undefined>` into a frozen typed `AppConfig`.',
    ['Type Narrowing', 'Readonly<T>', 'Error Guards'], ['Configuration', 'Node.js', 'Validation'], '35-50 mins',
    ['Parse `PORT`, `NODE_ENV` (`"dev" | "test" | "prod"`), and `DATABASE_URL`.', 'Throw descriptive errors listing all missing keys.', 'Return `Readonly<AppConfig>` so downstream code cannot mutate config.'],
    ['env.ts — Schema & parser', 'env.test.ts — Boundary tests'],
    ['Verify invalid `PORT="abc"` throws and valid env returns strongly typed fields.']
  ),
  makeTsProject(
    'ts_proj_4', 'Typed Unit & Currency Converter', 'beginner',
    'Branded-type unit and currency converter preventing accidental mixing of `Cents` vs `Dollars` or `Km` vs `Miles`.',
    ['Branded Types', 'Literal Unions', 'Strict Arithmetic'], ['Branded Types', 'Domain Modeling'], '40-55 mins',
    ['Create `Brand<T, B>` for `Cents`, `USD`, `EUR`.', 'Convert floating-point dollars safely to integer `Cents`.', 'Reject `NaN` and `Infinity` at constructor boundaries.'],
    ['brands.ts — Nominal wrappers', 'convert.ts — Pure conversions'],
    ['Verify `tsc` rejects passing raw `number` where `Cents` is expected.']
  ),
  makeTsProject(
    'ts_proj_5', 'Typed Event Emitter Library', 'beginner',
    'Strongly typed pub/sub EventEmitter mapping event names to exact payload types via generics.',
    ['Generics', 'keyof T', 'Indexed Access T[K]'], ['Events', 'Generics', 'Library'], '45-65 mins',
    ['Define `TypedEmitter<Events extends Record<string, unknown>>`.', 'Type `on<K extends keyof Events>(event: K, fn: (payload: Events[K]) => void)`.', 'Support `off` and `emit` with compile-time payload checking.'],
    ['emitter.ts — Generic TypedEmitter<E>'],
    ['Verify `emit("login", { userId: "1" })` compiles while wrong payload types fail `tsc`.']
  ),
  makeTsProject(
    'ts_proj_6', 'Typed In-Memory Cache with TTL', 'beginner',
    'Generic `TtlCache<K, V>` supporting expiration timestamps, hit/miss stats, and `Map`-backed storage.',
    ['Generic Classes', 'Access Modifiers', 'Readonly Stats'], ['Caching', 'Generics', 'OOP'], '45-60 mins',
    ['Implement `set(key: K, val: V, ttlMs: number)` and `get(key: K): V | undefined`.', 'Use `private` storage and expose `readonly` stats.', 'Cleanly prune expired entries on read.'],
    ['ttlCache.ts — Generic class'],
    ['Verify expired keys return `undefined` and increment `misses` counter.']
  ),

  // ================= INTERMEDIATE (9) =================
  makeTsProject(
    'ts_proj_7', 'Generic Data Utilities Library', 'intermediate',
    'Zero-dependency typed collection toolkit (`groupBy`, `chunk`, `partition`, `pick`, `omit`, `pipe`) with full type inference.',
    ['Generics', 'Type Predicates', 'Overloads'], ['Utilities', 'Generics', 'Library'], '70-95 mins',
    ['Implement `pick<T, K extends keyof T>` and `omit<T, K extends keyof T>`.', 'Implement `compact<T>` using type predicate `(x): x is T`.', 'Implement overloaded `pipe` preserving chained return types.'],
    ['array.ts', 'object.ts', 'pipe.ts', 'index.ts'],
    ['Verify all utilities pass `tsc --strict` with zero `any` in public signatures.']
  ),
  makeTsProject(
    'ts_proj_8', 'Typed HTTP & Fetch API Client', 'intermediate',
    'Contract-driven HTTP client using endpoint maps, `AbortController` timeouts, and runtime response guards.',
    ['Mapped Types', 'Discriminated Unions', 'Async/Await'], ['API Client', 'Fetch', 'Contracts'], '75-100 mins',
    ['Parameterize client by `Endpoints` contract map.', 'Return `ApiResult<Res>` discriminated union.', 'Support per-request timeout via `AbortController`.'],
    ['contracts.ts', 'client.ts', 'errors.ts'],
    ['Verify calling an unknown route or wrong body fails `tsc` at compile time.']
  ),
  makeTsProject(
    'ts_proj_9', 'React + TypeScript Analytics Dashboard', 'intermediate',
    'Typed React dashboard with generic `<DataTable<T>>`, typed filter hooks, and discriminated-union async state.',
    ['React TS', 'Generic Components', 'Typed Hooks'], ['React', 'Dashboard', 'Frontend'], '85-115 mins',
    ['Build generic `<DataTable<T>>` with `Column<T>` (`key: keyof T`).', 'Use `useReducer` with discriminated union actions.', 'Handle loading/ready/error states exhaustively.'],
    ['types.ts', 'DataTable.tsx', 'useMetrics.ts', 'Dashboard.tsx'],
    ['Verify sorting works for numeric and string columns without `any`.']
  ),
  makeTsProject(
    'ts_proj_10', 'Typed UI Component Library', 'intermediate',
    'Accessible React + TS component kit (`Button`, `Input`, `Modal`, `Badge`) with `ComponentPropsWithoutRef` & mutually exclusive props.',
    ['Polymorphic Props', 'WAI-ARIA', 'Design Tokens'], ['Component Library', 'React TS', 'UI'], '80-110 mins',
    ['Extend native HTML attributes via `React.ComponentPropsWithoutRef`.', 'Enforce mutually exclusive `href` vs `onClick` via `never`.', 'Export `.d.ts` declarations cleanly.'],
    ['Button.tsx', 'Input.tsx', 'Modal.tsx', 'index.ts'],
    ['Verify `disabled` buttons block click handlers and ARIA props are typed.']
  ),
  makeTsProject(
    'ts_proj_11', 'Reusable Typed Form Validation Library', 'intermediate',
    'Schema-driven form hook & validator returning `FormErrors<T>` (`Partial<Record<keyof T, string>>`) and dirty/touched state.',
    ['Mapped Types', 'Record<keyof T, V>', 'Generics'], ['Forms', 'Validation', 'Library'], '75-105 mins',
    ['Support field-level and cross-field validators.', 'Keep error keys synchronized with `keyof TValues`.', 'Prevent submission when `hasErrors(errors)` is true.'],
    ['types.ts', 'validators.ts', 'useForm.ts'],
    ['Verify renaming a form field immediately flags stale validator keys in `tsc`.']
  ),
  makeTsProject(
    'ts_proj_12', 'Typed Reactive State Management Library', 'intermediate',
    'Lightweight Zustand/Redux-inspired typed store with selectors, middleware hooks, and immutable patch updates.',
    ['Generics', 'Selectors', 'Immutability'], ['State Management', 'Architecture', 'Library'], '75-100 mins',
    ['Implement `createStore<S>(initializer)` with `getState`, `setState`, and `subscribe`.', 'Support derived `select<R>(fn: (s: S) => R): R`.', 'Ensure `setState` accepts partial state or updater callback.'],
    ['store.ts', 'middleware.ts', 'store.test.ts'],
    ['Verify subscribers only fire when state changes and selectors infer `R`.']
  ),
  makeTsProject(
    'ts_proj_13', 'Runtime Schema Validator (Mini-Zod)', 'intermediate',
    'Composable runtime validator (`v.string()`, `v.number()`, `v.object({...})`) with static `Infer<typeof schema>` type extraction.',
    ['Conditional Types', 'infer', 'Type Guards'], ['Validation', 'Type Inference', 'Library'], '90-120 mins',
    ['Implement `Parser<T>` returning `{ ok: true; data: T } | { ok: false; issues: string[] }`.', 'Implement `Infer<P>` using `P extends Parser<infer T> ? T : never`.', 'Support nested object and array schemas.'],
    ['core.ts', 'primitives.ts', 'object.ts'],
    ['Verify malformed runtime payloads return structured issues and valid ones narrow to `T`.']
  ),
  makeTsProject(
    'ts_proj_14', 'Typed Authentication & RBAC System', 'intermediate',
    'Full auth & permission engine with typed JWT claims, Express request augmentation, and `Record<Role, Perm[]>` RBAC.',
    ['Module Augmentation', 'RBAC', 'Type Guards'], ['Authentication', 'Security', 'Backend'], '80-110 mins',
    ['Validate decoded JWT claims from `unknown` before trusting.', 'Enforce role permissions via exhaustive `Record<Role, readonly Perm[]>`.', 'Redact `Authorization` and `Cookie` headers in logs.'],
    ['claims.ts', 'rbac.ts', 'middleware.ts'],
    ['Verify forged or expired claim shapes return `null` and never throw uncaught errors.']
  ),
  makeTsProject(
    'ts_proj_15', 'Legacy JS-to-TS Refactoring Suite', 'intermediate',
    'Migrate a multi-file untyped JavaScript invoicing & cart module to strict TypeScript with zero `any` and full tests.',
    ['Eliminating any', 'Strict Null Checks', 'Refactoring'], ['Migration', 'Refactoring', 'Strict TS'], '70-95 mins',
    ['Replace all `any` parameters and returns with explicit interfaces/unions.', 'Handle `null`/`undefined` and empty array edge cases.', 'Pass `tsc --strict --noImplicitAny`.'],
    ['invoice.ts', 'discount.ts', 'invoice.test.ts'],
    ['Verify refactored module compiles under `strict: true` and passes edge-case tests.']
  ),

  // ================= ADVANCED (9) =================
  makeTsProject(
    'ts_proj_16', 'Type-Safe Database & Repository Layer (Prisma/SQL)', 'advanced',
    'Typed PostgreSQL/Prisma repository layer with cursor pagination, DTO mapping, and transactional unit-of-work.',
    ['Prisma Types', 'Cursor Pagination', 'Transactions'], ['Database', 'PostgreSQL', 'Backend'], '110-145 mins',
    ['Separate snake_case DB row types from camelCase domain DTOs.', 'Implement generic `sliceCursorPage<T extends { id: string }>` (`limit + 1`).', 'Enforce optimistic concurrency with `version` checks.'],
    ['schema.prisma', 'mappers.ts', 'repo.ts', 'tx.ts'],
    ['Verify concurrent stale version updates return `null`/409 instead of overwriting.']
  ),
  makeTsProject(
    'ts_proj_17', 'Typed API SDK Generator & Client', 'advanced',
    'Full-featured TypeScript REST SDK with typed path params, query serialization, retries with backoff, and idempotency keys.',
    ['Template Literals', 'Generics', 'Error Hierarchy'], ['SDK', 'API Contracts', 'TypeScript'], '110-140 mins',
    ['Extract `:param` names from route template literal types.', 'Support automatic `Idempotency-Key` headers on POST mutations.', 'Map HTTP 4xx/5xx responses to typed `SdkError` subclasses.'],
    ['routeTypes.ts', 'sdk.ts', 'retry.ts'],
    ['Verify missing route params fail `tsc` and transient 503s retry with bounded backoff.']
  ),
  makeTsProject(
    'ts_proj_18', 'Full-Stack Task Management Application', 'advanced',
    'End-to-end Next.js / Express + TypeScript task app sharing `@app/contracts` across React UI, Server Actions, and DB.',
    ['Next.js TS', 'Shared Contracts', 'Optimistic UI'], ['Full-Stack', 'Monorepo', 'TypeScript'], '130-165 mins',
    ['Share Zod schemas & DTOs in a contracts module.', 'Implement optimistic mutations with snapshot rollback.', 'Enforce workspace-level RBAC on every API route.'],
    ['packages/contracts', 'apps/api', 'apps/web'],
    ['Verify cross-workspace access is blocked and contract changes break CI `tsc` if misaligned.']
  ),
  makeTsProject(
    'ts_proj_19', 'tRPC-Style End-to-End Typed RPC Framework', 'advanced',
    'Build a miniature type-safe RPC router where server procedures infer client call signatures via `import type`.',
    ['Infer', 'Mapped Types', 'import type'], ['RPC', 'End-to-End Types', 'Architecture'], '110-145 mins',
    ['Implement `procedure.input(validator).query(handler)`.', 'Infer client `router.proc(input)` types from `typeof appRouter`.', 'Ensure zero server code leaks into client bundles.'],
    ['server/router.ts', 'client/proxy.ts', 'shared/types.ts'],
    ['Verify invalid procedure inputs fail both `tsc` and runtime validation.']
  ),
  makeTsProject(
    'ts_proj_20', 'Clean Architecture Order & Payment Service', 'advanced',
    'Hexagonal TypeScript backend separating pure domain entities, use cases, and swappable Postgres/Stripe adapters.',
    ['Clean Architecture', 'DI', 'Idempotent Webhooks'], ['Backend', 'Payments', 'Patterns'], '120-155 mins',
    ['Keep domain layer free of Express/SQL imports.', 'Verify webhook signatures with constant-time comparison.', 'Deduplicate webhook event IDs idempotently.'],
    ['domain/', 'application/', 'infrastructure/'],
    ['Verify domain use cases run in milliseconds with in-memory port fakes.']
  ),
  makeTsProject(
    'ts_proj_21', 'Typed Real-Time WebSocket Collaboration Hub', 'advanced',
    'Typed bidirectional WebSocket protocol with discriminated message unions, room presence TTL, and reconnect backoff.',
    ['WebSockets', 'Discriminated Unions', 'Presence'], ['Real-Time', 'Protocol', 'TypeScript'], '115-150 mins',
    ['Define `ClientEvent | ServerEvent` discriminated unions.', 'Validate incoming JSON frames against `unknown` before dispatch.', 'Prune stale presence entries with TTL sweep.'],
    ['protocol.ts', 'hub.ts', 'client.ts'],
    ['Verify malformed frames are safely ignored and stale presence is pruned.']
  ),
  makeTsProject(
    'ts_proj_22', 'Type-Safe Feature Flag & Rollout Engine', 'advanced',
    'Deterministic percentage rollout and tenant allowlist engine with strongly typed flag registry.',
    ['Hashing', 'Generics', 'Record<FlagKey, Config>'], ['SaaS', 'Feature Flags', 'TypeScript'], '95-125 mins',
    ['Type-check flag names against a central `FlagRegistry` interface.', 'Hash `(userId + flagName) % 100` deterministically.', 'Support typed boolean and multivariate flags.'],
    ['registry.ts', 'evaluator.ts', 'evaluator.test.ts'],
    ['Verify unknown flag keys fail `tsc` and user buckets remain deterministic.']
  ),
  makeTsProject(
    'ts_proj_23', 'OpenAPI-Driven Multi-Service Client & Mock Server', 'advanced',
    'Schema-first TypeScript tooling parsing OpenAPI path specs into typed route matchers, validators, and mock handlers.',
    ['OpenAPI', 'Codegen', 'Route Matching'], ['OpenAPI', 'Contracts', 'Tooling'], '105-140 mins',
    ['Extract operationIds and path params from OpenAPI JSON.', 'Detect breaking field removals between spec versions.', 'Generate typed mock handlers for frontend integration tests.'],
    ['specParser.ts', 'diffChecker.ts', 'mockServer.ts'],
    ['Verify breaking schema removals are flagged and path params extract accurately.']
  ),
  makeTsProject(
    'ts_proj_24', 'Full-Stack Multi-Tenant SaaS Architecture', 'advanced',
    'Production blueprint combining strict monorepo project references, Zod boundaries, Prisma RBAC, structured logs, and CI gates.',
    ['Monorepo', 'Security', 'Observability', 'CI/CD'], ['SaaS', 'Architecture', 'Mastery'], '140-180 mins',
    ['Wire `tsc -b` project references across `contracts`, `api`, and `web`.', 'Enforce branded `SafeHtml` and `TenantId` boundaries.', 'Emit structured JSON logs with secret redaction and readiness checks.'],
    ['packages/contracts', 'packages/observability', 'apps/api', 'apps/web'],
    ['Verify CI gate blocks merge on any `tsc --noEmit`, lint, or coverage failure.']
  )
];
