import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { ArtworkIcon, SceneBanner } from '../components/AssetArt';
import { Icon } from '../components/Icon';
import type { Lesson, LessonStep } from '../data/lessons';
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
  const scene = lesson.id === 'hotel-luggage' ? 'hotel' : 'cafe';

  return (
    <section className="lesson-screen lesson-screen--focus" aria-labelledby="lesson-title">
      <header className="lesson-topbar">
        {showWebBackButton && (
          <button className="circle-btn" type="button" onClick={onBack} aria-label="Вернуться на путь">
            <Icon name="arrow-left" />
          </button>
        )}
        <div
          className="lesson-progress-track"
          role="progressbar"
          aria-label="Прогресс урока"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="lesson-progress-fill" style={{ width: progress + '%' }} />
        </div>
        <span className="heart-pill" aria-label={'Осталось попыток: ' + attemptsLeft}>
          <span>{attemptsLeft}</span>
          <ArtworkIcon name="heart" size={18} />
        </span>
      </header>

      <h1 className="lesson-heading" id="lesson-title">
        Что ты ответишь в этой ситуации?
      </h1>

      <div className="dialog-stage">
        <div className="dialog-meta">
          <span>{lesson.title} · {lesson.level}</span>
          <span>Шаг {stepIndex + 1}/{lesson.steps.length} · {russianMinuteCount(lesson.durationSec)}</span>
        </div>

        <div className="dialog-scene">
          <SceneBanner scene={scene} />
        </div>

        <div className="dialog-turn">
          <span className="dialog-avatar" aria-hidden="true">
            {step.speaker.trim().slice(0, 1).toLocaleUpperCase()}
          </span>
          <div className="dialog-bubble">
            {step.promptRu}
          </div>
        </div>

        <div className="dialog-turn dialog-turn--user">
          <span className="dialog-avatar" aria-hidden="true">Я</span>
          <div className={'dialog-bubble' + (isCorrect ? ' dialog-bubble--filled' : '')}>
            {selected ?? '_____ (выбери реплику ниже)'}
          </div>
        </div>
      </div>

      <fieldset className="answer-list">
        <legend>Выбери естественную фразу</legend>
        {step.options.map((option, index) => {
          const isSelected = selected === option;
          const isOptionCorrect = option === step.correctOption;
          const stateClass = isSelected ? (isOptionCorrect ? ' answer--correct' : ' answer--incorrect') : '';
          return (
            <label className={'answer' + stateClass} key={option}>
              <input
                type="radio"
                name={'answer-' + step.id}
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

      <div className="voice-practice">
        {speechSynthesisAvailable && (
          <button className="utility-button" type="button" onClick={onPlay}>
            <ArtworkIcon name="volume" size={18} /> Слушать
          </button>
        )}
        {speechRecognitionAvailable && (
          <button
            className={'utility-button' + (listening ? ' utility-button--active' : '')}
            type="button"
            onClick={onToggleListening}
            aria-pressed={listening}
          >
            <ArtworkIcon name={listening ? 'mic-active' : 'mic'} size={18} /> {listening ? 'Стоп' : 'Произнести'}
          </button>
        )}
        {!speechRecognitionAvailable && (
          <p className="voice-practice__note">Голосовой ввод здесь недоступен — выбирай вариант ответа.</p>
        )}
        {heard && (
          <p className="voice-result" aria-live="polite">
            Ты сказал(а): “{heard}” · Совпало {heardMatch}%
          </p>
        )}
        {micMessage && <p className="voice-error" role="status">{micMessage}</p>}
      </div>

      {selected && (
        <div
          className={'answer-feedback ' + (isCorrect ? 'answer-feedback--success' : 'answer-feedback--support')}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="answer-feedback__title">{isCorrect ? 'Отлично, звучит живо.' : 'Попробуй ещё раз.'}</p>
          <p>{step.tipRu}</p>
        </div>
      )}

      {isCorrect && showWebButton && (
        <TelegramButton
          className="button button--lime button--wide lesson-next"
          mode="filled"
          size="l"
          type="button"
          after={<Icon name="arrow-right" />}
          onClick={onNext}
        >
          {stepIndex + 1 < lesson.steps.length ? 'Дальше' : 'Завершить урок'}
        </TelegramButton>
      )}
    </section>
  );
}
