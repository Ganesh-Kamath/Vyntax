import { UserProgressState } from '../types';
import { progressionService } from './progressionService';

export const PRIMARY_PROGRESS_KEY = 'vyntax_progress_v4';
export const LEGACY_PROGRESS_KEYS = [
  'vyntax_progress_v3',
  'vyntax_progress_v2',
  'vyntax_progress_v1',
  'codolingo_progress_v4',
  'codolingo_progress_v3',
  'codolingo_progress'
] as const;

export const THEME_PREF_KEY = 'vyntax_theme';
export const SOUND_PREF_KEY = 'vyntax_sound_enabled';
export const REDUCED_MOTION_KEY = 'vyntax_reduced_motion';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface ExportedSettingsSnapshot {
  themePreference?: ThemePreference;
  soundEnabled?: boolean;
  reducedMotion?: boolean;
  dailyGoalXp?: number;
}

export interface StudentBackupV2 {
  format: 'vyntax-student-backup';
  version: 2;
  exportedAt: string;
  settings: ExportedSettingsSnapshot;
  userProgress: UserProgressState;
  completedChallenges: string[];
  completedProjects: string[];
}

export type ImportMode = 'replace' | 'merge';

export interface ParsedBackupResult {
  valid: boolean;
  error?: string;
  progress?: UserProgressState;
  settings?: ExportedSettingsSnapshot;
  completedChallenges?: string[];
  completedProjects?: string[];
}

const MAX_IMPORT_BYTES = 2 * 1024 * 1024; // 2 MB safety cap
const SECRET_KEY_PATTERN = /(token|secret|password|apikey|api_key|credential|auth)/i;

const VYNTAX_PROGRESS_PREFIXES = [
  'vyntax_practice_playground_',
  'vyntax_practice_challenge_',
  'vyntax_practice_challenge_completed_',
  'vyntax_project_code_',
  'vyntax_project_completed_',
  'vyntax_project_checklist_',
  'vyntax_project_verified_',
];

const VYNTAX_EXACT_PROGRESS_KEYS = [
  PRIMARY_PROGRESS_KEY,
  'vyntax_completed_challenges',
  'vyntax_coach_marks',
  'vyntax_playground_code_python',
  'vyntax_playground_editor_theme',
  'vyntax_playground_terminal_height',
];

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key?(index: number): string | null;
  readonly length?: number;
}

export function resolveThemeFromPreference(
  pref: ThemePreference,
  systemPrefersDark: boolean
): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  return systemPrefersDark ? 'dark' : 'light';
}

export function normalizeThemePreference(raw: unknown): ThemePreference {
  if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  return 'system';
}

function collectCompletedIdsFromStorage(storage: StorageLike, prefix: string): string[] {
  const ids: string[] = [];
  if (typeof storage.length === 'number' && typeof storage.key === 'function') {
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && k.startsWith(prefix) && storage.getItem(k) === 'true') {
        ids.push(k.slice(prefix.length));
      }
    }
  }
  return ids;
}

/**
 * Loads student progress from primary storage or migrates idempotently from supported legacy keys
 * without deleting historical data or overwriting existing v4 progress.
 */
