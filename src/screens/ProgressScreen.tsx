import type { CSSProperties } from 'react';
import { Icon, type IconName } from '../components/Icon';
import type { LocalStats } from '../types/progress';
import { dateKey, russianDayCount } from '../utils/progress';

function currentWeek() {
  const today = new Date();
  const monday = new Date(today);
  const dayFromMonday = (today.getDay() + 6) % 7;
  monday.setDate(today.getDate() - dayFromMonday);
  monday.setHours(0, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

type AchievementTone = 'violet' | 'mint' | 'amber' | 'coral';

export function ProgressScreen({ stats }: { stats: LocalStats }) {
  const level = Math.floor(stats.xp / 200) + 1;
  const xpInLevel = stats.xp % 200;
  const xpProgress = Math.round((xpInLevel / 200) * 100);
  const todayKey = dateKey(new Date());
  const days = currentWeek();
  const weeklyCount = days.filter((day) => stats.completedDates.includes(dateKey(day))).length;

  const achievements: {
    title: string;
    detail: string;
    earned: boolean;
    icon: IconName;
    tone: AchievementTone;
  }[] = [
    {
      title: 'Первый диалог',
      detail: 'Начало положено',
      earned: stats.completedLessonIds.length > 0,
      icon: 'spark',
      tone: 'violet'
    },
    {
      title: 'Три дня подряд',
      detail: 'Ритм становится привычкой',
      earned: stats.streak >= 3,
      icon: 'flame',
      tone: 'amber'
    },
    {
      title: '100 XP',
      detail: 'За точные ответы',
      earned: stats.xp >= 100,
      icon: 'bolt',
      tone: 'mint'
    },
    {
      title: 'Неделя практики',
      detail: 'Семь дней в движении',
      earned: stats.streak >= 7,
      icon: 'sun',
      tone: 'coral'
    }
  ];

  const xpStyle: CSSProperties & { '--xp-progress': string } = { '--xp-progress': `${xpProgress}%` };

  return (
    <section className="progress-screen" aria-labelledby="progress-title">
      <header className="page-heading">
        <p className="eyebrow">Твоя динамика</p>
        <h1 id="progress-title">Прогресс</h1>
        <p>Каждый короткий разговор приближает к свободной речи.</p>
      </header>

      <section className="streak-card" aria-labelledby="streak-title">
        <div className="streak-card__visual" aria-hidden="true"><Icon name="flame" /></div>
        <div className="streak-card__copy">
          <p className="eyebrow">Текущая серия</p>
          <h2 id="streak-title">{stats.streak} {russianDayCount(stats.streak)}</h2>
          <p>{stats.lastCompletedDate === todayKey ? 'Сегодня ты уже позанимался(ась).' : 'Один диалог сегодня сохранит твой ритм.'}</p>
        </div>
      </section>

      <section className="week-card surface" aria-labelledby="week-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">За неделю</p>
            <h2 id="week-title">Твой календарь</h2>
          </div>
          <span className="week-total">{weeklyCount} занятий</span>
        </div>
        <ol className="week-grid">
          {days.map((day) => {
            const key = dateKey(day);
            const completed = stats.completedDates.includes(key);
            const isToday = key === todayKey;
            return (
              <li className={`week-day${completed ? ' week-day--done' : ''}${isToday ? ' week-day--today' : ''}`} key={key}>
                <span className="week-day__name">
                  {new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(day).replace('.', '')}
                </span>
                <span className="week-day__date">
                  {completed ? <><span aria-hidden="true">✓</span><span className="sr-only">{day.getDate()}</span></> : day.getDate()}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="level-card surface" aria-labelledby="level-title">
        <div className="level-card__top">
          <div>
            <p className="eyebrow">Твой уровень</p>
            <h2 id="level-title">Уровень {level}</h2>
          </div>
          <span className="level-badge">{stats.xp} XP</span>
        </div>
        <div
          className="level-progress"
          style={xpStyle}
          role="progressbar"
          aria-label="Опыт до следующего уровня"
          aria-valuenow={xpInLevel}
          aria-valuemin={0}
          aria-valuemax={200}
        >
          <span />
        </div>
        <p className="level-card__hint">Ещё {200 - xpInLevel} XP до уровня {level + 1}</p>
      </section>

      <section className="achievement-section" aria-labelledby="achievement-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Коллекция</p>
            <h2 id="achievement-title">Награды</h2>
          </div>
        </div>
        <ul className="achievement-grid">
          {achievements.map((achievement) => (
            <li
              className={`achievement-card achievement-card--${achievement.tone}${achievement.earned ? ' achievement-card--earned' : ''}`}
              key={achievement.title}
            >
              <div>
                <div className="achievement-card__handle" aria-hidden="true" />
                <div className="achievement-card__top">
                  <span className="achievement-card__icon"><Icon name={achievement.icon} /></span>
                  <span className="achievement-card__state" aria-hidden="true">
                    {achievement.earned ? '✓' : '○'}
                  </span>
                </div>
              </div>
              <div className="achievement-card__copy">
                <strong>{achievement.title}</strong>
                <span>{achievement.detail}</span>
              </div>
              <span className="sr-only">{achievement.earned ? 'Получена' : 'Ещё впереди'}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}