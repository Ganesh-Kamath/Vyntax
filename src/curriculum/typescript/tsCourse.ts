import { LearningCourse } from '../../types';

export const TS_COURSE: LearningCourse = {
  id: 'typescript',
  title: 'TypeScript Engineering Track',
  slug: 'typescript',
  icon: 'Code',
  description: 'Complete 14-stage, 16-unit TypeScript engineering track from static type fundamentals and advanced type manipulation to React, Next.js, Node.js, Prisma, monorepos, and production safety.',
  pathType: 'career_track',
  units: [
  {
    "id": "ts_unit_01",
    "courseId": "typescript",
    "unitNumber": 1,
    "title": "Unit 1: TypeScript Foundations & Compiler Model",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of TypeScript Foundations & Compiler Model.",
    "themeColor": "#3178C6",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "ts_skill_1_1",
        "unitId": "ts_unit_01",
        "title": "What TypeScript Is & Why Static Typing Matters",
        "slug": "what_is_typescript",
        "description": "Master What TypeScript Is & Why Static Typing Matters through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "unlocked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "lessons": [
          {
            "id": "ts_1.1",
            "skillId": "ts_skill_1_1",
            "moduleId": "ts_unit_01",
            "courseId": "typescript",
            "title": "What TypeScript Is & Why Static Typing Matters",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_1_2",
        "unitId": "ts_unit_01",
        "title": "JavaScript vs TypeScript & Structural Typing",
        "slug": "js_vs_ts_structural",
        "description": "Master JavaScript vs TypeScript & Structural Typing through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_1_1",
        "lessons": [
          {
            "id": "ts_1.2",
            "skillId": "ts_skill_1_2",
            "moduleId": "ts_unit_01",
            "courseId": "typescript",
            "title": "JavaScript vs TypeScript & Structural Typing",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_1_3",
        "unitId": "ts_unit_01",
        "title": "The TypeScript Compiler (tsc) & Compilation Pipeline",
        "slug": "tsc_compilation_pipeline",
        "description": "Master The TypeScript Compiler (tsc) & Compilation Pipeline through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_1_2",
        "lessons": [
          {
            "id": "ts_1.3",
            "skillId": "ts_skill_1_3",
            "moduleId": "ts_unit_01",
            "courseId": "typescript",
            "title": "The TypeScript Compiler (tsc) & Compilation Pipeline",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_1_4",
        "unitId": "ts_unit_01",
        "title": "Configuring tsconfig.json & Strict Flags",
        "slug": "tsconfig_strict_flags",
        "description": "Master Configuring tsconfig.json & Strict Flags through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_1_3",
        "lessons": [
          {
            "id": "ts_1.4",
            "skillId": "ts_skill_1_4",
            "moduleId": "ts_unit_01",
            "courseId": "typescript",
            "title": "Configuring tsconfig.json & Strict Flags",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_1_5",
        "unitId": "ts_unit_01",
        "title": "Type Inference vs Explicit Annotations",
        "slug": "type_inference_annotations",
        "description": "Master Type Inference vs Explicit Annotations through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_1_4",
        "lessons": [
          {
            "id": "ts_1.5",
            "skillId": "ts_skill_1_5",
            "moduleId": "ts_unit_01",
            "courseId": "typescript",
            "title": "Type Inference vs Explicit Annotations",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_01",
      "unitId": "ts_unit_01",
      "title": "TypeScript Foundations & Compiler Model Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in TypeScript Foundations & Compiler Model.",
      "status": "unlocked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_02",
    "courseId": "typescript",
    "unitNumber": 2,
    "title": "Unit 2: Core Types, Unions & Type Narrowing",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Core Types, Unions & Type Narrowing.",
    "themeColor": "#6366F1",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "ts_skill_2_1",
        "unitId": "ts_unit_02",
        "title": "Primitives & Typed Arrays",
        "slug": "primitives_typed_arrays",
        "description": "Master Primitives & Typed Arrays through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_1_5",
        "lessons": [
          {
            "id": "ts_2.1",
            "skillId": "ts_skill_2_1",
            "moduleId": "ts_unit_02",
            "courseId": "typescript",
            "title": "Primitives & Typed Arrays",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_2_2",
        "unitId": "ts_unit_02",
        "title": "Tuples & Enums vs Union Literals",
        "slug": "tuples_enums_unions",
        "description": "Master Tuples & Enums vs Union Literals through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_2_1",
        "lessons": [
          {
            "id": "ts_2.2",
            "skillId": "ts_skill_2_2",
            "moduleId": "ts_unit_02",
            "courseId": "typescript",
            "title": "Tuples & Enums vs Union Literals",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_2_3",
        "unitId": "ts_unit_02",
        "title": "any vs unknown: Safe Top Types",
        "slug": "any_vs_unknown",
        "description": "Master any vs unknown: Safe Top Types through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_2_2",
        "lessons": [
          {
            "id": "ts_2.3",
            "skillId": "ts_skill_2_3",
            "moduleId": "ts_unit_02",
            "courseId": "typescript",
            "title": "any vs unknown: Safe Top Types",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_2_4",
        "unitId": "ts_unit_02",
        "title": "never, void, null & undefined",
        "slug": "never_void_null_undefined",
        "description": "Master never, void, null & undefined through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_2_3",
        "lessons": [
          {
            "id": "ts_2.4",
            "skillId": "ts_skill_2_4",
            "moduleId": "ts_unit_02",
            "courseId": "typescript",
            "title": "never, void, null & undefined",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_2_5",
        "unitId": "ts_unit_02",
        "title": "Literal, Union, Intersection Types & Narrowing",
        "slug": "unions_intersections_narrowing",
        "description": "Master Literal, Union, Intersection Types & Narrowing through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_2_4",
        "lessons": [
          {
            "id": "ts_2.5",
            "skillId": "ts_skill_2_5",
            "moduleId": "ts_unit_02",
            "courseId": "typescript",
            "title": "Literal, Union, Intersection Types & Narrowing",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_02",
      "unitId": "ts_unit_02",
      "title": "Core Types, Unions & Type Narrowing Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Core Types, Unions & Type Narrowing.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_03",
    "courseId": "typescript",
    "unitNumber": 3,
    "title": "Unit 3: Functions, Overloads, Interfaces & Object Contracts",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Functions, Overloads, Interfaces & Object Contracts.",
    "themeColor": "#06B6D4",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "ts_skill_3_1",
        "unitId": "ts_unit_03",
        "title": "Function Signatures, Optional, Default & Rest Params",
        "slug": "function_signatures_params",
        "description": "Master Function Signatures, Optional, Default & Rest Params through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_2_5",
        "lessons": [
          {
            "id": "ts_3.1",
            "skillId": "ts_skill_3_1",
            "moduleId": "ts_unit_03",
            "courseId": "typescript",
            "title": "Function Signatures, Optional, Default & Rest Params",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_3_2",
        "unitId": "ts_unit_03",
        "title": "Function Overloads & Call Signatures",
        "slug": "function_overloads",
        "description": "Master Function Overloads & Call Signatures through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_3_1",
        "lessons": [
          {
            "id": "ts_3.2",
            "skillId": "ts_skill_3_2",
            "moduleId": "ts_unit_03",
            "courseId": "typescript",
            "title": "Function Overloads & Call Signatures",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_3_3",
        "unitId": "ts_unit_03",
        "title": "Interfaces vs Type Aliases",
        "slug": "interfaces_vs_type_aliases",
        "description": "Master Interfaces vs Type Aliases through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_3_2",
        "lessons": [
          {
            "id": "ts_3.3",
            "skillId": "ts_skill_3_3",
            "moduleId": "ts_unit_03",
            "courseId": "typescript",
            "title": "Interfaces vs Type Aliases",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_3_4",
        "unitId": "ts_unit_03",
        "title": "Readonly Properties & Deep Immutability",
        "slug": "readonly_immutability",
        "description": "Master Readonly Properties & Deep Immutability through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_3_3",
        "lessons": [
          {
            "id": "ts_3.4",
            "skillId": "ts_skill_3_4",
            "moduleId": "ts_unit_03",
            "courseId": "typescript",
            "title": "Readonly Properties & Deep Immutability",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_3_5",
        "unitId": "ts_unit_03",
        "title": "Index Signatures & Record<K, V>",
        "slug": "index_signatures_record",
        "description": "Master Index Signatures & Record<K, V> through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_3_4",
        "lessons": [
          {
            "id": "ts_3.5",
            "skillId": "ts_skill_3_5",
            "moduleId": "ts_unit_03",
            "courseId": "typescript",
            "title": "Index Signatures & Record<K, V>",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_03",
      "unitId": "ts_unit_03",
      "title": "Functions, Overloads, Interfaces & Object Contracts Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Functions, Overloads, Interfaces & Object Contracts.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_04",
    "courseId": "typescript",
    "unitNumber": 4,
    "title": "Unit 4: Generics, Constraints & Type Operators",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Generics, Constraints & Type Operators.",
    "themeColor": "#8B5CF6",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "ts_skill_4_1",
        "unitId": "ts_unit_04",
        "title": "Generic Functions, Interfaces & Classes",
        "slug": "generics_functions_classes",
        "description": "Master Generic Functions, Interfaces & Classes through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_3_5",
        "lessons": [
          {
            "id": "ts_4.1",
            "skillId": "ts_skill_4_1",
            "moduleId": "ts_unit_04",
            "courseId": "typescript",
            "title": "Generic Functions, Interfaces & Classes",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_4_2",
        "unitId": "ts_unit_04",
        "title": "Generic Constraints (extends) & Defaults",
        "slug": "generic_constraints_extends",
        "description": "Master Generic Constraints (extends) & Defaults through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_4_1",
        "lessons": [
          {
            "id": "ts_4.2",
            "skillId": "ts_skill_4_2",
            "moduleId": "ts_unit_04",
            "courseId": "typescript",
            "title": "Generic Constraints (extends) & Defaults",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_4_3",
        "unitId": "ts_unit_04",
        "title": "keyof & Indexed Access Types (T[K])",
        "slug": "keyof_indexed_access",
        "description": "Master keyof & Indexed Access Types (T[K]) through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_4_2",
        "lessons": [
          {
            "id": "ts_4.3",
            "skillId": "ts_skill_4_3",
            "moduleId": "ts_unit_04",
            "courseId": "typescript",
            "title": "keyof & Indexed Access Types (T[K])",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_4_4",
        "unitId": "ts_unit_04",
        "title": "typeof Operator & satisfies Operator",
        "slug": "typeof_and_satisfies",
        "description": "Master typeof Operator & satisfies Operator through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_4_3",
        "lessons": [
          {
            "id": "ts_4.4",
            "skillId": "ts_skill_4_4",
            "moduleId": "ts_unit_04",
            "courseId": "typescript",
            "title": "typeof Operator & satisfies Operator",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_4_5",
        "unitId": "ts_unit_04",
        "title": "Custom Type Predicates (is) & Narrowing",
        "slug": "type_predicates_is",
        "description": "Master Custom Type Predicates (is) & Narrowing through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_4_4",
        "lessons": [
          {
            "id": "ts_4.5",
            "skillId": "ts_skill_4_5",
            "moduleId": "ts_unit_04",
            "courseId": "typescript",
            "title": "Custom Type Predicates (is) & Narrowing",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_04",
      "unitId": "ts_unit_04",
      "title": "Generics, Constraints & Type Operators Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Generics, Constraints & Type Operators.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_05",
    "courseId": "typescript",
    "unitNumber": 5,
    "title": "Unit 5: Advanced Type System: Conditional, Mapped & Utility Types",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Advanced Type System: Conditional, Mapped & Utility Types.",
    "themeColor": "#10B981",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "ts_skill_5_1",
        "unitId": "ts_unit_05",
        "title": "Conditional Types & Distributive Unions",
        "slug": "conditional_types",
        "description": "Master Conditional Types & Distributive Unions through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_4_5",
        "lessons": [
          {
            "id": "ts_5.1",
            "skillId": "ts_skill_5_1",
            "moduleId": "ts_unit_05",
            "courseId": "typescript",
            "title": "Conditional Types & Distributive Unions",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_5_2",
        "unitId": "ts_unit_05",
        "title": "Type Inference with infer",
        "slug": "infer_keyword",
        "description": "Master Type Inference with infer through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_5_1",
        "lessons": [
          {
            "id": "ts_5.2",
            "skillId": "ts_skill_5_2",
            "moduleId": "ts_unit_05",
            "courseId": "typescript",
            "title": "Type Inference with infer",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_5_3",
        "unitId": "ts_unit_05",
        "title": "Mapped Types & Key Remapping",
        "slug": "mapped_types",
        "description": "Master Mapped Types & Key Remapping through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_5_2",
        "lessons": [
          {
            "id": "ts_5.3",
            "skillId": "ts_skill_5_3",
            "moduleId": "ts_unit_05",
            "courseId": "typescript",
            "title": "Mapped Types & Key Remapping",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_5_4",
        "unitId": "ts_unit_05",
        "title": "Template Literal Types & Intrinsic String Utilities",
        "slug": "template_literal_types",
        "description": "Master Template Literal Types & Intrinsic String Utilities through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_5_3",
        "lessons": [
          {
            "id": "ts_5.4",
            "skillId": "ts_skill_5_4",
            "moduleId": "ts_unit_05",
            "courseId": "typescript",
            "title": "Template Literal Types & Intrinsic String Utilities",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_5_5",
        "unitId": "ts_unit_05",
        "title": "Built-In Utility Types (Partial, Pick, Omit, Exclude)",
        "slug": "utility_types",
        "description": "Master Built-In Utility Types (Partial, Pick, Omit, Exclude) through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_5_4",
        "lessons": [
          {
            "id": "ts_5.5",
            "skillId": "ts_skill_5_5",
            "moduleId": "ts_unit_05",
            "courseId": "typescript",
            "title": "Built-In Utility Types (Partial, Pick, Omit, Exclude)",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_05",
      "unitId": "ts_unit_05",
      "title": "Advanced Type System: Conditional, Mapped & Utility Types Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Advanced Type System: Conditional, Mapped & Utility Types.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_06",
    "courseId": "typescript",
    "unitNumber": 6,
    "title": "Unit 6: Discriminated Unions, Type Guards & Eliminating any",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Discriminated Unions, Type Guards & Eliminating any.",
    "themeColor": "#F59E0B",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "ts_skill_6_1",
        "unitId": "ts_unit_06",
        "title": "Discriminated Unions & Exhaustiveness Checking",
        "slug": "discriminated_unions",
        "description": "Master Discriminated Unions & Exhaustiveness Checking through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_5_5",
        "lessons": [
          {
            "id": "ts_6.1",
            "skillId": "ts_skill_6_1",
            "moduleId": "ts_unit_06",
            "courseId": "typescript",
            "title": "Discriminated Unions & Exhaustiveness Checking",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_6_2",
        "unitId": "ts_unit_06",
        "title": "Assertion Functions (asserts) & Invariants",
        "slug": "assertion_functions",
        "description": "Master Assertion Functions (asserts) & Invariants through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_6_1",
        "lessons": [
          {
            "id": "ts_6.2",
            "skillId": "ts_skill_6_2",
            "moduleId": "ts_unit_06",
            "courseId": "typescript",
            "title": "Assertion Functions (asserts) & Invariants",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_6_3",
        "unitId": "ts_unit_06",
        "title": "in, instanceof & Control-Flow Narrowing",
        "slug": "in_instanceof_narrowing",
        "description": "Master in, instanceof & Control-Flow Narrowing through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_6_2",
        "lessons": [
          {
            "id": "ts_6.3",
            "skillId": "ts_skill_6_3",
            "moduleId": "ts_unit_06",
            "courseId": "typescript",
            "title": "in, instanceof & Control-Flow Narrowing",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_6_4",
        "unitId": "ts_unit_06",
        "title": "Modeling Complex Domain State Machines",
        "slug": "domain_state_machines",
        "description": "Master Modeling Complex Domain State Machines through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_6_3",
        "lessons": [
          {
            "id": "ts_6.4",
            "skillId": "ts_skill_6_4",
            "moduleId": "ts_unit_06",
            "courseId": "typescript",
            "title": "Modeling Complex Domain State Machines",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_6_5",
        "unitId": "ts_unit_06",
        "title": "Eliminating Unsafe any & Type Assertions",
        "slug": "eliminating_unsafe_any",
        "description": "Master Eliminating Unsafe any & Type Assertions through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_6_4",
        "lessons": [
          {
            "id": "ts_6.5",
            "skillId": "ts_skill_6_5",
            "moduleId": "ts_unit_06",
            "courseId": "typescript",
            "title": "Eliminating Unsafe any & Type Assertions",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_06",
      "unitId": "ts_unit_06",
      "title": "Discriminated Unions, Type Guards & Eliminating any Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Discriminated Unions, Type Guards & Eliminating any.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_07",
    "courseId": "typescript",
    "unitNumber": 7,
    "title": "Unit 7: Object-Oriented TypeScript & Design Patterns",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Object-Oriented TypeScript & Design Patterns.",
    "themeColor": "#14B8A6",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "ts_skill_7_1",
        "unitId": "ts_unit_07",
        "title": "Classes, Access Modifiers & Parameter Properties",
        "slug": "classes_access_modifiers",
        "description": "Master Classes, Access Modifiers & Parameter Properties through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_6_5",
        "lessons": [
          {
            "id": "ts_7.1",
            "skillId": "ts_skill_7_1",
            "moduleId": "ts_unit_07",
            "courseId": "typescript",
            "title": "Classes, Access Modifiers & Parameter Properties",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_7_2",
        "unitId": "ts_unit_07",
        "title": "Inheritance, override & Abstract Classes",
        "slug": "inheritance_abstract_classes",
        "description": "Master Inheritance, override & Abstract Classes through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_7_1",
        "lessons": [
          {
            "id": "ts_7.2",
            "skillId": "ts_skill_7_2",
            "moduleId": "ts_unit_07",
            "courseId": "typescript",
            "title": "Inheritance, override & Abstract Classes",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_7_3",
        "unitId": "ts_unit_07",
        "title": "Interfaces, implements & Composition",
        "slug": "implements_composition",
        "description": "Master Interfaces, implements & Composition through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_7_2",
        "lessons": [
          {
            "id": "ts_7.3",
            "skillId": "ts_skill_7_3",
            "moduleId": "ts_unit_07",
            "courseId": "typescript",
            "title": "Interfaces, implements & Composition",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_7_4",
        "unitId": "ts_unit_07",
        "title": "Dependency Injection & Inversion of Control",
        "slug": "dependency_injection_ts",
        "description": "Master Dependency Injection & Inversion of Control through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_7_3",
        "lessons": [
          {
            "id": "ts_7.4",
            "skillId": "ts_skill_7_4",
            "moduleId": "ts_unit_07",
            "courseId": "typescript",
            "title": "Dependency Injection & Inversion of Control",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_7_5",
        "unitId": "ts_unit_07",
        "title": "Typed Design Patterns: Strategy, Factory & Builder",
        "slug": "typed_design_patterns",
        "description": "Master Typed Design Patterns: Strategy, Factory & Builder through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "ts_skill_7_4",
        "lessons": [
          {
            "id": "ts_7.5",
            "skillId": "ts_skill_7_5",
            "moduleId": "ts_unit_07",
            "courseId": "typescript",
            "title": "Typed Design Patterns: Strategy, Factory & Builder",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_07",
      "unitId": "ts_unit_07",
      "title": "Object-Oriented TypeScript & Design Patterns Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Object-Oriented TypeScript & Design Patterns.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_08",
    "courseId": "typescript",
    "unitNumber": 8,
    "title": "Unit 8: Modules, Declaration Files & Strict Compiler Tooling",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Modules, Declaration Files & Strict Compiler Tooling.",
    "themeColor": "#EC4899",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "ts_skill_8_1",
        "unitId": "ts_unit_08",
        "title": "ES Modules, import type & Barrel Exports",
        "slug": "esm_import_type",
        "description": "Master ES Modules, import type & Barrel Exports through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_7_5",
        "lessons": [
          {
            "id": "ts_8.1",
            "skillId": "ts_skill_8_1",
            "moduleId": "ts_unit_08",
            "courseId": "typescript",
            "title": "ES Modules, import type & Barrel Exports",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_8_2",
        "unitId": "ts_unit_08",
        "title": "Declaration Files (.d.ts) & Ambient Modules",
        "slug": "declaration_files_dts",
        "description": "Master Declaration Files (.d.ts) & Ambient Modules through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_8_1",
        "lessons": [
          {
            "id": "ts_8.2",
            "skillId": "ts_skill_8_2",
            "moduleId": "ts_unit_08",
            "courseId": "typescript",
            "title": "Declaration Files (.d.ts) & Ambient Modules",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_8_3",
        "unitId": "ts_unit_08",
        "title": "Third-Party Typings (@types/*) & Module Augmentation",
        "slug": "third_party_typings_augmentation",
        "description": "Master Third-Party Typings (@types/*) & Module Augmentation through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_8_2",
        "lessons": [
          {
            "id": "ts_8.3",
            "skillId": "ts_skill_8_3",
            "moduleId": "ts_unit_08",
            "courseId": "typescript",
            "title": "Third-Party Typings (@types/*) & Module Augmentation",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_8_4",
        "unitId": "ts_unit_08",
        "title": "Advanced Strictness: noUncheckedIndexedAccess & exactOptionalPropertyTypes",
        "slug": "advanced_strict_flags",
        "description": "Master Advanced Strictness: noUncheckedIndexedAccess & exactOptionalPropertyTypes through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_8_3",
        "lessons": [
          {
            "id": "ts_8.4",
            "skillId": "ts_skill_8_4",
            "moduleId": "ts_unit_08",
            "courseId": "typescript",
            "title": "Advanced Strictness: noUncheckedIndexedAccess & exactOptionalPropertyTypes",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_8_5",
        "unitId": "ts_unit_08",
        "title": "Project References, Build Systems & Composite Projects",
        "slug": "project_references_builds",
        "description": "Master Project References, Build Systems & Composite Projects through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_8_4",
        "lessons": [
          {
            "id": "ts_8.5",
            "skillId": "ts_skill_8_5",
            "moduleId": "ts_unit_08",
            "courseId": "typescript",
            "title": "Project References, Build Systems & Composite Projects",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_08",
      "unitId": "ts_unit_08",
      "title": "Modules, Declaration Files & Strict Compiler Tooling Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Modules, Declaration Files & Strict Compiler Tooling.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_09",
    "courseId": "typescript",
    "unitNumber": 9,
    "title": "Unit 9: Error Handling, Zod Validation & Typed Testing",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Error Handling, Zod Validation & Typed Testing.",
    "themeColor": "#3178C6",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "ts_skill_9_1",
        "unitId": "ts_unit_09",
        "title": "Result<T, E> Pattern vs Thrown unknown Errors",
        "slug": "result_pattern_errors",
        "description": "Master Result<T, E> Pattern vs Thrown unknown Errors through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "ts_skill_8_5",
        "lessons": [
          {
            "id": "ts_9.1",
            "skillId": "ts_skill_9_1",
            "moduleId": "ts_unit_09",
            "courseId": "typescript",
            "title": "Result<T, E> Pattern vs Thrown unknown Errors",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_9_2",
        "unitId": "ts_unit_09",
        "title": "Runtime Schema Validation & Zod Type Inference",
        "slug": "zod_runtime_validation",
        "description": "Master Runtime Schema Validation & Zod Type Inference through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "ts_skill_9_1",
        "lessons": [
          {
            "id": "ts_9.2",
            "skillId": "ts_skill_9_2",
            "moduleId": "ts_unit_09",
            "courseId": "typescript",
            "title": "Runtime Schema Validation & Zod Type Inference",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_9_3",
        "unitId": "ts_unit_09",
        "title": "Parsing Untrusted JSON & API Boundaries",
        "slug": "parsing_api_boundaries",
        "description": "Master Parsing Untrusted JSON & API Boundaries through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_9_2",
        "lessons": [
          {
            "id": "ts_9.3",
            "skillId": "ts_skill_9_3",
            "moduleId": "ts_unit_09",
            "courseId": "typescript",
            "title": "Parsing Untrusted JSON & API Boundaries",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_9_4",
        "unitId": "ts_unit_09",
        "title": "Typed Unit Testing & Type-Level Assertions",
        "slug": "typed_testing_vitest",
        "description": "Master Typed Unit Testing & Type-Level Assertions through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "ts_skill_9_3",
        "lessons": [
          {
            "id": "ts_9.4",
            "skillId": "ts_skill_9_4",
            "moduleId": "ts_unit_09",
            "courseId": "typescript",
            "title": "Typed Unit Testing & Type-Level Assertions",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_9_5",
        "unitId": "ts_unit_09",
        "title": "Debugging Complex TypeScript Compiler Errors",
        "slug": "debugging_ts_errors",
        "description": "Master Debugging Complex TypeScript Compiler Errors through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "ts_skill_9_4",
        "lessons": [
          {
            "id": "ts_9.5",
            "skillId": "ts_skill_9_5",
            "moduleId": "ts_unit_09",
            "courseId": "typescript",
            "title": "Debugging Complex TypeScript Compiler Errors",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_09",
      "unitId": "ts_unit_09",
      "title": "Error Handling, Zod Validation & Typed Testing Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Error Handling, Zod Validation & Typed Testing.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_10",
    "courseId": "typescript",
    "unitNumber": 10,
    "title": "Unit 10: Frontend TypeScript: React Components, Hooks & Events",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Frontend TypeScript: React Components, Hooks & Events.",
    "themeColor": "#6366F1",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "ts_skill_10_1",
        "unitId": "ts_unit_10",
        "title": "Typed React Props, Children & Component Variants",
        "slug": "react_typed_props",
        "description": "Master Typed React Props, Children & Component Variants through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_9_5",
        "lessons": [
          {
            "id": "ts_10.1",
            "skillId": "ts_skill_10_1",
            "moduleId": "ts_unit_10",
            "courseId": "typescript",
            "title": "Typed React Props, Children & Component Variants",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_10_2",
        "unitId": "ts_unit_10",
        "title": "Typed Hooks: useState, useReducer & useRef",
        "slug": "react_typed_hooks",
        "description": "Master Typed Hooks: useState, useReducer & useRef through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_10_1",
        "lessons": [
          {
            "id": "ts_10.2",
            "skillId": "ts_skill_10_2",
            "moduleId": "ts_unit_10",
            "courseId": "typescript",
            "title": "Typed Hooks: useState, useReducer & useRef",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_10_3",
        "unitId": "ts_unit_10",
        "title": "Typed DOM & Form Events in React",
        "slug": "react_typed_events",
        "description": "Master Typed DOM & Form Events in React through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_10_2",
        "lessons": [
          {
            "id": "ts_10.3",
            "skillId": "ts_skill_10_3",
            "moduleId": "ts_unit_10",
            "courseId": "typescript",
            "title": "Typed DOM & Form Events in React",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_10_4",
        "unitId": "ts_unit_10",
        "title": "Typed Context & Custom Hooks",
        "slug": "react_typed_context_hooks",
        "description": "Master Typed Context & Custom Hooks through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_10_3",
        "lessons": [
          {
            "id": "ts_10.4",
            "skillId": "ts_skill_10_4",
            "moduleId": "ts_unit_10",
            "courseId": "typescript",
            "title": "Typed Context & Custom Hooks",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_10_5",
        "unitId": "ts_unit_10",
        "title": "Generic & Polymorphic React Components",
        "slug": "react_generic_components",
        "description": "Master Generic & Polymorphic React Components through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_10_4",
        "lessons": [
          {
            "id": "ts_10.5",
            "skillId": "ts_skill_10_5",
            "moduleId": "ts_unit_10",
            "courseId": "typescript",
            "title": "Generic & Polymorphic React Components",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_10",
      "unitId": "ts_unit_10",
      "title": "Frontend TypeScript: React Components, Hooks & Events Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Frontend TypeScript: React Components, Hooks & Events.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_11",
    "courseId": "typescript",
    "unitNumber": 11,
    "title": "Unit 11: Frontend TypeScript: APIs, Forms & Next.js",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Frontend TypeScript: APIs, Forms & Next.js.",
    "themeColor": "#06B6D4",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "ts_skill_11_1",
        "unitId": "ts_unit_11",
        "title": "Typed API Response Contracts & Fetch Wrappers",
        "slug": "typed_api_fetch",
        "description": "Master Typed API Response Contracts & Fetch Wrappers through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_10_5",
        "lessons": [
          {
            "id": "ts_11.1",
            "skillId": "ts_skill_11_1",
            "moduleId": "ts_unit_11",
            "courseId": "typescript",
            "title": "Typed API Response Contracts & Fetch Wrappers",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_11_2",
        "unitId": "ts_unit_11",
        "title": "Typed Form State & Field-Level Validation",
        "slug": "typed_form_validation",
        "description": "Master Typed Form State & Field-Level Validation through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_11_1",
        "lessons": [
          {
            "id": "ts_11.2",
            "skillId": "ts_skill_11_2",
            "moduleId": "ts_unit_11",
            "courseId": "typescript",
            "title": "Typed Form State & Field-Level Validation",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_11_3",
        "unitId": "ts_unit_11",
        "title": "Typed State Management & Immutable Stores",
        "slug": "typed_state_management",
        "description": "Master Typed State Management & Immutable Stores through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_11_2",
        "lessons": [
          {
            "id": "ts_11.3",
            "skillId": "ts_skill_11_3",
            "moduleId": "ts_unit_11",
            "courseId": "typescript",
            "title": "Typed State Management & Immutable Stores",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_11_4",
        "unitId": "ts_unit_11",
        "title": "Next.js with TypeScript: Params, Metadata & Server Actions",
        "slug": "nextjs_typescript",
        "description": "Master Next.js with TypeScript: Params, Metadata & Server Actions through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_11_3",
        "lessons": [
          {
            "id": "ts_11.4",
            "skillId": "ts_skill_11_4",
            "moduleId": "ts_unit_11",
            "courseId": "typescript",
            "title": "Next.js with TypeScript: Params, Metadata & Server Actions",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_11_5",
        "unitId": "ts_unit_11",
        "title": "Component Library Architecture & Strict Prop APIs",
        "slug": "component_library_ts",
        "description": "Master Component Library Architecture & Strict Prop APIs through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "ts_skill_11_4",
        "lessons": [
          {
            "id": "ts_11.5",
            "skillId": "ts_skill_11_5",
            "moduleId": "ts_unit_11",
            "courseId": "typescript",
            "title": "Component Library Architecture & Strict Prop APIs",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_11",
      "unitId": "ts_unit_11",
      "title": "Frontend TypeScript: APIs, Forms & Next.js Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Frontend TypeScript: APIs, Forms & Next.js.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_12",
    "courseId": "typescript",
    "unitNumber": 12,
    "title": "Unit 12: Backend TypeScript: Node.js, Express & Auth",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Backend TypeScript: Node.js, Express & Auth.",
    "themeColor": "#8B5CF6",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "ts_skill_12_1",
        "unitId": "ts_unit_12",
        "title": "Typed Node.js Config, Env & Process Boundaries",
        "slug": "nodejs_typed_config",
        "description": "Master Typed Node.js Config, Env & Process Boundaries through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_11_5",
        "lessons": [
          {
            "id": "ts_12.1",
            "skillId": "ts_skill_12_1",
            "moduleId": "ts_unit_12",
            "courseId": "typescript",
            "title": "Typed Node.js Config, Env & Process Boundaries",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_12_2",
        "unitId": "ts_unit_12",
        "title": "Typed Express Handlers, Params & Request Bodies",
        "slug": "express_typed_handlers",
        "description": "Master Typed Express Handlers, Params & Request Bodies through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_12_1",
        "lessons": [
          {
            "id": "ts_12.2",
            "skillId": "ts_skill_12_2",
            "moduleId": "ts_unit_12",
            "courseId": "typescript",
            "title": "Typed Express Handlers, Params & Request Bodies",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_12_3",
        "unitId": "ts_unit_12",
        "title": "Typed Auth Middleware, JWT Claims & RBAC",
        "slug": "typed_auth_rbac",
        "description": "Master Typed Auth Middleware, JWT Claims & RBAC through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_12_2",
        "lessons": [
          {
            "id": "ts_12.3",
            "skillId": "ts_skill_12_3",
            "moduleId": "ts_unit_12",
            "courseId": "typescript",
            "title": "Typed Auth Middleware, JWT Claims & RBAC",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_12_4",
        "unitId": "ts_unit_12",
        "title": "Typed Validation Middleware & Request Context",
        "slug": "typed_validation_middleware",
        "description": "Master Typed Validation Middleware & Request Context through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_12_3",
        "lessons": [
          {
            "id": "ts_12.4",
            "skillId": "ts_skill_12_4",
            "moduleId": "ts_unit_12",
            "courseId": "typescript",
            "title": "Typed Validation Middleware & Request Context",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_12_5",
        "unitId": "ts_unit_12",
        "title": "Typed Backend Error Hierarchy & HTTP Mapping",
        "slug": "typed_backend_errors",
        "description": "Master Typed Backend Error Hierarchy & HTTP Mapping through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_12_4",
        "lessons": [
          {
            "id": "ts_12.5",
            "skillId": "ts_skill_12_5",
            "moduleId": "ts_unit_12",
            "courseId": "typescript",
            "title": "Typed Backend Error Hierarchy & HTTP Mapping",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_12",
      "unitId": "ts_unit_12",
      "title": "Backend TypeScript: Node.js, Express & Auth Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Backend TypeScript: Node.js, Express & Auth.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_13",
    "courseId": "typescript",
    "unitNumber": 13,
    "title": "Unit 13: Backend TypeScript: Databases, PostgreSQL & Prisma",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Backend TypeScript: Databases, PostgreSQL & Prisma.",
    "themeColor": "#10B981",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "ts_skill_13_1",
        "unitId": "ts_unit_13",
        "title": "Typed SQL Queries & Row Mapping",
        "slug": "typed_sql_queries",
        "description": "Master Typed SQL Queries & Row Mapping through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "ts_skill_12_5",
        "lessons": [
          {
            "id": "ts_13.1",
            "skillId": "ts_skill_13_1",
            "moduleId": "ts_unit_13",
            "courseId": "typescript",
            "title": "Typed SQL Queries & Row Mapping",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_13_2",
        "unitId": "ts_unit_13",
        "title": "Prisma ORM & Generated Type Safety",
        "slug": "prisma_orm_types",
        "description": "Master Prisma ORM & Generated Type Safety through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "ts_skill_13_1",
        "lessons": [
          {
            "id": "ts_13.2",
            "skillId": "ts_skill_13_2",
            "moduleId": "ts_unit_13",
            "courseId": "typescript",
            "title": "Prisma ORM & Generated Type Safety",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_13_3",
        "unitId": "ts_unit_13",
        "title": "Typed Repository Pattern & Pagination",
        "slug": "typed_repository_pagination",
        "description": "Master Typed Repository Pattern & Pagination through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "ts_skill_13_2",
        "lessons": [
          {
            "id": "ts_13.3",
            "skillId": "ts_skill_13_3",
            "moduleId": "ts_unit_13",
            "courseId": "typescript",
            "title": "Typed Repository Pattern & Pagination",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_13_4",
        "unitId": "ts_unit_13",
        "title": "Transactional Typing & Concurrency Safety",
        "slug": "typed_transactions",
        "description": "Master Transactional Typing & Concurrency Safety through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "ts_skill_13_3",
        "lessons": [
          {
            "id": "ts_13.4",
            "skillId": "ts_skill_13_4",
            "moduleId": "ts_unit_13",
            "courseId": "typescript",
            "title": "Transactional Typing & Concurrency Safety",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_13_5",
        "unitId": "ts_unit_13",
        "title": "Typed Migrations & Zero-Downtime Schema Evolution",
        "slug": "typed_migrations",
        "description": "Master Typed Migrations & Zero-Downtime Schema Evolution through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "ts_skill_13_4",
        "lessons": [
          {
            "id": "ts_13.5",
            "skillId": "ts_skill_13_5",
            "moduleId": "ts_unit_13",
            "courseId": "typescript",
            "title": "Typed Migrations & Zero-Downtime Schema Evolution",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_13",
      "unitId": "ts_unit_13",
      "title": "Backend TypeScript: Databases, PostgreSQL & Prisma Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Backend TypeScript: Databases, PostgreSQL & Prisma.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_14",
    "courseId": "typescript",
    "unitNumber": 14,
    "title": "Unit 14: Monorepos, Shared Contracts & OpenAPI",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Monorepos, Shared Contracts & OpenAPI.",
    "themeColor": "#F59E0B",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "ts_skill_14_1",
        "unitId": "ts_unit_14",
        "title": "Monorepo Shared Types & Package Boundaries",
        "slug": "monorepo_shared_types",
        "description": "Master Monorepo Shared Types & Package Boundaries through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_13_5",
        "lessons": [
          {
            "id": "ts_14.1",
            "skillId": "ts_skill_14_1",
            "moduleId": "ts_unit_14",
            "courseId": "typescript",
            "title": "Monorepo Shared Types & Package Boundaries",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_14_2",
        "unitId": "ts_unit_14",
        "title": "Designing Typed API Contracts & Endpoints",
        "slug": "typed_api_contracts",
        "description": "Master Designing Typed API Contracts & Endpoints through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_14_1",
        "lessons": [
          {
            "id": "ts_14.2",
            "skillId": "ts_skill_14_2",
            "moduleId": "ts_unit_14",
            "courseId": "typescript",
            "title": "Designing Typed API Contracts & Endpoints",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "ts_skill_14_3",
        "unitId": "ts_unit_14",
        "title": "OpenAPI Codegen & Schema-First Clients",
        "slug": "openapi_codegen",
        "description": "Master OpenAPI Codegen & Schema-First Clients through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_14_2",
        "lessons": [
          {
            "id": "ts_14.3",
            "skillId": "ts_skill_14_3",
            "moduleId": "ts_unit_14",
            "courseId": "typescript",
            "title": "OpenAPI Codegen & Schema-First Clients",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_14_4",
        "unitId": "ts_unit_14",
        "title": "End-to-End Type Safety (tRPC-Style Routers)",
        "slug": "e2e_trpc_routers",
        "description": "Master End-to-End Type Safety (tRPC-Style Routers) through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_14_3",
        "lessons": [
          {
            "id": "ts_14.4",
            "skillId": "ts_skill_14_4",
            "moduleId": "ts_unit_14",
            "courseId": "typescript",
            "title": "End-to-End Type Safety (tRPC-Style Routers)",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_14_5",
        "unitId": "ts_unit_14",
        "title": "API Contract Versioning & Deprecation Strategies",
        "slug": "contract_versioning",
        "description": "Master API Contract Versioning & Deprecation Strategies through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "ts_skill_14_4",
        "lessons": [
          {
            "id": "ts_14.5",
            "skillId": "ts_skill_14_5",
            "moduleId": "ts_unit_14",
            "courseId": "typescript",
            "title": "API Contract Versioning & Deprecation Strategies",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_14",
      "unitId": "ts_unit_14",
      "title": "Monorepos, Shared Contracts & OpenAPI Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Monorepos, Shared Contracts & OpenAPI.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_15",
    "courseId": "typescript",
    "unitNumber": 15,
    "title": "Unit 15: Refactoring Legacy JS & Advanced Compiler Mastery",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Refactoring Legacy JS & Advanced Compiler Mastery.",
    "themeColor": "#14B8A6",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "ts_skill_15_1",
        "unitId": "ts_unit_15",
        "title": "Incremental JS-to-TS Migration Strategy",
        "slug": "js_to_ts_migration",
        "description": "Master Incremental JS-to-TS Migration Strategy through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_14_5",
        "lessons": [
          {
            "id": "ts_15.1",
            "skillId": "ts_skill_15_1",
            "moduleId": "ts_unit_15",
            "courseId": "typescript",
            "title": "Incremental JS-to-TS Migration Strategy",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_15_2",
        "unitId": "ts_unit_15",
        "title": "Designing Generic Utility Libraries",
        "slug": "generic_utility_libraries",
        "description": "Master Designing Generic Utility Libraries through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "ts_skill_15_1",
        "lessons": [
          {
            "id": "ts_15.2",
            "skillId": "ts_skill_15_2",
            "moduleId": "ts_unit_15",
            "courseId": "typescript",
            "title": "Designing Generic Utility Libraries",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "ts_skill_15_3",
        "unitId": "ts_unit_15",
        "title": "Building Reusable Utility Types (DeepReadonly, Branded)",
        "slug": "reusable_utility_types",
        "description": "Master Building Reusable Utility Types (DeepReadonly, Branded) through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_15_2",
        "lessons": [
          {
            "id": "ts_15.3",
            "skillId": "ts_skill_15_3",
            "moduleId": "ts_unit_15",
            "courseId": "typescript",
            "title": "Building Reusable Utility Types (DeepReadonly, Branded)",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_15_4",
        "unitId": "ts_unit_15",
        "title": "Compiler Performance & Type-Checking Speed",
        "slug": "ts_compiler_performance",
        "description": "Master Compiler Performance & Type-Checking Speed through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_15_3",
        "lessons": [
          {
            "id": "ts_15.4",
            "skillId": "ts_skill_15_4",
            "moduleId": "ts_unit_15",
            "courseId": "typescript",
            "title": "Compiler Performance & Type-Checking Speed",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "ts_skill_15_5",
        "unitId": "ts_unit_15",
        "title": "Refactoring Poorly Typed Code (Capstone Drill)",
        "slug": "refactoring_poorly_typed_code",
        "description": "Master Refactoring Poorly Typed Code (Capstone Drill) through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "ts_skill_15_4",
        "lessons": [
          {
            "id": "ts_15.5",
            "skillId": "ts_skill_15_5",
            "moduleId": "ts_unit_15",
            "courseId": "typescript",
            "title": "Refactoring Poorly Typed Code (Capstone Drill)",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_15",
      "unitId": "ts_unit_15",
      "title": "Refactoring Legacy JS & Advanced Compiler Mastery Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Refactoring Legacy JS & Advanced Compiler Mastery.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "ts_unit_16",
    "courseId": "typescript",
    "unitNumber": 16,
    "title": "Unit 16: Production Type-Safe Architecture, CI/CD & Security",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive strict-mode mastery of Production Type-Safe Architecture, CI/CD & Security.",
    "themeColor": "#EC4899",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "ts_skill_16_1",
        "unitId": "ts_unit_16",
        "title": "Clean Architecture & Ports/Adapters in TypeScript",
        "slug": "clean_architecture_ts",
        "description": "Master Clean Architecture & Ports/Adapters in TypeScript through 16 strict TypeScript exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "ts_skill_15_5",
        "lessons": [
          {
            "id": "ts_16.1",
            "skillId": "ts_skill_16_1",
            "moduleId": "ts_unit_16",
            "courseId": "typescript",
            "title": "Clean Architecture & Ports/Adapters in TypeScript",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "ts_skill_16_2",
        "unitId": "ts_unit_16",
        "title": "CI/CD Quality Gates: tsc, Lint, Test & Build",
        "slug": "ts_cicd_gates",
        "description": "Master CI/CD Quality Gates: tsc, Lint, Test & Build through 16 strict TypeScript exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "ts_skill_16_1",
        "lessons": [
          {
            "id": "ts_16.2",
            "skillId": "ts_skill_16_2",
            "moduleId": "ts_unit_16",
            "courseId": "typescript",
            "title": "CI/CD Quality Gates: tsc, Lint, Test & Build",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "ts_skill_16_3",
        "unitId": "ts_unit_16",
        "title": "Type-Safe Security Boundaries (XSS, CSRF, Injection)",
        "slug": "ts_security_boundaries",
        "description": "Master Type-Safe Security Boundaries (XSS, CSRF, Injection) through 16 strict TypeScript exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "ts_skill_16_2",
        "lessons": [
          {
            "id": "ts_16.3",
            "skillId": "ts_skill_16_3",
            "moduleId": "ts_unit_16",
            "courseId": "typescript",
            "title": "Type-Safe Security Boundaries (XSS, CSRF, Injection)",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "ts_skill_16_4",
        "unitId": "ts_unit_16",
        "title": "Structured Observability & Production Debugging in TS",
        "slug": "ts_observability_debugging",
        "description": "Master Structured Observability & Production Debugging in TS through 16 strict TypeScript exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "ts_skill_16_3",
        "lessons": [
          {
            "id": "ts_16.4",
            "skillId": "ts_skill_16_4",
            "moduleId": "ts_unit_16",
            "courseId": "typescript",
            "title": "Structured Observability & Production Debugging in TS",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "ts_skill_16_5",
        "unitId": "ts_unit_16",
        "title": "Full-Stack TypeScript SaaS Architecture Review",
        "slug": "fullstack_ts_saas_review",
        "description": "Master Full-Stack TypeScript SaaS Architecture Review through 16 strict TypeScript exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "ts_skill_16_4",
        "lessons": [
          {
            "id": "ts_16.5",
            "skillId": "ts_skill_16_5",
            "moduleId": "ts_unit_16",
            "courseId": "typescript",
            "title": "Full-Stack TypeScript SaaS Architecture Review",
            "order": 5,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_ts_unit_16",
      "unitId": "ts_unit_16",
      "title": "Production Type-Safe Architecture, CI/CD & Security Checkpoint",
      "description": "Demonstrate mastery of all TypeScript concepts in Production Type-Safe Architecture, CI/CD & Security.",
      "status": "locked",
      "xpReward": 120
    }
  }
]
};
