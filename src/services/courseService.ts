import { LearningCourse, LessonBlock } from '../types';
import { PYTHON_COURSE } from '../data/pathCurriculum';
import { getFoundationsLessonBlocks } from '../curriculum/python/foundations';
import { selectLessonQuestions, mapItemToBlock, RawCurriculumLesson } from './curriculumSelector';
import selectedLessonsMap from '../curriculum/python/selectedLessons.json';
import { JS_WEB_COURSE } from '../curriculum/javascript-web/jsWebCourse';
import jsSelectedLessonsMap from '../curriculum/javascript-web/selectedLessons.json';
import { TS_COURSE } from '../curriculum/typescript/tsCourse';
import tsSelectedLessonsMap from '../curriculum/typescript/selectedLessons.json';
import { JAVA_COURSE } from '../curriculum/java/javaCourse';
import javaSelectedLessonsMap from '../curriculum/java/selectedLessons.json';
import { CPP_COURSE } from '../curriculum/cpp/cppCourse';
import cppSelectedLessonsMap from '../curriculum/cpp/selectedLessons.json';

export interface CourseSummary {
  id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
  totalUnits: number;
  totalLessons: number;
}

export interface LessonResolutionResult {
  status: 'ok' | 'not_found' | 'error';
  blocks: LessonBlock[];
  reason?: string;
}

export interface ICourseProvider {
  courseId: string;
  getMetadata(): CourseSummary;
  getCourse(): LearningCourse;
  getLessonBlocks(lessonId: string): Promise<LessonBlock[]>;
  resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult>;
  getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null>;
}

// Vite glob for dynamic loading of raw lesson JSONs on demand
const rawPythonLessonModules = import.meta.glob('../curriculum/python/content/**/*.json');

// Build an explicit O(1) lookup index from lesson id -> module loader at module init
const rawLessonLoaderIndex = new Map<string, () => Promise<any>>();
for (const [filePath, loader] of Object.entries(rawPythonLessonModules)) {
  // Matches .../1.1_python_syntax.json or .../1.10.json
  const idMatch = filePath.match(/\/(\d+\.\d+)[_.]/);
  if (idMatch) {
    rawLessonLoaderIndex.set(idMatch[1], loader);
  }
  const baseName = filePath.split('/').pop()?.replace('.json', '');
  if (baseName) {
    rawLessonLoaderIndex.set(baseName, loader);
  }
}

// In-memory cache for parsed raw lessons so repeat views don't re-parse JSON
const rawLessonCache = new Map<string, RawCurriculumLesson>();

class PythonCourseProvider implements ICourseProvider {
  courseId = 'python';

  getMetadata(): CourseSummary {
    return {
      id: 'python',
      title: 'Python Career Track',
      slug: 'python',
      icon: 'terminal',
      description: 'Master practical Python from first principles to professional backend engineering, concurrency, and algorithmic problem solving.',
      totalUnits: PYTHON_COURSE.units.length,
      totalLessons: PYTHON_COURSE.units.reduce((acc, u) => acc + u.skills.length, 0)
    };
  }

  getCourse(): LearningCourse {
    return PYTHON_COURSE;
  }

  async resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult> {
    const timeoutMs = 8000;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const timeoutPromise = new Promise<LessonResolutionResult>((_, reject) => {
      timerId = setTimeout(() => {
        reject(new Error(`Loading lesson "${lessonId}" timed out after ${timeoutMs}ms.`));
      }, timeoutMs);
    });

    const executionPromise = (async (): Promise<LessonResolutionResult> => {
      try {
        // 0. Primary: Check pre-indexed selected lessons for instant response (canonical units 1, 2, etc.)
        const preselected = (selectedLessonsMap as Record<string, any>)[lessonId];
        if (preselected && preselected.blocks && preselected.blocks.length > 0) {
          return { status: 'ok', blocks: preselected.blocks as LessonBlock[] };
        }

        // 1. Fallback: Check structured Foundations curriculum
        const foundationsBlocks = getFoundationsLessonBlocks(lessonId);
        if (foundationsBlocks && foundationsBlocks.length > 0) {
          return { status: 'ok', blocks: foundationsBlocks };
        }

        // 2. Direct O(1) indexed raw pool lookup
        const rawLesson = await this.getRawLessonPool(lessonId);
        if (rawLesson) {
          const selected = selectLessonQuestions(rawLesson, 15);
          const mapped = selected.map(mapItemToBlock).filter(Boolean);
          if (mapped.length > 0) {
            return { status: 'ok', blocks: mapped };
          }
        }

        if (import.meta.env.DEV) {
          console.warn(`[courseService] Lesson not found for id: "${lessonId}".`);
        }
        return {
          status: 'not_found',
          blocks: [],
          reason: `Lesson "${lessonId}" was not found in curriculum.`
        };
      } catch (err: any) {
        console.error(`[courseService] Error resolving blocks for lesson "${lessonId}":`, err);
        return {
          status: 'error',
          blocks: [],
          reason: err?.message || 'Error occurred while loading lesson.'
        };
      }
    })();

    try {
      const result = await Promise.race([executionPromise, timeoutPromise]);
      if (timerId) clearTimeout(timerId);
      return result;
    } catch (err: any) {
      if (timerId) clearTimeout(timerId);
      console.error(`[courseService] Lesson resolution failed:`, err);
      return {
        status: 'error',
        blocks: [],
        reason: err?.message || `Loading lesson "${lessonId}" timed out.`
      };
    }
  }

