import { useRef, useState, type CSSProperties } from 'react';
import { ArtworkIcon } from '../components/AssetArt';
import { Icon } from '../components/Icon';
import { OrbitLayer } from '../components/OrbitLayer';
import type { DailyGoalMinutes, LearningGoal } from '../components/Onboarding';
import type { LocalStats } from '../types/progress';
import { hapticImpact, hapticSelection } from '../utils/haptics';
import {
  computeCardSwipeTransform,
  HOME_CARDS,
  resolveHomeCardState,
  resolveSwipeOutcome,
  stepDeckIndex
} from '../utils/homeDeck';
import { dateKey } from '../utils/progress';

interface HomeScreenProps {
  firstName: string;
  goal?: LearningGoal | null;
  stats: LocalStats;
  dailyGoalMinutes: DailyGoalMinutes;
  onStartLesson: (lessonId: string) => void;
  onOpenProgress: () => void;
  onOpenGoal: () => void;
}

const GOAL_LABELS: Record<LearningGoal, string> = {
  travel: 'Путешествия',
  work: 'Работа',
  small_talk: 'Разговоры'
};

interface DragSession {
  pointerId: number;
  startX: number;
  startY: number;
  startTime: number;
  axis: 'none' | 'x' | 'y';
  lastDx: number;
}

