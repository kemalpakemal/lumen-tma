import type { CSSProperties } from 'react';
import { Icon } from '../components/Icon';
import { LESSONS } from '../data/lessons';
import type { LocalStats } from '../types/progress';
import { dateKey, russianDayCount, russianMinuteCount } from '../utils/progress';

interface HomeScreenProps {
  firstName: string;
  stats: LocalStats;
  onStartLesson: (lessonId: string) => void;
  onOpenProgress: () => void;
  onOpenGoal: () => void;
}

function ProgressRing({ value }: { value: number }) {
  const style: CSSProperties & { '--ring-value': string } = { '--ring-value': `${value}%` };
  return (
    <div className="progress-ring" style={style} role="img" aria-label={`${value}% дневной цели выполнено`}>
      <div className="progress-ring__center">
        <span className="progress-ring__value">{value}%</span>
        <span className="progress-ring__caption">сегодня</span>
      </div>
    </div>
  );
}

export function HomeScreen({ firstName, stats, onStartLesson, onOpenProgress, onOpenGoal }: HomeScreenProps) {
  const coffee = LESSONS[0];
  const hotel = LESSONS[1];
  const today = dateKey(new Date());
  const progressToday = stats.completedDates.includes(today) ? 100 : 0;
  const coffeeDone = stats.completedLessonIds.includes(coffee.id);
  const hotelDone = stats.completedLessonIds.includes(hotel.id);
  const hotelOpen = coffeeDone;

  return (
    <section className="home-screen" aria-labelledby="home-title">
      <header className="dashboard-header">
        <div className="dashboard-header__profile">
          <span className="avatar" aria-hidden="true">{firstName.trim().slice(0, 1).toLocaleUpperCase()}</span>
          <div>
            <p className="eyebrow">Ежедневная практика</p>
            <h1 id="home-title">Привет, {firstName}</h1>
          </div>
        </div>
        <button className="streak-pill" type="button" onClick={onOpenProgress} aria-label={`Серия: ${stats.streak} ${russianDayCount(stats.streak)}. Открыть прогресс`}>
          <Icon name="flame" className="streak-flame" />
          <span className="streak-pill__number">{stats.streak}</span>
          <span className="streak-pill__unit">{russianDayCount(stats.streak)}</span>
        </button>
      </header>

      <section className="daily-summary surface" aria-labelledby="daily-summary-title">
        <ProgressRing value={progressToday} />
        <div className="daily-summary__copy">
          <p className="eyebrow">Цель на день</p>
          <h2 id="daily-summary-title">Три минуты английского</h2>
          <p>{progressToday === 100 ? 'Сегодняшняя практика уже готова.' : 'Один короткий разговор, чтобы серия продолжалась.'}</p>
        </div>
      </section>

      <section className="today-card surface" aria-labelledby="today-title">
        <div className="today-card__topline">
          <span className="today-card__tag"><span className="today-card__dot" aria-hidden="true" /> Сегодняшний урок</span>
          <span className="today-card__duration">{russianMinuteCount(coffee.durationSec)}</span>
        </div>
        <h2 id="today-title">{coffee.title}: заказ без стресса</h2>
        <p>Попросите свой любимый напиток и уточните способ оплаты.</p>
        <button className="button button--primary" type="button" onClick={() => onStartLesson(coffee.id)}>
          {coffeeDone ? 'Повторить урок' : 'Начать урок'}
          <Icon name="arrow-right" />
        </button>
      </section>

      <section className="lesson-path" aria-labelledby="path-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Ваши уроки</p>
          <h2 id="path-title">План занятий</h2>
          </div>
          <button className="inline-link" type="button" onClick={onOpenGoal}>Моя цель</button>
        </div>
        <ol className="path-list">
          <li className={`path-node${coffeeDone ? ' path-node--complete' : ' path-node--current'}`}>
            <button type="button" onClick={() => onStartLesson(coffee.id)} aria-label={`${coffeeDone ? 'Пройдено' : 'Текущий урок'}: ${coffee.title}`}>
              <span className="path-node__marker" aria-hidden="true">{coffeeDone ? '✓' : '1'}</span>
              <span className="path-node__title">Кофе</span>
            </button>
          </li>
          <li className={`path-node${hotelDone ? ' path-node--complete' : hotelOpen ? ' path-node--available' : ' path-node--locked'}`}>
            {hotelOpen || hotelDone ? (
              <button type="button" onClick={() => onStartLesson(hotel.id)} aria-label={`${hotelDone ? 'Пройдено' : 'Открытый урок'}: ${hotel.title}`}>
                <span className="path-node__marker" aria-hidden="true">{hotelDone ? '✓' : '2'}</span>
                <span className="path-node__title">Отель</span>
              </button>
            ) : (
              <span className="path-node__locked">
                <span className="sr-only">Закрытый урок: </span>
                <span className="path-node__marker" aria-hidden="true">⌑</span>
                <span className="path-node__title">Отель</span>
              </span>
            )}
          </li>
        </ol>
      </section>
    </section>
  );
}
