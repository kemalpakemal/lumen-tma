import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Icon } from '../components/Icon';
import type { LocalStats } from '../types/progress';
import { russianDayCount } from '../utils/progress';

export function CompletionScreen({ stats, onHome }: { stats: LocalStats; onHome: () => void }) {
  return (
    <div className="completion-wrap">
      <div className="completion-wrap__hero">
        <p className="eyebrow">ДИАЛОГ ЗАВЕРШЁН</p>
      </div>
      <div className="seam-emblem" aria-hidden="true">
        <Icon name="sparkle" />
      </div>
      <section className="completion-screen" aria-labelledby="completion-title">
        <h1 id="completion-title">Ты сегодня заговорил(а) смелее.</h1>
        <p className="completion-screen__copy">Ещё один короткий разговор в копилку.</p>
        <div className="completion-rewards">
          <span><strong>{stats.streak}</strong> {russianDayCount(stats.streak)}</span>
          <span><strong>{stats.xp}</strong> XP</span>
        </div>
        <TelegramButton
          className="button button--primary button--wide"
          mode="filled"
          size="l"
          type="button"
          onClick={onHome}
        >
          На главную
        </TelegramButton>
      </section>
    </div>
  );
}