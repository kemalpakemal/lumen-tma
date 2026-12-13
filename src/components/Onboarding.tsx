import { useState } from 'react';
import { hapticImpact, hapticSelection } from '../utils/haptics';
import { ArtworkIcon, type ArtworkIconName } from './AssetArt';
import { Icon } from './Icon';
import { OrbitLayer } from './OrbitLayer';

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

const GOALS: {
  id: LearningGoal;
  title: string;
  detail: string;
  artIcon: ArtworkIconName;
  sampleQuestion: string;
  sampleReply: string;
}[] = [
  {
    id: 'travel',
    title: 'Путешествия',
    detail: 'Кафе, отели и дорога',
    artIcon: 'ticket',
    sampleQuestion: '“Oat latte or regular milk?”',
    sampleReply: '“An oat latte to go, please.”'
  },
  {
    id: 'work',
    title: 'Работа',
    detail: 'Встречи и повседневные задачи',
    artIcon: 'rocket',
    sampleQuestion: '“Got a minute for a quick sync?”',
    sampleReply: '“Sure, let’s walk through it.”'
  },
  {
    id: 'small_talk',
    title: 'Разговоры',
    detail: 'Знакомства и общение',
    artIcon: 'chat',
    sampleQuestion: '“How’s your week going so far?”',
    sampleReply: '“Pretty good! Just got back from a walk.”'
  }
];

const PLACEMENT_OPTIONS = [
  { id: 'repeat', title: 'Попросить повторить', detail: '“Could you say that again?”' },
  { id: 'slower', title: 'Попросить говорить медленнее', detail: '“Could you speak more slowly?”' },
  { id: 'price', title: 'Уточнить цену', detail: '“How much does it cost?”' }
] as const;

const DAILY_GOALS: { value: DailyGoalMinutes; detail: string; artIcon: ArtworkIconName }[] = [
  { value: 5, detail: 'Один короткий разговор', artIcon: 'clock' },
  { value: 10, detail: 'Пара ситуаций в день', artIcon: 'bolt' },
  { value: 15, detail: 'Больше времени на практику', artIcon: 'flame' }
];

const REMINDERS: { value: ReminderSlot; title: string; detail: string; artIcon: ArtworkIconName }[] = [
  { value: 'morning', title: 'Утром', detail: 'Около 09:00', artIcon: 'sun' },
  { value: 'day', title: 'Днём', detail: 'Около 13:00', artIcon: 'calendar' },
  { value: 'evening', title: 'Вечером', detail: 'Около 19:00', artIcon: 'sparkle' },
  { value: 'none', title: 'Без напоминаний', detail: 'Открою приложение сам', artIcon: 'lock' }
];

function ConnectedChoice({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
  artIcon,
  marker
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  detail?: string;
  artIcon?: ArtworkIconName;
  marker?: string;
}) {
  return (
    <label className={'choice-node' + (checked ? ' choice-node--selected' : '')}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="choice-node__orb" aria-hidden="true">
        {artIcon ? <ArtworkIcon name={artIcon} size={34} /> : marker}
      </span>
      <span className="choice-node__bridge" aria-hidden="true" />
      <span className="choice-node__bar">
        <span className="choice-node__copy">
          <span className="choice-node__title">{title}</span>
          {detail && <span className="choice-node__detail">{detail}</span>}
        </span>
        <span className="choice-node__check" aria-hidden="true">✓</span>
      </span>
    </label>
  );
}

