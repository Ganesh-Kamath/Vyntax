import { Challenge, ChallengeTest, DiagnosticRule, LessonBlock } from '../types';
import { QuestionMetadata } from '../types/question';
import { FOUNDATIONS_LESSONS, FINAL_CHALLENGE_QUESTIONS } from '../curriculum/python/foundations';
import { PYTHON_COURSE } from '../data/pathCurriculum';
import selectedLessonsMap from '../curriculum/python/selectedLessons.json';
import { JS_WEB_COURSE } from '../curriculum/javascript-web/jsWebCourse';
import jsSelectedLessonsMap from '../curriculum/javascript-web/selectedLessons.json';
import { TS_COURSE } from '../curriculum/typescript/tsCourse';
import tsSelectedLessonsMap from '../curriculum/typescript/selectedLessons.json';
import { JAVA_COURSE } from '../curriculum/java/javaCourse';
import javaSelectedLessonsMap from '../curriculum/java/selectedLessons.json';
import { CPP_COURSE } from '../curriculum/cpp/cppCourse';
import cppSelectedLessonsMap from '../curriculum/cpp/selectedLessons.json';

export interface PracticeChallengeItem extends Challenge {
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  topic: string;
  skillId?: string;
  unitTitle?: string;
  lessonTitle?: string;
  expectedOutput?: string;
  xpReward?: number;
  hints?: string[];
}

function isChallengeAssessable(tests: any[] | undefined): boolean {
  if (!Array.isArray(tests) || tests.length === 0) return false;
  return tests.some((t) => {
    if (!t) return false;
    const exp = String(t.expectedOutput ?? t.expected_output ?? t.expected ?? '').trim();
    const pyAssert = String(t.assertionPython ?? '').trim();
    const jsAssert = String(t.assertionJs ?? '').trim();
    const tokens = Array.isArray(t.requiredTokens) && t.requiredTokens.length > 0;
    return Boolean(exp || pyAssert || jsAssert || tokens);
  });
}

function normalizeChallengeTests(rawTests: any[] | undefined, fallbackExpected?: string): ChallengeTest[] {
  const mapped: ChallengeTest[] = (rawTests || []).map((tc: any, idx: number) => ({
    id: tc.id || `tc_${idx + 1}`,
    description: tc.description || `Test case ${idx + 1}`,
    expectedOutput: String(tc.expectedOutput ?? tc.expected_output ?? tc.expected ?? fallbackExpected ?? ''),
    input: tc.input || '',
    isHidden: Boolean(tc.isHidden ?? tc.hidden),
    assertionPython: tc.assertionPython,
    assertionJs: tc.assertionJs,
    requiredTokens: tc.requiredTokens
  } as any));

  if (mapped.length === 0 && fallbackExpected && String(fallbackExpected).trim()) {
    mapped.push({
      id: 'tc_default',
      description: `Outputs expected result: "${fallbackExpected}"`,
      expectedOutput: String(fallbackExpected),
      isHidden: false
    });
  }
  return mapped;
}

