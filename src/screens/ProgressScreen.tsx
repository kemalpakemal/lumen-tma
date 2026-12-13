import { useState, type CSSProperties } from 'react';
import { ArtworkIcon, type ArtworkIconName } from '../components/AssetArt';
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

type PerfTab = 'streak' | 'xp' | 'lessons';
type CardTone = 'pink' | 'lime' | 'mint' | 'yellow';

export function ProgressScreen({ stats }: { stats: LocalStats }) {
  const [perfTab, setPerfTab] = useState<PerfTab>('xp');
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
    progressLabel: string;
    artIcon: ArtworkIconName;
    tone: CardTone;
  }[] = [
    {
      title: 'Первый диалог',
      detail: 'Начало положено',
      earned: stats.completedLessonIds.length > 0,
      progressLabel: Math.min(stats.completedLessonIds.length, 1) + '/1',
      artIcon: 'sparkle',
      tone: 'pink'
    },
    {
      title: '100 XP',
      detail: 'За точные ответы',
      earned: stats.xp >= 100,
      progressLabel: Math.min(stats.xp, 100) + '/100',
      artIcon: 'bolt',
      tone: 'lime'
    },
    {
      title: 'Три дня подряд',
      detail: 'Ритм в привычку',
      earned: stats.streak >= 3,
      progressLabel: Math.min(stats.streak, 3) + '/3',
      artIcon: 'flame',
      tone: 'yellow'
    },
    {
      title: 'Неделя практики',
      detail: '7 дней движения',
      earned: stats.streak >= 7,
      progressLabel: Math.min(stats.streak, 7) + '/7',
      artIcon: 'sun',
      tone: 'mint'
    }
  ];

  const xpStyle: CSSProperties & { '--xp-progress': string } = { '--xp-progress': xpProgress + '%' };
  const heroValue =
    perfTab === 'xp'
      ? stats.xp + ' XP'
      : perfTab === 'streak'
        ? stats.streak + ' ' + russianDayCount(stats.streak)
        : stats.completedLessonIds.length + ' урок(ов)';

  return (
    <section className="progress-screen" aria-labelledby="progress-title">
      <header className="page-heading">
        <p className="eyebrow">Твоя динамика</p>
        <h1 id="progress-title">Прогресс</h1>
        <p>Следи за серией, уровнем и открытыми наградами.</p>
      </header>

      <section className="perf-card" aria-label="Статистика">
        <div className="perf-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={perfTab === 'xp'}
            className={'perf-tab' + (perfTab === 'xp' ? ' perf-tab--active' : '')}
            onClick={() => setPerfTab('xp')}
          >
            <span className="perf-dot" aria-hidden="true" /> Опыт
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={perfTab === 'streak'}
            className={'perf-tab' + (perfTab === 'streak' ? ' perf-tab--active' : '')}
            onClick={() => setPerfTab('streak')}
          >
            Серия
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={perfTab === 'lessons'}
            className={'perf-tab' + (perfTab === 'lessons' ? ' perf-tab--active' : '')}
            onClick={() => setPerfTab('lessons')}
          >
            Уроки
          </button>
        </div>

        <div className="perf-hero">
          <div>
            <p className="eyebrow perf-eyebrow">Уровень {level}</p>
            <p className="perf-hero__num">{heroValue}</p>
          </div>
          <span className="perf-hero__pill">{xpProgress}% к ур. {level + 1}</span>
        </div>

        <div
          className="perf-bar"
          style={xpStyle}
          role="progressbar"
          aria-label="Опыт до следующего уровня"
          aria-valuenow={xpInLevel}
          aria-valuemin={0}
          aria-valuemax={200}
        >
          <span />
        </div>
      </section>

      <section className="week-card surface" aria-labelledby="week-title">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">Эта неделя</p>
            <h2 id="week-title">Календарь практики</h2>
          </div>
          <div className="week-total-wrap">
            <ArtworkIcon name="calendar" size={24} />
            <span className="week-total">{weeklyCount} дн.</span>
          </div>
        </div>
        <ol className="week-grid">
          {days.map((day) => {
            const key = dateKey(day);
            const completed = stats.completedDates.includes(key);
            const isToday = key === todayKey;
            return (
              <li
                className={'week-day' + (completed ? ' week-day--done' : '') + (isToday ? ' week-day--today' : '')}
                key={key}
              >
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
              className={
                'achievement-card achievement-card--' +
                achievement.tone +
                (achievement.earned ? ' achievement-card--earned' : '')
              }
              key={achievement.title}
            >
              <div className="achievement-card__top">
                <span className="achievement-card__icon">
                  <ArtworkIcon name={achievement.artIcon} size={38} />
                </span>
                <span className="achievement-card__state" aria-hidden="true">
                  {achievement.earned ? '✓' : achievement.progressLabel}
                </span>
              </div>
              <div className="achievement-card__copy">
                <strong>{achievement.title}</strong>
                <span>{achievement.detail}</span>
              </div>
              <span className="sr-only">
                {achievement.earned ? 'Получена' : 'Прогресс ' + achievement.progressLabel}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
