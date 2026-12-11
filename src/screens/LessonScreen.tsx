import type { Lesson, LessonStep } from '../data/lessons';
import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Icon } from '../components/Icon';
import { russianMinuteCount } from '../utils/progress';

interface LessonScreenProps {
  lesson: Lesson;
  step: LessonStep;
  stepIndex: number;
  selected: string | null;
  isCorrect: boolean;
  progress: number;
  attemptsLeft: number;
  listening: boolean;
  speechSynthesisAvailable: boolean;
  speechRecognitionAvailable: boolean;
  heard: string | null;
  heardMatch: number | null;
  micMessage: string | null;
  showWebButton: boolean;
  showWebBackButton: boolean;
  onChoose: (option: string) => void;
  onNext: () => void;
  onBack: () => void;
  onPlay: () => void;
  onToggleListening: () => void;
}

function attemptsLabel(count: number) {
  if (count === 1) return '1 попытка';
  if (count >= 2 && count <= 4) return `${count} попытки`;
  return `${count} попыток`;
}

export function LessonScreen({
  lesson,
  step,
  stepIndex,
  selected,
  isCorrect,
  progress,
  attemptsLeft,
  listening,
  speechSynthesisAvailable,
  speechRecognitionAvailable,
  heard,
  heardMatch,
  micMessage,
  showWebButton,
  showWebBackButton,
  onChoose,
  onNext,
  onBack,
  onPlay,
  onToggleListening
}: LessonScreenProps) {
  return (
    <section className="lesson-screen lesson-screen--focus" aria-labelledby="lesson-title">
      <header className="lesson-topbar">
        {showWebBackButton && (
          <button className="icon-button" type="button" onClick={onBack} aria-label="Вернуться на путь">
            <Icon name="arrow-left" />
          </button>
        )}
        <div className="lesson-topbar__progress">
          <span className="lesson-topbar__title">{lesson.title}</span>
          <progress className="lesson-progress" value={progress} max="100" aria-label={`Прогресс урока: ${progress}%`} />
        </div>
        <span className="heart-indicator" aria-label={`Осталось попыток: ${attemptsLeft}`}>
          {attemptsLabel(attemptsLeft)}
        </span>
      </header>

      <div className="lesson-meta-row">
        <span>{lesson.level}</span>
        <span>{russianMinuteCount(lesson.durationSec)}</span>
        <span className="lesson-meta-row__step">Шаг {stepIndex + 1} из {lesson.steps.length}</span>
      </div>

      <div className="lesson-prompt">
        <div className="lesson-companion">
          <span className="lesson-speaker" aria-hidden="true">
            {step.speaker.trim().slice(0, 1).toLocaleUpperCase()}
          </span>
          <span>{step.speaker}</span>
        </div>
        <h1 id="lesson-title">{step.promptRu}</h1>
      </div>

      <fieldset className="answer-list">
        <legend>Как ответить?</legend>
        {step.options.map((option, index) => {
          const isSelected = selected === option;
          const isOptionCorrect = option === step.correctOption;
          const stateClass = isSelected ? (isOptionCorrect ? ' answer--correct' : ' answer--incorrect') : '';
          return (
            <label className={`answer${stateClass}`} key={option}>
              <input
                type="radio"
                name={`answer-${step.id}`}
                value={option}
                checked={isSelected}
                onChange={() => onChoose(option)}
              />
              <span className="answer__index" aria-hidden="true">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </label>
          );
        })}
      </fieldset>

      <section className="voice-practice" aria-labelledby="voice-practice-title">
        <h2 className="voice-practice__label" id="voice-practice-title">Попробуй произнести</h2>
        <div className="voice-practice__actions">
          {speechSynthesisAvailable && (
            <button className="utility-button" type="button" onClick={onPlay}>
              <Icon name="volume" /> Слушать пример
            </button>
          )}
          {speechRecognitionAvailable && (
            <button
              className={`utility-button${listening ? ' utility-button--active' : ''}`}
              type="button"
              onClick={onToggleListening}
              aria-pressed={listening}
            >
              <Icon name="mic" /> {listening ? 'Остановить запись' : 'Сказать вслух'}
            </button>
          )}
        </div>
        {!speechRecognitionAvailable && (
          <p className="voice-practice__note">Распознавание речи здесь недоступно. Продолжай по вариантам ответа.</p>
        )}
        {heard && (
          <p className="voice-result" aria-live="polite">
            Ты сказал(а): “{heard}” <span>Совпало слов: {heardMatch}%</span>
          </p>
        )}
        {micMessage && <p className="voice-error" role="status">{micMessage}</p>}
      </section>

      {selected && (
        <div
          className={`answer-feedback${isCorrect ? ' answer-feedback--success' : ' answer-feedback--support'}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="answer-feedback__title">{isCorrect ? 'Да, звучит естественно.' : 'Попробуй ещё раз.'}</p>
          <p>{step.tipRu}</p>
        </div>
      )}

      {isCorrect && showWebButton && (
        <TelegramButton
          className="button button--primary button--wide lesson-next"
          mode="filled"
          size="l"
          type="button"
          after={<Icon name="arrow-right" />}
          onClick={onNext}
        >
          {stepIndex + 1 < lesson.steps.length ? 'Следующая реплика' : 'Завершить урок'}
        </TelegramButton>
      )}
    </section>
  );
}