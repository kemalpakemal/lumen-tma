import { useState } from 'react';
import { Button as TelegramButton } from '@telegram-apps/telegram-ui';

const PARTNERS = [
  { name: 'Emma', country: 'Великобритания', level: 'B1', language: 'Английский', topic: 'Путешествия и кофе', initials: 'E' },
  { name: 'Luca', country: 'Италия', level: 'A2', language: 'Английский', topic: 'Музыка и кино', initials: 'L' },
  { name: 'Mila', country: 'Германия', level: 'B1', language: 'Английский', topic: 'Повседневная жизнь', initials: 'M' }
];

type PartnerFilter = 'Все' | 'Путешествия' | 'A2–B1';
const FILTERS: PartnerFilter[] = ['Все', 'Путешествия', 'A2–B1'];

function filterPartners(filter: PartnerFilter) {
  return PARTNERS.filter((partner) => {
    if (filter === 'Путешествия') return partner.topic.toLowerCase().includes('путешествия');
    if (filter === 'A2–B1') return partner.level === 'A2' || partner.level === 'B1';
    return true;
  });
}

export function PartnersScreen() {
  const [notice, setNotice] = useState<string | null>(null);
  const [filter, setFilter] = useState<PartnerFilter>('Все');
  const visiblePartners = filterPartners(filter);

  return (
    <section className="partners-screen" aria-labelledby="partners-title">
      <header className="page-heading">
        <p className="eyebrow">Разговорная практика</p>
        <h1 id="partners-title">Найди собеседника</h1>
        <p>Короткий диалог помогает быстрее освоиться с новым языком.</p>
      </header>

      <div className="partner-filter" role="group" aria-label="Фильтры собеседников">
        {FILTERS.map((item) => {
          const count = filterPartners(item).length;
          return (
            <button
              className={`filter-chip${filter === item ? ' filter-chip--selected' : ''}`}
              type="button"
              aria-pressed={filter === item}
              key={item}
              onClick={() => setFilter(item)}
            >
              <span>{item}</span>
              <span className="filter-chip__count">{count}</span>
            </button>
          );
        })}
      </div>

      <p className="partner-caption">Примеры профилей</p>
      <ul className="partner-list">
        {visiblePartners.map((partner, index) => (
          <li className={`partner-card partner-card--tone-${index + 1} surface`} key={partner.name}>
            <div className="partner-card__main">
              <div className="partner-avatar" aria-hidden="true"><span>{partner.initials}</span></div>
              <div className="partner-card__info">
                <div className="partner-card__name-row">
                  <h2>{partner.name}</h2>
                  <span className="partner-level">{partner.level}</span>
                </div>
                <p className="partner-card__country">{partner.country} <span aria-hidden="true">·</span> {partner.language}</p>
                <p className="partner-card__topic">{partner.topic}</p>
              </div>
            </div>
            <TelegramButton
              className="button button--primary partner-card__action"
              mode="filled"
              size="m"
              type="button"
              stretched
              onClick={() => setNotice(`Чат с ${partner.name} скоро откроется.`)}
            >
              Начать чат
            </TelegramButton>
          </li>
        ))}
      </ul>
      {notice && <p className="partner-notice" role="status" aria-live="polite">{notice}</p>}
    </section>
  );
}