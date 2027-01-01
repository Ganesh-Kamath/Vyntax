import {
  UserProgressState,
  LearningCourse,
  Unit,
  SkillNode,
  Lesson,
  DailyActivity,
  LessonProgressRecord,
  RepairConceptMastery,
  Achievement
} from '../types';
import { masteryService, LessonAttemptStats } from './masteryService';
import { getHalfLifeForPips } from '../constants/mastery';
import { getLocalDateString, addLocalDays, parseLocalDateString } from '../utils/date';
import { resolveSafeAvatarUrl } from '../utils/avatar';

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_code',
    title: 'First Output',
    description: 'Complete your first lesson, coding challenge, or guided project',
    icon: 'Terminal',
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: '100_xp',
    title: 'Century Learner',
    description: 'Earn 100 total XP across lessons, challenges, repairs, or projects',
    icon: 'Sparkles',
    unlocked: false,
    progress: 0,
    maxProgress: 100
  },
  {
    id: 'streak_7',
    title: 'Consistency King',
    description: 'Maintain a learning streak for 7 consecutive days',
    icon: 'Flame',
    unlocked: false,
    progress: 0,
    maxProgress: 7
  },
  {
    id: 'repair_prodigy',
    title: 'Bug Surgeon',
    description: 'Repair 3 mistakes or diagnostic drills in Fix-It Lab',
    icon: 'Wrench',
    unlocked: false,
    progress: 0,
    maxProgress: 3
  },
  {
    id: 'challenge_5',
    title: 'Problem Solver',
    description: 'Solve 5 coding challenges in Practice',
    icon: 'Code',
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'project_1',
    title: 'Project Builder',
    description: 'Verify and complete 1 guided software project',
    icon: 'Folder',
    unlocked: false,
    progress: 0,
    maxProgress: 1
  }
];

export interface StudentStats {
  totalXp: number;
  level: number;
  currentStreak: number;
  bestStreak: number;
  lessonsCompleted: number;
  totalLessons: number;
  skillsCompleted: number;
  unitsCompleted: number;
  totalUnits: number;
  challengesCompleted: number;
  projectsCompleted: number;
  mistakesRepaired: number;
  achievementsUnlocked: number;
  totalAchievements: number;
}

const toSafeNonNegInt = (val: unknown, fallback = 0): number => {
  const num = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.floor(num);
};

const hasQualifyingActivity = (entry?: DailyActivity | null): boolean =>
  Boolean(entry && (toSafeNonNegInt(entry.xp, 0) > 0 || toSafeNonNegInt(entry.lessonsCount, 0) > 0));

const getLatestQualifyingDate = (history: DailyActivity[], fallbackDate?: string): string => {
  const qualifyingDates = history
    .filter(hasQualifyingActivity)
    .map(a => a.date)
    .filter(d => Boolean(parseLocalDateString(d)))
    .sort((a, b) => a.localeCompare(b));
  if (qualifyingDates.length > 0) {
    return qualifyingDates[qualifyingDates.length - 1];
  }
  return fallbackDate && parseLocalDateString(fallbackDate) ? fallbackDate : '';
};

export interface DailyGoalState {
  xpEarned: number;
  xpTarget: number;
  lessonsCompleted: number;
  lessonsTarget: number;
  percentage: number;
  isCompleted: boolean;
}

export interface StreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  practicedToday: boolean;
  status: 'active_today' | 'pending_today' | 'at_risk' | 'lost' | 'new';
}

export interface ContinueLearningTarget {
  lessonId: string | null;
  unit: Unit | null;
  skill: SkillNode | null;
  lesson: Lesson | null;
  isCourseCompleted: boolean;
  isResumed: boolean;
  currentStepIndex: number;
  totalSteps: number;
  lessonProgressPct: number;
  completedLessonsInCourse: number;
  totalLessonsInCourse: number;
}

