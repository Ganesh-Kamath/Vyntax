/**
 * Local calendar date utilities to ensure streaks, daily goals, and activity
 * charts always align with the student's local calendar day.
 */

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

/**
 * Formats a Date as YYYY-MM-DD in the student's local timezone.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  const year = safeDate.getFullYear();
  const month = pad2(safeDate.getMonth() + 1);
  const day = pad2(safeDate.getDate());
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD or ISO timestamp into a local Date without UTC day-shift.
 */
export function parseLocalDateString(dateStr?: string | null): Date | null {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const trimmed = dateStr.trim();
  const ymdMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (ymdMatch) {
    const year = Number(ymdMatch[1]);
    const month = Number(ymdMatch[2]);
    const day = Number(ymdMatch[3]);
    const d = new Date(year, month - 1, day, 12, 0, 0, 0);
    if (
      d.getFullYear() === year &&
      d.getMonth() === month - 1 &&
      d.getDate() === day
    ) {
      return d;
    }
    return null;
  }

  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Returns a new Date shifted by `days` local calendar days.
 */
export function addLocalDays(date: Date, days: number): Date {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/**
 * Formats a YYYY-MM-DD activity date into a clean student-facing label.
 */
export function formatActivityDateLabel(dateStr?: string | null, today: Date = new Date()): string {
  const parsed = parseLocalDateString(dateStr);
  if (!parsed) return 'Unavailable';

  const parsedKey = getLocalDateString(parsed);
  const todayKey = getLocalDateString(today);
  const yesterdayKey = getLocalDateString(addLocalDays(today, -1));

  if (parsedKey === todayKey) return 'Today';
  if (parsedKey === yesterdayKey) return 'Yesterday';

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: parsed.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
  });
}
