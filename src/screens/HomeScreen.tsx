import type { CSSProperties } from 'react';
import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Icon } from '../components/Icon';
import { LESSONS } from '../data/lessons';
import type { DailyGoalMinutes, LearningGoal } from '../components/Onboarding';
import type { LocalStats } from '../types/progress';
import { dateKey, russianDayCount, russianMinuteCount } from '../utils/progress';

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
  travel: 'Фокус: путешествия',
  work: 'Фокус: работа',
  small_talk: 'Фокус: разговоры'
};

function SegmentedProgressRing({ value }: { value: number }) {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, value)) / 100) * circumference;

  return (
    <div className="segmented-ring" role="img" aria-label={`${value}% дневной цели выполнено`}>
      <svg viewBox="0 0 78 78" aria-hidden="true">
        <circle
          className="segmented-ring__track"
          cx="39"
          cy="39"
          r={radius}
          strokeDasharray="14 6"
        />
        <circle
          className="segmented-ring__fill"
          cx="39"
          cy="39"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="segmented-ring__center">
        <span className="segmented-ring__value">{value}%</span>
        <span className="segmented-ring__caption">сегодня</span>
      </div>
    </div>
  );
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
  const coffee = LESSONS[0];
  const hotel = LESSONS[1];
  const today = dateKey(new Date());
  const coffeeDone = stats.completedLessonIds.includes(coffee.id);
  const hotelDone = stats.completedLessonIds.includes(hotel.id);
  const hotelOpen = coffeeDone;
  const savedMinutes = stats.dailyMinutesByDate[today];
  const practicedMinutes = savedMinutes ?? (stats.completedDates.includes(today) ? dailyGoalMinutes : 0);
  const progressToday = Math.min(100, Math.round((practicedMinutes / dailyGoalMinutes) * 100));
  const remainingMinutes = Math.max(0, dailyGoalMinutes - practicedMinutes);
  const pathProgress = coffeeDone ? (hotelDone ? '42%' : '28%') : '16%';
  const pathStyle: CSSProperties & { '--path-progress': string } = { '--path-progress': pathProgress };
  const goalCaption =
    progressToday >= 100
      ? 'Цель на сегодня выполнена. Отличный темп.'
      : practicedMinutes === 0
        ? 'Начни с короткого диалога в кофейне.'
        : `Ещё ${russianMinuteCount(remainingMinutes * 60)} до цели дня.`;

  return (
    <section className="home-screen" aria-labelledby="home-title">
      <header className="dashboard-header">
        <div className="dashboard-header__profile">
          <span className="avatar" aria-hidden="true">
            {firstName.trim().slice(0, 1).toLocaleUpperCase() || 'L'}
          </span>
          <div>
            <p className="eyebrow">{goal ? GOAL_LABELS[goal] : 'Твоя практика английского'}</p>
            <h1 id="home-title">
              Привет{firstName ? ', ' : ''}
              {firstName && <span>{firstName}</span>}
            </h1>
          </div>
        </div>
        <button
          className="streak-pill"
          type="button"
          onClick={onOpenProgress}
          aria-label={`Серия: ${stats.streak} ${russianDayCount(stats.streak)}. Открыть прогресс`}
        >
          <Icon name="flame" />
          <span className="streak-pill__number">{stats.streak}</span>
          <span className="streak-pill__unit">{russianDayCount(stats.streak)}</span>
        </button>
      </header>

      <section className="daily-summary surface" aria-labelledby="daily-summary-title">
        <SegmentedProgressRing value={progressToday} />
        <div className="daily-summary__copy">
          <div className="daily-summary__heading">
            <p className="eyebrow">Цель на день</p>
            <button className="text-button" type="button" onClick={onOpenGoal}>Изменить</button>
          </div>
          <h2 id="daily-summary-title">{dailyGoalMinutes} минут английского</h2>
          <p>{goalCaption}</p>
          <p className="daily-summary__minutes">{practicedMinutes} из {dailyGoalMinutes} мин</p>
        </div>
      </section>

      <section className="today-card" aria-labelledby="today-title">
        <div className="today-card__topline">
          <span className="today-card__tag">
            <Icon name="sparkle" />
            Сегодняшний урок
          </span>
          <span className="today-card__duration">{russianMinuteCount(coffee.durationSec)}</span>
        </div>

        <div className="today-card__stage" aria-hidden="true">
          <span className="today-card__stage-label">BERLIN · DIALOGUE 01</span>
          <p className="today-card__phrase">
            “I’d love a medium oat latte <span>to go, please</span>”
          </p>
        </div>

        <h2 id="today-title">Кофе в Берлине</h2>
        <p>Закажи напиток с собой и уточни способ оплаты — две живые реплики.</p>

        <TelegramButton
          className="button button--on-dark"
          mode="filled"
          size="l"
          type="button"
          after={<Icon name="arrow-right" />}
          onClick={() => onStartLesson(coffee.id)}
        >
          {coffeeDone ? 'Повторить диалог' : 'Начать диалог'}
        </TelegramButton>
      </section>

      <section className="lesson-path" aria-labelledby="path-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Маршрут подобран под тебя</p>
            <h2 id="path-title">Твой путь</h2>
          </div>
          <button className="inline-link" type="button" onClick={onOpenGoal}>Моя цель</button>
        </div>

        <ol className="path-list" style={pathStyle} aria-label="Маршрут занятий">
          <li className={`path-node${coffeeDone ? ' path-node--complete' : ' path-node--current'}`}>
            <button
              type="button"
              onClick={() => onStartLesson(coffee.id)}
              aria-label={`${coffeeDone ? 'Пройдено' : 'Начать'}: ${coffee.title}`}
            >
              <span className="path-node__marker" aria-hidden="true">{coffeeDone ? '✓' : '1'}</span>
              <span className="path-node__copy">
                <span className="path-node__title">Кофейня</span>
                <span className="path-node__meta">{coffeeDone ? 'Готово' : 'Текущий урок'}</span>
              </span>
            </button>
          </li>

          <li className={`path-node${hotelDone ? ' path-node--complete' : hotelOpen ? ' path-node--available' : ' path-node--locked'}`}>
            {hotelOpen || hotelDone ? (
              <button
                type="button"
                onClick={() => onStartLesson(hotel.id)}
                aria-label={`${hotelDone ? 'Пройдено' : 'Открытый урок'}: ${hotel.title}`}
              >
                <span className="path-node__marker" aria-hidden="true">{hotelDone ? '✓' : '2'}</span>
                <span className="path-node__copy">
                  <span className="path-node__title">Отель</span>
                  <span className="path-node__meta">{hotelDone ? 'Готово' : 'Дальше по пути'}</span>
                </span>
              </button>
            ) : (
              <span className="path-node__locked">
                <span className="path-node__marker" aria-hidden="true"><Icon name="lock" /></span>
                <span className="path-node__copy">
                  <span className="path-node__title">Отель</span>
                  <span className="path-node__meta">Откроется после первого диалога</span>
                </span>
              </span>
            )}
          </li>

          {[
            ['Знакомство', 'Первый разговор'],
            ['В городе', 'Спросить дорогу'],
            ['Свободный диалог', 'Соединить всё вместе']
          ].map(([title, detail], index) => (
            <li className="path-node path-node--locked" key={title}>
              <span className="path-node__locked">
                <span className="path-node__marker" aria-hidden="true"><Icon name="lock" /></span>
                <span className="path-node__copy">
                  <span className="path-node__title">{title}</span>
                  <span className="path-node__meta">
                    {index === 0 && !hotelDone ? 'Сначала пройди урок в отеле' : detail}
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}