import { useState } from 'react';
import { Icon, type IconName } from './Icon';

export type LearningGoal = 'travel' | 'work' | 'small_talk';
export type DailyGoalMinutes = 5 | 10 | 15;
export type ReminderSlot = 'morning' | 'day' | 'evening' | 'none';
export type PlacementLevel = 'starter' | 'familiar';

export interface OnboardingPlan {
  goal: LearningGoal;
  dailyGoalMinutes: DailyGoalMinutes;
  reminderSlot: ReminderSlot;
  level: PlacementLevel;
}

const GOALS: { id: LearningGoal; title: string; detail: string; icon: IconName }[] = [
  { id: 'travel', title: 'Путешествия', detail: 'Кафе, отели и дорога', icon: 'globe' },
  { id: 'work', title: 'Работа', detail: 'Встречи и повседневные задачи', icon: 'book' },
  { id: 'small_talk', title: 'Разговоры', detail: 'Знакомства и общение', icon: 'spark' }
];

const PLACEMENT_OPTIONS = [
  { id: 'repeat', title: 'Попросить повторить', detail: '“Could you say that again?”' },
  { id: 'slower', title: 'Попросить говорить медленнее', detail: '“Could you speak more slowly?”' },
  { id: 'price', title: 'Уточнить цену', detail: '“How much does it cost?”' }
] as const;

const DAILY_GOALS: { value: DailyGoalMinutes; detail: string }[] = [
  { value: 5, detail: 'Один короткий разговор' },
  { value: 10, detail: 'Пара ситуаций в день' },
  { value: 15, detail: 'Больше времени на практику' }
];

const REMINDERS: { value: ReminderSlot; title: string; detail: string }[] = [
  { value: 'morning', title: 'Утром', detail: 'Около 09:00' },
  { value: 'day', title: 'Днём', detail: 'Около 13:00' },
  { value: 'evening', title: 'Вечером', detail: 'Около 19:00' },
  { value: 'none', title: 'Без напоминаний', detail: 'Открою приложение сам' }
];

