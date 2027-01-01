/**
 * Persistence service for Practice Workspace (Playground & Challenges).
 * Prevents scattered localStorage calls across components.
 */

const PLAYGROUND_PREFIX = 'vyntax_practice_playground_';
const CHALLENGE_PREFIX = 'vyntax_practice_challenge_';
const CHALLENGE_COMPLETED_PREFIX = 'vyntax_practice_challenge_completed_';
const PROJECT_CODE_PREFIX = 'vyntax_project_code_';
const PROJECT_COMPLETED_PREFIX = 'vyntax_project_completed_';
const PROJECT_CHECKLIST_PREFIX = 'vyntax_project_checklist_';
const PROJECT_VERIFIED_PREFIX = 'vyntax_project_verified_';

export const practiceStorageService = {
  // --- Playground Storage ---
  getPlaygroundCode(languageId: string, defaultCode: string): string {
    try {
      const saved = localStorage.getItem(`${PLAYGROUND_PREFIX}${languageId}`);
      return saved !== null ? saved : defaultCode;
    } catch (e) {
      console.warn('Failed to read playground code from localStorage', e);
      return defaultCode;
    }
  },

  savePlaygroundCode(languageId: string, code: string): void {
    try {
      localStorage.setItem(`${PLAYGROUND_PREFIX}${languageId}`, code);
    } catch (e) {
      console.warn('Failed to save playground code to localStorage', e);
    }
  },

  resetPlaygroundCode(languageId: string, defaultCode: string): void {
    try {
      localStorage.setItem(`${PLAYGROUND_PREFIX}${languageId}`, defaultCode);
    } catch (e) {
      console.warn('Failed to reset playground code in localStorage', e);
    }
  },

  // --- Challenge Storage ---
  getChallengeCode(challengeId: string, defaultCode: string): string {
    try {
      const saved = localStorage.getItem(`${CHALLENGE_PREFIX}${challengeId}`);
      return saved !== null ? saved : defaultCode;
    } catch (e) {
      console.warn('Failed to read challenge code from localStorage', e);
      return defaultCode;
    }
  },

  saveChallengeCode(challengeId: string, code: string): void {
    try {
      localStorage.setItem(`${CHALLENGE_PREFIX}${challengeId}`, code);
    } catch (e) {
      console.warn('Failed to save challenge code to localStorage', e);
    }
  },

  resetChallengeCode(challengeId: string, defaultCode: string): void {
    try {
      localStorage.setItem(`${CHALLENGE_PREFIX}${challengeId}`, defaultCode);
    } catch (e) {
      console.warn('Failed to reset challenge code in localStorage', e);
    }
  },

  isChallengeCompleted(challengeId: string): boolean {
    try {
      return localStorage.getItem(`${CHALLENGE_COMPLETED_PREFIX}${challengeId}`) === 'true';
    } catch {
      return false;
    }
  },

  setChallengeCompleted(challengeId: string, completed: boolean): void {
    try {
      localStorage.setItem(`${CHALLENGE_COMPLETED_PREFIX}${challengeId}`, String(completed));
    } catch (e) {
      console.warn('Failed to save challenge completion state', e);
    }
  },

  getCompletedChallengeIds(): string[] {
    try {
      const completed: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(CHALLENGE_COMPLETED_PREFIX)) {
          if (localStorage.getItem(key) === 'true') {
            completed.push(key.replace(CHALLENGE_COMPLETED_PREFIX, ''));
          }
        }
      }
      return completed;
    } catch {
      return [];
    }
  },

  // --- Project Storage ---
  getProjectCode(projectId: string, defaultCode: string): string {
    try {
      const saved = localStorage.getItem(`${PROJECT_CODE_PREFIX}${projectId}`);
      return saved !== null ? saved : defaultCode;
    } catch {
      return defaultCode;
    }
  },

  saveProjectCode(projectId: string, code: string): void {
    try {
      localStorage.setItem(`${PROJECT_CODE_PREFIX}${projectId}`, code);
    } catch (e) {
      console.warn('Failed to save project code to localStorage', e);
    }
  },

  resetProjectCode(projectId: string, defaultCode: string): void {
    try {
      localStorage.setItem(`${PROJECT_CODE_PREFIX}${projectId}`, defaultCode);
      localStorage.removeItem(`${PROJECT_VERIFIED_PREFIX}${projectId}`);
    } catch (e) {
      console.warn('Failed to reset project code in localStorage', e);
    }
  },

  isProjectCompleted(projectId: string): boolean {
    try {
      return localStorage.getItem(`${PROJECT_COMPLETED_PREFIX}${projectId}`) === 'true';
    } catch {
      return false;
    }
  },

  setProjectCompleted(projectId: string, completed: boolean): void {
    try {
      localStorage.setItem(`${PROJECT_COMPLETED_PREFIX}${projectId}`, String(completed));
    } catch (e) {
      console.warn('Failed to save project completion state', e);
    }
  },

  getCompletedProjectIds(): string[] {
    try {
      const completed: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(PROJECT_COMPLETED_PREFIX)) {
          if (localStorage.getItem(key) === 'true') {
            completed.push(key.replace(PROJECT_COMPLETED_PREFIX, ''));
          }
        }
      }
      return completed;
    } catch {
      return [];
    }
  },

  getProjectChecklist(projectId: string): Record<number, boolean> {
    try {
      const raw = localStorage.getItem(`${PROJECT_CHECKLIST_PREFIX}${projectId}`);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  },

  saveProjectChecklist(projectId: string, checklist: Record<number, boolean>): void {
    try {
      localStorage.setItem(`${PROJECT_CHECKLIST_PREFIX}${projectId}`, JSON.stringify(checklist));
    } catch {}
  },

  getProjectVerifiedRun(projectId: string): boolean {
    try {
      return localStorage.getItem(`${PROJECT_VERIFIED_PREFIX}${projectId}`) === 'true';
    } catch {
      return false;
    }
  },

  setProjectVerifiedRun(projectId: string, verified: boolean): void {
    try {
      if (verified) {
        localStorage.setItem(`${PROJECT_VERIFIED_PREFIX}${projectId}`, 'true');
      } else {
        localStorage.removeItem(`${PROJECT_VERIFIED_PREFIX}${projectId}`);
      }
    } catch {}
  }
};