export const progressionService = {
  /**
   * Sanitizes potentially missing or corrupted persisted student state.
   */
  sanitizeUserProgress: (
    raw: Partial<UserProgressState> | null | undefined,
    fallback: UserProgressState,
    today: Date = new Date()
  ): UserProgressState => {
    const src = raw && typeof raw === 'object' ? raw : {};
    const totalXp = toSafeNonNegInt(src.totalXp, fallback.totalXp);
    const levelInfo = progressionService.calculateLevel(totalXp);

    const completedLessonIds = Array.isArray(src.completedLessonIds)
      ? Array.from(new Set(src.completedLessonIds.filter((id): id is string => typeof id === 'string' && id.length > 0)))
      : [...fallback.completedLessonIds];

    const completedSkillIds = Array.isArray(src.completedSkillIds)
      ? Array.from(new Set(src.completedSkillIds.filter((id): id is string => typeof id === 'string' && id.length > 0)))
      : [...fallback.completedSkillIds];

    const completedChallengeIds = Array.isArray(src.completedChallengeIds)
      ? Array.from(new Set(src.completedChallengeIds.filter((id): id is string => typeof id === 'string' && id.length > 0)))
      : [...(fallback.completedChallengeIds || [])];

    const completedProjectIds = Array.isArray(src.completedProjectIds)
      ? Array.from(new Set(src.completedProjectIds.filter((id): id is string => typeof id === 'string' && id.length > 0)))
      : [...(fallback.completedProjectIds || [])];

    const rawHistory = Array.isArray(src.activityHistory) ? src.activityHistory : fallback.activityHistory;
    const historyMap = new Map<string, DailyActivity>();
    for (const entry of rawHistory) {
      if (!entry || typeof entry.date !== 'string' || !parseLocalDateString(entry.date)) continue;
      const existing = historyMap.get(entry.date);
      const xp = toSafeNonNegInt(entry.xp, 0);
      const lessonsCount = toSafeNonNegInt(entry.lessonsCount, 0);
      if (existing) {
        historyMap.set(entry.date, {
          date: entry.date,
          xp: existing.xp + xp,
          lessonsCount: existing.lessonsCount + lessonsCount
        });
      } else {
        historyMap.set(entry.date, { date: entry.date, xp, lessonsCount });
      }
    }
    const activityHistory = Array.from(historyMap.values()).sort((a, b) => a.date.localeCompare(b.date));

    const todayStr = getLocalDateString(today);
    const todayActivity = activityHistory.find(a => a.date === todayStr);

    const xpTarget = Math.max(
      10,
      toSafeNonNegInt(src.dailyGoalXp, toSafeNonNegInt(src.dailyGoal?.xpTarget, fallback.dailyGoalXp || 50))
    );
    const lessonsTarget = Math.max(1, toSafeNonNegInt(src.dailyGoal?.lessonsTarget, fallback.dailyGoal.lessonsTarget || 2));
    const dailyXpEarned = todayActivity ? todayActivity.xp : 0;
    const dailyLessonsCompleted = todayActivity ? todayActivity.lessonsCount : 0;

    const streak = toSafeNonNegInt(src.streak, fallback.streak);
    const bestStreak = Math.max(streak, toSafeNonNegInt(src.bestStreak, fallback.bestStreak || 0));

    const rawName = typeof src.name === 'string' ? src.name.trim() : '';
    const rawUsername = typeof src.username === 'string' ? src.username.trim() : '';

    const rawLessonProgress = src.lessonProgress && typeof src.lessonProgress === 'object' ? src.lessonProgress : {};
    const lessonProgress: Record<string, LessonProgressRecord> = {};
    for (const [k, v] of Object.entries(rawLessonProgress)) {
      if (v && typeof v === 'object') {
        lessonProgress[k] = {
          currentBlockIndex: toSafeNonNegInt((v as LessonProgressRecord).currentBlockIndex, 0),
          totalBlocks: toSafeNonNegInt((v as LessonProgressRecord).totalBlocks, 0),
          updatedAt: typeof (v as LessonProgressRecord).updatedAt === 'string' ? (v as LessonProgressRecord).updatedAt : ''
        };
      }
    }

    const achievementsInput = Array.isArray(src.achievements) ? src.achievements : fallback.achievements;
    const rawAchievementsMap = new Map<string, Achievement>();
    for (const ach of achievementsInput || []) {
      if (ach && typeof ach.id === 'string' && ach.id.trim()) {
        rawAchievementsMap.set(ach.id, {
          ...ach,
          progress: toSafeNonNegInt(ach.progress, 0),
          maxProgress: Math.max(1, toSafeNonNegInt(ach.maxProgress, 1)),
          unlocked: Boolean(ach.unlocked),
          unlockedAt: typeof ach.unlockedAt === 'string' ? ach.unlockedAt : undefined
        });
      }
    }
    const mergedAchievements: Achievement[] = DEFAULT_ACHIEVEMENTS.map((def) => {
      const prevAch = rawAchievementsMap.get(def.id);
      if (!prevAch) return { ...def };
      return {
        ...def,
        progress: Math.min(def.maxProgress, prevAch.progress),
        unlocked: Boolean(prevAch.unlocked),
        unlockedAt: prevAch.unlockedAt
      };
    });
    // Preserve any extra historical custom achievement IDs without crashing
    for (const [id, extra] of rawAchievementsMap.entries()) {
      if (!mergedAchievements.some((a) => a.id === id)) {
        mergedAchievements.push(extra);
      }
    }

    const mistakes = Array.isArray(src.mistakes)
      ? src.mistakes
          .filter(m => m && typeof m === 'object')
          .map((m, idx) => ({
            id: typeof m.id === 'string' && m.id.trim() ? m.id : `mistake_legacy_${idx}`,
            skillId: typeof m.skillId === 'string' && m.skillId.trim() ? m.skillId : undefined,
            skillTitle: typeof m.skillTitle === 'string' ? m.skillTitle : undefined,
            challengeId: typeof m.challengeId === 'string' ? m.challengeId : undefined,
            lessonId: typeof m.lessonId === 'string' && m.lessonId.trim() ? m.lessonId : '1.1',
            lessonTitle: typeof m.lessonTitle === 'string' ? m.lessonTitle : undefined,
            conceptId: typeof m.conceptId === 'string' ? m.conceptId : undefined,
            conceptName: typeof m.conceptName === 'string' ? m.conceptName : undefined,
            mistakeType: typeof m.mistakeType === 'string' && m.mistakeType.trim() ? m.mistakeType : 'SYNTAX_ERROR',
            explanation: typeof m.explanation === 'string' ? m.explanation : 'Review this concept in Fix-It Lab.',
            userCode: typeof m.userCode === 'string' ? m.userCode : '',
            frequency: Math.max(1, toSafeNonNegInt(m.frequency, 1)),
            timestamp: typeof m.timestamp === 'string' && m.timestamp.trim() ? m.timestamp : '',
            resolved: Boolean(m.resolved)
          }))
      : [...fallback.mistakes];

    const repairedConceptCounts: Record<string, number> = {};
    if (src.repairedConceptCounts && typeof src.repairedConceptCounts === 'object') {
      for (const [k, v] of Object.entries(src.repairedConceptCounts)) {
        const key = String(k || '').trim().toUpperCase().replace(/\s+/g, '_');
        if (key) repairedConceptCounts[key] = toSafeNonNegInt(v, 0);
      }
    }

    const freezeInventory = Math.min(2, toSafeNonNegInt(src.freezeInventory, fallback.freezeInventory ?? 1));
    const freezeRepairsProgress = Math.min(2, toSafeNonNegInt(src.freezeRepairsProgress, fallback.freezeRepairsProgress ?? 0));
    const freezeUsedDates = Array.isArray(src.freezeUsedDates)
      ? src.freezeUsedDates.filter((d): d is string => typeof d === 'string' && Boolean(parseLocalDateString(d)))
      : [];

    const lastActiveDate = getLatestQualifyingDate(
      activityHistory,
      typeof src.lastActiveDate === 'string' ? src.lastActiveDate : ''
    );

    return {
      ...fallback,
      ...src,
      userId: typeof src.userId === 'string' && src.userId.trim() ? src.userId : fallback.userId,
      name: rawName || fallback.name,
      username: rawUsername || fallback.username,
      avatarUrl: resolveSafeAvatarUrl(typeof src.avatarUrl === 'string' ? src.avatarUrl : fallback.avatarUrl),
      activeCourseId: typeof src.activeCourseId === 'string' && src.activeCourseId.trim() ? src.activeCourseId : fallback.activeCourseId,
      streak,
      bestStreak,
      level: levelInfo.level,
      totalXp,
      energy: Math.min(
        Math.max(1, toSafeNonNegInt(src.maxEnergy, fallback.maxEnergy)),
        toSafeNonNegInt(src.energy, fallback.energy)
      ),
      maxEnergy: Math.max(1, toSafeNonNegInt(src.maxEnergy, fallback.maxEnergy)),
      dailyGoalXp: xpTarget,
      dailyGoalEarnedXp: dailyXpEarned,
      dailyGoal: {
        lessonsTarget,
        lessonsCompleted: dailyLessonsCompleted,
        xpTarget,
        xpEarned: dailyXpEarned
      },
      completedSkillIds,
      completedLessonIds,
      completedChallengeIds,
      completedProjectIds,
      lastVisitedLessonId: typeof src.lastVisitedLessonId === 'string' ? src.lastVisitedLessonId : undefined,
      lessonProgress,
      skillMastery: src.skillMastery && typeof src.skillMastery === 'object' ? src.skillMastery : { ...fallback.skillMastery },
      skillMasteryRecords: src.skillMasteryRecords && typeof src.skillMasteryRecords === 'object' ? src.skillMasteryRecords : {},
      mistakes,
      repairedConceptCounts,
      activityHistory,
      achievements: progressionService.evaluateAchievements({
        ...fallback,
        ...src,
        streak,
        bestStreak,
        totalXp,
        completedLessonIds,
        completedChallengeIds,
        completedProjectIds,
        mistakes,
        repairedConceptCounts,
        achievements: mergedAchievements
      }, today),
      freezeInventory,
      freezeRepairsProgress,
      freezeUsedDates,
      lastActiveDate,
      streakRescuePending: Boolean(src.streakRescuePending)
    };
  },

  /**
   * Computes today's daily goal progress strictly from local calendar activity.
   */
  getDailyGoalState: (userProgress: UserProgressState, today: Date = new Date()): DailyGoalState => {
    const todayStr = getLocalDateString(today);
    const todayActivity = (userProgress.activityHistory || []).find(a => a.date === todayStr);
    const xpTarget = Math.max(
      10,
      toSafeNonNegInt(userProgress.dailyGoalXp, toSafeNonNegInt(userProgress.dailyGoal?.xpTarget, 50))
    );
    const lessonsTarget = Math.max(1, toSafeNonNegInt(userProgress.dailyGoal?.lessonsTarget, 2));
    const xpEarned = Math.max(0, toSafeNonNegInt(todayActivity?.xp, 0));
    const lessonsCompleted = Math.max(0, toSafeNonNegInt(todayActivity?.lessonsCount, 0));
    const percentage = Math.min(100, Math.max(0, Math.round((xpEarned / xpTarget) * 100)));

    return {
      xpEarned,
      xpTarget,
      lessonsCompleted,
      lessonsTarget,
      percentage,
      isCompleted: xpEarned >= xpTarget
    };
  },

  /**
   * Summarizes the student's current streak, longest streak, last activity date, and today's status.
   */
  getStreakState: (userProgress: UserProgressState, today: Date = new Date()): StreakState => {
    const todayStr = getLocalDateString(today);
    const history = userProgress.activityHistory || [];
    const todayActivity = history.find(a => a.date === todayStr);
    const practicedToday = hasQualifyingActivity(todayActivity);
    const currentStreak = toSafeNonNegInt(userProgress.streak, 0);
    const bestStreak = Math.max(currentStreak, toSafeNonNegInt(userProgress.bestStreak, 0));
    const lastActiveDate = getLatestQualifyingDate(history, userProgress.lastActiveDate);

    let status: StreakState['status'] = 'new';
    if (practicedToday) {
      status = 'active_today';
    } else if (currentStreak > 0) {
      status = today.getHours() >= 18 ? 'at_risk' : 'pending_today';
    } else if (bestStreak > 0 || lastActiveDate) {
      status = 'lost';
    }

    return {
      currentStreak,
      bestStreak,
      lastActiveDate,
      practicedToday,
      status
    };
  },

  // Refreshes a decayed skill mastery record back to full strength with bonus XP
  refreshSkillMastery: (userProgress: UserProgressState, skillId: string, bonusXp = 15, today: Date = new Date()): UserProgressState => {
    const existingPips = userProgress.skillMasteryRecords?.[skillId]?.pips ?? userProgress.skillMastery[skillId] ?? 5;
    const restoredPips = Math.max(existingPips, 5);
    const updatedMastery = { ...userProgress.skillMastery, [skillId]: restoredPips };
    const updatedRecords = {
      ...(userProgress.skillMasteryRecords || {}),
      [skillId]: {
        pips: restoredPips,
        lastPracticedAt: new Date().toISOString(),
        halfLifeDays: getHalfLifeForPips(restoredPips)
      }
    };
    const withMastery: UserProgressState = {
      ...userProgress,
      skillMastery: updatedMastery,
      skillMasteryRecords: updatedRecords
    };
    return progressionService.recordActivityXp(withMastery, bonusXp, { today });
  },

  // Returns the next available lesson in the course
  getNextLesson: (userProgress: UserProgressState, course: LearningCourse): string | null => {
    const completed = userProgress.completedLessonIds || [];
    for (const unit of course.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          if (!completed.includes(lesson.id)) {
            return lesson.id;
          }
        }
      }
    }
    return null;
  },

  // Checks if a lesson is available (i.e. all previous lessons in the course are completed)
  isLessonAvailable: (lessonId: string, userProgress: UserProgressState, course: LearningCourse): boolean => {
    const completed = userProgress.completedLessonIds || [];
    if (completed.includes(lessonId)) return true;

    const orderedLessons: string[] = [];
    for (const unit of course.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          orderedLessons.push(lesson.id);
        }
      }
    }

    const idx = orderedLessons.indexOf(lessonId);
    if (idx === -1) return false;
    if (idx === 0) return true;

    const prevLessonId = orderedLessons[idx - 1];
    return completed.includes(prevLessonId);
  },

  /**
   * Returns the prerequisite lesson metadata for a given lesson, or null if first/not found.
   */
  getLessonPrerequisite: (
    lessonId: string,
    course: LearningCourse
  ): { lessonId: string; title: string; unitNumber: number } | null => {
    const ordered: Array<{ lessonId: string; title: string; unitNumber: number }> = [];
    for (const unit of course.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          ordered.push({ lessonId: lesson.id, title: lesson.title, unitNumber: unit.unitNumber });
        }
      }
    }
    const idx = ordered.findIndex(item => item.lessonId === lessonId);
    if (idx <= 0) return null;
    return ordered[idx - 1];
  },

  /**
   * Computes course-scoped skill & lesson completion stats from a single source of truth.
   */
  getCourseProgressSummary: (userProgress: UserProgressState, course: LearningCourse) => {
    const completedLessonsSet = new Set(userProgress.completedLessonIds || []);
    const completedSkillsSet = new Set(userProgress.completedSkillIds || []);
    let totalSkills = 0;
    let completedSkills = 0;
    let totalLessons = 0;
    let completedLessons = 0;

    for (const unit of course.units) {
      for (const skill of unit.skills) {
        totalSkills++;
        const skillLessonsDone =
          skill.lessons.length > 0 && skill.lessons.every(l => completedLessonsSet.has(l.id));
        if (completedSkillsSet.has(skill.id) || skillLessonsDone) {
          completedSkills++;
        }
        for (const lesson of skill.lessons) {
          totalLessons++;
          if (completedLessonsSet.has(lesson.id)) {
            completedLessons++;
          }
        }
      }
    }

    return {
      totalSkills,
      completedSkills,
      skillsPct: totalSkills > 0 ? Math.min(100, Math.round((completedSkills / totalSkills) * 100)) : 0,
      totalLessons,
      completedLessons,
      lessonsPct: totalLessons > 0 ? Math.min(100, Math.round((completedLessons / totalLessons) * 100)) : 0
    };
  },

  /**
   * Resolves the safest, most accurate Continue Learning target for the active course.
   * Never points to an already completed or locked/unavailable lesson.
   */
  getContinueLearningTarget: (
    userProgress: UserProgressState,
    course: LearningCourse
  ): ContinueLearningTarget => {
    const completedSet = new Set(userProgress.completedLessonIds || []);
    const lessonLookup = new Map<string, { unit: Unit; skill: SkillNode; lesson: Lesson }>();
    let totalLessonsInCourse = 0;
    let completedLessonsInCourse = 0;

    for (const unit of course.units) {
      for (const skill of unit.skills) {
        for (const lesson of skill.lessons) {
          totalLessonsInCourse++;
          if (completedSet.has(lesson.id)) {
            completedLessonsInCourse++;
          }
          lessonLookup.set(lesson.id, { unit, skill, lesson });
        }
      }
    }

    const isCourseCompleted = totalLessonsInCourse > 0 && completedLessonsInCourse >= totalLessonsInCourse;
    if (isCourseCompleted) {
      return {
        lessonId: null,
        unit: course.units[course.units.length - 1] || null,
        skill: null,
        lesson: null,
        isCourseCompleted: true,
        isResumed: false,
        currentStepIndex: 0,
        totalSteps: 0,
        lessonProgressPct: 100,
        completedLessonsInCourse,
        totalLessonsInCourse
      };
    }

    let chosenId: string | null = null;

    // 1. Prefer lastVisitedLessonId if it belongs to this course, is incomplete, and is unlocked
    const lastId = userProgress.lastVisitedLessonId;
    if (
      lastId &&
      lessonLookup.has(lastId) &&
      !completedSet.has(lastId) &&
      progressionService.isLessonAvailable(lastId, userProgress, course)
    ) {
      chosenId = lastId;
    }

    // 2. Otherwise check most recently updated incomplete available lesson with saved progress
    if (!chosenId && userProgress.lessonProgress) {
      let latestTime = '';
      for (const [id, rec] of Object.entries(userProgress.lessonProgress)) {
        if (
          lessonLookup.has(id) &&
          !completedSet.has(id) &&
          progressionService.isLessonAvailable(id, userProgress, course) &&
          rec &&
          rec.currentBlockIndex > 0
        ) {
          if (!chosenId || (rec.updatedAt && rec.updatedAt > latestTime)) {
            chosenId = id;
            latestTime = rec.updatedAt || '';
          }
        }
      }
    }

    // 3. Fallback to sequential next uncompleted lesson in course
    if (!chosenId) {
      chosenId = progressionService.getNextLesson(userProgress, course);
    }

    const meta = chosenId ? lessonLookup.get(chosenId) || null : null;
    const savedProgress = chosenId ? userProgress.lessonProgress?.[chosenId] : undefined;
    const totalSteps = savedProgress?.totalBlocks || 0;
    const currentStepIndex = savedProgress && totalSteps > 0
      ? Math.min(totalSteps - 1, Math.max(0, savedProgress.currentBlockIndex))
      : 0;
    const isResumed = Boolean(savedProgress && totalSteps > 0 && currentStepIndex > 0);
    const lessonProgressPct = isResumed && totalSteps > 0
      ? Math.min(99, Math.round((currentStepIndex / totalSteps) * 100))
      : 0;

    return {
      lessonId: chosenId,
      unit: meta?.unit || course.units[0] || null,
      skill: meta?.skill || course.units[0]?.skills[0] || null,
      lesson: meta?.lesson || course.units[0]?.skills[0]?.lessons[0] || null,
      isCourseCompleted: false,
      isResumed,
      currentStepIndex,
      totalSteps,
      lessonProgressPct,
      completedLessonsInCourse,
      totalLessonsInCourse
    };
  },

  // Level calculator
  calculateLevel: (totalXp: number): { level: number; nextLevelXp: number; progress: number } => {
    const safeXp = toSafeNonNegInt(totalXp, 0);
    let level = 1;
    let requiredXp = 100;
    let currentLevelBaseXp = 0;

    while (safeXp >= requiredXp) {
      level++;
      currentLevelBaseXp = requiredXp;
      requiredXp += level * 100;
    }

    const progress = Math.round(((safeXp - currentLevelBaseXp) / (requiredXp - currentLevelBaseXp)) * 100);

    return {
      level,
      nextLevelXp: requiredXp,
      progress
    };
  },

  // Check if a streak freeze should protect missed activity or if streak was lost, and sync today's daily goal
  checkAndApplyStreakFreeze: (userProgress: UserProgressState, today: Date = new Date()): UserProgressState => {
    const todayStr = getLocalDateString(today);
    const history = userProgress.activityHistory || [];
    const todayActivity = history.find(a => a.date === todayStr);
    const practicedToday = hasQualifyingActivity(todayActivity);

    const dailyState = progressionService.getDailyGoalState(userProgress, today);
    const syncedDailyFields: Partial<UserProgressState> = {
      dailyGoalXp: dailyState.xpTarget,
      dailyGoalEarnedXp: dailyState.xpEarned,
      dailyGoal: {
        lessonsTarget: dailyState.lessonsTarget,
        lessonsCompleted: dailyState.lessonsCompleted,
        xpTarget: dailyState.xpTarget,
        xpEarned: dailyState.xpEarned
      }
    };

    // If already practiced today, streak is safe (and must be at least 1)
    if (practicedToday) {
      const safeStreak = Math.max(1, toSafeNonNegInt(userProgress.streak, 1));
      const bestStreak = Math.max(safeStreak, toSafeNonNegInt(userProgress.bestStreak, 0));
      return {
        ...userProgress,
        ...syncedDailyFields,
        streak: safeStreak,
        bestStreak,
        lastActiveDate: todayStr
      };
    }

    const yesterdayStr = getLocalDateString(addLocalDays(today, -1));
    const dayBeforeYesterdayStr = getLocalDateString(addLocalDays(today, -2));

    const yesterdayActivity = history.find(a => a.date === yesterdayStr);
    const dayBeforeActivity = history.find(a => a.date === dayBeforeYesterdayStr);
    const usedDates = userProgress.freezeUsedDates || [];

    // If practiced yesterday or yesterday was already protected by a freeze, streak holds
    if (hasQualifyingActivity(yesterdayActivity) || usedDates.includes(yesterdayStr)) {
      return {
        ...userProgress,
        ...syncedDailyFields
      };
    }

    const currentStreak = toSafeNonNegInt(userProgress.streak, 0);
    const currentBest = Math.max(currentStreak, toSafeNonNegInt(userProgress.bestStreak, 0));
    if (currentStreak === 0) {
      return {
        ...userProgress,
        ...syncedDailyFields,
        bestStreak: currentBest,
        streakRescuePending: false
      };
    }

    // Determine whether ONLY yesterday was missed vs multiple consecutive days missed
    const hasDatedHistory = history.some(hasQualifyingActivity) || Boolean(userProgress.lastActiveDate);
    const wasActiveTwoDaysAgo =
      hasQualifyingActivity(dayBeforeActivity) ||
      usedDates.includes(dayBeforeYesterdayStr) ||
      userProgress.lastActiveDate === dayBeforeYesterdayStr ||
      !hasDatedHistory;

    // Yesterday was missed. Can we rescue it with a freeze?
    const inventory = toSafeNonNegInt(userProgress.freezeInventory, 0);
    if (inventory > 0 && wasActiveTwoDaysAgo) {
      // Consume 1 freeze to preserve the streak
      return {
        ...userProgress,
        ...syncedDailyFields,
        freezeInventory: inventory - 1,
        freezeUsedDates: [...usedDates, yesterdayStr],
        streakRescuePending: true
      };
    }

    // Missed day(s) without freeze protection -> streak lost, preserve bestStreak
    return {
      ...userProgress,
      ...syncedDailyFields,
      streak: 0,
      bestStreak: currentBest,
      streakRescuePending: false
    };
  },

  // Record mistake repair drill completion toward earning a streak freeze
  recordMistakeResolution: (userProgress: UserProgressState): {
    freezeInventory: number;
    freezeRepairsProgress: number;
    freezeEarned: boolean;
  } => {
    const currentInventory = toSafeNonNegInt(userProgress.freezeInventory, 0);
    const currentProgress = toSafeNonNegInt(userProgress.freezeRepairsProgress, 0);
    const nextProgress = currentProgress + 1;

    if (nextProgress >= 3) {
      const newInventory = Math.min(2, currentInventory + 1);
      return {
        freezeInventory: newInventory,
        freezeRepairsProgress: 0,
        freezeEarned: newInventory > currentInventory
      };
    }

    return {
      freezeInventory: currentInventory,
      freezeRepairsProgress: nextProgress,
      freezeEarned: false
    };
  },

  // Update streak based on current local date and freeze history
  updateStreak: (userProgress: UserProgressState, today: Date = new Date()): Partial<UserProgressState> => {
    const todayStr = getLocalDateString(today);
    const history = [...(userProgress.activityHistory || [])];
    const todayActivity = history.find(a => a.date === todayStr);

    if (hasQualifyingActivity(todayActivity)) {
      const safeStreak = Math.max(1, toSafeNonNegInt(userProgress.streak, 1));
      const bestStreak = Math.max(safeStreak, toSafeNonNegInt(userProgress.bestStreak, 0));
      return {
        streak: safeStreak,
        bestStreak,
        activityHistory: history,
        lastActiveDate: todayStr
      };
    }

    let currentStreak = toSafeNonNegInt(userProgress.streak, 0);
    const yesterdayStr = getLocalDateString(addLocalDays(today, -1));
    const yesterdayActivity = history.find(a => a.date === yesterdayStr);
    const yesterdayFrozen = (userProgress.freezeUsedDates || []).includes(yesterdayStr);

    if (hasQualifyingActivity(yesterdayActivity) || yesterdayFrozen) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }

    const bestStreak = Math.max(currentStreak, toSafeNonNegInt(userProgress.bestStreak, 0), 1);

    return {
      streak: currentStreak,
      bestStreak,
      lastActiveDate: todayStr
    };
  },

  /**
   * Shared helper that records qualifying XP / lesson activity for today's local date,
   * updating totalXp, level, dailyGoal, activityHistory, streak, and achievements.
   */
  recordActivityXp: (
    userProgress: UserProgressState,
    xpDelta: number,
    options?: { lessonsDelta?: number; today?: Date }
  ): UserProgressState => {
    const today = options?.today || new Date();
    const lessonsDelta = toSafeNonNegInt(options?.lessonsDelta, 0);
    const awardedXp = Math.max(0, toSafeNonNegInt(xpDelta, 0));

    if (awardedXp === 0 && lessonsDelta === 0) {
      return userProgress;
    }

    const todayStr = getLocalDateString(today);
    const streakUpdates = progressionService.updateStreak(userProgress, today);

    const history = [...(userProgress.activityHistory || [])];
    const todayIdx = history.findIndex(a => a.date === todayStr);

    if (todayIdx >= 0) {
      history[todayIdx] = {
        ...history[todayIdx],
        lessonsCount: toSafeNonNegInt(history[todayIdx].lessonsCount, 0) + lessonsDelta,
        xp: toSafeNonNegInt(history[todayIdx].xp, 0) + awardedXp
      };
    } else {
      history.push({
        date: todayStr,
        lessonsCount: lessonsDelta,
        xp: awardedXp
      });
    }

    const newTotalXp = toSafeNonNegInt(userProgress.totalXp, 0) + awardedXp;
    const xpTarget = Math.max(
      10,
      toSafeNonNegInt(userProgress.dailyGoalXp, toSafeNonNegInt(userProgress.dailyGoal?.xpTarget, 50))
    );
    const lessonsTarget = Math.max(1, toSafeNonNegInt(userProgress.dailyGoal?.lessonsTarget, 2));
    const todayEntry = history.find(a => a.date === todayStr);
    const dailyGoalEarnedXp = todayEntry ? todayEntry.xp : awardedXp;
    const dailyLessonsCount = todayEntry ? todayEntry.lessonsCount : lessonsDelta;

    const updatedDailyGoal = {
      lessonsTarget,
      lessonsCompleted: dailyLessonsCount,
      xpTarget,
      xpEarned: dailyGoalEarnedXp
    };

    const levelInfo = progressionService.calculateLevel(newTotalXp);

    const intermediate: UserProgressState = {
      ...userProgress,
      ...streakUpdates,
      totalXp: newTotalXp,
      level: levelInfo.level,
      dailyGoalXp: xpTarget,
      dailyGoalEarnedXp,
      dailyGoal: updatedDailyGoal,
      activityHistory: history
    };

    return {
      ...intermediate,
      achievements: progressionService.evaluateAchievements(intermediate, today)
    };
  },

  /**
   * Canonical single source of truth for student statistics across Profile & Dashboard.
   */
  getStudentStats: (userProgress: UserProgressState, course?: LearningCourse): StudentStats => {
    const totalXp = toSafeNonNegInt(userProgress.totalXp, 0);
    const level = progressionService.calculateLevel(totalXp).level;
    const currentStreak = toSafeNonNegInt(userProgress.streak, 0);
    const bestStreak = Math.max(currentStreak, toSafeNonNegInt(userProgress.bestStreak, 0));

    const completedLessons = Array.from(new Set(userProgress.completedLessonIds || []));
    const completedSkills = Array.from(new Set(userProgress.completedSkillIds || []));
    const completedChallenges = Array.from(new Set(userProgress.completedChallengeIds || []));
    const completedProjects = Array.from(new Set(userProgress.completedProjectIds || []));

    const resolvedMistakes = (userProgress.mistakes || []).filter(m => m.resolved).length;
    const proactiveRepairs = Object.values(userProgress.repairedConceptCounts || {}).reduce(
      (sum, cnt) => sum + toSafeNonNegInt(cnt, 0),
      0
    );

    let totalLessons = completedLessons.length;
    let totalUnits = 0;
    let unitsCompleted = 0;
    let lessonsCompleted = completedLessons.length;

    if (course) {
      const completedSet = new Set(completedLessons);
      const allCourseLessons = course.units.flatMap(u => u.skills.flatMap(s => s.lessons));
      totalLessons = allCourseLessons.length;
      lessonsCompleted = allCourseLessons.filter(l => completedSet.has(l.id)).length;
      totalUnits = course.units.length;
      for (const unit of course.units) {
        const unitLessonIds = unit.skills.flatMap(s => s.lessons.map(l => l.id));
        if (unitLessonIds.length > 0 && unitLessonIds.every(id => completedSet.has(id))) {
          unitsCompleted++;
        }
      }
    }

    const achievements = userProgress.achievements || DEFAULT_ACHIEVEMENTS;
    const achievementsUnlocked = achievements.filter(a => a.unlocked).length;

    return {
      totalXp,
      level,
      currentStreak,
      bestStreak,
      lessonsCompleted,
      totalLessons,
      skillsCompleted: completedSkills.length,
      unitsCompleted,
      totalUnits,
      challengesCompleted: completedChallenges.length,
      projectsCompleted: completedProjects.length,
      mistakesRepaired: resolvedMistakes + proactiveRepairs,
      achievementsUnlocked,
      totalAchievements: achievements.length
    };
  },

  /**
   * Evaluates every badge condition strictly from actual persisted activity,
   * preserving already-unlocked timestamps and never duplicating badge entries.
   */
  evaluateAchievements: (
    userProgress: UserProgressState,
    now: Date = new Date()
  ): Achievement[] => {
    const existingMap = new Map<string, Achievement>();
    for (const ach of userProgress.achievements || []) {
      if (ach && ach.id && !existingMap.has(ach.id)) {
        existingMap.set(ach.id, ach);
      }
    }

    const lessonsCount = new Set(userProgress.completedLessonIds || []).size;
    const challengesCount = new Set(userProgress.completedChallengeIds || []).size;
    const projectsCount = new Set(userProgress.completedProjectIds || []).size;
    const totalXp = toSafeNonNegInt(userProgress.totalXp, 0);
    const maxStreak = Math.max(
      toSafeNonNegInt(userProgress.streak, 0),
      toSafeNonNegInt(userProgress.bestStreak, 0)
    );
    const resolvedMistakes = (userProgress.mistakes || []).filter(m => m.resolved).length;
    const proactiveRepairs = Object.values(userProgress.repairedConceptCounts || {}).reduce(
      (sum, cnt) => sum + toSafeNonNegInt(cnt, 0),
      0
    );
    const repairsTotal = resolvedMistakes + proactiveRepairs;

    const nowIso = now.toISOString();

    const evaluated: Achievement[] = DEFAULT_ACHIEVEMENTS.map((def) => {
      const prev = existingMap.get(def.id);
      let rawProgress = prev?.progress ?? 0;

      if (def.id === 'first_code') {
        rawProgress = lessonsCount + challengesCount + projectsCount > 0 ? 1 : 0;
      } else if (def.id === '100_xp') {
        rawProgress = totalXp;
      } else if (def.id === 'streak_7') {
        rawProgress = maxStreak;
      } else if (def.id === 'repair_prodigy') {
        rawProgress = repairsTotal;
      } else if (def.id === 'challenge_5') {
        rawProgress = challengesCount;
      } else if (def.id === 'project_1') {
        rawProgress = projectsCount;
      }

      const clampedProgress = Math.min(def.maxProgress, Math.max(0, rawProgress));
      const qualified = clampedProgress >= def.maxProgress;
      const unlocked = Boolean(prev?.unlocked) || qualified;

      return {
        ...def,
        progress: unlocked ? def.maxProgress : clampedProgress,
        unlocked,
        unlockedAt: prev?.unlockedAt || (unlocked ? nowIso : undefined)
      };
    });

    // Retain any custom historical achievement IDs if present
    for (const [id, extra] of existingMap.entries()) {
      if (!evaluated.some(a => a.id === id)) {
        evaluated.push(extra);
      }
    }

    return evaluated;
  },

  /**
   * Computes honest Fix-It Lab mastery state for a misconception concept:
   * - unassessed: no recorded mistakes and no completed repair drills (never assumes Solid!)
   * - needs_repair: >= 1 unresolved mistake exists for this concept
   * - improving: 0 unresolved mistakes and exactly 1 resolved mistake or repair drill
   * - solid: 0 unresolved mistakes and >= 2 resolved mistakes/repair drills
   */
  getRepairConceptMastery: (tag: string, userProgress: Pick<UserProgressState, 'mistakes' | 'repairedConceptCounts'>): RepairConceptMastery => {
    const normalizedTag = String(tag || '').trim().toUpperCase().replace(/\s+/g, '_');
    const matching = (userProgress.mistakes || []).filter(m => {
      const mTag = String(m.mistakeType || '').trim().toUpperCase().replace(/\s+/g, '_');
      return mTag === normalizedTag;
    });
    const unresolvedCount = matching.filter(m => !m.resolved).length;
    const resolvedCount = matching.filter(m => m.resolved).length;
    const proactiveCount = toSafeNonNegInt(userProgress.repairedConceptCounts?.[normalizedTag], 0);
    const evidenceCount = resolvedCount + proactiveCount;

    if (unresolvedCount > 0) {
      return {
        status: 'needs_repair',
        label: 'Needs practice',
        unresolvedCount,
        resolvedCount,
        proactiveCount,
        evidenceCount
      };
    }

    if (evidenceCount === 0) {
      return {
        status: 'unassessed',
        label: 'Unassessed',
        unresolvedCount: 0,
        resolvedCount: 0,
        proactiveCount: 0,
        evidenceCount: 0
      };
    }

    if (evidenceCount === 1) {
      return {
        status: 'improving',
        label: 'Improving',
        unresolvedCount: 0,
        resolvedCount,
        proactiveCount,
        evidenceCount
      };
    }

    return {
      status: 'solid',
      label: 'Solid',
      unresolvedCount: 0,
      resolvedCount,
      proactiveCount,
      evidenceCount
    };
  },

  /**
   * Awards XP for solving a practice challenge once (duplicate-safe).
   */
  processChallengeCompletion: (
    userProgress: UserProgressState,
    challengeId: string,
    xpReward: number,
    today: Date = new Date()
  ): UserProgressState => {
    const existing = userProgress.completedChallengeIds || [];
    if (existing.includes(challengeId)) {
      return userProgress;
    }

    const updated: UserProgressState = {
      ...userProgress,
      completedChallengeIds: [...existing, challengeId]
    };

    return progressionService.recordActivityXp(updated, xpReward, { today });
  },

  /**
   * Awards XP for completing a verified guided project once (duplicate-safe).
   */
  processProjectCompletion: (
    userProgress: UserProgressState,
    projectId: string,
    xpReward: number,
    today: Date = new Date()
  ): UserProgressState => {
    const existing = userProgress.completedProjectIds || [];
    if (existing.includes(projectId)) {
      return userProgress;
    }

    const updated: UserProgressState = {
      ...userProgress,
      completedProjectIds: [...existing, projectId]
    };

    return progressionService.recordActivityXp(updated, xpReward, { today });
  },

  /**
   * Awards XP for resolving a mistake in Fix-It Lab and keeps daily goal,
   * activity history, level, and streak synchronized.
   */
  processMistakeResolutionXp: (
    userProgress: UserProgressState,
    xpReward = 50,
    today: Date = new Date()
  ): UserProgressState => {
    return progressionService.recordActivityXp(userProgress, xpReward, { today });
  },

  // Process a lesson completion and return the updated state
  processLessonCompletion: (
    userProgress: UserProgressState,
    lessonId: string,
    xpReward: number,
    course: LearningCourse,
    attemptStats?: LessonAttemptStats,
    today: Date = new Date()
  ): UserProgressState => {
    const isFirstTime = !userProgress.completedLessonIds.includes(lessonId);
    const updatedCompletedLessons = isFirstTime
      ? [...userProgress.completedLessonIds, lessonId]
      : userProgress.completedLessonIds;

    const awardedXp = isFirstTime ? Math.max(0, toSafeNonNegInt(xpReward, 0)) : 0;

    // Find skill that contains this lesson
    let completedSkillId: string | null = null;
    const allOrderedSkills: string[] = [];

    for (const unit of course.units) {
      for (const skill of unit.skills) {
        allOrderedSkills.push(skill.id);
        if (skill.lessons.some(l => l.id === lessonId)) {
          completedSkillId = skill.id;
        }
      }
    }

    const updatedCompletedSkills = [...userProgress.completedSkillIds];
    const updatedSkillMastery = { ...userProgress.skillMastery };
    const updatedSkillMasteryRecords = { ...(userProgress.skillMasteryRecords || {}) };

    if (completedSkillId) {
      if (!updatedCompletedSkills.includes(completedSkillId)) {
        updatedCompletedSkills.push(completedSkillId);
      }

      if (attemptStats) {
        const unresolvedSkillMistakes = userProgress.mistakes.filter(
          m => !m.resolved && (m.skillId === completedSkillId || m.lessonId === lessonId)
        ).length;

        const totalMistakes = Math.max(
          unresolvedSkillMistakes,
          attemptStats.unresolvedMistakesCount || 0
        );

        const evalResult = masteryService.evaluateAttempt({
          ...attemptStats,
          unresolvedMistakesCount: totalMistakes
        });

        const currentPips = userProgress.skillMastery[completedSkillId];
        const newPips = masteryService.updateSkillMastery(currentPips, evalResult.pips);
        updatedSkillMastery[completedSkillId] = newPips;
        updatedSkillMasteryRecords[completedSkillId] = {
          pips: newPips,
          lastPracticedAt: new Date().toISOString(),
          halfLifeDays: getHalfLifeForPips(newPips)
        };
      } else if (updatedSkillMastery[completedSkillId] === undefined) {
        updatedSkillMastery[completedSkillId] = 3;
        updatedSkillMasteryRecords[completedSkillId] = {
          pips: 3,
          lastPracticedAt: new Date().toISOString(),
          halfLifeDays: getHalfLifeForPips(3)
        };
      } else {
        const existingPips = updatedSkillMastery[completedSkillId];
        updatedSkillMasteryRecords[completedSkillId] = {
          pips: existingPips,
          lastPracticedAt: new Date().toISOString(),
          halfLifeDays: getHalfLifeForPips(existingPips)
        };
      }
    }

    // Determine next skill to activate (only advance, never regress on replay)
    let nextSkillId = userProgress.currentSkillId;
    if (completedSkillId) {
      const completedIdx = allOrderedSkills.indexOf(completedSkillId);
      const activeIdx = allOrderedSkills.indexOf(userProgress.currentSkillId);
      if ((activeIdx === -1 || completedIdx >= activeIdx) && completedIdx + 1 < allOrderedSkills.length) {
        nextSkillId = allOrderedSkills[completedIdx + 1];
      }
    }

    // Clear in-progress tracking for the completed lesson and advance lastVisitedLessonId
    const updatedLessonProgress = { ...(userProgress.lessonProgress || {}) };
    delete updatedLessonProgress[lessonId];

    const baseWithCompletion: UserProgressState = {
      ...userProgress,
      completedLessonIds: updatedCompletedLessons,
      completedSkillIds: updatedCompletedSkills,
      currentSkillId: nextSkillId,
      skillMastery: updatedSkillMastery,
      skillMasteryRecords: updatedSkillMasteryRecords,
      lessonProgress: updatedLessonProgress,
      lastVisitedLessonId:
        userProgress.lastVisitedLessonId === lessonId ? undefined : userProgress.lastVisitedLessonId
    };

    if (!isFirstTime) {
      return baseWithCompletion;
    }

    return progressionService.recordActivityXp(baseWithCompletion, awardedXp, {
      lessonsDelta: 1,
      today
    });
  }
};