function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
  icon,
  marker
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  detail?: string;
  icon?: IconName;
  marker?: string;
}) {
  return (
    <label className={`setup-choice${checked ? ' setup-choice--selected' : ''}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="setup-choice__marker" aria-hidden="true">
        {icon ? <Icon name={icon} /> : marker}
      </span>
      <span className="setup-choice__copy">
        <span className="setup-choice__title">{title}</span>
        {detail && <span className="setup-choice__detail">{detail}</span>}
      </span>
      <span className="setup-choice__check" aria-hidden="true">✓</span>
    </label>
  );
}

export function Onboarding({
  onDone,
  initialGoal,
  initialDailyGoal,
  initialReminder,
  initialLevel
}: {
  onDone: (plan: OnboardingPlan) => void;
  initialGoal?: LearningGoal | null;
  initialDailyGoal?: DailyGoalMinutes;
  initialReminder?: ReminderSlot;
  initialLevel?: PlacementLevel;
}) {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<LearningGoal | ''>(initialGoal ?? '');
  const [placementAnswer, setPlacementAnswer] = useState<string>(initialLevel === 'familiar' ? 'repeat' : '');
  const [dailyGoal, setDailyGoal] = useState<DailyGoalMinutes>(initialDailyGoal ?? 5);
  const [reminder, setReminder] = useState<ReminderSlot>(initialReminder ?? 'none');
  const selectedGoal = GOALS.find((item) => item.id === goal);
  const level: PlacementLevel = placementAnswer === 'repeat' ? 'familiar' : 'starter';
  const canContinue = (step !== 0 || Boolean(goal)) && (step !== 1 || Boolean(placementAnswer));

  function continueFlow() {
    if (!canContinue) return;
    if (step < 4) {
      setStep((current) => current + 1);
      return;
    }
    if (goal) onDone({ goal, dailyGoalMinutes: dailyGoal, reminderSlot: reminder, level });
  }

  const stepTitles = [
    'В каких ситуациях хочешь говорить увереннее?',
    'Проверим, с чего начать',
    'Сколько минут удобно заниматься?',
    'Когда тебе удобно заниматься?',
    'Твой план готов'
  ];

  return (
    <main className="onboarding onboarding--flow" aria-labelledby="onboarding-title">
      <div className="onboarding__shell">
        <header className="onboarding__hero">
          <div className="onboarding__brand">
            <div className="onboarding__brand-title">
              <p className="wordmark">Lumen</p>
            </div>
            <span className="onboarding__step-badge">Шаг {step + 1} / 5</span>
          </div>

          {step === 0 && (
            <div className="tilted-stack" aria-hidden="true">
              <div className="tilted-pill tilted-pill--1">
                <span className="tilted-pill__left">
                  <span className="tilted-pill__dot">01</span>
                  <span>Кофе в Берлине</span>
                </span>
                <span className="tilted-pill__tag">2 мин</span>
              </div>
              <div className="tilted-pill tilted-pill--2">
                <span className="tilted-pill__left">
                  <span className="tilted-pill__dot">02</span>
                  <span>Ранний заезд в отель</span>
                </span>
                <span className="tilted-pill__tag">A2–B1</span>
              </div>
              <div className="tilted-pill tilted-pill--3">
                <span className="tilted-pill__left">
                  <span className="tilted-pill__dot">03</span>
                  <span>Живая практика речи</span>
                </span>
                <span className="tilted-pill__tag">Голос</span>
              </div>
            </div>
          )}
        </header>

        <div className="seam-emblem" aria-hidden="true">
          <Icon name="sparkle" />
        </div>

        <section className="onboarding__sheet" aria-live="polite" aria-atomic="false">
          <div className="pill-stepper" aria-label={`Шаг ${step + 1} из 5`}>
            {stepTitles.map((title, index) => (
              <span
                key={title}
                className={index === step ? 'is-active' : index < step ? 'is-done' : ''}
              />
            ))}
          </div>

          {step === 0 && (
            <div className="setup-step">
              <div className="setup-language">
                <span>Язык</span>
                <strong>Английский</strong>
              </div>
              <div className="section-heading">
                <h1 id="onboarding-title">{stepTitles[0]}</h1>
                <p className="setup-lede">Подберём короткие диалоги под твои реальные задачи.</p>
              </div>
              <fieldset className="setup-list">
                <legend className="sr-only">Выбери цель изучения</legend>
                {GOALS.map((item) => (
                  <ChoiceCard
                    key={item.id}
                    name="goal"
                    value={item.id}
                    checked={goal === item.id}
                    onChange={() => setGoal(item.id)}
                    title={item.title}
                    detail={item.detail}
                    icon={item.icon}
                  />
                ))}
              </fieldset>
            </div>
          )}

          {step === 1 && (
            <div className="setup-step">
              <div className="section-heading">
                <p className="eyebrow">Небольшой вопрос</p>
                <h1 id="onboarding-title">{stepTitles[1]}</h1>
                <p className="setup-lede">Что значит фраза “Could you say that again?”</p>
              </div>
              <fieldset className="setup-list">
                <legend className="sr-only">Выбери перевод фразы</legend>
                {PLACEMENT_OPTIONS.map((item, index) => (
                  <ChoiceCard
                    key={item.id}
                    name="placement"
                    value={item.id}
                    checked={placementAnswer === item.id}
                    onChange={() => setPlacementAnswer(item.id)}
                    title={item.title}
                    detail={item.detail}
                    marker={String.fromCharCode(65 + index)}
                  />
                ))}
              </fieldset>
              <p className="setup-note">Это не экзамен — просто подсказка для комфортного старта.</p>
            </div>
          )}

          {step === 2 && (
            <div className="setup-step">
              <div className="section-heading">
                <p className="eyebrow">Посильный ритм</p>
                <h1 id="onboarding-title">{stepTitles[2]}</h1>
                <p className="setup-lede">Цель всегда можно изменить позже.</p>
              </div>
              <fieldset className="setup-list">
                <legend className="sr-only">Ежедневная цель</legend>
                {DAILY_GOALS.map((item) => (
                  <ChoiceCard
                    key={item.value}
                    name="daily-goal"
                    value={String(item.value)}
                    checked={dailyGoal === item.value}
                    onChange={() => setDailyGoal(item.value)}
                    title={`${item.value} минут в день`}
                    detail={item.detail}
                    marker={String(item.value)}
                  />
                ))}
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div className="setup-step">
              <div className="section-heading">
                <p className="eyebrow">Твой распорядок</p>
                <h1 id="onboarding-title">{stepTitles[3]}</h1>
                <p className="setup-lede">Выбери удобное время или пропусти этот шаг.</p>
              </div>
              <fieldset className="setup-list">
                <legend className="sr-only">Предпочтительное время занятия</legend>
                {REMINDERS.map((item) => (
                  <ChoiceCard
                    key={item.value}
                    name="reminder"
                    value={item.value}
                    checked={reminder === item.value}
                    onChange={() => setReminder(item.value)}
                    title={item.title}
                    detail={item.detail}
                    marker={
                      item.value === 'none'
                        ? '—'
                        : item.value === 'morning'
                          ? '09'
                          : item.value === 'day'
                            ? '13'
                            : '19'
                    }
                  />
                ))}
              </fieldset>
            </div>
          )}

          {step === 4 && (
            <div className="setup-step">
              <div className="section-heading">
                <p className="eyebrow">Можно начать в своём темпе</p>
                <h1 id="onboarding-title">{stepTitles[4]}</h1>
                <p className="setup-lede">Первый диалог займёт около двух минут.</p>
              </div>
              <dl className="plan-summary surface">
                <div><dt>Язык</dt><dd>Английский</dd></div>
                <div><dt>Цель</dt><dd>{selectedGoal?.title ?? 'Путешествия'}</dd></div>
                <div><dt>Старт</dt><dd>{level === 'familiar' ? 'Знаком(а) с основами' : 'С простого'}</dd></div>
                <div><dt>Каждый день</dt><dd>{dailyGoal} минут</dd></div>
                <div><dt>Время</dt><dd>{REMINDERS.find((item) => item.value === reminder)?.title ?? 'Без напоминаний'}</dd></div>
              </dl>
              <p className="setup-note">Напоминания сохраняются в плане; уведомления появятся после подключения бота.</p>
            </div>
          )}

          <footer className={`onboarding__actions${step > 0 ? ' onboarding__actions--back' : ''}`}>
            {step > 0 && (
              <button
                className="button button--quiet"
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
              >
                Назад
              </button>
            )}
            <button
              className="button button--ink"
              type="button"
              onClick={continueFlow}
              disabled={!canContinue}
            >
              {step === 4 ? 'Начать первый урок' : 'Продолжить'}
            </button>
          </footer>
          {step < 4 && <p className="onboarding__privacy">Настройки можно изменить в любой момент.</p>}
        </section>
      </div>
    </main>
  );
}