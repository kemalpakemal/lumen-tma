import { useState, type FormEvent } from 'react';
import { Icon, type IconName } from './Icon';

export type LearningGoal = 'travel' | 'work' | 'small_talk';

const GOALS: { id: LearningGoal; title: string; detail: string; icon: IconName }[] = [
  { id: 'travel', title: 'Путешествия', detail: 'Кафе, отели, дорога', icon: 'globe' },
  { id: 'work', title: 'Работа и технологии', detail: 'Встречи и рабочие разговоры', icon: 'book' },
  { id: 'small_talk', title: 'Повседневное общение', detail: 'Знакомства и разговоры', icon: 'spark' }
];

export function Onboarding({ onDone, initialGoal }: { onDone: (goal: LearningGoal) => void; initialGoal?: LearningGoal | null }) {
  const [step, setStep] = useState<0 | 1>(0);
  const [goal, setGoal] = useState<LearningGoal | ''>(initialGoal ?? '');

  function chooseGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (goal) setStep(1);
  }

  return (
    <main className="onboarding screen" aria-labelledby="onboarding-title">
      <header className="onboarding__brand">
        <span className="brand-mark" aria-hidden="true">S</span>
        <div>
          <p className="wordmark">SayMint</p>
          <p className="onboarding__tagline">Английский, который помещается в паузу</p>
        </div>
      </header>

      {step === 0 ? (
        <form className="onboarding__form" onSubmit={chooseGoal}>
          <div className="section-heading">
            <p className="eyebrow">Ваша цель</p>
            <h1 id="onboarding-title">Где хочется говорить увереннее?</h1>
          </div>
          {/* WCAG 2.2 AA: visible native radio choices keep onboarding fully keyboard-operable. */}
          <fieldset className="goal-list">
            <legend className="sr-only">Выберите цель занятий</legend>
            {GOALS.map((item) => (
              <label className={`goal-choice${goal === item.id ? ' goal-choice--selected' : ''}`} key={item.id}>
                <input
                  type="radio"
                  name="goal"
                  value={item.id}
                  required
                  checked={goal === item.id}
                  onChange={() => setGoal(item.id)}
                />
                <span className="goal-choice__icon"><Icon name={item.icon} /></span>
                <span className="goal-choice__copy">
                  <span className="goal-choice__title">{item.title}</span>
                  <span className="goal-choice__detail">{item.detail}</span>
                </span>
                <span className="goal-choice__check" aria-hidden="true">✓</span>
              </label>
            ))}
          </fieldset>
          <button className="button button--primary button--wide" type="submit">Продолжить</button>
          <p className="onboarding__privacy">Без регистрации. Цель можно поменять позже.</p>
        </form>
      ) : (
        <div className="onboarding__commitment">
          <p className="eyebrow">Ваш ритм</p>
          <h1 id="onboarding-title">Три минуты. Один диалог.</h1>
          <p className="onboarding__description">Короткая практика на каждый день. Подсказки помогут, если фраза пока не складывается.</p>
          <div className="commitment-mark" role="img" aria-label="3 минуты в день">
            <span className="commitment-mark__number">3</span>
            <span className="commitment-mark__unit">минуты<br />в день</span>
          </div>
          <button className="button button--primary button--wide" type="button" onClick={() => goal && onDone(goal)}>
            Начать первый диалог
          </button>
          <button className="button button--quiet button--wide" type="button" onClick={() => setStep(0)}>
            Назад к цели
          </button>
        </div>
      )}
    </main>
  );
}