  async getLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
    const result = await this.resolveLessonBlocks(lessonId);
    return result.blocks;
  }

  async getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null> {
    if (rawLessonCache.has(lessonId)) {
      return rawLessonCache.get(lessonId)!;
    }

    const loader = rawLessonLoaderIndex.get(lessonId);
    if (loader) {
      try {
        const mod = (await loader()) as any;
        const data = (mod.default || mod) as RawCurriculumLesson;
        if (!data || !Array.isArray(data.items)) {
          throw new Error(`Curriculum lesson payload for "${lessonId}" is corrupted or missing an "items" array.`);
        }
        rawLessonCache.set(lessonId, data);
        if (data.lesson_id) {
          rawLessonCache.set(data.lesson_id, data);
        }
        return data;
      } catch (e: any) {
        console.error(`[courseService] Critical failure loading raw lesson "${lessonId}":`, e);
        throw new Error(`Failed to load or parse curriculum payload for lesson "${lessonId}": ${e?.message || e}`);
      }
    }

    return null;
  }
}

class JavaScriptWebCourseProvider implements ICourseProvider {
  courseId = 'javascript-web';

  getMetadata(): CourseSummary {
    return {
      id: 'javascript-web',
      title: JS_WEB_COURSE.title,
      slug: JS_WEB_COURSE.slug,
      icon: 'globe',
      description: JS_WEB_COURSE.description,
      totalUnits: JS_WEB_COURSE.units.length,
      totalLessons: JS_WEB_COURSE.units.reduce((acc, u) => acc + u.skills.length, 0)
    };
  }

  getCourse(): LearningCourse {
    return JS_WEB_COURSE;
  }

  async getLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
    const res = await this.resolveLessonBlocks(lessonId);
    return res.blocks;
  }

  async resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult> {
    const normalizedId = lessonId.startsWith('js_') ? lessonId : `js_${lessonId}`;
    const raw = (jsSelectedLessonsMap as Record<string, any>)[normalizedId]
      || (jsSelectedLessonsMap as Record<string, any>)[lessonId];

    if (!raw || !Array.isArray(raw.items)) {
      return {
        status: 'not_found',
        blocks: [],
        reason: `JavaScript & Web lesson "${lessonId}" not found in selectedLessons.json.`
      };
    }

    const blocks = raw.items.map((item: any) =>
      mapItemToBlock(item)
    );
    return { status: 'ok', blocks };
  }

  async getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null> {
    const normalizedId = lessonId.startsWith('js_') ? lessonId : `js_${lessonId}`;
    return ((jsSelectedLessonsMap as Record<string, any>)[normalizedId] as RawCurriculumLesson) || null;
  }
}

class TypeScriptCourseProvider implements ICourseProvider {
  courseId = 'typescript';

  getMetadata(): CourseSummary {
    return {
      id: 'typescript',
      title: TS_COURSE.title,
      slug: TS_COURSE.slug,
      icon: 'code',
      description: TS_COURSE.description,
      totalUnits: TS_COURSE.units.length,
      totalLessons: TS_COURSE.units.reduce((acc, u) => acc + u.skills.length, 0)
    };
  }

  getCourse(): LearningCourse {
    return TS_COURSE;
  }

  async getLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
    const res = await this.resolveLessonBlocks(lessonId);
    return res.blocks;
  }

  async resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult> {
    const normalizedId = lessonId.startsWith('ts_') ? lessonId : `ts_${lessonId}`;
    const raw = (tsSelectedLessonsMap as Record<string, any>)[normalizedId]
      || (tsSelectedLessonsMap as Record<string, any>)[lessonId];

    if (!raw || !Array.isArray(raw.items)) {
      return {
        status: 'not_found',
        blocks: [],
        reason: `TypeScript lesson "${lessonId}" not found in selectedLessons.json.`
      };
    }

    const blocks = raw.items.map((item: any) => mapItemToBlock(item));
    return { status: 'ok', blocks };
  }

  async getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null> {
    const normalizedId = lessonId.startsWith('ts_') ? lessonId : `ts_${lessonId}`;
    return ((tsSelectedLessonsMap as Record<string, any>)[normalizedId] as RawCurriculumLesson) || null;
  }
}

class JavaCourseProvider implements ICourseProvider {
  courseId = 'java';

