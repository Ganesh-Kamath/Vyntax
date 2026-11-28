import type { CurriculumStage } from '../python/stages';

export const JS_WEB_STAGES: CurriculumStage[] = [
  {
    id: 'js_stage_a',
    code: 'Stage A',
    title: 'Programming & JS Foundations',
    description: 'JS engines, console, Node.js basics, let/const/var, data types, coercion, operators, and debugging.',
    unitNumbers: [1],
  },
  {
    id: 'js_stage_b',
    code: 'Stage B',
    title: 'Control Flow & Logic',
    description: 'Booleans, truthy/falsy, conditionals, switch, for/while loops, and break/continue.',
    unitNumbers: [2],
  },
  {
    id: 'js_stage_c',
    code: 'Stage C',
    title: 'Core JavaScript',
    description: 'Strings, arrays, objects, functions, scope, hoisting, closures, recursion, and error handling.',
    unitNumbers: [3],
  },
  {
    id: 'js_stage_d',
    code: 'Stage D',
    title: 'Advanced JavaScript & Async',
    description: 'Event loop, Promises, async/await, destructuring, spread/rest, prototypes, this, classes, and generators.',
    unitNumbers: [4],
  },
  {
    id: 'js_stage_e',
    code: 'Stage E',
    title: 'HTML & Semantic Web',
    description: 'Document structure, semantic HTML5, forms, tables, media, links, accessibility, and SEO.',
    unitNumbers: [5],
  },
  {
    id: 'js_stage_f',
    code: 'Stage F',
    title: 'CSS Layouts & Responsive Design',
    description: 'Selectors, specificity, box model, typography, positioning, Flexbox, CSS Grid, and media queries.',
    unitNumbers: [6],
  },
  {
    id: 'js_stage_g',
    code: 'Stage G',
    title: 'Browser DOM & Events',
    description: 'DOM selection, manipulation, event listeners, bubbling, delegation, and browser debugging.',
    unitNumbers: [7],
  },
  {
    id: 'js_stage_h',
    code: 'Stage H',
    title: 'Storage, Forms & Browser Perf',
    description: 'localStorage, sessionStorage, client-side validation, Debounce/Throttle, and browser performance.',
    unitNumbers: [8],
  },
  {
    id: 'js_stage_i',
    code: 'Stage I',
    title: 'HTTP, JSON & Fetch API',
    description: 'HTTP methods & status codes, JSON serialization, Fetch API, async error handling, and CORS.',
    unitNumbers: [9],
  },
  {
    id: 'js_stage_j',
    code: 'Stage J',
    title: 'Git, npm & Vite Workflow',
    description: 'Git branching, pull requests, merge conflicts, npm scripts, Vite bundling, and environment variables.',
    unitNumbers: [10],
  },
  {
    id: 'js_stage_k',
    code: 'Stage K',
    title: 'React Fundamentals',
    description: 'JSX, components, props, useState, useEffect, lists/keys, and unidirectional data flow.',
    unitNumbers: [11],
  },
  {
    id: 'js_stage_l',
    code: 'Stage L',
    title: 'React Architecture',
    description: 'Context API, client-side routing, controlled forms, custom hooks, and render optimization.',
    unitNumbers: [12],
  },
  {
    id: 'js_stage_m',
    code: 'Stage M',
    title: 'Next.js & Modern Frontend',
    description: 'SSR, SSG, Server Components, App Router, design systems, Vitest/RTL testing, and production builds.',
    unitNumbers: [13],
  },
  {
    id: 'js_stage_n',
    code: 'Stage N',
    title: 'Node.js Runtime',
    description: 'Non-blocking I/O, EventEmitter, streams & buffers, path resolution, process signals, and HTTP server.',
    unitNumbers: [14],
  },
  {
    id: 'js_stage_o',
    code: 'Stage O',
    title: 'Express.js, APIs & WebSockets',
    description: 'REST routing, middleware pipelines, centralized error handling, JWT/RBAC, WebSockets, and file uploads.',
    unitNumbers: [15],
  },
  {
    id: 'js_stage_p',
    code: 'Stage P',
    title: 'Databases & Full Stack',
    description: 'SQL & PostgreSQL, MongoDB, schema relationships, Prisma ORM, CRUD, and API security.',
    unitNumbers: [16],
  },
  {
    id: 'js_stage_q',
    code: 'Stage Q',
    title: 'Professional Web Engineering',
    description: 'Clean architecture, unit/integration testing, XSS/CSRF/CORS defense, CI/CD, Docker, and monitoring.',
    unitNumbers: [17],
  },
  {
    id: 'js_stage_r',
    code: 'Stage R',
    title: 'HTML5 APIs, Canvas & A11y',
    description: 'Canvas 2D, SVG viewBox, HTML5 Audio/Video, Drag & Drop, Clipboard API, and WAI-ARIA focus.',
    unitNumbers: [18],
  },
  {
    id: 'js_stage_s',
    code: 'Stage S',
    title: 'Modern CSS & Animations',
    description: 'Design tokens, GPU-composited animations, container queries, :has(), @layer, and subgrid.',
    unitNumbers: [19],
  },
  {
    id: 'js_stage_t',
    code: 'Stage T',
    title: 'Full-Stack Capstones & Mastery',
    description: 'Next.js auth & Server Actions, WebSockets & caching, e-commerce, collaborative SaaS, and Core Web Vitals.',
    unitNumbers: [20, 21, 22, 23, 24],
  },
];

const JS_UNIT_STAGE_MAP = new Map<number, CurriculumStage>();
for (const stage of JS_WEB_STAGES) {
  for (const u of stage.unitNumbers) {
    JS_UNIT_STAGE_MAP.set(u, stage);
  }
}

export function getJsStageForUnit(unitNumber: number): CurriculumStage | undefined {
  return JS_UNIT_STAGE_MAP.get(unitNumber);
}
