export interface LocalStats {
  xp: number;
  streak: number;
  lastCompletedDate: string | null;
  completedLessonIds: string[];
  completedDates: string[];
  dailyMinutesByDate: Record<string, number>;
}
