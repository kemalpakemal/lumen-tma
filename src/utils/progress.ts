import type { LocalStats } from '../types/progress';

export const STATS_KEY = 'lumen:stats:v2';
export const ONBOARDED_KEY = 'lumen:onboarded:v1';
export const GOAL_KEY = 'lumen:goal:v1';
export const DAILY_GOAL_KEY = 'lumen:daily-goal:v1';
export const REMINDER_SLOT_KEY = 'lumen:reminder-slot:v1';
export const PLACEMENT_LEVEL_KEY = 'lumen:placement-level:v1';

const LEGACY_STORAGE_KEYS: Record<string, string> = {
  [STATS_KEY]: 'saymint:stats:v2',
  [ONBOARDED_KEY]: 'saymint:onboarded:v1',
  [GOAL_KEY]: 'saymint:goal:v1',
  [DAILY_GOAL_KEY]: 'saymint:daily-goal:v1',
  [REMINDER_SLOT_KEY]: 'saymint:reminder-slot:v1',
  [PLACEMENT_LEVEL_KEY]: 'saymint:placement-level:v1'
};

export const EMPTY_STATS: LocalStats = {
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
  completedLessonIds: [],
  completedDates: [],
  dailyMinutesByDate: {}
};

export function readStorage(key: string) {
  try {
    const value = window.localStorage.getItem(key);
    const legacyKey = LEGACY_STORAGE_KEYS[key];
    if (value !== null) {
      if (legacyKey) window.localStorage.removeItem(legacyKey);
      return value;
    }

    if (!legacyKey) return null;
    const legacyValue = window.localStorage.getItem(legacyKey);
    if (legacyValue !== null) {
      window.localStorage.setItem(key, legacyValue);
      window.localStorage.removeItem(legacyKey);
    }
    return legacyValue;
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
      completedDates: Array.isArray(value.completedDates) ? value.completedDates.filter((date): date is string => typeof date === 'string').slice(-90) : [],
      dailyMinutesByDate: value.dailyMinutesByDate && typeof value.dailyMinutesByDate === 'object'
        ? Object.fromEntries(Object.entries(value.dailyMinutesByDate).filter(([, minutes]) => Number.isFinite(minutes) && Number(minutes) >= 0).slice(-90))
        : {}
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
