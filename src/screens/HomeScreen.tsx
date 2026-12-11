import { ArtworkIcon } from '../components/AssetArt';
import { Icon } from '../components/Icon';
import type { DailyGoalMinutes, LearningGoal } from '../components/Onboarding';
import { LESSONS } from '../data/lessons';
import type { LocalStats } from '../types/progress';
import { dateKey, russianMinuteCount } from '../utils/progress';

interface HomeScreenProps {
  firstName: string;
  goal?: LearningGoal | null;
  stats: LocalStats;
  dailyGoalMinutes: DailyGoalMinutes;
  onStartLesson: (lessonId: string) => void;
  onOpenProgress: () => void;
  onOpenGoal: () => void;
}

const GOAL_BADGES: Record<LearningGoal, string> = {
  travel: 'Путешествия',
  work: 'Работа',
  small_talk: 'Разговоры'
};

export function HomeScreen({
  firstName,
  goal,
  stats,
  dailyGoalMinutes,
  onStartLesson,
  onOpenProgress,
  onOpenGoal
}: HomeScreenProps) {
  const coffee = LESSONS[0];
  const hotel = LESSONS[1];
  const today = dateKey(new Date());
  const coffeeDone = stats.completedLessonIds.includes(coffee.id);
  const hotelDone = stats.completedLessonIds.includes(hotel.id);
  const hotelOpen = coffeeDone;
  const savedMinutes = stats.dailyMinutesByDate[today];
  const practicedMinutes = savedMinutes ?? (stats.completedDates.includes(today) ? dailyGoalMinutes : 0);
  const progressToday = Math.min(100, Math.round((practicedMinutes / dailyGoalMinutes) * 100));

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

      <div className="deck-intro">
        <span className="deck-intro__badge">
          ✦ {goal ? GOAL_BADGES[goal] : 'Разговорный трек'}
        </span>
        <button className="text-button" type="button" onClick={onOpenGoal}>
          Изменить цель
        </button>
      </div>

      <div className="deck-stack" aria-label="Карточки уроков">
        <button
          type="button"
          className="deck-card deck-card--pink"
          onClick={() => onStartLesson(coffee.id)}
        >
          <div className="deck-card__content">
            <span className="deck-card__eyebrow">
              {coffeeDone ? '✓ Пройдено' : '● Сегодня · ' + russianMinuteCount(coffee.durationSec)}
            </span>
            <h2 className="deck-card__title">Кофе в Берлине</h2>
            <p className="deck-card__desc">Заказать овсяный латте с собой и оплатить картой</p>
            <span className="deck-card__cta">
              {coffeeDone ? 'Повторить' : 'Начать'} <Icon name="arrow-right" />
            </span>
          </div>
          <div className="deck-card__art">
            <ArtworkIcon name="coffee" size={82} />
          </div>
        </button>

        <button
          type="button"
          className="deck-card deck-card--lime"
          disabled={!hotelOpen && !hotelDone}
          onClick={() => onStartLesson(hotel.id)}
        >
          <div className="deck-card__content">
            <span className="deck-card__eyebrow">
              {hotelDone ? '✓ Пройдено' : hotelOpen ? 'Открыто · ' + russianMinuteCount(hotel.durationSec) : 'Шаг 2 · После кофейни'}
            </span>
            <h2 className="deck-card__title">Отель и чемоданы</h2>
            <p className="deck-card__desc">Оставить багаж и вежливо спросить про ранний заезд</p>
            {(hotelOpen || hotelDone) && (
              <span className="deck-card__cta">
                {hotelDone ? 'Повторить' : 'Открыть'} <Icon name="arrow-right" />
              </span>
            )}
          </div>
          <div className="deck-card__art">
            <ArtworkIcon name="suitcase" size={82} />
          </div>
        </button>

        <button type="button" className="deck-card deck-card--mint" disabled>
          <div className="deck-card__content">
            <span className="deck-card__eyebrow">Скоро · Шаг 3</span>
            <h2 className="deck-card__title">Знакомство</h2>
            <p className="deck-card__desc">Лёгкий small talk и первые вопросы собеседнику</p>
          </div>
          <div className="deck-card__art">
            <ArtworkIcon name="chat" size={82} />
          </div>
        </button>

        <button type="button" className="deck-card deck-card--lavender" disabled>
          <div className="deck-card__content">
            <span className="deck-card__eyebrow">Скоро · Шаг 4</span>
            <h2 className="deck-card__title">В городе</h2>
            <p className="deck-card__desc">Спросить дорогу, время и нужную платформу</p>
          </div>
          <div className="deck-card__art">
            <ArtworkIcon name="signpost" size={82} />
          </div>
        </button>
      </div>
    </section>
  );
}
