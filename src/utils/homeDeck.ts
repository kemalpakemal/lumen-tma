import type { ArtworkIconName } from '../components/AssetArt';
import { LESSONS } from '../data/lessons';
import type { LocalStats } from '../types/progress';
import { russianMinuteCount } from './progress';

export type DeckTone = 'sage' | 'lime' | 'mint' | 'lavender';

export interface HomeCardSpec {
  id: string;
  categoryLabel: string;
  title: string;
  desc: string;
  artIcon: ArtworkIconName;
  tone: DeckTone;
  totalSteps: number;
  durationSec: number;
  level: 'A1' | 'A2' | 'B1';
  comingSoon?: boolean;
  requiresLessonId?: string;
}

export const HOME_CARDS: HomeCardSpec[] = [
  {
    id: 'coffee-berlin',
    categoryLabel: 'Кофе · A1',
    title: 'Кофе в Берлине',
    desc: 'Заказать овсяный латте с собой и оплатить картой',
    artIcon: 'coffee',
    tone: 'sage',
    totalSteps: LESSONS[0]?.steps.length ?? 3,
    durationSec: LESSONS[0]?.durationSec ?? 120,
    level: 'A1'
  },
  {
    id: 'hotel-luggage',
    categoryLabel: 'Отель · A2',
    title: 'Отель и чемоданы',
    desc: 'Оставить багаж и вежливо спросить про ранний заезд',
    artIcon: 'suitcase',
    tone: 'lime',
    totalSteps: LESSONS[1]?.steps.length ?? 3,
    durationSec: LESSONS[1]?.durationSec ?? 180,
    level: 'A2',
    requiresLessonId: 'coffee-berlin'
  },
  {
    id: 'small-talk-intro',
    categoryLabel: 'Общение · A2',
    title: 'Знакомство',
    desc: 'Лёгкий small talk и первые вопросы собеседнику',
    artIcon: 'chat',
    tone: 'mint',
    totalSteps: 3,
    durationSec: 150,
    level: 'A2',
    comingSoon: true
  },
  {
    id: 'city-directions',
    categoryLabel: 'Город · B1',
    title: 'В городе',
    desc: 'Спросить дорогу, время и нужную платформу',
    artIcon: 'signpost',
    tone: 'lavender',
    totalSteps: 3,
    durationSec: 180,
    level: 'B1',
    comingSoon: true
  }
];

export interface HomeCardState {
  card: HomeCardSpec;
  done: boolean;
  unlocked: boolean;
  completedSteps: number;
  progressPercent: number;
  eyebrow: string;
  ctaLabel: string;
  courseStatus: string;
}

export interface CardSwipeTransform {
  translateX: number;
  translateY: number;
  rotateDeg: number;
  progress: number;
}

export function clampDragOffset(dx: number, maxPx = 150): number {
  if (!Number.isFinite(dx)) return 0;
  return Math.max(-maxPx, Math.min(maxPx, dx));
}

export function computeCardSwipeTransform(dx: number, maxPx = 150): CardSwipeTransform {
  const clamped = clampDragOffset(dx, maxPx);
  const progress = Math.min(1, Math.abs(clamped) / 80);
  const translateY = Math.round(Math.abs(clamped) * 0.055 * 10) / 10;
  const rotateDeg = Math.round(clamped * 0.048 * 100) / 100;
  return {
    translateX: Math.round(clamped * 10) / 10,
    translateY,
    rotateDeg,
    progress
  };
}

export function resolveSwipeOutcome(
  dx: number,
  elapsedMs: number,
  thresholdPx = 46
): 'next' | 'prev' | null {
  if (!Number.isFinite(dx) || !Number.isFinite(elapsedMs)) return null;
  const absX = Math.abs(dx);
  const isFastFlick = absX >= 22 && elapsedMs >= 0 && elapsedMs <= 260;
  if (absX < thresholdPx && !isFastFlick) return null;
  return dx < 0 ? 'next' : 'prev';
}

export function resolveHomeCardState(card: HomeCardSpec, stats: LocalStats): HomeCardState {
  const done = !card.comingSoon && stats.completedLessonIds.includes(card.id);
  const prereqMet = !card.requiresLessonId || stats.completedLessonIds.includes(card.requiresLessonId);
  const unlocked = !card.comingSoon && (done || prereqMet);
  const completedSteps = done ? card.totalSteps : 0;
  const progressPercent = card.totalSteps > 0 ? Math.round((completedSteps / card.totalSteps) * 100) : 0;

  let eyebrow: string;
  let ctaLabel: string;
  let courseStatus: string;

  if (card.comingSoon) {
    eyebrow = 'Скоро · ' + card.level;
    ctaLabel = 'Скоро откроется';
    courseStatus = 'Скоро';
  } else if (done) {
    eyebrow = '✓ Пройдено · ' + russianMinuteCount(card.durationSec);
    ctaLabel = 'Повторить';
    courseStatus = `${completedSteps}/${card.totalSteps} · Пройдено`;
  } else if (unlocked) {
    eyebrow = 'Открыто · ' + russianMinuteCount(card.durationSec);
    ctaLabel = 'Начать урок';
    courseStatus = `0/${card.totalSteps} шагов`;
  } else {
    eyebrow = 'После кофейни';
    ctaLabel = 'Откроется после кофе';
    courseStatus = 'Шаг 2 · Закрыто';
  }

  return {
    card,
    done,
    unlocked,
    completedSteps,
    progressPercent,
    eyebrow,
    ctaLabel,
    courseStatus
  };
}

export function stepDeckIndex(currentIndex: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
