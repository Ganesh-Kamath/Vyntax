const { buildLessonsForUnits } = require('./jsweb-catalog-1.cjs');

/**
 * Units 7–21:
 * - Unit 7: DOM Manipulation & Events
 * - Unit 8: Browser Storage, Forms & Performance
 * - Unit 9: HTTP, JSON & Fetch API
 * - Unit 10: Git & GitHub Workflows
 * - Unit 11: npm, Vite, Project Structure & Env Vars
 * - Unit 12: React Components, JSX & Props
 * - Unit 13: React State, Hooks & useEffect
 * - Unit 14: React Context, Routing & Architecture
 * - Unit 15: Next.js, SSR, SSG & Server Components
 * - Unit 16: Design Systems, Component Libraries & a11y
 * - Unit 17: Frontend Testing & Production Optimization
 * - Unit 18: Node.js Runtime & Event-Driven Architecture
 * - Unit 19: Express.js, REST APIs & Middleware
 * - Unit 20: Backend Auth, Uploads, WebSockets & Security
 * - Unit 21: SQL, PostgreSQL & MongoDB Fundamentals
 */
const UNIT_SPECS_2 = [
  {
    unitNum: 7, title: 'DOM Manipulation & Events',
    lessons: [
      { id: '7.1', title: 'Selecting & Updating DOM Elements', slug: 'dom_selecting_updating', concept: 'dom_selection',
        code1: 'const tag = { textContent: "Hello" };\ntag.textContent = "Updated";\nconsole.log(tag.textContent);', out1: 'Updated',
        code2: 'const classes = new Set(["btn"]);\nclasses.add("active");\nconsole.log(classes.has("active"));', out2: 'true',
        mcq: ['Why is `element.textContent` safer than `element.innerHTML` for untrusted user text?', ['`textContent` treats input as plain text, preventing XSS script injection', '`innerHTML` is slower in Node', '`textContent` adds CSS classes', '`innerHTML` deletes attributes'], '`textContent` treats input as plain text, preventing XSS script injection'],
        blank: ['Select the first element matching a CSS selector using `document.___(".card")`.', 'querySelector'],
        fix: ['Fix `setSafeText(el, msg)` to use `textContent` instead of `innerHTML`.', 'function setSafeText(el, msg) {\n  el.innerHTML = msg;\n}\n', 'function setSafeText(el, msg) {\n  el.textContent = msg;\n}\n', 'const el = {}; setSafeText(el, "<script>"); assert(el.textContent === "<script>" && el.innerHTML === undefined);'],
        write: ['Write `toggleClass(classSet, name)` that removes `name` if present else adds it, returning `classSet`.', 'function toggleClass(classSet, name) {\n  \n}\n', 'function toggleClass(classSet, name) {\n  if (classSet.has(name)) classSet.delete(name); else classSet.add(name);\n  return classSet;\n}\n', 'const s = new Set(["a"]); toggleClass(s, "a"); assert(!s.has("a"));']
      },
      { id: '7.2', title: 'Creating Elements & Efficient Rendering', slug: 'dom_creating_elements', concept: 'dom_creation',
        code1: 'const items = ["A", "B"];\nconst html = items.map(i => `<li>${i}</li>`).join("");\nconsole.log(html);', out1: '<li>A</li><li>B</li>',
        code2: 'const attrs = { type: "button", disabled: false };\nconsole.log(attrs.type);', out2: 'button',
        mcq: ['Why does batching DOM insertions with `DocumentFragment` improve performance?', ['It avoids triggering repeated browser layout/reflows inside a loop', 'It disables CSS', 'It runs in a Web Worker', 'It converts HTML to JSON'], 'It avoids triggering repeated browser layout/reflows inside a loop'],
        blank: ['Create a new DOM node in JavaScript with `document.___("div")`.', 'createElement'],
        fix: ['Fix `renderListHtml(items)` so empty arrays return `"<ul></ul>"`.', 'function renderListHtml(items) {\n  return `<ul>${items.map(i => `<li>${i}</li>`).join("")}`; \n}\n', 'function renderListHtml(items) {\n  return `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;\n}\n', 'assert(renderListHtml([]) === "<ul></ul>");'],
        write: ['Write `escapeHtml(str)` escaping `&`, `<`, `>` to `&amp;`, `&lt;`, `&gt;`.', 'function escapeHtml(str) {\n  \n}\n', 'function escapeHtml(str) {\n  return str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\n}\n', 'assert(escapeHtml("<b>a & b</b>") === "&lt;b&gt;a &amp; b&lt;/b&gt;");']
      },
      { id: '7.3', title: 'Event Listeners & Event Propagation', slug: 'dom_events_propagation', concept: 'dom_events',
        code1: 'let stopped = false;\nconst e = { stopPropagation() { stopped = true; } };\ne.stopPropagation();\nconsole.log(stopped);', out1: 'true',
        code2: 'const phases = ["capture", "target", "bubble"];\nconsole.log(phases[2]);', out2: 'bubble',
        mcq: ['In which order do DOM events propagate by default?', ['Bubbling phase: from target element upward to `document`', 'Capturing only', 'Alphabetical by ID', 'Random'], 'Bubbling phase: from target element upward to `document`'],
        blank: ['Prevent a `<form>` submit event from reloading the page using `event.___()`.', 'preventDefault'],
        fix: ['Fix `handleSubmit(e)` so it calls `e.preventDefault()` before returning `true`.', 'function handleSubmit(e) {\n  return true;\n}\n', 'function handleSubmit(e) {\n  e.preventDefault();\n  return true;\n}\n', 'let p = false; handleSubmit({ preventDefault() { p = true; } }); assert(p === true);'],
        write: ['Write `createEmitter()` with `on(evt, fn)` and `emit(evt, data)`.', 'function createEmitter() {\n  \n}\n', 'function createEmitter() {\n  const map = {};\n  return {\n    on(evt, fn) { (map[evt] ??= []).push(fn); },\n    emit(evt, data) { (map[evt] || []).forEach(fn => fn(data)); }\n  };\n}\n', 'const em = createEmitter(); let x = 0; em.on("inc", v => x += v); em.emit("inc", 5); assert(x === 5);']
      },
      { id: '7.4', title: 'Event Delegation Pattern', slug: 'event_delegation_pattern', concept: 'dom_delegation',
        code1: 'const target = { tagName: "BUTTON", dataset: { id: "42" } };\nconsole.log(target.dataset.id);', out1: '42',
        code2: 'const match = target => target.tagName === "BUTTON";\nconsole.log(match({ tagName: "BUTTON" }));', out2: 'true',
        mcq: ['Why attach one click listener to a parent `<ul>` (Event Delegation) instead of 1,000 `<li>` elements?', ['Lower memory usage and automatic support for dynamically added child elements', 'Browsers limit listeners to 10', 'Child elements cannot have listeners', 'CSS requires it'], 'Lower memory usage and automatic support for dynamically added child elements'],
        blank: ['In event delegation, find the nearest matching ancestor using `event.target.___(".item")`.', 'closest'],
        fix: ['Fix `getClickedItemId(target)` so non-button clicks return `null`.', 'function getClickedItemId(target) {\n  return target.dataset.id;\n}\n', 'function getClickedItemId(target) {\n  if (target?.tagName !== "BUTTON") return null;\n  return target.dataset?.id ?? null;\n}\n', 'assert(getClickedItemId({ tagName: "DIV" }) === null && getClickedItemId({ tagName: "BUTTON", dataset: { id: "7" } }) === "7");'],
        write: ['Write `routeDelegatedClick(action, handlers)` calling `handlers[action]()` if present, else returning `false`.', 'function routeDelegatedClick(action, handlers) {\n  \n}\n', 'function routeDelegatedClick(action, handlers) {\n  if (typeof handlers[action] !== "function") return false;\n  handlers[action](); return true;\n}\n', 'let hit = false; assert(routeDelegatedClick("del", { del: () => { hit = true; } }) === true && hit);']
      },
      { id: '7.5', title: 'Web APIs: Timers, History & Clipboard', slug: 'browser_apis_timers_history', concept: 'browser_apis',
        code1: 'const url = new URL("https://vyntax.dev/app?tab=js");\nconsole.log(url.searchParams.get("tab"));', out1: 'js',
        code2: 'const params = new URLSearchParams({ page: "2", sort: "asc" });\nconsole.log(params.toString());', out2: 'page=2&sort=asc',
        mcq: ['What does `debounce(fn, 300)` do on a search input?', ['Delays invoking `fn` until 300ms after the user stops typing', 'Runs `fn` 300 times', 'Blocks the main thread', 'Clears localStorage'], 'Delays invoking `fn` until 300ms after the user stops typing'],
        blank: ['Parse query parameters cleanly in the browser using `new ___SearchParams(window.location.search)`.', 'URL'],
        fix: ['Fix `getQueryParam(urlStr, key)` so missing keys return `null`.', 'function getQueryParam(urlStr, key) {\n  return new URL(urlStr).searchParams.get(key) || "";\n}\n', 'function getQueryParam(urlStr, key) {\n  return new URL(urlStr).searchParams.get(key);\n}\n', 'assert(getQueryParam("https://x.com?a=1", "b") === null && getQueryParam("https://x.com?a=1", "a") === "1");'],
        write: ['Write `buildQueryUrl(base, params)` appending `URLSearchParams` to `base`.', 'function buildQueryUrl(base, params) {\n  \n}\n', 'function buildQueryUrl(base, params) {\n  const qs = new URLSearchParams(params).toString();\n  return qs ? `${base}?${qs}` : base;\n}\n', 'assert(buildQueryUrl("/search", { q: "js", page: 1 }) === "/search?q=js&page=1");']
      }
    ]
  },
  {
    unitNum: 8, title: 'Browser Storage, Forms & Performance',
    lessons: [
      { id: '8.1', title: 'localStorage & sessionStorage', slug: 'local_and_session_storage', concept: 'browser_storage',
        code1: 'const raw = JSON.stringify({ theme: "dark" });\nconsole.log(JSON.parse(raw).theme);', out1: 'dark',
        code2: 'const store = new Map();\nstore.set("token", "abc");\nconsole.log(store.get("token"));', out2: 'abc',
        mcq: ['What is the difference between `localStorage` and `sessionStorage`?', ['`localStorage` persists across browser restarts; `sessionStorage` clears when the tab closes', '`sessionStorage` is shared across all tabs', '`localStorage` stores objects without JSON.stringify', 'They are identical'], '`localStorage` persists across browser restarts; `sessionStorage` clears when the tab closes'],
        blank: ['`localStorage` only stores strings, so serialize objects with `JSON.___(obj)`.', 'stringify'],
        fix: ['Fix `readStorageJson(raw, fallback)` so corrupted JSON returns `fallback` instead of throwing.', 'function readStorageJson(raw, fallback) {\n  return JSON.parse(raw);\n}\n', 'function readStorageJson(raw, fallback) {\n  try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }\n}\n', 'assert(readStorageJson("{bad", "def") === "def" && readStorageJson(null, "def") === "def");'],
        write: ['Write `createMemoryStorage()` implementing `getItem(k)`, `setItem(k, v)`, and `removeItem(k)`.', 'function createMemoryStorage() {\n  \n}\n', 'function createMemoryStorage() {\n  const d = {};\n  return { getItem: k => d[k] ?? null, setItem: (k, v) => { d[k] = String(v); }, removeItem: k => { delete d[k]; } };\n}\n', 'const s = createMemoryStorage(); s.setItem("a", 1); assert(s.getItem("a") === "1"); s.removeItem("a"); assert(s.getItem("a") === null);']
      },
      { id: '8.2', title: 'Client-Side Form Validation & UX', slug: 'client_form_validation', concept: 'browser_forms',
        code1: 'const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconsole.log(emailRe.test("ada@vyntax.dev"));', out1: 'true',
        code2: 'const errs = { email: "Required" };\nconsole.log(Object.keys(errs).length === 0);', out2: 'false',
        mcq: ['Why must client-side form validation ALWAYS be paired with server-side validation?', ['Users or attackers can bypass browser JS/HTML validation and send raw HTTP requests', 'Browsers ignore regex', 'Server validation is only for CSS', 'Forms cannot submit JSON'], 'Users or attackers can bypass browser JS/HTML validation and send raw HTTP requests'],
        blank: ['Trim leading and trailing spaces from form inputs with `value.___()`.', 'trim'],
        fix: ['Fix `validateUsername(u)` so it requires 3–20 alphanumeric/underscore characters.', 'function validateUsername(u) {\n  return u.length >= 3;\n}\n', 'function validateUsername(u) {\n  return /^[a-zA-Z0-9_]{3,20}$/.test(String(u ?? ""));\n}\n', 'assert(validateUsername("ada_99") === true && validateUsername("a!") === false);'],
        write: ['Write `collectErrors(fields)` returning an object of `{ field: "Required" }` for any empty string value.', 'function collectErrors(fields) {\n  \n}\n', 'function collectErrors(fields) {\n  const errs = {};\n  for (const [k, v] of Object.entries(fields)) if (!String(v ?? "").trim()) errs[k] = "Required";\n  return errs;\n}\n', 'assert(JSON.stringify(collectErrors({ name: "", age: "20" })) === \'{"name":"Required"}\');']
      },
      { id: '8.3', title: 'Browser Debugging & DevTools', slug: 'browser_debugging_devtools', concept: 'browser_debugging',
        code1: 'console.assert(2 + 2 === 4, "Math broken");\nconsole.log("Checked");', out1: 'Checked',
        code2: 'const items = [{ id: 1 }, { id: 2 }];\nconsole.log(items.length);', out2: '2',
        mcq: ['Which DevTools panel lets you inspect HTTP status codes, request headers, and response payloads?', ['Network panel', 'Elements panel', 'Console panel', 'Memory panel'], 'Network panel'],
        blank: ['Pause JavaScript execution at a specific line in DevTools by inserting the `___;` statement.', 'debugger'],
        fix: ['Fix `safeDivide(a, b)` so dividing by `0` throws a descriptive `RangeError`.', 'function safeDivide(a, b) {\n  return a / b;\n}\n', 'function safeDivide(a, b) {\n  if (b === 0) throw new RangeError("Division by zero");\n  return a / b;\n}\n', 'let caught = false; try { safeDivide(5, 0); } catch (e) { caught = e instanceof RangeError; } assert(caught);'],
        write: ['Write `assertDefined(val, name)` throwing `Error("<name> is required")` if `val == null`.', 'function assertDefined(val, name) {\n  \n}\n', 'function assertDefined(val, name) {\n  if (val == null) throw new Error(`${name} is required`);\n  return val;\n}\n', 'assert(assertDefined(0, "count") === 0);']
      },
      { id: '8.4', title: 'Web Performance & Core Web Vitals', slug: 'web_performance_cwv', concept: 'browser_performance',
        code1: 'const lcpMs = 1800;\nconsole.log(lcpMs <= 2500 ? "Good" : "Needs Work");', out1: 'Good',
        code2: 'const imgAttr = "loading=\\"lazy\\"";\nconsole.log(imgAttr.includes("lazy"));', out2: 'true',
        mcq: ['Which Core Web Vital measures visual stability (unexpected layout jumps)?', ['CLS (Cumulative Layout Shift)', 'LCP (Largest Contentful Paint)', 'INP (Interaction to Next Paint)', 'TTFB'], 'CLS (Cumulative Layout Shift)'],
        blank: ['Defer loading off-screen images natively in HTML with `loading="___"`.', 'lazy'],
        fix: ['Fix `classifyLCP(ms)` so `<= 2500` is `"good"`, `<= 4000` is `"needs-improvement"`, else `"poor"`.', 'function classifyLCP(ms) {\n  return ms < 1000 ? "good" : "poor";\n}\n', 'function classifyLCP(ms) {\n  if (ms <= 2500) return "good";\n  if (ms <= 4000) return "needs-improvement";\n  return "poor";\n}\n', 'assert(classifyLCP(2200) === "good" && classifyLCP(3500) === "needs-improvement" && classifyLCP(5000) === "poor");'],
        write: ['Write `memoizeOne(fn)` caching the result of the most recent single-argument call.', 'function memoizeOne(fn) {\n  \n}\n', 'function memoizeOne(fn) {\n  let has = false, lastArg, lastRes;\n  return (arg) => { if (has && arg === lastArg) return lastRes; has = true; lastArg = arg; lastRes = fn(arg); return lastRes; };\n}\n', 'let calls = 0; const f = memoizeOne(x => { calls++; return x * 2; }); assert(f(3) === 6 && f(3) === 6 && calls === 1);']
      },
      { id: '8.5', title: 'Memory Leaks & Cleanups in SPAs', slug: 'memory_leaks_cleanups', concept: 'browser_memory',
        code1: 'const listeners = new Set(["resize"]);\nlisteners.delete("resize");\nconsole.log(listeners.size);', out1: '0',
        code2: 'const cache = new WeakMap();\nconst obj = {};\ncache.set(obj, "meta");\nconsole.log(cache.get(obj));', out2: 'meta',
        mcq: ['Why does `WeakMap` prevent memory leaks when associating metadata with DOM/object keys?', ['Keys are held weakly and garbage-collected automatically when no other references exist', 'It clears every 5 seconds', 'It stores keys on disk', 'It limits size to 10'], 'Keys are held weakly and garbage-collected automatically when no other references exist'],
        blank: ['Cancel a pending `setInterval(id)` during component unmount with `___(id)`.', 'clearInterval'],
        fix: ['Fix `createSubscription()` so calling `unsubscribe()` removes the callback from `listeners`.', 'function createSubscription(listeners, fn) {\n  listeners.add(fn);\n  return () => {};\n}\n', 'function createSubscription(listeners, fn) {\n  listeners.add(fn);\n  return () => listeners.delete(fn);\n}\n', 'const s = new Set(); const unsub = createSubscription(s, () => {}); assert(s.size === 1); unsub(); assert(s.size === 0);'],
        write: ['Write `boundedCache(maxSize)` with `set(k, v)` and `get(k)` evicting the oldest key when full.', 'function boundedCache(maxSize) {\n  \n}\n', 'function boundedCache(maxSize) {\n  const m = new Map();\n  return {\n    get: k => m.get(k),\n    set: (k, v) => { if (!m.has(k) && m.size >= maxSize) m.delete(m.keys().next().value); m.set(k, v); }\n  };\n}\n', 'const c = boundedCache(2); c.set("a", 1); c.set("b", 2); c.set("c", 3); assert(c.get("a") === undefined && c.get("c") === 3);']
      }
    ]
  },
  {
    unitNum: 9, title: 'HTTP, JSON & the Fetch API',
    lessons: [
      { id: '9.1', title: 'HTTP Fundamentals: Methods, Headers & Status Codes', slug: 'http_fundamentals', concept: 'http_basics',
        code1: 'const ok = status => status >= 200 && status < 300;\nconsole.log(ok(201), ok(404));', out1: 'true false',
        code2: 'const hdrs = { "Content-Type": "application/json" };\nconsole.log(hdrs["Content-Type"]);', out2: 'application/json',
        mcq: ['Which HTTP status code means the client sent invalid/malformed syntax?', ['400 Bad Request', '200 OK', '502 Bad Gateway', '304 Not Modified'], '400 Bad Request'],
        blank: ['An idempotent HTTP method that updates or replaces a resource at a known URI is `___`.', 'PUT'],
        fix: ['Fix `isClientError(status)` so only 4xx codes (400–499) return `true`.', 'function isClientError(status) {\n  return status >= 400;\n}\n', 'function isClientError(status) {\n  return status >= 400 && status < 500;\n}\n', 'assert(isClientError(404) === true && isClientError(500) === false);'],
        write: ['Write `statusCategory(code)` returning `"success"` (2xx), `"redirect"` (3xx), `"client_error"` (4xx), or `"server_error"` (5xx).', 'function statusCategory(code) {\n  \n}\n', 'function statusCategory(code) {\n  if (code >= 200 && code < 300) return "success";\n  if (code >= 300 && code < 400) return "redirect";\n  if (code >= 400 && code < 500) return "client_error";\n  return "server_error";\n}\n', 'assert(statusCategory(204) === "success" && statusCategory(503) === "server_error");']
      },
      { id: '9.2', title: 'Working with JSON Payloads', slug: 'json_payloads', concept: 'json_js',
        code1: 'const obj = JSON.parse(\'{"id":7,"ok":true}\');\nconsole.log(obj.id, obj.ok);', out1: '7 true',
        code2: 'console.log(JSON.stringify({ a: 1, b: undefined }));', out2: '{"a":1}',
        mcq: ['What does `JSON.stringify` do to object properties whose value is `undefined` or a function?', ['Omits them from the JSON output', 'Converts them to "undefined"', 'Throws SyntaxError', 'Converts them to 0'], 'Omits them from the JSON output'],
        blank: ['Parse a JSON string into a JavaScript value with `JSON.___(str)`.', 'parse'],
        fix: ['Fix `cloneJson(obj)` so it returns a deep copy without mutating `obj`.', 'function cloneJson(obj) {\n  return obj;\n}\n', 'function cloneJson(obj) {\n  return JSON.parse(JSON.stringify(obj));\n}\n', 'const a = { n: { x: 1 } }; const b = cloneJson(a); b.n.x = 9; assert(a.n.x === 1);'],
        write: ['Write `prettyJson(obj)` returning `JSON.stringify(obj, null, 2)`.', 'function prettyJson(obj) {\n  \n}\n', 'function prettyJson(obj) {\n  return JSON.stringify(obj, null, 2);\n}\n', 'assert(prettyJson({ a: 1 }).includes("\\n"));']
      },
      { id: '9.3', title: 'Using fetch() & Handling HTTP Errors', slug: 'fetch_api_error_handling', concept: 'fetch_api',
        code1: 'const res = { ok: false, status: 404 };\nif (!res.ok) console.log("HTTP Error:", res.status);', out1: 'HTTP Error: 404',
        code2: 'const reqInit = { method: "POST", headers: { "Content-Type": "application/json" } };\nconsole.log(reqInit.method);', out2: 'POST',
        mcq: ['Does `fetch()` reject its Promise when the server returns HTTP 404 or 500?', ['No! `fetch()` only rejects on network failures; you must check `if (!res.ok)`', 'Yes, always', 'Only on 404', 'Only in Chrome'], 'No! `fetch()` only rejects on network failures; you must check `if (!res.ok)`'],
        blank: ['Check whether a `fetch()` Response succeeded (status 200–299) via `response.___`.', 'ok'],
        fix: ['Fix `checkResponse(res)` so non-OK responses throw an `Error`.', 'function checkResponse(res) {\n  return res;\n}\n', 'function checkResponse(res) {\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res;\n}\n', 'let err = false; try { checkResponse({ ok: false, status: 500 }); } catch { err = true; } assert(err);'],
        write: ['Write `buildPostOptions(bodyObj, token)` returning `{ method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(bodyObj) }`.', 'function buildPostOptions(bodyObj, token) {\n  \n}\n', 'function buildPostOptions(bodyObj, token) {\n  return { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify(bodyObj) };\n}\n', 'const o = buildPostOptions({ a: 1 }, "t"); assert(o.method === "POST" && o.headers.Authorization === "Bearer t");']
      },
      { id: '9.4', title: 'AbortController, Timeouts & Retries', slug: 'abort_controller_retries', concept: 'fetch_resilience',
        code1: 'const backoff = attempt => 100 * (2 ** attempt);\nconsole.log(backoff(0), backoff(1), backoff(2));', out1: '100 200 400',
        code2: 'const retryable = s => s === 429 || s >= 500;\nconsole.log(retryable(503), retryable(400));', out2: 'true false',
        mcq: ['How do you cancel an in-flight `fetch()` request in the browser?', ['Pass an `AbortController`\'s `signal` to `fetch(url, { signal })` and call `controller.abort()`', 'Call `fetch.stop()`', 'Delete `window.fetch`', 'Refresh the page'], 'Pass an `AbortController`\'s `signal` to `fetch(url, { signal })` and call `controller.abort()`'],
        blank: ['Should you retry a `400 Bad Request`? ___ (yes/no).', 'no'],
        fix: ['Fix `shouldRetry(status)` so 429 and 5xx retry, while 400/401/404 do not.', 'function shouldRetry(status) {\n  return status >= 400;\n}\n', 'function shouldRetry(status) {\n  return status === 429 || (status >= 500 && status < 600);\n}\n', 'assert(shouldRetry(429) === true && shouldRetry(503) === true && shouldRetry(404) === false);'],
        write: ['Write `exponentialBackoffMs(attempt, baseMs = 100, capMs = 5000)` returning `Math.min(capMs, baseMs * (2 ** attempt))`.', 'function exponentialBackoffMs(attempt, baseMs = 100, capMs = 5000) {\n  \n}\n', 'function exponentialBackoffMs(attempt, baseMs = 100, capMs = 5000) {\n  return Math.min(capMs, baseMs * (2 ** attempt));\n}\n', 'assert(exponentialBackoffMs(0) === 100 && exponentialBackoffMs(10, 100, 1000) === 1000);']
      },
      { id: '9.5', title: 'CORS & Browser Same-Origin Policy', slug: 'cors_same_origin_policy', concept: 'http_cors',
        code1: 'const sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;\nconsole.log(sameOrigin("https://app.io/a", "https://app.io/b"));', out1: 'true',
        code2: 'const corsHeaders = { "Access-Control-Allow-Origin": "https://app.io" };\nconsole.log(Boolean(corsHeaders["Access-Control-Allow-Origin"]));', out2: 'true',
        mcq: ['Who enforces the Same-Origin Policy and CORS?', ['The web browser (not curl or server-to-server HTTP clients)', 'Node.js', 'PostgreSQL', 'GitHub'], 'The web browser (not curl or server-to-server HTTP clients)'],
        blank: ['Which HTTP method does the browser send for a CORS preflight check? `___`', 'OPTIONS'],
        fix: ['Fix `isSameOrigin(u1, u2)` so different ports return `false`.', 'function isSameOrigin(u1, u2) {\n  return new URL(u1).hostname === new URL(u2).hostname;\n}\n', 'function isSameOrigin(u1, u2) {\n  return new URL(u1).origin === new URL(u2).origin;\n}\n', 'assert(isSameOrigin("http://localhost:3000", "http://localhost:5173") === false);'],
        write: ['Write `isOriginAllowed(origin, allowlist)` returning `true` if `allowlist.includes("*")` or `allowlist.includes(origin)`.', 'function isOriginAllowed(origin, allowlist) {\n  \n}\n', 'function isOriginAllowed(origin, allowlist) {\n  return allowlist.includes("*") || allowlist.includes(origin);\n}\n', 'assert(isOriginAllowed("https://a.com", ["https://a.com"]) === true && isOriginAllowed("https://evil.com", ["https://a.com"]) === false);']
      }
    ]
  },
  {
    unitNum: 10, title: 'Git, GitHub, npm & Vite Workflows',
    lessons: [
      { id: '10.1', title: 'Git Branches, Commits & Pull Requests', slug: 'git_branches_prs', concept: 'git_js',
        code1: 'const branch = "feat/cart-drawer";\nconsole.log(branch.startsWith("feat/"));', out1: 'true',
        code2: 'const msg = "fix: prevent double submit";\nconsole.log(msg.split(":")[0]);', out2: 'fix',
        mcq: ['What does `git switch -c feat/login` do?', ['Creates a new branch `feat/login` and switches to it', 'Deletes `feat/login`', 'Merges into main', 'Pushes to npm'], 'Creates a new branch `feat/login` and switches to it'],
        blank: ['Ignore `node_modules/` and `.env` by listing them in `.___`.', 'gitignore'],
        fix: ['Fix `isValidBranch(b)` so it accepts `feat/...` or `fix/...` with no spaces.', 'function isValidBranch(b) {\n  return b.startsWith("feat/");\n}\n', 'function isValidBranch(b) {\n  return /^(feat|fix)\\/[a-z0-9-]+$/.test(b);\n}\n', 'assert(isValidBranch("feat/add-auth") === true && isValidBranch("bad branch") === false);'],
        write: ['Write `summarizeCommits(msgs)` counting `{ feat, fix, other }`.', 'function summarizeCommits(msgs) {\n  \n}\n', 'function summarizeCommits(msgs) {\n  const res = { feat: 0, fix: 0, other: 0 };\n  for (const m of msgs) { if (m.startsWith("feat:")) res.feat++; else if (m.startsWith("fix:")) res.fix++; else res.other++; }\n  return res;\n}\n', 'assert(JSON.stringify(summarizeCommits(["feat: a", "fix: b", "chore: c"])) === \'{"feat":1,"fix":1,"other":1}\');']
      },
      { id: '10.2', title: 'package.json, npm & Semantic Versioning', slug: 'npm_package_json_semver', concept: 'npm_semver',
        code1: 'const pkg = { name: "web-app", scripts: { dev: "vite", build: "vite build" } };\nconsole.log(pkg.scripts.build);', out1: 'vite build',
        code2: 'const [maj, min, pat] = "2.4.1".split(".").map(Number);\nconsole.log(maj, min, pat);', out2: '2 4 1',
        mcq: ['In SemVer `MAJOR.MINOR.PATCH`, which segment increments for breaking API changes?', ['MAJOR', 'MINOR', 'PATCH', 'BUILD'], 'MAJOR'],
        blank: ['Install packages reproducibly in CI from `package-lock.json` using `npm ___`.', 'ci'],
        fix: ['Fix `bumpMinor(ver)` so `"1.2.5"` becomes `"1.3.0"`.', 'function bumpMinor(ver) {\n  const [a, b, c] = ver.split(".").map(Number);\n  return `${a}.${b + 1}.${c}`;\n}\n', 'function bumpMinor(ver) {\n  const [a, b] = ver.split(".").map(Number);\n  return `${a}.${b + 1}.0`;\n}\n', 'assert(bumpMinor("1.2.5") === "1.3.0");'],
        write: ['Write `hasScript(pkg, name)` returning `Boolean(pkg?.scripts?.[name])`.', 'function hasScript(pkg, name) {\n  \n}\n', 'function hasScript(pkg, name) {\n  return Boolean(pkg?.scripts?.[name]);\n}\n', 'assert(hasScript({ scripts: { test: "vitest" } }, "test") === true && hasScript({}, "test") === false);']
      },
      { id: '10.3', title: 'ES Modules (import/export) & Vite', slug: 'esm_and_vite', concept: 'esm_vite',
        code1: 'const envPrefix = "VITE_";\nconst keys = ["VITE_API_URL", "DB_SECRET"];\nconsole.log(keys.filter(k => k.startsWith(envPrefix)));', out1: '["VITE_API_URL"]',
        code2: 'const ext = "App.tsx".split(".").pop();\nconsole.log(ext);', out2: 'tsx',
        mcq: ['Why does Vite only expose environment variables prefixed with `VITE_` to client browser code?', ['Prevents accidentally leaking private server secrets (like `DB_PASSWORD`) into the public JS bundle', 'Browser JS forbids uppercase', 'Vite ignores `.env`', 'It compresses CSS'], 'Prevents accidentally leaking private server secrets (like `DB_PASSWORD`) into the public JS bundle'],
        blank: ['Export a single primary value from an ES module using `export ___ MyComponent;`.', 'default'],
        fix: ['Fix `filterPublicEnv(env)` so only `VITE_*` keys are returned.', 'function filterPublicEnv(env) {\n  return { ...env };\n}\n', 'function filterPublicEnv(env) {\n  return Object.fromEntries(Object.entries(env).filter(([k]) => k.startsWith("VITE_")));\n}\n', 'assert(JSON.stringify(filterPublicEnv({ VITE_URL: "x", SECRET: "y" })) === \'{"VITE_URL":"x"}\');'],
        write: ['Write `resolveAlias(pathStr, aliasMap)` replacing `@/` with `aliasMap["@/"]`.', 'function resolveAlias(pathStr, aliasMap) {\n  \n}\n', 'function resolveAlias(pathStr, aliasMap) {\n  for (const [k, v] of Object.entries(aliasMap)) if (pathStr.startsWith(k)) return v + pathStr.slice(k.length);\n  return pathStr;\n}\n', 'assert(resolveAlias("@/utils/a.js", { "@/": "src/" }) === "src/utils/a.js");']
      },
      { id: '10.4', title: 'Project Structure & Environment Config', slug: 'project_structure_env', concept: 'web_project_structure',
        code1: 'const dirs = ["src/components", "src/services", "src/hooks", "src/utils"];\nconsole.log(dirs.length);', out1: '4',
        code2: 'const mode = "production";\nconsole.log(mode === "production");', out2: 'true',
        mcq: ['Why separate `services/` (API calls) from `components/` (UI rendering)?', ['Decouples business/network logic from UI, making both easier to test and reuse', 'React forbids `fetch` in the repo', 'CSS won\'t load otherwise', 'npm requires it'], 'Decouples business/network logic from UI, making both easier to test and reuse'],
        blank: ['Never commit `.env` files containing secrets; commit `.env.___` with placeholder keys instead.', 'example'],
        fix: ['Fix `requireEnvVars(env, keys)` so missing keys throw an `Error`.', 'function requireEnvVars(env, keys) {\n  return keys.map(k => env[k]);\n}\n', 'function requireEnvVars(env, keys) {\n  const missing = keys.filter(k => !env[k]);\n  if (missing.length) throw new Error("Missing: " + missing.join(","));\n  return true;\n}\n', 'let ok = false; try { requireEnvVars({}, ["API_KEY"]); } catch { ok = true; } assert(ok);'],
        write: ['Write `parseDotEnv(text)` parsing `"KEY=VAL"` lines (ignoring `#` comments and blanks) into an object.', 'function parseDotEnv(text) {\n  \n}\n', 'function parseDotEnv(text) {\n  const out = {};\n  for (const raw of text.split(/\\r?\\n/)) {\n    const line = raw.trim();\n    if (!line || line.startsWith("#") || !line.includes("=")) continue;\n    const idx = line.indexOf("=");\n    out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();\n  }\n  return out;\n}\n', 'assert(JSON.stringify(parseDotEnv("# c\\nPORT=3000\\n")) === \'{"PORT":"3000"}\');']
      },
      { id: '10.5', title: 'Code Quality: ESLint, Prettier & Pre-commit Gates', slug: 'linting_formatting_gates', concept: 'web_linting',
        code1: 'const rules = { "no-unused-vars": "error", eqeqeq: "error" };\nconsole.log(rules.eqeqeq);', out1: 'error',
        code2: 'const ci = ["lint", "typecheck", "test", "build"];\nconsole.log(ci.join(" -> "));', out2: 'lint -> typecheck -> test -> build',
        mcq: ['What is the difference between ESLint and Prettier?', ['ESLint catches code quality/bug patterns; Prettier enforces consistent code formatting', 'Prettier executes tests', 'ESLint compiles CSS', 'They do the same thing'], 'ESLint catches code quality/bug patterns; Prettier enforces consistent code formatting'],
        blank: ['The ESLint rule `___` enforces `===` instead of `==`.', 'eqeqeq'],
        fix: ['Fix `allChecksPassed(results)` so every check must have `passed === true`.', 'function allChecksPassed(results) {\n  return results.some(r => r.passed);\n}\n', 'function allChecksPassed(results) {\n  return results.length > 0 && results.every(r => r.passed === true);\n}\n', 'assert(allChecksPassed([{ passed: true }, { passed: false }]) === false);'],
        write: ['Write `findUnusedImports(imports, usedSet)` returning imported names not in `usedSet`.', 'function findUnusedImports(imports, usedSet) {\n  \n}\n', 'function findUnusedImports(imports, usedSet) {\n  return imports.filter(name => !usedSet.has(name));\n}\n', 'assert(JSON.stringify(findUnusedImports(["a", "b"], new Set(["a"]))) === \'["b"]\');']
      }
    ]
  }
];

module.exports = { UNIT_SPECS_2 };