export function loadMigratedProgress(
  storage: StorageLike | null | undefined,
  fallback: UserProgressState
): UserProgressState {
  if (!storage) return fallback;

  try {
    const legacyChallenges = collectCompletedIdsFromStorage(storage, 'vyntax_practice_challenge_completed_');
    const legacyProjects = collectCompletedIdsFromStorage(storage, 'vyntax_project_completed_');

    let parsedSource: any = null;
    const primaryRaw = storage.getItem(PRIMARY_PROGRESS_KEY);
    if (primaryRaw) {
      try {
        const parsed = JSON.parse(primaryRaw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          parsedSource = parsed;
        }
      } catch {
        // Malformed primary JSON: fall through carefully without crashing
      }
    }

    if (!parsedSource) {
      for (const legacyKey of LEGACY_PROGRESS_KEYS) {
        const raw = storage.getItem(legacyKey);
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw);
          const candidate = parsed?.userProgress && typeof parsed.userProgress === 'object'
            ? parsed.userProgress
            : parsed;
          if (candidate && typeof candidate === 'object' && !Array.isArray(candidate)) {
            parsedSource = candidate;
            break;
          }
        } catch {
          // Skip malformed legacy entry
        }
      }
    }

    // Legacy completed challenges array support
    let legacyCompletedArr: string[] = [];
    try {
      const rawComp = storage.getItem('vyntax_completed_challenges');
      if (rawComp) {
        const arr = JSON.parse(rawComp);
        if (Array.isArray(arr)) {
          legacyCompletedArr = arr.filter((x): x is string => typeof x === 'string' && x.length > 0);
        }
      }
    } catch {}

    const baseObj = parsedSource || {};
    const mergedChallenges = Array.from(
      new Set([
        ...(Array.isArray(baseObj.completedChallengeIds) ? baseObj.completedChallengeIds : []),
        ...legacyChallenges,
        ...legacyCompletedArr
      ])
    );
    const mergedProjects = Array.from(
      new Set([
        ...(Array.isArray(baseObj.completedProjectIds) ? baseObj.completedProjectIds : []),
        ...legacyProjects
      ])
    );

    if (!parsedSource && mergedChallenges.length === 0 && mergedProjects.length === 0) {
      return progressionService.sanitizeUserProgress({}, fallback);
    }

    return progressionService.sanitizeUserProgress(
      {
        ...baseObj,
        completedChallengeIds: mergedChallenges,
        completedProjectIds: mergedProjects
      },
      fallback
    );
  } catch {
    return fallback;
  }
}

function scrubSensitiveFields(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    return obj.map(scrubSensitiveFields);
  }
  if (obj && typeof obj === 'object') {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      if (SECRET_KEY_PATTERN.test(k)) continue;
      clean[k] = scrubSensitiveFields(v);
    }
    return clean;
  }
  return obj;
}

export function buildExportBackup(
  userProgress: UserProgressState,
  settings: ExportedSettingsSnapshot,
  extraCompletedChallenges: string[] = [],
  extraCompletedProjects: string[] = []
): StudentBackupV2 {
  const completedChallenges = Array.from(
    new Set([...(userProgress.completedChallengeIds || []), ...extraCompletedChallenges])
  );
  const completedProjects = Array.from(
    new Set([...(userProgress.completedProjectIds || []), ...extraCompletedProjects])
  );

  const cleanProgress = scrubSensitiveFields({
    ...userProgress,
    completedChallengeIds: completedChallenges,
    completedProjectIds: completedProjects
  }) as UserProgressState;

  return {
    format: 'vyntax-student-backup',
    version: 2,
    exportedAt: new Date().toISOString(),
    settings: {
      themePreference: normalizeThemePreference(settings.themePreference),
      soundEnabled: settings.soundEnabled !== false,
      reducedMotion: Boolean(settings.reducedMotion),
      dailyGoalXp: userProgress.dailyGoalXp
    },
    userProgress: cleanProgress,
    completedChallenges,
    completedProjects
  };
}

