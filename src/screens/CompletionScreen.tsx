import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Illustration } from '../components/Illustration';
import type { LocalStats } from '../types/progress';
import { russianDayCount } from '../utils/progress';

export function CompletionScreen({ stats, onHome }: { stats: LocalStats; onHome: () => void }) {
  return (
    <section className="completion-screen surface" aria-labelledby="completion-title">
      <div className="hero-frame" style={{ width: '100%' }}>
        <Illustration name="hero" />
      </div>
      <p className="eyebrow">Диалог завершён</p>
      <h1 id="completion-title">
        Ты сегодня <span className="inline-badge">✦ смелее</span> в английском
      </h1>
      <p className="completion-screen__copy">Ещё один живой разговор добавлен в твой путь.</p>
      <div className="completion-rewards">
        <span>🔥 {stats.streak} {russianDayCount(stats.streak)}</span>
        <span>✦ {stats.xp} XP</span>
      </div>
      <TelegramButton
        className="button button--lime button--wide"
        mode="filled"
        size="l"
        type="button"
        onClick={onHome}
      >
        На главную
      </TelegramButton>
    </section>
  );
}
