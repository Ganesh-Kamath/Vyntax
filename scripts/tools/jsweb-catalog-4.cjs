/**
 * Units 14–36 (Backend JS, Databases & Full Stack, Professional Web Engineering)
 * Completes the 36-unit, 20-stage, 180-lesson JavaScript + Web Development track.
 */
const UNIT_SPECS_4 = [
  {
    unitNum: 14, title: 'Node.js Runtime & Event-Driven Architecture',
    lessons: [
      { id: '14.1', title: 'Node.js Architecture & Non-Blocking I/O', slug: 'nodejs_nonblocking_io', concept: 'node_runtime',
        code1: 'const tasks = ["read_db", "read_file"];\nconsole.log(tasks.map(t => `async:${t}`).join(","));', out1: 'async:read_db,async:read_file',
        code2: 'const cpuBound = false;\nconsole.log(cpuBound ? "WorkerThread" : "EventLoop");', out2: 'EventLoop',
        mcq: ['Why is Node.js well-suited for I/O-heavy APIs and chat servers?', ['Its non-blocking event loop handles thousands of concurrent connections without spawning a thread per request', 'Node runs only on GPUs', 'Node blocks on every socket', 'Node ignores HTTP'], 'Its non-blocking event loop handles thousands of concurrent connections without spawning a thread per request'],
        blank: ['Offload heavy CPU computation in Node.js to `____threads` so the event loop stays responsive.', 'worker'],
        fix: ['Fix `scheduleTask(queue, task)` so high-priority tasks are prepended.', 'function scheduleTask(queue, task, high) {\n  queue.push(task); return queue;\n}\n', 'function scheduleTask(queue, task, high) {\n  if (high) queue.unshift(task); else queue.push(task);\n  return queue;\n}\n', 'assert(scheduleTask(["a"], "b", true)[0] === "b");'],
        write: ['Write `isBlockingCall(fnName)` returning `true` if `fnName.endsWith("Sync")`.', 'function isBlockingCall(fnName) {\n  \n}\n', 'function isBlockingCall(fnName) {\n  return fnName.endsWith("Sync");\n}\n', 'assert(isBlockingCall("readFileSync") === true && isBlockingCall("readFile") === false);']
      },
      { id: '14.2', title: 'EventEmitter & Event-Driven Patterns', slug: 'nodejs_event_emitter', concept: 'node_events',
        code1: 'const listeners = { data: [x => x * 2] };\nconsole.log(listeners.data[0](5));', out1: '10',
        code2: 'const once = true;\nconsole.log(once ? "fires once" : "repeats");', out2: 'fires once',
        mcq: ['In Node.js `EventEmitter`, what does `emitter.once("ready", fn)` do?', ['Invokes `fn` at most one time and then automatically removes the listener', 'Throws on second emit', 'Runs `fn` every 100ms', 'Blocks the process'], 'Invokes `fn` at most one time and then automatically removes the listener'],
        blank: ['Register a listener on a Node EventEmitter using `emitter.___("data", handler)`.', 'on'],
        fix: ['Fix `EventBus` `off(evt, fn)` so it removes `fn`.', 'class EventBus {\n  constructor() { this.m = {}; }\n  on(e, fn) { (this.m[e] ??= []).push(fn); }\n  off(e, fn) { }\n  emit(e, v) { (this.m[e] || []).forEach(f => f(v)); }\n}\n', 'class EventBus {\n  constructor() { this.m = {}; }\n  on(e, fn) { (this.m[e] ??= []).push(fn); }\n  off(e, fn) { this.m[e] = (this.m[e] || []).filter(f => f !== fn); }\n  emit(e, v) { (this.m[e] || []).forEach(f => f(v)); }\n}\n', 'const b = new EventBus(); let c = 0; const f = () => c++; b.on("x", f); b.off("x", f); b.emit("x"); assert(c === 0);'],
        write: ['Write `createOnceBus()` supporting `once(evt, fn)` and `emit(evt, arg)`.', 'function createOnceBus() {\n  \n}\n', 'function createOnceBus() {\n  const m = {};\n  return { once(e, fn) { (m[e] ??= []).push(fn); }, emit(e, a) { const fns = m[e] || []; m[e] = []; fns.forEach(f => f(a)); } };\n}\n', 'const b = createOnceBus(); let c = 0; b.once("go", () => c++); b.emit("go"); b.emit("go"); assert(c === 1);']
      },
      { id: '14.3', title: 'Streams, Buffers & File System Concepts', slug: 'nodejs_streams_buffers', concept: 'node_streams',
        code1: 'const chunks = ["Hello, ", "Stream!"];\nconsole.log(chunks.join(""));', out1: 'Hello, Stream!',
        code2: 'const mb = 500;\nconsole.log(mb > 100 ? "Stream" : "BufferAll");', out2: 'Stream',
        mcq: ['Why stream a 2 GB file instead of calling `fs.promises.readFile()`?', ['Streaming processes small chunks in constant O(1) memory instead of loading 2 GB into RAM', 'Streams skip disk I/O', 'readFile is synchronous', 'Streams encrypt files'], 'Streaming processes small chunks in constant O(1) memory instead of loading 2 GB into RAM'],
        blank: ['Connect a readable stream to a writable stream with backpressure handling using `readable.___(writable)`.', 'pipe'],
        fix: ['Fix `chunkBytes(totalBytes, chunkSize)` returning the number of chunks.', 'function chunkBytes(totalBytes, chunkSize) {\n  return Math.floor(totalBytes / chunkSize);\n}\n', 'function chunkBytes(totalBytes, chunkSize) {\n  return Math.ceil(totalBytes / chunkSize);\n}\n', 'assert(chunkBytes(10, 4) === 3);'],
        write: ['Write `transformChunks(chunks, fn)` mapping `fn` over each chunk.', 'function transformChunks(chunks, fn) {\n  \n}\n', 'function transformChunks(chunks, fn) {\n  return chunks.map(fn);\n}\n', 'assert(JSON.stringify(transformChunks(["a", "b"], s => s.toUpperCase())) === \'["A","B"]\');']
      },
      { id: '14.4', title: 'Path Resolution & Process Lifecycle', slug: 'nodejs_path_process', concept: 'node_process',
        code1: 'const joinPath = (...parts) => parts.map(p => p.replace(/^\\/|\\/$/g, "")).join("/");\nconsole.log(joinPath("src/", "/routes/"));', out1: 'src/routes',
        code2: 'const exitCode = 0;\nconsole.log(exitCode === 0 ? "healthy" : "failed");', out2: 'healthy',
        mcq: ['Why use `path.join(__dirname, "data", "app.json")` instead of string concatenation with `"/"`?', ['Handles OS-specific separators (`/` on POSIX, `\\` on Windows) and normalizes slashes safely', 'Faster arithmetic', 'JSON requires `path`', 'Avoids async'], 'Handles OS-specific separators (`/` on POSIX, `\\` on Windows) and normalizes slashes safely'],
        blank: ['Handle graceful shutdown on `SIGINT` or `___` signals in Node.js.', 'SIGTERM'],
        fix: ['Fix `normalizePosixPath(p)` so duplicate slashes `"//"` collapse to `"/"`.', 'function normalizePosixPath(p) {\n  return p;\n}\n', 'function normalizePosixPath(p) {\n  return p.replace(/\\/+/g, "/");\n}\n', 'assert(normalizePosixPath("/api//v1///users") === "/api/v1/users");'],
        write: ['Write `gracefulShutdown(resources)` calling `.close()` on every resource and returning count closed.', 'function gracefulShutdown(resources) {\n  \n}\n', 'function gracefulShutdown(resources) {\n  resources.forEach(r => r.close());\n  return resources.length;\n}\n', 'let closed = 0; assert(gracefulShutdown([{ close: () => closed++ }, { close: () => closed++ }]) === 2 && closed === 2);']
      },
      { id: '14.5', title: 'HTTP Server Fundamentals in Node.js', slug: 'nodejs_http_server', concept: 'node_http',
        code1: 'const req = { method: "GET", url: "/health" };\nconsole.log(`${req.method} ${req.url}`);', out1: 'GET /health',
        code2: 'const headers = { "content-type": "application/json" };\nconsole.log(headers["content-type"].includes("json"));', out2: 'true',
        mcq: ['In Node\'s `http.createServer((req, res) => ...)`, what must be called to finish sending the response?', ['res.end(...)', 'req.close()', 'http.stop()', 'console.log()'], 'res.end(...)'],
        blank: ['Set the HTTP response status code and headers via `res.___(200, { "Content-Type": "application/json" })`.', 'writeHead'],
        fix: ['Fix `jsonResponse(status, data)` returning `{ status, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }`.', 'function jsonResponse(status, data) {\n  return { status, body: data };\n}\n', 'function jsonResponse(status, data) {\n  return { status, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };\n}\n', 'const r = jsonResponse(201, { id: 1 }); assert(r.status === 201 && r.body === \'{"id":1}\');'],
        write: ['Write `parseBearerHeader(authHeader)` returning the token string or `null`.', 'function parseBearerHeader(authHeader) {\n  \n}\n', 'function parseBearerHeader(authHeader) {\n  if (typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) return null;\n  return authHeader.slice(7).trim() || null;\n}\n', 'assert(parseBearerHeader("Bearer abc") === "abc" && parseBearerHeader("Basic x") === null);']
      }
    ]
  },
  {
    unitNum: 15, title: 'Express.js, REST APIs, Middleware & Error Handling',
    lessons: [
      { id: '15.1', title: 'Express Routing & RESTful Resource Design', slug: 'express_routing_rest', concept: 'express_routing',
        code1: 'const endpoints = ["GET /items", "POST /items", "PATCH /items/:id", "DELETE /items/:id"];\nconsole.log(endpoints.length);', out1: '4',
        code2: 'const id = "42";\nconsole.log(Number.isInteger(Number(id)));', out2: 'true',
        mcq: ['Which REST endpoint follows standard resource naming conventions?', ['GET /api/v1/users/42', 'GET /api/v1/getUserById?id=42', 'POST /api/v1/deleteUser', 'GET /api/v1/users_list_all'], 'GET /api/v1/users/42'],
        blank: ['Parse JSON request bodies in Express using `app.use(express.___())`.', 'json'],
        fix: ['Fix `validateIdParam(raw)` returning positive integer ID or `null`.', 'function validateIdParam(raw) {\n  return Number(raw);\n}\n', 'function validateIdParam(raw) {\n  const n = Number(raw);\n  return Number.isInteger(n) && n > 0 ? n : null;\n}\n', 'assert(validateIdParam("12") === 12 && validateIdParam("-1") === null && validateIdParam("abc") === null);'],
        write: ['Write `paginateArray(items, page = 1, limit = 10)` returning `{ data, page, total: items.length }`.', 'function paginateArray(items, page = 1, limit = 10) {\n  \n}\n', 'function paginateArray(items, page = 1, limit = 10) {\n  const start = Math.max(0, page - 1) * limit;\n  return { data: items.slice(start, start + limit), page, total: items.length };\n}\n', 'assert(JSON.stringify(paginateArray([1, 2, 3, 4], 2, 2).data) === "[3,4]");']
      },
      { id: '15.2', title: 'Express Middleware Pipeline', slug: 'express_middleware', concept: 'express_middleware',
        code1: 'const chain = ["logger", "auth", "rateLimit", "handler"];\nconsole.log(chain[chain.length - 1]);', out1: 'handler',
        code2: 'const req = { user: { id: 1 } };\nconsole.log(req.user.id);', out2: '1',
        mcq: ['What happens if an Express middleware neither sends a response (`res.send/json`) nor calls `next()`?', ['The HTTP request hangs indefinitely until client timeout', 'Express auto-sends 200 OK', 'Node restarts', 'It skips to the next route'], 'The HTTP request hangs indefinitely until client timeout'],
        blank: ['Pass control to the next middleware in Express by calling `___()`.', 'next'],
        fix: ['Fix `runMiddlewareChain(mws, ctx)` so it stops if a middleware returns `false` (handled).', 'function runMiddlewareChain(mws, ctx) {\n  mws.forEach(fn => fn(ctx));\n}\n', 'function runMiddlewareChain(mws, ctx) {\n  let idx = 0;\n  function next() { if (idx < mws.length) mws[idx++](ctx, next); }\n  next();\n}\n', 'const log = []; runMiddlewareChain([(c, n) => { log.push(1); n(); }, (c) => log.push(2)], {}); assert(JSON.stringify(log) === "[1,2]");'],
        write: ['Write `createRateLimiter(maxHits)` returning `(ip) => boolean` allowing up to `maxHits` per IP.', 'function createRateLimiter(maxHits) {\n  \n}\n', 'function createRateLimiter(maxHits) {\n  const counts = {};\n  return (ip) => { counts[ip] = (counts[ip] || 0) + 1; return counts[ip] <= maxHits; };\n}\n', 'const lim = createRateLimiter(2); assert(lim("1.1.1.1") && lim("1.1.1.1") && !lim("1.1.1.1"));']
      },
      { id: '15.3', title: 'Centralized Express Error Handling', slug: 'express_error_handling', concept: 'express_errors',
        code1: 'class AppError extends Error { constructor(status, msg) { super(msg); this.status = status; } }\nconsole.log(new AppError(404, "Missing").status);', out1: '404',
        code2: 'const isProd = true;\nconsole.log(isProd ? "Internal Server Error" : "Detailed stack");', out2: 'Internal Server Error',
        mcq: ['How many parameters does an Express error-handling middleware function take?', ['4 parameters: `(err, req, res, next)`', '2 parameters: `(req, res)`', '3 parameters: `(req, res, next)`', '1 parameter: `(err)`'], '4 parameters: `(err, req, res, next)`'],
        blank: ['Forward an error to Express\'s error middleware by calling `next(___)`.', 'err'],
        fix: ['Fix `formatErrorResponse(err, isProd)` so stack traces are hidden in production.', 'function formatErrorResponse(err, isProd) {\n  return { status: err.status || 500, message: err.message, stack: err.stack };\n}\n', 'function formatErrorResponse(err, isProd) {\n  const status = err.status || 500;\n  return isProd ? { status, message: status >= 500 ? "Internal Server Error" : err.message } : { status, message: err.message, stack: err.stack };\n}\n', 'assert(formatErrorResponse({ status: 500, message: "db pwd", stack: "x" }, true).stack === undefined);'],
        write: ['Write `asyncHandler(fn)` wrapping an async `(req, res, next)` handler and forwarding rejections to `next`.', 'function asyncHandler(fn) {\n  \n}\n', 'function asyncHandler(fn) {\n  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);\n}\n', 'assert(typeof asyncHandler(async () => {}) === "function");']
      },
      { id: '15.4', title: 'Backend Authentication, Authorization & WebSockets', slug: 'backend_auth_websockets', concept: 'backend_auth_ws',
        code1: 'const roles = { admin: ["read", "write", "delete"], user: ["read"] };\nconsole.log(roles.admin.includes("delete"));', out1: 'true',
        code2: 'const wsRooms = new Map([["room1", new Set(["u1", "u2"])]]);\nconsole.log(wsRooms.get("room1").size);', out2: '2',
        mcq: ['Why store JWTs in `HttpOnly; Secure; SameSite=Lax` cookies instead of `localStorage`?', ['`HttpOnly` cookies cannot be read by JavaScript, protecting tokens from XSS theft', 'Cookies have unlimited 1GB size', 'localStorage cannot store strings', 'Browsers send localStorage automatically'], '`HttpOnly` cookies cannot be read by JavaScript, protecting tokens from XSS theft'],
        blank: ['WebSockets upgrade an HTTP connection to a persistent full-___ TCP channel.', 'duplex'],
        fix: ['Fix `canAccessResource(user, ownerId)` so only the owner or an `"admin"` returns `true`.', 'function canAccessResource(user, ownerId) {\n  return Boolean(user);\n}\n', 'function canAccessResource(user, ownerId) {\n  return Boolean(user && (user.role === "admin" || user.id === ownerId));\n}\n', 'assert(canAccessResource({ id: 1, role: "user" }, 2) === false && canAccessResource({ id: 1, role: "admin" }, 2) === true);'],
        write: ['Write `broadcastToRoom(rooms, roomId, msg, senderId)` returning recipients excluding `senderId`.', 'function broadcastToRoom(rooms, roomId, msg, senderId) {\n  \n}\n', 'function broadcastToRoom(rooms, roomId, msg, senderId) {\n  const members = rooms[roomId] || [];\n  return members.filter(id => id !== senderId).map(id => ({ to: id, msg }));\n}\n', 'assert(JSON.stringify(broadcastToRoom({ r1: ["a", "b"] }, "r1", "hi", "a")) === \'[{"to":"b","msg":"hi"}]\');']
      },
      { id: '15.5', title: 'File Uploads & Backend Security Headers', slug: 'file_uploads_security', concept: 'backend_uploads_sec',
        code1: 'const allowed = new Set(["image/png", "image/jpeg"]);\nconsole.log(allowed.has("application/x-msdownload"));', out1: 'false',
        code2: 'const maxBytes = 5 * 1024 * 1024;\nconsole.log(maxBytes);', out2: '5242880',
        mcq: ['Why must uploaded filenames be sanitized/randomized on the server?', ['Prevents path traversal (`../../etc/passwd`) and filename collisions', 'Browsers forbid spaces', 'Disks only accept UUIDs', 'Multer requires it'], 'Prevents path traversal (`../../etc/passwd`) and filename collisions'],
        blank: ['Set security headers (CSP, HSTS, X-Content-Type-Options) in Express using the `___` middleware.', 'helmet'],
        fix: ['Fix `isSafeUpload(file, maxBytes)` checking MIME type and byte size.', 'function isSafeUpload(file, maxBytes) {\n  return file.size > 0;\n}\n', 'function isSafeUpload(file, maxBytes) {\n  const okTypes = ["image/png", "image/jpeg", "application/pdf"];\n  return Boolean(file && okTypes.includes(file.mime) && file.size > 0 && file.size <= maxBytes);\n}\n', 'assert(isSafeUpload({ mime: "image/png", size: 100 }, 1000) === true && isSafeUpload({ mime: "text/html", size: 100 }, 1000) === false);'],
        write: ['Write `sanitizeFilename(name)` keeping only `[a-zA-Z0-9._-]` and stripping `".."`.', 'function sanitizeFilename(name) {\n  \n}\n', 'function sanitizeFilename(name) {\n  return String(name).replace(/\\.\\./g, "").replace(/[^a-zA-Z0-9._-]/g, "_");\n}\n', 'assert(!sanitizeFilename("../../evil file.png").includes(".."));']
      }
    ]
  },
  {
    unitNum: 16, title: 'Databases: SQL, PostgreSQL, MongoDB & Prisma ORM',
    lessons: [
      { id: '16.1', title: 'SQL Fundamentals & PostgreSQL Queries', slug: 'sql_postgresql_fundamentals', concept: 'db_sql_postgres',
        code1: 'const sql = "SELECT id, email FROM users WHERE active = $1 ORDER BY created_at DESC LIMIT 10;";\nconsole.log(sql.includes("$1"));', out1: 'true',
        code2: 'const row = { id: 1, meta: { plan: "pro" } };\nconsole.log(row.meta.plan);', out2: 'pro',
        mcq: ['What does PostgreSQL\'s `$1, $2` parameter syntax prevent?', ['SQL Injection attacks by separating query structure from user-supplied values', 'Network latency', 'Null pointers', 'Index fragmentation'], 'SQL Injection attacks by separating query structure from user-supplied values'],
        blank: ['Combine rows from two tables matching a foreign key using an SQL `___`.', 'JOIN'],
        fix: ['Fix `buildParameterizedSelect(table, col)` so it uses `$1` instead of interpolating values.', 'function buildParameterizedSelect(table, col, val) {\n  return { text: `SELECT * FROM ${table} WHERE ${col} = \'${val}\'` };\n}\n', 'function buildParameterizedSelect(table, col, val) {\n  return { text: `SELECT * FROM ${table} WHERE ${col} = $1`, values: [val] };\n}\n', 'const q = buildParameterizedSelect("users", "email", "a@b.com"); assert(q.text.includes("$1") && q.values[0] === "a@b.com");'],
        write: ['Write `innerJoinRows(orders, users)` joining `order.userId === user.id`.', 'function innerJoinRows(orders, users) {\n  \n}\n', 'function innerJoinRows(orders, users) {\n  const uMap = new Map(users.map(u => [u.id, u]));\n  return orders.filter(o => uMap.has(o.userId)).map(o => ({ ...o, user: uMap.get(o.userId) }));\n}\n', 'assert(innerJoinRows([{ id: 1, userId: 2 }], [{ id: 2, name: "Ada" }])[0].user.name === "Ada");']
      },
      { id: '16.2', title: 'MongoDB & Document Modeling', slug: 'mongodb_document_modeling', concept: 'db_mongodb',
        code1: 'const doc = { _id: "u1", tags: ["js", "node"] };\nconsole.log(doc.tags.includes("node"));', out1: 'true',
        code2: 'const filter = { status: "paid", total: { $gte: 50 } };\nconsole.log(filter.total.$gte);', out2: '50',
        mcq: ['When is embedding subdocuments in MongoDB preferred over referencing another collection?', ['When child data is bounded and always read together with its parent (e.g. order line items)', 'When child arrays grow infinitely to millions of items', 'When joins are required everywhere', 'Never'], 'When child data is bounded and always read together with its parent (e.g. order line items)'],
        blank: ['In MongoDB queries, match greater-than-or-equal using the `$___` operator.', 'gte'],
        fix: ['Fix `matchesFilter(doc, minTotal)` for `{ total: { $gte: minTotal } }`.', 'function matchesFilter(doc, minTotal) {\n  return doc.total > minTotal;\n}\n', 'function matchesFilter(doc, minTotal) {\n  return (doc.total ?? 0) >= minTotal;\n}\n', 'assert(matchesFilter({ total: 50 }, 50) === true);'],
        write: ['Write `projectFields(doc, fields)` returning a new object with only keys in `fields`.', 'function projectFields(doc, fields) {\n  \n}\n', 'function projectFields(doc, fields) {\n  const out = {};\n  for (const f of fields) if (f in doc) out[f] = doc[f];\n  return out;\n}\n', 'assert(JSON.stringify(projectFields({ a: 1, b: 2, secret: 3 }, ["a", "b"])) === \'{"a":1,"b":2}\');']
      },
      { id: '16.3', title: 'Database Design, Relationships & Indexes', slug: 'database_design_indexes', concept: 'db_design',
        code1: 'const rels = ["1:1", "1:N", "M:N"];\nconsole.log(rels.includes("M:N"));', out1: 'true',
        code2: 'const idx = "CREATE INDEX idx_orders_user ON orders(user_id);";\nconsole.log(idx.includes("INDEX"));', out2: 'true',
        mcq: ['How is a Many-to-Many (M:N) relationship modeled in PostgreSQL?', ['Using a join/junction table with foreign keys to both parent tables', 'Putting comma-separated IDs in a TEXT column', 'Duplicating the entire table', 'Using CSS Grid'], 'Using a join/junction table with foreign keys to both parent tables'],
        blank: ['Speed up `WHERE email = ?` lookups from O(N) table scans to O(log N) using a database ___.', 'index'],
        fix: ['Fix `validateForeignKey(parentIds, fkId)` returning `true` only if `fkId` exists in `parentIds`.', 'function validateForeignKey(parentIds, fkId) {\n  return fkId != null;\n}\n', 'function validateForeignKey(parentIds, fkId) {\n  return parentIds.has(fkId);\n}\n', 'assert(validateForeignKey(new Set([1, 2]), 3) === false && validateForeignKey(new Set([1, 2]), 2) === true);'],
        write: ['Write `buildJunctionRows(userId, roleIds)` returning `[{ userId, roleId }, ...]`.', 'function buildJunctionRows(userId, roleIds) {\n  \n}\n', 'function buildJunctionRows(userId, roleIds) {\n  return roleIds.map(roleId => ({ userId, roleId }));\n}\n', 'assert(buildJunctionRows(1, [10, 20]).length === 2);']
      },
      { id: '16.4', title: 'ORMs & Prisma: Schema, Queries & Migrations', slug: 'orm_prisma_migrations', concept: 'db_prisma',
        code1: 'const prismaQuery = { where: { published: true }, select: { id: true, title: true } };\nconsole.log(prismaQuery.select.title);', out1: 'true',
        code2: 'const migration = "20261128_add_users_table";\nconsole.log(migration.includes("add_users"));', out2: 'true',
        mcq: ['Why use Prisma `select` or `omit` when querying a `User` model?', ['Avoids returning sensitive fields like `passwordHash` over the API', 'Makes SQL injection possible', 'Deletes columns from Postgres', 'Disables indexes'], 'Avoids returning sensitive fields like `passwordHash` over the API'],
        blank: ['Apply versioned Prisma schema changes in production using `npx prisma migrate ___`.', 'deploy'],
        fix: ['Fix `safeUserSelect(user)` so `passwordHash` is stripped before returning.', 'function safeUserSelect(user) {\n  return user;\n}\n', 'function safeUserSelect(user) {\n  const { passwordHash, ...safe } = user;\n  return safe;\n}\n', 'assert(safeUserSelect({ id: 1, passwordHash: "x" }).passwordHash === undefined);'],
        write: ['Write `whereFilter(rows, where)` returning rows matching every key/value in `where`.', 'function whereFilter(rows, where) {\n  \n}\n', 'function whereFilter(rows, where) {\n  const entries = Object.entries(where);\n  return rows.filter(r => entries.every(([k, v]) => r[k] === v));\n}\n', 'assert(whereFilter([{ a: 1, b: 2 }, { a: 1, b: 3 }], { a: 1, b: 2 }).length === 1);']
      },
      { id: '16.5', title: 'Full-Stack CRUD & API Security', slug: 'fullstack_crud_security', concept: 'fullstack_security',
        code1: 'const xssInput = "<img src=x onerror=alert(1)>";\nconsole.log(xssInput.includes("<"));', out1: 'true',
        code2: 'const csp = "default-src \'self\'";\nconsole.log(csp.includes("self"));', out2: 'true',
        mcq: ['What is Cross-Site Scripting (XSS)?', ['Injecting malicious JavaScript into a web page so it executes in other users\' browsers', 'Guessing SQL passwords', 'Sending too many GET requests', 'Using `let` instead of `const`'], 'Injecting malicious JavaScript into a web page so it executes in other users\' browsers'],
        blank: ['Protect state-changing cookie-authenticated endpoints against CSRF using `SameSite=___` or CSRF tokens.', 'Lax'],
        fix: ['Fix `verifyCsrf(sessionToken, headerToken)` so empty tokens fail.', 'function verifyCsrf(sessionToken, headerToken) {\n  return sessionToken === headerToken;\n}\n', 'function verifyCsrf(sessionToken, headerToken) {\n  return Boolean(sessionToken && headerToken && sessionToken === headerToken);\n}\n', 'assert(verifyCsrf("", "") === false && verifyCsrf("abc", "abc") === true);'],
        write: ['Write `stripScriptTags(html)` removing `<script>...</script>` blocks case-insensitively.', 'function stripScriptTags(html) {\n  \n}\n', 'function stripScriptTags(html) {\n  return String(html).replace(/<script\\b[^>]*>[\\s\\S]*?<\\/script>/gi, "");\n}\n', 'assert(stripScriptTags("Hi<script>alert(1)</script>!") === "Hi!");']
      }
    ]
  },
  {
    unitNum: 17, title: 'Professional Web Architecture, Security, CI/CD & Monitoring',
    lessons: [
      { id: '17.1', title: 'Clean Architecture & Design Patterns', slug: 'clean_architecture_patterns', concept: 'web_architecture',
        code1: 'const layers = ["Controller", "Service", "Repository"];\nconsole.log(layers.join(" -> "));', out1: 'Controller -> Service -> Repository',
        code2: 'const strategies = { card: x => x, ach: x => x * 0.99 };\nconsole.log(strategies.ach(100));', out2: '99',
        mcq: ['In layered backend architecture, where should HTTP status codes (`req`, `res`) live?', ['Only in the Controller/Route layer, keeping Service and Repository layers HTTP-agnostic', 'Inside SQL queries', 'Inside the database', 'In React CSS'], 'Only in the Controller/Route layer, keeping Service and Repository layers HTTP-agnostic'],
        blank: ['Injecting a repository into a service constructor is called ___ Injection.', 'Dependency'],
        fix: ['Fix `OrderService` so it calls `this.repo.save(order)` instead of a global array.', 'const GLOBAL = [];\nclass OrderService {\n  constructor(repo) { this.repo = repo; }\n  create(order) { GLOBAL.push(order); }\n}\n', 'class OrderService {\n  constructor(repo) { this.repo = repo; }\n  create(order) { return this.repo.save(order); }\n}\n', 'let saved = null; new OrderService({ save: o => { saved = o; } }).create({ id: 1 }); assert(saved.id === 1);'],
        write: ['Write `createService(repo)` with `getById(id)` throwing `"Not found"` if `repo.find(id)` returns `null`.', 'function createService(repo) {\n  \n}\n', 'function createService(repo) {\n  return { getById(id) { const item = repo.find(id); if (!item) throw new Error("Not found"); return item; } };\n}\n', 'const s = createService({ find: id => id === 1 ? { id: 1 } : null }); assert(s.getById(1).id === 1);']
      },
      { id: '17.2', title: 'Integration & End-to-End Testing Strategies', slug: 'integration_e2e_testing', concept: 'web_testing_pyramid',
        code1: 'const pyramid = { unit: "70%", integration: "20%", e2e: "10%" };\nconsole.log(pyramid.unit);', out1: '70%',
        code2: 'const status = 201;\nconsole.log(status === 201);', out2: 'true',
        mcq: ['What does an Integration Test verify that a pure Unit Test does not?', ['That multiple modules (e.g., Express route + validation + database repository) work together correctly', 'Only variable naming', 'CSS colors', 'Font loading'], 'That multiple modules (e.g., Express route + validation + database repository) work together correctly'],
        blank: ['Test real multi-page user journeys (login -> create -> verify) with ___-to-end tests.', 'end'],
        fix: ['Fix `assertApiContract(res, expectedStatus)` checking both status and JSON object body.', 'function assertApiContract(res, expectedStatus) {\n  return res.status === expectedStatus;\n}\n', 'function assertApiContract(res, expectedStatus) {\n  if (res.status !== expectedStatus) throw new Error("Status mismatch");\n  if (typeof res.body !== "object" || res.body === null) throw new Error("Body must be JSON object");\n  return true;\n}\n', 'assert(assertApiContract({ status: 200, body: { ok: true } }, 200) === true);'],
        write: ['Write `createSpy(returnVal)` returning a function that records `.calls` array and returns `returnVal`.', 'function createSpy(returnVal) {\n  \n}\n', 'function createSpy(returnVal) {\n  const fn = (...args) => { fn.calls.push(args); return returnVal; };\n  fn.calls = [];\n  return fn;\n}\n', 'const s = createSpy(42); assert(s("a") === 42 && s.calls.length === 1);']
      },
      { id: '17.3', title: 'Web Security Deep Dive: XSS, CSRF & CORS', slug: 'web_security_xss_csrf_cors', concept: 'web_security_deep',
        code1: 'const safeHeaders = { "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY" };\nconsole.log(safeHeaders["X-Frame-Options"]);', out1: 'DENY',
        code2: 'const url = "javascript:alert(1)";\nconsole.log(url.startsWith("https://"));', out2: 'false',
        mcq: ['Why validate user-provided `redirectUrl` or link `href` against `https://` / `http://`?', ['Blocks `javascript:` URI XSS payloads inside `<a href="...">`', 'Makes links open faster', 'Required by CSS', 'Compresses URLs'], 'Blocks `javascript:` URI XSS payloads inside `<a href="...">`'],
        blank: ['Prevent clickjacking attacks by setting `X-Frame-Options: ___` or CSP `frame-ancestors \'none\'`.', 'DENY'],
        fix: ['Fix `isSafeHref(url)` so `javascript:` and `data:` URLs return `false`.', 'function isSafeHref(url) {\n  return Boolean(url);\n}\n', 'function isSafeHref(url) {\n  return /^https?:\\/\\//i.test(String(url ?? "").trim());\n}\n', 'assert(isSafeHref("javascript:alert(1)") === false && isSafeHref("https://vyntax.dev") === true);'],
        write: ['Write `redactAuthHeaders(headers)` replacing `authorization` and `cookie` values (case-insensitive) with `"[REDACTED]"`.', 'function redactAuthHeaders(headers) {\n  \n}\n', 'function redactAuthHeaders(headers) {\n  const out = {};\n  for (const [k, v] of Object.entries(headers)) out[k] = ["authorization", "cookie"].includes(k.toLowerCase()) ? "[REDACTED]" : v;\n  return out;\n}\n', 'assert(redactAuthHeaders({ Authorization: "Bearer x", Host: "a" }).Authorization === "[REDACTED]");']
      },
      { id: '17.4', title: 'CI/CD Pipelines, Docker & Zero-Downtime Deployment', slug: 'cicd_docker_deployment', concept: 'web_cicd_deploy',
        code1: 'const stages = ["install", "lint", "test", "build", "deploy"];\nconsole.log(stages.indexOf("build"));', out1: '3',
        code2: 'const health = { status: "ok", uptimeSec: 120 };\nconsole.log(health.status);', out2: 'ok',
        mcq: ['Why run `npm ci` instead of `npm install` in CI/CD pipelines?', ['`npm ci` installs exact versions from `package-lock.json` and fails if `package.json` is out of sync', '`npm ci` skips dependencies', '`npm ci` deploys to AWS', 'It deletes tests'], '`npm ci` installs exact versions from `package-lock.json` and fails if `package.json` is out of sync'],
        blank: ['Expose a `/___` endpoint so load balancers know when a container is ready for traffic.', 'health'],
        fix: ['Fix `canDeploy(ciResult)` so deployment is blocked if any check failed or coverage < 80.', 'function canDeploy(ciResult) {\n  return ciResult.testsPassed;\n}\n', 'function canDeploy(ciResult) {\n  return Boolean(ciResult.lintPassed && ciResult.testsPassed && ciResult.coverage >= 80);\n}\n', 'assert(canDeploy({ lintPassed: true, testsPassed: true, coverage: 75 }) === false);'],
        write: ['Write `readinessCheck(deps)` returning `{ ready: true, status: 200 }` if all `Object.values(deps)` are `true`, else `{ ready: false, status: 503 }`.', 'function readinessCheck(deps) {\n  \n}\n', 'function readinessCheck(deps) {\n  const ready = Object.values(deps).every(Boolean);\n  return { ready, status: ready ? 200 : 503 };\n}\n', 'assert(readinessCheck({ db: true, redis: false }).status === 503);']
      },
      { id: '17.5', title: 'Monitoring, Structured Logs & Production Debugging', slug: 'monitoring_logging_debugging', concept: 'web_monitoring',
        code1: 'const log = JSON.stringify({ level: "error", reqId: "r-9", status: 500 });\nconsole.log(JSON.parse(log).reqId);', out1: 'r-9',
        code2: 'const latencies = [12, 18, 25, 110];\nconsole.log(Math.max(...latencies));', out2: '110',
        mcq: ['Why attach a `requestId` (correlation ID) to every HTTP request and log line?', ['Lets engineers trace a single user request across frontend, API, and database logs', 'Speeds up DNS', 'Encrypts cookies', 'Shrinks HTML'], 'Lets engineers trace a single user request across frontend, API, and database logs'],
        blank: ['Track the 95th or 99th ___ (`p95`/`p99`) latency rather than just the mean, because tail latency reveals worst-case user experience.', 'percentile'],
        fix: ['Fix `p95(latencies)` so it sorts numerically (not lexicographically!) before indexing.', 'function p95(latencies) {\n  const s = [...latencies].sort();\n  return s[Math.floor(0.95 * (s.length - 1))];\n}\n', 'function p95(latencies) {\n  const s = [...latencies].sort((a, b) => a - b);\n  return s[Math.floor(0.95 * (s.length - 1))];\n}\n', 'assert(p95([100, 20, 5, 10]) === 20);'],
        write: ['Write `errorRate(statuses)` returning percentage of `>= 500` statuses rounded to 2 decimals.', 'function errorRate(statuses) {\n  \n}\n', 'function errorRate(statuses) {\n  if (!statuses.length) return 0;\n  const errs = statuses.filter(s => s >= 500).length;\n  return Number(((errs / statuses.length) * 100).toFixed(2));\n}\n', 'assert(errorRate([200, 200, 500, 200]) === 25);']
      }
    ]
  }
];

module.exports = { UNIT_SPECS_4 };