export function HomeScreen({
  firstName,
  goal,
  stats,
  dailyGoalMinutes,
  onStartLesson,
  onOpenProgress,
  onOpenGoal
}: HomeScreenProps) {
  const [deckIndex, setDeckIndex] = useState(0);
  const [shuffleDir, setShuffleDir] = useState<'next' | 'prev'>('next');
  const [shuffleTick, setShuffleTick] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragSessionRef = useRef<DragSession | null>(null);
  const suppressClickUntilRef = useRef(0);

  const today = dateKey(new Date());
  const savedMinutes = stats.dailyMinutesByDate[today];
  const practicedMinutes = savedMinutes ?? (stats.completedDates.includes(today) ? dailyGoalMinutes : 0);
  const progressToday = Math.min(100, Math.round((practicedMinutes / dailyGoalMinutes) * 100));

  const deckCards = HOME_CARDS;
  const safeIndex = deckIndex < deckCards.length ? deckIndex : 0;
  const activeCard = deckCards[safeIndex];
  const activeState = resolveHomeCardState(activeCard, stats);

  const leftCard = deckCards[stepDeckIndex(safeIndex, deckCards.length, -1)];
  const rightCard = deckCards[stepDeckIndex(safeIndex, deckCards.length, 1)];

  const cycleDeck = (delta: number) => {
    hapticSelection();
    setShuffleDir(delta >= 0 ? 'next' : 'prev');
    setShuffleTick((tick) => tick + 1);
    setDeckIndex((current) => stepDeckIndex(current, deckCards.length, delta));
  };

  const handleOpenLesson = (lessonId: string) => {
    hapticImpact('light');
    onStartLesson(lessonId);
  };

  const swipeTransform = computeCardSwipeTransform(dragX);
  const dragDirClass =
    isDragging && Math.abs(dragX) > 10
      ? dragX < 0
        ? ' fanned-deck--dragging-next'
        : ' fanned-deck--dragging-prev'
      : '';

  const deckDragVars = {
    '--drag-x': `${swipeTransform.translateX}px`,
    '--drag-y': `${swipeTransform.translateY}px`,
    '--drag-rot': `${swipeTransform.rotateDeg}deg`
  } as CSSProperties;

  const endDrag = (pointerId: number, cancelled: boolean) => {
    const session = dragSessionRef.current;
    if (!session || session.pointerId !== pointerId) return;
    dragSessionRef.current = null;

    if (session.axis === 'x') {
      suppressClickUntilRef.current = Date.now() + 220;
      const outcome = cancelled
        ? null
        : resolveSwipeOutcome(session.lastDx, Date.now() - session.startTime);
      setIsDragging(false);
      setDragX(0);
      if (outcome === 'next') cycleDeck(1);
      else if (outcome === 'prev') cycleDeck(-1);
      return;
    }

    setIsDragging(false);
    setDragX(0);
  };

  return (
    <section className="home-screen" aria-labelledby="home-title">
      <header className="home-header">
        <div className="home-header__user">
          <span className="home-avatar" aria-hidden="true">
            {firstName.trim().slice(0, 1).toLocaleUpperCase() || 'L'}
          </span>
          <div className="home-header__meta">
            <h1 id="home-title">{firstName ? 'Привет, ' + firstName : 'Lumen'}</h1>
            <div className="home-stats-inline">
              <button className="stat-chip" type="button" onClick={onOpenProgress} aria-label="Открыть серию и прогресс">
                <ArtworkIcon name="flame" size={18} />
                <span>{stats.streak}</span>
              </button>
              <button className="stat-chip" type="button" onClick={onOpenProgress} aria-label="Очки XP">
                <ArtworkIcon name="sparkle" size={18} />
                <span>{stats.xp} XP</span>
              </button>
              <button className="stat-chip stat-chip__goal" type="button" onClick={onOpenGoal} aria-label="Изменить дневную цель">
                <span>{progressToday}% · {dailyGoalMinutes} мин</span>
              </button>
            </div>
          </div>
        </div>
        <button className="circle-btn" type="button" onClick={onOpenGoal} aria-label="Настройки цели">
          <Icon name="dots" />
        </button>
      </header>

      <div className="hero-deck-stage">
        <OrbitLayer variant="deck" />

        <div
          className={'fanned-deck' + (isDragging ? ' fanned-deck--dragging' : '') + dragDirClass}
          style={deckDragVars}
          aria-label="Рекомендуемые диалоги — свайпни влево или вправо"
          onPointerDown={(event) => {
            if (event.button !== 0 && event.pointerType === 'mouse') return;
            dragSessionRef.current = {
              pointerId: event.pointerId,
              startX: event.clientX,
              startY: event.clientY,
              startTime: Date.now(),
              axis: 'none',
              lastDx: 0
            };
          }}
          onPointerMove={(event) => {
            const session = dragSessionRef.current;
            if (!session || session.pointerId !== event.pointerId) return;
            const dx = event.clientX - session.startX;
            const dy = event.clientY - session.startY;
            if (session.axis === 'none') {
              if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
              if (Math.abs(dy) > Math.abs(dx)) {
                session.axis = 'y';
                return;
              }
              session.axis = 'x';
              setIsDragging(true);
              try {
                event.currentTarget.setPointerCapture(event.pointerId);
              } catch {
                // Synthetic tests or browsers without pointer capture stay functional
              }
            }
            if (session.axis === 'x') {
              session.lastDx = dx;
              setDragX(dx);
            }
          }}
          onPointerUp={(event) => endDrag(event.pointerId, false)}
          onPointerCancel={(event) => endDrag(event.pointerId, true)}
          onClickCapture={(event) => {
            if (Date.now() < suppressClickUntilRef.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={`fanned-card-ghost fanned-card-ghost--left fanned-card-ghost--${leftCard.tone}`}
            onClick={() => cycleDeck(-1)}
          />
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={`fanned-card-ghost fanned-card-ghost--right fanned-card-ghost--${rightCard.tone}`}
            onClick={() => cycleDeck(1)}
          />

          <article
            key={`${activeCard.id}-${shuffleTick}`}
            className={`fanned-card fanned-card--${activeCard.tone} fanned-card--enter-${shuffleDir}`}
          >
            <div className="fanned-card__top">
              <div className="fanned-card__copy">
                <span className="fanned-card__eyebrow">{activeState.eyebrow}</span>
                <h2 className="fanned-card__title">{activeCard.title}</h2>
                <p className="fanned-card__desc">{activeCard.desc}</p>
              </div>
              <div className="fanned-card__art">
                <ArtworkIcon name={activeCard.artIcon} size={78} />
              </div>
            </div>

            <div className="fanned-card__actions">
              <button
                type="button"
                className="fanned-card__cta"
                disabled={!activeState.unlocked}
                onClick={() => handleOpenLesson(activeCard.id)}
              >
                <span>{activeState.ctaLabel}</span>
                {activeState.unlocked && <Icon name="arrow-right" />}
              </button>
              <button
                type="button"
                className="fanned-card__cycle"
                aria-label="Следующая карточка"
                onClick={() => cycleDeck(1)}
              >
                <Icon name="arrow-right" />
              </button>
            </div>
          </article>
        </div>

        <div className="fanned-deck__dots" aria-label="Навигация по карточкам">
          {deckCards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              aria-label={`Карточка: ${card.title}`}
              aria-pressed={index === safeIndex}
              className={'fanned-deck__dot' + (index === safeIndex ? ' fanned-deck__dot--active' : '')}
              onClick={() => {
                if (index === safeIndex) return;
                hapticSelection();
                setShuffleDir(index > safeIndex ? 'next' : 'prev');
                setShuffleTick((tick) => tick + 1);
                setDeckIndex(index);
              }}
            />
          ))}
        </div>
      </div>

      <section className="courses-section" aria-labelledby="courses-heading">
        <div className="courses-header">
          <h2 id="courses-heading">Твои уроки</h2>
          <button className="text-button" type="button" onClick={onOpenGoal}>
            {goal ? GOAL_LABELS[goal] + ' · Изменить' : 'Изменить цель'}
          </button>
        </div>

        <div className="courses-grid">
          {deckCards.map((card) => {
            const state = resolveHomeCardState(card, stats);
            const isActiveDeck = card.id === activeCard.id;
            return (
              <button
                key={card.id}
                type="button"
                disabled={!state.unlocked}
                className={
                  `course-card course-card--${card.tone}` +
                  (isActiveDeck ? ' course-card--active-deck' : '')
                }
                onClick={() => handleOpenLesson(card.id)}
              >
                <div className="course-card__head">
                  <span className="course-card__meta">{card.categoryLabel}</span>
                  <ArtworkIcon name={card.artIcon} size={22} />
                </div>
                <h3 className="course-card__title">{card.title}</h3>
                <div className="course-card__footer">
                  <span className="course-card__status">{state.courseStatus}</span>
                  <div className="course-card__bar" aria-hidden="true">
                    <span style={{ width: state.progressPercent + '%' }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </section>
  );
}
