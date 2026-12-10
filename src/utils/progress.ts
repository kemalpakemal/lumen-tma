import type { LocalStats } from '../types/progress';

export const STATS_KEY = 'saymint:stats:v2';
export const ONBOARDED_KEY = 'saymint:onboarded:v1';
export const GOAL_KEY = 'saymint:goal:v1';

export const EMPTY_STATS: LocalStats = {
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
  completedLessonIds: [],
  completedDates: []
};

export function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The lesson remains usable if Telegram or the browser blocks local storage.
  }
}

export function readStats(): LocalStats {
  const raw = readStorage(STATS_KEY);
  if (!raw) return EMPTY_STATS;
  try {
    const value = JSON.parse(raw) as Partial<LocalStats>;
    return {
      xp: Number.isFinite(value.xp) ? Math.max(0, Number(value.xp)) : 0,
      streak: Number.isFinite(value.streak) ? Math.max(0, Number(value.streak)) : 0,
      lastCompletedDate: typeof value.lastCompletedDate === 'string' ? value.lastCompletedDate : null,
      completedLessonIds: Array.isArray(value.completedLessonIds) ? value.completedLessonIds.filter((id): id is string => typeof id === 'string') : [],
      completedDates: Array.isArray(value.completedDates) ? value.completedDates.filter((date): date is string => typeof date === 'string').slice(-90) : []
    };
  } catch {
    return EMPTY_STATS;
  }
}

export function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function russianDayCount(value: number) {
  const lastTwo = value % 100;
  if (lastTwo >= 11 && lastTwo <= 14) return 'дней';
  const last = value % 10;
  if (last === 1) return 'день';
  if (last >= 2 && last <= 4) return 'дня';
  return 'дней';
}

export function russianMinuteCount(seconds: number) {
  const value = Math.ceil(seconds / 60);
  const lastTwo = value % 100;
  const last = value % 10;
  const unit = lastTwo >= 11 && lastTwo <= 14 ? 'минут' : last === 1 ? 'минута' : last >= 2 && last <= 4 ? 'минуты' : 'минут';
  return `${value} ${unit}`;
}