export function mergeStudentProgress(
  current: UserProgressState,
  incoming: UserProgressState,
  fallback: UserProgressState
): UserProgressState {
  const completedLessonIds = Array.from(
    new Set([...(current.completedLessonIds || []), ...(incoming.completedLessonIds || [])])
  );
  const completedSkillIds = Array.from(
    new Set([...(current.completedSkillIds || []), ...(incoming.completedSkillIds || [])])
  );
  const completedChallengeIds = Array.from(
    new Set([...(current.completedChallengeIds || []), ...(incoming.completedChallengeIds || [])])
  );
  const completedProjectIds = Array.from(
    new Set([...(current.completedProjectIds || []), ...(incoming.completedProjectIds || [])])
  );

  const skillMastery: Record<string, number> = { ...(current.skillMastery || {}) };
  for (const [k, v] of Object.entries(incoming.skillMastery || {})) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      skillMastery[k] = Math.max(skillMastery[k] ?? 0, v);
    }
  }

  const historyMap = new Map<string, { date: string; xp: number; lessonsCount: number }>();
  for (const item of [...(current.activityHistory || []), ...(incoming.activityHistory || [])]) {
    if (!item || typeof item.date !== 'string') continue;
    const prev = historyMap.get(item.date);
    historyMap.set(item.date, {
      date: item.date,
      xp: Math.max(prev?.xp ?? 0, item.xp ?? 0),
      lessonsCount: Math.max(prev?.lessonsCount ?? 0, item.lessonsCount ?? 0)
    });
  }

  const mistakesMap = new Map<string, typeof current.mistakes[number]>();
  for (const m of [...(current.mistakes || []), ...(incoming.mistakes || [])]) {
    if (!m || !m.id) continue;
    const existing = mistakesMap.get(m.id);
    mistakesMap.set(m.id, existing ? { ...existing, ...m, resolved: existing.resolved || m.resolved } : m);
  }

  const repairedConceptCounts: Record<string, number> = { ...(current.repairedConceptCounts || {}) };
  for (const [k, v] of Object.entries(incoming.repairedConceptCounts || {})) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      repairedConceptCounts[k] = Math.max(repairedConceptCounts[k] ?? 0, v);
    }
  }

  return progressionService.sanitizeUserProgress(
    {
      ...current,
      name: current.name && current.name !== 'Learner' ? current.name : incoming.name,
      username: current.username && current.username !== 'learner' ? current.username : incoming.username,
      avatarUrl: incoming.avatarUrl || current.avatarUrl,
      totalXp: Math.max(current.totalXp || 0, incoming.totalXp || 0),
      streak: Math.max(current.streak || 0, incoming.streak || 0),
      bestStreak: Math.max(current.bestStreak || 0, incoming.bestStreak || 0),
      completedLessonIds,
      completedSkillIds,
      completedChallengeIds,
      completedProjectIds,
      skillMastery,
      activityHistory: Array.from(historyMap.values()),
      mistakes: Array.from(mistakesMap.values()),
      repairedConceptCounts
    },
    fallback
  );
}

/**
 * Validates and parses a JSON backup string BEFORE applying any change to state or storage.
 */
