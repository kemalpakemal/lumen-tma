import { Button as TelegramButton } from '@telegram-apps/telegram-ui';
import { ArtworkIcon, SceneBanner } from '../components/AssetArt';
import { OrbitLayer } from '../components/OrbitLayer';
import type { LocalStats } from '../types/progress';
import { russianDayCount } from '../utils/progress';

export function CompletionScreen({
  stats,
  lessonId,
  onHome
}: {
  stats: LocalStats;
  lessonId?: string;
  onHome: () => void;
}) {
  const scene = lessonId === 'hotel-luggage' ? 'hotel' : 'cafe';

  return (
    <section className="completion-screen surface" aria-labelledby="completion-title">
      <div className="orbital-wrap">
        <OrbitLayer variant="celebrate" />
        <div className="hero-frame hero-frame--full hero-frame--scene">
          <SceneBanner scene={scene} />
        </div>
      </div>
      <p className="eyebrow">Диалог завершён</p>
      <h1 id="completion-title">
        Ты сегодня <span className="inline-badge">✦ смелее</span> в английском
      </h1>
      <p className="completion-screen__copy">Ещё один живой разговор добавлен в твой путь.</p>
      <div className="completion-rewards">
        <span>
          <ArtworkIcon name="flame" size={20} />
          {stats.streak} {russianDayCount(stats.streak)}
        </span>
        <span>
          <ArtworkIcon name="sparkle" size={20} />
          {stats.xp} XP
        </span>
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
