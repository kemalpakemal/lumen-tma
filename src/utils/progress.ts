import type { LocalStats } from '../types/progress';

export const ONBOARDED_KEY = 'lumen_onboarded';
export const GOAL_KEY = 'lumen_goal';
export const DAILY_GOAL_KEY = 'lumen_daily_goal_minutes';
export const REMINDER_SLOT_KEY = 'lumen_reminder_slot';
export const PLACEMENT_LEVEL_KEY = 'lumen_placement_level';
export const STATS_KEY = 'lumen_stats';

const DEFAULT_STATS: LocalStats = {
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
  completedLessonIds: [],
  completedDates: [],
  dailyMinutesByDate: {}
};

export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function readStats(): LocalStats {
  const raw = readStorage(STATS_KEY);
  if (!raw) return { ...DEFAULT_STATS, completedLessonIds: [], completedDates: [], dailyMinutesByDate: {} };
  try {
    const parsed = JSON.parse(raw) as Partial<LocalStats>;
    return {
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streak: typeof parsed.streak === 'number' && Number.isFinite(parsed.streak) ? parsed.streak : 0,
      lastCompletedDate: typeof parsed.lastCompletedDate === 'string' ? parsed.lastCompletedDate : null,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((item): item is string => typeof item === 'string')
        : [],
      completedDates: Array.isArray(parsed.completedDates)
        ? parsed.completedDates.filter((item): item is string => typeof item === 'string')
        : [],
      dailyMinutesByDate:
        parsed.dailyMinutesByDate && typeof parsed.dailyMinutesByDate === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.dailyMinutesByDate).filter(
                (entry): entry is [string, number] =>
                  typeof entry[0] === 'string' && typeof entry[1] === 'number' && Number.isFinite(entry[1])
              )
            )
          : {}
    };
  } catch {
    return { ...DEFAULT_STATS, completedLessonIds: [], completedDates: [], dailyMinutesByDate: {} };
  }
}

export function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function russianDayCount(count: number): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs >= 11 && abs <= 19) return 'дней';
  if (last === 1) return 'день';
  if (last >= 2 && last <= 4) return 'дня';
  return 'дней';
}

export function russianMinuteCount(durationSec: number): string {
  const minutes = Math.max(1, Math.ceil(durationSec / 60));
  const abs = minutes % 100;
  const last = abs % 10;
  if (abs >= 11 && abs <= 19) return `${minutes} минут`;
  if (last === 1) return `${minutes} минута`;
  if (last >= 2 && last <= 4) return `${minutes} минуты`;
  return `${minutes} минут`;
}

export function phraseWordMatch(target: string, heard: string): number {
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .replace(/’/g, "'")
      .replace(/[^a-z' ]+/g, ' ')
      .split(/[ \t\r\n]+/)
      .filter(Boolean);
  const targetWords = normalize(target);
  const heardWords = new Set(normalize(heard));
  if (!targetWords.length) return 0;
  return Math.round((targetWords.filter((word) => heardWords.has(word)).length / targetWords.length) * 100);
}

export function applyLessonCompletion(
  current: LocalStats,
  lessonId: string,
  durationSec: number,
  now: Date
): LocalStats {
  const todayString = dateKey(now);
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayString = dateKey(yesterday);

  const completedLessonIds = Array.from(new Set([...current.completedLessonIds, lessonId]));
  const completedDates = Array.from(new Set([...current.completedDates, todayString])).slice(-90);
  const dailyMinutesByDate = {
    ...current.dailyMinutesByDate,
    [todayString]: (current.dailyMinutesByDate[todayString] ?? 0) + Math.max(1, Math.ceil(durationSec / 60))
  };
  const recentDailyMinutes = Object.fromEntries(
    Object.entries(dailyMinutesByDate)
      .sort(([first], [second]) => first.localeCompare(second))
      .slice(-90)
  );

  if (current.lastCompletedDate === todayString) {
    return {
      ...current,
      completedLessonIds,
      completedDates,
      dailyMinutesByDate: recentDailyMinutes
    };
  }

  return {
    ...current,
    streak: current.lastCompletedDate === yesterdayString ? current.streak + 1 : 1,
    lastCompletedDate: todayString,
    completedLessonIds,
    completedDates,
    dailyMinutesByDate: recentDailyMinutes
  };
}
