import { Project } from './projectsData';

function makeJsProject(
  id: string,
  title: string,
  difficulty: 'beginner' | 'intermediate' | 'advanced',
  shortDescription: string,
  skills: string[],
  topics: string[],
  estimatedTime: string,
  requirements: string[],
  architecture: string[],
  testRequirements: string[],
  language: 'javascript' | 'web' = 'web'
): Project {
  return {
    id,
    title,
    difficulty,
    shortDescription,
    whatYouAreBuilding: `${shortDescription} Built with clean, accessible, production-oriented JavaScript & Web Engineering practices.`,
    goal: `Master ${skills.slice(0, 3).join(', ')} by architecting and testing ${title} from scratch.`,
    learningObjectives: [
      `Design and implement ${title} using modular JavaScript/Web architecture.`,
      'Handle edge cases, responsive layouts, and accessible interactions.',
      'Verify core behavior with deterministic tests and clean error states.'
    ],
    prerequisites:
      difficulty === 'beginner'
        ? ['Unit 1–6: JS Foundations, HTML5 & CSS']
        : difficulty === 'intermediate'
        ? ['Unit 7–13: DOM, Fetch API, React & Next.js']
        : ['Unit 14–24: Node.js, Express, Databases, Auth & Production Systems'],
    requirements,
    suggestedArchitecture: architecture,
    milestones: [
      `1. Scaffold semantic structure and state model for ${title}.`,
      '2. Implement core interactive workflows, validation, and error handling.',
      '3. Add responsive polish, accessibility, and verify all acceptance tests.'
    ],
    testRequirements,
    skills,
    topics,
    thinkingPoints: [
      'How do you separate UI rendering from business/state logic?',
      'What edge cases (empty states, slow networks, invalid inputs) must be guarded?'
    ],
    extensions: [
      'Add keyboard shortcuts and WCAG AA contrast verification.',
      'Persist state cleanly and add automated Playwright/Vitest checks.'
    ],
    estimatedTime,
    language
  };
}

