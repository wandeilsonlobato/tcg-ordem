import type { Rarity } from '../../data/types';
import { RARITY_LABEL, RARITY_RANK } from '../../data/labels';

/** Marca de raridade: cinco losangos, preenchidos conforme o nível (IV-05, em avaliação). */
export function RarityMark({ rarity, size = 8, className }: { rarity: Rarity; size?: number | string; className?: string }) {
  const rank = RARITY_RANK[rarity];
  return (
    <span className={className} role="img" aria-label={`Raridade: ${RARITY_LABEL[rarity]}`} style={{ display: 'inline-flex', gap: '0.25em' }}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 10 10" width={size} height={size} aria-hidden="true">
          <path
            d="M5 0.8 9.2 5 5 9.2 0.8 5Z"
            fill={i < rank ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={1}
            opacity={i < rank ? 1 : 0.35}
          />
        </svg>
      ))}
    </span>
  );
}
