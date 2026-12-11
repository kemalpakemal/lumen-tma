export type AppTab = 'home' | 'lesson' | 'progress' | 'partners';

const TABS: { id: AppTab; label: string }[] = [
  { id: 'home', label: 'Путь' },
  { id: 'lesson', label: 'Практика' },
  { id: 'progress', label: 'Прогресс' },
  { id: 'partners', label: 'Люди' }
];

function TabGlyph({ name }: { name: AppTab }) {
  if (name === 'home') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3.5 10 8.5-7 8.5 7v9.5a1 1 0 0 1-1 1h-5.2v-6.2H9.7v6.2H4.5a1 1 0 0 1-1-1z" />
      </svg>
    );
  }
  if (name === 'lesson') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v13H7a2 2 0 0 1-2-2z" />
        <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H19M9 8h6M9 11h6" />
      </svg>
    );
  }
  if (name === 'progress') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19.5h16M6.5 16V10m5 6V5m5 11v-4" />
        <path d="m5 7 6.2-3 5.2 4 2.6-2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20v-1.6A4.4 4.4 0 0 1 7.9 14h2.2a4.4 4.4 0 0 1 4.4 4.4V20zM16 5.3a3 3 0 0 1 0 5.7m1.4 3.2a4.3 4.3 0 0 1 3.1 4.2V20h-3" />
    </svg>
  );
}

export function TabBar({ selected, onSelect }: { selected: AppTab; onSelect: (tab: AppTab) => void }) {
  return (
    <nav className="tab-bar" aria-label="Главная навигация">
      {TABS.map((tab) => (
        <button
          className={'tab-item' + (selected === tab.id ? ' tab-item--selected' : '')}
          type="button"
          key={tab.id}
          aria-label={tab.label}
          aria-current={selected === tab.id ? 'page' : undefined}
          onClick={() => onSelect(tab.id)}
        >
          <TabGlyph name={tab.id} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
