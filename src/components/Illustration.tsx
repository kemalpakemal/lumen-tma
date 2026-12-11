export type IllustrationName = 'coffee' | 'hotel' | 'chat' | 'city' | 'hero';

export function Illustration({ name }: { name: IllustrationName }) {
  if (name === 'coffee') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        stroke="#121213"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M32 24c0-5 5-5 5-10M46 24c0-5 5-5 5-10M60 24c0-5 5-5 5-10" />
        <path d="M25 36h40v25a16 16 0 0 1-16 16H41a16 16 0 0 1-16-16V36Z" />
        <path d="M65 42h6a7 7 0 0 1 0 14h-6" />
        <path d="M21 79h48" />
        <circle cx="45" cy="54" r="6" />
      </svg>
    );
  }
  if (name === 'hotel') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        stroke="#121213"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="24" y="30" width="48" height="46" rx="10" />
        <path d="M38 30v-7a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v7" />
        <path d="M37 30v46M59 30v46" />
        <circle cx="34" cy="80" r="3" />
        <circle cx="62" cy="80" r="3" />
        <rect x="42" y="44" width="12" height="16" rx="3" />
      </svg>
    );
  }
  if (name === 'chat') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        stroke="#121213"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 28h36a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H36l-11 9v-9h-5a10 10 0 0 1-10-10V38a10 10 0 0 1 10-10Z" />
        <path d="M40 62v6a9 9 0 0 0 9 9h16l9 7v-7h4a9 9 0 0 0 9-9V53a9 9 0 0 0-9-9H66" />
        <path d="M26 43h24M26 51h15" />
      </svg>
    );
  }
  if (name === 'city') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        stroke="#121213"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M48 18v60M34 78h28" />
        <path d="M48 26h26l6 7-6 7H48V26Z" />
        <path d="M48 44H22l-6 7 6 7h26V44Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      stroke="#121213"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="26" y="24" width="168" height="102" rx="26" fill="#FFFFFF" stroke="#121213" />
      <path
        d="M52 52h58a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12H66l-10 9v-9h-4a12 12 0 0 1-12-12V64a12 12 0 0 1 12-12Z"
        fill="#FAD4E4"
      />
      <path
        d="M110 74h58a12 12 0 0 1 12 12v10a12 12 0 0 1-12 12h-4v9l-10-9h-44a12 12 0 0 1-12-12V86a12 12 0 0 1 12-12Z"
        fill="#DCF88D"
      />
      <path d="M56 69h40M114 91h44" />
      <circle cx="164" cy="40" r="10" fill="#FAD05A" />
    </svg>
  );
}
