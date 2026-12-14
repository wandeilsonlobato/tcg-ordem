import { useRef, type CSSProperties } from 'react';
import s from './Card.module.css';
import { isUnit, type Card as CardData, type Rarity } from '../../data/types';
import { CATEGORY_LABEL, ELEMENT_LABEL, RARITY_LABEL } from '../../data/labels';
import { useTilt } from '../../hooks/useTilt';
import {
  CardArtwork,
  CardCategory,
  CardEffects,
  CardElement,
  CardFoil,
  CardFooter,
  CardFrame,
  CardHeader,
  CardNarrative,
  CardRarity,
  CardStats,
} from './parts';

export type CardVariant = 'full' | 'compact';

interface Props {
  card: CardData;
  /** full: carta completa; compact: miniatura para campo e mão (nome, arte, elemento, ATK/DEF). */
  variant?: CardVariant;
  /** Inclinação 3D + reflexo seguindo o ponteiro (nível "inspeção"). */
  interactive?: boolean;
  /** Total da coleção, para a numeração "001/030". */
  collectionTotal?: number;
  className?: string;
  style?: CSSProperties;
}

function foilScope(rarity: Rarity): 'art' | 'card' | null {
  if (rarity === 'rara') return 'art';
  if (rarity === 'epica' || rarity === 'lendaria') return 'card';
  return null;
}

/**
 * Carta montada a partir dos dados + ilustração (ARQ-05).
 * Elemento e raridade entram como atributos data-*: os estilos vêm dos tokens, nunca da carta.
 */
export function Card({ card, variant = 'full', interactive = false, collectionTotal, className, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, interactive);
  const scope = foilScope(card.rarity);
  const label = `${card.name} — ${CATEGORY_LABEL[card.category]}, ${ELEMENT_LABEL[card.element]}, ${RARITY_LABEL[card.rarity]}`;

  return (
    <article
      ref={ref}
      className={[s.card, className].filter(Boolean).join(' ')}
      data-element={card.element}
      data-rarity={card.rarity}
      data-category={card.category}
      data-variant={variant}
      data-interactive={interactive || undefined}
      aria-label={label}
      style={style}
    >
      <CardFrame>
        <CardHeader name={card.name}>
          <CardElement element={card.element} />
        </CardHeader>

        <CardArtwork src={card.artwork} alt="">
          {scope === 'art' && <CardFoil scope="art" />}
          {variant === 'compact' && isUnit(card) && <CardStats atk={card.stats.atk} def={card.stats.def} />}
        </CardArtwork>

        {variant === 'full' && (
          <>
            <div className={s.typeline}>
              <CardCategory category={card.category} />
              <CardRarity rarity={card.rarity} />
            </div>
            <div className={s.body}>
              <CardEffects effects={card.effects} />
              <CardNarrative text={card.narrative} />
            </div>
            {isUnit(card) && <CardStats atk={card.stats.atk} def={card.stats.def} />}
            <CardFooter card={card} total={collectionTotal} />
          </>
        )}
      </CardFrame>
      {scope === 'card' && <CardFoil scope="card" />}
      {interactive && <span className={s.glare} aria-hidden="true" />}
    </article>
  );
}
