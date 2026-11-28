import { LearningCourse } from '../../types';

export const CPP_COURSE: LearningCourse = {
  id: 'cpp',
  title: 'C++ Systems & Competitive Programming',
  slug: 'cpp',
  icon: 'Cpu',
  description: 'Complete 18-stage, 24-unit C++20 curriculum from pointers, RAII, templates, and Modern C++ to Data Structures, Systems Programming, and a full Competitive Programming track.',
  pathType: 'career_track',
  units: [
  {
    "id": "cpp_unit_01",
    "courseId": "cpp",
    "unitNumber": 1,
    "title": "Unit 1: C++ Foundations, Compilation & Core Syntax",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of C++ Foundations, Compilation & Core Syntax.",
    "themeColor": "#00599C",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "cpp_skill_1_1",
        "unitId": "cpp_unit_01",
        "title": "C++ Compilation Pipeline: Preprocessor, Compiler & Linker",
        "slug": "cpp_compilation_pipeline",
        "description": "Master C++ Compilation Pipeline: Preprocessor, Compiler & Linker through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "unlocked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "lessons": [
          {
            "id": "cpp_1.1",
            "skillId": "cpp_skill_1_1",
            "moduleId": "cpp_unit_01",
            "courseId": "cpp",
            "title": "C++ Compilation Pipeline: Preprocessor, Compiler & Linker",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_1_2",
        "unitId": "cpp_unit_01",
        "title": "Variables, Primitive Types, sizeof & Overflow",
        "slug": "cpp_variables_types",
        "description": "Master Variables, Primitive Types, sizeof & Overflow through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_1_1",
        "lessons": [
          {
            "id": "cpp_1.2",
            "skillId": "cpp_skill_1_2",
            "moduleId": "cpp_unit_01",
            "courseId": "cpp",
            "title": "Variables, Primitive Types, sizeof & Overflow",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_1_3",
        "unitId": "cpp_unit_01",
        "title": "Operators, Conversions & static_cast",
        "slug": "cpp_operators_casts",
        "description": "Master Operators, Conversions & static_cast through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_1_2",
        "lessons": [
          {
            "id": "cpp_1.3",
            "skillId": "cpp_skill_1_3",
            "moduleId": "cpp_unit_01",
            "courseId": "cpp",
            "title": "Operators, Conversions & static_cast",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_1_4",
        "unitId": "cpp_unit_01",
        "title": "Standard I/O (cin, cout, getline) & Formatting",
        "slug": "cpp_io_streams",
        "description": "Master Standard I/O (cin, cout, getline) & Formatting through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_1_3",
        "lessons": [
          {
            "id": "cpp_1.4",
            "skillId": "cpp_skill_1_4",
            "moduleId": "cpp_unit_01",
            "courseId": "cpp",
            "title": "Standard I/O (cin, cout, getline) & Formatting",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_1_5",
        "unitId": "cpp_unit_01",
        "title": "Comments, Warnings (-Wall -Wextra) & Debugging",
        "slug": "cpp_warnings_debugging",
        "description": "Master Comments, Warnings (-Wall -Wextra) & Debugging through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_1_4",
        "lessons": [
          {
            "id": "cpp_1.5",
            "skillId": "cpp_skill_1_5",
            "moduleId": "cpp_unit_01",
            "courseId": "cpp",
            "title": "Comments, Warnings (-Wall -Wextra) & Debugging",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_01",
      "unitId": "cpp_unit_01",
      "title": "C++ Foundations, Compilation & Core Syntax Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in C++ Foundations, Compilation & Core Syntax.",
      "status": "unlocked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_02",
    "courseId": "cpp",
    "unitNumber": 2,
    "title": "Unit 2: Control Flow, Loops & Pattern Algorithms",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Control Flow, Loops & Pattern Algorithms.",
    "themeColor": "#4F46E5",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "cpp_skill_2_1",
        "unitId": "cpp_unit_02",
        "title": "Conditionals, Short-Circuiting & Ternary",
        "slug": "cpp_conditionals",
        "description": "Master Conditionals, Short-Circuiting & Ternary through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_1_5",
        "lessons": [
          {
            "id": "cpp_2.1",
            "skillId": "cpp_skill_2_1",
            "moduleId": "cpp_unit_02",
            "courseId": "cpp",
            "title": "Conditionals, Short-Circuiting & Ternary",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_2_2",
        "unitId": "cpp_unit_02",
        "title": "Switch Statements & Fallthrough",
        "slug": "cpp_switch",
        "description": "Master Switch Statements & Fallthrough through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_2_1",
        "lessons": [
          {
            "id": "cpp_2.2",
            "skillId": "cpp_skill_2_2",
            "moduleId": "cpp_unit_02",
            "courseId": "cpp",
            "title": "Switch Statements & Fallthrough",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_2_3",
        "unitId": "cpp_unit_02",
        "title": "for, while, do-while & Range-Based for",
        "slug": "cpp_loops",
        "description": "Master for, while, do-while & Range-Based for through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_2_2",
        "lessons": [
          {
            "id": "cpp_2.3",
            "skillId": "cpp_skill_2_3",
            "moduleId": "cpp_unit_02",
            "courseId": "cpp",
            "title": "for, while, do-while & Range-Based for",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_2_4",
        "unitId": "cpp_unit_02",
        "title": "break, continue & Loop Invariants",
        "slug": "cpp_break_continue",
        "description": "Master break, continue & Loop Invariants through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_2_3",
        "lessons": [
          {
            "id": "cpp_2.4",
            "skillId": "cpp_skill_2_4",
            "moduleId": "cpp_unit_02",
            "courseId": "cpp",
            "title": "break, continue & Loop Invariants",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_2_5",
        "unitId": "cpp_unit_02",
        "title": "Nested Loops & Pattern Algorithms",
        "slug": "cpp_nested_loops_patterns",
        "description": "Master Nested Loops & Pattern Algorithms through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_2_4",
        "lessons": [
          {
            "id": "cpp_2.5",
            "skillId": "cpp_skill_2_5",
            "moduleId": "cpp_unit_02",
            "courseId": "cpp",
            "title": "Nested Loops & Pattern Algorithms",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_02",
      "unitId": "cpp_unit_02",
      "title": "Control Flow, Loops & Pattern Algorithms Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Control Flow, Loops & Pattern Algorithms.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_03",
    "courseId": "cpp",
    "unitNumber": 3,
    "title": "Unit 3: Functions, References, Overloading & Recursion",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Functions, References, Overloading & Recursion.",
    "themeColor": "#0891B2",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "cpp_skill_3_1",
        "unitId": "cpp_unit_03",
        "title": "Declarations, Definitions & Pass-by-Reference",
        "slug": "cpp_functions_refs",
        "description": "Master Declarations, Definitions & Pass-by-Reference through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_2_5",
        "lessons": [
          {
            "id": "cpp_3.1",
            "skillId": "cpp_skill_3_1",
            "moduleId": "cpp_unit_03",
            "courseId": "cpp",
            "title": "Declarations, Definitions & Pass-by-Reference",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_3_2",
        "unitId": "cpp_unit_03",
        "title": "Function Overloading & Default Arguments",
        "slug": "cpp_overloading_defaults",
        "description": "Master Function Overloading & Default Arguments through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_3_1",
        "lessons": [
          {
            "id": "cpp_3.2",
            "skillId": "cpp_skill_3_2",
            "moduleId": "cpp_unit_03",
            "courseId": "cpp",
            "title": "Function Overloading & Default Arguments",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_3_3",
        "unitId": "cpp_unit_03",
        "title": "Recursion & Stack Frames",
        "slug": "cpp_recursion",
        "description": "Master Recursion & Stack Frames through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_3_2",
        "lessons": [
          {
            "id": "cpp_3.3",
            "skillId": "cpp_skill_3_3",
            "moduleId": "cpp_unit_03",
            "courseId": "cpp",
            "title": "Recursion & Stack Frames",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_3_4",
        "unitId": "cpp_unit_03",
        "title": "inline Functions & ODR (One Definition Rule)",
        "slug": "cpp_inline_odr",
        "description": "Master inline Functions & ODR (One Definition Rule) through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_3_3",
        "lessons": [
          {
            "id": "cpp_3.4",
            "skillId": "cpp_skill_3_4",
            "moduleId": "cpp_unit_03",
            "courseId": "cpp",
            "title": "inline Functions & ODR (One Definition Rule)",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_3_5",
        "unitId": "cpp_unit_03",
        "title": "Function Pointers & std::function",
        "slug": "cpp_function_pointers",
        "description": "Master Function Pointers & std::function through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_3_4",
        "lessons": [
          {
            "id": "cpp_3.5",
            "skillId": "cpp_skill_3_5",
            "moduleId": "cpp_unit_03",
            "courseId": "cpp",
            "title": "Function Pointers & std::function",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_03",
      "unitId": "cpp_unit_03",
      "title": "Functions, References, Overloading & Recursion Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Functions, References, Overloading & Recursion.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_04",
    "courseId": "cpp",
    "unitNumber": 4,
    "title": "Unit 4: Arrays, std::array & std::string",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Arrays, std::array & std::string.",
    "themeColor": "#7C3AED",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "cpp_skill_4_1",
        "unitId": "cpp_unit_04",
        "title": "C-Style Arrays vs std::array",
        "slug": "cpp_arrays_std_array",
        "description": "Master C-Style Arrays vs std::array through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_3_5",
        "lessons": [
          {
            "id": "cpp_4.1",
            "skillId": "cpp_skill_4_1",
            "moduleId": "cpp_unit_04",
            "courseId": "cpp",
            "title": "C-Style Arrays vs std::array",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_4_2",
        "unitId": "cpp_unit_04",
        "title": "Multidimensional Arrays & Row-Major Cache Locality",
        "slug": "cpp_2d_arrays_cache",
        "description": "Master Multidimensional Arrays & Row-Major Cache Locality through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_4_1",
        "lessons": [
          {
            "id": "cpp_4.2",
            "skillId": "cpp_skill_4_2",
            "moduleId": "cpp_unit_04",
            "courseId": "cpp",
            "title": "Multidimensional Arrays & Row-Major Cache Locality",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_4_3",
        "unitId": "cpp_unit_04",
        "title": "C-Strings vs std::string & SSO",
        "slug": "cpp_cstrings_std_string",
        "description": "Master C-Strings vs std::string & SSO through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_4_2",
        "lessons": [
          {
            "id": "cpp_4.3",
            "skillId": "cpp_skill_4_3",
            "moduleId": "cpp_unit_04",
            "courseId": "cpp",
            "title": "C-Strings vs std::string & SSO",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_4_4",
        "unitId": "cpp_unit_04",
        "title": "String Manipulation & Parsing",
        "slug": "cpp_string_manipulation",
        "description": "Master String Manipulation & Parsing through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_4_3",
        "lessons": [
          {
            "id": "cpp_4.4",
            "skillId": "cpp_skill_4_4",
            "moduleId": "cpp_unit_04",
            "courseId": "cpp",
            "title": "String Manipulation & Parsing",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_4_5",
        "unitId": "cpp_unit_04",
        "title": "Searching & Sorting with <algorithm>",
        "slug": "cpp_searching_sorting",
        "description": "Master Searching & Sorting with <algorithm> through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_4_4",
        "lessons": [
          {
            "id": "cpp_4.5",
            "skillId": "cpp_skill_4_5",
            "moduleId": "cpp_unit_04",
            "courseId": "cpp",
            "title": "Searching & Sorting with <algorithm>",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_04",
      "unitId": "cpp_unit_04",
      "title": "Arrays, std::array & std::string Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Arrays, std::array & std::string.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_05",
    "courseId": "cpp",
    "unitNumber": 5,
    "title": "Unit 5: Pointers, References, Stack vs Heap & Undefined Behavior",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Pointers, References, Stack vs Heap & Undefined Behavior.",
    "themeColor": "#059669",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "cpp_skill_5_1",
        "unitId": "cpp_unit_05",
        "title": "Memory Addresses, Pointers & Dereferencing",
        "slug": "cpp_pointers_addresses",
        "description": "Master Memory Addresses, Pointers & Dereferencing through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_4_5",
        "lessons": [
          {
            "id": "cpp_5.1",
            "skillId": "cpp_skill_5_1",
            "moduleId": "cpp_unit_05",
            "courseId": "cpp",
            "title": "Memory Addresses, Pointers & Dereferencing",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_5_2",
        "unitId": "cpp_unit_05",
        "title": "Pointer Arithmetic & Contiguous Buffers",
        "slug": "cpp_pointer_arithmetic",
        "description": "Master Pointer Arithmetic & Contiguous Buffers through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_5_1",
        "lessons": [
          {
            "id": "cpp_5.2",
            "skillId": "cpp_skill_5_2",
            "moduleId": "cpp_unit_05",
            "courseId": "cpp",
            "title": "Pointer Arithmetic & Contiguous Buffers",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_5_3",
        "unitId": "cpp_unit_05",
        "title": "References vs Pointers",
        "slug": "cpp_references_vs_pointers",
        "description": "Master References vs Pointers through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_5_2",
        "lessons": [
          {
            "id": "cpp_5.3",
            "skillId": "cpp_skill_5_3",
            "moduleId": "cpp_unit_05",
            "courseId": "cpp",
            "title": "References vs Pointers",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_5_4",
        "unitId": "cpp_unit_05",
        "title": "Stack vs Heap & Dynamic Allocation (new/delete)",
        "slug": "cpp_stack_heap_new_delete",
        "description": "Master Stack vs Heap & Dynamic Allocation (new/delete) through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_5_3",
        "lessons": [
          {
            "id": "cpp_5.4",
            "skillId": "cpp_skill_5_4",
            "moduleId": "cpp_unit_05",
            "courseId": "cpp",
            "title": "Stack vs Heap & Dynamic Allocation (new/delete)",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_5_5",
        "unitId": "cpp_unit_05",
        "title": "Memory Leaks, Dangling Pointers & Undefined Behavior",
        "slug": "cpp_leaks_dangling_ub",
        "description": "Master Memory Leaks, Dangling Pointers & Undefined Behavior through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_5_4",
        "lessons": [
          {
            "id": "cpp_5.5",
            "skillId": "cpp_skill_5_5",
            "moduleId": "cpp_unit_05",
            "courseId": "cpp",
            "title": "Memory Leaks, Dangling Pointers & Undefined Behavior",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_05",
      "unitId": "cpp_unit_05",
      "title": "Pointers, References, Stack vs Heap & Undefined Behavior Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Pointers, References, Stack vs Heap & Undefined Behavior.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_06",
    "courseId": "cpp",
    "unitNumber": 6,
    "title": "Unit 6: RAII, Ownership & Smart Pointers",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of RAII, Ownership & Smart Pointers.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "cpp_skill_6_1",
        "unitId": "cpp_unit_06",
        "title": "RAII (Resource Acquisition Is Initialization)",
        "slug": "cpp_raii",
        "description": "Master RAII (Resource Acquisition Is Initialization) through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_5_5",
        "lessons": [
          {
            "id": "cpp_6.1",
            "skillId": "cpp_skill_6_1",
            "moduleId": "cpp_unit_06",
            "courseId": "cpp",
            "title": "RAII (Resource Acquisition Is Initialization)",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_6_2",
        "unitId": "cpp_unit_06",
        "title": "std::unique_ptr & Exclusive Ownership",
        "slug": "cpp_unique_ptr",
        "description": "Master std::unique_ptr & Exclusive Ownership through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_6_1",
        "lessons": [
          {
            "id": "cpp_6.2",
            "skillId": "cpp_skill_6_2",
            "moduleId": "cpp_unit_06",
            "courseId": "cpp",
            "title": "std::unique_ptr & Exclusive Ownership",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_6_3",
        "unitId": "cpp_unit_06",
        "title": "std::shared_ptr & Reference Counting",
        "slug": "cpp_shared_ptr",
        "description": "Master std::shared_ptr & Reference Counting through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_6_2",
        "lessons": [
          {
            "id": "cpp_6.3",
            "skillId": "cpp_skill_6_3",
            "moduleId": "cpp_unit_06",
            "courseId": "cpp",
            "title": "std::shared_ptr & Reference Counting",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_6_4",
        "unitId": "cpp_unit_06",
        "title": "std::weak_ptr & Breaking Reference Cycles",
        "slug": "cpp_weak_ptr",
        "description": "Master std::weak_ptr & Breaking Reference Cycles through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_6_3",
        "lessons": [
          {
            "id": "cpp_6.4",
            "skillId": "cpp_skill_6_4",
            "moduleId": "cpp_unit_06",
            "courseId": "cpp",
            "title": "std::weak_ptr & Breaking Reference Cycles",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_6_5",
        "unitId": "cpp_unit_06",
        "title": "Ownership & Lifetime Guidelines",
        "slug": "cpp_ownership_lifetime",
        "description": "Master Ownership & Lifetime Guidelines through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_6_4",
        "lessons": [
          {
            "id": "cpp_6.5",
            "skillId": "cpp_skill_6_5",
            "moduleId": "cpp_unit_06",
            "courseId": "cpp",
            "title": "Ownership & Lifetime Guidelines",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_06",
      "unitId": "cpp_unit_06",
      "title": "RAII, Ownership & Smart Pointers Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in RAII, Ownership & Smart Pointers.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_07",
    "courseId": "cpp",
    "unitNumber": 7,
    "title": "Unit 7: Object-Oriented C++: Classes, Destructors & Rule of 0/3/5",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Object-Oriented C++: Classes, Destructors & Rule of 0/3/5.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "cpp_skill_7_1",
        "unitId": "cpp_unit_07",
        "title": "Classes, Structs & Access Specifiers",
        "slug": "cpp_classes_structs",
        "description": "Master Classes, Structs & Access Specifiers through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_6_5",
        "lessons": [
          {
            "id": "cpp_7.1",
            "skillId": "cpp_skill_7_1",
            "moduleId": "cpp_unit_07",
            "courseId": "cpp",
            "title": "Classes, Structs & Access Specifiers",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_7_2",
        "unitId": "cpp_unit_07",
        "title": "Constructors, Member Initializer Lists & explicit",
        "slug": "cpp_constructors_explicit",
        "description": "Master Constructors, Member Initializer Lists & explicit through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_7_1",
        "lessons": [
          {
            "id": "cpp_7.2",
            "skillId": "cpp_skill_7_2",
            "moduleId": "cpp_unit_07",
            "courseId": "cpp",
            "title": "Constructors, Member Initializer Lists & explicit",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_7_3",
        "unitId": "cpp_unit_07",
        "title": "Destructors & Rule of Zero / Three / Five",
        "slug": "cpp_destructors_rule_of_5",
        "description": "Master Destructors & Rule of Zero / Three / Five through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_7_2",
        "lessons": [
          {
            "id": "cpp_7.3",
            "skillId": "cpp_skill_7_3",
            "moduleId": "cpp_unit_07",
            "courseId": "cpp",
            "title": "Destructors & Rule of Zero / Three / Five",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_7_4",
        "unitId": "cpp_unit_07",
        "title": "Encapsulation & Invariant Enforcement",
        "slug": "cpp_encapsulation",
        "description": "Master Encapsulation & Invariant Enforcement through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_7_3",
        "lessons": [
          {
            "id": "cpp_7.4",
            "skillId": "cpp_skill_7_4",
            "moduleId": "cpp_unit_07",
            "courseId": "cpp",
            "title": "Encapsulation & Invariant Enforcement",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_7_5",
        "unitId": "cpp_unit_07",
        "title": "Static Members & Object Composition",
        "slug": "cpp_static_composition",
        "description": "Master Static Members & Object Composition through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_7_4",
        "lessons": [
          {
            "id": "cpp_7.5",
            "skillId": "cpp_skill_7_5",
            "moduleId": "cpp_unit_07",
            "courseId": "cpp",
            "title": "Static Members & Object Composition",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_07",
      "unitId": "cpp_unit_07",
      "title": "Object-Oriented C++: Classes, Destructors & Rule of 0/3/5 Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Object-Oriented C++: Classes, Destructors & Rule of 0/3/5.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_08",
    "courseId": "cpp",
    "unitNumber": 8,
    "title": "Unit 8: Inheritance, Polymorphism, Virtual Tables & Operators",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Inheritance, Polymorphism, Virtual Tables & Operators.",
    "themeColor": "#0D9488",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "cpp_skill_8_1",
        "unitId": "cpp_unit_08",
        "title": "Inheritance, Virtual Functions & vtable",
        "slug": "cpp_inheritance_virtual",
        "description": "Master Inheritance, Virtual Functions & vtable through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_7_5",
        "lessons": [
          {
            "id": "cpp_8.1",
            "skillId": "cpp_skill_8_1",
            "moduleId": "cpp_unit_08",
            "courseId": "cpp",
            "title": "Inheritance, Virtual Functions & vtable",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_8_2",
        "unitId": "cpp_unit_08",
        "title": "Abstract Classes & Pure Virtual Interfaces",
        "slug": "cpp_abstract_classes",
        "description": "Master Abstract Classes & Pure Virtual Interfaces through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_8_1",
        "lessons": [
          {
            "id": "cpp_8.2",
            "skillId": "cpp_skill_8_2",
            "moduleId": "cpp_unit_08",
            "courseId": "cpp",
            "title": "Abstract Classes & Pure Virtual Interfaces",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_8_3",
        "unitId": "cpp_unit_08",
        "title": "Operator Overloading & Spaceship (<=>)",
        "slug": "cpp_operator_overloading",
        "description": "Master Operator Overloading & Spaceship (<=>) through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_8_2",
        "lessons": [
          {
            "id": "cpp_8.3",
            "skillId": "cpp_skill_8_3",
            "moduleId": "cpp_unit_08",
            "courseId": "cpp",
            "title": "Operator Overloading & Spaceship (<=>)",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_8_4",
        "unitId": "cpp_unit_08",
        "title": "Multiple Inheritance & Virtual Base Classes",
        "slug": "cpp_multiple_inheritance",
        "description": "Master Multiple Inheritance & Virtual Base Classes through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_8_3",
        "lessons": [
          {
            "id": "cpp_8.4",
            "skillId": "cpp_skill_8_4",
            "moduleId": "cpp_unit_08",
            "courseId": "cpp",
            "title": "Multiple Inheritance & Virtual Base Classes",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_8_5",
        "unitId": "cpp_unit_08",
        "title": "RTTI, dynamic_cast & Safe Downcasting",
        "slug": "cpp_rtti_dynamic_cast",
        "description": "Master RTTI, dynamic_cast & Safe Downcasting through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_8_4",
        "lessons": [
          {
            "id": "cpp_8.5",
            "skillId": "cpp_skill_8_5",
            "moduleId": "cpp_unit_08",
            "courseId": "cpp",
            "title": "RTTI, dynamic_cast & Safe Downcasting",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_08",
      "unitId": "cpp_unit_08",
      "title": "Inheritance, Polymorphism, Virtual Tables & Operators Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Inheritance, Polymorphism, Virtual Tables & Operators.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_09",
    "courseId": "cpp",
    "unitNumber": 9,
    "title": "Unit 9: Templates & the Standard Template Library (STL)",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Templates & the Standard Template Library (STL).",
    "themeColor": "#00599C",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "cpp_skill_9_1",
        "unitId": "cpp_unit_09",
        "title": "Function & Class Templates",
        "slug": "cpp_templates",
        "description": "Master Function & Class Templates through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_8_5",
        "lessons": [
          {
            "id": "cpp_9.1",
            "skillId": "cpp_skill_9_1",
            "moduleId": "cpp_unit_09",
            "courseId": "cpp",
            "title": "Function & Class Templates",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_9_2",
        "unitId": "cpp_unit_09",
        "title": "Template Specialization & Variadic Templates",
        "slug": "cpp_template_specialization",
        "description": "Master Template Specialization & Variadic Templates through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_9_1",
        "lessons": [
          {
            "id": "cpp_9.2",
            "skillId": "cpp_skill_9_2",
            "moduleId": "cpp_unit_09",
            "courseId": "cpp",
            "title": "Template Specialization & Variadic Templates",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_9_3",
        "unitId": "cpp_unit_09",
        "title": "STL Containers: vector, deque, map, unordered_map",
        "slug": "cpp_stl_containers",
        "description": "Master STL Containers: vector, deque, map, unordered_map through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_9_2",
        "lessons": [
          {
            "id": "cpp_9.3",
            "skillId": "cpp_skill_9_3",
            "moduleId": "cpp_unit_09",
            "courseId": "cpp",
            "title": "STL Containers: vector, deque, map, unordered_map",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_9_4",
        "unitId": "cpp_unit_09",
        "title": "STL Iterators & Iterator Categories",
        "slug": "cpp_stl_iterators",
        "description": "Master STL Iterators & Iterator Categories through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_9_3",
        "lessons": [
          {
            "id": "cpp_9.4",
            "skillId": "cpp_skill_9_4",
            "moduleId": "cpp_unit_09",
            "courseId": "cpp",
            "title": "STL Iterators & Iterator Categories",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_9_5",
        "unitId": "cpp_unit_09",
        "title": "STL <algorithm> & Erase-Remove Idiom",
        "slug": "cpp_stl_algorithms",
        "description": "Master STL <algorithm> & Erase-Remove Idiom through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "cpp_skill_9_4",
        "lessons": [
          {
            "id": "cpp_9.5",
            "skillId": "cpp_skill_9_5",
            "moduleId": "cpp_unit_09",
            "courseId": "cpp",
            "title": "STL <algorithm> & Erase-Remove Idiom",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_09",
      "unitId": "cpp_unit_09",
      "title": "Templates & the Standard Template Library (STL) Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Templates & the Standard Template Library (STL).",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_10",
    "courseId": "cpp",
    "unitNumber": 10,
    "title": "Unit 10: Lambdas, Exceptions, Headers & Move Semantics",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Lambdas, Exceptions, Headers & Move Semantics.",
    "themeColor": "#4F46E5",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "cpp_skill_10_1",
        "unitId": "cpp_unit_10",
        "title": "Lambda Expressions & Capture Clauses",
        "slug": "cpp_lambdas",
        "description": "Master Lambda Expressions & Capture Clauses through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_9_5",
        "lessons": [
          {
            "id": "cpp_10.1",
            "skillId": "cpp_skill_10_1",
            "moduleId": "cpp_unit_10",
            "courseId": "cpp",
            "title": "Lambda Expressions & Capture Clauses",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_10_2",
        "unitId": "cpp_unit_10",
        "title": "Exceptions, Stack Unwinding & noexcept",
        "slug": "cpp_exceptions_noexcept",
        "description": "Master Exceptions, Stack Unwinding & noexcept through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_10_1",
        "lessons": [
          {
            "id": "cpp_10.2",
            "skillId": "cpp_skill_10_2",
            "moduleId": "cpp_unit_10",
            "courseId": "cpp",
            "title": "Exceptions, Stack Unwinding & noexcept",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_10_3",
        "unitId": "cpp_unit_10",
        "title": "Namespaces, Header Files & Separate Compilation",
        "slug": "cpp_namespaces_headers",
        "description": "Master Namespaces, Header Files & Separate Compilation through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_10_2",
        "lessons": [
          {
            "id": "cpp_10.3",
            "skillId": "cpp_skill_10_3",
            "moduleId": "cpp_unit_10",
            "courseId": "cpp",
            "title": "Namespaces, Header Files & Separate Compilation",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_10_4",
        "unitId": "cpp_unit_10",
        "title": "Value Categories: Lvalues, Rvalues & &&",
        "slug": "cpp_lvalues_rvalues",
        "description": "Master Value Categories: Lvalues, Rvalues & && through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_10_3",
        "lessons": [
          {
            "id": "cpp_10.4",
            "skillId": "cpp_skill_10_4",
            "moduleId": "cpp_unit_10",
            "courseId": "cpp",
            "title": "Value Categories: Lvalues, Rvalues & &&",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_10_5",
        "unitId": "cpp_unit_10",
        "title": "Copy vs Move Semantics & Perfect Forwarding",
        "slug": "cpp_copy_move_forwarding",
        "description": "Master Copy vs Move Semantics & Perfect Forwarding through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_10_4",
        "lessons": [
          {
            "id": "cpp_10.5",
            "skillId": "cpp_skill_10_5",
            "moduleId": "cpp_unit_10",
            "courseId": "cpp",
            "title": "Copy vs Move Semantics & Perfect Forwarding",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_10",
      "unitId": "cpp_unit_10",
      "title": "Lambdas, Exceptions, Headers & Move Semantics Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Lambdas, Exceptions, Headers & Move Semantics.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_11",
    "courseId": "cpp",
    "unitNumber": 11,
    "title": "Unit 11: Modern C++11–17: auto, constexpr, optional, variant & string_view",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Modern C++11–17: auto, constexpr, optional, variant & string_view.",
    "themeColor": "#0891B2",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "cpp_skill_11_1",
        "unitId": "cpp_unit_11",
        "title": "auto, Structured Bindings & Type Deduction",
        "slug": "cpp_auto_structured_bindings",
        "description": "Master auto, Structured Bindings & Type Deduction through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_10_5",
        "lessons": [
          {
            "id": "cpp_11.1",
            "skillId": "cpp_skill_11_1",
            "moduleId": "cpp_unit_11",
            "courseId": "cpp",
            "title": "auto, Structured Bindings & Type Deduction",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_11_2",
        "unitId": "cpp_unit_11",
        "title": "constexpr & Compile-Time Computation",
        "slug": "cpp_constexpr",
        "description": "Master constexpr & Compile-Time Computation through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_11_1",
        "lessons": [
          {
            "id": "cpp_11.2",
            "skillId": "cpp_skill_11_2",
            "moduleId": "cpp_unit_11",
            "courseId": "cpp",
            "title": "constexpr & Compile-Time Computation",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_11_3",
        "unitId": "cpp_unit_11",
        "title": "std::optional<T> for Nullable Values",
        "slug": "cpp_std_optional",
        "description": "Master std::optional<T> for Nullable Values through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_11_2",
        "lessons": [
          {
            "id": "cpp_11.3",
            "skillId": "cpp_skill_11_3",
            "moduleId": "cpp_unit_11",
            "courseId": "cpp",
            "title": "std::optional<T> for Nullable Values",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_11_4",
        "unitId": "cpp_unit_11",
        "title": "std::variant & Type-Safe Unions",
        "slug": "cpp_std_variant",
        "description": "Master std::variant & Type-Safe Unions through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_11_3",
        "lessons": [
          {
            "id": "cpp_11.4",
            "skillId": "cpp_skill_11_4",
            "moduleId": "cpp_unit_11",
            "courseId": "cpp",
            "title": "std::variant & Type-Safe Unions",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_11_5",
        "unitId": "cpp_unit_11",
        "title": "std::string_view & Non-Owning Slices",
        "slug": "cpp_std_string_view",
        "description": "Master std::string_view & Non-Owning Slices through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_11_4",
        "lessons": [
          {
            "id": "cpp_11.5",
            "skillId": "cpp_skill_11_5",
            "moduleId": "cpp_unit_11",
            "courseId": "cpp",
            "title": "std::string_view & Non-Owning Slices",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_11",
      "unitId": "cpp_unit_11",
      "title": "Modern C++11–17: auto, constexpr, optional, variant & string_view Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Modern C++11–17: auto, constexpr, optional, variant & string_view.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_12",
    "courseId": "cpp",
    "unitNumber": 12,
    "title": "Unit 12: Modern C++20–23: Concepts, Ranges, Span & Coroutines",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Modern C++20–23: Concepts, Ranges, Span & Coroutines.",
    "themeColor": "#7C3AED",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "cpp_skill_12_1",
        "unitId": "cpp_unit_12",
        "title": "C++20 Concepts & requires Clauses",
        "slug": "cpp20_concepts",
        "description": "Master C++20 Concepts & requires Clauses through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "cpp_skill_11_5",
        "lessons": [
          {
            "id": "cpp_12.1",
            "skillId": "cpp_skill_12_1",
            "moduleId": "cpp_unit_12",
            "courseId": "cpp",
            "title": "C++20 Concepts & requires Clauses",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_12_2",
        "unitId": "cpp_unit_12",
        "title": "C++20 Ranges & Lazy Views",
        "slug": "cpp20_ranges_views",
        "description": "Master C++20 Ranges & Lazy Views through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "cpp_skill_12_1",
        "lessons": [
          {
            "id": "cpp_12.2",
            "skillId": "cpp_skill_12_2",
            "moduleId": "cpp_unit_12",
            "courseId": "cpp",
            "title": "C++20 Ranges & Lazy Views",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_12_3",
        "unitId": "cpp_unit_12",
        "title": "std::span<T> for Contiguous Views",
        "slug": "cpp20_std_span",
        "description": "Master std::span<T> for Contiguous Views through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "cpp_skill_12_2",
        "lessons": [
          {
            "id": "cpp_12.3",
            "skillId": "cpp_skill_12_3",
            "moduleId": "cpp_unit_12",
            "courseId": "cpp",
            "title": "std::span<T> for Contiguous Views",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_12_4",
        "unitId": "cpp_unit_12",
        "title": "C++20 Coroutines Fundamentals",
        "slug": "cpp20_coroutines",
        "description": "Master C++20 Coroutines Fundamentals through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "cpp_skill_12_3",
        "lessons": [
          {
            "id": "cpp_12.4",
            "skillId": "cpp_skill_12_4",
            "moduleId": "cpp_unit_12",
            "courseId": "cpp",
            "title": "C++20 Coroutines Fundamentals",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_12_5",
        "unitId": "cpp_unit_12",
        "title": "C++23 Fundamentals: std::expected & std::print",
        "slug": "cpp23_expected_print",
        "description": "Master C++23 Fundamentals: std::expected & std::print through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "sparkles",
        "requiresSkillId": "cpp_skill_12_4",
        "lessons": [
          {
            "id": "cpp_12.5",
            "skillId": "cpp_skill_12_5",
            "moduleId": "cpp_unit_12",
            "courseId": "cpp",
            "title": "C++23 Fundamentals: std::expected & std::print",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_12",
      "unitId": "cpp_unit_12",
      "title": "Modern C++20–23: Concepts, Ranges, Span & Coroutines Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Modern C++20–23: Concepts, Ranges, Span & Coroutines.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_13",
    "courseId": "cpp",
    "unitNumber": 13,
    "title": "Unit 13: Data Structures in C++: Lists, Stacks, Queues, Hash Tables & Trees",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Data Structures in C++: Lists, Stacks, Queues, Hash Tables & Trees.",
    "themeColor": "#059669",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "cpp_skill_13_1",
        "unitId": "cpp_unit_13",
        "title": "Linked Lists & Pointer Ownership",
        "slug": "cpp_ds_linked_lists",
        "description": "Master Linked Lists & Pointer Ownership through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_12_5",
        "lessons": [
          {
            "id": "cpp_13.1",
            "skillId": "cpp_skill_13_1",
            "moduleId": "cpp_unit_13",
            "courseId": "cpp",
            "title": "Linked Lists & Pointer Ownership",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_13_2",
        "unitId": "cpp_unit_13",
        "title": "Stacks, Queues & Monotonic Deques",
        "slug": "cpp_ds_stacks_queues",
        "description": "Master Stacks, Queues & Monotonic Deques through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_13_1",
        "lessons": [
          {
            "id": "cpp_13.2",
            "skillId": "cpp_skill_13_2",
            "moduleId": "cpp_unit_13",
            "courseId": "cpp",
            "title": "Stacks, Queues & Monotonic Deques",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_13_3",
        "unitId": "cpp_unit_13",
        "title": "Hash Tables, Load Factor & Custom Hashers",
        "slug": "cpp_ds_hash_tables",
        "description": "Master Hash Tables, Load Factor & Custom Hashers through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_13_2",
        "lessons": [
          {
            "id": "cpp_13.3",
            "skillId": "cpp_skill_13_3",
            "moduleId": "cpp_unit_13",
            "courseId": "cpp",
            "title": "Hash Tables, Load Factor & Custom Hashers",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_13_4",
        "unitId": "cpp_unit_13",
        "title": "Binary Trees & Binary Search Trees (BST)",
        "slug": "cpp_ds_trees_bst",
        "description": "Master Binary Trees & Binary Search Trees (BST) through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_13_3",
        "lessons": [
          {
            "id": "cpp_13.4",
            "skillId": "cpp_skill_13_4",
            "moduleId": "cpp_unit_13",
            "courseId": "cpp",
            "title": "Binary Trees & Binary Search Trees (BST)",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_13_5",
        "unitId": "cpp_unit_13",
        "title": "Heaps & std::priority_queue",
        "slug": "cpp_ds_heaps",
        "description": "Master Heaps & std::priority_queue through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_13_4",
        "lessons": [
          {
            "id": "cpp_13.5",
            "skillId": "cpp_skill_13_5",
            "moduleId": "cpp_unit_13",
            "courseId": "cpp",
            "title": "Heaps & std::priority_queue",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_13",
      "unitId": "cpp_unit_13",
      "title": "Data Structures in C++: Lists, Stacks, Queues, Hash Tables & Trees Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Data Structures in C++: Lists, Stacks, Queues, Hash Tables & Trees.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_14",
    "courseId": "cpp",
    "unitNumber": 14,
    "title": "Unit 14: Advanced Data Structures: Tries, Graphs, DSU, Segment Trees & BIT",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Advanced Data Structures: Tries, Graphs, DSU, Segment Trees & BIT.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "cpp_skill_14_1",
        "unitId": "cpp_unit_14",
        "title": "Tries (Prefix Trees)",
        "slug": "cpp_ds_tries",
        "description": "Master Tries (Prefix Trees) through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_13_5",
        "lessons": [
          {
            "id": "cpp_14.1",
            "skillId": "cpp_skill_14_1",
            "moduleId": "cpp_unit_14",
            "courseId": "cpp",
            "title": "Tries (Prefix Trees)",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_14_2",
        "unitId": "cpp_unit_14",
        "title": "Graph Representations & Traversals",
        "slug": "cpp_ds_graphs",
        "description": "Master Graph Representations & Traversals through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_14_1",
        "lessons": [
          {
            "id": "cpp_14.2",
            "skillId": "cpp_skill_14_2",
            "moduleId": "cpp_unit_14",
            "courseId": "cpp",
            "title": "Graph Representations & Traversals",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_14_3",
        "unitId": "cpp_unit_14",
        "title": "Disjoint Set Union (DSU / Union-Find)",
        "slug": "cpp_ds_dsu",
        "description": "Master Disjoint Set Union (DSU / Union-Find) through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_14_2",
        "lessons": [
          {
            "id": "cpp_14.3",
            "skillId": "cpp_skill_14_3",
            "moduleId": "cpp_unit_14",
            "courseId": "cpp",
            "title": "Disjoint Set Union (DSU / Union-Find)",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_14_4",
        "unitId": "cpp_unit_14",
        "title": "Segment Trees for Range Queries & Point Updates",
        "slug": "cpp_ds_segment_tree",
        "description": "Master Segment Trees for Range Queries & Point Updates through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_14_3",
        "lessons": [
          {
            "id": "cpp_14.4",
            "skillId": "cpp_skill_14_4",
            "moduleId": "cpp_unit_14",
            "courseId": "cpp",
            "title": "Segment Trees for Range Queries & Point Updates",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_14_5",
        "unitId": "cpp_unit_14",
        "title": "Fenwick Trees (Binary Indexed Trees)",
        "slug": "cpp_ds_fenwick_bit",
        "description": "Master Fenwick Trees (Binary Indexed Trees) through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_14_4",
        "lessons": [
          {
            "id": "cpp_14.5",
            "skillId": "cpp_skill_14_5",
            "moduleId": "cpp_unit_14",
            "courseId": "cpp",
            "title": "Fenwick Trees (Binary Indexed Trees)",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_14",
      "unitId": "cpp_unit_14",
      "title": "Advanced Data Structures: Tries, Graphs, DSU, Segment Trees & BIT Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Advanced Data Structures: Tries, Graphs, DSU, Segment Trees & BIT.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_15",
    "courseId": "cpp",
    "unitNumber": 15,
    "title": "Unit 15: Algorithms: Complexity, Two Pointers, Sliding Window & Backtracking",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Algorithms: Complexity, Two Pointers, Sliding Window & Backtracking.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "cpp_skill_15_1",
        "unitId": "cpp_unit_15",
        "title": "Asymptotic Complexity & Operation Budgets",
        "slug": "cpp_algo_complexity",
        "description": "Master Asymptotic Complexity & Operation Budgets through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_14_5",
        "lessons": [
          {
            "id": "cpp_15.1",
            "skillId": "cpp_skill_15_1",
            "moduleId": "cpp_unit_15",
            "courseId": "cpp",
            "title": "Asymptotic Complexity & Operation Budgets",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_15_2",
        "unitId": "cpp_unit_15",
        "title": "Two Pointers & Sliding Window",
        "slug": "cpp_algo_two_pointers",
        "description": "Master Two Pointers & Sliding Window through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_15_1",
        "lessons": [
          {
            "id": "cpp_15.2",
            "skillId": "cpp_skill_15_2",
            "moduleId": "cpp_unit_15",
            "courseId": "cpp",
            "title": "Two Pointers & Sliding Window",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_15_3",
        "unitId": "cpp_unit_15",
        "title": "Binary Search & Monotonic Predicates",
        "slug": "cpp_algo_binary_search",
        "description": "Master Binary Search & Monotonic Predicates through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_15_2",
        "lessons": [
          {
            "id": "cpp_15.3",
            "skillId": "cpp_skill_15_3",
            "moduleId": "cpp_unit_15",
            "courseId": "cpp",
            "title": "Binary Search & Monotonic Predicates",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_15_4",
        "unitId": "cpp_unit_15",
        "title": "Recursion & Backtracking",
        "slug": "cpp_algo_backtracking",
        "description": "Master Recursion & Backtracking through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_15_3",
        "lessons": [
          {
            "id": "cpp_15.4",
            "skillId": "cpp_skill_15_4",
            "moduleId": "cpp_unit_15",
            "courseId": "cpp",
            "title": "Recursion & Backtracking",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_15_5",
        "unitId": "cpp_unit_15",
        "title": "Divide and Conquer & Merge Inversion Count",
        "slug": "cpp_algo_divide_conquer",
        "description": "Master Divide and Conquer & Merge Inversion Count through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_15_4",
        "lessons": [
          {
            "id": "cpp_15.5",
            "skillId": "cpp_skill_15_5",
            "moduleId": "cpp_unit_15",
            "courseId": "cpp",
            "title": "Divide and Conquer & Merge Inversion Count",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_15",
      "unitId": "cpp_unit_15",
      "title": "Algorithms: Complexity, Two Pointers, Sliding Window & Backtracking Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Algorithms: Complexity, Two Pointers, Sliding Window & Backtracking.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_16",
    "courseId": "cpp",
    "unitNumber": 16,
    "title": "Unit 16: Algorithms: Greedy, Dynamic Programming, Shortest Paths & MSTs",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Algorithms: Greedy, Dynamic Programming, Shortest Paths & MSTs.",
    "themeColor": "#0D9488",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "cpp_skill_16_1",
        "unitId": "cpp_unit_16",
        "title": "Greedy Algorithms & Exchange Arguments",
        "slug": "cpp_algo_greedy",
        "description": "Master Greedy Algorithms & Exchange Arguments through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_15_5",
        "lessons": [
          {
            "id": "cpp_16.1",
            "skillId": "cpp_skill_16_1",
            "moduleId": "cpp_unit_16",
            "courseId": "cpp",
            "title": "Greedy Algorithms & Exchange Arguments",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_16_2",
        "unitId": "cpp_unit_16",
        "title": "1D & 2D Dynamic Programming",
        "slug": "cpp_algo_dp",
        "description": "Master 1D & 2D Dynamic Programming through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_16_1",
        "lessons": [
          {
            "id": "cpp_16.2",
            "skillId": "cpp_skill_16_2",
            "moduleId": "cpp_unit_16",
            "courseId": "cpp",
            "title": "1D & 2D Dynamic Programming",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_16_3",
        "unitId": "cpp_unit_16",
        "title": "Shortest Paths: Dijkstra & Bellman-Ford",
        "slug": "cpp_algo_shortest_paths",
        "description": "Master Shortest Paths: Dijkstra & Bellman-Ford through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_16_2",
        "lessons": [
          {
            "id": "cpp_16.3",
            "skillId": "cpp_skill_16_3",
            "moduleId": "cpp_unit_16",
            "courseId": "cpp",
            "title": "Shortest Paths: Dijkstra & Bellman-Ford",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_16_4",
        "unitId": "cpp_unit_16",
        "title": "Minimum Spanning Trees: Kruskal & Prim",
        "slug": "cpp_algo_mst",
        "description": "Master Minimum Spanning Trees: Kruskal & Prim through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_16_3",
        "lessons": [
          {
            "id": "cpp_16.4",
            "skillId": "cpp_skill_16_4",
            "moduleId": "cpp_unit_16",
            "courseId": "cpp",
            "title": "Minimum Spanning Trees: Kruskal & Prim",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_16_5",
        "unitId": "cpp_unit_16",
        "title": "Topological Sort & DAG DP",
        "slug": "cpp_algo_toposort",
        "description": "Master Topological Sort & DAG DP through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "cpp_skill_16_4",
        "lessons": [
          {
            "id": "cpp_16.5",
            "skillId": "cpp_skill_16_5",
            "moduleId": "cpp_unit_16",
            "courseId": "cpp",
            "title": "Topological Sort & DAG DP",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_16",
      "unitId": "cpp_unit_16",
      "title": "Algorithms: Greedy, Dynamic Programming, Shortest Paths & MSTs Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Algorithms: Greedy, Dynamic Programming, Shortest Paths & MSTs.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_17",
    "courseId": "cpp",
    "unitNumber": 17,
    "title": "Unit 17: Systems Programming, Concurrency, Sockets & OS",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Systems Programming, Concurrency, Sockets & OS.",
    "themeColor": "#00599C",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "cpp_skill_17_1",
        "unitId": "cpp_unit_17",
        "title": "Process Virtual Memory Layout (Text, Data, Heap, Stack)",
        "slug": "cpp_memory_layout",
        "description": "Master Process Virtual Memory Layout (Text, Data, Heap, Stack) through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_16_5",
        "lessons": [
          {
            "id": "cpp_17.1",
            "skillId": "cpp_skill_17_1",
            "moduleId": "cpp_unit_17",
            "courseId": "cpp",
            "title": "Process Virtual Memory Layout (Text, Data, Heap, Stack)",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_17_2",
        "unitId": "cpp_unit_17",
        "title": "std::thread, std::jthread & Mutex Synchronization",
        "slug": "cpp_threads_mutex",
        "description": "Master std::thread, std::jthread & Mutex Synchronization through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "cpp_skill_17_1",
        "lessons": [
          {
            "id": "cpp_17.2",
            "skillId": "cpp_skill_17_2",
            "moduleId": "cpp_unit_17",
            "courseId": "cpp",
            "title": "std::thread, std::jthread & Mutex Synchronization",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_17_3",
        "unitId": "cpp_unit_17",
        "title": "std::atomic & Lock-Free Memory Ordering",
        "slug": "cpp_atomics",
        "description": "Master std::atomic & Lock-Free Memory Ordering through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "cpu",
        "requiresSkillId": "cpp_skill_17_2",
        "lessons": [
          {
            "id": "cpp_17.3",
            "skillId": "cpp_skill_17_3",
            "moduleId": "cpp_unit_17",
            "courseId": "cpp",
            "title": "std::atomic & Lock-Free Memory Ordering",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_17_4",
        "unitId": "cpp_unit_17",
        "title": "Networking Fundamentals & Socket Programming",
        "slug": "cpp_sockets_networking",
        "description": "Master Networking Fundamentals & Socket Programming through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "cpp_skill_17_3",
        "lessons": [
          {
            "id": "cpp_17.4",
            "skillId": "cpp_skill_17_4",
            "moduleId": "cpp_unit_17",
            "courseId": "cpp",
            "title": "Networking Fundamentals & Socket Programming",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_17_5",
        "unitId": "cpp_unit_17",
        "title": "std::filesystem, OS Interactions & Performance",
        "slug": "cpp_filesystem_perf",
        "description": "Master std::filesystem, OS Interactions & Performance through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "cpp_skill_17_4",
        "lessons": [
          {
            "id": "cpp_17.5",
            "skillId": "cpp_skill_17_5",
            "moduleId": "cpp_unit_17",
            "courseId": "cpp",
            "title": "std::filesystem, OS Interactions & Performance",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_17",
      "unitId": "cpp_unit_17",
      "title": "Systems Programming, Concurrency, Sockets & OS Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Systems Programming, Concurrency, Sockets & OS.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_18",
    "courseId": "cpp",
    "unitNumber": 18,
    "title": "Unit 18: Professional C++: CMake, GoogleTest, Sanitizers & CI/CD",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Professional C++: CMake, GoogleTest, Sanitizers & CI/CD.",
    "themeColor": "#4F46E5",
    "accentBg": "#EEF2FF",
    "skills": [
      {
        "id": "cpp_skill_18_1",
        "unitId": "cpp_unit_18",
        "title": "CMake Build System & Target-Based Modern CMake",
        "slug": "cpp_cmake",
        "description": "Master CMake Build System & Target-Based Modern CMake through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "cpp_skill_17_5",
        "lessons": [
          {
            "id": "cpp_18.1",
            "skillId": "cpp_skill_18_1",
            "moduleId": "cpp_unit_18",
            "courseId": "cpp",
            "title": "CMake Build System & Target-Based Modern CMake",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_18_2",
        "unitId": "cpp_unit_18",
        "title": "Unit Testing with GoogleTest (GTest)",
        "slug": "cpp_googletest",
        "description": "Master Unit Testing with GoogleTest (GTest) through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "cpp_skill_18_1",
        "lessons": [
          {
            "id": "cpp_18.2",
            "skillId": "cpp_skill_18_2",
            "moduleId": "cpp_unit_18",
            "courseId": "cpp",
            "title": "Unit Testing with GoogleTest (GTest)",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_18_3",
        "unitId": "cpp_unit_18",
        "title": "Sanitizers (ASan, UBSan, TSan) & Static Analysis",
        "slug": "cpp_sanitizers_static",
        "description": "Master Sanitizers (ASan, UBSan, TSan) & Static Analysis through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "cpp_skill_18_2",
        "lessons": [
          {
            "id": "cpp_18.3",
            "skillId": "cpp_skill_18_3",
            "moduleId": "cpp_unit_18",
            "courseId": "cpp",
            "title": "Sanitizers (ASan, UBSan, TSan) & Static Analysis",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_18_4",
        "unitId": "cpp_unit_18",
        "title": "C++ Design Patterns & Clean Architecture",
        "slug": "cpp_design_patterns",
        "description": "Master C++ Design Patterns & Clean Architecture through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "cpp_skill_18_3",
        "lessons": [
          {
            "id": "cpp_18.4",
            "skillId": "cpp_skill_18_4",
            "moduleId": "cpp_unit_18",
            "courseId": "cpp",
            "title": "C++ Design Patterns & Clean Architecture",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_18_5",
        "unitId": "cpp_unit_18",
        "title": "Profiling, Benchmarking & CI/CD",
        "slug": "cpp_profiling_cicd",
        "description": "Master Profiling, Benchmarking & CI/CD through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "cpp_skill_18_4",
        "lessons": [
          {
            "id": "cpp_18.5",
            "skillId": "cpp_skill_18_5",
            "moduleId": "cpp_unit_18",
            "courseId": "cpp",
            "title": "Profiling, Benchmarking & CI/CD",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_18",
      "unitId": "cpp_unit_18",
      "title": "Professional C++: CMake, GoogleTest, Sanitizers & CI/CD Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Professional C++: CMake, GoogleTest, Sanitizers & CI/CD.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_19",
    "courseId": "cpp",
    "unitNumber": 19,
    "title": "Unit 19: Advanced Systems Applications: Game, Graphics, HPC & Embedded",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of Advanced Systems Applications: Game, Graphics, HPC & Embedded.",
    "themeColor": "#0891B2",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "cpp_skill_19_1",
        "unitId": "cpp_unit_19",
        "title": "Game Loop, Fixed Timestep & ECS Fundamentals",
        "slug": "cpp_game_loop_ecs",
        "description": "Master Game Loop, Fixed Timestep & ECS Fundamentals through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_18_5",
        "lessons": [
          {
            "id": "cpp_19.1",
            "skillId": "cpp_skill_19_1",
            "moduleId": "cpp_unit_19",
            "courseId": "cpp",
            "title": "Game Loop, Fixed Timestep & ECS Fundamentals",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_19_2",
        "unitId": "cpp_unit_19",
        "title": "Graphics & Rendering Pipeline Fundamentals",
        "slug": "cpp_graphics_pipeline",
        "description": "Master Graphics & Rendering Pipeline Fundamentals through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_19_1",
        "lessons": [
          {
            "id": "cpp_19.2",
            "skillId": "cpp_skill_19_2",
            "moduleId": "cpp_unit_19",
            "courseId": "cpp",
            "title": "Graphics & Rendering Pipeline Fundamentals",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_19_3",
        "unitId": "cpp_unit_19",
        "title": "High-Performance Multithreaded Servers",
        "slug": "cpp_hp_servers",
        "description": "Master High-Performance Multithreaded Servers through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "cpp_skill_19_2",
        "lessons": [
          {
            "id": "cpp_19.3",
            "skillId": "cpp_skill_19_3",
            "moduleId": "cpp_unit_19",
            "courseId": "cpp",
            "title": "High-Performance Multithreaded Servers",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_19_4",
        "unitId": "cpp_unit_19",
        "title": "High-Performance Computing & SIMD Basics",
        "slug": "cpp_hpc_simd",
        "description": "Master High-Performance Computing & SIMD Basics through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_19_3",
        "lessons": [
          {
            "id": "cpp_19.4",
            "skillId": "cpp_skill_19_4",
            "moduleId": "cpp_unit_19",
            "courseId": "cpp",
            "title": "High-Performance Computing & SIMD Basics",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_19_5",
        "unitId": "cpp_unit_19",
        "title": "Embedded C++ & Deterministic Resource Budgets",
        "slug": "cpp_embedded_systems",
        "description": "Master Embedded C++ & Deterministic Resource Budgets through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_19_4",
        "lessons": [
          {
            "id": "cpp_19.5",
            "skillId": "cpp_skill_19_5",
            "moduleId": "cpp_unit_19",
            "courseId": "cpp",
            "title": "Embedded C++ & Deterministic Resource Budgets",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_19",
      "unitId": "cpp_unit_19",
      "title": "Advanced Systems Applications: Game, Graphics, HPC & Embedded Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in Advanced Systems Applications: Game, Graphics, HPC & Embedded.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_20",
    "courseId": "cpp",
    "unitNumber": 20,
    "title": "Unit 20: CP Track: Mathematics & Number Theory",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of CP Track: Mathematics & Number Theory.",
    "themeColor": "#7C3AED",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "cpp_skill_20_1",
        "unitId": "cpp_unit_20",
        "title": "Modular Arithmetic & Modular Inverse",
        "slug": "cp_modular_arithmetic",
        "description": "Master Modular Arithmetic & Modular Inverse through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_19_5",
        "lessons": [
          {
            "id": "cpp_20.1",
            "skillId": "cpp_skill_20_1",
            "moduleId": "cpp_unit_20",
            "courseId": "cpp",
            "title": "Modular Arithmetic & Modular Inverse",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_20_2",
        "unitId": "cpp_unit_20",
        "title": "Sieve of Eratosthenes & Prime Factorization",
        "slug": "cp_sieve_primes",
        "description": "Master Sieve of Eratosthenes & Prime Factorization through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_20_1",
        "lessons": [
          {
            "id": "cpp_20.2",
            "skillId": "cpp_skill_20_2",
            "moduleId": "cpp_unit_20",
            "courseId": "cpp",
            "title": "Sieve of Eratosthenes & Prime Factorization",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_20_3",
        "unitId": "cpp_unit_20",
        "title": "GCD, LCM & Extended Euclidean Algorithm",
        "slug": "cp_gcd_lcm_ext",
        "description": "Master GCD, LCM & Extended Euclidean Algorithm through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_20_2",
        "lessons": [
          {
            "id": "cpp_20.3",
            "skillId": "cpp_skill_20_3",
            "moduleId": "cpp_unit_20",
            "courseId": "cpp",
            "title": "GCD, LCM & Extended Euclidean Algorithm",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_20_4",
        "unitId": "cpp_unit_20",
        "title": "Combinatorics & Precomputed Factorials",
        "slug": "cp_combinatorics",
        "description": "Master Combinatorics & Precomputed Factorials through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_20_3",
        "lessons": [
          {
            "id": "cpp_20.4",
            "skillId": "cpp_skill_20_4",
            "moduleId": "cpp_unit_20",
            "courseId": "cpp",
            "title": "Combinatorics & Precomputed Factorials",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_20_5",
        "unitId": "cpp_unit_20",
        "title": "Bit Manipulation & Submasks",
        "slug": "cp_bit_manipulation",
        "description": "Master Bit Manipulation & Submasks through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_20_4",
        "lessons": [
          {
            "id": "cpp_20.5",
            "skillId": "cpp_skill_20_5",
            "moduleId": "cpp_unit_20",
            "courseId": "cpp",
            "title": "Bit Manipulation & Submasks",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_20",
      "unitId": "cpp_unit_20",
      "title": "CP Track: Mathematics & Number Theory Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in CP Track: Mathematics & Number Theory.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_21",
    "courseId": "cpp",
    "unitNumber": 21,
    "title": "Unit 21: CP Track: Prefix Sums, Difference Arrays & Binary Search on Answer",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of CP Track: Prefix Sums, Difference Arrays & Binary Search on Answer.",
    "themeColor": "#059669",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "cpp_skill_21_1",
        "unitId": "cpp_unit_21",
        "title": "1D & 2D Prefix Sums",
        "slug": "cp_prefix_sums",
        "description": "Master 1D & 2D Prefix Sums through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_20_5",
        "lessons": [
          {
            "id": "cpp_21.1",
            "skillId": "cpp_skill_21_1",
            "moduleId": "cpp_unit_21",
            "courseId": "cpp",
            "title": "1D & 2D Prefix Sums",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_21_2",
        "unitId": "cpp_unit_21",
        "title": "Difference Arrays & Sweep Line",
        "slug": "cp_difference_arrays",
        "description": "Master Difference Arrays & Sweep Line through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_21_1",
        "lessons": [
          {
            "id": "cpp_21.2",
            "skillId": "cpp_skill_21_2",
            "moduleId": "cpp_unit_21",
            "courseId": "cpp",
            "title": "Difference Arrays & Sweep Line",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_21_3",
        "unitId": "cpp_unit_21",
        "title": "Binary Search on the Answer",
        "slug": "cp_binary_search_answer",
        "description": "Master Binary Search on the Answer through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_21_2",
        "lessons": [
          {
            "id": "cpp_21.3",
            "skillId": "cpp_skill_21_3",
            "moduleId": "cpp_unit_21",
            "courseId": "cpp",
            "title": "Binary Search on the Answer",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_21_4",
        "unitId": "cpp_unit_21",
        "title": "Coordinate Compression",
        "slug": "cp_coordinate_compression",
        "description": "Master Coordinate Compression through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_21_3",
        "lessons": [
          {
            "id": "cpp_21.4",
            "skillId": "cpp_skill_21_4",
            "moduleId": "cpp_unit_21",
            "courseId": "cpp",
            "title": "Coordinate Compression",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_21_5",
        "unitId": "cpp_unit_21",
        "title": "Meet-in-the-Middle & Two-Sum Extensions",
        "slug": "cp_meet_in_middle",
        "description": "Master Meet-in-the-Middle & Two-Sum Extensions through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_21_4",
        "lessons": [
          {
            "id": "cpp_21.5",
            "skillId": "cpp_skill_21_5",
            "moduleId": "cpp_unit_21",
            "courseId": "cpp",
            "title": "Meet-in-the-Middle & Two-Sum Extensions",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_21",
      "unitId": "cpp_unit_21",
      "title": "CP Track: Prefix Sums, Difference Arrays & Binary Search on Answer Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in CP Track: Prefix Sums, Difference Arrays & Binary Search on Answer.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_22",
    "courseId": "cpp",
    "unitNumber": 22,
    "title": "Unit 22: CP Track: Advanced Contest Dynamic Programming",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of CP Track: Advanced Contest Dynamic Programming.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "cpp_skill_22_1",
        "unitId": "cpp_unit_22",
        "title": "Bitmask DP (TSP & Subset Transitions)",
        "slug": "cp_bitmask_dp",
        "description": "Master Bitmask DP (TSP & Subset Transitions) through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_21_5",
        "lessons": [
          {
            "id": "cpp_22.1",
            "skillId": "cpp_skill_22_1",
            "moduleId": "cpp_unit_22",
            "courseId": "cpp",
            "title": "Bitmask DP (TSP & Subset Transitions)",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_22_2",
        "unitId": "cpp_unit_22",
        "title": "Longest Increasing Subsequence (LIS) in O(n log n)",
        "slug": "cp_lis_nlogn",
        "description": "Master Longest Increasing Subsequence (LIS) in O(n log n) through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_22_1",
        "lessons": [
          {
            "id": "cpp_22.2",
            "skillId": "cpp_skill_22_2",
            "moduleId": "cpp_unit_22",
            "courseId": "cpp",
            "title": "Longest Increasing Subsequence (LIS) in O(n log n)",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "cpp_skill_22_3",
        "unitId": "cpp_unit_22",
        "title": "Tree DP (Subtree Sizes & Rerooting)",
        "slug": "cp_tree_dp",
        "description": "Master Tree DP (Subtree Sizes & Rerooting) through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_22_2",
        "lessons": [
          {
            "id": "cpp_22.3",
            "skillId": "cpp_skill_22_3",
            "moduleId": "cpp_unit_22",
            "courseId": "cpp",
            "title": "Tree DP (Subtree Sizes & Rerooting)",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_22_4",
        "unitId": "cpp_unit_22",
        "title": "Digit DP & Counting Numbers in [L, R]",
        "slug": "cp_digit_dp",
        "description": "Master Digit DP & Counting Numbers in [L, R] through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_22_3",
        "lessons": [
          {
            "id": "cpp_22.4",
            "skillId": "cpp_skill_22_4",
            "moduleId": "cpp_unit_22",
            "courseId": "cpp",
            "title": "Digit DP & Counting Numbers in [L, R]",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_22_5",
        "unitId": "cpp_unit_22",
        "title": "LCS, Edit Distance & Interval DP",
        "slug": "cp_lcs_interval_dp",
        "description": "Master LCS, Edit Distance & Interval DP through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_22_4",
        "lessons": [
          {
            "id": "cpp_22.5",
            "skillId": "cpp_skill_22_5",
            "moduleId": "cpp_unit_22",
            "courseId": "cpp",
            "title": "LCS, Edit Distance & Interval DP",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_22",
      "unitId": "cpp_unit_22",
      "title": "CP Track: Advanced Contest Dynamic Programming Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in CP Track: Advanced Contest Dynamic Programming.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_23",
    "courseId": "cpp",
    "unitNumber": 23,
    "title": "Unit 23: CP Track: Contest Graphs, LCA, SCC & Lazy Segment Trees",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of CP Track: Contest Graphs, LCA, SCC & Lazy Segment Trees.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "cpp_skill_23_1",
        "unitId": "cpp_unit_23",
        "title": "Lowest Common Ancestor (LCA) via Binary Lifting",
        "slug": "cp_lca_binary_lifting",
        "description": "Master Lowest Common Ancestor (LCA) via Binary Lifting through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_22_5",
        "lessons": [
          {
            "id": "cpp_23.1",
            "skillId": "cpp_skill_23_1",
            "moduleId": "cpp_unit_23",
            "courseId": "cpp",
            "title": "Lowest Common Ancestor (LCA) via Binary Lifting",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_23_2",
        "unitId": "cpp_unit_23",
        "title": "Strongly Connected Components (Kosaraju & Tarjan)",
        "slug": "cp_scc_tarjan",
        "description": "Master Strongly Connected Components (Kosaraju & Tarjan) through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_23_1",
        "lessons": [
          {
            "id": "cpp_23.2",
            "skillId": "cpp_skill_23_2",
            "moduleId": "cpp_unit_23",
            "courseId": "cpp",
            "title": "Strongly Connected Components (Kosaraju & Tarjan)",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "cpp_skill_23_3",
        "unitId": "cpp_unit_23",
        "title": "Lazy Propagation in Segment Trees",
        "slug": "cp_lazy_segtree",
        "description": "Master Lazy Propagation in Segment Trees through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_23_2",
        "lessons": [
          {
            "id": "cpp_23.3",
            "skillId": "cpp_skill_23_3",
            "moduleId": "cpp_unit_23",
            "courseId": "cpp",
            "title": "Lazy Propagation in Segment Trees",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_23_4",
        "unitId": "cpp_unit_23",
        "title": "Euler Tour & Flattening Trees for Subtree Queries",
        "slug": "cp_euler_tour",
        "description": "Master Euler Tour & Flattening Trees for Subtree Queries through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_23_3",
        "lessons": [
          {
            "id": "cpp_23.4",
            "skillId": "cpp_skill_23_4",
            "moduleId": "cpp_unit_23",
            "courseId": "cpp",
            "title": "Euler Tour & Flattening Trees for Subtree Queries",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "cpp_skill_23_5",
        "unitId": "cpp_unit_23",
        "title": "0-1 BFS & Multi-Source BFS",
        "slug": "cp_01_bfs",
        "description": "Master 0-1 BFS & Multi-Source BFS through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_23_4",
        "lessons": [
          {
            "id": "cpp_23.5",
            "skillId": "cpp_skill_23_5",
            "moduleId": "cpp_unit_23",
            "courseId": "cpp",
            "title": "0-1 BFS & Multi-Source BFS",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_23",
      "unitId": "cpp_unit_23",
      "title": "CP Track: Contest Graphs, LCA, SCC & Lazy Segment Trees Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in CP Track: Contest Graphs, LCA, SCC & Lazy Segment Trees.",
      "status": "locked",
      "xpReward": 150
    }
  },
  {
    "id": "cpp_unit_24",
    "courseId": "cpp",
    "unitNumber": 24,
    "title": "Unit 24: CP Track: Contest Strategy, Fast I/O & Stress Testing",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Deep systems & algorithmic mastery of CP Track: Contest Strategy, Fast I/O & Stress Testing.",
    "themeColor": "#0D9488",
    "accentBg": "#F0FDFA",
    "skills": [
      {
        "id": "cpp_skill_24_1",
        "unitId": "cpp_unit_24",
        "title": "Fast I/O & Contest Template Discipline",
        "slug": "cp_fast_io_template",
        "description": "Master Fast I/O & Contest Template Discipline through 16 systems & algorithmic C++ exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_23_5",
        "lessons": [
          {
            "id": "cpp_24.1",
            "skillId": "cpp_skill_24_1",
            "moduleId": "cpp_unit_24",
            "courseId": "cpp",
            "title": "Fast I/O & Contest Template Discipline",
            "order": 1,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "cpp_skill_24_2",
        "unitId": "cpp_unit_24",
        "title": "Stress Testing Against Brute Force",
        "slug": "cp_stress_testing",
        "description": "Master Stress Testing Against Brute Force through 16 systems & algorithmic C++ exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_24_1",
        "lessons": [
          {
            "id": "cpp_24.2",
            "skillId": "cpp_skill_24_2",
            "moduleId": "cpp_unit_24",
            "courseId": "cpp",
            "title": "Stress Testing Against Brute Force",
            "order": 2,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "cpp_skill_24_3",
        "unitId": "cpp_unit_24",
        "title": "Interactive Contest Problems",
        "slug": "cp_interactive_problems",
        "description": "Master Interactive Contest Problems through 16 systems & algorithmic C++ exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_24_2",
        "lessons": [
          {
            "id": "cpp_24.3",
            "skillId": "cpp_skill_24_3",
            "moduleId": "cpp_unit_24",
            "courseId": "cpp",
            "title": "Interactive Contest Problems",
            "order": 3,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "cpp_skill_24_4",
        "unitId": "cpp_unit_24",
        "title": "Edge Cases & Common Contest Pitfalls",
        "slug": "cp_edge_cases",
        "description": "Master Edge Cases & Common Contest Pitfalls through 16 systems & algorithmic C++ exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_24_3",
        "lessons": [
          {
            "id": "cpp_24.4",
            "skillId": "cpp_skill_24_4",
            "moduleId": "cpp_unit_24",
            "courseId": "cpp",
            "title": "Edge Cases & Common Contest Pitfalls",
            "order": 4,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "cpp_skill_24_5",
        "unitId": "cpp_unit_24",
        "title": "Contest Mastery & Timed Problem-Solving Protocol",
        "slug": "cp_timed_mastery",
        "description": "Master Contest Mastery & Timed Problem-Solving Protocol through 16 systems & algorithmic C++ exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "cpp_skill_24_4",
        "lessons": [
          {
            "id": "cpp_24.5",
            "skillId": "cpp_skill_24_5",
            "moduleId": "cpp_unit_24",
            "courseId": "cpp",
            "title": "Contest Mastery & Timed Problem-Solving Protocol",
            "order": 5,
            "estimatedMinutes": 16,
            "xpReward": 40,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      }
    ],
    "checkpoint": {
      "id": "chk_cpp_unit_24",
      "unitId": "cpp_unit_24",
      "title": "CP Track: Contest Strategy, Fast I/O & Stress Testing Checkpoint",
      "description": "Demonstrate mastery of all C++ concepts in CP Track: Contest Strategy, Fast I/O & Stress Testing.",
      "status": "locked",
      "xpReward": 150
    }
  }
]
};