  getMetadata(): CourseSummary {
    return {
      id: 'java',
      title: JAVA_COURSE.title,
      slug: JAVA_COURSE.slug,
      icon: 'coffee',
      description: JAVA_COURSE.description,
      totalUnits: JAVA_COURSE.units.length,
      totalLessons: JAVA_COURSE.units.reduce((acc, u) => acc + u.skills.length, 0)
    };
  }

  getCourse(): LearningCourse {
    return JAVA_COURSE;
  }

  async getLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
    const res = await this.resolveLessonBlocks(lessonId);
    return res.blocks;
  }

  async resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult> {
    const normalizedId = lessonId.startsWith('java_') ? lessonId : `java_${lessonId}`;
    const raw = (javaSelectedLessonsMap as Record<string, any>)[normalizedId]
      || (javaSelectedLessonsMap as Record<string, any>)[lessonId];

    if (!raw || !Array.isArray(raw.items)) {
      return {
        status: 'not_found',
        blocks: [],
        reason: `Java lesson "${lessonId}" not found in selectedLessons.json.`
      };
    }

    const blocks = raw.items.map((item: any) => mapItemToBlock(item));
    return { status: 'ok', blocks };
  }

  async getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null> {
    const normalizedId = lessonId.startsWith('java_') ? lessonId : `java_${lessonId}`;
    return ((javaSelectedLessonsMap as Record<string, any>)[normalizedId] as RawCurriculumLesson) || null;
  }
}

class CppCourseProvider implements ICourseProvider {
  courseId = 'cpp';

  getMetadata(): CourseSummary {
    return {
      id: 'cpp',
      title: CPP_COURSE.title,
      slug: CPP_COURSE.slug,
      icon: 'cpu',
      description: CPP_COURSE.description,
      totalUnits: CPP_COURSE.units.length,
      totalLessons: CPP_COURSE.units.reduce((acc, u) => acc + u.skills.length, 0)
    };
  }

  getCourse(): LearningCourse {
    return CPP_COURSE;
  }

  async getLessonBlocks(lessonId: string): Promise<LessonBlock[]> {
    const res = await this.resolveLessonBlocks(lessonId);
    return res.blocks;
  }

  async resolveLessonBlocks(lessonId: string): Promise<LessonResolutionResult> {
    const normalizedId = lessonId.startsWith('cpp_') ? lessonId : `cpp_${lessonId}`;
    const raw = (cppSelectedLessonsMap as Record<string, any>)[normalizedId]
      || (cppSelectedLessonsMap as Record<string, any>)[lessonId];

    if (!raw || !Array.isArray(raw.items)) {
      return {
        status: 'not_found',
        blocks: [],
        reason: `C++ lesson "${lessonId}" not found in selectedLessons.json.`
      };
    }

    const blocks = raw.items.map((item: any) => mapItemToBlock(item));
    return { status: 'ok', blocks };
  }

  async getRawLessonPool(lessonId: string): Promise<RawCurriculumLesson | null> {
    const normalizedId = lessonId.startsWith('cpp_') ? lessonId : `cpp_${lessonId}`;
    return ((cppSelectedLessonsMap as Record<string, any>)[normalizedId] as RawCurriculumLesson) || null;
  }
}

/**
 * Course Registry for multi-course support (Python, JS, HTML/CSS, DSA, etc.)
 */
class CourseRegistry {
  private providers: Map<string, ICourseProvider> = new Map();

  constructor() {
    this.register(new PythonCourseProvider());
    this.register(new JavaScriptWebCourseProvider());
    this.register(new TypeScriptCourseProvider());
    this.register(new JavaCourseProvider());
    this.register(new CppCourseProvider());
  }

  register(provider: ICourseProvider) {
    this.providers.set(provider.courseId, provider);
  }

  getProvider(courseId: string): ICourseProvider {
    const provider = this.providers.get(courseId);
    if (!provider) {
      // Fallback to python
      return this.providers.get('python')!;
    }
    return provider;
  }

  getCourse(courseId: string = 'python'): LearningCourse {
    return this.getProvider(courseId).getCourse();
  }

  async getLessonBlocks(courseId: string, lessonId: string): Promise<LessonBlock[]> {
    return this.getProvider(courseId).getLessonBlocks(lessonId);
  }

  async resolveLessonBlocks(courseId: string, lessonId: string): Promise<LessonResolutionResult> {
    return this.getProvider(courseId).resolveLessonBlocks(lessonId);
  }

  getAllCourses(): CourseSummary[] {
    return Array.from(this.providers.values()).map(p => p.getMetadata());
  }

  findCourseForLesson(lessonId: string): LearningCourse | null {
    for (const provider of this.providers.values()) {
      const course = provider.getCourse();
      for (const unit of course.units) {
        for (const skill of unit.skills) {
          if (skill.lessons.some(l => l.id === lessonId)) {
            return course;
          }
        }
      }
    }
    return null;
  }
}

export const courseService = new CourseRegistry();
