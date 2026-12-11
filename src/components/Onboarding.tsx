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
  { value: 'none', title: 'Без напоминаний', detail: 'Я открою приложение сам' }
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
        <header className="onboarding__brand">
          <span className="brand-mark" aria-hidden="true">S</span>
          <div>
            <p className="wordmark">Lumen</p>
            <p className="onboarding__tagline">Английский для живых разговоров</p>
          </div>
        </header>

        <div className="onboarding__progress" aria-label={`Шаг ${step + 1} из 5`}>
          <span>Шаг {step + 1} из 5</span>
          <div className="onboarding__progress-track" aria-hidden="true">
            {stepTitles.map((title, index) => (
              <span className={index <= step ? 'is-complete' : ''} key={title} />
            ))}
          </div>
        </div>

        <section className="onboarding__stage" aria-live="polite" aria-atomic="false">
          {step === 0 && (
            <div className="setup-step">
              <div className="setup-language"><span>Язык</span><strong>Английский</strong></div>
              <div className="section-heading">
                <p className="eyebrow">Твоя цель</p>
                <h1 id="onboarding-title">{stepTitles[0]}</h1>
                <p className="setup-lede">Подберём короткие диалоги под то, что пригодится тебе чаще.</p>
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
              <p className="setup-note">Это не экзамен. Ответ нужен, чтобы выбрать комфортный старт.</p>
            </div>
          )}

          {step === 2 && (
            <div className="setup-step">
              <div className="section-heading">
                <p className="eyebrow">Посильный ритм</p>
                <h1 id="onboarding-title">{stepTitles[2]}</h1>
                <p className="setup-lede">Цель можно поменять позже. Начнём с того, что легко вписать в день.</p>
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
                <p className="setup-lede">Выбери подходящее время или пропусти этот шаг.</p>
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
                    marker={item.value === 'none' ? '—' : item.value === 'morning' ? '09' : item.value === 'day' ? '13' : '19'}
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
                <div><dt>Старт</dt><dd>{level === 'familiar' ? 'Уже знаком(а) с основами' : 'Начнём с простого'}</dd></div>
                <div><dt>Каждый день</dt><dd>{dailyGoal} минут</dd></div>
                <div><dt>Время</dt><dd>{REMINDERS.find((item) => item.value === reminder)?.title ?? 'Без напоминаний'}</dd></div>
              </dl>
              <p className="setup-note">Напоминания пока можно только настроить в плане; уведомления появятся после подключения бота.</p>
            </div>
          )}
        </section>

        <footer className={`onboarding__actions${step > 0 ? ' onboarding__actions--back' : ''}`}>
          {step > 0 && (
            <button className="button button--quiet" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))}>
              Назад
            </button>
          )}
          <button className="button button--primary" type="button" onClick={continueFlow} disabled={!canContinue}>
            {step === 4 ? 'Начать первый урок' : 'Продолжить'}
          </button>
        </footer>
        {step < 4 && <p className="onboarding__privacy">Настройки можно изменить в профиле.</p>}
      </div>
    </main>
  );
}
