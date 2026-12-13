import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Onboarding,
  type DailyGoalMinutes,
  type LearningGoal,
  type OnboardingPlan,
  type PlacementLevel,
  type ReminderSlot
} from './components/Onboarding';
import { TabBar, type AppTab } from './components/TabBar';
import { LESSONS, type Lesson } from './data/lessons';
import { CompletionScreen } from './screens/CompletionScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LessonScreen } from './screens/LessonScreen';
import { PartnersScreen } from './screens/PartnersScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import type { LocalStats } from './types/progress';
import type { SpeechRecognitionLike } from './types/telegram';
import { hapticImpact, hapticNotification, hapticSelection } from './utils/haptics';
import {
  applyLessonCompletion,
  DAILY_GOAL_KEY,
  GOAL_KEY,
  ONBOARDED_KEY,
  phraseWordMatch,
  PLACEMENT_LEVEL_KEY,
  readStats,
  readStorage,
  REMINDER_SLOT_KEY,
  saveStorage,
  STATS_KEY
} from './utils/progress';

type Screen = 'onboarding' | 'home' | 'lesson' | 'complete' | 'progress' | 'partners';

const SPEECH_RECOGNITION =
  typeof window === 'undefined' ? undefined : window.SpeechRecognition ?? window.webkitSpeechRecognition;

function playPhrase(text: string) {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.94;
  const voices = synth.getVoices();
  const voice =
    voices.find((item) => item.lang.toLowerCase() === 'en-us') ??
    voices.find((item) => item.lang.toLowerCase().startsWith('en-'));
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
}

function readDailyGoalMinutes(): DailyGoalMinutes {
  const saved = Number(readStorage(DAILY_GOAL_KEY));
  return saved === 10 || saved === 15 ? saved : 5;
}

function readReminderSlot(): ReminderSlot {
  const saved = readStorage(REMINDER_SLOT_KEY);
  return saved === 'morning' || saved === 'day' || saved === 'evening' ? saved : 'none';
}

function readPlacementLevel(): PlacementLevel {
  return readStorage(PLACEMENT_LEVEL_KEY) === 'familiar' ? 'familiar' : 'starter';
}

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function resolveFallbackTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  return new URLSearchParams(window.location.search).get('theme') === 'light' ? 'light' : 'dark';
}