function formatChallengeTitle(
  blockTitle: string | undefined,
  lessonTitle: string,
  concept: string | undefined,
  blockType: string
): string {
  const genericTitles = new Set([
    'write python code',
    'fix the code',
    'mini challenge',
    'refactoring challenge',
    'code challenge'
  ]);
  const cleanRaw = (blockTitle || '').replace(/^\d+\.\s*/, '').trim();
  const alphaCount = cleanRaw.replace(/[^a-zA-Z0-9]/g, '').length;
  if (cleanRaw && alphaCount >= 4 && !genericTitles.has(cleanRaw.toLowerCase()) && !/_/.test(cleanRaw)) {
    return cleanRaw;
  }
  if (cleanRaw && alphaCount < 4 && !genericTitles.has(cleanRaw.toLowerCase())) {
    return `${lessonTitle}: ${cleanRaw} Practice`;
  }
  const actionLabel = (blockType === 'fix_code' || blockType === 'DEBUG_CODE')
    ? 'Debug & Fix'
    : blockType === 'refactoring_challenge'
    ? 'Refactor'
    : blockType === 'mini_challenge'
    ? 'Mini Challenge'
    : 'Build';
  const cleanConcept = (concept || '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
  if (cleanConcept && !cleanConcept.toLowerCase().includes(lessonTitle.toLowerCase())) {
    return `${lessonTitle}: ${actionLabel} (${cleanConcept})`;
  }
  return `${lessonTitle}: ${actionLabel}`;
}

/**
 * Adapter converting QuestionMetadata into a Practice Challenge Item
 */
function mapQuestionToChallenge(q: QuestionMetadata, lessonTitle: string, unitTitle: string): PracticeChallengeItem | null {
  // Only convert executable coding / debugging / apply challenges (exclude fill-in-the-blank CODE_COMPLETION)
  const isCodeChallenge =
    q.question_type === 'WRITE_CODE' ||
    q.question_type === 'APPLY' ||
    q.question_type === 'DEBUG_CODE';

  if (!isCodeChallenge) return null;

  const tests = normalizeChallengeTests(q.test_cases as any[], q.expected_output);

  // Convert diagnostic rules or synthesize from misconception tag
  const diagnosticRules: DiagnosticRule[] = [];
  if (q.misconception_tag) {
    if (q.misconception_tag === 'SYNTAX_ERROR') {
      diagnosticRules.push({
        id: `rule_syntax_${q.id}`,
        mistakeType: 'syntax_error',
        pattern: 'Print\\(|print\\s+[^\\(]',
        message: 'Remember that Python is case sensitive and functions use parentheses.',
        fixSuggestion: 'Use lowercase print(...) with matching parentheses.'
      });
    } else if (q.misconception_tag === 'ASSIGNMENT_VS_COMPARISON') {
      diagnosticRules.push({
        id: `rule_eq_${q.id}`,
        mistakeType: 'assignment_vs_comparison',
        pattern: 'if\\s+[a-zA-Z0-9_]+\\s*=\\s*[^=]',
        message: 'Single = assigns a variable, while double == compares two values.',
        fixSuggestion: 'Use == to compare equality inside if statements.'
      });
    }
  }

  const hints: string[] = [];
  if (q.hint) hints.push(q.hint);
  if (q.progressive_hints) hints.push(...q.progressive_hints);

  const starterCode = q.starter_code || `# ${q.learning_objective || q.concept}\n# Write your Python code below\n\n`;
  const solutionCode = q.solution_code || '';

  const formattedTitle = formatChallengeTitle(q.section, lessonTitle, q.concept, q.question_type);

  return {
    id: q.id,
    lessonId: q.lesson,
    skillId: `py_skill_${q.lesson.replace('.', '_')}`,
    conceptId: q.concept,
    title: formattedTitle,
    description: q.prompt || q.learning_objective || '',
    instructionMarkdown: q.prompt,
    topic: q.concept.replace(/_/g, ' '),
    unitTitle,
    lessonTitle,
    difficulty: (q.difficulty as any) || 'medium',
    category: 'Foundations',
    starterCode,
    solutionCode,
    expectedOutput: q.expected_output,
    hints: hints.length > 0 ? hints : undefined,
    hint: q.hint || (hints.length > 0 ? hints[0] : undefined),
    type: q.question_type === 'DEBUG_CODE' ? 'repair' : 'code',
    tests,
    diagnosticRules: diagnosticRules.length > 0 ? diagnosticRules : undefined,
    xpReward: q.xp || 25
  };
}

/**
 * Service providing curriculum-backed coding challenges
 */
class PracticeChallengeService {
  private challengesCache: PracticeChallengeItem[] | null = null;
  private unavailableCache: Map<string, { title: string; reason: string }> = new Map();

  private registerCandidate(
    challenges: PracticeChallengeItem[],
    item: PracticeChallengeItem
  ) {
    if (isChallengeAssessable(item.tests)) {
      challenges.push(item);
    } else {
      this.unavailableCache.set(item.id, {
        title: item.title,
        reason: 'Automated verification tests are not yet configured for this challenge.'
      });
    }
  }

  getAllChallenges(): PracticeChallengeItem[] {
    if (this.challengesCache) {
      return this.challengesCache;
    }

    this.unavailableCache.clear();
    const challenges: PracticeChallengeItem[] = [];

    // 1. Load from all structured Foundations lessons
    for (const lesson of FOUNDATIONS_LESSONS) {
      for (const q of lesson.questions) {
        const mapped = mapQuestionToChallenge(q, lesson.title, lesson.unitTitle);
        if (mapped) {
          this.registerCandidate(challenges, mapped);
        }
      }
    }

    // 2. Load from Capstone Final Challenge
    for (const q of FINAL_CHALLENGE_QUESTIONS) {
      const mapped = mapQuestionToChallenge(q, 'Capstone Challenge', 'Unit 1: Python Foundations');
      if (mapped) {
        this.registerCandidate(challenges, mapped);
      }
    }

    // 3. Load coding/debugging challenges across units from selectedLessonsMap
    const seenIds = new Set(challenges.map(c => c.id));
    const lessonMetaMap = new Map<string, { lessonTitle: string; unitTitle: string; unitNumber: number }>();
    for (const unit of PYTHON_COURSE.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          lessonMetaMap.set(lesson.id, {
            lessonTitle: lesson.title,
            unitTitle: unit.title,
            unitNumber: unit.unitNumber
          });
        }
      }
    }

    const CODE_BLOCK_TYPES = new Set([
      'write_code', 'fix_code', 'mini_challenge', 'refactoring_challenge',
      'WRITE_CODE', 'DEBUG_CODE', 'APPLY'
    ]);

    for (const [lessonId, entry] of Object.entries(selectedLessonsMap as Record<string, any>)) {
      const meta = lessonMetaMap.get(lessonId);
      const blocks: LessonBlock[] = entry?.blocks || [];
      for (const b of blocks) {
        if (!b || !b.id || seenIds.has(b.id) || this.unavailableCache.has(b.id) || !CODE_BLOCK_TYPES.has(b.type)) continue;
        if (!b.solutionCode) continue;
        seenIds.add(b.id);
        const diff = (b.difficulty === 'easy' || b.difficulty === 'medium' || b.difficulty === 'hard')
          ? b.difficulty
          : (meta && meta.unitNumber >= 30 ? 'hard' : meta && meta.unitNumber >= 15 ? 'medium' : 'easy');
        const lessonLabel = meta?.lessonTitle || `Lesson ${lessonId}`;
        const tests = normalizeChallengeTests(b.tests as any[]);
        this.registerCandidate(challenges, {
          id: b.id,
          lessonId,
          skillId: `py_skill_${lessonId.replace('.', '_')}`,
          conceptId: b.concept || 'python',
          title: formatChallengeTitle(b.title, lessonLabel, b.concept, b.type),
          description: b.prompt || b.content || '',
          instructionMarkdown: b.prompt || b.content || '',
          topic: (b.concept || meta?.unitTitle || 'Python').replace(/_/g, ' '),
          unitTitle: meta?.unitTitle || 'Python Track',
          lessonTitle: lessonLabel,
          difficulty: diff,
          category: meta && meta.unitNumber >= 44 ? 'Specialization' : meta && meta.unitNumber >= 25 ? 'Advanced' : meta && meta.unitNumber >= 11 ? 'Intermediate' : 'Foundations',
          starterCode: b.starterCode || `# ${lessonLabel}\n`,
          solutionCode: b.solutionCode,
          hints: b.progressiveHints || (b.hint ? [b.hint] : undefined),
          hint: b.hint || b.progressiveHints?.[0],
          type: b.type === 'fix_code' || b.type === 'DEBUG_CODE' ? 'repair' : 'code',
          tests,
          xpReward: b.xp || 30
        });
      }
    }

    // 4. Also load JavaScript & Web Development coding challenges from jsSelectedLessons.json
    const jsLessonMeta = new Map<string, { lessonTitle: string; unitTitle: string; unitNumber: number }>();
    for (const unit of JS_WEB_COURSE.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          jsLessonMeta.set(lesson.id, {
            lessonTitle: lesson.title,
            unitTitle: unit.title,
            unitNumber: unit.unitNumber
          });
        }
      }
    }

    for (const [lessonId, entry] of Object.entries(jsSelectedLessonsMap as Record<string, any>)) {
      const meta = jsLessonMeta.get(lessonId);
      const items: any[] = entry?.items || [];
      for (const it of items) {
        if (!it || !it.id || seenIds.has(it.id) || this.unavailableCache.has(it.id)) continue;
        if (it.type !== 'fix_the_code' && it.type !== 'write_the_code') continue;
        const sol = it.solution_code || it.reference_solution;
        if (!sol) continue;
        seenIds.add(it.id);
        const diff = (it.difficulty === 'easy' || it.difficulty === 'medium' || it.difficulty === 'hard')
          ? it.difficulty
          : (meta && meta.unitNumber >= 17 ? 'hard' : meta && meta.unitNumber >= 7 ? 'medium' : 'easy');
        const tests = normalizeChallengeTests(it.test_cases);
        this.registerCandidate(challenges, {
          id: it.id,
          lessonId,
          skillId: `js_skill_${lessonId.replace('js_', '').replace('.', '_')}`,
          conceptId: it.concept || 'javascript',
          title: `${meta?.lessonTitle || 'JavaScript'}: ${it.type === 'fix_the_code' ? 'Debug & Fix' : 'Build from Scratch'}`,
          description: it.prompt || '',
          instructionMarkdown: it.prompt || '',
          topic: (it.concept || meta?.unitTitle || 'JavaScript').replace(/_/g, ' '),
          unitTitle: meta?.unitTitle || 'JavaScript & Web',
          lessonTitle: meta?.lessonTitle || lessonId,
          difficulty: diff,
          category: meta && meta.unitNumber >= 17 ? 'Full-Stack & Prod' : meta && meta.unitNumber >= 11 ? 'React & Backend' : meta && meta.unitNumber >= 5 ? 'HTML/CSS/DOM' : 'JS Foundations',
          starterCode: it.starter_code || `// ${meta?.lessonTitle || 'Write your JavaScript solution'}\n`,
          solutionCode: sol,
          hints: it.progressive_hints || (it.hint ? [it.hint] : undefined),
          hint: it.hint || it.progressive_hints?.[0],
          type: it.type === 'fix_the_code' ? 'repair' : 'code',
          tests,
          xpReward: 30,
          language: 'javascript'
        } as any);
      }
    }

    // 5. Also load TypeScript coding challenges from tsSelectedLessons.json
    const tsLessonMeta = new Map<string, { lessonTitle: string; unitTitle: string; unitNumber: number }>();
    for (const unit of TS_COURSE.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          tsLessonMeta.set(lesson.id, {
            lessonTitle: lesson.title,
            unitTitle: unit.title,
            unitNumber: unit.unitNumber
          });
        }
      }
    }

    for (const [lessonId, entry] of Object.entries(tsSelectedLessonsMap as Record<string, any>)) {
      const meta = tsLessonMeta.get(lessonId);
      const items: any[] = entry?.items || [];
      for (const it of items) {
        if (!it || !it.id || seenIds.has(it.id) || this.unavailableCache.has(it.id)) continue;
        if (it.type !== 'fix_the_code' && it.type !== 'write_the_code') continue;
        const sol = it.solution_code || it.reference_solution;
        if (!sol) continue;
        seenIds.add(it.id);
        const diff = (it.difficulty === 'easy' || it.difficulty === 'medium' || it.difficulty === 'hard')
          ? it.difficulty
          : (meta && meta.unitNumber >= 12 ? 'hard' : meta && meta.unitNumber >= 5 ? 'medium' : 'easy');
        const tests = normalizeChallengeTests(it.test_cases);
        this.registerCandidate(challenges, {
          id: it.id,
          lessonId,
          skillId: `ts_skill_${lessonId.replace('ts_', '').replace('.', '_')}`,
          conceptId: it.concept || 'typescript',
          title: `${meta?.lessonTitle || 'TypeScript'}: ${it.type === 'fix_the_code' ? 'Fix Compiler/Type Bug' : 'Write Strict TypeScript'}`,
          description: it.prompt || '',
          instructionMarkdown: it.prompt || '',
          topic: (it.concept || meta?.unitTitle || 'TypeScript').replace(/_/g, ' '),
          unitTitle: meta?.unitTitle || 'TypeScript Track',
          lessonTitle: meta?.lessonTitle || lessonId,
          difficulty: diff,
          category: meta && meta.unitNumber >= 14 ? 'Advanced TS Engineering' : meta && meta.unitNumber >= 10 ? 'Frontend & Backend TS' : meta && meta.unitNumber >= 4 ? 'Advanced Type System' : 'TS Foundations',
          starterCode: it.starter_code || `// ${meta?.lessonTitle || 'Write your strict TypeScript solution'}\n`,
          solutionCode: sol,
          hints: it.progressive_hints || (it.hint ? [it.hint] : undefined),
          hint: it.hint || it.progressive_hints?.[0],
          type: it.type === 'fix_the_code' ? 'repair' : 'code',
          tests,
          xpReward: 35,
          language: 'typescript'
        } as any);
      }
    }

    // 6. Also load Java coding challenges from javaSelectedLessons.json
    const javaLessonMeta = new Map<string, { lessonTitle: string; unitTitle: string; unitNumber: number }>();
    for (const unit of JAVA_COURSE.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          javaLessonMeta.set(lesson.id, {
            lessonTitle: lesson.title,
            unitTitle: unit.title,
            unitNumber: unit.unitNumber
          });
        }
      }
    }

    for (const [lessonId, entry] of Object.entries(javaSelectedLessonsMap as Record<string, any>)) {
      const meta = javaLessonMeta.get(lessonId);
      const items: any[] = entry?.items || [];
      for (const it of items) {
        if (!it || !it.id || seenIds.has(it.id) || this.unavailableCache.has(it.id)) continue;
        if (it.type !== 'fix_the_code' && it.type !== 'write_the_code') continue;
        const sol = it.solution_code || it.reference_solution;
        if (!sol) continue;
        seenIds.add(it.id);
        const diff = (it.difficulty === 'easy' || it.difficulty === 'medium' || it.difficulty === 'hard')
          ? it.difficulty
          : (meta && meta.unitNumber >= 12 ? 'hard' : meta && meta.unitNumber >= 6 ? 'medium' : 'easy');
        const tests = normalizeChallengeTests(it.test_cases);
        this.registerCandidate(challenges, {
          id: it.id,
          lessonId,
          skillId: `java_skill_${lessonId.replace('java_', '').replace('.', '_')}`,
          conceptId: it.concept || 'java',
          title: `${meta?.lessonTitle || 'Java'}: ${it.type === 'fix_the_code' ? 'Debug Java' : 'Implement in Java'}`,
          description: it.prompt || '',
          instructionMarkdown: it.prompt || '',
          topic: (it.concept || meta?.unitTitle || 'Java').replace(/_/g, ' '),
          unitTitle: meta?.unitTitle || 'Java Track',
          lessonTitle: meta?.lessonTitle || lessonId,
          difficulty: diff,
          category: meta && meta.unitNumber >= 16 ? 'Spring & Enterprise' : meta && meta.unitNumber >= 12 ? 'Java DSA & Interview' : meta && meta.unitNumber >= 5 ? 'OOP & Modern Java' : 'Java Foundations',
          starterCode: it.starter_code || `// ${meta?.lessonTitle || 'Write your Java solution'}\n`,
          solutionCode: sol,
          hints: it.progressive_hints || (it.hint ? [it.hint] : undefined),
          hint: it.hint || it.progressive_hints?.[0],
          type: it.type === 'fix_the_code' ? 'repair' : 'code',
          tests,
          xpReward: 35,
          language: 'java'
        } as any);
      }
    }

    // 7. Also load C++ & Competitive Programming coding challenges from cppSelectedLessons.json
    const cppLessonMeta = new Map<string, { lessonTitle: string; unitTitle: string; unitNumber: number }>();
    for (const unit of CPP_COURSE.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          cppLessonMeta.set(lesson.id, {
            lessonTitle: lesson.title,
            unitTitle: unit.title,
            unitNumber: unit.unitNumber
          });
        }
      }
    }

    for (const [lessonId, entry] of Object.entries(cppSelectedLessonsMap as Record<string, any>)) {
      const meta = cppLessonMeta.get(lessonId);
      const items: any[] = entry?.items || [];
      for (const it of items) {
        if (!it || !it.id || seenIds.has(it.id) || this.unavailableCache.has(it.id)) continue;
        if (it.type !== 'fix_the_code' && it.type !== 'write_the_code') continue;
        const sol = it.solution_code || it.reference_solution;
        if (!sol) continue;
        seenIds.add(it.id);
        const diff = (it.difficulty === 'easy' || it.difficulty === 'medium' || it.difficulty === 'hard')
          ? it.difficulty
          : (meta && meta.unitNumber >= 14 ? 'hard' : meta && meta.unitNumber >= 6 ? 'medium' : 'easy');
        const tests = normalizeChallengeTests(it.test_cases);
        this.registerCandidate(challenges, {
          id: it.id,
          lessonId,
          skillId: `cpp_skill_${lessonId.replace('cpp_', '').replace('.', '_')}`,
          conceptId: it.concept || 'cpp',
          title: `${meta?.lessonTitle || 'C++'}: ${it.type === 'fix_the_code' ? 'Debug C++' : 'Implement in C++20'}`,
          description: it.prompt || '',
          instructionMarkdown: it.prompt || '',
          topic: (it.concept || meta?.unitTitle || 'C++').replace(/_/g, ' '),
          unitTitle: meta?.unitTitle || 'C++ Track',
          lessonTitle: meta?.lessonTitle || lessonId,
          difficulty: diff,
          category: meta && meta.unitNumber >= 20 ? 'Competitive Programming' : meta && meta.unitNumber >= 13 ? 'DSA & Systems C++' : meta && meta.unitNumber >= 5 ? 'Memory, OOP & Modern C++' : 'C++ Foundations',
          starterCode: it.starter_code || `// ${meta?.lessonTitle || 'Write your C++20 solution'}\n`,
          solutionCode: sol,
          hints: it.progressive_hints || (it.hint ? [it.hint] : undefined),
          hint: it.hint || it.progressive_hints?.[0],
          type: it.type === 'fix_the_code' ? 'repair' : 'code',
          tests,
          xpReward: 40,
          language: 'cpp'
        } as any);
      }
    }

    this.challengesCache = challenges;
    return challenges;
  }

  getChallengeAvailability(id: string): {
    available: boolean;
    challenge?: PracticeChallengeItem;
    unavailableTitle?: string;
    unavailableReason?: string;
  } {
    const ch = this.getChallengeById(id);
    if (ch) return { available: true, challenge: ch };
    const unavail = this.unavailableCache.get(id);
    if (unavail) {
      return {
        available: false,
        unavailableTitle: unavail.title,
        unavailableReason: unavail.reason
      };
    }
    return { available: false };
  }

  getUnavailableChallengeIds(): string[] {
    this.getAllChallenges();
    return Array.from(this.unavailableCache.keys());
  }

  getChallengeById(id: string): PracticeChallengeItem | undefined {
    const all = this.getAllChallenges();
    return all.find(c => c.id === id);
  }

  getNextChallenge(currentId: string): PracticeChallengeItem | undefined {
    const all = this.getAllChallenges();
    const currentIndex = all.findIndex(c => c.id === currentId);
    if (currentIndex >= 0 && currentIndex < all.length - 1) {
      return all[currentIndex + 1];
    }
    return undefined;
  }

  getChallengesByDifficulty(difficulty: 'all' | 'easy' | 'medium' | 'hard'): PracticeChallengeItem[] {
    const all = this.getAllChallenges();
    if (difficulty === 'all') return all;
    return all.filter(c => c.difficulty === difficulty);
  }
}

export const practiceChallengeService = new PracticeChallengeService();
