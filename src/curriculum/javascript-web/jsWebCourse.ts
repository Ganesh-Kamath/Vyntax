import { LearningCourse } from '../../types';

export const JS_WEB_COURSE: LearningCourse = {
  id: 'javascript-web',
  title: 'JavaScript & Web Development',
  slug: 'javascript-web',
  icon: 'Globe',
  description: 'Complete 20-stage, 24-unit full-stack web engineering track from JS foundations, HTML/CSS, and DOM to React, Next.js, Node.js, PostgreSQL, and production deployment.',
  pathType: 'career_track',
  units: [
  {
    "id": "js_unit_01",
    "courseId": "javascript-web",
    "unitNumber": 1,
    "title": "Unit 1: Programming & JavaScript Foundations",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Programming & JavaScript Foundations.",
    "themeColor": "#F59E0B",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "js_skill_1_1",
        "unitId": "js_unit_01",
        "title": "What Is Programming & How JS Works",
        "slug": "what_is_programming_js",
        "description": "Master What Is Programming & How JS Works through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "unlocked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "lessons": [
          {
            "id": "js_1.1",
            "skillId": "js_skill_1_1",
            "moduleId": "js_unit_01",
            "courseId": "javascript-web",
            "title": "What Is Programming & How JS Works",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_1_2",
        "unitId": "js_unit_01",
        "title": "Browser Console & Node.js Runtime",
        "slug": "browser_console_nodejs",
        "description": "Master Browser Console & Node.js Runtime through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_1_1",
        "lessons": [
          {
            "id": "js_1.2",
            "skillId": "js_skill_1_2",
            "moduleId": "js_unit_01",
            "courseId": "javascript-web",
            "title": "Browser Console & Node.js Runtime",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_1_3",
        "unitId": "js_unit_01",
        "title": "Variables: let, const & var",
        "slug": "variables_let_const_var",
        "description": "Master Variables: let, const & var through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_1_2",
        "lessons": [
          {
            "id": "js_1.3",
            "skillId": "js_skill_1_3",
            "moduleId": "js_unit_01",
            "courseId": "javascript-web",
            "title": "Variables: let, const & var",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_1_4",
        "unitId": "js_unit_01",
        "title": "Data Types & Type Coercion",
        "slug": "data_types_coercion",
        "description": "Master Data Types & Type Coercion through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_1_3",
        "lessons": [
          {
            "id": "js_1.4",
            "skillId": "js_skill_1_4",
            "moduleId": "js_unit_01",
            "courseId": "javascript-web",
            "title": "Data Types & Type Coercion",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_1_5",
        "unitId": "js_unit_01",
        "title": "Operators, Expressions & Debugging",
        "slug": "operators_expressions_debugging",
        "description": "Master Operators, Expressions & Debugging through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_1_4",
        "lessons": [
          {
            "id": "js_1.5",
            "skillId": "js_skill_1_5",
            "moduleId": "js_unit_01",
            "courseId": "javascript-web",
            "title": "Operators, Expressions & Debugging",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_01",
      "unitId": "js_unit_01",
      "title": "Programming & JavaScript Foundations Checkpoint",
      "description": "Demonstrate mastery of all concepts in Programming & JavaScript Foundations.",
      "status": "unlocked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_02",
    "courseId": "javascript-web",
    "unitNumber": 2,
    "title": "Unit 2: Control Flow & Loops",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Control Flow & Loops.",
    "themeColor": "#10B981",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "js_skill_2_1",
        "unitId": "js_unit_02",
        "title": "Conditionals: if, else & switch",
        "slug": "conditionals_if_else_switch",
        "description": "Master Conditionals: if, else & switch through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_1_5",
        "lessons": [
          {
            "id": "js_2.1",
            "skillId": "js_skill_2_1",
            "moduleId": "js_unit_02",
            "courseId": "javascript-web",
            "title": "Conditionals: if, else & switch",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_2_2",
        "unitId": "js_unit_02",
        "title": "Truthy, Falsy & Short-Circuiting",
        "slug": "truthy_falsy_short_circuit",
        "description": "Master Truthy, Falsy & Short-Circuiting through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_2_1",
        "lessons": [
          {
            "id": "js_2.2",
            "skillId": "js_skill_2_2",
            "moduleId": "js_unit_02",
            "courseId": "javascript-web",
            "title": "Truthy, Falsy & Short-Circuiting",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_2_3",
        "unitId": "js_unit_02",
        "title": "for & while Loops",
        "slug": "for_and_while_loops",
        "description": "Master for & while Loops through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_2_2",
        "lessons": [
          {
            "id": "js_2.3",
            "skillId": "js_skill_2_3",
            "moduleId": "js_unit_02",
            "courseId": "javascript-web",
            "title": "for & while Loops",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_2_4",
        "unitId": "js_unit_02",
        "title": "Loop Control: break, continue & Nested Loops",
        "slug": "break_continue_nested_loops",
        "description": "Master Loop Control: break, continue & Nested Loops through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_2_3",
        "lessons": [
          {
            "id": "js_2.4",
            "skillId": "js_skill_2_4",
            "moduleId": "js_unit_02",
            "courseId": "javascript-web",
            "title": "Loop Control: break, continue & Nested Loops",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_2_5",
        "unitId": "js_unit_02",
        "title": "Strings, Null, Undefined & Optional Chaining",
        "slug": "strings_null_undefined",
        "description": "Master Strings, Null, Undefined & Optional Chaining through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_2_4",
        "lessons": [
          {
            "id": "js_2.5",
            "skillId": "js_skill_2_5",
            "moduleId": "js_unit_02",
            "courseId": "javascript-web",
            "title": "Strings, Null, Undefined & Optional Chaining",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_02",
      "unitId": "js_unit_02",
      "title": "Control Flow & Loops Checkpoint",
      "description": "Demonstrate mastery of all concepts in Control Flow & Loops.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_03",
    "courseId": "javascript-web",
    "unitNumber": 3,
    "title": "Unit 3: Arrays, Objects & Functions",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Arrays, Objects & Functions.",
    "themeColor": "#3B82F6",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "js_skill_3_1",
        "unitId": "js_unit_03",
        "title": "Arrays & Mutating vs Non-Mutating Methods",
        "slug": "arrays_and_methods",
        "description": "Master Arrays & Mutating vs Non-Mutating Methods through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_2_5",
        "lessons": [
          {
            "id": "js_3.1",
            "skillId": "js_skill_3_1",
            "moduleId": "js_unit_03",
            "courseId": "javascript-web",
            "title": "Arrays & Mutating vs Non-Mutating Methods",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_3_2",
        "unitId": "js_unit_03",
        "title": "Objects, Properties & Iteration",
        "slug": "objects_and_properties",
        "description": "Master Objects, Properties & Iteration through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_3_1",
        "lessons": [
          {
            "id": "js_3.2",
            "skillId": "js_skill_3_2",
            "moduleId": "js_unit_03",
            "courseId": "javascript-web",
            "title": "Objects, Properties & Iteration",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_3_3",
        "unitId": "js_unit_03",
        "title": "Functions, Arrow Functions & Parameters",
        "slug": "functions_and_arrows",
        "description": "Master Functions, Arrow Functions & Parameters through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_3_2",
        "lessons": [
          {
            "id": "js_3.3",
            "skillId": "js_skill_3_3",
            "moduleId": "js_unit_03",
            "courseId": "javascript-web",
            "title": "Functions, Arrow Functions & Parameters",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_3_4",
        "unitId": "js_unit_03",
        "title": "Scope, Hoisting & Closures",
        "slug": "scope_hoisting_closures",
        "description": "Master Scope, Hoisting & Closures through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_3_3",
        "lessons": [
          {
            "id": "js_3.4",
            "skillId": "js_skill_3_4",
            "moduleId": "js_unit_03",
            "courseId": "javascript-web",
            "title": "Scope, Hoisting & Closures",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_3_5",
        "unitId": "js_unit_03",
        "title": "Recursion & Error Handling",
        "slug": "recursion_and_error_handling",
        "description": "Master Recursion & Error Handling through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_3_4",
        "lessons": [
          {
            "id": "js_3.5",
            "skillId": "js_skill_3_5",
            "moduleId": "js_unit_03",
            "courseId": "javascript-web",
            "title": "Recursion & Error Handling",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_03",
      "unitId": "js_unit_03",
      "title": "Arrays, Objects & Functions Checkpoint",
      "description": "Demonstrate mastery of all concepts in Arrays, Objects & Functions.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_04",
    "courseId": "javascript-web",
    "unitNumber": 4,
    "title": "Unit 4: Advanced JavaScript & Async",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Advanced JavaScript & Async.",
    "themeColor": "#8B5CF6",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "js_skill_4_1",
        "unitId": "js_unit_04",
        "title": "Execution Context, Call Stack & Event Loop",
        "slug": "call_stack_event_loop",
        "description": "Master Execution Context, Call Stack & Event Loop through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_3_5",
        "lessons": [
          {
            "id": "js_4.1",
            "skillId": "js_skill_4_1",
            "moduleId": "js_unit_04",
            "courseId": "javascript-web",
            "title": "Execution Context, Call Stack & Event Loop",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_4_2",
        "unitId": "js_unit_04",
        "title": "Promises, async/await & Concurrency",
        "slug": "promises_async_await",
        "description": "Master Promises, async/await & Concurrency through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_4_1",
        "lessons": [
          {
            "id": "js_4.2",
            "skillId": "js_skill_4_2",
            "moduleId": "js_unit_04",
            "courseId": "javascript-web",
            "title": "Promises, async/await & Concurrency",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_4_3",
        "unitId": "js_unit_04",
        "title": "Higher-Order Array Methods (map, filter, reduce)",
        "slug": "higher_order_array_methods",
        "description": "Master Higher-Order Array Methods (map, filter, reduce) through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_4_2",
        "lessons": [
          {
            "id": "js_4.3",
            "skillId": "js_skill_4_3",
            "moduleId": "js_unit_04",
            "courseId": "javascript-web",
            "title": "Higher-Order Array Methods (map, filter, reduce)",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_4_4",
        "unitId": "js_unit_04",
        "title": "Destructuring, Spread & Rest",
        "slug": "destructuring_spread_rest",
        "description": "Master Destructuring, Spread & Rest through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_4_3",
        "lessons": [
          {
            "id": "js_4.4",
            "skillId": "js_skill_4_4",
            "moduleId": "js_unit_04",
            "courseId": "javascript-web",
            "title": "Destructuring, Spread & Rest",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_4_5",
        "unitId": "js_unit_04",
        "title": "Prototypes, this, Classes & Generators",
        "slug": "prototypes_this_classes_generators",
        "description": "Master Prototypes, this, Classes & Generators through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_4_4",
        "lessons": [
          {
            "id": "js_4.5",
            "skillId": "js_skill_4_5",
            "moduleId": "js_unit_04",
            "courseId": "javascript-web",
            "title": "Prototypes, this, Classes & Generators",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_04",
      "unitId": "js_unit_04",
      "title": "Advanced JavaScript & Async Checkpoint",
      "description": "Demonstrate mastery of all concepts in Advanced JavaScript & Async.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_05",
    "courseId": "javascript-web",
    "unitNumber": 5,
    "title": "Unit 5: HTML Foundations, Semantics & Accessibility",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of HTML Foundations, Semantics & Accessibility.",
    "themeColor": "#06B6D4",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "js_skill_5_1",
        "unitId": "js_unit_05",
        "title": "HTML Document Structure & Elements",
        "slug": "html_document_structure",
        "description": "Master HTML Document Structure & Elements through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_4_5",
        "lessons": [
          {
            "id": "js_5.1",
            "skillId": "js_skill_5_1",
            "moduleId": "js_unit_05",
            "courseId": "javascript-web",
            "title": "HTML Document Structure & Elements",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_5_2",
        "unitId": "js_unit_05",
        "title": "Semantic HTML, Landmarks & Navigation",
        "slug": "semantic_html_landmarks",
        "description": "Master Semantic HTML, Landmarks & Navigation through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_5_1",
        "lessons": [
          {
            "id": "js_5.2",
            "skillId": "js_skill_5_2",
            "moduleId": "js_unit_05",
            "courseId": "javascript-web",
            "title": "Semantic HTML, Landmarks & Navigation",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_5_3",
        "unitId": "js_unit_05",
        "title": "HTML Forms, Inputs & Validation",
        "slug": "html_forms_validation",
        "description": "Master HTML Forms, Inputs & Validation through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_5_2",
        "lessons": [
          {
            "id": "js_5.3",
            "skillId": "js_skill_5_3",
            "moduleId": "js_unit_05",
            "courseId": "javascript-web",
            "title": "HTML Forms, Inputs & Validation",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_5_4",
        "unitId": "js_unit_05",
        "title": "Tables, Media & Metadata",
        "slug": "html_tables_media_meta",
        "description": "Master Tables, Media & Metadata through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_5_3",
        "lessons": [
          {
            "id": "js_5.4",
            "skillId": "js_skill_5_4",
            "moduleId": "js_unit_05",
            "courseId": "javascript-web",
            "title": "Tables, Media & Metadata",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_5_5",
        "unitId": "js_unit_05",
        "title": "Web Accessibility (ARIA) & SEO Fundamentals",
        "slug": "accessibility_aria_seo",
        "description": "Master Web Accessibility (ARIA) & SEO Fundamentals through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_5_4",
        "lessons": [
          {
            "id": "js_5.5",
            "skillId": "js_skill_5_5",
            "moduleId": "js_unit_05",
            "courseId": "javascript-web",
            "title": "Web Accessibility (ARIA) & SEO Fundamentals",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_05",
      "unitId": "js_unit_05",
      "title": "HTML Foundations, Semantics & Accessibility Checkpoint",
      "description": "Demonstrate mastery of all concepts in HTML Foundations, Semantics & Accessibility.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_06",
    "courseId": "javascript-web",
    "unitNumber": 6,
    "title": "Unit 6: CSS Styling, Flexbox, Grid & Responsive Design",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of CSS Styling, Flexbox, Grid & Responsive Design.",
    "themeColor": "#EC4899",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "js_skill_6_1",
        "unitId": "js_unit_06",
        "title": "Selectors, Specificity & the Cascade",
        "slug": "css_selectors_specificity",
        "description": "Master Selectors, Specificity & the Cascade through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_5_5",
        "lessons": [
          {
            "id": "js_6.1",
            "skillId": "js_skill_6_1",
            "moduleId": "js_unit_06",
            "courseId": "javascript-web",
            "title": "Selectors, Specificity & the Cascade",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_6_2",
        "unitId": "js_unit_06",
        "title": "Box Model, Colors, Typography & Variables",
        "slug": "css_box_model_variables",
        "description": "Master Box Model, Colors, Typography & Variables through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_6_1",
        "lessons": [
          {
            "id": "js_6.2",
            "skillId": "js_skill_6_2",
            "moduleId": "js_unit_06",
            "courseId": "javascript-web",
            "title": "Box Model, Colors, Typography & Variables",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_6_3",
        "unitId": "js_unit_06",
        "title": "Positioning & Flexbox Layouts",
        "slug": "css_positioning_flexbox",
        "description": "Master Positioning & Flexbox Layouts through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_6_2",
        "lessons": [
          {
            "id": "js_6.3",
            "skillId": "js_skill_6_3",
            "moduleId": "js_unit_06",
            "courseId": "javascript-web",
            "title": "Positioning & Flexbox Layouts",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_6_4",
        "unitId": "js_unit_06",
        "title": "CSS Grid & Modern Layouts",
        "slug": "css_grid_layouts",
        "description": "Master CSS Grid & Modern Layouts through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_6_3",
        "lessons": [
          {
            "id": "js_6.4",
            "skillId": "js_skill_6_4",
            "moduleId": "js_unit_06",
            "courseId": "javascript-web",
            "title": "CSS Grid & Modern Layouts",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_6_5",
        "unitId": "js_unit_06",
        "title": "Responsive Design, Media Queries & Animations",
        "slug": "responsive_media_queries_animations",
        "description": "Master Responsive Design, Media Queries & Animations through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_6_4",
        "lessons": [
          {
            "id": "js_6.5",
            "skillId": "js_skill_6_5",
            "moduleId": "js_unit_06",
            "courseId": "javascript-web",
            "title": "Responsive Design, Media Queries & Animations",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_06",
      "unitId": "js_unit_06",
      "title": "CSS Styling, Flexbox, Grid & Responsive Design Checkpoint",
      "description": "Demonstrate mastery of all concepts in CSS Styling, Flexbox, Grid & Responsive Design.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_07",
    "courseId": "javascript-web",
    "unitNumber": 7,
    "title": "Unit 7: DOM Manipulation & Events",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of DOM Manipulation & Events.",
    "themeColor": "#6366F1",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "js_skill_7_1",
        "unitId": "js_unit_07",
        "title": "Selecting & Updating DOM Elements",
        "slug": "dom_selecting_updating",
        "description": "Master Selecting & Updating DOM Elements through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_6_5",
        "lessons": [
          {
            "id": "js_7.1",
            "skillId": "js_skill_7_1",
            "moduleId": "js_unit_07",
            "courseId": "javascript-web",
            "title": "Selecting & Updating DOM Elements",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_7_2",
        "unitId": "js_unit_07",
        "title": "Creating Elements & Efficient Rendering",
        "slug": "dom_creating_elements",
        "description": "Master Creating Elements & Efficient Rendering through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_7_1",
        "lessons": [
          {
            "id": "js_7.2",
            "skillId": "js_skill_7_2",
            "moduleId": "js_unit_07",
            "courseId": "javascript-web",
            "title": "Creating Elements & Efficient Rendering",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_7_3",
        "unitId": "js_unit_07",
        "title": "Event Listeners & Event Propagation",
        "slug": "dom_events_propagation",
        "description": "Master Event Listeners & Event Propagation through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_7_2",
        "lessons": [
          {
            "id": "js_7.3",
            "skillId": "js_skill_7_3",
            "moduleId": "js_unit_07",
            "courseId": "javascript-web",
            "title": "Event Listeners & Event Propagation",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_7_4",
        "unitId": "js_unit_07",
        "title": "Event Delegation Pattern",
        "slug": "event_delegation_pattern",
        "description": "Master Event Delegation Pattern through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_7_3",
        "lessons": [
          {
            "id": "js_7.4",
            "skillId": "js_skill_7_4",
            "moduleId": "js_unit_07",
            "courseId": "javascript-web",
            "title": "Event Delegation Pattern",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_7_5",
        "unitId": "js_unit_07",
        "title": "Web APIs: Timers, History & Clipboard",
        "slug": "browser_apis_timers_history",
        "description": "Master Web APIs: Timers, History & Clipboard through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_7_4",
        "lessons": [
          {
            "id": "js_7.5",
            "skillId": "js_skill_7_5",
            "moduleId": "js_unit_07",
            "courseId": "javascript-web",
            "title": "Web APIs: Timers, History & Clipboard",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_07",
      "unitId": "js_unit_07",
      "title": "DOM Manipulation & Events Checkpoint",
      "description": "Demonstrate mastery of all concepts in DOM Manipulation & Events.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_08",
    "courseId": "javascript-web",
    "unitNumber": 8,
    "title": "Unit 8: Browser Storage, Forms & Performance",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Browser Storage, Forms & Performance.",
    "themeColor": "#14B8A6",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "js_skill_8_1",
        "unitId": "js_unit_08",
        "title": "localStorage & sessionStorage",
        "slug": "local_and_session_storage",
        "description": "Master localStorage & sessionStorage through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_7_5",
        "lessons": [
          {
            "id": "js_8.1",
            "skillId": "js_skill_8_1",
            "moduleId": "js_unit_08",
            "courseId": "javascript-web",
            "title": "localStorage & sessionStorage",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_8_2",
        "unitId": "js_unit_08",
        "title": "Client-Side Form Validation & UX",
        "slug": "client_form_validation",
        "description": "Master Client-Side Form Validation & UX through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_8_1",
        "lessons": [
          {
            "id": "js_8.2",
            "skillId": "js_skill_8_2",
            "moduleId": "js_unit_08",
            "courseId": "javascript-web",
            "title": "Client-Side Form Validation & UX",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_8_3",
        "unitId": "js_unit_08",
        "title": "Browser Debugging & DevTools",
        "slug": "browser_debugging_devtools",
        "description": "Master Browser Debugging & DevTools through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_8_2",
        "lessons": [
          {
            "id": "js_8.3",
            "skillId": "js_skill_8_3",
            "moduleId": "js_unit_08",
            "courseId": "javascript-web",
            "title": "Browser Debugging & DevTools",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_8_4",
        "unitId": "js_unit_08",
        "title": "Web Performance & Core Web Vitals",
        "slug": "web_performance_cwv",
        "description": "Master Web Performance & Core Web Vitals through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_8_3",
        "lessons": [
          {
            "id": "js_8.4",
            "skillId": "js_skill_8_4",
            "moduleId": "js_unit_08",
            "courseId": "javascript-web",
            "title": "Web Performance & Core Web Vitals",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_8_5",
        "unitId": "js_unit_08",
        "title": "Memory Leaks & Cleanups in SPAs",
        "slug": "memory_leaks_cleanups",
        "description": "Master Memory Leaks & Cleanups in SPAs through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_8_4",
        "lessons": [
          {
            "id": "js_8.5",
            "skillId": "js_skill_8_5",
            "moduleId": "js_unit_08",
            "courseId": "javascript-web",
            "title": "Memory Leaks & Cleanups in SPAs",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_08",
      "unitId": "js_unit_08",
      "title": "Browser Storage, Forms & Performance Checkpoint",
      "description": "Demonstrate mastery of all concepts in Browser Storage, Forms & Performance.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_09",
    "courseId": "javascript-web",
    "unitNumber": 9,
    "title": "Unit 9: HTTP, JSON & the Fetch API",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of HTTP, JSON & the Fetch API.",
    "themeColor": "#F97316",
    "accentBg": "#FFF7ED",
    "skills": [
      {
        "id": "js_skill_9_1",
        "unitId": "js_unit_09",
        "title": "HTTP Fundamentals: Methods, Headers & Status Codes",
        "slug": "http_fundamentals",
        "description": "Master HTTP Fundamentals: Methods, Headers & Status Codes through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_8_5",
        "lessons": [
          {
            "id": "js_9.1",
            "skillId": "js_skill_9_1",
            "moduleId": "js_unit_09",
            "courseId": "javascript-web",
            "title": "HTTP Fundamentals: Methods, Headers & Status Codes",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_9_2",
        "unitId": "js_unit_09",
        "title": "Working with JSON Payloads",
        "slug": "json_payloads",
        "description": "Master Working with JSON Payloads through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_9_1",
        "lessons": [
          {
            "id": "js_9.2",
            "skillId": "js_skill_9_2",
            "moduleId": "js_unit_09",
            "courseId": "javascript-web",
            "title": "Working with JSON Payloads",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_9_3",
        "unitId": "js_unit_09",
        "title": "Using fetch() & Handling HTTP Errors",
        "slug": "fetch_api_error_handling",
        "description": "Master Using fetch() & Handling HTTP Errors through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_9_2",
        "lessons": [
          {
            "id": "js_9.3",
            "skillId": "js_skill_9_3",
            "moduleId": "js_unit_09",
            "courseId": "javascript-web",
            "title": "Using fetch() & Handling HTTP Errors",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_9_4",
        "unitId": "js_unit_09",
        "title": "AbortController, Timeouts & Retries",
        "slug": "abort_controller_retries",
        "description": "Master AbortController, Timeouts & Retries through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_9_3",
        "lessons": [
          {
            "id": "js_9.4",
            "skillId": "js_skill_9_4",
            "moduleId": "js_unit_09",
            "courseId": "javascript-web",
            "title": "AbortController, Timeouts & Retries",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_9_5",
        "unitId": "js_unit_09",
        "title": "CORS & Browser Same-Origin Policy",
        "slug": "cors_same_origin_policy",
        "description": "Master CORS & Browser Same-Origin Policy through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_9_4",
        "lessons": [
          {
            "id": "js_9.5",
            "skillId": "js_skill_9_5",
            "moduleId": "js_unit_09",
            "courseId": "javascript-web",
            "title": "CORS & Browser Same-Origin Policy",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_09",
      "unitId": "js_unit_09",
      "title": "HTTP, JSON & the Fetch API Checkpoint",
      "description": "Demonstrate mastery of all concepts in HTTP, JSON & the Fetch API.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_10",
    "courseId": "javascript-web",
    "unitNumber": 10,
    "title": "Unit 10: Git, GitHub, npm & Vite Workflows",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Git, GitHub, npm & Vite Workflows.",
    "themeColor": "#E11D48",
    "accentBg": "#FFF1F2",
    "skills": [
      {
        "id": "js_skill_10_1",
        "unitId": "js_unit_10",
        "title": "Git Branches, Commits & Pull Requests",
        "slug": "git_branches_prs",
        "description": "Master Git Branches, Commits & Pull Requests through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_9_5",
        "lessons": [
          {
            "id": "js_10.1",
            "skillId": "js_skill_10_1",
            "moduleId": "js_unit_10",
            "courseId": "javascript-web",
            "title": "Git Branches, Commits & Pull Requests",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_10_2",
        "unitId": "js_unit_10",
        "title": "package.json, npm & Semantic Versioning",
        "slug": "npm_package_json_semver",
        "description": "Master package.json, npm & Semantic Versioning through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_10_1",
        "lessons": [
          {
            "id": "js_10.2",
            "skillId": "js_skill_10_2",
            "moduleId": "js_unit_10",
            "courseId": "javascript-web",
            "title": "package.json, npm & Semantic Versioning",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_10_3",
        "unitId": "js_unit_10",
        "title": "ES Modules (import/export) & Vite",
        "slug": "esm_and_vite",
        "description": "Master ES Modules (import/export) & Vite through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_10_2",
        "lessons": [
          {
            "id": "js_10.3",
            "skillId": "js_skill_10_3",
            "moduleId": "js_unit_10",
            "courseId": "javascript-web",
            "title": "ES Modules (import/export) & Vite",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_10_4",
        "unitId": "js_unit_10",
        "title": "Project Structure & Environment Config",
        "slug": "project_structure_env",
        "description": "Master Project Structure & Environment Config through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_10_3",
        "lessons": [
          {
            "id": "js_10.4",
            "skillId": "js_skill_10_4",
            "moduleId": "js_unit_10",
            "courseId": "javascript-web",
            "title": "Project Structure & Environment Config",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_10_5",
        "unitId": "js_unit_10",
        "title": "Code Quality: ESLint, Prettier & Pre-commit Gates",
        "slug": "linting_formatting_gates",
        "description": "Master Code Quality: ESLint, Prettier & Pre-commit Gates through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_10_4",
        "lessons": [
          {
            "id": "js_10.5",
            "skillId": "js_skill_10_5",
            "moduleId": "js_unit_10",
            "courseId": "javascript-web",
            "title": "Code Quality: ESLint, Prettier & Pre-commit Gates",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_10",
      "unitId": "js_unit_10",
      "title": "Git, GitHub, npm & Vite Workflows Checkpoint",
      "description": "Demonstrate mastery of all concepts in Git, GitHub, npm & Vite Workflows.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_11",
    "courseId": "javascript-web",
    "unitNumber": 11,
    "title": "Unit 11: React Fundamentals: JSX, Components & Props",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of React Fundamentals: JSX, Components & Props.",
    "themeColor": "#F59E0B",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "js_skill_11_1",
        "unitId": "js_unit_11",
        "title": "Components, JSX & Expressions",
        "slug": "react_components_jsx",
        "description": "Master Components, JSX & Expressions through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_10_5",
        "lessons": [
          {
            "id": "js_11.1",
            "skillId": "js_skill_11_1",
            "moduleId": "js_unit_11",
            "courseId": "javascript-web",
            "title": "Components, JSX & Expressions",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_11_2",
        "unitId": "js_unit_11",
        "title": "Conditional Rendering & List Keys",
        "slug": "react_keys_conditional",
        "description": "Master Conditional Rendering & List Keys through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_11_1",
        "lessons": [
          {
            "id": "js_11.2",
            "skillId": "js_skill_11_2",
            "moduleId": "js_unit_11",
            "courseId": "javascript-web",
            "title": "Conditional Rendering & List Keys",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_11_3",
        "unitId": "js_unit_11",
        "title": "Props, Children & Composition",
        "slug": "react_props_composition",
        "description": "Master Props, Children & Composition through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_11_2",
        "lessons": [
          {
            "id": "js_11.3",
            "skillId": "js_skill_11_3",
            "moduleId": "js_unit_11",
            "courseId": "javascript-web",
            "title": "Props, Children & Composition",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_11_4",
        "unitId": "js_unit_11",
        "title": "React State (useState) & Immutability",
        "slug": "react_usestate_immutability",
        "description": "Master React State (useState) & Immutability through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_11_3",
        "lessons": [
          {
            "id": "js_11.4",
            "skillId": "js_skill_11_4",
            "moduleId": "js_unit_11",
            "courseId": "javascript-web",
            "title": "React State (useState) & Immutability",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_11_5",
        "unitId": "js_unit_11",
        "title": "useEffect, Side Effects & Cleanup",
        "slug": "react_useeffect_cleanup",
        "description": "Master useEffect, Side Effects & Cleanup through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_11_4",
        "lessons": [
          {
            "id": "js_11.5",
            "skillId": "js_skill_11_5",
            "moduleId": "js_unit_11",
            "courseId": "javascript-web",
            "title": "useEffect, Side Effects & Cleanup",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_11",
      "unitId": "js_unit_11",
      "title": "React Fundamentals: JSX, Components & Props Checkpoint",
      "description": "Demonstrate mastery of all concepts in React Fundamentals: JSX, Components & Props.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_12",
    "courseId": "javascript-web",
    "unitNumber": 12,
    "title": "Unit 12: React Context, Routing, Forms & Performance",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of React Context, Routing, Forms & Performance.",
    "themeColor": "#10B981",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "js_skill_12_1",
        "unitId": "js_unit_12",
        "title": "Context API & Avoiding Prop Drilling",
        "slug": "react_context_api",
        "description": "Master Context API & Avoiding Prop Drilling through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_11_5",
        "lessons": [
          {
            "id": "js_12.1",
            "skillId": "js_skill_12_1",
            "moduleId": "js_unit_12",
            "courseId": "javascript-web",
            "title": "Context API & Avoiding Prop Drilling",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_12_2",
        "unitId": "js_unit_12",
        "title": "Client-Side Routing & Dynamic Params",
        "slug": "react_client_routing",
        "description": "Master Client-Side Routing & Dynamic Params through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_12_1",
        "lessons": [
          {
            "id": "js_12.2",
            "skillId": "js_skill_12_2",
            "moduleId": "js_unit_12",
            "courseId": "javascript-web",
            "title": "Client-Side Routing & Dynamic Params",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_12_3",
        "unitId": "js_unit_12",
        "title": "Controlled Forms & Custom Hooks",
        "slug": "react_forms_custom_hooks",
        "description": "Master Controlled Forms & Custom Hooks through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_12_2",
        "lessons": [
          {
            "id": "js_12.3",
            "skillId": "js_skill_12_3",
            "moduleId": "js_unit_12",
            "courseId": "javascript-web",
            "title": "Controlled Forms & Custom Hooks",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_12_4",
        "unitId": "js_unit_12",
        "title": "React Performance: useMemo, useCallback & Code Splitting",
        "slug": "react_performance_memo",
        "description": "Master React Performance: useMemo, useCallback & Code Splitting through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_12_3",
        "lessons": [
          {
            "id": "js_12.4",
            "skillId": "js_skill_12_4",
            "moduleId": "js_unit_12",
            "courseId": "javascript-web",
            "title": "React Performance: useMemo, useCallback & Code Splitting",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_12_5",
        "unitId": "js_unit_12",
        "title": "State Management Architecture",
        "slug": "react_state_architecture",
        "description": "Master State Management Architecture through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_12_4",
        "lessons": [
          {
            "id": "js_12.5",
            "skillId": "js_skill_12_5",
            "moduleId": "js_unit_12",
            "courseId": "javascript-web",
            "title": "State Management Architecture",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_12",
      "unitId": "js_unit_12",
      "title": "React Context, Routing, Forms & Performance Checkpoint",
      "description": "Demonstrate mastery of all concepts in React Context, Routing, Forms & Performance.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_13",
    "courseId": "javascript-web",
    "unitNumber": 13,
    "title": "Unit 13: Modern Frontend Engineering: Next.js, Design Systems & Testing",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Modern Frontend Engineering: Next.js, Design Systems & Testing.",
    "themeColor": "#3B82F6",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "js_skill_13_1",
        "unitId": "js_unit_13",
        "title": "Next.js: SSR, SSG & Server Components",
        "slug": "nextjs_ssr_ssg_rsc",
        "description": "Master Next.js: SSR, SSG & Server Components through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_12_5",
        "lessons": [
          {
            "id": "js_13.1",
            "skillId": "js_skill_13_1",
            "moduleId": "js_unit_13",
            "courseId": "javascript-web",
            "title": "Next.js: SSR, SSG & Server Components",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_13_2",
        "unitId": "js_unit_13",
        "title": "Design Systems & Component Libraries",
        "slug": "design_systems_components",
        "description": "Master Design Systems & Component Libraries through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_13_1",
        "lessons": [
          {
            "id": "js_13.2",
            "skillId": "js_skill_13_2",
            "moduleId": "js_unit_13",
            "courseId": "javascript-web",
            "title": "Design Systems & Component Libraries",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_13_3",
        "unitId": "js_unit_13",
        "title": "Frontend Testing: Unit, Component & E2E",
        "slug": "frontend_testing_e2e",
        "description": "Master Frontend Testing: Unit, Component & E2E through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_13_2",
        "lessons": [
          {
            "id": "js_13.3",
            "skillId": "js_skill_13_3",
            "moduleId": "js_unit_13",
            "courseId": "javascript-web",
            "title": "Frontend Testing: Unit, Component & E2E",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_13_4",
        "unitId": "js_unit_13",
        "title": "Production Optimization & Bundling",
        "slug": "production_optimization",
        "description": "Master Production Optimization & Bundling through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_13_3",
        "lessons": [
          {
            "id": "js_13.4",
            "skillId": "js_skill_13_4",
            "moduleId": "js_unit_13",
            "courseId": "javascript-web",
            "title": "Production Optimization & Bundling",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_13_5",
        "unitId": "js_unit_13",
        "title": "Node.js, Express, Databases & Full-Stack Integration",
        "slug": "nodejs_express_databases_summary",
        "description": "Master Node.js, Express, Databases & Full-Stack Integration through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_13_4",
        "lessons": [
          {
            "id": "js_13.5",
            "skillId": "js_skill_13_5",
            "moduleId": "js_unit_13",
            "courseId": "javascript-web",
            "title": "Node.js, Express, Databases & Full-Stack Integration",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_13",
      "unitId": "js_unit_13",
      "title": "Modern Frontend Engineering: Next.js, Design Systems & Testing Checkpoint",
      "description": "Demonstrate mastery of all concepts in Modern Frontend Engineering: Next.js, Design Systems & Testing.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_14",
    "courseId": "javascript-web",
    "unitNumber": 14,
    "title": "Unit 14: Node.js Runtime & Event-Driven Architecture",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Node.js Runtime & Event-Driven Architecture.",
    "themeColor": "#8B5CF6",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "js_skill_14_1",
        "unitId": "js_unit_14",
        "title": "Node.js Architecture & Non-Blocking I/O",
        "slug": "nodejs_nonblocking_io",
        "description": "Master Node.js Architecture & Non-Blocking I/O through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_13_5",
        "lessons": [
          {
            "id": "js_14.1",
            "skillId": "js_skill_14_1",
            "moduleId": "js_unit_14",
            "courseId": "javascript-web",
            "title": "Node.js Architecture & Non-Blocking I/O",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_14_2",
        "unitId": "js_unit_14",
        "title": "EventEmitter & Event-Driven Patterns",
        "slug": "nodejs_event_emitter",
        "description": "Master EventEmitter & Event-Driven Patterns through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_14_1",
        "lessons": [
          {
            "id": "js_14.2",
            "skillId": "js_skill_14_2",
            "moduleId": "js_unit_14",
            "courseId": "javascript-web",
            "title": "EventEmitter & Event-Driven Patterns",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_14_3",
        "unitId": "js_unit_14",
        "title": "Streams, Buffers & File System Concepts",
        "slug": "nodejs_streams_buffers",
        "description": "Master Streams, Buffers & File System Concepts through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_14_2",
        "lessons": [
          {
            "id": "js_14.3",
            "skillId": "js_skill_14_3",
            "moduleId": "js_unit_14",
            "courseId": "javascript-web",
            "title": "Streams, Buffers & File System Concepts",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_14_4",
        "unitId": "js_unit_14",
        "title": "Path Resolution & Process Lifecycle",
        "slug": "nodejs_path_process",
        "description": "Master Path Resolution & Process Lifecycle through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_14_3",
        "lessons": [
          {
            "id": "js_14.4",
            "skillId": "js_skill_14_4",
            "moduleId": "js_unit_14",
            "courseId": "javascript-web",
            "title": "Path Resolution & Process Lifecycle",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_14_5",
        "unitId": "js_unit_14",
        "title": "HTTP Server Fundamentals in Node.js",
        "slug": "nodejs_http_server",
        "description": "Master HTTP Server Fundamentals in Node.js through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_14_4",
        "lessons": [
          {
            "id": "js_14.5",
            "skillId": "js_skill_14_5",
            "moduleId": "js_unit_14",
            "courseId": "javascript-web",
            "title": "HTTP Server Fundamentals in Node.js",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_14",
      "unitId": "js_unit_14",
      "title": "Node.js Runtime & Event-Driven Architecture Checkpoint",
      "description": "Demonstrate mastery of all concepts in Node.js Runtime & Event-Driven Architecture.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_15",
    "courseId": "javascript-web",
    "unitNumber": 15,
    "title": "Unit 15: Express.js, REST APIs, Middleware & Error Handling",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Express.js, REST APIs, Middleware & Error Handling.",
    "themeColor": "#06B6D4",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "js_skill_15_1",
        "unitId": "js_unit_15",
        "title": "Express Routing & RESTful Resource Design",
        "slug": "express_routing_rest",
        "description": "Master Express Routing & RESTful Resource Design through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_14_5",
        "lessons": [
          {
            "id": "js_15.1",
            "skillId": "js_skill_15_1",
            "moduleId": "js_unit_15",
            "courseId": "javascript-web",
            "title": "Express Routing & RESTful Resource Design",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_15_2",
        "unitId": "js_unit_15",
        "title": "Express Middleware Pipeline",
        "slug": "express_middleware",
        "description": "Master Express Middleware Pipeline through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_15_1",
        "lessons": [
          {
            "id": "js_15.2",
            "skillId": "js_skill_15_2",
            "moduleId": "js_unit_15",
            "courseId": "javascript-web",
            "title": "Express Middleware Pipeline",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_15_3",
        "unitId": "js_unit_15",
        "title": "Centralized Express Error Handling",
        "slug": "express_error_handling",
        "description": "Master Centralized Express Error Handling through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_15_2",
        "lessons": [
          {
            "id": "js_15.3",
            "skillId": "js_skill_15_3",
            "moduleId": "js_unit_15",
            "courseId": "javascript-web",
            "title": "Centralized Express Error Handling",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_15_4",
        "unitId": "js_unit_15",
        "title": "Backend Authentication, Authorization & WebSockets",
        "slug": "backend_auth_websockets",
        "description": "Master Backend Authentication, Authorization & WebSockets through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_15_3",
        "lessons": [
          {
            "id": "js_15.4",
            "skillId": "js_skill_15_4",
            "moduleId": "js_unit_15",
            "courseId": "javascript-web",
            "title": "Backend Authentication, Authorization & WebSockets",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_15_5",
        "unitId": "js_unit_15",
        "title": "File Uploads & Backend Security Headers",
        "slug": "file_uploads_security",
        "description": "Master File Uploads & Backend Security Headers through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_15_4",
        "lessons": [
          {
            "id": "js_15.5",
            "skillId": "js_skill_15_5",
            "moduleId": "js_unit_15",
            "courseId": "javascript-web",
            "title": "File Uploads & Backend Security Headers",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_15",
      "unitId": "js_unit_15",
      "title": "Express.js, REST APIs, Middleware & Error Handling Checkpoint",
      "description": "Demonstrate mastery of all concepts in Express.js, REST APIs, Middleware & Error Handling.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_16",
    "courseId": "javascript-web",
    "unitNumber": 16,
    "title": "Unit 16: Databases: SQL, PostgreSQL, MongoDB & Prisma ORM",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Databases: SQL, PostgreSQL, MongoDB & Prisma ORM.",
    "themeColor": "#EC4899",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "js_skill_16_1",
        "unitId": "js_unit_16",
        "title": "SQL Fundamentals & PostgreSQL Queries",
        "slug": "sql_postgresql_fundamentals",
        "description": "Master SQL Fundamentals & PostgreSQL Queries through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "js_skill_15_5",
        "lessons": [
          {
            "id": "js_16.1",
            "skillId": "js_skill_16_1",
            "moduleId": "js_unit_16",
            "courseId": "javascript-web",
            "title": "SQL Fundamentals & PostgreSQL Queries",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_16_2",
        "unitId": "js_unit_16",
        "title": "MongoDB & Document Modeling",
        "slug": "mongodb_document_modeling",
        "description": "Master MongoDB & Document Modeling through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "js_skill_16_1",
        "lessons": [
          {
            "id": "js_16.2",
            "skillId": "js_skill_16_2",
            "moduleId": "js_unit_16",
            "courseId": "javascript-web",
            "title": "MongoDB & Document Modeling",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_16_3",
        "unitId": "js_unit_16",
        "title": "Database Design, Relationships & Indexes",
        "slug": "database_design_indexes",
        "description": "Master Database Design, Relationships & Indexes through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "js_skill_16_2",
        "lessons": [
          {
            "id": "js_16.3",
            "skillId": "js_skill_16_3",
            "moduleId": "js_unit_16",
            "courseId": "javascript-web",
            "title": "Database Design, Relationships & Indexes",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_16_4",
        "unitId": "js_unit_16",
        "title": "ORMs & Prisma: Schema, Queries & Migrations",
        "slug": "orm_prisma_migrations",
        "description": "Master ORMs & Prisma: Schema, Queries & Migrations through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "js_skill_16_3",
        "lessons": [
          {
            "id": "js_16.4",
            "skillId": "js_skill_16_4",
            "moduleId": "js_unit_16",
            "courseId": "javascript-web",
            "title": "ORMs & Prisma: Schema, Queries & Migrations",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_16_5",
        "unitId": "js_unit_16",
        "title": "Full-Stack CRUD & API Security",
        "slug": "fullstack_crud_security",
        "description": "Master Full-Stack CRUD & API Security through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_16_4",
        "lessons": [
          {
            "id": "js_16.5",
            "skillId": "js_skill_16_5",
            "moduleId": "js_unit_16",
            "courseId": "javascript-web",
            "title": "Full-Stack CRUD & API Security",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_16",
      "unitId": "js_unit_16",
      "title": "Databases: SQL, PostgreSQL, MongoDB & Prisma ORM Checkpoint",
      "description": "Demonstrate mastery of all concepts in Databases: SQL, PostgreSQL, MongoDB & Prisma ORM.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_17",
    "courseId": "javascript-web",
    "unitNumber": 17,
    "title": "Unit 17: Professional Web Architecture, Security, CI/CD & Monitoring",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Professional Web Architecture, Security, CI/CD & Monitoring.",
    "themeColor": "#6366F1",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "js_skill_17_1",
        "unitId": "js_unit_17",
        "title": "Clean Architecture & Design Patterns",
        "slug": "clean_architecture_patterns",
        "description": "Master Clean Architecture & Design Patterns through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_16_5",
        "lessons": [
          {
            "id": "js_17.1",
            "skillId": "js_skill_17_1",
            "moduleId": "js_unit_17",
            "courseId": "javascript-web",
            "title": "Clean Architecture & Design Patterns",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_17_2",
        "unitId": "js_unit_17",
        "title": "Integration & End-to-End Testing Strategies",
        "slug": "integration_e2e_testing",
        "description": "Master Integration & End-to-End Testing Strategies through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_17_1",
        "lessons": [
          {
            "id": "js_17.2",
            "skillId": "js_skill_17_2",
            "moduleId": "js_unit_17",
            "courseId": "javascript-web",
            "title": "Integration & End-to-End Testing Strategies",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_17_3",
        "unitId": "js_unit_17",
        "title": "Web Security Deep Dive: XSS, CSRF & CORS",
        "slug": "web_security_xss_csrf_cors",
        "description": "Master Web Security Deep Dive: XSS, CSRF & CORS through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_17_2",
        "lessons": [
          {
            "id": "js_17.3",
            "skillId": "js_skill_17_3",
            "moduleId": "js_unit_17",
            "courseId": "javascript-web",
            "title": "Web Security Deep Dive: XSS, CSRF & CORS",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_17_4",
        "unitId": "js_unit_17",
        "title": "CI/CD Pipelines, Docker & Zero-Downtime Deployment",
        "slug": "cicd_docker_deployment",
        "description": "Master CI/CD Pipelines, Docker & Zero-Downtime Deployment through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_17_3",
        "lessons": [
          {
            "id": "js_17.4",
            "skillId": "js_skill_17_4",
            "moduleId": "js_unit_17",
            "courseId": "javascript-web",
            "title": "CI/CD Pipelines, Docker & Zero-Downtime Deployment",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_17_5",
        "unitId": "js_unit_17",
        "title": "Monitoring, Structured Logs & Production Debugging",
        "slug": "monitoring_logging_debugging",
        "description": "Master Monitoring, Structured Logs & Production Debugging through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "js_skill_17_4",
        "lessons": [
          {
            "id": "js_17.5",
            "skillId": "js_skill_17_5",
            "moduleId": "js_unit_17",
            "courseId": "javascript-web",
            "title": "Monitoring, Structured Logs & Production Debugging",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_17",
      "unitId": "js_unit_17",
      "title": "Professional Web Architecture, Security, CI/CD & Monitoring Checkpoint",
      "description": "Demonstrate mastery of all concepts in Professional Web Architecture, Security, CI/CD & Monitoring.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_18",
    "courseId": "javascript-web",
    "unitNumber": 18,
    "title": "Unit 18: Modern HTML5 APIs, Canvas, Media & Accessibility",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Modern HTML5 APIs, Canvas, Media & Accessibility.",
    "themeColor": "#14B8A6",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "js_skill_18_1",
        "unitId": "js_unit_18",
        "title": "HTML5 Canvas 2D Drawing & Animation",
        "slug": "html5_canvas_2d",
        "description": "Master HTML5 Canvas 2D Drawing & Animation through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_17_5",
        "lessons": [
          {
            "id": "js_18.1",
            "skillId": "js_skill_18_1",
            "moduleId": "js_unit_18",
            "courseId": "javascript-web",
            "title": "HTML5 Canvas 2D Drawing & Animation",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_18_2",
        "unitId": "js_unit_18",
        "title": "SVG Graphics, ViewBox & Accessible Icons",
        "slug": "svg_viewbox_icons",
        "description": "Master SVG Graphics, ViewBox & Accessible Icons through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_18_1",
        "lessons": [
          {
            "id": "js_18.2",
            "skillId": "js_skill_18_2",
            "moduleId": "js_unit_18",
            "courseId": "javascript-web",
            "title": "SVG Graphics, ViewBox & Accessible Icons",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_18_3",
        "unitId": "js_unit_18",
        "title": "HTML5 Audio, Video & Picture-in-Picture",
        "slug": "html5_audio_video",
        "description": "Master HTML5 Audio, Video & Picture-in-Picture through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_18_2",
        "lessons": [
          {
            "id": "js_18.3",
            "skillId": "js_skill_18_3",
            "moduleId": "js_unit_18",
            "courseId": "javascript-web",
            "title": "HTML5 Audio, Video & Picture-in-Picture",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_18_4",
        "unitId": "js_unit_18",
        "title": "Drag & Drop, Clipboard & File Reader APIs",
        "slug": "drag_drop_clipboard_file",
        "description": "Master Drag & Drop, Clipboard & File Reader APIs through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_18_3",
        "lessons": [
          {
            "id": "js_18.4",
            "skillId": "js_skill_18_4",
            "moduleId": "js_unit_18",
            "courseId": "javascript-web",
            "title": "Drag & Drop, Clipboard & File Reader APIs",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_18_5",
        "unitId": "js_unit_18",
        "title": "WAI-ARIA, Keyboard Navigation & Focus Management",
        "slug": "wai_aria_keyboard_focus",
        "description": "Master WAI-ARIA, Keyboard Navigation & Focus Management through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "file-text",
        "requiresSkillId": "js_skill_18_4",
        "lessons": [
          {
            "id": "js_18.5",
            "skillId": "js_skill_18_5",
            "moduleId": "js_unit_18",
            "courseId": "javascript-web",
            "title": "WAI-ARIA, Keyboard Navigation & Focus Management",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_18",
      "unitId": "js_unit_18",
      "title": "Modern HTML5 APIs, Canvas, Media & Accessibility Checkpoint",
      "description": "Demonstrate mastery of all concepts in Modern HTML5 APIs, Canvas, Media & Accessibility.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_19",
    "courseId": "javascript-web",
    "unitNumber": 19,
    "title": "Unit 19: Modern CSS Architecture, Animations & Design Tokens",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Modern CSS Architecture, Animations & Design Tokens.",
    "themeColor": "#F97316",
    "accentBg": "#FFF7ED",
    "skills": [
      {
        "id": "js_skill_19_1",
        "unitId": "js_unit_19",
        "title": "CSS Custom Properties & Design Token Systems",
        "slug": "css_custom_properties_tokens",
        "description": "Master CSS Custom Properties & Design Token Systems through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_18_5",
        "lessons": [
          {
            "id": "js_19.1",
            "skillId": "js_skill_19_1",
            "moduleId": "js_unit_19",
            "courseId": "javascript-web",
            "title": "CSS Custom Properties & Design Token Systems",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_19_2",
        "unitId": "js_unit_19",
        "title": "CSS Transitions, Keyframes & 60fps Performance",
        "slug": "css_transitions_keyframes",
        "description": "Master CSS Transitions, Keyframes & 60fps Performance through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_19_1",
        "lessons": [
          {
            "id": "js_19.2",
            "skillId": "js_skill_19_2",
            "moduleId": "js_unit_19",
            "courseId": "javascript-web",
            "title": "CSS Transitions, Keyframes & 60fps Performance",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_19_3",
        "unitId": "js_unit_19",
        "title": "Container Queries, :has() & Modern CSS Selectors",
        "slug": "css_container_queries_has",
        "description": "Master Container Queries, :has() & Modern CSS Selectors through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_19_2",
        "lessons": [
          {
            "id": "js_19.3",
            "skillId": "js_skill_19_3",
            "moduleId": "js_unit_19",
            "courseId": "javascript-web",
            "title": "Container Queries, :has() & Modern CSS Selectors",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_19_4",
        "unitId": "js_unit_19",
        "title": "CSS Cascade Layers (@layer) & BEM / Utility Architecture",
        "slug": "css_layers_architecture",
        "description": "Master CSS Cascade Layers (@layer) & BEM / Utility Architecture through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_19_3",
        "lessons": [
          {
            "id": "js_19.4",
            "skillId": "js_skill_19_4",
            "moduleId": "js_unit_19",
            "courseId": "javascript-web",
            "title": "CSS Cascade Layers (@layer) & BEM / Utility Architecture",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_19_5",
        "unitId": "js_unit_19",
        "title": "Responsive Grids, Subgrid & Fluid Typography",
        "slug": "css_subgrid_fluid_type",
        "description": "Master Responsive Grids, Subgrid & Fluid Typography through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "js_skill_19_4",
        "lessons": [
          {
            "id": "js_19.5",
            "skillId": "js_skill_19_5",
            "moduleId": "js_unit_19",
            "courseId": "javascript-web",
            "title": "Responsive Grids, Subgrid & Fluid Typography",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_19",
      "unitId": "js_unit_19",
      "title": "Modern CSS Architecture, Animations & Design Tokens Checkpoint",
      "description": "Demonstrate mastery of all concepts in Modern CSS Architecture, Animations & Design Tokens.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_20",
    "courseId": "javascript-web",
    "unitNumber": 20,
    "title": "Unit 20: Next.js Authentication, Route Handlers & Server Actions",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Next.js Authentication, Route Handlers & Server Actions.",
    "themeColor": "#E11D48",
    "accentBg": "#FFF1F2",
    "skills": [
      {
        "id": "js_skill_20_1",
        "unitId": "js_unit_20",
        "title": "Next.js Route Handlers & Request Validation",
        "slug": "nextjs_route_handlers",
        "description": "Master Next.js Route Handlers & Request Validation through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_19_5",
        "lessons": [
          {
            "id": "js_20.1",
            "skillId": "js_skill_20_1",
            "moduleId": "js_unit_20",
            "courseId": "javascript-web",
            "title": "Next.js Route Handlers & Request Validation",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_20_2",
        "unitId": "js_unit_20",
        "title": "Server Actions & Revalidation Patterns",
        "slug": "nextjs_server_actions",
        "description": "Master Server Actions & Revalidation Patterns through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_20_1",
        "lessons": [
          {
            "id": "js_20.2",
            "skillId": "js_skill_20_2",
            "moduleId": "js_unit_20",
            "courseId": "javascript-web",
            "title": "Server Actions & Revalidation Patterns",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_20_3",
        "unitId": "js_unit_20",
        "title": "Session Cookies, JWT & Protected Middleware",
        "slug": "nextjs_session_middleware",
        "description": "Master Session Cookies, JWT & Protected Middleware through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_20_2",
        "lessons": [
          {
            "id": "js_20.3",
            "skillId": "js_skill_20_3",
            "moduleId": "js_unit_20",
            "courseId": "javascript-web",
            "title": "Session Cookies, JWT & Protected Middleware",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_20_4",
        "unitId": "js_unit_20",
        "title": "Optimistic UI Updates & Error Rollback",
        "slug": "optimistic_ui_rollback",
        "description": "Master Optimistic UI Updates & Error Rollback through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_20_3",
        "lessons": [
          {
            "id": "js_20.4",
            "skillId": "js_skill_20_4",
            "moduleId": "js_unit_20",
            "courseId": "javascript-web",
            "title": "Optimistic UI Updates & Error Rollback",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_20_5",
        "unitId": "js_unit_20",
        "title": "Streaming SSR, Suspense Boundaries & Metadata",
        "slug": "streaming_ssr_suspense",
        "description": "Master Streaming SSR, Suspense Boundaries & Metadata through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "js_skill_20_4",
        "lessons": [
          {
            "id": "js_20.5",
            "skillId": "js_skill_20_5",
            "moduleId": "js_unit_20",
            "courseId": "javascript-web",
            "title": "Streaming SSR, Suspense Boundaries & Metadata",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_20",
      "unitId": "js_unit_20",
      "title": "Next.js Authentication, Route Handlers & Server Actions Checkpoint",
      "description": "Demonstrate mastery of all concepts in Next.js Authentication, Route Handlers & Server Actions.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_21",
    "courseId": "javascript-web",
    "unitNumber": 21,
    "title": "Unit 21: Real-Time WebSockets, Caching & Distributed State",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Real-Time WebSockets, Caching & Distributed State.",
    "themeColor": "#F59E0B",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "js_skill_21_1",
        "unitId": "js_unit_21",
        "title": "WebSocket Handshake, Heartbeats & Reconnects",
        "slug": "websockets_heartbeat_reconnect",
        "description": "Master WebSocket Handshake, Heartbeats & Reconnects through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_20_5",
        "lessons": [
          {
            "id": "js_21.1",
            "skillId": "js_skill_21_1",
            "moduleId": "js_unit_21",
            "courseId": "javascript-web",
            "title": "WebSocket Handshake, Heartbeats & Reconnects",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_21_2",
        "unitId": "js_unit_21",
        "title": "Server-Sent Events (SSE) vs WebSockets vs Polling",
        "slug": "sse_vs_websockets_polling",
        "description": "Master Server-Sent Events (SSE) vs WebSockets vs Polling through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_21_1",
        "lessons": [
          {
            "id": "js_21.2",
            "skillId": "js_skill_21_2",
            "moduleId": "js_unit_21",
            "courseId": "javascript-web",
            "title": "Server-Sent Events (SSE) vs WebSockets vs Polling",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_21_3",
        "unitId": "js_unit_21",
        "title": "HTTP Caching, ETags & Cache-Control Headers",
        "slug": "http_caching_etags",
        "description": "Master HTTP Caching, ETags & Cache-Control Headers through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "js_skill_21_2",
        "lessons": [
          {
            "id": "js_21.3",
            "skillId": "js_skill_21_3",
            "moduleId": "js_unit_21",
            "courseId": "javascript-web",
            "title": "HTTP Caching, ETags & Cache-Control Headers",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_21_4",
        "unitId": "js_unit_21",
        "title": "In-Memory & Redis-Style TTL Caching Patterns",
        "slug": "ttl_caching_patterns",
        "description": "Master In-Memory & Redis-Style TTL Caching Patterns through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_21_3",
        "lessons": [
          {
            "id": "js_21.4",
            "skillId": "js_skill_21_4",
            "moduleId": "js_unit_21",
            "courseId": "javascript-web",
            "title": "In-Memory & Redis-Style TTL Caching Patterns",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_21_5",
        "unitId": "js_unit_21",
        "title": "Background Jobs, Idempotency Keys & Retries",
        "slug": "background_jobs_idempotency",
        "description": "Master Background Jobs, Idempotency Keys & Retries through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "js_skill_21_4",
        "lessons": [
          {
            "id": "js_21.5",
            "skillId": "js_skill_21_5",
            "moduleId": "js_unit_21",
            "courseId": "javascript-web",
            "title": "Background Jobs, Idempotency Keys & Retries",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_21",
      "unitId": "js_unit_21",
      "title": "Real-Time WebSockets, Caching & Distributed State Checkpoint",
      "description": "Demonstrate mastery of all concepts in Real-Time WebSockets, Caching & Distributed State.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_22",
    "courseId": "javascript-web",
    "unitNumber": 22,
    "title": "Unit 22: Full-Stack Capstone I: E-Commerce & Checkout Architecture",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Full-Stack Capstone I: E-Commerce & Checkout Architecture.",
    "themeColor": "#10B981",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "js_skill_22_1",
        "unitId": "js_unit_22",
        "title": "Product Catalog Filtering, Search & Sorting",
        "slug": "ecommerce_catalog_filtering",
        "description": "Master Product Catalog Filtering, Search & Sorting through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_21_5",
        "lessons": [
          {
            "id": "js_22.1",
            "skillId": "js_skill_22_1",
            "moduleId": "js_unit_22",
            "courseId": "javascript-web",
            "title": "Product Catalog Filtering, Search & Sorting",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_22_2",
        "unitId": "js_unit_22",
        "title": "Shopping Cart State, Quantities & Discounts",
        "slug": "ecommerce_cart_state",
        "description": "Master Shopping Cart State, Quantities & Discounts through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_22_1",
        "lessons": [
          {
            "id": "js_22.2",
            "skillId": "js_skill_22_2",
            "moduleId": "js_unit_22",
            "courseId": "javascript-web",
            "title": "Shopping Cart State, Quantities & Discounts",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "js_skill_22_3",
        "unitId": "js_unit_22",
        "title": "Inventory Reservation & Transactional Orders",
        "slug": "ecommerce_inventory_transactions",
        "description": "Master Inventory Reservation & Transactional Orders through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_22_2",
        "lessons": [
          {
            "id": "js_22.3",
            "skillId": "js_skill_22_3",
            "moduleId": "js_unit_22",
            "courseId": "javascript-web",
            "title": "Inventory Reservation & Transactional Orders",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_22_4",
        "unitId": "js_unit_22",
        "title": "Webhook Verification & Payment Fulfillment",
        "slug": "ecommerce_webhooks_fulfillment",
        "description": "Master Webhook Verification & Payment Fulfillment through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_22_3",
        "lessons": [
          {
            "id": "js_22.4",
            "skillId": "js_skill_22_4",
            "moduleId": "js_unit_22",
            "courseId": "javascript-web",
            "title": "Webhook Verification & Payment Fulfillment",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_22_5",
        "unitId": "js_unit_22",
        "title": "Admin Analytics & Order Export Pipelines",
        "slug": "ecommerce_analytics_export",
        "description": "Master Admin Analytics & Order Export Pipelines through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_22_4",
        "lessons": [
          {
            "id": "js_22.5",
            "skillId": "js_skill_22_5",
            "moduleId": "js_unit_22",
            "courseId": "javascript-web",
            "title": "Admin Analytics & Order Export Pipelines",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_22",
      "unitId": "js_unit_22",
      "title": "Full-Stack Capstone I: E-Commerce & Checkout Architecture Checkpoint",
      "description": "Demonstrate mastery of all concepts in Full-Stack Capstone I: E-Commerce & Checkout Architecture.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_23",
    "courseId": "javascript-web",
    "unitNumber": 23,
    "title": "Unit 23: Full-Stack Capstone II: Real-Time Collaborative SaaS",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Full-Stack Capstone II: Real-Time Collaborative SaaS.",
    "themeColor": "#3B82F6",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "js_skill_23_1",
        "unitId": "js_unit_23",
        "title": "Multi-Tenant Workspaces & Role-Based Access",
        "slug": "saas_multitenant_rbac",
        "description": "Master Multi-Tenant Workspaces & Role-Based Access through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_22_5",
        "lessons": [
          {
            "id": "js_23.1",
            "skillId": "js_skill_23_1",
            "moduleId": "js_unit_23",
            "courseId": "javascript-web",
            "title": "Multi-Tenant Workspaces & Role-Based Access",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_23_2",
        "unitId": "js_unit_23",
        "title": "Real-Time Presence & Cursor Broadcasts",
        "slug": "saas_realtime_presence",
        "description": "Master Real-Time Presence & Cursor Broadcasts through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_23_1",
        "lessons": [
          {
            "id": "js_23.2",
            "skillId": "js_skill_23_2",
            "moduleId": "js_unit_23",
            "courseId": "javascript-web",
            "title": "Real-Time Presence & Cursor Broadcasts",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "js_skill_23_3",
        "unitId": "js_unit_23",
        "title": "Conflict Resolution: Versions, LWW & Audit Logs",
        "slug": "saas_conflict_resolution",
        "description": "Master Conflict Resolution: Versions, LWW & Audit Logs through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "js_skill_23_2",
        "lessons": [
          {
            "id": "js_23.3",
            "skillId": "js_skill_23_3",
            "moduleId": "js_unit_23",
            "courseId": "javascript-web",
            "title": "Conflict Resolution: Versions, LWW & Audit Logs",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_23_4",
        "unitId": "js_unit_23",
        "title": "Notification Feeds & Unread Counters",
        "slug": "saas_notifications_feeds",
        "description": "Master Notification Feeds & Unread Counters through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_23_3",
        "lessons": [
          {
            "id": "js_23.4",
            "skillId": "js_skill_23_4",
            "moduleId": "js_unit_23",
            "courseId": "javascript-web",
            "title": "Notification Feeds & Unread Counters",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "js_skill_23_5",
        "unitId": "js_unit_23",
        "title": "Feature Flags & Gradual Rollouts",
        "slug": "saas_feature_flags",
        "description": "Master Feature Flags & Gradual Rollouts through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_23_4",
        "lessons": [
          {
            "id": "js_23.5",
            "skillId": "js_skill_23_5",
            "moduleId": "js_unit_23",
            "courseId": "javascript-web",
            "title": "Feature Flags & Gradual Rollouts",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_23",
      "unitId": "js_unit_23",
      "title": "Full-Stack Capstone II: Real-Time Collaborative SaaS Checkpoint",
      "description": "Demonstrate mastery of all concepts in Full-Stack Capstone II: Real-Time Collaborative SaaS.",
      "status": "locked",
      "xpReward": 100
    }
  },
  {
    "id": "js_unit_24",
    "courseId": "javascript-web",
    "unitNumber": 24,
    "title": "Unit 24: Web Performance, Core Web Vitals & Full-Stack Mastery",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Web Performance, Core Web Vitals & Full-Stack Mastery.",
    "themeColor": "#8B5CF6",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "js_skill_24_1",
        "unitId": "js_unit_24",
        "title": "Core Web Vitals: LCP, INP & CLS",
        "slug": "core_web_vitals",
        "description": "Master Core Web Vitals: LCP, INP & CLS through 16 interactive JavaScript & Web exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_23_5",
        "lessons": [
          {
            "id": "js_24.1",
            "skillId": "js_skill_24_1",
            "moduleId": "js_unit_24",
            "courseId": "javascript-web",
            "title": "Core Web Vitals: LCP, INP & CLS",
            "order": 1,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "js_skill_24_2",
        "unitId": "js_unit_24",
        "title": "Code Splitting, Lazy Loading & Bundle Budgets",
        "slug": "code_splitting_bundles",
        "description": "Master Code Splitting, Lazy Loading & Bundle Budgets through 16 interactive JavaScript & Web exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_24_1",
        "lessons": [
          {
            "id": "js_24.2",
            "skillId": "js_skill_24_2",
            "moduleId": "js_unit_24",
            "courseId": "javascript-web",
            "title": "Code Splitting, Lazy Loading & Bundle Budgets",
            "order": 2,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "js_skill_24_3",
        "unitId": "js_unit_24",
        "title": "Memory Leaks, Detached DOM & Profiling",
        "slug": "memory_leaks_profiling",
        "description": "Master Memory Leaks, Detached DOM & Profiling through 16 interactive JavaScript & Web exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "js_skill_24_2",
        "lessons": [
          {
            "id": "js_24.3",
            "skillId": "js_skill_24_3",
            "moduleId": "js_unit_24",
            "courseId": "javascript-web",
            "title": "Memory Leaks, Detached DOM & Profiling",
            "order": 3,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "js_skill_24_4",
        "unitId": "js_unit_24",
        "title": "End-to-End Testing, Playwright & Visual Regression",
        "slug": "e2e_testing_playwright",
        "description": "Master End-to-End Testing, Playwright & Visual Regression through 16 interactive JavaScript & Web exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "js_skill_24_3",
        "lessons": [
          {
            "id": "js_24.4",
            "skillId": "js_skill_24_4",
            "moduleId": "js_unit_24",
            "courseId": "javascript-web",
            "title": "End-to-End Testing, Playwright & Visual Regression",
            "order": 4,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "js_skill_24_5",
        "unitId": "js_unit_24",
        "title": "Full-Stack Architecture Review & Deployment Checklist",
        "slug": "fullstack_mastery_checklist",
        "description": "Master Full-Stack Architecture Review & Deployment Checklist through 16 interactive JavaScript & Web exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "js_skill_24_4",
        "lessons": [
          {
            "id": "js_24.5",
            "skillId": "js_skill_24_5",
            "moduleId": "js_unit_24",
            "courseId": "javascript-web",
            "title": "Full-Stack Architecture Review & Deployment Checklist",
            "order": 5,
            "estimatedMinutes": 14,
            "xpReward": 30,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_js_unit_24",
      "unitId": "js_unit_24",
      "title": "Web Performance, Core Web Vitals & Full-Stack Mastery Checkpoint",
      "description": "Demonstrate mastery of all concepts in Web Performance, Core Web Vitals & Full-Stack Mastery.",
      "status": "locked",
      "xpReward": 100
    }
  }
]
};