function App() {
  const [telegram, setTelegram] = useState(() => window.Telegram?.WebApp);
  useEffect(() => {
    const updateTelegram = () => setTelegram(window.Telegram?.WebApp);
    window.addEventListener('telegram-web-app-ready', updateTelegram);
    updateTelegram();
    return () => window.removeEventListener('telegram-web-app-ready', updateTelegram);
  }, []);

  const isTelegramEnv = Boolean(telegram && (telegram.platform !== 'unknown' || telegram.initData));
  const hasTelegramTheme = Boolean(
    telegram && (isTelegramEnv || Object.keys(telegram.themeParams ?? {}).length > 0)
  );
  const firstName = telegram?.initDataUnsafe?.user?.first_name ?? '';
  const [screen, setScreen] = useState<Screen>(() =>
    readStorage(ONBOARDED_KEY) === '1' || shouldAutostart() ? 'home' : 'onboarding'
  );
  const [goal, setGoal] = useState<LearningGoal | null>(() => {
    const saved = readStorage(GOAL_KEY);
    return saved === 'travel' || saved === 'work' || saved === 'small_talk' ? saved : null;
  });
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(readDailyGoalMinutes);
  const [reminderSlot, setReminderSlot] = useState<ReminderSlot>(readReminderSlot);
  const [placementLevel, setPlacementLevel] = useState<PlacementLevel>(readPlacementLevel);
  const [editingGoal, setEditingGoal] = useState(false);
  const [stats, setStats] = useState<LocalStats>(readStats);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [heard, setHeard] = useState<string | null>(null);
  const [heardMatch, setHeardMatch] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [micMessage, setMicMessage] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const awardedAnswerRef = useRef(false);
  const advanceLockRef = useRef(false);

  const handleLessonBack = useCallback(() => setScreen('home'), []);

  const step = lesson?.steps[stepIndex];
  const isCorrect = selected !== null && selected === step?.correctOption;
  const progress = lesson ? Math.round(((stepIndex + 1) / lesson.steps.length) * 100) : 0;

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [screen, stepIndex]);

  useEffect(() => {
    const applyTheme = () => {
      const nextTheme = hasTelegramTheme && telegram?.colorScheme ? telegram.colorScheme : resolveFallbackTheme();
      document.documentElement.dataset.theme = nextTheme;
      const canvas = getComputedStyle(document.documentElement).getPropertyValue('--bg-canvas').trim();
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', canvas);
      if (isTelegramEnv && telegram?.isVersionAtLeast?.('6.1')) {
        telegram?.setHeaderColor?.(canvas);
        telegram?.setBackgroundColor?.(canvas);
        telegram?.setBottomBarColor?.(canvas);
      }
    };
    const applySafeArea = () => {
      const safe = telegram?.safeAreaInset;
      const content = telegram?.contentSafeAreaInset;
      for (const side of ['top', 'right', 'bottom', 'left'] as const) {
        document.documentElement.style.setProperty('--telegram-safe-area-' + side, (safe?.[side] ?? 0) + 'px');
        document.documentElement.style.setProperty('--telegram-content-safe-area-' + side, (content?.[side] ?? 0) + 'px');
      }
    };
    applyTheme();
    applySafeArea();
    telegram?.ready();
    telegram?.expand();
    telegram?.onEvent?.('themeChanged', applyTheme);
    telegram?.onEvent?.('safeAreaChanged', applySafeArea);
    telegram?.onEvent?.('contentSafeAreaChanged', applySafeArea);
    return () => {
      telegram?.offEvent?.('themeChanged', applyTheme);
      telegram?.offEvent?.('safeAreaChanged', applySafeArea);
      telegram?.offEvent?.('contentSafeAreaChanged', applySafeArea);
    };
  }, [hasTelegramTheme, isTelegramEnv, telegram]);

  useEffect(() => {
    const backButton = telegram?.BackButton;
    if (!backButton || !isTelegramEnv || !telegram?.isVersionAtLeast?.('6.1')) return;
    if (screen === 'lesson') {
      backButton.show();
      backButton.onClick(handleLessonBack);
    } else {
      backButton.hide();
    }
    return () => {
      backButton.offClick(handleLessonBack);
      backButton.hide();
    };
  }, [handleLessonBack, isTelegramEnv, screen, telegram]);

  useEffect(() => {
    if (!telegram || !isTelegramEnv || !telegram.isVersionAtLeast?.('7.7')) return;
    if (screen === 'lesson') telegram.disableVerticalSwipes?.();
    else telegram.enableVerticalSwipes?.();
    return () => telegram.enableVerticalSwipes?.();
  }, [isTelegramEnv, screen, telegram]);

  useEffect(() => {
    saveStorage(STATS_KEY, JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    awardedAnswerRef.current = false;
    advanceLockRef.current = false;
    setHeard(null);
    setHeardMatch(null);
    setMicMessage(null);
  }, [stepIndex, lesson?.id]);

  useEffect(() => {
    if (!isTelegramEnv || !telegram?.isVersionAtLeast?.('6.2')) return;
    if (screen === 'lesson' && stepIndex > 0) telegram?.enableClosingConfirmation?.();
    else telegram?.disableClosingConfirmation?.();
    return () => telegram?.disableClosingConfirmation?.();
  }, [isTelegramEnv, screen, stepIndex, telegram]);

  useEffect(() => {
    if (screen !== 'lesson' && listening) recognitionRef.current?.stop();
  }, [listening, screen]);

  const startLesson = useCallback((lessonId: string) => {
    const nextLesson = LESSONS.find((item) => item.id === lessonId);
    if (!nextLesson) return;
    awardedAnswerRef.current = false;
    advanceLockRef.current = false;
    setHeard(null);
    setHeardMatch(null);
    setMicMessage(null);
    setMistakes(0);
    setLesson(nextLesson);
    setStepIndex(0);
    setSelected(null);
    setScreen('lesson');
  }, []);

  const handleOnboardingDone = (plan: OnboardingPlan) => {
    setGoal(plan.goal);
    setDailyGoalMinutes(plan.dailyGoalMinutes);
    setReminderSlot(plan.reminderSlot);
    setPlacementLevel(plan.level);
    saveStorage(ONBOARDED_KEY, '1');
    saveStorage(GOAL_KEY, plan.goal);
    saveStorage(DAILY_GOAL_KEY, String(plan.dailyGoalMinutes));
    saveStorage(REMINDER_SLOT_KEY, plan.reminderSlot);
    saveStorage(PLACEMENT_LEVEL_KEY, plan.level);
    if (editingGoal) {
      setEditingGoal(false);
      setScreen('home');
    } else {
      startLesson(LESSONS[0].id);
    }
  };

  const chooseAnswer = (option: string) => {
    if (!step || selected === step.correctOption || selected === option) return;
    setSelected(option);
    if (option === step.correctOption && !awardedAnswerRef.current) {
      awardedAnswerRef.current = true;
      setStats((current) => ({ ...current, xp: current.xp + 25 }));
      hapticNotification('success', telegram);
    } else if (option !== step.correctOption) {
      setMistakes((current) => Math.min(3, current + 1));
      hapticNotification('error', telegram);
    }
  };

  const handleNext = useCallback(() => {
    if (!lesson || !step || !isCorrect || advanceLockRef.current) return;
    advanceLockRef.current = true;
    hapticImpact('light', telegram);
    if (stepIndex + 1 < lesson.steps.length) {
      setStepIndex((current) => current + 1);
      setSelected(null);
      return;
    }

    const now = new Date();
    setStats((current) => applyLessonCompletion(current, lesson.id, lesson.durationSec, now));
    hapticNotification('success', telegram);
    setScreen('complete');
  }, [isCorrect, lesson, step, stepIndex, telegram]);

  useEffect(() => {
    const mainButton = telegram?.BottomButton ?? telegram?.MainButton;
    if (!mainButton || !isTelegramEnv) return;
    if (screen === 'lesson' && isCorrect) {
      mainButton.setParams?.({
        color: getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim(),
        text_color: getComputedStyle(document.documentElement).getPropertyValue('--text-on-lime').trim()
      });
      mainButton.setText(stepIndex + 1 < (lesson?.steps.length ?? 0) ? 'Дальше' : 'Завершить урок');
      mainButton.show();
      mainButton.onClick(handleNext);
      return () => mainButton.offClick(handleNext);
    }
    mainButton.hide();
    return () => mainButton.offClick(handleNext);
  }, [handleNext, isCorrect, isTelegramEnv, lesson?.steps.length, screen, stepIndex, telegram]);

  useEffect(() => () => {
    recognitionRef.current?.stop();
    window.speechSynthesis?.cancel();
  }, []);

  const startListening = () => {
    if (!SPEECH_RECOGNITION || !step || listening) return;
    const recognition = new SPEECH_RECOGNITION();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (!transcript) return;
      const match = phraseWordMatch(step.targetPhrase, transcript);
      setHeard(transcript);
      setHeardMatch(match);
      setMicMessage(null);
      hapticNotification(match >= 70 ? 'success' : 'warning', telegram);
    };
    recognition.onerror = () => {
      setMicMessage('Микрофон не открылся. Проверь разрешение и попробуй ещё раз.');
      setListening(false);
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    setHeard(null);
    setHeardMatch(null);
    setMicMessage(null);
    setListening(true);
    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setListening(false);
      recognitionRef.current = null;
      setMicMessage('Не получилось запустить микрофон. Выбирай вариант ответа.');
    }
  };

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    startListening();
  };

  const navigate = (tab: AppTab) => {
    hapticSelection(telegram);
    if (tab === 'lesson') {
      if (lesson) setScreen('lesson');
      else startLesson(LESSONS[0].id);
      return;
    }
    setScreen(tab);
  };

  if (screen === 'onboarding') {
    return (
      <Onboarding
        initialGoal={goal}
        initialDailyGoal={dailyGoalMinutes}
        initialReminder={reminderSlot}
        initialLevel={placementLevel}
        onCancel={
          editingGoal
            ? () => {
                setEditingGoal(false);
                setScreen('home');
              }
            : undefined
        }
        onDone={handleOnboardingDone}
      />
    );
  }

  const selectedTab: AppTab = screen === 'complete' ? 'lesson' : screen;

  return (
    <div className="app-root app-root--first-pass">
      <div className="app-container">
        <main ref={mainRef} className={'main-content' + (screen === 'lesson' ? ' main-content--lesson' : '')}>
          {screen === 'home' && (
            <HomeScreen
              firstName={firstName}
              goal={goal}
              stats={stats}
              dailyGoalMinutes={dailyGoalMinutes}
              onStartLesson={startLesson}
              onOpenProgress={() => setScreen('progress')}
              onOpenGoal={() => {
                setEditingGoal(true);
                setScreen('onboarding');
              }}
            />
          )}
          {screen === 'lesson' && lesson && step && (
            <LessonScreen
              lesson={lesson}
              step={step}
              stepIndex={stepIndex}
              selected={selected}
              isCorrect={isCorrect}
              progress={progress}
              attemptsLeft={Math.max(0, 3 - mistakes)}
              listening={listening}
              speechSynthesisAvailable={'speechSynthesis' in window}
              speechRecognitionAvailable={Boolean(SPEECH_RECOGNITION)}
              heard={heard}
              heardMatch={heardMatch}
              micMessage={micMessage}
              showWebButton={!isTelegramEnv || (!telegram?.BottomButton && !telegram?.MainButton)}
              onChoose={chooseAnswer}
              onNext={handleNext}
              showWebBackButton={!isTelegramEnv || !telegram?.BackButton || !telegram?.isVersionAtLeast?.('6.1')}
              onBack={handleLessonBack}
              onPlay={() => playPhrase(step.targetPhrase)}
              onToggleListening={toggleListening}
            />
          )}
          {screen === 'complete' && <CompletionScreen stats={stats} lessonId={lesson?.id} onHome={() => setScreen('home')} />}
          {screen === 'progress' && <ProgressScreen stats={stats} />}
          {screen === 'partners' && <PartnersScreen />}
        </main>
        <TabBar selected={selectedTab} onSelect={navigate} />
      </div>
    </div>
  );
}

export default App;
