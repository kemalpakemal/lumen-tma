import type { CSSProperties } from 'react';
import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Icon } from '../components/Icon';
import { LESSONS } from '../data/lessons';
import type { DailyGoalMinutes } from '../components/Onboarding';
import type { LocalStats } from '../types/progress';
import { dateKey, russianDayCount, russianMinuteCount } from '../utils/progress';

interface HomeScreenProps {
  firstName: string;
  stats: LocalStats;
  dailyGoalMinutes: DailyGoalMinutes;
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

export function HomeScreen({ firstName, stats, dailyGoalMinutes, onStartLesson, onOpenProgress, onOpenGoal }: HomeScreenProps) {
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
  const pathProgress = coffeeDone ? (hotelDone ? '40%' : '28%') : '16%';
  const pathStyle: CSSProperties & { '--path-progress': string } = { '--path-progress': pathProgress };
  const greeting = firstName ? `Привет, ${firstName}` : 'Привет';
  const goalCaption = progressToday >= 100
    ? 'Цель на сегодня выполнена. Можно продолжить или остановиться.'
    : practicedMinutes === 0
      ? 'Начни с короткого диалога в кофейне.'
      : `Ещё ${russianMinuteCount(remainingMinutes * 60)} до дневной цели.`;

  return (
    <section className="home-screen home-screen--path" aria-labelledby="home-title">
      <header className="dashboard-header">
        <div className="dashboard-header__profile">
          <span className="avatar" aria-hidden="true">{firstName.trim().slice(0, 1).toLocaleUpperCase() || 'L'}</span>
          <div>
            <p className="eyebrow">Твоя практика английского</p>
            <h1 id="home-title">{greeting}</h1>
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
          <div className="daily-summary__heading">
            <p className="eyebrow">Цель на день</p>
            <button className="text-button" type="button" onClick={onOpenGoal}>Изменить</button>
          </div>
          <h2 id="daily-summary-title">{dailyGoalMinutes} минут английского</h2>
          <p>{goalCaption}</p>
          <p className="daily-summary__minutes">{practicedMinutes} из {dailyGoalMinutes} минут</p>
        </div>
      </section>

      <section className="today-card surface" aria-labelledby="today-title">
        <div className="today-card__topline">
          <span className="today-card__tag">Сегодняшний урок</span>
          <span className="today-card__duration">{russianMinuteCount(coffee.durationSec)}</span>
        </div>
        <div className="today-card__art" aria-hidden="true">
          <span className="today-card__art-label">BERLIN · 01</span>
          <strong>Could I get<span> a flat white?</span></strong>
          <span className="today-card__art-bars"><i /><i /><i /></span>
        </div>
        <h2 id="today-title">Кофе в Берлине</h2>
        <p>Закажи напиток и уточни способ оплаты — две короткие реплики.</p>
        <TelegramButton className="button button--primary" mode="filled" size="l" type="button" after={<Icon name="arrow-right" />} onClick={() => onStartLesson(coffee.id)}>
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
            <button type="button" onClick={() => onStartLesson(coffee.id)} aria-label={`${coffeeDone ? 'Пройдено' : 'Начать'}: ${coffee.title}`}>
              <span className="path-node__marker" aria-hidden="true">{coffeeDone ? '✓' : '1'}</span>
              <span className="path-node__copy"><span className="path-node__title">Кофейня</span><span className="path-node__meta">{coffeeDone ? 'Готово' : 'Текущий урок'}</span></span>
            </button>
          </li>
          <li className={`path-node${hotelDone ? ' path-node--complete' : hotelOpen ? ' path-node--available' : ' path-node--locked'}`}>
            {hotelOpen || hotelDone ? (
              <button type="button" onClick={() => onStartLesson(hotel.id)} aria-label={`${hotelDone ? 'Пройдено' : 'Открытый урок'}: ${hotel.title}`}>
                <span className="path-node__marker" aria-hidden="true">{hotelDone ? '✓' : '2'}</span>
                <span className="path-node__copy"><span className="path-node__title">Отель</span><span className="path-node__meta">{hotelDone ? 'Готово' : 'Дальше по пути'}</span></span>
              </button>
            ) : (
              <span className="path-node__locked">
                <span className="path-node__marker" aria-hidden="true"><Icon name="lock" /></span>
                <span className="path-node__copy"><span className="path-node__title">Отель</span><span className="path-node__meta">Откроется после первого диалога</span></span>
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
                <span className="path-node__copy"><span className="path-node__title">{title}</span><span className="path-node__meta">{index === 0 && !hotelDone ? 'Сначала пройди урок в отеле' : detail}</span></span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
