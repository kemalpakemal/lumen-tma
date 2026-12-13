import test from 'node:test';
import assert from 'node:assert/strict';
import type { LocalStats } from '../types/progress';
import {
  computeCardSwipeTransform,
  HOME_CARDS,
  resolveHomeCardState,
  resolveSwipeOutcome,
  stepDeckIndex
} from './homeDeck';

const EMPTY_STATS: LocalStats = {
  xp: 0,
  streak: 0,
  lastCompletedDate: null,
  completedLessonIds: [],
  completedDates: [],
  dailyMinutesByDate: {}
};

test('computeCardSwipeTransform tracks finger offset, arc, and clamps bounds', () => {
  assert.deepEqual(computeCardSwipeTransform(0), {
    translateX: 0,
    translateY: 0,
    rotateDeg: 0,
    progress: 0
  });
  const rightDrag = computeCardSwipeTransform(80);
  assert.equal(rightDrag.translateX, 80);
  assert.ok(rightDrag.rotateDeg > 0 && rightDrag.rotateDeg <= 7.2);
  assert.equal(rightDrag.progress, 1);

  const clamped = computeCardSwipeTransform(-400);
  assert.equal(clamped.translateX, -150);
  assert.equal(clamped.progress, 1);
});

test('resolveSwipeOutcome recognizes full swipes and quick flicks only', () => {
  assert.equal(resolveSwipeOutcome(-60, 400), 'next');
  assert.equal(resolveSwipeOutcome(55, 350), 'prev');
  assert.equal(resolveSwipeOutcome(-26, 140), 'next');
  assert.equal(resolveSwipeOutcome(28, 120), 'prev');
  assert.equal(resolveSwipeOutcome(-18, 400), null);
  assert.equal(resolveSwipeOutcome(10, 80), null);
});

test('resolveHomeCardState unlocks hotel only after coffee completion', () => {
  const coffeeInitial = resolveHomeCardState(HOME_CARDS[0], EMPTY_STATS);
  const hotelInitial = resolveHomeCardState(HOME_CARDS[1], EMPTY_STATS);
  assert.equal(coffeeInitial.unlocked, true);
  assert.equal(coffeeInitial.progressPercent, 0);
  assert.equal(hotelInitial.unlocked, false);

  const afterCoffee: LocalStats = {
    ...EMPTY_STATS,
    completedLessonIds: ['coffee-berlin']
  };
  const coffeeDone = resolveHomeCardState(HOME_CARDS[0], afterCoffee);
  const hotelOpen = resolveHomeCardState(HOME_CARDS[1], afterCoffee);
  assert.equal(coffeeDone.done, true);
  assert.equal(coffeeDone.progressPercent, 100);
  assert.equal(hotelOpen.unlocked, true);
  assert.equal(hotelOpen.ctaLabel, 'Начать урок');
});

test('stepDeckIndex wraps cleanly in both directions', () => {
  assert.equal(stepDeckIndex(0, 4, 1), 1);
  assert.equal(stepDeckIndex(3, 4, 1), 0);
  assert.equal(stepDeckIndex(0, 4, -1), 3);
  assert.equal(stepDeckIndex(2, 0, 1), 0);
});