export function Onboarding({
  onDone,
  onCancel,
  initialGoal,
  initialDailyGoal,
  initialReminder,
  initialLevel
}: {
  onDone: (plan: OnboardingPlan) => void;
  onCancel?: () => void;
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
    hapticImpact('light');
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
    'Говори увереннее'
  ];

  return (
    <main className="onboarding onboarding--flow" aria-labelledby="onboarding-title">
      <div className="onboarding__shell">
        <header className="onboarding__topbar">
          {step > 0 ? (
            <button
              className="circle-btn"
              type="button"
              onClick={() => {
                hapticSelection();
                setStep((current) => Math.max(0, current - 1));
              }}
              aria-label="Назад"
            >
              <Icon name="arrow-left" />
            </button>
          ) : onCancel ? (
            <button className="circle-btn" type="button" onClick={onCancel} aria-label="Закрыть настройку">
              <Icon name="arrow-left" />
            </button>
          ) : (
            <span className="onboarding__brand-pill">Lumen · EN</span>
          )}
          <div className="onboarding__track" aria-label={'Шаг ' + (step + 1) + ' из 5'}>
            {stepTitles.map((title, index) => (
              <span
                key={title}
                className={index === step ? 'is-active' : index < step ? 'is-done' : ''}
              />
            ))}
          </div>
          <span className="onboarding__brand-pill">{step + 1}/5</span>
        </header>

        <section key={step} className="setup-step setup-step--animated" aria-live="polite" aria-atomic="false">
          {step === 0 && (
            <>
              <div>
                <h1 id="onboarding-title">{stepTitles[0]}</h1>
                <p className="setup-lede">Выбери тему — соберём короткие диалоги под твои задачи.</p>
              </div>
              <fieldset className="choice-deck">
                <legend className="sr-only">Выбери цель изучения</legend>
                {GOALS.map((item) => (
                  <ConnectedChoice
                    key={item.id}
                    name="goal"
                    value={item.id}
                    checked={goal === item.id}
                    onChange={() => {
                      hapticSelection();
                      setGoal(item.id);
                    }}
                    title={item.title}
                    detail={item.detail}
                    artIcon={item.artIcon}
                  />
                ))}
              </fieldset>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <h1 id="onboarding-title">{stepTitles[1]}</h1>
                <p className="setup-lede">Что значит фраза “Could you say that again?”</p>
              </div>
              <fieldset className="choice-deck">
                <legend className="sr-only">Выбери перевод фразы</legend>
                {PLACEMENT_OPTIONS.map((item, index) => (
                  <ConnectedChoice
                    key={item.id}
                    name="placement"
                    value={item.id}
                    checked={placementAnswer === item.id}
                    onChange={() => {
                      hapticSelection();
                      setPlacementAnswer(item.id);
                    }}
                    title={item.title}
                    detail={item.detail}
                    marker={String.fromCharCode(65 + index)}
                  />
                ))}
              </fieldset>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h1 id="onboarding-title">{stepTitles[2]}</h1>
                <p className="setup-lede">Комфортный ритм на каждый день. Позже легко изменить.</p>
              </div>
              <fieldset className="choice-deck">
                <legend className="sr-only">Ежедневная цель</legend>
                {DAILY_GOALS.map((item) => (
                  <ConnectedChoice
                    key={item.value}
                    name="daily-goal"
                    value={String(item.value)}
                    checked={dailyGoal === item.value}
                    onChange={() => {
                      hapticSelection();
                      setDailyGoal(item.value);
                    }}
                    title={item.value + ' минут в день'}
                    detail={item.detail}
                    artIcon={item.artIcon}
                  />
                ))}
              </fieldset>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <h1 id="onboarding-title">{stepTitles[3]}</h1>
                <p className="setup-lede">Зафиксируем удобный слот в твоём плане.</p>
              </div>
              <fieldset className="choice-deck">
                <legend className="sr-only">Предпочтительное время занятия</legend>
                {REMINDERS.map((item) => (
                  <ConnectedChoice
                    key={item.value}
                    name="reminder"
                    value={item.value}
                    checked={reminder === item.value}
                    onChange={() => {
                      hapticSelection();
                      setReminder(item.value);
                    }}
                    title={item.title}
                    detail={item.detail}
                    artIcon={item.artIcon}
                  />
                ))}
              </fieldset>
            </>
          )}

          {step === 4 && (
            <>
              <div className="orbital-wrap">
                <OrbitLayer variant="ready" />
                <div className="hero-frame hero-frame--preview">
                  <div className="plan-preview__head">
                    <ArtworkIcon name={selectedGoal?.artIcon ?? 'chat'} size={42} />
                    <div>
                      <p className="eyebrow">Первый сценарий · {dailyGoal} мин</p>
                      <p className="plan-preview__topic">{selectedGoal?.title ?? 'Разговоры'}</p>
                    </div>
                  </div>
                  <div className="plan-preview__bubbles" aria-hidden="true">
                    <div className="plan-preview__bubble plan-preview__bubble--in">
                      {selectedGoal?.sampleQuestion ?? '“How’s your week going so far?”'}
                    </div>
                    <div className="plan-preview__bubble plan-preview__bubble--out">
                      {selectedGoal?.sampleReply ?? '“Pretty good! Just got back from a walk.”'}
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h1 id="onboarding-title">
                  Говори <span className="inline-badge">✦ Lumen</span> в своём темпе
                </h1>
                <p className="setup-lede">Первый диалог займёт около двух минут.</p>
              </div>
              <dl className="plan-summary surface">
                <div><dt>Цель</dt><dd>{selectedGoal?.title ?? 'Путешествия'}</dd></div>
                <div><dt>Старт</dt><dd>{level === 'familiar' ? 'Знаком(а) с основами' : 'С простого'}</dd></div>
                <div><dt>Ритм</dt><dd>{dailyGoal} минут в день</dd></div>
                <div><dt>Время</dt><dd>{REMINDERS.find((item) => item.value === reminder)?.title ?? 'Без напоминаний'}</dd></div>
              </dl>
            </>
          )}
        </section>

        <footer className="onboarding__actions">
          {step === 4 ? (
            <div className="split-cta">
              <button className="button button--coral" type="button" onClick={continueFlow}>
                Начать первый урок
              </button>
              <button className="split-cta__arrow" type="button" onClick={continueFlow} aria-label="Начать">
                <Icon name="arrow-right" />
              </button>
            </div>
          ) : (
            <button
              className="button button--primary button--main"
              type="button"
              onClick={continueFlow}
              disabled={!canContinue}
            >
              Продолжить
            </button>
          )}
        </footer>
        {step < 4 && <p className="onboarding__privacy">Настройки можно изменить в любой момент.</p>}
      </div>
    </main>
  );
}
