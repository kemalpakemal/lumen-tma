import { ArtworkIcon, type ArtworkIconName } from './AssetArt';

export type OrbitVariant = 'deck' | 'ready' | 'celebrate';

interface OrbitNode {
  icon: ArtworkIconName;
  slot: 'tl' | 'tr' | 'bl' | 'br';
}

const ORBIT_NODES: Record<OrbitVariant, OrbitNode[]> = {
  deck: [
    { icon: 'coffee', slot: 'tl' },
    { icon: 'ticket', slot: 'tr' },
    { icon: 'globe', slot: 'bl' },
    { icon: 'chat', slot: 'br' }
  ],
  ready: [
    { icon: 'sparkle', slot: 'tl' },
    { icon: 'target', slot: 'tr' },
    { icon: 'clock', slot: 'bl' },
    { icon: 'flame', slot: 'br' }
  ],
  celebrate: [
    { icon: 'trophy', slot: 'tl' },
    { icon: 'sparkle', slot: 'tr' },
    { icon: 'flame', slot: 'bl' },
    { icon: 'grad', slot: 'br' }
  ]
};

function SparkGlyph({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1 9.8 6.2 15 8l-5.2 1.8L8 15l-1.8-5.2L1 8l5.2-1.8Z" />
    </svg>
  );
}

export function OrbitLayer({ variant }: { variant: OrbitVariant }) {
  const nodes = ORBIT_NODES[variant];
  return (
    <div className="orbit-rings" aria-hidden="true">
      <span className="orbit-ring orbit-ring--outer" />
      <span className="orbit-ring orbit-ring--inner" />
      {nodes.map((node) => (
        <span
          key={variant + '-' + node.slot}
          className={`orbit-icon orbit-icon--${node.slot}`}
        >
          <ArtworkIcon name={node.icon} size={38} />
        </span>
      ))}
      <SparkGlyph className="orbit-spark orbit-spark--a" />
      <SparkGlyph className="orbit-spark orbit-spark--b" />
    </div>
  );
}