export function validateAndParseBackup(
  rawJson: string,
  fallback: UserProgressState,
  options: { mode?: ImportMode; currentProgress?: UserProgressState } = {}
): ParsedBackupResult {
  if (typeof rawJson !== 'string' || !rawJson.trim()) {
    return { valid: false, error: 'Backup input is empty. Paste valid JSON or choose a .json file.' };
  }

  if (rawJson.length > MAX_IMPORT_BYTES) {
    return { valid: false, error: 'Backup file exceeds the 2 MB safety limit.' };
  }

  let parsed: any;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { valid: false, error: 'Invalid JSON syntax. Please check the file formatting.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { valid: false, error: 'Backup root must be a JSON object.' };
  }

  if (parsed.format && parsed.format !== 'vyntax-student-backup') {
    return { valid: false, error: `Unsupported backup format "${String(parsed.format)}".` };
  }

  if (parsed.version !== undefined && (typeof parsed.version !== 'number' || parsed.version > 2 || parsed.version < 1)) {
    return { valid: false, error: `Unsupported backup version "${String(parsed.version)}".` };
  }

  const candidateProgress = parsed.userProgress && typeof parsed.userProgress === 'object' && !Array.isArray(parsed.userProgress)
    ? parsed.userProgress
    : parsed;

  const hasRecognizedFields =
    typeof candidateProgress.userId === 'string' ||
    Array.isArray(candidateProgress.completedLessonIds) ||
    Array.isArray(candidateProgress.completedSkillIds) ||
    typeof candidateProgress.totalXp === 'number';

  if (!hasRecognizedFields) {
    return { valid: false, error: 'JSON does not match a recognized VYNTAX student backup.' };
  }

  // Validate critical collection types when present
  const arrayKeys = ['completedLessonIds', 'completedSkillIds', 'completedChallengeIds', 'completedProjectIds', 'mistakes', 'activityHistory'];
  for (const key of arrayKeys) {
    if (candidateProgress[key] !== undefined && !Array.isArray(candidateProgress[key])) {
      return { valid: false, error: `Corrupted backup field "${key}": expected an array.` };
    }
  }

  if (candidateProgress.totalXp !== undefined && (typeof candidateProgress.totalXp !== 'number' || !Number.isFinite(candidateProgress.totalXp) || candidateProgress.totalXp < 0)) {
    return { valid: false, error: 'Corrupted backup field "totalXp": expected a non-negative number.' };
  }

  const extraChallenges: string[] = Array.isArray(parsed.completedChallenges)
    ? parsed.completedChallenges.filter((x: unknown): x is string => typeof x === 'string' && x.length > 0)
    : [];
  const extraProjects: string[] = Array.isArray(parsed.completedProjects)
    ? parsed.completedProjects.filter((x: unknown): x is string => typeof x === 'string' && x.length > 0)
    : [];

  const sanitizedIncoming = progressionService.sanitizeUserProgress(
    {
      ...candidateProgress,
      completedChallengeIds: Array.from(
        new Set([
          ...(Array.isArray(candidateProgress.completedChallengeIds) ? candidateProgress.completedChallengeIds : []),
          ...extraChallenges
        ])
      ),
      completedProjectIds: Array.from(
        new Set([
          ...(Array.isArray(candidateProgress.completedProjectIds) ? candidateProgress.completedProjectIds : []),
          ...extraProjects
        ])
      )
    },
    fallback
  );

  const finalProgress =
    options.mode === 'merge' && options.currentProgress
      ? mergeStudentProgress(options.currentProgress, sanitizedIncoming, fallback)
      : sanitizedIncoming;

  const settings: ExportedSettingsSnapshot | undefined =
    parsed.settings && typeof parsed.settings === 'object'
      ? {
          themePreference: parsed.settings.themePreference ? normalizeThemePreference(parsed.settings.themePreference) : undefined,
          soundEnabled: typeof parsed.settings.soundEnabled === 'boolean' ? parsed.settings.soundEnabled : undefined,
          reducedMotion: typeof parsed.settings.reducedMotion === 'boolean' ? parsed.settings.reducedMotion : undefined,
          dailyGoalXp: typeof parsed.settings.dailyGoalXp === 'number' ? parsed.settings.dailyGoalXp : undefined
        }
      : undefined;

  return {
    valid: true,
    progress: finalProgress,
    settings,
    completedChallenges: finalProgress.completedChallengeIds || [],
    completedProjects: finalProgress.completedProjectIds || []
  };
}

/**
 * Deletes ONLY scoped VYNTAX learning progress keys (never clears unrelated browser storage
 * or chosen UI theme/accessibility settings).
 */
export function clearScopedVyntaxProgress(storage: StorageLike | null | undefined): string[] {
  if (!storage) return [];
  const removedKeys: string[] = [];

  for (const exactKey of VYNTAX_EXACT_PROGRESS_KEYS) {
    if (storage.getItem(exactKey) !== null) {
      storage.removeItem(exactKey);
      removedKeys.push(exactKey);
    }
  }

  if (typeof storage.length === 'number' && typeof storage.key === 'function') {
    const keysToDelete: string[] = [];
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i);
      if (k && VYNTAX_PROGRESS_PREFIXES.some(prefix => k.startsWith(prefix))) {
        keysToDelete.push(k);
      }
    }
    for (const k of keysToDelete) {
      storage.removeItem(k);
      removedKeys.push(k);
    }
  }

  return removedKeys;
}
