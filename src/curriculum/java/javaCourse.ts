import { LearningCourse } from '../../types';

export const JAVA_COURSE: LearningCourse = {
  id: 'java',
  title: 'Java Engineering Track',
  slug: 'java',
  icon: 'Coffee',
  description: 'Complete 16-stage, 19-unit Java engineering track from JDK/JVM foundations and OOP to Collections, Concurrency, DSA, Spring Boot, Microservices, and Distributed Systems.',
  pathType: 'career_track',
  units: [
  {
    "id": "java_unit_01",
    "courseId": "java",
    "unitNumber": 1,
    "title": "Unit 1: Java Foundations, JVM & Core Syntax",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Java Foundations, JVM & Core Syntax.",
    "themeColor": "#EA580C",
    "accentBg": "#FFF7ED",
    "skills": [
      {
        "id": "java_skill_1_1",
        "unitId": "java_unit_01",
        "title": "What Java Is: JDK, JRE & JVM",
        "slug": "java_jdk_jre_jvm",
        "description": "Master What Java Is: JDK, JRE & JVM through 16 interactive Java exercises.",
        "order": 1,
        "status": "unlocked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "lessons": [
          {
            "id": "java_1.1",
            "skillId": "java_skill_1_1",
            "moduleId": "java_unit_01",
            "courseId": "java",
            "title": "What Java Is: JDK, JRE & JVM",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_1_2",
        "unitId": "java_unit_01",
        "title": "Variables, Primitive Data Types & Type Casting",
        "slug": "java_variables_primitives",
        "description": "Master Variables, Primitive Data Types & Type Casting through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_1_1",
        "lessons": [
          {
            "id": "java_1.2",
            "skillId": "java_skill_1_2",
            "moduleId": "java_unit_01",
            "courseId": "java",
            "title": "Variables, Primitive Data Types & Type Casting",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_1_3",
        "unitId": "java_unit_01",
        "title": "Operators, Expressions & Precedence",
        "slug": "java_operators_expressions",
        "description": "Master Operators, Expressions & Precedence through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_1_2",
        "lessons": [
          {
            "id": "java_1.3",
            "skillId": "java_skill_1_3",
            "moduleId": "java_unit_01",
            "courseId": "java",
            "title": "Operators, Expressions & Precedence",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_1_4",
        "unitId": "java_unit_01",
        "title": "Console Input/Output & Scanner Fundamentals",
        "slug": "java_io_scanner",
        "description": "Master Console Input/Output & Scanner Fundamentals through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_1_3",
        "lessons": [
          {
            "id": "java_1.4",
            "skillId": "java_skill_1_4",
            "moduleId": "java_unit_01",
            "courseId": "java",
            "title": "Console Input/Output & Scanner Fundamentals",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_1_5",
        "unitId": "java_unit_01",
        "title": "Comments, Javadoc & Basic Debugging",
        "slug": "java_comments_debugging",
        "description": "Master Comments, Javadoc & Basic Debugging through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_1_4",
        "lessons": [
          {
            "id": "java_1.5",
            "skillId": "java_skill_1_5",
            "moduleId": "java_unit_01",
            "courseId": "java",
            "title": "Comments, Javadoc & Basic Debugging",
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
      "id": "chk_java_unit_01",
      "unitId": "java_unit_01",
      "title": "Java Foundations, JVM & Core Syntax Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Java Foundations, JVM & Core Syntax.",
      "status": "unlocked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_02",
    "courseId": "java",
    "unitNumber": 2,
    "title": "Unit 2: Control Flow, Switch & Pattern Loops",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Control Flow, Switch & Pattern Loops.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "java_skill_2_1",
        "unitId": "java_unit_02",
        "title": "Boolean Expressions & Conditional Branching",
        "slug": "java_conditionals",
        "description": "Master Boolean Expressions & Conditional Branching through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_1_5",
        "lessons": [
          {
            "id": "java_2.1",
            "skillId": "java_skill_2_1",
            "moduleId": "java_unit_02",
            "courseId": "java",
            "title": "Boolean Expressions & Conditional Branching",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_2_2",
        "unitId": "java_unit_02",
        "title": "Switch Statements & Modern Switch Expressions",
        "slug": "java_switch",
        "description": "Master Switch Statements & Modern Switch Expressions through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_2_1",
        "lessons": [
          {
            "id": "java_2.2",
            "skillId": "java_skill_2_2",
            "moduleId": "java_unit_02",
            "courseId": "java",
            "title": "Switch Statements & Modern Switch Expressions",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_2_3",
        "unitId": "java_unit_02",
        "title": "for, while & do-while Loops",
        "slug": "java_loops",
        "description": "Master for, while & do-while Loops through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_2_2",
        "lessons": [
          {
            "id": "java_2.3",
            "skillId": "java_skill_2_3",
            "moduleId": "java_unit_02",
            "courseId": "java",
            "title": "for, while & do-while Loops",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_2_4",
        "unitId": "java_unit_02",
        "title": "break, continue & Loop Control",
        "slug": "java_break_continue",
        "description": "Master break, continue & Loop Control through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_2_3",
        "lessons": [
          {
            "id": "java_2.4",
            "skillId": "java_skill_2_4",
            "moduleId": "java_unit_02",
            "courseId": "java",
            "title": "break, continue & Loop Control",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_2_5",
        "unitId": "java_unit_02",
        "title": "Nested Loops & Pattern Drills",
        "slug": "java_nested_loops_patterns",
        "description": "Master Nested Loops & Pattern Drills through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_2_4",
        "lessons": [
          {
            "id": "java_2.5",
            "skillId": "java_skill_2_5",
            "moduleId": "java_unit_02",
            "courseId": "java",
            "title": "Nested Loops & Pattern Drills",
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
      "id": "chk_java_unit_02",
      "unitId": "java_unit_02",
      "title": "Control Flow, Switch & Pattern Loops Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Control Flow, Switch & Pattern Loops.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_03",
    "courseId": "java",
    "unitNumber": 3,
    "title": "Unit 3: Arrays, Matrices & String Manipulation",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Arrays, Matrices & String Manipulation.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "java_skill_3_1",
        "unitId": "java_unit_03",
        "title": "1D Arrays, Bounds & Traversal",
        "slug": "java_1d_arrays",
        "description": "Master 1D Arrays, Bounds & Traversal through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_2_5",
        "lessons": [
          {
            "id": "java_3.1",
            "skillId": "java_skill_3_1",
            "moduleId": "java_unit_03",
            "courseId": "java",
            "title": "1D Arrays, Bounds & Traversal",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_3_2",
        "unitId": "java_unit_03",
        "title": "Multidimensional Arrays (2D Matrices)",
        "slug": "java_2d_arrays",
        "description": "Master Multidimensional Arrays (2D Matrices) through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_3_1",
        "lessons": [
          {
            "id": "java_3.2",
            "skillId": "java_skill_3_2",
            "moduleId": "java_unit_03",
            "courseId": "java",
            "title": "Multidimensional Arrays (2D Matrices)",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_3_3",
        "unitId": "java_unit_03",
        "title": "Strings, Immutability & String Pool",
        "slug": "java_strings_pool",
        "description": "Master Strings, Immutability & String Pool through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_3_2",
        "lessons": [
          {
            "id": "java_3.3",
            "skillId": "java_skill_3_3",
            "moduleId": "java_unit_03",
            "courseId": "java",
            "title": "Strings, Immutability & String Pool",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_3_4",
        "unitId": "java_unit_03",
        "title": "StringBuilder & StringBuffer",
        "slug": "java_stringbuilder_stringbuffer",
        "description": "Master StringBuilder & StringBuffer through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_3_3",
        "lessons": [
          {
            "id": "java_3.4",
            "skillId": "java_skill_3_4",
            "moduleId": "java_unit_03",
            "courseId": "java",
            "title": "StringBuilder & StringBuffer",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_3_5",
        "unitId": "java_unit_03",
        "title": "Array Searching & Sorting Fundamentals",
        "slug": "java_array_search_sort",
        "description": "Master Array Searching & Sorting Fundamentals through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_3_4",
        "lessons": [
          {
            "id": "java_3.5",
            "skillId": "java_skill_3_5",
            "moduleId": "java_unit_03",
            "courseId": "java",
            "title": "Array Searching & Sorting Fundamentals",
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
      "id": "chk_java_unit_03",
      "unitId": "java_unit_03",
      "title": "Arrays, Matrices & String Manipulation Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Arrays, Matrices & String Manipulation.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_04",
    "courseId": "java",
    "unitNumber": 4,
    "title": "Unit 4: Methods, Overloading, Recursion & Varargs",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Methods, Overloading, Recursion & Varargs.",
    "themeColor": "#059669",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "java_skill_4_1",
        "unitId": "java_unit_04",
        "title": "Method Declarations, Parameters & Return Types",
        "slug": "java_methods_basics",
        "description": "Master Method Declarations, Parameters & Return Types through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_3_5",
        "lessons": [
          {
            "id": "java_4.1",
            "skillId": "java_skill_4_1",
            "moduleId": "java_unit_04",
            "courseId": "java",
            "title": "Method Declarations, Parameters & Return Types",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_4_2",
        "unitId": "java_unit_04",
        "title": "Method Overloading & Signature Resolution",
        "slug": "java_method_overloading",
        "description": "Master Method Overloading & Signature Resolution through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_4_1",
        "lessons": [
          {
            "id": "java_4.2",
            "skillId": "java_skill_4_2",
            "moduleId": "java_unit_04",
            "courseId": "java",
            "title": "Method Overloading & Signature Resolution",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_4_3",
        "unitId": "java_unit_04",
        "title": "Recursion & Call Stack Mechanics",
        "slug": "java_recursion",
        "description": "Master Recursion & Call Stack Mechanics through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_4_2",
        "lessons": [
          {
            "id": "java_4.3",
            "skillId": "java_skill_4_3",
            "moduleId": "java_unit_04",
            "courseId": "java",
            "title": "Recursion & Call Stack Mechanics",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_4_4",
        "unitId": "java_unit_04",
        "title": "Scope, Static Members & Constants",
        "slug": "java_scope_static",
        "description": "Master Scope, Static Members & Constants through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_4_3",
        "lessons": [
          {
            "id": "java_4.4",
            "skillId": "java_skill_4_4",
            "moduleId": "java_unit_04",
            "courseId": "java",
            "title": "Scope, Static Members & Constants",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_4_5",
        "unitId": "java_unit_04",
        "title": "Variable Arguments (Varargs)",
        "slug": "java_varargs",
        "description": "Master Variable Arguments (Varargs) through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_4_4",
        "lessons": [
          {
            "id": "java_4.5",
            "skillId": "java_skill_4_5",
            "moduleId": "java_unit_04",
            "courseId": "java",
            "title": "Variable Arguments (Varargs)",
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
      "id": "chk_java_unit_04",
      "unitId": "java_unit_04",
      "title": "Methods, Overloading, Recursion & Varargs Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Methods, Overloading, Recursion & Varargs.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_05",
    "courseId": "java",
    "unitNumber": 5,
    "title": "Unit 5: Object-Oriented Programming: Classes & Encapsulation",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Object-Oriented Programming: Classes & Encapsulation.",
    "themeColor": "#2563EB",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "java_skill_5_1",
        "unitId": "java_unit_05",
        "title": "Classes, Objects & Heap Memory",
        "slug": "java_classes_objects",
        "description": "Master Classes, Objects & Heap Memory through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_4_5",
        "lessons": [
          {
            "id": "java_5.1",
            "skillId": "java_skill_5_1",
            "moduleId": "java_unit_05",
            "courseId": "java",
            "title": "Classes, Objects & Heap Memory",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_5_2",
        "unitId": "java_unit_05",
        "title": "Constructors, this() Chaining & Defaults",
        "slug": "java_constructors",
        "description": "Master Constructors, this() Chaining & Defaults through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_5_1",
        "lessons": [
          {
            "id": "java_5.2",
            "skillId": "java_skill_5_2",
            "moduleId": "java_unit_05",
            "courseId": "java",
            "title": "Constructors, this() Chaining & Defaults",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_5_3",
        "unitId": "java_unit_05",
        "title": "Encapsulation & Invariant Protection",
        "slug": "java_encapsulation",
        "description": "Master Encapsulation & Invariant Protection through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_5_2",
        "lessons": [
          {
            "id": "java_5.3",
            "skillId": "java_skill_5_3",
            "moduleId": "java_unit_05",
            "courseId": "java",
            "title": "Encapsulation & Invariant Protection",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_5_4",
        "unitId": "java_unit_05",
        "title": "Access Modifiers & Packages",
        "slug": "java_access_modifiers_packages",
        "description": "Master Access Modifiers & Packages through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_5_3",
        "lessons": [
          {
            "id": "java_5.4",
            "skillId": "java_skill_5_4",
            "moduleId": "java_unit_05",
            "courseId": "java",
            "title": "Access Modifiers & Packages",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_5_5",
        "unitId": "java_unit_05",
        "title": "Nested & Static Inner Classes",
        "slug": "java_nested_classes",
        "description": "Master Nested & Static Inner Classes through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_5_4",
        "lessons": [
          {
            "id": "java_5.5",
            "skillId": "java_skill_5_5",
            "moduleId": "java_unit_05",
            "courseId": "java",
            "title": "Nested & Static Inner Classes",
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
      "id": "chk_java_unit_05",
      "unitId": "java_unit_05",
      "title": "Object-Oriented Programming: Classes & Encapsulation Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Object-Oriented Programming: Classes & Encapsulation.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_06",
    "courseId": "java",
    "unitNumber": 6,
    "title": "Unit 6: Inheritance, Polymorphism, Interfaces & Composition",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Inheritance, Polymorphism, Interfaces & Composition.",
    "themeColor": "#7C3AED",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "java_skill_6_1",
        "unitId": "java_unit_06",
        "title": "Inheritance, super() & @Override",
        "slug": "java_inheritance_override",
        "description": "Master Inheritance, super() & @Override through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_5_5",
        "lessons": [
          {
            "id": "java_6.1",
            "skillId": "java_skill_6_1",
            "moduleId": "java_unit_06",
            "courseId": "java",
            "title": "Inheritance, super() & @Override",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_6_2",
        "unitId": "java_unit_06",
        "title": "Runtime Polymorphism & Dynamic Dispatch",
        "slug": "java_polymorphism",
        "description": "Master Runtime Polymorphism & Dynamic Dispatch through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_6_1",
        "lessons": [
          {
            "id": "java_6.2",
            "skillId": "java_skill_6_2",
            "moduleId": "java_unit_06",
            "courseId": "java",
            "title": "Runtime Polymorphism & Dynamic Dispatch",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_6_3",
        "unitId": "java_unit_06",
        "title": "Abstract Classes vs Interfaces",
        "slug": "java_abstract_vs_interface",
        "description": "Master Abstract Classes vs Interfaces through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_6_2",
        "lessons": [
          {
            "id": "java_6.3",
            "skillId": "java_skill_6_3",
            "moduleId": "java_unit_06",
            "courseId": "java",
            "title": "Abstract Classes vs Interfaces",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_6_4",
        "unitId": "java_unit_06",
        "title": "Composition Over Inheritance",
        "slug": "java_composition",
        "description": "Master Composition Over Inheritance through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_6_3",
        "lessons": [
          {
            "id": "java_6.4",
            "skillId": "java_skill_6_4",
            "moduleId": "java_unit_06",
            "courseId": "java",
            "title": "Composition Over Inheritance",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_6_5",
        "unitId": "java_unit_06",
        "title": "equals(), hashCode() & toString() Contracts",
        "slug": "java_equals_hashcode_tostring",
        "description": "Master equals(), hashCode() & toString() Contracts through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_6_4",
        "lessons": [
          {
            "id": "java_6.5",
            "skillId": "java_skill_6_5",
            "moduleId": "java_unit_06",
            "courseId": "java",
            "title": "equals(), hashCode() & toString() Contracts",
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
      "id": "chk_java_unit_06",
      "unitId": "java_unit_06",
      "title": "Inheritance, Polymorphism, Interfaces & Composition Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Inheritance, Polymorphism, Interfaces & Composition.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_07",
    "courseId": "java",
    "unitNumber": 7,
    "title": "Unit 7: Generics & Java Collections Framework",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Generics & Java Collections Framework.",
    "themeColor": "#0891B2",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "java_skill_7_1",
        "unitId": "java_unit_07",
        "title": "Generics, Type Parameters & Bounded Wildcards",
        "slug": "java_generics_wildcards",
        "description": "Master Generics, Type Parameters & Bounded Wildcards through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_6_5",
        "lessons": [
          {
            "id": "java_7.1",
            "skillId": "java_skill_7_1",
            "moduleId": "java_unit_07",
            "courseId": "java",
            "title": "Generics, Type Parameters & Bounded Wildcards",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_7_2",
        "unitId": "java_unit_07",
        "title": "ArrayList vs LinkedList & List Operations",
        "slug": "java_arraylist_linkedlist",
        "description": "Master ArrayList vs LinkedList & List Operations through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_7_1",
        "lessons": [
          {
            "id": "java_7.2",
            "skillId": "java_skill_7_2",
            "moduleId": "java_unit_07",
            "courseId": "java",
            "title": "ArrayList vs LinkedList & List Operations",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_7_3",
        "unitId": "java_unit_07",
        "title": "HashMap, LinkedHashMap & TreeMap",
        "slug": "java_hashmap_treemap",
        "description": "Master HashMap, LinkedHashMap & TreeMap through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_7_2",
        "lessons": [
          {
            "id": "java_7.3",
            "skillId": "java_skill_7_3",
            "moduleId": "java_unit_07",
            "courseId": "java",
            "title": "HashMap, LinkedHashMap & TreeMap",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_7_4",
        "unitId": "java_unit_07",
        "title": "HashSet, TreeSet & Set Operations",
        "slug": "java_hashset_treeset",
        "description": "Master HashSet, TreeSet & Set Operations through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_7_3",
        "lessons": [
          {
            "id": "java_7.4",
            "skillId": "java_skill_7_4",
            "moduleId": "java_unit_07",
            "courseId": "java",
            "title": "HashSet, TreeSet & Set Operations",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_7_5",
        "unitId": "java_unit_07",
        "title": "Iterators & ConcurrentModificationException",
        "slug": "java_iterators",
        "description": "Master Iterators & ConcurrentModificationException through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_7_4",
        "lessons": [
          {
            "id": "java_7.5",
            "skillId": "java_skill_7_5",
            "moduleId": "java_unit_07",
            "courseId": "java",
            "title": "Iterators & ConcurrentModificationException",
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
      "id": "chk_java_unit_07",
      "unitId": "java_unit_07",
      "title": "Generics & Java Collections Framework Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Generics & Java Collections Framework.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_08",
    "courseId": "java",
    "unitNumber": 8,
    "title": "Unit 8: Comparable, Enums, Records, Annotations & Reflection",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Comparable, Enums, Records, Annotations & Reflection.",
    "themeColor": "#DB2777",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "java_skill_8_1",
        "unitId": "java_unit_08",
        "title": "Comparable vs Comparator",
        "slug": "java_comparable_comparator",
        "description": "Master Comparable vs Comparator through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_7_5",
        "lessons": [
          {
            "id": "java_8.1",
            "skillId": "java_skill_8_1",
            "moduleId": "java_unit_08",
            "courseId": "java",
            "title": "Comparable vs Comparator",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_8_2",
        "unitId": "java_unit_08",
        "title": "Rich Java Enums & EnumSet/EnumMap",
        "slug": "java_enums",
        "description": "Master Rich Java Enums & EnumSet/EnumMap through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_8_1",
        "lessons": [
          {
            "id": "java_8.2",
            "skillId": "java_skill_8_2",
            "moduleId": "java_unit_08",
            "courseId": "java",
            "title": "Rich Java Enums & EnumSet/EnumMap",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_8_3",
        "unitId": "java_unit_08",
        "title": "Java Records & Compact Constructors",
        "slug": "java_records",
        "description": "Master Java Records & Compact Constructors through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_8_2",
        "lessons": [
          {
            "id": "java_8.3",
            "skillId": "java_skill_8_3",
            "moduleId": "java_unit_08",
            "courseId": "java",
            "title": "Java Records & Compact Constructors",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_8_4",
        "unitId": "java_unit_08",
        "title": "Annotations & Compile-Time Metadata",
        "slug": "java_annotations",
        "description": "Master Annotations & Compile-Time Metadata through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_8_3",
        "lessons": [
          {
            "id": "java_8.4",
            "skillId": "java_skill_8_4",
            "moduleId": "java_unit_08",
            "courseId": "java",
            "title": "Annotations & Compile-Time Metadata",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_8_5",
        "unitId": "java_unit_08",
        "title": "Reflection Fundamentals",
        "slug": "java_reflection",
        "description": "Master Reflection Fundamentals through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_8_4",
        "lessons": [
          {
            "id": "java_8.5",
            "skillId": "java_skill_8_5",
            "moduleId": "java_unit_08",
            "courseId": "java",
            "title": "Reflection Fundamentals",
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
      "id": "chk_java_unit_08",
      "unitId": "java_unit_08",
      "title": "Comparable, Enums, Records, Annotations & Reflection Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Comparable, Enums, Records, Annotations & Reflection.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_09",
    "courseId": "java",
    "unitNumber": 9,
    "title": "Unit 9: Exception Handling, File I/O & NIO.2",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Exception Handling, File I/O & NIO.2.",
    "themeColor": "#EA580C",
    "accentBg": "#FFF7ED",
    "skills": [
      {
        "id": "java_skill_9_1",
        "unitId": "java_unit_09",
        "title": "Exception Hierarchy: Checked vs Unchecked",
        "slug": "java_exception_hierarchy",
        "description": "Master Exception Hierarchy: Checked vs Unchecked through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_8_5",
        "lessons": [
          {
            "id": "java_9.1",
            "skillId": "java_skill_9_1",
            "moduleId": "java_unit_09",
            "courseId": "java",
            "title": "Exception Hierarchy: Checked vs Unchecked",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_9_2",
        "unitId": "java_unit_09",
        "title": "Custom Domain Exceptions & Try-With-Resources",
        "slug": "java_custom_exceptions_twr",
        "description": "Master Custom Domain Exceptions & Try-With-Resources through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_9_1",
        "lessons": [
          {
            "id": "java_9.2",
            "skillId": "java_skill_9_2",
            "moduleId": "java_unit_09",
            "courseId": "java",
            "title": "Custom Domain Exceptions & Try-With-Resources",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_9_3",
        "unitId": "java_unit_09",
        "title": "Classic File I/O & Buffered Streams",
        "slug": "java_file_io_streams",
        "description": "Master Classic File I/O & Buffered Streams through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_9_2",
        "lessons": [
          {
            "id": "java_9.3",
            "skillId": "java_skill_9_3",
            "moduleId": "java_unit_09",
            "courseId": "java",
            "title": "Classic File I/O & Buffered Streams",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_9_4",
        "unitId": "java_unit_09",
        "title": "Modern Java NIO.2 (Path, Files)",
        "slug": "java_nio2_files",
        "description": "Master Modern Java NIO.2 (Path, Files) through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_9_3",
        "lessons": [
          {
            "id": "java_9.4",
            "skillId": "java_skill_9_4",
            "moduleId": "java_unit_09",
            "courseId": "java",
            "title": "Modern Java NIO.2 (Path, Files)",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_9_5",
        "unitId": "java_unit_09",
        "title": "Serialization & JSON Alternatives",
        "slug": "java_serialization",
        "description": "Master Serialization & JSON Alternatives through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_9_4",
        "lessons": [
          {
            "id": "java_9.5",
            "skillId": "java_skill_9_5",
            "moduleId": "java_unit_09",
            "courseId": "java",
            "title": "Serialization & JSON Alternatives",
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
      "id": "chk_java_unit_09",
      "unitId": "java_unit_09",
      "title": "Exception Handling, File I/O & NIO.2 Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Exception Handling, File I/O & NIO.2.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_10",
    "courseId": "java",
    "unitNumber": 10,
    "title": "Unit 10: Modern Java: Lambdas, Streams, Optional & Pattern Matching",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Modern Java: Lambdas, Streams, Optional & Pattern Matching.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "java_skill_10_1",
        "unitId": "java_unit_10",
        "title": "Lambda Expressions & Functional Interfaces",
        "slug": "java_lambdas_functional",
        "description": "Master Lambda Expressions & Functional Interfaces through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_9_5",
        "lessons": [
          {
            "id": "java_10.1",
            "skillId": "java_skill_10_1",
            "moduleId": "java_unit_10",
            "courseId": "java",
            "title": "Lambda Expressions & Functional Interfaces",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_10_2",
        "unitId": "java_unit_10",
        "title": "Stream API Pipelines (filter, map, collect)",
        "slug": "java_stream_api",
        "description": "Master Stream API Pipelines (filter, map, collect) through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_10_1",
        "lessons": [
          {
            "id": "java_10.2",
            "skillId": "java_skill_10_2",
            "moduleId": "java_unit_10",
            "courseId": "java",
            "title": "Stream API Pipelines (filter, map, collect)",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_10_3",
        "unitId": "java_unit_10",
        "title": "Optional<T> & Null-Safe Design",
        "slug": "java_optional",
        "description": "Master Optional<T> & Null-Safe Design through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_10_2",
        "lessons": [
          {
            "id": "java_10.3",
            "skillId": "java_skill_10_3",
            "moduleId": "java_unit_10",
            "courseId": "java",
            "title": "Optional<T> & Null-Safe Design",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_10_4",
        "unitId": "java_unit_10",
        "title": "Method References (::) & Collectors",
        "slug": "java_method_references",
        "description": "Master Method References (::) & Collectors through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "code",
        "requiresSkillId": "java_skill_10_3",
        "lessons": [
          {
            "id": "java_10.4",
            "skillId": "java_skill_10_4",
            "moduleId": "java_unit_10",
            "courseId": "java",
            "title": "Method References (::) & Collectors",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_10_5",
        "unitId": "java_unit_10",
        "title": "Sealed Classes & Pattern Matching (Java 17–21)",
        "slug": "java_sealed_pattern_matching",
        "description": "Master Sealed Classes & Pattern Matching (Java 17–21) through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "box",
        "requiresSkillId": "java_skill_10_4",
        "lessons": [
          {
            "id": "java_10.5",
            "skillId": "java_skill_10_5",
            "moduleId": "java_unit_10",
            "courseId": "java",
            "title": "Sealed Classes & Pattern Matching (Java 17–21)",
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
      "id": "chk_java_unit_10",
      "unitId": "java_unit_10",
      "title": "Modern Java: Lambdas, Streams, Optional & Pattern Matching Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Modern Java: Lambdas, Streams, Optional & Pattern Matching.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_11",
    "courseId": "java",
    "unitNumber": 11,
    "title": "Unit 11: Concurrency, Multithreading & Virtual Threads",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Concurrency, Multithreading & Virtual Threads.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "java_skill_11_1",
        "unitId": "java_unit_11",
        "title": "Threads, Runnable & Thread Lifecycle",
        "slug": "java_threads_runnable",
        "description": "Master Threads, Runnable & Thread Lifecycle through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_10_5",
        "lessons": [
          {
            "id": "java_11.1",
            "skillId": "java_skill_11_1",
            "moduleId": "java_unit_11",
            "courseId": "java",
            "title": "Threads, Runnable & Thread Lifecycle",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_11_2",
        "unitId": "java_unit_11",
        "title": "Race Conditions, synchronized & ReentrantLock",
        "slug": "java_synchronization_locks",
        "description": "Master Race Conditions, synchronized & ReentrantLock through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_11_1",
        "lessons": [
          {
            "id": "java_11.2",
            "skillId": "java_skill_11_2",
            "moduleId": "java_unit_11",
            "courseId": "java",
            "title": "Race Conditions, synchronized & ReentrantLock",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_11_3",
        "unitId": "java_unit_11",
        "title": "Executors, Thread Pools & Callable/Future",
        "slug": "java_executors_futures",
        "description": "Master Executors, Thread Pools & Callable/Future through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_11_2",
        "lessons": [
          {
            "id": "java_11.3",
            "skillId": "java_skill_11_3",
            "moduleId": "java_unit_11",
            "courseId": "java",
            "title": "Executors, Thread Pools & Callable/Future",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_11_4",
        "unitId": "java_unit_11",
        "title": "CompletableFuture & Async Pipelines",
        "slug": "java_completable_future",
        "description": "Master CompletableFuture & Async Pipelines through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_11_3",
        "lessons": [
          {
            "id": "java_11.4",
            "skillId": "java_skill_11_4",
            "moduleId": "java_unit_11",
            "courseId": "java",
            "title": "CompletableFuture & Async Pipelines",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_11_5",
        "unitId": "java_unit_11",
        "title": "Concurrent Collections, Deadlocks & Virtual Threads",
        "slug": "java_concurrent_virtual_threads",
        "description": "Master Concurrent Collections, Deadlocks & Virtual Threads through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "zap",
        "requiresSkillId": "java_skill_11_4",
        "lessons": [
          {
            "id": "java_11.5",
            "skillId": "java_skill_11_5",
            "moduleId": "java_unit_11",
            "courseId": "java",
            "title": "Concurrent Collections, Deadlocks & Virtual Threads",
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
      "id": "chk_java_unit_11",
      "unitId": "java_unit_11",
      "title": "Concurrency, Multithreading & Virtual Threads Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Concurrency, Multithreading & Virtual Threads.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_12",
    "courseId": "java",
    "unitNumber": 12,
    "title": "Unit 12: DSA in Java: Complexity, Arrays, Lists, Stacks, Queues & Hashing",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of DSA in Java: Complexity, Arrays, Lists, Stacks, Queues & Hashing.",
    "themeColor": "#059669",
    "accentBg": "#ECFDF5",
    "skills": [
      {
        "id": "java_skill_12_1",
        "unitId": "java_unit_12",
        "title": "Time/Space Complexity & Two-Pointer Arrays",
        "slug": "java_dsa_arrays_two_pointers",
        "description": "Master Time/Space Complexity & Two-Pointer Arrays through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_11_5",
        "lessons": [
          {
            "id": "java_12.1",
            "skillId": "java_skill_12_1",
            "moduleId": "java_unit_12",
            "courseId": "java",
            "title": "Time/Space Complexity & Two-Pointer Arrays",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_12_2",
        "unitId": "java_unit_12",
        "title": "Singly Linked Lists & Fast/Slow Pointers",
        "slug": "java_dsa_linked_lists",
        "description": "Master Singly Linked Lists & Fast/Slow Pointers through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_12_1",
        "lessons": [
          {
            "id": "java_12.2",
            "skillId": "java_skill_12_2",
            "moduleId": "java_unit_12",
            "courseId": "java",
            "title": "Singly Linked Lists & Fast/Slow Pointers",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_12_3",
        "unitId": "java_unit_12",
        "title": "Stacks & Monotonic Stack Patterns",
        "slug": "java_dsa_stacks",
        "description": "Master Stacks & Monotonic Stack Patterns through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_12_2",
        "lessons": [
          {
            "id": "java_12.3",
            "skillId": "java_skill_12_3",
            "moduleId": "java_unit_12",
            "courseId": "java",
            "title": "Stacks & Monotonic Stack Patterns",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_12_4",
        "unitId": "java_unit_12",
        "title": "Queues, Deques & Sliding Window",
        "slug": "java_dsa_queues_sliding_window",
        "description": "Master Queues, Deques & Sliding Window through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_12_3",
        "lessons": [
          {
            "id": "java_12.4",
            "skillId": "java_skill_12_4",
            "moduleId": "java_unit_12",
            "courseId": "java",
            "title": "Queues, Deques & Sliding Window",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_12_5",
        "unitId": "java_unit_12",
        "title": "Hashing Patterns: Two Sum, Anagrams & Frequency Maps",
        "slug": "java_dsa_hashing",
        "description": "Master Hashing Patterns: Two Sum, Anagrams & Frequency Maps through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_12_4",
        "lessons": [
          {
            "id": "java_12.5",
            "skillId": "java_skill_12_5",
            "moduleId": "java_unit_12",
            "courseId": "java",
            "title": "Hashing Patterns: Two Sum, Anagrams & Frequency Maps",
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
      "id": "chk_java_unit_12",
      "unitId": "java_unit_12",
      "title": "DSA in Java: Complexity, Arrays, Lists, Stacks, Queues & Hashing Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in DSA in Java: Complexity, Arrays, Lists, Stacks, Queues & Hashing.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_13",
    "courseId": "java",
    "unitNumber": 13,
    "title": "Unit 13: DSA in Java: Trees, BSTs, Heaps, Graphs & Sorting",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of DSA in Java: Trees, BSTs, Heaps, Graphs & Sorting.",
    "themeColor": "#2563EB",
    "accentBg": "#EFF6FF",
    "skills": [
      {
        "id": "java_skill_13_1",
        "unitId": "java_unit_13",
        "title": "Binary Trees, DFS Traversals & BFS Level Order",
        "slug": "java_dsa_binary_trees",
        "description": "Master Binary Trees, DFS Traversals & BFS Level Order through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_12_5",
        "lessons": [
          {
            "id": "java_13.1",
            "skillId": "java_skill_13_1",
            "moduleId": "java_unit_13",
            "courseId": "java",
            "title": "Binary Trees, DFS Traversals & BFS Level Order",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_13_2",
        "unitId": "java_unit_13",
        "title": "Binary Search Trees (BST) & Validation",
        "slug": "java_dsa_bst",
        "description": "Master Binary Search Trees (BST) & Validation through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_13_1",
        "lessons": [
          {
            "id": "java_13.2",
            "skillId": "java_skill_13_2",
            "moduleId": "java_unit_13",
            "courseId": "java",
            "title": "Binary Search Trees (BST) & Validation",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_13_3",
        "unitId": "java_unit_13",
        "title": "Heaps & PriorityQueue (Top-K Problems)",
        "slug": "java_dsa_heaps",
        "description": "Master Heaps & PriorityQueue (Top-K Problems) through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_13_2",
        "lessons": [
          {
            "id": "java_13.3",
            "skillId": "java_skill_13_3",
            "moduleId": "java_unit_13",
            "courseId": "java",
            "title": "Heaps & PriorityQueue (Top-K Problems)",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_13_4",
        "unitId": "java_unit_13",
        "title": "Graphs: Adjacency Lists, BFS & DFS",
        "slug": "java_dsa_graphs",
        "description": "Master Graphs: Adjacency Lists, BFS & DFS through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_13_3",
        "lessons": [
          {
            "id": "java_13.4",
            "skillId": "java_skill_13_4",
            "moduleId": "java_unit_13",
            "courseId": "java",
            "title": "Graphs: Adjacency Lists, BFS & DFS",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_13_5",
        "unitId": "java_unit_13",
        "title": "Sorting & Binary Search in Java",
        "slug": "java_dsa_sorting_binary_search",
        "description": "Master Sorting & Binary Search in Java through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_13_4",
        "lessons": [
          {
            "id": "java_13.5",
            "skillId": "java_skill_13_5",
            "moduleId": "java_unit_13",
            "courseId": "java",
            "title": "Sorting & Binary Search in Java",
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
      "id": "chk_java_unit_13",
      "unitId": "java_unit_13",
      "title": "DSA in Java: Trees, BSTs, Heaps, Graphs & Sorting Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in DSA in Java: Trees, BSTs, Heaps, Graphs & Sorting.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_14",
    "courseId": "java",
    "unitNumber": 14,
    "title": "Unit 14: DSA & Interview Prep: Backtracking, Greedy, DP & Shortest Paths",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of DSA & Interview Prep: Backtracking, Greedy, DP & Shortest Paths.",
    "themeColor": "#7C3AED",
    "accentBg": "#F5F3FF",
    "skills": [
      {
        "id": "java_skill_14_1",
        "unitId": "java_unit_14",
        "title": "Backtracking: Subsets, Permutations & Pruning",
        "slug": "java_dsa_backtracking",
        "description": "Master Backtracking: Subsets, Permutations & Pruning through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_13_5",
        "lessons": [
          {
            "id": "java_14.1",
            "skillId": "java_skill_14_1",
            "moduleId": "java_unit_14",
            "courseId": "java",
            "title": "Backtracking: Subsets, Permutations & Pruning",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_14_2",
        "unitId": "java_unit_14",
        "title": "Greedy Algorithms & Interval Scheduling",
        "slug": "java_dsa_greedy",
        "description": "Master Greedy Algorithms & Interval Scheduling through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_14_1",
        "lessons": [
          {
            "id": "java_14.2",
            "skillId": "java_skill_14_2",
            "moduleId": "java_unit_14",
            "courseId": "java",
            "title": "Greedy Algorithms & Interval Scheduling",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_14_3",
        "unitId": "java_unit_14",
        "title": "Dynamic Programming: Memoization & Tabulation",
        "slug": "java_dsa_dp",
        "description": "Master Dynamic Programming: Memoization & Tabulation through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_14_2",
        "lessons": [
          {
            "id": "java_14.3",
            "skillId": "java_skill_14_3",
            "moduleId": "java_unit_14",
            "courseId": "java",
            "title": "Dynamic Programming: Memoization & Tabulation",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_14_4",
        "unitId": "java_unit_14",
        "title": "2D DP & Coin Change / Knapsack",
        "slug": "java_dsa_2d_dp",
        "description": "Master 2D DP & Coin Change / Knapsack through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_14_3",
        "lessons": [
          {
            "id": "java_14.4",
            "skillId": "java_skill_14_4",
            "moduleId": "java_unit_14",
            "courseId": "java",
            "title": "2D DP & Coin Change / Knapsack",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_14_5",
        "unitId": "java_unit_14",
        "title": "Advanced Graphs: Topological Sort & Dijkstra",
        "slug": "java_dsa_dijkstra_topo",
        "description": "Master Advanced Graphs: Topological Sort & Dijkstra through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "git-branch",
        "requiresSkillId": "java_skill_14_4",
        "lessons": [
          {
            "id": "java_14.5",
            "skillId": "java_skill_14_5",
            "moduleId": "java_unit_14",
            "courseId": "java",
            "title": "Advanced Graphs: Topological Sort & Dijkstra",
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
      "id": "chk_java_unit_14",
      "unitId": "java_unit_14",
      "title": "DSA & Interview Prep: Backtracking, Greedy, DP & Shortest Paths Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in DSA & Interview Prep: Backtracking, Greedy, DP & Shortest Paths.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_15",
    "courseId": "java",
    "unitNumber": 15,
    "title": "Unit 15: Professional Java: Maven, Gradle, JUnit 5, Mockito & SOLID",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Professional Java: Maven, Gradle, JUnit 5, Mockito & SOLID.",
    "themeColor": "#0891B2",
    "accentBg": "#ECFEFF",
    "skills": [
      {
        "id": "java_skill_15_1",
        "unitId": "java_unit_15",
        "title": "Build Tools: Maven (pom.xml) & Gradle",
        "slug": "java_maven_gradle",
        "description": "Master Build Tools: Maven (pom.xml) & Gradle through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "java_skill_14_5",
        "lessons": [
          {
            "id": "java_15.1",
            "skillId": "java_skill_15_1",
            "moduleId": "java_unit_15",
            "courseId": "java",
            "title": "Build Tools: Maven (pom.xml) & Gradle",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_15_2",
        "unitId": "java_unit_15",
        "title": "Unit Testing with JUnit 5 & Parameterized Tests",
        "slug": "java_junit5",
        "description": "Master Unit Testing with JUnit 5 & Parameterized Tests through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "java_skill_15_1",
        "lessons": [
          {
            "id": "java_15.2",
            "skillId": "java_skill_15_2",
            "moduleId": "java_unit_15",
            "courseId": "java",
            "title": "Unit Testing with JUnit 5 & Parameterized Tests",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_15_3",
        "unitId": "java_unit_15",
        "title": "Mocking Dependencies with Mockito",
        "slug": "java_mockito",
        "description": "Master Mocking Dependencies with Mockito through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "java_skill_15_2",
        "lessons": [
          {
            "id": "java_15.3",
            "skillId": "java_skill_15_3",
            "moduleId": "java_unit_15",
            "courseId": "java",
            "title": "Mocking Dependencies with Mockito",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_15_4",
        "unitId": "java_unit_15",
        "title": "Logging (SLF4J/Logback) & Clean Code",
        "slug": "java_logging_clean_code",
        "description": "Master Logging (SLF4J/Logback) & Clean Code through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "java_skill_15_3",
        "lessons": [
          {
            "id": "java_15.4",
            "skillId": "java_skill_15_4",
            "moduleId": "java_unit_15",
            "courseId": "java",
            "title": "Logging (SLF4J/Logback) & Clean Code",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_15_5",
        "unitId": "java_unit_15",
        "title": "SOLID Principles & Java Design Patterns",
        "slug": "java_solid_patterns",
        "description": "Master SOLID Principles & Java Design Patterns through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "check-circle",
        "requiresSkillId": "java_skill_15_4",
        "lessons": [
          {
            "id": "java_15.5",
            "skillId": "java_skill_15_5",
            "moduleId": "java_unit_15",
            "courseId": "java",
            "title": "SOLID Principles & Java Design Patterns",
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
      "id": "chk_java_unit_15",
      "unitId": "java_unit_15",
      "title": "Professional Java: Maven, Gradle, JUnit 5, Mockito & SOLID Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Professional Java: Maven, Gradle, JUnit 5, Mockito & SOLID.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_16",
    "courseId": "java",
    "unitNumber": 16,
    "title": "Unit 16: Backend Java: HTTP, REST, JDBC, SQL & PostgreSQL",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Backend Java: HTTP, REST, JDBC, SQL & PostgreSQL.",
    "themeColor": "#DB2777",
    "accentBg": "#FDF2F8",
    "skills": [
      {
        "id": "java_skill_16_1",
        "unitId": "java_unit_16",
        "title": "HTTP Fundamentals & Java HttpClient",
        "slug": "java_http_client",
        "description": "Master HTTP Fundamentals & Java HttpClient through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_15_5",
        "lessons": [
          {
            "id": "java_16.1",
            "skillId": "java_skill_16_1",
            "moduleId": "java_unit_16",
            "courseId": "java",
            "title": "HTTP Fundamentals & Java HttpClient",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_16_2",
        "unitId": "java_unit_16",
        "title": "JDBC, PreparedStatement & SQL Injection Defense",
        "slug": "java_jdbc_prepared_statement",
        "description": "Master JDBC, PreparedStatement & SQL Injection Defense through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_16_1",
        "lessons": [
          {
            "id": "java_16.2",
            "skillId": "java_skill_16_2",
            "moduleId": "java_unit_16",
            "courseId": "java",
            "title": "JDBC, PreparedStatement & SQL Injection Defense",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_16_3",
        "unitId": "java_unit_16",
        "title": "PostgreSQL Indexes, Transactions & ACID",
        "slug": "java_postgresql_transactions",
        "description": "Master PostgreSQL Indexes, Transactions & ACID through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_16_2",
        "lessons": [
          {
            "id": "java_16.3",
            "skillId": "java_skill_16_3",
            "moduleId": "java_unit_16",
            "courseId": "java",
            "title": "PostgreSQL Indexes, Transactions & ACID",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_16_4",
        "unitId": "java_unit_16",
        "title": "Connection Pooling & N+1 Query Prevention",
        "slug": "java_connection_pooling_n1",
        "description": "Master Connection Pooling & N+1 Query Prevention through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_16_3",
        "lessons": [
          {
            "id": "java_16.4",
            "skillId": "java_skill_16_4",
            "moduleId": "java_unit_16",
            "courseId": "java",
            "title": "Connection Pooling & N+1 Query Prevention",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_16_5",
        "unitId": "java_unit_16",
        "title": "Database Migrations (Flyway / Liquibase)",
        "slug": "java_flyway_migrations",
        "description": "Master Database Migrations (Flyway / Liquibase) through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_16_4",
        "lessons": [
          {
            "id": "java_16.5",
            "skillId": "java_skill_16_5",
            "moduleId": "java_unit_16",
            "courseId": "java",
            "title": "Database Migrations (Flyway / Liquibase)",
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
      "id": "chk_java_unit_16",
      "unitId": "java_unit_16",
      "title": "Backend Java: HTTP, REST, JDBC, SQL & PostgreSQL Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Backend Java: HTTP, REST, JDBC, SQL & PostgreSQL.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_17",
    "courseId": "java",
    "unitNumber": 17,
    "title": "Unit 17: Spring Boot, Dependency Injection, JPA & Spring Security",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Spring Boot, Dependency Injection, JPA & Spring Security.",
    "themeColor": "#EA580C",
    "accentBg": "#FFF7ED",
    "skills": [
      {
        "id": "java_skill_17_1",
        "unitId": "java_unit_17",
        "title": "Spring IoC Container & Constructor Injection",
        "slug": "java_spring_di",
        "description": "Master Spring IoC Container & Constructor Injection through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_16_5",
        "lessons": [
          {
            "id": "java_17.1",
            "skillId": "java_skill_17_1",
            "moduleId": "java_unit_17",
            "courseId": "java",
            "title": "Spring IoC Container & Constructor Injection",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_17_2",
        "unitId": "java_unit_17",
        "title": "Spring MVC, @RestController & Validation",
        "slug": "java_spring_mvc_rest",
        "description": "Master Spring MVC, @RestController & Validation through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_17_1",
        "lessons": [
          {
            "id": "java_17.2",
            "skillId": "java_skill_17_2",
            "moduleId": "java_unit_17",
            "courseId": "java",
            "title": "Spring MVC, @RestController & Validation",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.6
      },
      {
        "id": "java_skill_17_3",
        "unitId": "java_unit_17",
        "title": "Spring Data JPA, Repositories & DTO Projections",
        "slug": "java_spring_data_jpa",
        "description": "Master Spring Data JPA, Repositories & DTO Projections through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_17_2",
        "lessons": [
          {
            "id": "java_17.3",
            "skillId": "java_skill_17_3",
            "moduleId": "java_unit_17",
            "courseId": "java",
            "title": "Spring Data JPA, Repositories & DTO Projections",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_17_4",
        "unitId": "java_unit_17",
        "title": "Spring Security, JWT & Method-Level RBAC",
        "slug": "java_spring_security",
        "description": "Master Spring Security, JWT & Method-Level RBAC through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_17_3",
        "lessons": [
          {
            "id": "java_17.4",
            "skillId": "java_skill_17_4",
            "moduleId": "java_unit_17",
            "courseId": "java",
            "title": "Spring Security, JWT & Method-Level RBAC",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_17_5",
        "unitId": "java_unit_17",
        "title": "Global @RestControllerAdvice, OpenAPI & Deployment",
        "slug": "java_spring_advice_openapi",
        "description": "Master Global @RestControllerAdvice, OpenAPI & Deployment through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "globe",
        "requiresSkillId": "java_skill_17_4",
        "lessons": [
          {
            "id": "java_17.5",
            "skillId": "java_skill_17_5",
            "moduleId": "java_unit_17",
            "courseId": "java",
            "title": "Global @RestControllerAdvice, OpenAPI & Deployment",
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
      "id": "chk_java_unit_17",
      "unitId": "java_unit_17",
      "title": "Spring Boot, Dependency Injection, JPA & Spring Security Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Spring Boot, Dependency Injection, JPA & Spring Security.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_18",
    "courseId": "java",
    "unitNumber": 18,
    "title": "Unit 18: Enterprise Java: Microservices, Kafka, Redis & Docker",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Enterprise Java: Microservices, Kafka, Redis & Docker.",
    "themeColor": "#DC2626",
    "accentBg": "#FEF2F2",
    "skills": [
      {
        "id": "java_skill_18_1",
        "unitId": "java_unit_18",
        "title": "Microservices Boundaries & Circuit Breakers",
        "slug": "java_microservices_resilience",
        "description": "Master Microservices Boundaries & Circuit Breakers through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "java_skill_17_5",
        "lessons": [
          {
            "id": "java_18.1",
            "skillId": "java_skill_18_1",
            "moduleId": "java_unit_18",
            "courseId": "java",
            "title": "Microservices Boundaries & Circuit Breakers",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_18_2",
        "unitId": "java_unit_18",
        "title": "Event-Driven Messaging & Kafka Fundamentals",
        "slug": "java_kafka_messaging",
        "description": "Master Event-Driven Messaging & Kafka Fundamentals through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "java_skill_18_1",
        "lessons": [
          {
            "id": "java_18.2",
            "skillId": "java_skill_18_2",
            "moduleId": "java_unit_18",
            "courseId": "java",
            "title": "Event-Driven Messaging & Kafka Fundamentals",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.7
      },
      {
        "id": "java_skill_18_3",
        "unitId": "java_unit_18",
        "title": "Distributed Caching with Redis",
        "slug": "java_redis_caching",
        "description": "Master Distributed Caching with Redis through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "java_skill_18_2",
        "lessons": [
          {
            "id": "java_18.3",
            "skillId": "java_skill_18_3",
            "moduleId": "java_unit_18",
            "courseId": "java",
            "title": "Distributed Caching with Redis",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.7
      },
      {
        "id": "java_skill_18_4",
        "unitId": "java_unit_18",
        "title": "Containerizing Java with Multi-Stage Docker",
        "slug": "java_docker_containers",
        "description": "Master Containerizing Java with Multi-Stage Docker through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "java_skill_18_3",
        "lessons": [
          {
            "id": "java_18.4",
            "skillId": "java_skill_18_4",
            "moduleId": "java_unit_18",
            "courseId": "java",
            "title": "Containerizing Java with Multi-Stage Docker",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_18_5",
        "unitId": "java_unit_18",
        "title": "CI/CD Pipelines & Automated Quality Gates",
        "slug": "java_cicd_pipelines",
        "description": "Master CI/CD Pipelines & Automated Quality Gates through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "database",
        "requiresSkillId": "java_skill_18_4",
        "lessons": [
          {
            "id": "java_18.5",
            "skillId": "java_skill_18_5",
            "moduleId": "java_unit_18",
            "courseId": "java",
            "title": "CI/CD Pipelines & Automated Quality Gates",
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
      "id": "chk_java_unit_18",
      "unitId": "java_unit_18",
      "title": "Enterprise Java: Microservices, Kafka, Redis & Docker Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Enterprise Java: Microservices, Kafka, Redis & Docker.",
      "status": "locked",
      "xpReward": 120
    }
  },
  {
    "id": "java_unit_19",
    "courseId": "java",
    "unitNumber": 19,
    "title": "Unit 19: Observability, JVM Performance & Distributed Architecture",
    "subtitle": "5 interactive lessons • 16 blocks per lesson",
    "description": "Comprehensive mastery of Observability, JVM Performance & Distributed Architecture.",
    "themeColor": "#D97706",
    "accentBg": "#FFFBEB",
    "skills": [
      {
        "id": "java_skill_19_1",
        "unitId": "java_unit_19",
        "title": "Metrics, Micrometer & Distributed Tracing",
        "slug": "java_observability_micrometer",
        "description": "Master Metrics, Micrometer & Distributed Tracing through 16 interactive Java exercises.",
        "order": 1,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "java_skill_18_5",
        "lessons": [
          {
            "id": "java_19.1",
            "skillId": "java_skill_19_1",
            "moduleId": "java_unit_19",
            "courseId": "java",
            "title": "Metrics, Micrometer & Distributed Tracing",
            "order": 1,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.6
      },
      {
        "id": "java_skill_19_2",
        "unitId": "java_unit_19",
        "title": "JVM Garbage Collection & Memory Tuning",
        "slug": "java_jvm_gc_tuning",
        "description": "Master JVM Garbage Collection & Memory Tuning through 16 interactive Java exercises.",
        "order": 2,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "java_skill_19_1",
        "lessons": [
          {
            "id": "java_19.2",
            "skillId": "java_skill_19_2",
            "moduleId": "java_unit_19",
            "courseId": "java",
            "title": "JVM Garbage Collection & Memory Tuning",
            "order": 2,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": -0.5
      },
      {
        "id": "java_skill_19_3",
        "unitId": "java_unit_19",
        "title": "Performance Profiling & Allocation Hygiene",
        "slug": "java_performance_profiling",
        "description": "Master Performance Profiling & Allocation Hygiene through 16 interactive Java exercises.",
        "order": 3,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "java_skill_19_2",
        "lessons": [
          {
            "id": "java_19.3",
            "skillId": "java_skill_19_3",
            "moduleId": "java_unit_19",
            "courseId": "java",
            "title": "Performance Profiling & Allocation Hygiene",
            "order": 3,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0.5
      },
      {
        "id": "java_skill_19_4",
        "unitId": "java_unit_19",
        "title": "Distributed Systems: CAP, Idempotency & Outbox",
        "slug": "java_distributed_systems",
        "description": "Master Distributed Systems: CAP, Idempotency & Outbox through 16 interactive Java exercises.",
        "order": 4,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "java_skill_19_3",
        "lessons": [
          {
            "id": "java_19.4",
            "skillId": "java_skill_19_4",
            "moduleId": "java_unit_19",
            "courseId": "java",
            "title": "Distributed Systems: CAP, Idempotency & Outbox",
            "order": 4,
            "estimatedMinutes": 15,
            "xpReward": 35,
            "conceptIds": []
          }
        ],
        "pathOffset": 0
      },
      {
        "id": "java_skill_19_5",
        "unitId": "java_unit_19",
        "title": "Production Java Architecture & Capstone Review",
        "slug": "java_production_architecture",
        "description": "Master Production Java Architecture & Capstone Review through 16 interactive Java exercises.",
        "order": 5,
        "status": "locked",
        "mastery": 0,
        "maxMastery": 5,
        "iconName": "award",
        "requiresSkillId": "java_skill_19_4",
        "lessons": [
          {
            "id": "java_19.5",
            "skillId": "java_skill_19_5",
            "moduleId": "java_unit_19",
            "courseId": "java",
            "title": "Production Java Architecture & Capstone Review",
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
      "id": "chk_java_unit_19",
      "unitId": "java_unit_19",
      "title": "Observability, JVM Performance & Distributed Architecture Checkpoint",
      "description": "Demonstrate mastery of all Java concepts in Observability, JVM Performance & Distributed Architecture.",
      "status": "locked",
      "xpReward": 120
    }
  }
]
};
