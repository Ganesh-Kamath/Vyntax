/**
 * Units 18–24 (Modern HTML5 APIs, CSS Animations & Architecture, Next.js Auth,
 * Real-Time WebSockets & Caching, Full-Stack Capstones & Production Mastery)
 * Completes the 24-unit, 20-stage, 120-lesson JavaScript + Web Development track.
 */
const UNIT_SPECS_5 = [
  {
    unitNum: 18, title: 'Modern HTML5 APIs, Canvas, Media & Accessibility',
    lessons: [
      { id: '18.1', title: 'HTML5 Canvas 2D Drawing & Animation', slug: 'html5_canvas_2d', concept: 'html_canvas',
        code1: 'const rect = { x: 10, y: 20, w: 100, h: 50 };\nconsole.log(rect.w * rect.h);', out1: '5000',
        code2: 'const fps = 60;\nconsole.log(Math.round(1000 / fps));', out2: '17',
        mcq: ['Which method returns the 2D drawing context from an HTML `<canvas>` element?', ['canvas.getContext("2d")', 'canvas.create2D()', 'canvas.draw()', 'canvas.context2d()'], 'canvas.getContext("2d")'],
        blank: ['Smoothly schedule the next frame of a Canvas animation using `___(loop)`.', 'requestAnimationFrame'],
        fix: ['Fix `clampCanvasX(x, width, boxW)` so a sprite stays inside `[0, width - boxW]`.', 'function clampCanvasX(x, width, boxW) {\n  return x;\n}\n', 'function clampCanvasX(x, width, boxW) {\n  return Math.max(0, Math.min(x, width - boxW));\n}\n', 'assert(clampCanvasX(-5, 300, 20) === 0 && clampCanvasX(295, 300, 20) === 280);'],
        write: ['Write `rectOverlap(a, b)` returning `true` if `{ x, y, w, h }` rectangles overlap.', 'function rectOverlap(a, b) {\n  \n}\n', 'function rectOverlap(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}\n', 'assert(rectOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }) === true);']
      },
      { id: '18.2', title: 'SVG Graphics, ViewBox & Accessible Icons', slug: 'svg_viewbox_icons', concept: 'html_svg',
        code1: 'const viewBox = "0 0 24 24";\nconsole.log(viewBox.split(" ").slice(2).join("x"));', out1: '24x24',
        code2: 'const decorative = true;\nconsole.log(decorative ? \'aria-hidden="true"\' : \'role="img"\');', out2: 'aria-hidden="true"',
        mcq: ['Why does an inline `<svg viewBox="0 0 24 24">` scale crisply at any resolution?', ['SVG paths are mathematical vectors rather than fixed pixel bitmaps', 'Browsers upscale PNGs automatically', 'SVG uses WebGL shaders', 'ViewBox locks DPI to 72'], 'SVG paths are mathematical vectors rather than fixed pixel bitmaps'],
        blank: ['Hide a purely decorative SVG icon from screen readers using `aria-___="true"`.', 'hidden'],
        fix: ['Fix `svgIconTag(label)` so icons with a label get `role="img" aria-label="..."` and decorative ones get `aria-hidden="true"`.', 'function svgIconTag(label) {\n  return `<svg></svg>`;\n}\n', 'function svgIconTag(label) {\n  return label ? `<svg role="img" aria-label="${label}"></svg>` : `<svg aria-hidden="true"></svg>`;\n}\n', 'assert(svgIconTag("Search").includes(\'aria-label="Search"\') && svgIconTag("").includes(\'aria-hidden="true"\'));'],
        write: ['Write `parseViewBox(vb)` returning `{ minX, minY, width, height }` numbers.', 'function parseViewBox(vb) {\n  \n}\n', 'function parseViewBox(vb) {\n  const [minX, minY, width, height] = vb.trim().split(/\\s+/).map(Number);\n  return { minX, minY, width, height };\n}\n', 'assert(parseViewBox("0 0 100 50").width === 100);']
      },
      { id: '18.3', title: 'HTML5 Audio, Video & Picture-in-Picture', slug: 'html5_audio_video', concept: 'html_media',
        code1: 'const sources = ["video.webm", "video.mp4"];\nconsole.log(sources[0].endsWith(".webm"));', out1: 'true',
        code2: 'const duration = 125;\nconsole.log(`${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, "0")}`);', out2: '2:05',
        mcq: ['Which HTML element provides closed captions or subtitles inside `<video>`?', ['<track kind="captions" src="subs.vtt" srclang="en">', '<subtitle>', '<caption-file>', '<meta name="captions">'], '<track kind="captions" src="subs.vtt" srclang="en">'],
        blank: ['Provide multiple video codecs inside `<video>` using nested `___` elements.', 'source'],
        fix: ['Fix `formatTimestamp(sec)` returning `"MM:SS"` with zero-padded seconds.', 'function formatTimestamp(sec) {\n  return `${Math.floor(sec / 60)}:${sec % 60}`;\n}\n', 'function formatTimestamp(sec) {\n  const m = Math.floor(sec / 60);\n  const s = Math.floor(sec % 60);\n  return `${m}:${String(s).padStart(2, "0")}`;\n}\n', 'assert(formatTimestamp(65) === "1:05");'],
        write: ['Write `clampVolume(v)` clamping a media volume number to `[0, 1]`.', 'function clampVolume(v) {\n  \n}\n', 'function clampVolume(v) {\n  return Math.max(0, Math.min(1, Number(v) || 0));\n}\n', 'assert(clampVolume(1.5) === 1 && clampVolume(-0.2) === 0);']
      },
      { id: '18.4', title: 'Drag & Drop, Clipboard & File Reader APIs', slug: 'drag_drop_clipboard_file', concept: 'html_drag_file',
        code1: 'const allowed = ["image/png", "image/jpeg"];\nconsole.log(allowed.includes("image/png"));', out1: 'true',
        code2: 'const maxBytes = 5 * 1024 * 1024;\nconsole.log(maxBytes);', out2: '5242880',
        mcq: ['In HTML5 Drag and Drop, why must `dragover` call `event.preventDefault()`?', ['The browser\'s default behavior disallows dropping unless `dragover` cancels it', 'It starts the download', 'It clears the clipboard', 'It stops CSS transitions'], 'The browser\'s default behavior disallows dropping unless `dragover` cancels it'],
        blank: ['Write text asynchronously to the system clipboard using `navigator.___.writeText(str)`.', 'clipboard'],
        fix: ['Fix `isValidUpload(file, maxBytes, types)` checking both size and MIME type.', 'function isValidUpload(file, maxBytes, types) {\n  return file.size <= maxBytes;\n}\n', 'function isValidUpload(file, maxBytes, types) {\n  return Boolean(file && file.size <= maxBytes && types.includes(file.type));\n}\n', 'assert(isValidUpload({ size: 100, type: "text/plain" }, 500, ["image/png"]) === false);'],
        write: ['Write `formatFileSize(bytes)` returning `"B"`, `"KB"`, or `"MB"` rounded to 1 decimal.', 'function formatFileSize(bytes) {\n  \n}\n', 'function formatFileSize(bytes) {\n  if (bytes < 1024) return `${bytes} B`;\n  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;\n  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;\n}\n', 'assert(formatFileSize(1536) === "1.5 KB");']
      },
      { id: '18.5', title: 'WAI-ARIA, Keyboard Navigation & Focus Management', slug: 'wai_aria_keyboard_focus', concept: 'web_a11y_aria',
        code1: 'const keys = ["Tab", "Escape", "Enter", "Space"];\nconsole.log(keys.includes("Escape"));', out1: 'true',
        code2: 'const expanded = false;\nconsole.log(String(!expanded));', out2: 'true',
        mcq: ['What is the First Rule of ARIA?', ['Prefer native semantic HTML (`<button>`, `<nav>`, `<dialog>`) over adding ARIA attributes to `<div>`', 'Add `role="button"` to every element', 'Disable Tab navigation', 'Use `tabindex="99"`'], 'Prefer native semantic HTML (`<button>`, `<nav>`, `<dialog>`) over adding ARIA attributes to `<div>`'],
        blank: ['Make an element programmatically focusable without putting it in the natural Tab order using `tabindex="___"`.', '-1'],
        fix: ['Fix `nextFocusIndex(current, total, key)` for ArrowDown/ArrowUp wrapping.', 'function nextFocusIndex(current, total, key) {\n  return current + 1;\n}\n', 'function nextFocusIndex(current, total, key) {\n  if (key === "ArrowDown") return (current + 1) % total;\n  if (key === "ArrowUp") return (current - 1 + total) % total;\n  return current;\n}\n', 'assert(nextFocusIndex(0, 3, "ArrowUp") === 2 && nextFocusIndex(2, 3, "ArrowDown") === 0);'],
        write: ['Write `ariaToggleAttrs(isOpen, controlsId)` returning `{ "aria-expanded": String(isOpen), "aria-controls": controlsId }`.', 'function ariaToggleAttrs(isOpen, controlsId) {\n  \n}\n', 'function ariaToggleAttrs(isOpen, controlsId) {\n  return { "aria-expanded": String(Boolean(isOpen)), "aria-controls": controlsId };\n}\n', 'assert(ariaToggleAttrs(true, "menu-1")["aria-expanded"] === "true");']
      }
    ]
  },
  {
    unitNum: 19, title: 'Modern CSS Architecture, Animations & Design Tokens',
    lessons: [
      { id: '19.1', title: 'CSS Custom Properties & Design Token Systems', slug: 'css_custom_properties_tokens', concept: 'css_tokens',
        code1: 'const tokens = { "--space-4": "16px", "--radius-md": "8px" };\nconsole.log(tokens["--space-4"]);', out1: '16px',
        code2: 'const theme = "dark";\nconsole.log(`[data-theme="${theme}"]`);', out2: '[data-theme="dark"]',
        mcq: ['Why define `--color-surface` and `--color-text` on `:root` and override them under `[data-theme="dark"]`?', ['All components update themes automatically without duplicating component CSS rules', 'CSS variables disable specificity', 'Browsers cache variables permanently', 'It removes the need for colors'], 'All components update themes automatically without duplicating component CSS rules'],
        blank: ['Read a CSS custom property `--accent` with a fallback `#3b82f6` via `var(--accent, ___)`.', '#3b82f6'],
        fix: ['Fix `resolveToken(tokens, name, fallback)` returning the token value or fallback.', 'function resolveToken(tokens, name, fallback) {\n  return tokens[name];\n}\n', 'function resolveToken(tokens, name, fallback) {\n  return tokens[name] ?? fallback;\n}\n', 'assert(resolveToken({ "--bg": "#000" }, "--fg", "#fff") === "#fff");'],
        write: ['Write `toCssVars(obj)` converting `{ primary: "#09f" }` into `"--primary: #09f;"`.', 'function toCssVars(obj) {\n  \n}\n', 'function toCssVars(obj) {\n  return Object.entries(obj).map(([k, v]) => `--${k}: ${v};`).join(" ");\n}\n', 'assert(toCssVars({ gap: "8px" }) === "--gap: 8px;");']
      },
      { id: '19.2', title: 'CSS Transitions, Keyframes & 60fps Performance', slug: 'css_transitions_keyframes', concept: 'css_animations',
        code1: 'const gpuProps = ["transform", "opacity"];\nconsole.log(gpuProps.join(", "));', out1: 'transform, opacity',
        code2: 'const reduced = true;\nconsole.log(reduced ? "0ms" : "300ms");', out2: '0ms',
        mcq: ['Which two CSS properties can browsers animate on the compositor thread without triggering layout or paint?', ['transform and opacity', 'width and height', 'top and left', 'margin and padding'], 'transform and opacity'],
        blank: ['Respect user motion sensitivity with `@media (prefers-___-motion: reduce)`.', 'reduced'],
        fix: ['Fix `isCompositorOnly(prop)` returning `true` only for `"transform"` and `"opacity"`.', 'function isCompositorOnly(prop) {\n  return prop === "top" || prop === "left";\n}\n', 'function isCompositorOnly(prop) {\n  return prop === "transform" || prop === "opacity";\n}\n', 'assert(isCompositorOnly("transform") && !isCompositorOnly("width"));'],
        write: ['Write `staggerDelay(index, stepMs = 50)` returning `"<N>ms"`.', 'function staggerDelay(index, stepMs = 50) {\n  \n}\n', 'function staggerDelay(index, stepMs = 50) {\n  return `${index * stepMs}ms`;\n}\n', 'assert(staggerDelay(3, 40) === "120ms");']
      },
      { id: '19.3', title: 'Container Queries, :has() & Modern CSS Selectors', slug: 'css_container_queries_has', concept: 'css_modern_selectors',
        code1: 'const containerW = 480;\nconsole.log(containerW >= 400 ? "2-col" : "1-col");', out1: '2-col',
        code2: 'const cardHasImg = true;\nconsole.log(cardHasImg ? "grid-with-thumb" : "text-only");', out2: 'grid-with-thumb',
        mcq: ['How do CSS Container Queries (`@container`) differ from `@media` queries?', ['They adapt a component\'s layout based on its parent container\'s size rather than the full viewport', 'They only work in Node.js', 'They replace Flexbox', 'They disable Grid'], 'They adapt a component\'s layout based on its parent container\'s size rather than the full viewport'],
        blank: ['Select a `.card` only if it contains an `<img>` using `.card:___(img)`.', 'has'],
        fix: ['Fix `pickCardColumns(containerWidth)` returning `1` (< 360), `2` (360–719), or `3` (>= 720).', 'function pickCardColumns(w) {\n  return w >= 360 ? 2 : 1;\n}\n', 'function pickCardColumns(w) {\n  if (w >= 720) return 3;\n  if (w >= 360) return 2;\n  return 1;\n}\n', 'assert(pickCardColumns(720) === 3 && pickCardColumns(500) === 2 && pickCardColumns(300) === 1);'],
        write: ['Write `clampFluidSize(minPx, maxPx, vwPx)` clamping `vwPx` between `minPx` and `maxPx`.', 'function clampFluidSize(minPx, maxPx, vwPx) {\n  \n}\n', 'function clampFluidSize(minPx, maxPx, vwPx) {\n  return Math.max(minPx, Math.min(maxPx, vwPx));\n}\n', 'assert(clampFluidSize(16, 32, 40) === 32 && clampFluidSize(16, 32, 12) === 16);']
      },
      { id: '19.4', title: 'CSS Cascade Layers (@layer) & BEM / Utility Architecture', slug: 'css_layers_architecture', concept: 'css_architecture',
        code1: 'const layers = ["reset", "base", "components", "utilities"];\nconsole.log(layers[layers.length - 1]);', out1: 'utilities',
        code2: 'const bem = "btn__icon--active";\nconsole.log(bem.split("--")[1]);', out2: 'active',
        mcq: ['In `@layer reset, base, utilities;`, which layer wins when selectors conflict?', ['`utilities` (later-declared layers beat earlier layers regardless of selector specificity)', '`reset`', 'Whichever file loaded first', 'Random'], '`utilities` (later-declared layers beat earlier layers regardless of selector specificity)'],
        blank: ['In BEM naming (`block__element--modifier`), `__` separates block from element and `___` denotes a modifier.', '--'],
        fix: ['Fix `bemClass(block, elem, mod)` building valid BEM class strings.', 'function bemClass(block, elem, mod) {\n  return block;\n}\n', 'function bemClass(block, elem, mod) {\n  let cls = elem ? `${block}__${elem}` : block;\n  if (mod) cls += `--${mod}`;\n  return cls;\n}\n', 'assert(bemClass("card", "title", "lg") === "card__title--lg" && bemClass("btn", "", "primary") === "btn--primary");'],
        write: ['Write `layerPrecedence(layers, name)` returning its 0-based priority index (higher wins).', 'function layerPrecedence(layers, name) {\n  \n}\n', 'function layerPrecedence(layers, name) {\n  return layers.indexOf(name);\n}\n', 'assert(layerPrecedence(["reset", "base", "utilities"], "utilities") === 2);']
      },
      { id: '19.5', title: 'Responsive Grids, Subgrid & Fluid Typography', slug: 'css_subgrid_fluid_type', concept: 'css_subgrid',
        code1: 'const minCol = 250, gap = 16, container = 800;\nconsole.log(Math.floor((container + gap) / (minCol + gap)));', out1: '3',
        code2: 'const ratio = 16 / 9;\nconsole.log(Math.round(900 / ratio));', out2: '506',
        mcq: ['What does `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` achieve?', ['Automatically wraps items into as many >=240px columns as fit without media queries', 'Fixes 4 columns always', 'Hides overflow', 'Centers vertically only'], 'Automatically wraps items into as many >=240px columns as fit without media queries'],
        blank: ['Allow a nested grid item to align with its parent\'s tracks using `grid-template-rows: ___`.', 'subgrid'],
        fix: ['Fix `autoFitColumns(containerW, minColW, gap)` returning at least `1`.', 'function autoFitColumns(containerW, minColW, gap) {\n  return Math.floor(containerW / minColW);\n}\n', 'function autoFitColumns(containerW, minColW, gap) {\n  return Math.max(1, Math.floor((containerW + gap) / (minColW + gap)));\n}\n', 'assert(autoFitColumns(200, 260, 16) === 1 && autoFitColumns(540, 250, 16) === 2);'],
        write: ['Write `aspectHeight(width, ratioW, ratioH)` returning rounded height.', 'function aspectHeight(width, ratioW, ratioH) {\n  \n}\n', 'function aspectHeight(width, ratioW, ratioH) {\n  return Math.round((width * ratioH) / ratioW);\n}\n', 'assert(aspectHeight(1600, 16, 9) === 900);']
      }
    ]
  },
  {
    unitNum: 20, title: 'Next.js Authentication, Route Handlers & Server Actions',
    lessons: [
      { id: '20.1', title: 'Next.js Route Handlers & Request Validation', slug: 'nextjs_route_handlers', concept: 'nextjs_routes',
        code1: 'const methods = ["GET", "POST", "PATCH", "DELETE"];\nconsole.log(methods.includes("POST"));', out1: 'true',
        code2: 'const status = 201;\nconsole.log(status >= 200 && status < 300);', out2: 'true',
        mcq: ['In Next.js App Router, where do HTTP API route handlers live?', ['`app/api/.../route.ts` exporting named `GET`, `POST`, etc. functions', '`public/api.js`', '`styles/route.css`', '`pages/_app.tsx`'], '`app/api/.../route.ts` exporting named `GET`, `POST`, etc. functions'],
        blank: ['Return a JSON response in a Next.js Route Handler with `NextResponse.___(data, { status: 200 })`.', 'json'],
        fix: ['Fix `validatePostBody(body)` requiring non-empty `title` and `content`.', 'function validatePostBody(body) {\n  return Boolean(body);\n}\n', 'function validatePostBody(body) {\n  return Boolean(body && typeof body.title === "string" && body.title.trim() && typeof body.content === "string" && body.content.trim());\n}\n', 'assert(validatePostBody({ title: "Hi", content: "" }) === false && validatePostBody({ title: "Hi", content: "World" }) === true);'],
        write: ['Write `apiError(message, status = 400)` returning `{ error: message, status }`.', 'function apiError(message, status = 400) {\n  \n}\n', 'function apiError(message, status = 400) {\n  return { error: message, status };\n}\n', 'assert(apiError("Unauthorized", 401).status === 401);']
      },
      { id: '20.2', title: 'Server Actions & Revalidation Patterns', slug: 'nextjs_server_actions', concept: 'nextjs_actions',
        code1: 'const directive = "use server";\nconsole.log(directive.startsWith("use "));', out1: 'true',
        code2: 'const paths = ["/dashboard", "/posts"];\nconsole.log(paths.length);', out2: '2',
        mcq: ['Why call `revalidatePath("/posts")` at the end of a Server Action that creates a post?', ['Invalidates Next.js\'s cached route data so the UI immediately reflects the new post', 'Restarts the Node server', 'Clears browser localStorage', 'Deletes the database'], 'Invalidates Next.js\'s cached route data so the UI immediately reflects the new post'],
        blank: ['Mark an async function as a Next.js Server Action with the `"use ___"` directive.', 'server'],
        fix: ['Fix `parseFormFields(entries)` converting `[key, val]` pairs into a trimmed object.', 'function parseFormFields(entries) {\n  return Object.fromEntries(entries);\n}\n', 'function parseFormFields(entries) {\n  const out = {};\n  for (const [k, v] of entries) out[k] = typeof v === "string" ? v.trim() : v;\n  return out;\n}\n', 'assert(parseFormFields([["name", "  Ada  "]]).name === "Ada");'],
        write: ['Write `actionResult(ok, dataOrError)` returning `{ ok: true, data }` or `{ ok: false, error }`.', 'function actionResult(ok, dataOrError) {\n  \n}\n', 'function actionResult(ok, dataOrError) {\n  return ok ? { ok: true, data: dataOrError } : { ok: false, error: dataOrError };\n}\n', 'assert(actionResult(false, "Invalid").error === "Invalid");']
      },
      { id: '20.3', title: 'Session Cookies, JWT & Protected Middleware', slug: 'nextjs_session_middleware', concept: 'nextjs_auth',
        code1: 'const protectedPaths = ["/dashboard", "/settings"];\nconsole.log(protectedPaths.some(p => "/dashboard/billing".startsWith(p)));', out1: 'true',
        code2: 'const cookieFlags = { httpOnly: true, sameSite: "lax", secure: true };\nconsole.log(cookieFlags.httpOnly);', out2: 'true',
        mcq: ['Why verify session cookies in Next.js `middleware.ts` AND inside Server Actions/Route Handlers?', ['Defense in depth: middleware handles fast redirects while each mutation re-verifies auth at the data boundary', 'Middleware cannot read headers', 'Cookies only exist in dev', 'Server Actions run in CSS'], 'Defense in depth: middleware handles fast redirects while each mutation re-verifies auth at the data boundary'],
        blank: ['Protect session tokens from JavaScript `document.cookie` theft by setting the `___` cookie flag.', 'httpOnly'],
        fix: ['Fix `shouldRedirectToLogin(pathname, isAuthed, protectedPrefixes)` returning `true` when unauthenticated on a protected path.', 'function shouldRedirectToLogin(pathname, isAuthed, prefixes) {\n  return !isAuthed;\n}\n', 'function shouldRedirectToLogin(pathname, isAuthed, prefixes) {\n  return !isAuthed && prefixes.some(p => pathname.startsWith(p));\n}\n', 'assert(shouldRedirectToLogin("/about", false, ["/dashboard"]) === false && shouldRedirectToLogin("/dashboard/x", false, ["/dashboard"]) === true);'],
        write: ['Write `safeCallbackUrl(raw)` returning `raw` only if it starts with `"/"` and not `"//"`, else `"/"`.', 'function safeCallbackUrl(raw) {\n  \n}\n', 'function safeCallbackUrl(raw) {\n  return typeof raw === "string" && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";\n}\n', 'assert(safeCallbackUrl("https://evil.com") === "/" && safeCallbackUrl("/app") === "/app");']
      },
      { id: '20.4', title: 'Optimistic UI Updates & Error Rollback', slug: 'optimistic_ui_rollback', concept: 'nextjs_optimistic',
        code1: 'const items = [{ id: 1, liked: false }];\nconsole.log(items.map(i => ({ ...i, liked: true }))[0].liked);', out1: 'true',
        code2: 'const rollbackNeeded = true;\nconsole.log(rollbackNeeded ? "restore snapshot" : "commit");', out2: 'restore snapshot',
        mcq: ['What must happen if an optimistic UI mutation fails on the server?', ['Roll back local state to the previous snapshot and surface a clear error message', 'Reload the entire browser', 'Ignore the error', 'Delete localStorage'], 'Roll back local state to the previous snapshot and surface a clear error message'],
        blank: ['React 19 provides `use___` to manage optimistic pending state during async transitions.', 'Optimistic'],
        fix: ['Fix `toggleTodoOptimistic(todos, id)` so it does not mutate the original array.', 'function toggleTodoOptimistic(todos, id) {\n  const t = todos.find(x => x.id === id); if (t) t.done = !t.done; return todos;\n}\n', 'function toggleTodoOptimistic(todos, id) {\n  return todos.map(t => t.id === id ? { ...t, done: !t.done } : t);\n}\n', 'const orig = [{ id: 1, done: false }]; const next = toggleTodoOptimistic(orig, 1); assert(orig[0].done === false && next[0].done === true);'],
        write: ['Write `applyOptimisticAdd(list, item)` returning a new array with `{ ...item, pending: true }`.', 'function applyOptimisticAdd(list, item) {\n  \n}\n', 'function applyOptimisticAdd(list, item) {\n  return [...list, { ...item, pending: true }];\n}\n', 'assert(applyOptimisticAdd([], { id: 1 })[0].pending === true);']
      },
      { id: '20.5', title: 'Streaming SSR, Suspense Boundaries & Metadata', slug: 'streaming_ssr_suspense', concept: 'nextjs_streaming',
        code1: 'const meta = { title: "VYNTAX | Courses", description: "Interactive coding" };\nconsole.log(meta.title);', out1: 'VYNTAX | Courses',
        code2: 'const shellMs = 40, slowDataMs = 450;\nconsole.log(shellMs < slowDataMs);', out2: 'true',
        mcq: ['How does wrapping a slow server component in `<Suspense fallback={<Skeleton />}>` improve perceived speed?', ['The browser immediately receives and paints the page shell while the slow data streams in', 'It cancels the database query', 'It disables SSR', 'It converts HTML to PDF'], 'The browser immediately receives and paints the page shell while the slow data streams in'],
        blank: ['In Next.js App Router, placing a `___` file in a route segment automatically wraps the page in a Suspense fallback.', 'loading.tsx'],
        fix: ['Fix `buildPageMeta(title, site = "VYNTAX")` returning `{ title: `${title} | ${site}` }`.', 'function buildPageMeta(title, site = "VYNTAX") {\n  return { title };\n}\n', 'function buildPageMeta(title, site = "VYNTAX") {\n  return { title: title ? `${title} | ${site}` : site };\n}\n', 'assert(buildPageMeta("Lessons").title === "Lessons | VYNTAX");'],
        write: ['Write `mergeUniqueIds(cached, fresh)` returning deduplicated IDs preserving order.', 'function mergeUniqueIds(cached, fresh) {\n  \n}\n', 'function mergeUniqueIds(cached, fresh) {\n  return [...new Set([...cached, ...fresh])];\n}\n', 'assert(JSON.stringify(mergeUniqueIds([1, 2], [2, 3])) === "[1,2,3]");']
      }
    ]
  },
  {
    unitNum: 21, title: 'Real-Time WebSockets, Caching & Distributed State',
    lessons: [
      { id: '21.1', title: 'WebSocket Handshake, Heartbeats & Reconnects', slug: 'websockets_heartbeat_reconnect', concept: 'ws_reconnect',
        code1: 'const backoff = (attempt) => Math.min(30000, 500 * 2 ** attempt);\nconsole.log(backoff(3));', out1: '4000',
        code2: 'const msg = JSON.stringify({ type: "ping", ts: 100 });\nconsole.log(JSON.parse(msg).type);', out2: 'ping',
        mcq: ['Why use exponential backoff with jitter when reconnecting dropped WebSockets?', ['Prevents all disconnected clients from hammering the server simultaneously (thundering herd)', 'Compresses frames', 'Bypasses TLS', 'Disables heartbeats'], 'Prevents all disconnected clients from hammering the server simultaneously (thundering herd)'],
        blank: ['Send periodic `ping`/`___` heartbeats to detect half-open WebSocket connections.', 'pong'],
        fix: ['Fix `computeBackoffMs(attempt, baseMs = 500, capMs = 16000)` so it never exceeds `capMs`.', 'function computeBackoffMs(attempt, baseMs = 500, capMs = 16000) {\n  return baseMs * 2 ** attempt;\n}\n', 'function computeBackoffMs(attempt, baseMs = 500, capMs = 16000) {\n  return Math.min(capMs, baseMs * 2 ** attempt);\n}\n', 'assert(computeBackoffMs(10, 500, 16000) === 16000);'],
        write: ['Write `parseWsFrame(raw)` returning parsed JSON object or `null` if invalid.', 'function parseWsFrame(raw) {\n  \n}\n', 'function parseWsFrame(raw) {\n  try { return JSON.parse(raw); } catch { return null; }\n}\n', 'assert(parseWsFrame("{bad") === null && parseWsFrame(\'{"type":"chat"}\').type === "chat");']
      },
      { id: '21.2', title: 'Server-Sent Events (SSE) vs WebSockets vs Polling', slug: 'sse_vs_websockets_polling', concept: 'realtime_transport',
        code1: 'const eventStr = "event: tick\\ndata: {\\"price\\":42}\\n\\n";\nconsole.log(eventStr.includes("data:"));', out1: 'true',
        code2: 'const mode = "one-way-feed";\nconsole.log(mode === "one-way-feed" ? "SSE" : "WebSocket");', out2: 'SSE',
        mcq: ['When is Server-Sent Events (SSE) simpler and better than WebSockets?', ['Unidirectional server-to-client streams (live feeds, AI token streaming, notifications) over plain HTTP', 'Binary multiplayer game physics', 'Peer-to-peer video', 'Offline SQL'], 'Unidirectional server-to-client streams (live feeds, AI token streaming, notifications) over plain HTTP'],
        blank: ['In the browser, consume an SSE stream using `new ___("/api/stream")`.', 'EventSource'],
        fix: ['Fix `formatSseEvent(eventName, payload)` so it ends with a double newline `\\n\\n`.', 'function formatSseEvent(eventName, payload) {\n  return `event: ${eventName}\\ndata: ${JSON.stringify(payload)}`;\n}\n', 'function formatSseEvent(eventName, payload) {\n  return `event: ${eventName}\\ndata: ${JSON.stringify(payload)}\\n\\n`;\n}\n', 'assert(formatSseEvent("msg", { ok: true }).endsWith("\\n\\n"));'],
        write: ['Write `chooseTransport(needsBidirectional, lowLatencyBinary)` returning `"WebSocket"` or `"SSE"`.', 'function chooseTransport(needsBidirectional, lowLatencyBinary) {\n  \n}\n', 'function chooseTransport(needsBidirectional, lowLatencyBinary) {\n  return needsBidirectional || lowLatencyBinary ? "WebSocket" : "SSE";\n}\n', 'assert(chooseTransport(false, false) === "SSE" && chooseTransport(true, false) === "WebSocket");']
      },
      { id: '21.3', title: 'HTTP Caching, ETags & Cache-Control Headers', slug: 'http_caching_etags', concept: 'http_caching',
        code1: 'const header = "public, max-age=31536000, immutable";\nconsole.log(header.includes("immutable"));', out1: 'true',
        code2: 'const etagMatch = \'"v1"\' === \'"v1"\';\nconsole.log(etagMatch ? 304 : 200);', out2: '304',
        mcq: ['What HTTP status code does a server return when the client\'s `If-None-Match` ETag still matches the resource?', ['304 Not Modified', '201 Created', '404 Not Found', '502 Bad Gateway'], '304 Not Modified'],
        blank: ['Prevent caching of sensitive user-specific API responses with `Cache-Control: no-___`.', 'store'],
        fix: ['Fix `shouldReturn304(clientEtag, serverEtag)` checking both are non-empty and equal.', 'function shouldReturn304(clientEtag, serverEtag) {\n  return clientEtag === serverEtag;\n}\n', 'function shouldReturn304(clientEtag, serverEtag) {\n  return Boolean(clientEtag && serverEtag && clientEtag === serverEtag);\n}\n', 'assert(shouldReturn304("", "") === false && shouldReturn304("v2", "v2") === true);'],
        write: ['Write `buildCacheControl(maxAgeSec, isPublic = true)` returning the header string.', 'function buildCacheControl(maxAgeSec, isPublic = true) {\n  \n}\n', 'function buildCacheControl(maxAgeSec, isPublic = true) {\n  return `${isPublic ? "public" : "private"}, max-age=${maxAgeSec}`;\n}\n', 'assert(buildCacheControl(60, false) === "private, max-age=60");']
      },
      { id: '21.4', title: 'In-Memory & Redis-Style TTL Caching Patterns', slug: 'ttl_caching_patterns', concept: 'ttl_cache',
        code1: 'const ttlMs = 5000, now = 10000, expiresAt = 14000;\nconsole.log(now < expiresAt);', out1: 'true',
        code2: 'const hits = 80, misses = 20;\nconsole.log(hits / (hits + misses));', out2: '0.8',
        mcq: ['In the Cache-Aside pattern, what happens on a cache miss?', ['The app reads from the database, stores the result in cache with a TTL, and returns it', 'The app returns 404', 'The cache writes to disk only', 'The database is deleted'], 'The app reads from the database, stores the result in cache with a TTL, and returns it'],
        blank: ['Every cached entry should include a `___` (Time-To-Live) so stale data eventually expires.', 'TTL'],
        fix: ['Fix `createTtlCache()` `get(key, now)` so expired keys return `null`.', 'function createTtlCache() {\n  const m = new Map();\n  return { set(k, v, ttl, now) { m.set(k, { v, exp: now + ttl }); }, get(k, now) { return m.get(k)?.v ?? null; } };\n}\n', 'function createTtlCache() {\n  const m = new Map();\n  return { set(k, v, ttl, now) { m.set(k, { v, exp: now + ttl }); }, get(k, now) { const e = m.get(k); if (!e || now >= e.exp) { m.delete(k); return null; } return e.v; } };\n}\n', 'const c = createTtlCache(); c.set("a", 1, 100, 1000); assert(c.get("a", 1050) === 1 && c.get("a", 1100) === null);'],
        write: ['Write `hitRatio(hits, misses)` returning hit rate between `0` and `1` (or `0` if total is `0`).', 'function hitRatio(hits, misses) {\n  \n}\n', 'function hitRatio(hits, misses) {\n  const total = hits + misses;\n  return total === 0 ? 0 : hits / total;\n}\n', 'assert(hitRatio(3, 1) === 0.75 && hitRatio(0, 0) === 0);']
      },
      { id: '21.5', title: 'Background Jobs, Idempotency Keys & Retries', slug: 'background_jobs_idempotency', concept: 'idempotency_jobs',
        code1: 'const seen = new Set(["idem-1"]);\nconsole.log(seen.has("idem-1"));', out1: 'true',
        code2: 'const queue = ["email", "invoice"];\nconsole.log(queue.shift());', out2: 'email',
        mcq: ['Why require an `Idempotency-Key` header on payment or order-creation POST endpoints?', ['Safely returns the original result if a network retry sends the exact same request twice', 'Speeds up CSS', 'Replaces HTTPS', 'Compresses JSON'], 'Safely returns the original result if a network retry sends the exact same request twice'],
        blank: ['Operations that produce the same result whether executed once or multiple times are called ___.', 'idempotent'],
        fix: ['Fix `createIdempotentStore()` so duplicate keys return the cached response without re-running `fn`.', 'function createIdempotentStore() {\n  return (key, fn) => fn();\n}\n', 'function createIdempotentStore() {\n  const cache = new Map();\n  return (key, fn) => { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); };\n}\n', 'let n = 0; const run = createIdempotentStore(); assert(run("k1", () => ++n) === 1 && run("k1", () => ++n) === 1);'],
        write: ['Write `partitionJobs(jobs)` splitting `{ id, priority }` into `{ high, normal }` where `priority === "high"`.', 'function partitionJobs(jobs) {\n  \n}\n', 'function partitionJobs(jobs) {\n  return { high: jobs.filter(j => j.priority === "high"), normal: jobs.filter(j => j.priority !== "high") };\n}\n', 'assert(partitionJobs([{ id: 1, priority: "high" }, { id: 2, priority: "low" }]).high.length === 1);']
      }
    ]
  },
  {
    unitNum: 22, title: 'Full-Stack Capstone I: E-Commerce & Checkout Architecture',
    lessons: [
      { id: '22.1', title: 'Product Catalog Filtering, Search & Sorting', slug: 'ecommerce_catalog_filtering', concept: 'capstone_catalog',
        code1: 'const items = [{ name: "Keyboard", price: 99 }, { name: "Mouse", price: 49 }];\nconsole.log([...items].sort((a, b) => a.price - b.price)[0].name);', out1: 'Mouse',
        code2: 'const q = "key";\nconsole.log("Mechanical Keyboard".toLowerCase().includes(q));', out2: 'true',
        mcq: ['Why store monetary prices in integer cents (`4999`) instead of floating-point dollars (`49.99`)?', ['Avoids IEEE-754 floating-point rounding bugs like `0.1 + 0.2 === 0.30000000000000004`', 'Integers cannot be multiplied', 'JSON does not support decimals', 'Floats are illegal in SQL'], 'Avoids IEEE-754 floating-point rounding bugs like `0.1 + 0.2 === 0.30000000000000004`'],
        blank: ['Store money in integer ___ (e.g., `1999` for `$19.99`) to guarantee exact arithmetic.', 'cents'],
        fix: ['Fix `filterProducts(products, query, maxCents)` matching case-insensitive `name` and `priceCents <= maxCents`.', 'function filterProducts(products, query, maxCents) {\n  return products.filter(p => p.priceCents <= maxCents);\n}\n', 'function filterProducts(products, query, maxCents) {\n  const q = query.trim().toLowerCase();\n  return products.filter(p => p.name.toLowerCase().includes(q) && p.priceCents <= maxCents);\n}\n', 'assert(filterProducts([{ name: "Pro Mouse", priceCents: 4000 }, { name: "Desk", priceCents: 9000 }], "mouse", 5000).length === 1);'],
        write: ['Write `formatCents(cents)` returning `"$19.99"` for `1999`.', 'function formatCents(cents) {\n  \n}\n', 'function formatCents(cents) {\n  return `$${(cents / 100).toFixed(2)}`;\n}\n', 'assert(formatCents(1999) === "$19.99" && formatCents(500) === "$5.00");']
      },
      { id: '22.2', title: 'Shopping Cart State, Quantities & Discounts', slug: 'ecommerce_cart_state', concept: 'capstone_cart',
        code1: 'const cart = [{ priceCents: 1500, qty: 2 }, { priceCents: 500, qty: 1 }];\nconsole.log(cart.reduce((s, i) => s + i.priceCents * i.qty, 0));', out1: '3500',
        code2: 'const discountPct = 20;\nconsole.log(Math.round(1000 * (1 - discountPct / 100)));', out2: '800',
        mcq: ['Why must the backend recompute order totals from authoritative database product prices at checkout?', ['Client-submitted totals or prices can be tampered with in DevTools or curl', 'Browsers cannot add numbers', 'Carts expire in 1 second', 'JSON strips numbers'], 'Client-submitted totals or prices can be tampered with in DevTools or curl'],
        blank: ['Never trust client-supplied prices; always recompute the checkout total on the ___.', 'server'],
        fix: ['Fix `addToCart(cart, item)` incrementing `qty` if `item.id` already exists without mutating `cart`.', 'function addToCart(cart, item) {\n  return [...cart, { ...item, qty: 1 }];\n}\n', 'function addToCart(cart, item) {\n  const found = cart.find(c => c.id === item.id);\n  return found ? cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c) : [...cart, { ...item, qty: 1 }];\n}\n', 'const c = addToCart([{ id: "a", qty: 1 }], { id: "a" }); assert(c.length === 1 && c[0].qty === 2);'],
        write: ['Write `computeCartTotal(cart, discountPct = 0)` returning integer cents after discount.', 'function computeCartTotal(cart, discountPct = 0) {\n  \n}\n', 'function computeCartTotal(cart, discountPct = 0) {\n  const sub = cart.reduce((s, i) => s + i.priceCents * i.qty, 0);\n  return Math.round(sub * (1 - discountPct / 100));\n}\n', 'assert(computeCartTotal([{ priceCents: 1000, qty: 2 }], 10) === 1800);']
      },
      { id: '22.3', title: 'Inventory Reservation & Transactional Orders', slug: 'ecommerce_inventory_transactions', concept: 'capstone_inventory',
        code1: 'const stock = { sku1: 3 };\nconsole.log(stock.sku1 >= 2);', out1: 'true',
        code2: 'const statusFlow = ["pending", "paid", "shipped"];\nconsole.log(statusFlow[1]);', out2: 'paid',
        mcq: ['Why decrement inventory and create the order inside a single database transaction?', ['Prevents overselling or partial writes if either step fails under concurrent checkouts', 'Transactions make SQL optional', 'They disable indexes', 'They compress images'], 'Prevents overselling or partial writes if either step fails under concurrent checkouts'],
        blank: ['Database transactions guarantee ACID properties: Atomicity, Consistency, Isolation, and ___.', 'Durability'],
        fix: ['Fix `reserveStock(inventory, orderItems)` returning `null` if any SKU has insufficient stock.', 'function reserveStock(inventory, orderItems) {\n  const next = { ...inventory };\n  for (const { sku, qty } of orderItems) next[sku] -= qty;\n  return next;\n}\n', 'function reserveStock(inventory, orderItems) {\n  const next = { ...inventory };\n  for (const { sku, qty } of orderItems) {\n    if ((next[sku] ?? 0) < qty) return null;\n    next[sku] -= qty;\n  }\n  return next;\n}\n', 'assert(reserveStock({ a: 1 }, [{ sku: "a", qty: 2 }]) === null);'],
        write: ['Write `canTransitionOrder(from, to)` allowing `pending->paid`, `paid->shipped`, `pending->cancelled`.', 'function canTransitionOrder(from, to) {\n  \n}\n', 'function canTransitionOrder(from, to) {\n  const allowed = { pending: ["paid", "cancelled"], paid: ["shipped"] };\n  return (allowed[from] || []).includes(to);\n}\n', 'assert(canTransitionOrder("pending", "paid") === true && canTransitionOrder("shipped", "pending") === false);']
      },
      { id: '22.4', title: 'Webhook Verification & Payment Fulfillment', slug: 'ecommerce_webhooks_fulfillment', concept: 'capstone_webhooks',
        code1: 'const evt = { id: "evt_1", type: "checkout.session.completed" };\nconsole.log(evt.type.split(".").pop());', out1: 'completed',
        code2: 'const verified = true;\nconsole.log(verified ? 200 : 400);', out2: '200',
        mcq: ['Why must payment webhook endpoints verify the provider\'s cryptographic signature header?', ['Ensures the webhook genuinely came from the payment provider and was not forged by an attacker', 'Encrypts HTML', 'Speeds up CSS', 'Avoids JSON parsing'], 'Ensures the webhook genuinely came from the payment provider and was not forged by an attacker'],
        blank: ['Payment webhooks must be ___ so duplicate deliveries of the same event ID do not double-fulfill an order.', 'idempotent'],
        fix: ['Fix `processWebhookEvent(processedIds, evt)` returning `false` if already processed, else recording and returning `true`.', 'function processWebhookEvent(processedIds, evt) {\n  processedIds.add(evt.id); return true;\n}\n', 'function processWebhookEvent(processedIds, evt) {\n  if (processedIds.has(evt.id)) return false;\n  processedIds.add(evt.id); return true;\n}\n', 'const s = new Set(); assert(processWebhookEvent(s, { id: "e1" }) === true && processWebhookEvent(s, { id: "e1" }) === false);'],
        write: ['Write `constantTimeEquals(a, b)` comparing two equal-length strings without early return.', 'function constantTimeEquals(a, b) {\n  \n}\n', 'function constantTimeEquals(a, b) {\n  if (a.length !== b.length) return false;\n  let diff = 0;\n  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);\n  return diff === 0;\n}\n', 'assert(constantTimeEquals("abc", "abc") === true && constantTimeEquals("abc", "abd") === false);']
      },
      { id: '22.5', title: 'Admin Analytics & Order Export Pipelines', slug: 'ecommerce_analytics_export', concept: 'capstone_analytics',
        code1: 'const orders = [{ total: 2000 }, { total: 3500 }];\nconsole.log(orders.reduce((s, o) => s + o.total, 0));', out1: '5500',
        code2: 'const csvRow = ["ord_1", "paid", 2000].join(",");\nconsole.log(csvRow);', out2: 'ord_1,paid,2000',
        mcq: ['Why compute revenue aggregations in SQL or a dedicated analytics query instead of fetching all rows to the browser?', ['Keeps network payloads small and leverages database indexes and aggregation engines', 'Browsers cannot sum arrays', 'SQL has no SUM', 'JSON forbids arrays'], 'Keeps network payloads small and leverages database indexes and aggregation engines'],
        blank: ['Escape commas and quotes when exporting tabular order data to ___ format.', 'CSV'],
        fix: ['Fix `summarizeRevenue(orders)` summing only `paid` or `shipped` orders.', 'function summarizeRevenue(orders) {\n  return orders.reduce((s, o) => s + o.total, 0);\n}\n', 'function summarizeRevenue(orders) {\n  return orders.filter(o => o.status === "paid" || o.status === "shipped").reduce((s, o) => s + o.total, 0);\n}\n', 'assert(summarizeRevenue([{ status: "paid", total: 100 }, { status: "cancelled", total: 500 }]) === 100);'],
        write: ['Write `toCsvLine(values)` quoting any value containing a comma or quote.', 'function toCsvLine(values) {\n  \n}\n', 'function toCsvLine(values) {\n  return values.map(v => { const s = String(v); return /[",]/.test(s) ? `"${s.replace(/"/g, \'""\')}"` : s; }).join(",");\n}\n', 'assert(toCsvLine(["a,b", 12]) === \'"a,b",12\');']
      }
    ]
  },
  {
    unitNum: 23, title: 'Full-Stack Capstone II: Real-Time Collaborative SaaS',
    lessons: [
      { id: '23.1', title: 'Multi-Tenant Workspaces & Role-Based Access', slug: 'saas_multitenant_rbac', concept: 'saas_rbac',
        code1: 'const perms = { owner: ["read", "write", "admin"], viewer: ["read"] };\nconsole.log(perms.viewer.includes("write"));', out1: 'false',
        code2: 'const tenantId = "org_42";\nconsole.log(tenantId.startsWith("org_"));', out2: 'true',
        mcq: ['What is the most critical rule in multi-tenant SaaS APIs?', ['Every database query must scope records by the authenticated user\'s authorized `tenantId`', 'Share one global admin password', 'Trust `tenantId` from query string without checking membership', 'Disable auth on PATCH'], 'Every database query must scope records by the authenticated user\'s authorized `tenantId`'],
        blank: ['Enforcing permissions by user role (`owner`, `editor`, `viewer`) is called ___ (Role-Based Access Control).', 'RBAC'],
        fix: ['Fix `canAccessResource(user, resource)` requiring matching `tenantId` and non-viewer role for writes.', 'function canAccessResource(user, resource, action) {\n  return user.tenantId === resource.tenantId;\n}\n', 'function canAccessResource(user, resource, action) {\n  if (user.tenantId !== resource.tenantId) return false;\n  return action === "read" ? true : user.role === "owner" || user.role === "editor";\n}\n', 'assert(canAccessResource({ tenantId: "t1", role: "viewer" }, { tenantId: "t1" }, "write") === false);'],
        write: ['Write `scopeByTenant(rows, tenantId)` returning only rows belonging to `tenantId`.', 'function scopeByTenant(rows, tenantId) {\n  \n}\n', 'function scopeByTenant(rows, tenantId) {\n  return rows.filter(r => r.tenantId === tenantId);\n}\n', 'assert(scopeByTenant([{ id: 1, tenantId: "a" }, { id: 2, tenantId: "b" }], "a").length === 1);']
      },
      { id: '23.2', title: 'Real-Time Presence & Cursor Broadcasts', slug: 'saas_realtime_presence', concept: 'saas_presence',
        code1: 'const active = new Map([["u1", { name: "Ada", x: 120 }]]);\nconsole.log(active.get("u1").name);', out1: 'Ada',
        code2: 'const staleMs = 15000;\nconsole.log(staleMs / 1000);', out2: '15',
        mcq: ['Why throttle high-frequency pointer/cursor events before sending them over WebSockets?', ['Caps network traffic (e.g. 20 updates/sec) while keeping collaborative cursors smooth', 'Stops mouse movement', 'Encrypts coordinates', 'Clears the DOM'], 'Caps network traffic (e.g. 20 updates/sec) while keeping collaborative cursors smooth'],
        blank: ['Remove stale presence entries when no heartbeat arrives within a timeout window using a ___ sweep.', 'TTL'],
        fix: ['Fix `prunePresence(users, now, timeoutMs)` removing users whose `lastSeen` is older than `timeoutMs`.', 'function prunePresence(users, now, timeoutMs) {\n  return users;\n}\n', 'function prunePresence(users, now, timeoutMs) {\n  return users.filter(u => now - u.lastSeen <= timeoutMs);\n}\n', 'assert(prunePresence([{ id: 1, lastSeen: 100 }, { id: 2, lastSeen: 950 }], 1000, 100).length === 1);'],
        write: ['Write `upsertPresence(list, user)` updating existing user by `id` or appending.', 'function upsertPresence(list, user) {\n  \n}\n', 'function upsertPresence(list, user) {\n  return list.some(u => u.id === user.id) ? list.map(u => u.id === user.id ? user : u) : [...list, user];\n}\n', 'assert(upsertPresence([{ id: 1, x: 0 }], { id: 1, x: 5 })[0].x === 5);']
      },
      { id: '23.3', title: 'Conflict Resolution: Versions, LWW & Audit Logs', slug: 'saas_conflict_resolution', concept: 'saas_conflicts',
        code1: 'const doc = { version: 4, title: "Spec" };\nconsole.log(doc.version + 1);', out1: '5',
        code2: 'const tsA = 100, tsB = 200;\nconsole.log(tsB > tsA ? "B wins" : "A wins");', out2: 'B wins',
        mcq: ['How does Optimistic Concurrency Control (`version` check) prevent lost updates?', ['Rejects a write with `409 Conflict` if the stored `version` changed since the client read it', 'Locks the whole internet', 'Overwrites silently', 'Deletes history'], 'Rejects a write with `409 Conflict` if the stored `version` changed since the client read it'],
        blank: ['Return HTTP status `___` (Conflict) when an optimistic version check fails.', '409'],
        fix: ['Fix `applyVersionedUpdate(doc, expectedVersion, patch)` returning `null` on version mismatch.', 'function applyVersionedUpdate(doc, expectedVersion, patch) {\n  return { ...doc, ...patch, version: doc.version + 1 };\n}\n', 'function applyVersionedUpdate(doc, expectedVersion, patch) {\n  if (doc.version !== expectedVersion) return null;\n  return { ...doc, ...patch, version: doc.version + 1 };\n}\n', 'assert(applyVersionedUpdate({ version: 2, title: "A" }, 1, { title: "B" }) === null);'],
        write: ['Write `lwwMerge(a, b)` returning the record with the larger `updatedAt` timestamp.', 'function lwwMerge(a, b) {\n  \n}\n', 'function lwwMerge(a, b) {\n  return b.updatedAt >= a.updatedAt ? b : a;\n}\n', 'assert(lwwMerge({ v: 1, updatedAt: 10 }, { v: 2, updatedAt: 20 }).v === 2);']
      },
      { id: '23.4', title: 'Notification Feeds & Unread Counters', slug: 'saas_notifications_feeds', concept: 'saas_notifications',
        code1: 'const notifs = [{ id: 1, read: false }, { id: 2, read: true }];\nconsole.log(notifs.filter(n => !n.read).length);', out1: '1',
        code2: 'const badge = 120;\nconsole.log(badge > 99 ? "99+" : String(badge));', out2: '99+',
        mcq: ['Why store a `readAt` timestamp instead of only a boolean `read` flag on notifications?', ['Enables audit trails, syncing across devices, and "mark all read before timestamp T" queries', 'Booleans do not work in JS', 'Timestamps are smaller than 1 bit', 'CSS requires dates'], 'Enables audit trails, syncing across devices, and "mark all read before timestamp T" queries'],
        blank: ['Cap large notification badge numbers cleanly (e.g., display `"___"` when count > 99).', '99+'],
        fix: ['Fix `markAllRead(notifs)` returning a new array with `read: true` on every item.', 'function markAllRead(notifs) {\n  notifs.forEach(n => n.read = true); return notifs;\n}\n', 'function markAllRead(notifs) {\n  return notifs.map(n => ({ ...n, read: true }));\n}\n', 'const a = [{ id: 1, read: false }]; const b = markAllRead(a); assert(a[0].read === false && b[0].read === true);'],
        write: ['Write `formatBadgeCount(n)` returning `""` for `0`, `"99+"` for `> 99`, else `String(n)`.', 'function formatBadgeCount(n) {\n  \n}\n', 'function formatBadgeCount(n) {\n  if (n <= 0) return "";\n  return n > 99 ? "99+" : String(n);\n}\n', 'assert(formatBadgeCount(0) === "" && formatBadgeCount(120) === "99+" && formatBadgeCount(7) === "7");']
      },
      { id: '23.5', title: 'Feature Flags & Gradual Rollouts', slug: 'saas_feature_flags', concept: 'saas_flags',
        code1: 'const flags = { newEditor: true, betaBilling: false };\nconsole.log(flags.newEditor);', out1: 'true',
        code2: 'const bucket = 37, rolloutPct = 50;\nconsole.log(bucket < rolloutPct);', out2: 'true',
        mcq: ['How do deterministic percentage rollouts keep a user\'s experience consistent across reloads?', ['Hash `(userId + flagName) % 100` so the same user always lands in the same rollout bucket', 'Use `Math.random()` on every render', 'Restart the server', 'Store flags in URL hash'], 'Hash `(userId + flagName) % 100` so the same user always lands in the same rollout bucket'],
        blank: ['Feature flags decouple code ___ from feature release so teams can ship safely behind toggles.', 'deployment'],
        fix: ['Fix `isFlagEnabled(flags, name, userId)` checking explicit allowlists and boolean flags.', 'function isFlagEnabled(flags, name, userId) {\n  return Boolean(flags[name]);\n}\n', 'function isFlagEnabled(flags, name, userId) {\n  const f = flags[name];\n  if (typeof f === "boolean") return f;\n  if (f && Array.isArray(f.allowUsers)) return f.enabled || f.allowUsers.includes(userId);\n  return false;\n}\n', 'assert(isFlagEnabled({ ai: { enabled: false, allowUsers: ["u1"] } }, "ai", "u1") === true);'],
        write: ['Write `stableBucket(str)` returning a deterministic integer `0..99` from `str`.', 'function stableBucket(str) {\n  \n}\n', 'function stableBucket(str) {\n  let h = 0;\n  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;\n  return h % 100;\n}\n', 'assert(stableBucket("u1:flag") === stableBucket("u1:flag") && stableBucket("u1:flag") < 100);']
      }
    ]
  },
  {
    unitNum: 24, title: 'Web Performance, Core Web Vitals & Full-Stack Mastery',
    lessons: [
      { id: '24.1', title: 'Core Web Vitals: LCP, INP & CLS', slug: 'core_web_vitals', concept: 'perf_cwv',
        code1: 'const lcpMs = 1800;\nconsole.log(lcpMs <= 2500 ? "good" : "needs-work");', out1: 'good',
        code2: 'const cls = 0.04;\nconsole.log(cls <= 0.1 ? "stable" : "janky");', out2: 'stable',
        mcq: ['What causes high Cumulative Layout Shift (CLS) and how do you fix it?', ['Images/ads without `width`/`height` or `aspect-ratio` pushing content down when they load', 'Using `const` instead of `let`', 'Adding `alt` text', 'Using HTTPS'], 'Images/ads without `width`/`height` or `aspect-ratio` pushing content down when they load'],
        blank: ['The three Core Web Vitals are LCP, CLS, and ___ (Interaction to Next Paint).', 'INP'],
        fix: ['Fix `scoreLcp(ms)` returning `"good"` (<=2500), `"needs-improvement"` (<=4000), or `"poor"`.', 'function scoreLcp(ms) {\n  return ms <= 2500 ? "good" : "poor";\n}\n', 'function scoreLcp(ms) {\n  if (ms <= 2500) return "good";\n  if (ms <= 4000) return "needs-improvement";\n  return "poor";\n}\n', 'assert(scoreLcp(3000) === "needs-improvement");'],
        write: ['Write `isHealthyCwv(lcpMs, inpMs, cls)` returning `true` when LCP<=2500, INP<=200, CLS<=0.1.', 'function isHealthyCwv(lcpMs, inpMs, cls) {\n  \n}\n', 'function isHealthyCwv(lcpMs, inpMs, cls) {\n  return lcpMs <= 2500 && inpMs <= 200 && cls <= 0.1;\n}\n', 'assert(isHealthyCwv(2000, 150, 0.05) === true && isHealthyCwv(2000, 300, 0.05) === false);']
      },
      { id: '24.2', title: 'Code Splitting, Lazy Loading & Bundle Budgets', slug: 'code_splitting_bundles', concept: 'perf_splitting',
        code1: 'const chunks = [{ name: "main", kb: 120 }, { name: "chart", kb: 90 }];\nconsole.log(chunks[0].kb);', out1: '120',
        code2: 'const budgetKb = 200, actualKb = 175;\nconsole.log(actualKb <= budgetKb);', out2: 'true',
        mcq: ['How does dynamic `import("./ChartModal")` reduce initial page load time?', ['Splits `ChartModal` into a separate chunk downloaded only when the user actually opens it', 'Deletes the chart code', 'Runs JS in CSS', 'Disables caching'], 'Splits `ChartModal` into a separate chunk downloaded only when the user actually opens it'],
        blank: ['Wrap a dynamically imported React component in `React.___(() => import("./Modal"))`.', 'lazy'],
        fix: ['Fix `overBudgetChunks(chunks, maxKb)` returning names of chunks exceeding `maxKb`.', 'function overBudgetChunks(chunks, maxKb) {\n  return chunks.filter(c => c.kb >= maxKb);\n}\n', 'function overBudgetChunks(chunks, maxKb) {\n  return chunks.filter(c => c.kb > maxKb).map(c => c.name);\n}\n', 'assert(JSON.stringify(overBudgetChunks([{ name: "a", kb: 100 }, { name: "b", kb: 250 }], 200)) === \'["b"]\');'],
        write: ['Write `totalBundleKb(chunks)` summing `.kb` across all chunks.', 'function totalBundleKb(chunks) {\n  \n}\n', 'function totalBundleKb(chunks) {\n  return chunks.reduce((s, c) => s + c.kb, 0);\n}\n', 'assert(totalBundleKb([{ kb: 50 }, { kb: 75 }]) === 125);']
      },
      { id: '24.3', title: 'Memory Leaks, Detached DOM & Profiling', slug: 'memory_leaks_profiling', concept: 'perf_memory',
        code1: 'const timers = new Set([1, 2]);\ntimers.clear();\nconsole.log(timers.size);', out1: '0',
        code2: 'const cache = new WeakMap();\nconsole.log(typeof cache.set);', out2: 'function',
        mcq: ['What is the most common cause of memory leaks in single-page React/JS apps?', ['Forgetting to remove global event listeners, intervals, or subscriptions on component unmount', 'Using `const`', 'Using Flexbox', 'Writing unit tests'], 'Forgetting to remove global event listeners, intervals, or subscriptions on component unmount'],
        blank: ['Use a `___Map` when associating metadata with DOM nodes or objects so they can still be garbage-collected.', 'Weak'],
        fix: ['Fix `createManagedTimer()` returning `{ start, stopAll }` that clears all registered IDs.', 'function createManagedTimer() {\n  const ids = [];\n  return { add(id) { ids.push(id); }, count() { return ids.length; }, stopAll() { } };\n}\n', 'function createManagedTimer() {\n  const ids = [];\n  return { add(id) { ids.push(id); }, count() { return ids.length; }, stopAll() { ids.length = 0; } };\n}\n', 'const t = createManagedTimer(); t.add(1); t.stopAll(); assert(t.count() === 0);'],
        write: ['Write `detectHeapGrowth(samples)` returning `true` if strictly increasing across >= 3 samples.', 'function detectHeapGrowth(samples) {\n  \n}\n', 'function detectHeapGrowth(samples) {\n  if (samples.length < 3) return false;\n  for (let i = 1; i < samples.length; i++) if (samples[i] <= samples[i - 1]) return false;\n  return true;\n}\n', 'assert(detectHeapGrowth([10, 20, 30]) === true && detectHeapGrowth([10, 10, 30]) === false);']
      },
      { id: '24.4', title: 'End-to-End Testing, Playwright & Visual Regression', slug: 'e2e_testing_playwright', concept: 'testing_e2e',
        code1: 'const locators = ["getByRole", "getByLabel", "getByText"];\nconsole.log(locators[0]);', out1: 'getByRole',
        code2: 'const retries = 2;\nconsole.log(retries > 0);', out2: 'true',
        mcq: ['Why prefer `page.getByRole("button", { name: "Submit" })` over brittle CSS selectors like `.div-3 > button:nth-child(2)`?', ['Tests behave like real users and verify accessibility semantics, surviving styling refactors', 'CSS selectors do not work in browsers', 'getByRole skips assertions', 'It disables network'], 'Tests behave like real users and verify accessibility semantics, surviving styling refactors'],
        blank: ['Use Playwright\'s `getBy___("button", { name: "Save" })` to query elements by their ARIA role.', 'Role'],
        fix: ['Fix `summarizeTestRun(results)` counting `{ passed, failed }` from `{ status: "pass" | "fail" }[]`.', 'function summarizeTestRun(results) {\n  return { passed: results.length, failed: 0 };\n}\n', 'function summarizeTestRun(results) {\n  return { passed: results.filter(r => r.status === "pass").length, failed: results.filter(r => r.status === "fail").length };\n}\n', 'assert(summarizeTestRun([{ status: "pass" }, { status: "fail" }]).failed === 1);'],
        write: ['Write `allSuitesGreen(suites)` returning `true` only if every suite has `failed === 0`.', 'function allSuitesGreen(suites) {\n  \n}\n', 'function allSuitesGreen(suites) {\n  return suites.every(s => s.failed === 0);\n}\n', 'assert(allSuitesGreen([{ failed: 0 }, { failed: 1 }]) === false);']
      },
      { id: '24.5', title: 'Full-Stack Architecture Review & Deployment Checklist', slug: 'fullstack_mastery_checklist', concept: 'fullstack_mastery',
        code1: 'const checklist = ["HTTPS", "CSP", "Indexes", "Backups", "Monitoring"];\nconsole.log(checklist.length);', out1: '5',
        code2: 'const slo = 99.9;\nconsole.log(slo >= 99.9);', out2: 'true',
        mcq: ['Before launching a full-stack web app to production, which combination is essential?', ['HTTPS/TLS, input validation, auth checks, DB indexes & backups, rate limiting, and error monitoring', 'Only minifying CSS', 'Disabling CORS completely (`*` with credentials)', 'Committing `.env` to Git'], 'HTTPS/TLS, input validation, auth checks, DB indexes & backups, rate limiting, and error monitoring'],
        blank: ['Define a Service Level ___ (`SLO`) such as 99.9% availability and p95 < 200ms.', 'Objective'],
        fix: ['Fix `launchReadiness(checks)` returning `{ ready, missing }` where `missing` lists keys with falsy values.', 'function launchReadiness(checks) {\n  return { ready: true, missing: [] };\n}\n', 'function launchReadiness(checks) {\n  const missing = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);\n  return { ready: missing.length === 0, missing };\n}\n', 'const r = launchReadiness({ tls: true, backups: false }); assert(!r.ready && r.missing[0] === "backups");'],
        write: ['Write `errorBudgetMinutes(monthlyMinutes, sloPct)` returning allowed downtime minutes.', 'function errorBudgetMinutes(monthlyMinutes, sloPct) {\n  \n}\n', 'function errorBudgetMinutes(monthlyMinutes, sloPct) {\n  return Number((monthlyMinutes * (1 - sloPct / 100)).toFixed(2));\n}\n', 'assert(errorBudgetMinutes(43200, 99.9) === 43.2);']
      }
    ]
  }
];

module.exports = { UNIT_SPECS_5 };