export const JS_WEB_PROJECTS_DATA: Project[] = [
  // ================= BEGINNER (10) =================
  makeJsProject(
    'js_proj_1', 'Personal Profile Page', 'beginner',
    'Semantic HTML5 personal profile page with accessible landmarks, bio, skills list, and responsive layout.',
    ['HTML5', 'Semantic Landmarks', 'CSS Typography'], ['HTML', 'Accessibility', 'CSS'], '30-45 mins',
    ['Use <header>, <main>, <section>, and <footer> landmarks.', 'Include an accessible <img> with descriptive alt text.', 'Style cleanly with CSS custom properties.'],
    ['index.html — Semantic document structure', 'styles.css — Design tokens and responsive layout'],
    ['Verify heading hierarchy has a single <h1> and logical <h2> sections.', 'Verify readable layout at 375px and 1280px viewports.']
  ),
  makeJsProject(
    'js_proj_2', 'Responsive Portfolio Grid', 'beginner',
    'Multi-section developer portfolio featuring CSS Grid project cards, sticky navigation, and mobile breakpoints.',
    ['CSS Grid', 'Flexbox', 'Media Queries'], ['Responsive Design', 'CSS Grid', 'Portfolio'], '45-60 mins',
    ['Build a sticky Flexbox navbar.', 'Render project cards with repeat(auto-fit, minmax(260px, 1fr)).', 'Include a contact section with accessible form labels.'],
    ['index.html — Portfolio sections', 'styles.css — Grid, Flexbox, and breakpoints'],
    ['Verify zero horizontal overflow at 375px.', 'Verify all navigation links jump smoothly to sections.']
  ),
  makeJsProject(
    'js_proj_3', 'SaaS Product Landing Page', 'beginner',
    'Conversion-focused landing page with hero CTA, 3-tier pricing table, FAQ accordion, and dark/light theme toggle.',
    ['HTML5', 'CSS Variables', 'DOM Events'], ['Landing Page', 'Theming', 'CSS'], '45-70 mins',
    ['Implement a theme toggle persisting data-theme in localStorage.', 'Build an accessible FAQ accordion using <details> or aria-expanded.', 'Style a responsive 3-column pricing grid.'],
    ['index.html — Hero, features, pricing, FAQ', 'styles.css — Theme tokens', 'app.js — Theme persistence'],
    ['Verify theme toggle updates [data-theme] and survives reload.']
  ),
  makeJsProject(
    'js_proj_4', 'Interactive Scientific Calculator', 'beginner',
    'Keyboard-accessible calculator supporting chained operations, decimal precision, clear/backspace, and safe expression evaluation.',
    ['JavaScript', 'DOM Events', 'Edge Cases'], ['Calculator', 'State Machine', 'Events'], '45-60 mins',
    ['Support +, -, *, / without using unsafe eval().', 'Guard against division by zero and multiple decimal points.', 'Support full keyboard input (0-9, operators, Enter, Escape).'],
    ['index.html — Calculator keypad grid', 'styles.css — Grid button layout', 'app.js — Pure calculator reducer'],
    ['Verify 0.1 + 0.2 displays cleanly and division by zero shows "Error".']
  ),
  makeJsProject(
    'js_proj_5', 'World Digital Clock & Stopwatch', 'beginner',
    'Real-time digital clock with 12/24-hour toggle, timezone selector, and millisecond-accurate stopwatch with lap splits.',
    ['Date API', 'setInterval', 'DOM Updates'], ['Timers', 'Timezones', 'JavaScript'], '35-50 mins',
    ['Format HH:MM:SS cleanly with padStart(2, "0").', 'Implement start, pause, reset, and lap recording.', 'Clean up interval timers when paused to avoid leaks.'],
    ['index.html — Clock & stopwatch tabs', 'app.js — Intl.DateTimeFormat & timer engine'],
    ['Verify laps record cumulative and split durations accurately.']
  ),
  makeJsProject(
    'js_proj_6', 'Interactive Coding Quiz App', 'beginner',
    'Timed multiple-choice quiz with progress bar, instant answer feedback, score breakdown, and high-score persistence.',
    ['Arrays', 'DOM Manipulation', 'localStorage'], ['Quiz', 'State Management', 'JavaScript'], '45-60 mins',
    ['Render questions dynamically from a structured array.', 'Prevent double-answering after selection.', 'Persist best score in localStorage.'],
    ['questions.js — Structured quiz bank', 'app.js — Quiz state machine & scoring'],
    ['Verify score equals exact count of correct answers and reset restarts cleanly.']
  ),
  makeJsProject(
    'js_proj_7', 'Persistent To-Do Application', 'beginner',
    'Task manager with add, toggle, inline edit, priority filter, search, and localStorage synchronization.',
    ['CRUD', 'Event Delegation', 'localStorage'], ['To-Do App', 'DOM', 'Persistence'], '45-60 mins',
    ['Use event delegation on the task list container.', 'Support All / Active / Completed filters.', 'Persist tasks safely with try/catch JSON parsing.'],
    ['index.html — Input form & filter tabs', 'app.js — Immutable task state & storage'],
    ['Verify tasks survive page reload and empty submissions are blocked.']
  ),
  makeJsProject(
    'js_proj_8', 'Unit Converter & Tip Calculator', 'beginner',
    'Instant bidirectional unit converter (length, weight, temperature) with live input validation and copy-to-clipboard.',
    ['Functions', 'Input Events', 'Clipboard API'], ['Converter', 'Validation', 'JavaScript'], '30-45 mins',
    ['Convert Celsius/Fahrenheit/Kelvin accurately.', 'Handle non-numeric input gracefully.', 'Copy formatted results using navigator.clipboard.writeText.'],
    ['conversions.js — Pure conversion formulas', 'app.js — Live input bindings'],
    ['Verify 100°C === 212°F and -40°C === -40°F.']
  ),
  makeJsProject(
    'js_proj_9', 'Password Strength & Generator Tool', 'beginner',
    'Cryptographically random password generator with length slider, character-set toggles, and entropy meter.',
    ['crypto.getRandomValues', 'Regex', 'Accessibility'], ['Security', 'Forms', 'JavaScript'], '35-50 mins',
    ['Use crypto.getRandomValues instead of Math.random.', 'Display live strength feedback with aria-live.', 'Ensure at least one character set is always selected.'],
    ['generator.js — Crypto random & entropy scorer', 'app.js — Form controls'],
    ['Verify generated password length matches slider and includes selected charsets.']
  ),
  makeJsProject(
    'js_proj_10', 'Accessible Modal, Tabs & Toast UI Kit', 'beginner',
    'Reusable vanilla JS UI primitives with focus trapping, Escape-to-close, arrow-key tab switching, and toast queue.',
    ['WAI-ARIA', 'Keyboard Navigation', 'CSS Transitions'], ['UI Components', 'A11y', 'DOM'], '50-70 mins',
    ['Trap Tab focus inside open modal and restore focus on close.', 'Implement roving tabindex for tab buttons.', 'Auto-dismiss toasts with pause-on-hover.'],
    ['modal.js — Focus trap', 'tabs.js — ARIA tablist', 'toast.js — Notification queue'],
    ['Verify Escape closes modal and restores trigger focus.']
  ),

  // ================= INTERMEDIATE (13) =================
  makeJsProject(
    'js_proj_11', 'Weather Forecast Application', 'intermediate',
    'API-powered weather app with city search, 5-day forecast cards, unit toggle (°C/°F), loading skeletons, and AbortController.',
    ['Fetch API', 'AbortController', 'Async/Await'], ['Weather App', 'REST APIs', 'Caching'], '60-90 mins',
    ['Cancel in-flight search requests with AbortController.', 'Handle network failures and 404 city errors cleanly.', 'Cache recent city lookups in sessionStorage.'],
    ['api.js — Fetch wrapper with timeout & abort', 'ui.js — Forecast cards & skeletons'],
    ['Verify rapid typing aborts stale requests and displays latest city only.']
  ),
  makeJsProject(
    'js_proj_12', 'Movie Search & Watchlist App', 'intermediate',
    'Debounced movie search engine with genre filters, detail modal, pagination, and persistent personal watchlist.',
    ['Debouncing', 'Fetch API', 'State Sync'], ['Movie Search', 'Debounce', 'Pagination'], '60-90 mins',
    ['Debounce search input by 300ms.', 'Support Add/Remove from persistent Watchlist.', 'Render accessible poster fallbacks on broken images.'],
    ['debounce.js — Timer utility', 'watchlist.js — Storage service', 'app.js — Search & grid'],
    ['Verify debounce fires once after 300ms pause and watchlist deduplicates IDs.']
  ),
  makeJsProject(
    'js_proj_13', 'Personal Expense Tracker', 'intermediate',
    'Budgeting app tracking income/expenses in integer cents, category breakdowns, monthly filtering, and CSV export.',
    ['Reduce/GroupBy', 'Integer Cents', 'CSV Export'], ['Finance', 'Data Aggregation', 'Web'], '70-95 mins',
    ['Store all currency values in integer cents.', 'Compute category totals and net balance.', 'Export filtered transactions as RFC-4180 CSV.'],
    ['ledger.js — Pure cent-based calculations', 'csv.js — Safe CSV escaping', 'app.js — UI'],
    ['Verify 0.1 + 0.2 style float drift never occurs in totals.']
  ),
  makeJsProject(
    'js_proj_14', 'Markdown Notes Application', 'intermediate',
    'Split-pane notes app with live sanitized Markdown preview, tag filtering, full-text search, and autosave.',
    ['XSS Sanitization', 'Split Pane', 'localStorage'], ['Notes App', 'Markdown', 'Security'], '70-95 mins',
    ['Escape raw HTML before rendering Markdown to prevent XSS.', 'Autosave notes with debounced indicator.', 'Support pin-to-top and tag filtering.'],
    ['markdown.js — Safe parser & sanitizer', 'store.js — Notes CRUD', 'app.js — Editor'],
    ['Verify <script> tags in note content are escaped and never execute.']
  ),
  makeJsProject(
    'js_proj_15', 'Analytics Admin Dashboard', 'intermediate',
    'Responsive SaaS metrics dashboard with KPI cards, sortable data table, date-range filter, and collapsible sidebar.',
    ['CSS Grid', 'Sorting/Filtering', 'Responsive Layout'], ['Dashboard', 'Tables', 'UI'], '75-100 mins',
    ['Build a collapsible sidebar with mobile drawer.', 'Support multi-column table sorting (numeric & string).', 'Render empty-state when filters match 0 rows.'],
    ['data.js — Metrics aggregation', 'table.js — Sortable table', 'styles.css — Dashboard shell'],
    ['Verify numeric columns sort numerically (e.g., 20 before 100).']
  ),
  makeJsProject(
    'js_proj_16', 'Authentication UI & Validation Suite', 'intermediate',
    'Login, signup, and password-reset flows with real-time schema validation, show/hide password, and mock JWT session.',
    ['Form Validation', 'Accessibility', 'Auth Flows'], ['Authentication', 'Forms', 'UX'], '60-85 mins',
    ['Validate email, password strength, and confirm-password match.', 'Bind aria-invalid and aria-describedby to error messages.', 'Simulate token refresh and logout cleanup.'],
    ['validators.js — Pure field validators', 'authMock.js — Session state', 'app.js — Forms'],
    ['Verify form submission is blocked on invalid fields and focus moves to first error.']
  ),
  makeJsProject(
    'js_proj_17', 'Interactive SVG & Canvas Data Visualization', 'intermediate',
    'Interactive bar/line chart library built from scratch using SVG viewBox & Canvas 2D with hover tooltips and resize observer.',
    ['SVG', 'Canvas 2D', 'ResizeObserver'], ['Data Viz', 'Graphics', 'Performance'], '80-110 mins',
    ['Compute dynamic axis scales and tick marks.', 'Show floating tooltip on hover/focus.', 'Redraw crisply on devicePixelRatio changes.'],
    ['scale.js — Linear scale math', 'chart.js — SVG/Canvas renderer', 'tooltip.js'],
    ['Verify scales map min..max data values accurately to pixel coordinates.']
  ),
  makeJsProject(
    'js_proj_18', 'E-Commerce Product Catalogue & Cart', 'intermediate',
    'Filterable product catalogue with facet checkboxes, price range slider, URL query sync, and slide-over shopping cart.',
    ['URLSearchParams', 'Immutable State', 'React/JS'], ['E-Commerce', 'Cart', 'Filtering'], '80-110 mins',
    ['Sync active filters to URLSearchParams.', 'Support add/increment/decrement/remove cart items.', 'Compute subtotal, tax, and promo code discounts in cents.'],
    ['catalog.js — Filter pipeline', 'cart.js — Cart reducer', 'app.js — UI'],
    ['Verify reloading with URL query params restores exact filter state.']
  ),
  makeJsProject(
    'js_proj_19', 'Modern Blog Frontend & Reading Experience', 'intermediate',
    'Article reader with reading-time estimator, dynamic table of contents, scroll progress bar, and bookmarking.',
    ['IntersectionObserver', 'Semantic HTML', 'SEO Meta'], ['Blog', 'Typography', 'DOM'], '60-85 mins',
    ['Highlight active TOC heading using IntersectionObserver.', 'Compute estimated reading time from word count.', 'Render structured article metadata.'],
    ['toc.js — Heading observer', 'reader.js — Progress & bookmarks'],
    ['Verify reading-time calculation and bookmark persistence.']
  ),
  makeJsProject(
    'js_proj_20', 'GitHub Profile & Repo Explorer (API App)', 'intermediate',
    'API-powered GitHub explorer with rate-limit awareness, repository language breakdown, and pagination controls.',
    ['REST APIs', 'Error Handling', 'Rate Limits'], ['API Integration', 'GitHub', 'Async'], '65-90 mins',
    ['Inspect X-RateLimit-Remaining headers and show helpful warnings.', 'Aggregate repository languages into percentage bars.', 'Handle 404 users and offline states gracefully.'],
    ['githubApi.js — Typed fetch client', 'stats.js — Language aggregator'],
    ['Verify language percentages sum to 100% and 404 shows clean empty state.']
  ),
  makeJsProject(
    'js_proj_21', 'React Kanban Board with Drag & Drop', 'intermediate',
    'Interactive Kanban task board with column limits, HTML5 Drag & Drop + keyboard move fallback, and search.',
    ['React', 'Drag & Drop', 'Keyboard A11y'], ['React', 'Kanban', 'State'], '80-110 mins',
    ['Move cards across To Do / In Progress / Done without mutation.', 'Provide keyboard Move Left / Move Right buttons for accessibility.', 'Enforce optional WIP limit per column.'],
    ['boardReducer.js — Pure state transitions', 'Column.jsx', 'Card.jsx'],
    ['Verify card order and WIP limits hold across both drag and keyboard moves.']
  ),
  makeJsProject(
    'js_proj_22', 'Pomodoro & Focus Session Planner', 'intermediate',
    'Productivity timer with work/break cycles, audio chime (Web Audio API), task linking, and daily streak stats.',
    ['Web Audio API', 'Timers', 'Notifications'], ['Productivity', 'Timers', 'React/JS'], '60-80 mins',
    ['Use monotonic Date.now() delta rather than drifting setInterval ticks.', 'Synthesize a gentle chime with Web Audio API.', 'Log completed focus minutes per day.'],
    ['timerEngine.js — Drift-free clock', 'audio.js — Web Audio chime'],
    ['Verify timer remains accurate even when browser tab is backgrounded.']
  ),
  makeJsProject(
    'js_proj_23', 'Design System Component Explorer', 'intermediate',
    'Interactive token & component workbench showcasing Buttons, Inputs, Badges, and Modals across light/dark themes.',
    ['Design Tokens', 'CSS Layers', 'Component API'], ['Design System', 'UI', 'CSS'], '75-100 mins',
    ['Define semantic CSS custom properties with @layer.', 'Support size, variant, and disabled/loading states.', 'Verify WCAG AA contrast across both themes.'],
    ['tokens.css — Semantic variables', 'components.css — @layer components', 'App.jsx'],
    ['Verify disabled buttons block click handlers and expose aria-disabled.']
  ),

  // ================= ADVANCED (13) =================
  makeJsProject(
    'js_proj_24', 'Full-Stack Task Management Platform', 'advanced',
    'Multi-user task manager with Express/Next.js REST API, PostgreSQL/Prisma schema, JWT auth, and optimistic UI.',
    ['Node.js', 'PostgreSQL', 'Prisma', 'Optimistic UI'], ['Full-Stack', 'REST API', 'Auth'], '120-160 mins',
    ['Design relational User -> Workspace -> Task schema.', 'Protect endpoints with JWT middleware and tenant scoping.', 'Implement optimistic updates with rollback on 4xx/5xx.'],
    ['schema.prisma — Relational models', 'routes/tasks.js — CRUD + auth', 'client/useTasks.js'],
    ['Verify users cannot read or mutate tasks from another workspace (403/404).'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_25', 'Full-Stack E-Commerce Platform', 'advanced',
    'Complete storefront with transactional inventory reservation, server-verified checkout totals, and idempotent payment webhooks.',
    ['Transactions', 'Webhooks', 'Security', 'Full-Stack'], ['E-Commerce', 'Payments', 'PostgreSQL'], '150-180 mins',
    ['Recompute all line-item totals server-side from DB prices.', 'Reserve stock atomically inside a DB transaction.', 'Verify webhook signatures and deduplicate event IDs.'],
    ['services/checkout.js — Transactional order', 'routes/webhooks.js — Idempotent fulfillment'],
    ['Verify concurrent checkouts cannot oversell stock below 0.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_26', 'Real-Time Chat & Rooms Application', 'advanced',
    'WebSocket chat server & client with room subscriptions, typing indicators, heartbeat ping/pong, and exponential backoff.',
    ['WebSockets', 'Heartbeats', 'Backoff'], ['Real-Time', 'Chat', 'Node.js'], '110-150 mins',
    ['Authenticate WebSocket handshake.', 'Broadcast messages only to members of the target room.', 'Implement exponential backoff reconnect on socket close.'],
    ['wsServer.js — Room hub & heartbeat', 'wsClient.js — Auto-reconnect client'],
    ['Verify dropped connections reconnect with capped exponential backoff.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_27', 'Social Media Feed & Graph Platform', 'advanced',
    'Cursor-paginated social feed with follow graph, likes, nested comments, and rate-limited posting.',
    ['Cursor Pagination', 'Rate Limiting', 'SQL Joins'], ['Social', 'Pagination', 'Backend'], '120-150 mins',
    ['Use keyset/cursor pagination instead of slow OFFSET.', 'Prevent duplicate likes with composite unique constraints.', 'Rate-limit post creation per user IP/account.'],
    ['schema.sql — Posts, Follows, Likes', 'feedService.js — Cursor query'],
    ['Verify cursor pagination returns zero duplicates when new posts arrive.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_28', 'Collaborative Workspace & Live Presence', 'advanced',
    'Multi-tenant collaborative document workspace with RBAC, live cursor presence, and optimistic concurrency (versioning).',
    ['RBAC', 'Optimistic Concurrency', 'Presence'], ['SaaS', 'Collaboration', 'Real-Time'], '130-170 mins',
    ['Enforce owner/editor/viewer RBAC on every mutation.', 'Reject stale document saves with HTTP 409 Conflict.', 'Prune stale cursor presence via TTL sweep.'],
    ['rbac.js — Policy guard', 'docSync.js — Versioned updates', 'presence.js'],
    ['Verify conflicting edits return 409 and never silently overwrite newer versions.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_29', 'Multi-Tenant SaaS Billing & Feature Flags', 'advanced',
    'SaaS admin engine with deterministic percentage feature rollouts, usage metering, and webhook-synced subscriptions.',
    ['Feature Flags', 'Hashing', 'Multi-Tenancy'], ['SaaS', 'Architecture', 'Backend'], '110-140 mins',
    ['Hash (userId + flagName) % 100 for sticky rollouts.', 'Support explicit user/tenant allowlists.', 'Meter API usage per tenant billing period.'],
    ['flagEngine.js — Deterministic evaluator', 'metering.js — Usage counter'],
    ['Verify a user stays in the exact same rollout bucket across calls.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_30', 'Headless Content Management System (CMS)', 'advanced',
    'Draft/published content workflow with slug uniqueness, revision history, ETag HTTP caching, and role-based publishing.',
    ['ETags', 'Cache-Control', 'Workflow State'], ['CMS', 'Caching', 'Full-Stack'], '120-150 mins',
    ['Separate draft vs published revisions.', 'Return 304 Not Modified when If-None-Match matches ETag.', 'Sanitize rich-text HTML before storage/render.'],
    ['cmsService.js — Revisions & slugs', 'cacheMiddleware.js — ETag generator'],
    ['Verify matching ETag returns 304 with empty body.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_31', 'Developer Portfolio Builder (Visual Editor)', 'advanced',
    'JSON-schema-driven portfolio builder exporting static HTML/CSS, live responsive preview, and undo/redo history stack.',
    ['Undo/Redo Stack', 'Code Generation', 'Iframe Sandbox'], ['Builder', 'Frontend', 'Architecture'], '110-145 mins',
    ['Implement command/snapshot undo & redo stack.', 'Render live preview inside sandboxed iframe.', 'Export clean, self-contained HTML + CSS bundle.'],
    ['history.js — Undo/Redo', 'exporter.js — Static HTML/CSS generator'],
    ['Verify undo/redo restores exact previous state and clears redo on new edit.']
  ),
  makeJsProject(
    'js_proj_32', 'Real-Time Event Analytics Platform', 'advanced',
    'Ingestion API + dashboard computing p95 latencies, error rates, funnel conversion, and TTL-cached rollups.',
    ['Telemetry', 'p95/p99', 'TTL Cache'], ['Analytics', 'Performance', 'Backend'], '120-150 mins',
    ['Sort latencies numerically when computing p95/p99.', 'Cache heavy rollup queries with explicit TTL.', 'Validate event payloads and drop malformed properties.'],
    ['ingest.js — Schema validator', 'metrics.js — Percentile & funnel math'],
    ['Verify p95([100, 20, 5, 10]) computes numeric order, not string sort.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_33', 'Appointment Booking & Scheduling Engine', 'advanced',
    'Timezone-aware scheduling app preventing double-bookings with interval overlap checks and atomic slot locking.',
    ['Interval Overlap', 'Timezones', 'Concurrency'], ['Scheduling', 'Full-Stack', 'Logic'], '110-140 mins',
    ['Detect overlapping [start, end) intervals accurately.', 'Store all timestamps in UTC ISO-8601 and render in user timezone.', 'Prevent double-booking via transactional slot lock.'],
    ['slots.js — Overlap & availability math', 'bookingService.js — Atomic reservation'],
    ['Verify adjacent slots [10:00, 10:30) and [10:30, 11:00) do NOT conflict.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_34', 'Media Streaming UI & Custom Player', 'advanced',
    'Accessible video/audio streaming interface with custom keyboard controls, WebVTT captions, and adaptive quality selector.',
    ['HTML5 Media', 'Captions', 'Keyboard A11y'], ['Streaming', 'Media', 'Frontend'], '100-130 mins',
    ['Implement Space (play/pause), ArrowLeft/Right (seek), M (mute).', 'Support <track kind="captions"> toggle.', 'Persist playback position per media ID.'],
    ['playerStore.js — Playback state', 'MediaPlayer.jsx — Accessible controls'],
    ['Verify volume clamps strictly to [0, 1] and timestamp formats MM:SS.']
  ),
  makeJsProject(
    'js_proj_35', 'Production-Hardened Express REST API', 'advanced',
    'Enterprise-grade REST API with Helmet security headers, CORS allowlist, centralized error handler, and structured JSON logs.',
    ['Express.js', 'Security Headers', 'CORS', 'Logging'], ['Backend', 'Security', 'Observability'], '110-140 mins',
    ['Redact Authorization and Cookie headers in logs.', 'Configure strict origin allowlist for CORS.', 'Return 404/400/500 via centralized 4-arg error middleware without leaking stack traces in prod.'],
    ['middleware/security.js', 'middleware/errorHandler.js', 'logger.js'],
    ['Verify production error responses omit stack traces and logs redact secrets.'],
    'javascript'
  ),
  makeJsProject(
    'js_proj_36', 'Live Multiplayer Quiz / Trivia Arena', 'advanced',
    'Real-time WebSocket game room with host controls, synchronized countdowns, latency-fair scoring, and live leaderboard.',
    ['WebSockets', 'State Sync', 'Server Authority'], ['Multiplayer', 'Real-Time', 'Full-Stack'], '130-170 mins',
    ['Enforce server-authoritative timers so clients cannot spoof answer speed.', 'Broadcast live leaderboard deltas after each round.', 'Handle mid-game reconnects cleanly.'],
    ['arenaServer.js — Authoritative game loop', 'arenaClient.js — Live scoreboard'],
    ['Verify late or duplicate submissions for a closed round are rejected.'],
    'javascript'
  )
];
