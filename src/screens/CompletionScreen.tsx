import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { Icon } from '../components/Icon';
import type { LocalStats } from '../types/progress';
import { russianDayCount } from '../utils/progress';

export function CompletionScreen({ stats, onHome }: { stats: LocalStats; onHome: () => void }) {
  return (
    <section className="completion-screen surface" aria-labelledby="completion-title">
      <div className="completion-mark" aria-hidden="true"><Icon name="check" /></div>
      <p className="eyebrow">ДИАЛОГ ЗАВЕРШЁН</p>
      <h1 id="completion-title">Вы сегодня заговорили смелее.</h1>
      <p className="completion-screen__copy">Ещё один короткий разговор в копилку.</p>
      <div className="completion-rewards">
        <span><strong>{stats.streak}</strong> {russianDayCount(stats.streak)}</span>
        <span><strong>{stats.xp}</strong> XP</span>
      </div>
      <TelegramButton className="button button--primary button--wide" mode="filled" size="l" type="button" onClick={onHome}>На главную</TelegramButton>
    </section>
  );
}
