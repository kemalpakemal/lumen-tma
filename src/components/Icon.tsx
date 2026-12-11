import type { ReactNode } from 'react';

export type IconName =
  | 'flame'
  | 'check'
  | 'arrow-right'
  | 'arrow-left'
  | 'book'
  | 'lock'
  | 'spark'
  | 'sparkle'
  | 'bolt'
  | 'sun'
  | 'volume'
  | 'mic'
  | 'globe'
  | 'clock'
  | 'heart'
  | 'dots';

const paths: Record<IconName, ReactNode> = {
  flame: (
    <>
      <path d="M12 22c4.2 0 7-2.8 7-6.7 0-2.8-1.6-5.3-4.4-7.3.2 2-1 3.1-2.1 3.6.1-3.1-1.2-6.1-4-8.6.3 3.1-.6 5.3-2.4 7.5C4.8 12.2 5 14.2 5 15.3 5 19.2 7.8 22 12 22Z" />
      <path d="M12 19c1.7 0 2.8-1.1 2.8-2.7 0-1.1-.6-2.1-1.9-3.2.1 1-.5 1.6-1.1 1.9.1-1.4-.5-2.7-1.7-3.8.1 1.5-.3 2.5-1 3.5-.6.7-.7 1.4-.7 1.8 0 1.4 1.1 2.5 3.6 2.5Z" />
    </>
  ),
  check: <path d="m5 12.5 4.3 4.3L19.5 6.8" />,
  'arrow-right': <path d="M4 12h15m-6-6 6 6-6 6" />,
  'arrow-left': <path d="M20 12H5m6 6-6-6 6-6" />,
  book: (
    <>
      <path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v13H7a2 2 0 0 1-2-2z" />
      <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H19M9 8h6M9 11h6" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
      <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </>
  ),
  sparkle: <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3Z" />,
  bolt: <path d="m13.5 2-8 12h6l-1 8 8-12h-6l1-8Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  volume: (
    <>
      <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
      <path d="M16 9a5 5 0 0 1 0 6m2.5-9a9 9 0 0 1 0 12" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="12" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-3 0h6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  heart: <path d="M12 20.5s-7-4.5-7-9.8A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1c0 5.3-7 9.8-7 9.8Z" />,
  dots: (
    <>
      <circle cx="6" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="18" cy="12" r="1.4" />
    </>
  )
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ? 'icon ' + className : 'icon'} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}
