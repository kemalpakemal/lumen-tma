import boltIcon from '../assets/lumen/bolt.webp';
import bookIcon from '../assets/lumen/book.webp';
import calendarIcon from '../assets/lumen/calendar.webp';
import cameraIcon from '../assets/lumen/camera.webp';
import chatIcon from '../assets/lumen/chat.webp';
import clockIcon from '../assets/lumen/clock.webp';
import coffeeIcon from '../assets/lumen/coffee.webp';
import croissantIcon from '../assets/lumen/croissant.webp';
import flameIcon from '../assets/lumen/flame.webp';
import globeIcon from '../assets/lumen/globe.webp';
import gradIcon from '../assets/lumen/grad.webp';
import heartIcon from '../assets/lumen/heart.webp';
import lightbulbIcon from '../assets/lumen/lightbulb.webp';
import lockIcon from '../assets/lumen/lock.webp';
import mapIcon from '../assets/lumen/map.webp';
import micActiveIcon from '../assets/lumen/mic-active.webp';
import micIcon from '../assets/lumen/mic.webp';
import partnersIcon from '../assets/lumen/partners.webp';
import rocketIcon from '../assets/lumen/rocket.webp';
import sceneCafe from '../assets/lumen/scene-cafe.webp';
import sceneHotel from '../assets/lumen/scene-hotel.webp';
import signpostIcon from '../assets/lumen/signpost.webp';
import sparkleIcon from '../assets/lumen/sparkle.webp';
import suitcaseIcon from '../assets/lumen/suitcase.webp';
import sunIcon from '../assets/lumen/sun.webp';
import targetIcon from '../assets/lumen/target.webp';
import ticketIcon from '../assets/lumen/ticket.webp';
import trainIcon from '../assets/lumen/train.webp';
import trophyIcon from '../assets/lumen/trophy.webp';
import volumeIcon from '../assets/lumen/volume.webp';

export type ArtworkIconName =
  | 'bolt'
  | 'book'
  | 'calendar'
  | 'camera'
  | 'chat'
  | 'clock'
  | 'coffee'
  | 'croissant'
  | 'flame'
  | 'globe'
  | 'grad'
  | 'heart'
  | 'lightbulb'
  | 'lock'
  | 'map'
  | 'mic'
  | 'mic-active'
  | 'partners'
  | 'rocket'
  | 'signpost'
  | 'sparkle'
  | 'suitcase'
  | 'sun'
  | 'target'
  | 'ticket'
  | 'train'
  | 'trophy'
  | 'volume';

export type SceneName = 'cafe' | 'hotel';

const ICON_MAP: Record<ArtworkIconName, string> = {
  bolt: boltIcon,
  book: bookIcon,
  calendar: calendarIcon,
  camera: cameraIcon,
  chat: chatIcon,
  clock: clockIcon,
  coffee: coffeeIcon,
  croissant: croissantIcon,
  flame: flameIcon,
  globe: globeIcon,
  grad: gradIcon,
  heart: heartIcon,
  lightbulb: lightbulbIcon,
  lock: lockIcon,
  map: mapIcon,
  mic: micIcon,
  'mic-active': micActiveIcon,
  partners: partnersIcon,
  rocket: rocketIcon,
  signpost: signpostIcon,
  sparkle: sparkleIcon,
  suitcase: suitcaseIcon,
  sun: sunIcon,
  target: targetIcon,
  ticket: ticketIcon,
  train: trainIcon,
  trophy: trophyIcon,
  volume: volumeIcon,
};

const SCENE_MAP: Record<SceneName, { src: string; alt: string }> = {
  cafe: {
    src: sceneCafe,
    alt: 'Иллюстрация кофейни в Берлине с круассаном и диалогами',
  },
  hotel: {
    src: sceneHotel,
    alt: 'Иллюстрация путешествия с чемоданом, ключом от отеля и поездом',
  },
};

export function ArtworkIcon({
  name,
  size = 24,
  className,
}: {
  name: ArtworkIconName;
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={ICON_MAP[name]}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      className={className ? `art-icon ${className}` : 'art-icon'}
      style={{ width: size, height: size }}
    />
  );
}

export function SceneBanner({
  scene,
  className,
}: {
  scene: SceneName;
  className?: string;
}) {
  const item = SCENE_MAP[scene];
  return (
    <img
      src={item.src}
      alt={item.alt}
      decoding="async"
      className={className ? `scene-banner-img ${className}` : 'scene-banner-img'}
    />
  );
}
