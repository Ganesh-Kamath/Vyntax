/**
 * Units 11–36:
 * - Units 11–14: React (Components/JSX/Props, State/Hooks/useEffect, Context/Routing/Forms, Performance/Architecture)
 * - Units 15–18: Modern Frontend (Next.js SSR/SSG/RSC, Design Systems & a11y, Testing, Production Optimization)
 * - Units 19–24: Backend JavaScript (Node.js Runtime, Express REST & Middleware, Auth/JWT/RBAC, Uploads/WebSockets/Security)
 * - Units 25–30: Databases & Full Stack (SQL & PostgreSQL, MongoDB, Database Design & Relations, Prisma ORM, Full-Stack CRUD, API Security)
 * - Units 31–36: Professional Web Dev (Clean Architecture, Design Patterns, Unit/Integration/E2E Testing, XSS/CSRF/CORS, CI/CD & Docker, Monitoring & Prod Debugging)
 */
const UNIT_SPECS_3 = [
  {
    unitNum: 11, title: 'React Fundamentals: JSX, Components & Props',
    lessons: [
      { id: '11.1', title: 'Components, JSX & Expressions', slug: 'react_components_jsx', concept: 'react_jsx',
        code1: 'const Card = ({ title }) => `<div class="card"><h2>${title}</h2></div>`;\nconsole.log(Card({ title: "React" }));', out1: '<div class="card"><h2>React</h2></div>',
        code2: 'const items = ["JSX", "Props"].map((t, i) => `${i}:${t}`);\nconsole.log(items.join(","));', out2: '0:JSX,1:Props',
        mcq: ['In JSX, why do we write `className` instead of `class`?', ['`class` is a reserved keyword in JavaScript', 'CSS forbids `class`', 'React doesn\'t support CSS classes', 'HTML5 removed `class`'], '`class` is a reserved keyword in JavaScript'],
        blank: ['Every React component name must start with a ___ letter so JSX distinguishes it from HTML tags.', 'capital'],
        fix: ['Fix `Badge({ label, variant = "neutral" })` so `variant` defaults cleanly.', 'function Badge({ label, variant }) {\n  return `[${variant}] ${label}`;\n}\n', 'function Badge({ label, variant = "neutral" }) {\n  return `[${variant}] ${label}`;\n}\n', 'assert(Badge({ label: "New" }) === "[neutral] New");'],
        write: ['Write `renderUserList(users)` mapping `{ id, name }` to `<li>...</li>` strings.', 'function renderUserList(users) {\n  \n}\n', 'function renderUserList(users) {\n  return users.map(u => `<li key="${u.id}">${u.name}</li>`).join("");\n}\n', 'assert(renderUserList([{ id: 1, name: "Ada" }]).includes("Ada"));']
      },
      { id: '11.2', title: 'Conditional Rendering & List Keys', slug: 'react_keys_conditional', concept: 'react_keys',
        code1: 'const isLoading = false;\nconsole.log(isLoading ? "Spinner" : "Content");', out1: 'Content',
        code2: 'const count = 0;\nconsole.log(count > 0 ? `${count} items` : "Empty");', out2: 'Empty',
        mcq: ['Why is using array `index` as a React `key` problematic for dynamic/reorderable lists?', ['Reordering or deleting items shifts indices, causing React to mismatch component state', 'Index keys throw SyntaxError', 'Arrays have no indices', 'Keys must be numbers'], 'Reordering or deleting items shifts indices, causing React to mismatch component state'],
        blank: ['In `{count && <List />}`, if `count` is `0`, React renders `___` instead of nothing!', '0'],
        fix: ['Fix `renderCount(count)` so `0` returns `null` instead of `"0"`.', 'function renderCount(count) {\n  return count && `${count} items`;\n}\n', 'function renderCount(count) {\n  return count > 0 ? `${count} items` : null;\n}\n', 'assert(renderCount(0) === null && renderCount(3) === "3 items");'],
        write: ['Write `hasDuplicateKeys(items)` returning `true` if any two items share the same `.id`.', 'function hasDuplicateKeys(items) {\n  \n}\n', 'function hasDuplicateKeys(items) {\n  return new Set(items.map(i => i.id)).size !== items.length;\n}\n', 'assert(hasDuplicateKeys([{ id: 1 }, { id: 1 }]) === true && hasDuplicateKeys([{ id: 1 }, { id: 2 }]) === false);']
      },
      { id: '11.3', title: 'Props, Children & Composition', slug: 'react_props_composition', concept: 'react_props',
        code1: 'const Button = ({ children, disabled = false }) => ({ children, disabled });\nconsole.log(Button({ children: "Save" }).disabled);', out1: 'false',
        code2: 'const props = { id: "b1", type: "submit" };\nconsole.log({ ...props, disabled: true }.type);', out2: 'submit',
        mcq: ['In React, are `props` mutable or read-only inside a child component?', ['Read-only (immutable); a component must never mutate its own props', 'Mutable anytime', 'Only strings are immutable', 'Only arrays are immutable'], 'Read-only (immutable); a component must never mutate its own props'],
        blank: ['Pass nested JSX content into a wrapper component via the `___` prop.', 'children'],
        fix: ['Fix `withDefaults(props)` so it does not mutate `props`.', 'function withDefaults(props) {\n  props.size = props.size || "md";\n  return props;\n}\n', 'function withDefaults(props) {\n  return { size: "md", ...props };\n}\n', 'const p = { label: "OK" }; const r = withDefaults(p); assert(p.size === undefined && r.size === "md");'],
        write: ['Write `mergeClassNames(...classes)` joining truthy class strings with `" "`.', 'function mergeClassNames(...classes) {\n  \n}\n', 'function mergeClassNames(...classes) {\n  return classes.filter(Boolean).join(" ");\n}\n', 'assert(mergeClassNames("btn", false && "active", "primary") === "btn primary");']
      },
      { id: '11.4', title: 'React State (useState) & Immutability', slug: 'react_usestate_immutability', concept: 'react_state',
        code1: 'const todos = [{ id: 1, done: false }];\nconst next = todos.map(t => t.id === 1 ? { ...t, done: true } : t);\nconsole.log(todos[0].done, next[0].done);', out1: 'false true',
        code2: 'let n = 0;\nconst updater = prev => prev + 1;\nconsole.log(updater(updater(n)));', out2: '2',
        mcq: ['Why must React state arrays/objects be updated immutably (new reference) instead of `.push()` in place?', ['React compares object references (`Object.is`); mutating in place skips re-renders', 'JavaScript arrays are frozen', '`.push()` deletes items', 'State only holds strings'], 'React compares object references (`Object.is`); mutating in place skips re-renders'],
        blank: ['Use functional state updates `setCount(___ => prev + 1)` when new state depends on previous state.', 'prev'],
        fix: ['Fix `addTodo(todos, item)` so it returns a new array without mutating `todos`.', 'function addTodo(todos, item) {\n  todos.push(item);\n  return todos;\n}\n', 'function addTodo(todos, item) {\n  return [...todos, item];\n}\n', 'const a = [1]; const b = addTodo(a, 2); assert(a.length === 1 && b.length === 2);'],
        write: ['Write `removeTodoById(todos, id)` returning a new array excluding `id`.', 'function removeTodoById(todos, id) {\n  \n}\n', 'function removeTodoById(todos, id) {\n  return todos.filter(t => t.id !== id);\n}\n', 'assert(removeTodoById([{ id: 1 }, { id: 2 }], 1).length === 1);']
      },
      { id: '11.5', title: 'useEffect, Side Effects & Cleanup', slug: 'react_useeffect_cleanup', concept: 'react_useeffect',
        code1: 'const deps = ["userId"];\nconsole.log(deps.includes("userId"));', out1: 'true',
        code2: 'let cleaned = false;\nconst cleanup = () => { cleaned = true; };\ncleanup();\nconsole.log(cleaned);', out2: 'true',
        mcq: ['What does passing an empty dependency array `[]` to `useEffect(fn, [])` mean?', ['Run the effect once after initial mount, and run its cleanup on unmount', 'Run on every render', 'Never run', 'Run only on click'], 'Run the effect once after initial mount, and run its cleanup on unmount'],
        blank: ['Prevent stale fetch responses from overwriting newer ones in `useEffect` using a boolean flag or `___Controller`.', 'Abort'],
        fix: ['Fix `createEffectRunner()` so cleanup runs before the next effect.', 'function createEffectRunner() {\n  return { run(fn) { return fn(); } };\n}\n', 'function createEffectRunner() {\n  let cleanup = null;\n  return { run(fn) { if (cleanup) cleanup(); cleanup = fn() || null; } };\n}\n', 'let log = []; const r = createEffectRunner(); r.run(() => () => log.push("clean")); r.run(() => {}); assert(log[0] === "clean");'],
        write: ['Write `depsChanged(prevDeps, nextDeps)` returning `true` if lengths differ or any element fails `Object.is`.', 'function depsChanged(prevDeps, nextDeps) {\n  \n}\n', 'function depsChanged(prevDeps, nextDeps) {\n  if (!prevDeps || prevDeps.length !== nextDeps.length) return true;\n  return prevDeps.some((d, i) => !Object.is(d, nextDeps[i]));\n}\n', 'assert(depsChanged([1, "a"], [1, "a"]) === false && depsChanged([1, "a"], [1, "b"]) === true);']
      }
    ]
  },
  {
    unitNum: 12, title: 'React Context, Routing, Forms & Performance',
    lessons: [
      { id: '12.1', title: 'Context API & Avoiding Prop Drilling', slug: 'react_context_api', concept: 'react_context',
        code1: 'const ThemeCtx = { defaultValue: "light" };\nconsole.log(ThemeCtx.defaultValue);', out1: 'light',
        code2: 'const useSafeCtx = val => { if (!val) throw new Error("Missing Provider"); return val; };\nconsole.log(useSafeCtx("ok"));', out2: 'ok',
        mcq: ['What problem does React Context solve?', ['Sharing global/tree-wide state (auth, theme, locale) without prop drilling through every intermediate component', 'Replacing CSS', 'Making SQL queries', 'Compiling JSX'], 'Sharing global/tree-wide state (auth, theme, locale) without prop drilling through every intermediate component'],
        blank: ['Read a Context value inside a function component using `use___(MyContext)`.', 'Context'],
        fix: ['Fix `readContext(val)` so `null` throws `"Must be used inside Provider"`.', 'function readContext(val) {\n  return val;\n}\n', 'function readContext(val) {\n  if (val == null) throw new Error("Must be used inside Provider");\n  return val;\n}\n', 'let err = false; try { readContext(null); } catch { err = true; } assert(err);'],
        write: ['Write `splitContextValue(state, dispatch)` returning `{ state, dispatch }`.', 'function splitContextValue(state, dispatch) {\n  \n}\n', 'function splitContextValue(state, dispatch) {\n  return { state, dispatch };\n}\n', 'assert(splitContextValue(1, "d").state === 1);']
      },
      { id: '12.2', title: 'Client-Side Routing & Dynamic Params', slug: 'react_client_routing', concept: 'react_routing',
        code1: 'const match = "/users/42".match(/^\\/users\\/(\\d+)$/);\nconsole.log(match[1]);', out1: '42',
        code2: 'const routes = new Map([["/", "Home"], ["/about", "About"]]);\nconsole.log(routes.get("/about"));', out2: 'About',
        mcq: ['Why does a Single-Page App (SPA) server need a fallback rewrite to `index.html` for unknown paths?', ['So refreshing `/dashboard/settings` loads the SPA bundle and lets the client router render the route instead of 404ing', 'HTML requires 404s', 'CSS won\'t load otherwise', 'Browsers block `/dashboard`'], 'So refreshing `/dashboard/settings` loads the SPA bundle and lets the client router render the route instead of 404ing'],
        blank: ['Extract dynamic route parameters like `:id` in React Router using `use___()`.', 'Params'],
        fix: ['Fix `matchRoute(pattern, path)` for `/users/:id` so `/users/99` returns `{ id: "99" }`.', 'function matchRoute(pattern, path) {\n  return pattern === path ? {} : null;\n}\n', 'function matchRoute(pattern, path) {\n  const pParts = pattern.split("/"), aParts = path.split("/");\n  if (pParts.length !== aParts.length) return null;\n  const params = {};\n  for (let i = 0; i < pParts.length; i++) {\n    if (pParts[i].startsWith(":")) params[pParts[i].slice(1)] = aParts[i];\n    else if (pParts[i] !== aParts[i]) return null;\n  }\n  return params;\n}\n', 'assert(JSON.stringify(matchRoute("/users/:id", "/users/99")) === \'{"id":"99"}\');'],
        write: ['Write `isProtectedRoute(path, publicPaths)` returning `true` if `path` is not in `publicPaths`.', 'function isProtectedRoute(path, publicPaths) {\n  \n}\n', 'function isProtectedRoute(path, publicPaths) {\n  return !publicPaths.includes(path);\n}\n', 'assert(isProtectedRoute("/app", ["/", "/login"]) === true && isProtectedRoute("/login", ["/", "/login"]) === false);']
      },
      { id: '12.3', title: 'Controlled Forms & Custom Hooks', slug: 'react_forms_custom_hooks', concept: 'react_custom_hooks',
        code1: 'const form = { email: "a@b.com", dirty: true };\nconsole.log(form.dirty);', out1: 'true',
        code2: 'const hookName = "useDebounce";\nconsole.log(hookName.startsWith("use"));', out2: 'true',
        mcq: ['What naming convention is required for React custom hooks so the Rules of Hooks linter checks them?', ['Start with `use` (e.g., `useAuth`, `useLocalStorage`)', 'Start with `with`', 'End with `Hook`', 'All uppercase'], 'Start with `use` (e.g., `useAuth`, `useLocalStorage`)'],
        blank: ['In a controlled `<input>`, React state drives `value` and updates via `on___`.', 'Change'],
        fix: ['Fix `updateField(formState, name, value)` immutably.', 'function updateField(formState, name, value) {\n  formState[name] = value;\n  return formState;\n}\n', 'function updateField(formState, name, value) {\n  return { ...formState, [name]: value };\n}\n', 'const f = { a: "1" }; const f2 = updateField(f, "a", "2"); assert(f.a === "1" && f2.a === "2");'],
        write: ['Write `createReducer(handlers)` returning `(state, action) => handlers[action.type] ? handlers[action.type](state, action) : state`.', 'function createReducer(handlers) {\n  \n}\n', 'function createReducer(handlers) {\n  return (state, action) => handlers[action.type] ? handlers[action.type](state, action) : state;\n}\n', 'const r = createReducer({ inc: s => s + 1 }); assert(r(5, { type: "inc" }) === 6 && r(5, { type: "x" }) === 5);']
      },
      { id: '12.4', title: 'React Performance: useMemo, useCallback & Code Splitting', slug: 'react_performance_memo', concept: 'react_performance',
        code1: 'const list = [1, 2, 3, 4];\nconst filtered = list.filter(x => x > 2);\nconsole.log(filtered.length);', out1: '2',
        code2: 'const lazyRoute = () => Promise.resolve("Dashboard");\nconsole.log(typeof lazyRoute);', out2: 'function',
        mcq: ['When should you use `React.lazy(() => import("./HeavyChart"))`?', ['To code-split large non-critical components so initial bundle size stays small', 'For every `<button>`', 'To replace `useState`', 'To disable CSS'], 'To code-split large non-critical components so initial bundle size stays small'],
        blank: ['Memoize an expensive derived calculation between renders with `use___`.', 'Memo'],
        fix: ['Fix `shouldComponentUpdate(prevProps, nextProps)` using shallow key comparison.', 'function shouldComponentUpdate(prevProps, nextProps) {\n  return true;\n}\n', 'function shouldComponentUpdate(prevProps, nextProps) {\n  const keysA = Object.keys(prevProps), keysB = Object.keys(nextProps);\n  if (keysA.length !== keysB.length) return true;\n  return keysA.some(k => !Object.is(prevProps[k], nextProps[k]));\n}\n', 'assert(shouldComponentUpdate({ a: 1 }, { a: 1 }) === false && shouldComponentUpdate({ a: 1 }, { a: 2 }) === true);'],
        write: ['Write `chunkArray(items, size)` splitting `items` into subarrays of length `size` (for virtualized rendering).', 'function chunkArray(items, size) {\n  \n}\n', 'function chunkArray(items, size) {\n  const out = [];\n  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));\n  return out;\n}\n', 'assert(JSON.stringify(chunkArray([1, 2, 3, 4, 5], 2)) === "[[1,2],[3,4],[5]]");']
      },
      { id: '12.5', title: 'State Management Architecture', slug: 'react_state_architecture', concept: 'react_state_mgmt',
        code1: 'const action = { type: "CART_ADD", payload: { id: 1 } };\nconsole.log(action.type);', out1: 'CART_ADD',
        code2: 'const status = "idle";\nconsole.log(["idle", "loading", "success", "error"].includes(status));', out2: 'true',
        mcq: ['Why model async UI states as a discriminated union (`idle | loading | success | error`) instead of separate booleans?', ['Prevents impossible states like `isLoading === true && hasError === true` simultaneously', 'Booleans are deprecated in JS', 'Uses less disk space', 'CSS requires strings'], 'Prevents impossible states like `isLoading === true && hasError === true` simultaneously'],
        blank: ['Derived values (like `cartTotal` from `cartItems`) should be computed during render, NOT stored as redundant `___`.', 'state'],
        fix: ['Fix `cartReducer(state, action)` so `"CLEAR"` resets `items` to `[]`.', 'function cartReducer(state, action) {\n  if (action.type === "ADD") return { items: [...state.items, action.item] };\n  return state;\n}\n', 'function cartReducer(state, action) {\n  if (action.type === "ADD") return { items: [...state.items, action.item] };\n  if (action.type === "CLEAR") return { items: [] };\n  return state;\n}\n', 'assert(cartReducer({ items: [1] }, { type: "CLEAR" }).items.length === 0);'],
        write: ['Write `selectCartTotal(items)` computing `sum(item.price * item.qty)` rounded to 2 decimals.', 'function selectCartTotal(items) {\n  \n}\n', 'function selectCartTotal(items) {\n  return Number(items.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2));\n}\n', 'assert(selectCartTotal([{ price: 10.5, qty: 2 }, { price: 3, qty: 1 }]) === 24);']
      }
    ]
  },
  {
    unitNum: 13, title: 'Modern Frontend Engineering: Next.js, Design Systems & Testing',
    lessons: [
      { id: '13.1', title: 'Next.js: SSR, SSG & Server Components', slug: 'nextjs_ssr_ssg_rsc', concept: 'nextjs_rendering',
        code1: 'const strategies = { blog: "SSG", dashboard: "SSR", chart: "CSR" };\nconsole.log(strategies.blog);', out1: 'SSG',
        code2: 'const directive = "\'use client\'";\nconsole.log(directive.includes("client"));', out2: 'true',
        mcq: ['What is the key advantage of React Server Components (RSC) in Next.js?', ['They run on the server and ship zero component JavaScript to the client browser', 'They run in a CSS file', 'They disable HTML', 'They require jQuery'], 'They run on the server and ship zero component JavaScript to the client browser'],
        blank: ['Mark a Next.js App Router component as interactive (using `useState`/`onClick`) by adding `"use ___"` at line 1.', 'client'],
        fix: ['Fix `chooseRenderMode(isPersonalized, changesOften)` returning `"SSR"`, `"ISR"`, or `"SSG"`.', 'function chooseRenderMode(isPersonalized, changesOften) {\n  return "SSG";\n}\n', 'function chooseRenderMode(isPersonalized, changesOften) {\n  if (isPersonalized) return "SSR";\n  if (changesOften) return "ISR";\n  return "SSG";\n}\n', 'assert(chooseRenderMode(true, false) === "SSR" && chooseRenderMode(false, false) === "SSG");'],
        write: ['Write `buildMetadata(title, desc)` returning `{ title: `${title} | Vyntax`, description: desc }`.', 'function buildMetadata(title, desc) {\n  \n}\n', 'function buildMetadata(title, desc) {\n  return { title: `${title} | Vyntax`, description: desc };\n}\n', 'assert(buildMetadata("Docs", "Learn").title === "Docs | Vyntax");']
      },
      { id: '13.2', title: 'Design Systems & Component Libraries', slug: 'design_systems_components', concept: 'design_systems',
        code1: 'const tokens = { space: { sm: "8px", md: "16px", lg: "24px" } };\nconsole.log(tokens.space.md);', out1: '16px',
        code2: 'const variants = { primary: "bg-brand", ghost: "bg-transparent" };\nconsole.log(variants.primary);', out2: 'bg-brand',
        mcq: ['What is a Design Token in a frontend design system?', ['A named semantic variable (e.g. `--color-bg-surface`, `--radius-md`) shared across CSS and components', 'A JWT auth token', 'An npm API key', 'A SQL primary key'], 'A named semantic variable (e.g. `--color-bg-surface`, `--radius-md`) shared across CSS and components'],
        blank: ['Semantic tokens like `--text-primary` adapt cleanly between light and ___ themes.', 'dark'],
        fix: ['Fix `getVariantClass(variant, map)` so unknown variants fall back to `map.primary`.', 'function getVariantClass(variant, map) {\n  return map[variant];\n}\n', 'function getVariantClass(variant, map) {\n  return map[variant] ?? map.primary;\n}\n', 'assert(getVariantClass("unknown", { primary: "p" }) === "p");'],
        write: ['Write `toCssVars(tokens)` converting `{ brandPrimary: "#00F5D4" }` into `{ "--brandPrimary": "#00F5D4" }`.', 'function toCssVars(tokens) {\n  \n}\n', 'function toCssVars(tokens) {\n  return Object.fromEntries(Object.entries(tokens).map(([k, v]) => [`--${k}`, v]));\n}\n', 'assert(toCssVars({ accent: "#fff" })["--accent"] === "#fff");']
      },
      { id: '13.3', title: 'Frontend Testing: Unit, Component & E2E', slug: 'frontend_testing_e2e', concept: 'frontend_testing',
        code1: 'const assertEq = (a, b) => { if (a !== b) throw new Error(`${a} !== ${b}`); };\nassertEq(1 + 1, 2);\nconsole.log("PASS");', out1: 'PASS',
        code2: 'const queryPriority = ["getByRole", "getByLabelText", "getByTestId"];\nconsole.log(queryPriority[0]);', out2: 'getByRole',
        mcq: ['In Testing Library, why prefer `getByRole("button", { name: "Save" })` over `getByTestId("save-btn")`?', ['It tests both functionality and accessibility semantics the way real users/screen readers find elements', 'TestIds are illegal in HTML', 'Roles run faster', 'TestIds break CSS'], 'It tests both functionality and accessibility semantics the way real users/screen readers find elements'],
        blank: ['Test full user flows in a real headless browser using tools like ___.', 'Playwright'],
        fix: ['Fix `expectEqual(actual, expected)` so it throws when values differ.', 'function expectEqual(actual, expected) {\n  return actual === expected;\n}\n', 'function expectEqual(actual, expected) {\n  if (actual !== expected) throw new Error(`Expected ${expected}, got ${actual}`);\n  return true;\n}\n', 'let threw = false; try { expectEqual(1, 2); } catch { threw = true; } assert(threw && expectEqual(2, 2));'],
        write: ['Write `runTestSuite(cases)` executing `{ name, fn }` items and returning `{ passed, failed }`.', 'function runTestSuite(cases) {\n  \n}\n', 'function runTestSuite(cases) {\n  let passed = 0, failed = 0;\n  for (const c of cases) { try { c.fn(); passed++; } catch { failed++; } }\n  return { passed, failed };\n}\n', 'assert(JSON.stringify(runTestSuite([{ name: "ok", fn: () => {} }, { name: "bad", fn: () => { throw 1; } }])) === \'{"passed":1,"failed":1}\');']
      },
      { id: '13.4', title: 'Production Optimization & Bundling', slug: 'production_optimization', concept: 'frontend_optimization',
        code1: 'const chunks = [{ name: "main", kb: 120 }, { name: "vendor", kb: 210 }];\nconsole.log(chunks.reduce((s, c) => s + c.kb, 0));', out1: '330',
        code2: 'const cacheControl = "public, max-age=31536000, immutable";\nconsole.log(cacheControl.includes("immutable"));', out2: 'true',
        mcq: ['Why do production Vite/Webpack builds add content hashes to filenames (e.g. `app.a8f3c2.js`)?', ['Enables aggressive long-term browser caching while instantly busting cache when code changes', 'Makes filenames shorter', 'Required by HTTP/1.0', 'Hides JavaScript syntax'], 'Enables aggressive long-term browser caching while instantly busting cache when code changes'],
        blank: ['Removing dead/unused exported code during bundling is called tree-___.', 'shaking'],
        fix: ['Fix `overBudget(chunks, maxKb)` returning chunks exceeding `maxKb`.', 'function overBudget(chunks, maxKb) {\n  return chunks.filter(c => c.kb < maxKb);\n}\n', 'function overBudget(chunks, maxKb) {\n  return chunks.filter(c => c.kb > maxKb);\n}\n', 'assert(overBudget([{ name: "a", kb: 600 }, { name: "b", kb: 100 }], 500).length === 1);'],
        write: ['Write `formatBundleReport(chunks)` returning total KB across all chunks.', 'function formatBundleReport(chunks) {\n  \n}\n', 'function formatBundleReport(chunks) {\n  return chunks.reduce((s, c) => s + c.kb, 0);\n}\n', 'assert(formatBundleReport([{ kb: 50 }, { kb: 150 }]) === 200);']
      },
      { id: '13.5', title: 'Node.js, Express, Databases & Full-Stack Integration', slug: 'nodejs_express_databases_summary', concept: 'fullstack_overview',
        code1: 'const stack = ["React", "Next.js", "Express", "PostgreSQL", "Prisma"];\nconsole.log(stack.length);', out1: '5',
        code2: 'const route = { method: "GET", path: "/api/tasks" };\nconsole.log(`${route.method} ${route.path}`);', out2: 'GET /api/tasks',
        mcq: ['In a full-stack JS app, what role does Prisma play?', ['Type-safe ORM mapping TypeScript/JS objects to PostgreSQL/SQL queries and migrations', 'CSS framework', 'Browser bundler', 'DNS server'], 'Type-safe ORM mapping TypeScript/JS objects to PostgreSQL/SQL queries and migrations'],
        blank: ['In Express.js, middleware functions receive `(req, res, ___)` to pass control onward.', 'next'],
        fix: ['Fix `requireAuthMiddleware(req)` returning `401` if `req.headers.authorization` is missing.', 'function requireAuthMiddleware(req) {\n  return 200;\n}\n', 'function requireAuthMiddleware(req) {\n  if (!req?.headers?.authorization?.startsWith("Bearer ")) return 401;\n  return 200;\n}\n', 'assert(requireAuthMiddleware({ headers: {} }) === 401 && requireAuthMiddleware({ headers: { authorization: "Bearer x" } }) === 200);'],
        write: ['Write `createExpressRouter()` with `get(path, fn)` and `handle(path)` returning `fn()` or `{ status: 404 }`.', 'function createExpressRouter() {\n  \n}\n', 'function createExpressRouter() {\n  const routes = {};\n  return { get(p, fn) { routes[p] = fn; }, handle(p) { return routes[p] ? routes[p]() : { status: 404 }; } };\n}\n', 'const r = createExpressRouter(); r.get("/ok", () => ({ status: 200 })); assert(r.handle("/ok").status === 200 && r.handle("/no").status === 404);']
      }
    ]
  }
];

module.exports = { UNIT_SPECS_3 };
