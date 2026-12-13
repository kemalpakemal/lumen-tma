import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyLessonCompletion,
  dateKey,
  phraseWordMatch,
  russianDayCount,
  russianMinuteCount
} from './progress';
import type { LocalStats } from '../types/progress';

test('dateKey formats YYYY-MM-DD consistently', () => {
  const sample = new Date(2026, 2, 5);
  assert.equal(dateKey(sample), '2026-03-05');
});

test('russianDayCount handles singular and plural declensions', () => {
  assert.equal(russianDayCount(1), 'день');
  assert.equal(russianDayCount(2), 'дня');
  assert.equal(russianDayCount(5), 'дней');
  assert.equal(russianDayCount(11), 'дней');
  assert.equal(russianDayCount(21), 'день');
});

test('russianMinuteCount formats duration seconds into rounded minutes', () => {
  assert.equal(russianMinuteCount(60), '1 минута');
  assert.equal(russianMinuteCount(120), '2 минуты');
  assert.equal(russianMinuteCount(300), '5 минут');
});

test('phraseWordMatch computes percentage overlap ignoring punctuation and case', () => {
  assert.equal(phraseWordMatch('Could I get an oat latte to go, please?', 'could i get an oat latte to go please'), 100);
  assert.equal(phraseWordMatch('By card please', 'by card'), 67);
  assert.equal(phraseWordMatch('', 'hello'), 0);
});

test('applyLessonCompletion increments streak only on consecutive day and keeps same-day idempotent', () => {
  const base: LocalStats = {
    xp: 75,
    streak: 2,
    lastCompletedDate: '2026-04-09',
    completedLessonIds: ['coffee-berlin'],
    completedDates: ['2026-04-08', '2026-04-09'],
    dailyMinutesByDate: { '2026-04-09': 2 }
  };

  const nextDay = applyLessonCompletion(base, 'hotel-luggage', 180, new Date(2026, 3, 10));
  assert.equal(nextDay.streak, 3);
  assert.equal(nextDay.lastCompletedDate, '2026-04-10');
  assert.deepEqual(nextDay.completedLessonIds, ['coffee-berlin', 'hotel-luggage']);
  assert.equal(nextDay.dailyMinutesByDate['2026-04-10'], 3);

  const sameDayRepeat = applyLessonCompletion(nextDay, 'coffee-berlin', 120, new Date(2026, 3, 10));
  assert.equal(sameDayRepeat.streak, 3);
  assert.equal(sameDayRepeat.dailyMinutesByDate['2026-04-10'], 5);
});

test('applyLessonCompletion resets streak after a missed day', () => {
  const stale: LocalStats = {
    xp: 50,
    streak: 4,
    lastCompletedDate: '2026-04-01',
    completedLessonIds: ['coffee-berlin'],
    completedDates: ['2026-04-01'],
    dailyMinutesByDate: {}
  };

  const resumed = applyLessonCompletion(stale, 'coffee-berlin', 120, new Date(2026, 3, 10));
  assert.equal(resumed.streak, 1);
  assert.equal(resumed.lastCompletedDate, '2026-04-10');
});
