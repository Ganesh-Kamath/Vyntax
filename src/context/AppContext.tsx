import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  LearningCourse, 
  Lesson, 
  SkillNode, 
  UserProgressState, 
  UserProfile,
  MistakeRecord
} from '../types';
import { PYTHON_COURSE } from '../data/pathCurriculum';
import { COURSES } from '../data/courses';
import { courseService } from '../services/courseService';
import { sound } from '../utils/audio';
import { progressionService, DEFAULT_ACHIEVEMENTS } from '../services/progressionService';
import { DEFAULT_AVATAR_URL, resolveSafeAvatarUrl } from '../utils/avatar';
import { LessonAttemptStats } from '../services/masteryService';
import { getHalfLifeForPips } from '../constants/mastery';
import { PlacementEvaluationResult } from '../services/placementDiagnosticService';
import { practiceStorageService } from '../services/practiceStorageService';
import { getLocalDateString } from '../utils/date';
import {
  PRIMARY_PROGRESS_KEY as STORAGE_KEY,
  THEME_PREF_KEY,
  SOUND_PREF_KEY,
  REDUCED_MOTION_KEY,
  ThemePreference,
  ImportMode,
  loadMigratedProgress,
  resolveThemeFromPreference,
  normalizeThemePreference,
  buildExportBackup,
  validateAndParseBackup,
  clearScopedVyntaxProgress
} from '../services/dataManagementService';

function loadProgress(fallback: UserProgressState): UserProgressState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return fallback;
  }
  return loadMigratedProgress(window.localStorage, fallback);
}

function saveProgress(progress: UserProgressState): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress to storage', err);
  }
}

const INITIAL_PROGRESS: UserProgressState = {
  userId: 'usr_learner',
  name: 'Learner',
  username: 'learner',
  avatarUrl: DEFAULT_AVATAR_URL,
  activeCourseId: 'python',
  streak: 0,
  bestStreak: 0,
  level: 1,
  totalXp: 0,
  energy: 5,
  maxEnergy: 5,
  dailyGoalXp: 50,
  dailyGoalEarnedXp: 0,
  completedSkillIds: [],
  currentSkillId: 'py_skill_1_1',
  completedLessonIds: [],
  completedChallengeIds: [],
  completedProjectIds: [],
  lessonProgress: {},
  skillMastery: {
    'py_skill_1_1': 0
  },
  skillMasteryRecords: {},
  mistakes: [],
  dailyGoal: {
    lessonsTarget: 2,
    lessonsCompleted: 0,
    xpTarget: 50,
    xpEarned: 0
  },
  activityHistory: [],
  freezeInventory: 1,
  freezeRepairsProgress: 0,
  freezeUsedDates: [],
  streakRescuePending: false,
  achievements: DEFAULT_ACHIEVEMENTS.map(a => ({ ...a }))
};

interface AppContextType {
  course: LearningCourse;
  activeCourse: any;
  allCourses: any[];
  userProfile: UserProfile;
  userProgress: UserProgressState;
  mistakes: MistakeRecord[];
  currentRoute: string;
  navigateTo: (route: string) => void;
  activeLesson: Lesson | null;
  activeLessonId: string | null;
  setActiveLessonId: (id: string | null) => void;
  startLesson: (lessonId: string) => void;
  exitLesson: () => void;
  recordLessonProgress: (lessonId: string, currentBlockIndex: number, totalBlocks: number) => void;
  completeLesson: (lessonId: string, xpReward: number, attemptStats?: LessonAttemptStats) => void;
  completeChallenge: (challengeId: string, xpReward: number) => void;
  completeProject: (projectId: string, xpReward: number) => void;
  recordMistake: (mistake: Omit<MistakeRecord, 'id' | 'timestamp' | 'frequency' | 'resolved'>) => void;
  resolveMistake: (mistakeId: string) => void;
  recordProactiveRepair: (conceptTag: string) => void;
  freezeInventory: number;
  freezeRepairsProgress: number;
  streakRescuePending: boolean;
  isStreakAtRisk: boolean;
  dismissStreakRescue: () => void;
  refreshSkillMastery: (skillId: string) => void;
  skipSkillsViaPlacement: (skillIds: string[], lessonIds: string[]) => void;
  applyDiagnosticPlacementResult: (result: PlacementEvaluationResult) => void;
  selectedSkillForModal: SkillNode | null;
  setSelectedSkillForModal: (skill: SkillNode | null) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  theme: 'light' | 'dark';
  themePreference: ThemePreference;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setThemePreference: (pref: ThemePreference) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  updateProfile: (updates: Partial<UserProgressState>) => void;
  switchCourse: (courseId: string) => void;
  resetProgress: () => void;
  exportProgress: () => string;
  importProgress: (jsonString: string, options?: { mode?: ImportMode }) => boolean;
  importProgressDetailed: (jsonString: string, options?: { mode?: ImportMode }) => { success: boolean; error?: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userProgress, setUserProgress] = useState<UserProgressState>(() => {
    return loadProgress(INITIAL_PROGRESS);
  });
  const course = courseService.getCourse(userProgress.activeCourseId || 'python');
  const activeCourse = COURSES.find(c => c.id === (userProgress.activeCourseId || 'python')) || COURSES[0];
  const switchCourse = (courseId: string) => {
    const target = courseService.getCourse(courseId);
    const firstSkill = target.units[0]?.skills[0];
    const firstLesson = firstSkill?.lessons[0];
    setUserProgress(prev => ({ ...prev, activeCourseId: courseId, currentSkillId: firstSkill?.id || prev.currentSkillId }));
    if (firstLesson?.id) setActiveLessonId(firstLesson.id);
  };

  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash) {
        return window.location.hash.replace('#', '') || '/';
      }
      if (window.location.pathname && window.location.pathname !== '/') {
        return window.location.pathname;
      }
    }
    return '/';
  });

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string | null>('1.1');
  const [selectedSkillForModal, setSelectedSkillForModal] = useState<SkillNode | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    let initial = true;
    try {
      const saved = localStorage.getItem(SOUND_PREF_KEY);
      if (saved === 'false') initial = false;
    } catch {}
    sound.toggleSound(initial);
    return initial;
  });

  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(() => {
    try {
      const saved = localStorage.getItem(THEME_PREF_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved;
      }
    } catch {}
    return 'system';
  });

  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemPrefersDark(e.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  const theme: 'light' | 'dark' = resolveThemeFromPreference(themePreference, systemPrefersDark);

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(THEME_PREF_KEY, themePreference);
    } catch (e) {
      console.error('Failed to save theme', e);
    }
  }, [theme, themePreference]);

  const setThemePreference = (pref: ThemePreference) => {
    sound.playClick();
    setThemePreferenceState(normalizeThemePreference(pref));
  };

  const toggleTheme = () => {
    sound.playClick();
    setThemePreferenceState(theme === 'dark' ? 'light' : 'dark');
  };

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemePreferenceState(newTheme);
  };

  // Sync to localStorage
  useEffect(() => {
    saveProgress(userProgress);
  }, [userProgress]);

  // Check and apply streak freeze protection on boot
  useEffect(() => {
    setUserProgress(prev => progressionService.checkAndApplyStreakFreeze(prev));
  }, []);

  const dismissStreakRescue = () => {
    setUserProgress(prev => ({ ...prev, streakRescuePending: false }));
  };

  const isStreakAtRisk = (() => {
    const todayStr = getLocalDateString();
    const practicedToday = (userProgress.activityHistory || []).some(
      a => a.date === todayStr && (a.xp > 0 || a.lessonsCount > 0)
    );
    const currentHour = new Date().getHours();
    return !practicedToday && userProgress.streak > 0 && currentHour >= 18;
  })();

  // Sync hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) setCurrentRoute(hash);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (route: string) => {
    sound.playClick();
    window.location.hash = route;
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startLesson = (lessonId: string) => {
    sound.playClick();
    let foundLesson: Lesson | null = null;
    for (const unit of course.units) {
      for (const skill of unit.skills) {
        const l = skill.lessons.find(item => item.id === lessonId);
        if (l) {
          foundLesson = l;
          break;
        }
      }
    }

    if (foundLesson) {
      setActiveLesson(foundLesson);
      setActiveLessonId(foundLesson.id);
      setSelectedSkillForModal(null);
      navigateTo(`/app/lesson/${foundLesson.id}`);
    } else {
      navigateTo(`/app/lesson/${lessonId}`);
    }
  };

  const exitLesson = () => {
    setActiveLesson(null);
    navigateTo('/app');
  };

  const recordLessonProgress = (lessonId: string, currentBlockIndex: number, totalBlocks: number) => {
    if (!lessonId || totalBlocks <= 0) return;
    setUserProgress(prev => {
      if (prev.completedLessonIds.includes(lessonId)) {
        return prev;
      }
      const clampedIdx = Math.min(totalBlocks - 1, Math.max(0, currentBlockIndex));
      const existing = prev.lessonProgress?.[lessonId];
      if (
        existing &&
        existing.currentBlockIndex === clampedIdx &&
        existing.totalBlocks === totalBlocks &&
        prev.lastVisitedLessonId === lessonId
      ) {
        return prev;
      }
      return {
        ...prev,
        lastVisitedLessonId: lessonId,
        lessonProgress: {
          ...(prev.lessonProgress || {}),
          [lessonId]: {
            currentBlockIndex: clampedIdx,
            totalBlocks,
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  };

  const completeLesson = (lessonId: string, xpReward: number, attemptStats?: LessonAttemptStats) => {
    setUserProgress(prev => progressionService.processLessonCompletion(prev, lessonId, xpReward, course, attemptStats));
  };

  const completeChallenge = (challengeId: string, xpReward: number) => {
    practiceStorageService.setChallengeCompleted(challengeId, true);
    setUserProgress(prev => progressionService.processChallengeCompletion(prev, challengeId, xpReward));
  };

  const completeProject = (projectId: string, xpReward: number) => {
    practiceStorageService.setProjectCompleted(projectId, true);
    setUserProgress(prev => progressionService.processProjectCompletion(prev, projectId, xpReward));
  };

  const recordMistake = (mistake: Omit<MistakeRecord, 'id' | 'timestamp' | 'frequency' | 'resolved'>) => {
    setUserProgress(prev => {
      const existing = prev.mistakes;
      const idx = existing.findIndex(m => m.skillId === mistake.skillId && m.mistakeType === mistake.mistakeType && !m.resolved);

      let updatedList: MistakeRecord[];
      if (idx >= 0) {
        const found = existing[idx];
        const updated: MistakeRecord = {
          ...found,
          userCode: mistake.userCode,
          frequency: found.frequency + 1,
          timestamp: new Date().toISOString()
        };
        updatedList = [...existing];
        updatedList[idx] = updated;
      } else {
        const newRecord: MistakeRecord = {
          ...mistake,
          id: `mst_${Date.now()}`,
          frequency: 1,
          resolved: false,
          timestamp: new Date().toISOString()
        };
        updatedList = [newRecord, ...existing];
      }

      return {
        ...prev,
        mistakes: updatedList
      };
    });
  };

  const resolveMistake = (mistakeId: string) => {
    setUserProgress(prev => {
      const target = prev.mistakes.find(m => m.id === mistakeId);
      if (!target || target.resolved) return prev; // Deduplicate: already resolved
      const updatedMistakes = prev.mistakes.map(m => m.id === mistakeId ? { ...m, resolved: true } : m);

      // If this mistake was tied to a skill, resolving it can help lift mastery by 1 pip
      const updatedMastery = { ...prev.skillMastery };
      const updatedMasteryRecords = { ...(prev.skillMasteryRecords || {}) };
      if (target.skillId && typeof updatedMastery[target.skillId] === 'number') {
        const currentPips = updatedMastery[target.skillId];
        if (currentPips >= 0 && currentPips < 5) {
          const newPips = currentPips + 1;
          updatedMastery[target.skillId] = newPips;
          updatedMasteryRecords[target.skillId] = {
            pips: newPips,
            lastPracticedAt: new Date().toISOString(),
            halfLifeDays: getHalfLifeForPips(newPips)
          };
        }
      }

      const resolvedCount = updatedMistakes.filter(m => m.resolved).length;
      const updatedAchievements = prev.achievements.map(ach => {
        if (ach.id === 'repair_prodigy') {
          const progress = Math.min(resolvedCount, ach.maxProgress || 3);
          return { ...ach, progress, unlocked: progress >= (ach.maxProgress || 3) };
        }
        return ach;
      });

      // Earn streak freeze progress (1 freeze per 3 resolved mistakes, capped at 2)
      const freezeOutcome = progressionService.recordMistakeResolution(prev);
      if (freezeOutcome.freezeEarned) {
        sound.playRepair();
      }

      const baseUpdated: UserProgressState = {
        ...prev,
        mistakes: updatedMistakes,
        skillMastery: updatedMastery,
        skillMasteryRecords: updatedMasteryRecords,
        achievements: updatedAchievements,
        freezeInventory: freezeOutcome.freezeInventory,
        freezeRepairsProgress: freezeOutcome.freezeRepairsProgress
      };

      return progressionService.processMistakeResolutionXp(baseUpdated, 50);
    });
  };

  const recordProactiveRepair = (conceptTag: string) => {
    const normalizedTag = String(conceptTag || '').trim().toUpperCase().replace(/\s+/g, '_');
    if (!normalizedTag) return;
    setUserProgress(prev => {
      const prevCounts = prev.repairedConceptCounts || {};
      const nextCount = (prevCounts[normalizedTag] || 0) + 1;
      const freezeOutcome = progressionService.recordMistakeResolution(prev);
      if (freezeOutcome.freezeEarned) {
        sound.playRepair();
      }
      const updatedBase: UserProgressState = {
        ...prev,
        repairedConceptCounts: {
          ...prevCounts,
          [normalizedTag]: nextCount
        },
        freezeInventory: freezeOutcome.freezeInventory,
        freezeRepairsProgress: freezeOutcome.freezeRepairsProgress
      };
      return progressionService.processMistakeResolutionXp(updatedBase, 25);
    });
  };

  const refreshSkillMastery = (skillId: string) => {
    setUserProgress(prev => {
      const refreshed = progressionService.refreshSkillMastery(prev, skillId, 15);
      sound.playSuccess();
      return refreshed;
    });
  };

  const skipSkillsViaPlacement = (skillIds: string[], lessonIds: string[]) => {
    setUserProgress(prev => {
      const updatedLessons = Array.from(new Set([...prev.completedLessonIds, ...lessonIds]));
      const updatedMastery = { ...prev.skillMastery };
      const updatedMasteryRecords = { ...(prev.skillMasteryRecords || {}) };
      skillIds.forEach(sId => {
        updatedMastery[sId] = 5; // Mastered (Skipped via placement test)
        updatedMasteryRecords[sId] = {
          pips: 5,
          lastPracticedAt: new Date().toISOString(),
          halfLifeDays: getHalfLifeForPips(5)
        };
      });
      const newTotalXp = prev.totalXp + (skillIds.length * 50);
      return {
        ...prev,
        completedLessonIds: updatedLessons,
        skillMastery: updatedMastery,
        skillMasteryRecords: updatedMasteryRecords,
        totalXp: newTotalXp,
        level: progressionService.calculateLevel(newTotalXp).level
      };
    });
  };

  const applyDiagnosticPlacementResult = (result: PlacementEvaluationResult) => {
    setUserProgress(prev => {
      const updatedCompletedSkills = Array.from(new Set([...prev.completedSkillIds, ...result.masteredSkillIds]));
      const updatedCompletedLessons = Array.from(new Set([...prev.completedLessonIds, ...result.masteredLessonIds]));
      const updatedMastery = { ...prev.skillMastery };
      const updatedMasteryRecords = { ...(prev.skillMasteryRecords || {}) };

      result.masteredSkillIds.forEach(sId => {
        updatedMastery[sId] = 5;
        updatedMasteryRecords[sId] = {
          pips: 5,
          lastPracticedAt: new Date().toISOString(),
          halfLifeDays: getHalfLifeForPips(5)
        };
      });

      const existingMistakeKeys = new Set(prev.mistakes.map(m => `${m.skillId}_${m.mistakeType}`));
      const newMistakes = result.mistakeRecords.filter(m => !existingMistakeKeys.has(`${m.skillId}_${m.mistakeType}`));
      const updatedMistakes = [...newMistakes, ...prev.mistakes];
      const newTotalXp = prev.totalXp + result.awardedXp;

      return {
        ...prev,
        completedSkillIds: updatedCompletedSkills,
        completedLessonIds: updatedCompletedLessons,
        currentSkillId: result.nextSkillId,
        skillMastery: updatedMastery,
        skillMasteryRecords: updatedMasteryRecords,
        totalXp: newTotalXp,
        level: progressionService.calculateLevel(newTotalXp).level,
        mistakes: updatedMistakes,
        hasCompletedOnboarding: true,
        onboardingPlacementTier: result.placementTier,
        diagnosedMisconceptions: result.diagnosedMisconceptions
      };
    });
  };

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('vyntax_reduced_motion');
      if (saved !== null) return saved === 'true';
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return true;
      }
    } catch {}
    return false;
  });

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-reduced-motion', reducedMotion ? 'true' : 'false');
      localStorage.setItem(REDUCED_MOTION_KEY, String(reducedMotion));
    } catch {}
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    sound.playClick();
    setReducedMotion(prev => !prev);
  };

  const updateProfile = (updates: Partial<UserProgressState>) => {
    setUserProgress(prev => {
      const nextGoalXp = typeof updates.dailyGoalXp === 'number' && Number.isFinite(updates.dailyGoalXp)
        ? Math.max(10, Math.round(updates.dailyGoalXp))
        : prev.dailyGoalXp;
      const mergedDailyGoal = updates.dailyGoal
        ? { ...prev.dailyGoal, ...updates.dailyGoal, xpTarget: nextGoalXp }
        : { ...prev.dailyGoal, xpTarget: nextGoalXp };
      const sanitizedName = typeof updates.name === 'string'
        ? (updates.name.trim().slice(0, 60) || 'Learner')
        : prev.name;
      const sanitizedUsername = typeof updates.username === 'string'
        ? (updates.username.trim().replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 40) || 'learner')
        : prev.username;
      const sanitizedAvatar = updates.avatarUrl !== undefined
        ? resolveSafeAvatarUrl(updates.avatarUrl)
        : resolveSafeAvatarUrl(prev.avatarUrl);
      const updated: UserProgressState = {
        ...prev,
        ...updates,
        name: sanitizedName,
        username: sanitizedUsername,
        avatarUrl: sanitizedAvatar,
        dailyGoalXp: nextGoalXp,
        dailyGoal: mergedDailyGoal
      };
      return updated;
    });
  };

  const resetProgress = () => {
    try {
      clearScopedVyntaxProgress(window.localStorage);
    } catch {}
    const fresh = progressionService.sanitizeUserProgress({}, INITIAL_PROGRESS);
    setUserProgress(fresh);
    saveProgress(fresh);
  };

  const exportProgress = (): string => {
    const completedChallenges = practiceStorageService.getCompletedChallengeIds();
    const completedProjects = practiceStorageService.getCompletedProjectIds();
    const backupData = buildExportBackup(
      userProgress,
      {
        themePreference,
        soundEnabled,
        reducedMotion,
        dailyGoalXp: userProgress.dailyGoalXp
      },
      completedChallenges,
      completedProjects
    );
    return JSON.stringify(backupData, null, 2);
  };

  const importProgressDetailed = (
    jsonString: string,
    options: { mode?: ImportMode } = {}
  ): { success: boolean; error?: string } => {
    const result = validateAndParseBackup(jsonString, INITIAL_PROGRESS, {
      mode: options.mode || 'replace',
      currentProgress: userProgress
    });

    if (!result.valid || !result.progress) {
      return { success: false, error: result.error || 'Invalid backup file.' };
    }

    const sanitized = result.progress;
    setUserProgress(sanitized);
    saveProgress(sanitized);

    try {
      // Clear stale challenge/project completion flags only when replacing, then apply imported completions
      if ((options.mode || 'replace') === 'replace') {
        practiceStorageService.getCompletedChallengeIds().forEach(id => practiceStorageService.setChallengeCompleted(id, false));
        practiceStorageService.getCompletedProjectIds().forEach(id => practiceStorageService.setProjectCompleted(id, false));
      }
      (result.completedChallenges || []).forEach(id => practiceStorageService.setChallengeCompleted(id, true));
      (result.completedProjects || []).forEach(id => practiceStorageService.setProjectCompleted(id, true));

      if (result.settings?.themePreference) {
        setThemePreferenceState(result.settings.themePreference);
      }
      if (typeof result.settings?.soundEnabled === 'boolean') {
        sound.toggleSound(result.settings.soundEnabled);
        setSoundEnabled(result.settings.soundEnabled);
        localStorage.setItem(SOUND_PREF_KEY, String(result.settings.soundEnabled));
      }
      if (typeof result.settings?.reducedMotion === 'boolean') {
        setReducedMotion(result.settings.reducedMotion);
      }
    } catch {}

    return { success: true };
  };

  const importProgress = (jsonString: string, options?: { mode?: ImportMode }): boolean => {
    return importProgressDetailed(jsonString, options).success;
  };

  const toggleSound = () => {
    const next = sound.toggleSound();
    setSoundEnabled(next);
    try {
      localStorage.setItem(SOUND_PREF_KEY, String(next));
    } catch {}
  };

  return (
    <AppContext.Provider
      value={{
        course,
        activeCourse,
        switchCourse,
        allCourses: COURSES,
        userProfile: userProgress,
        userProgress,
        mistakes: userProgress.mistakes,
        currentRoute,
        navigateTo,
        activeLesson,
        activeLessonId,
        setActiveLessonId,
        startLesson,
        exitLesson,
        recordLessonProgress,
        completeLesson,
        completeChallenge,
        completeProject,
        recordMistake,
        resolveMistake,
        recordProactiveRepair,
        freezeInventory: userProgress.freezeInventory ?? 1,
        freezeRepairsProgress: userProgress.freezeRepairsProgress ?? 0,
        streakRescuePending: Boolean(userProgress.streakRescuePending),
        isStreakAtRisk,
        dismissStreakRescue,
        refreshSkillMastery,
        skipSkillsViaPlacement,
        applyDiagnosticPlacementResult,
        selectedSkillForModal,
        setSelectedSkillForModal,
        soundEnabled,
        toggleSound,
        theme,
        themePreference,
        toggleTheme,
        setTheme,
        setThemePreference,
        reducedMotion,
        toggleReducedMotion,
        updateProfile,
        resetProgress,
        exportProgress,
        importProgress,
        importProgressDetailed
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
