/**
 * Os 11 componentes da carta (IV-09). Cada um é independente e recebe só o que precisa.
 * Estilos vêm de Card.module.css + tokens de elemento/raridade (sem estilos por carta).
 */
import type { ReactNode } from 'react';
import s from './Card.module.css';
import type { Card, CardEffectText, Category, Element, Rarity } from '../../data/types';
import { CATEGORY_LABEL, ELEMENT_LABEL, RARITY_LABEL, cardCode } from '../../data/labels';
import { artworkUrl } from '../../data/artwork';
import { ElementSymbol } from '../../design-system/symbols/ElementSymbol';
import { CategorySymbol } from '../../design-system/symbols/CategorySymbol';
import { RarityMark } from '../../design-system/symbols/RarityMark';

/** Moldura: estrutura, textura do elemento e metal da raridade. */
export function CardFrame({ children }: { children: ReactNode }) {
  return <div className={s.frame}>{children}</div>;
}

/** Ilustração: arquivo independente, sem texto (ART-10). Recebe o foil quando a raridade cobre só a arte. */
export function CardArtwork({ src, alt, children }: { src: string; alt: string; children?: ReactNode }) {
  const url = artworkUrl(src);
  return (
    <div className={s.artwork}>
      {url ? <img src={url} alt={alt} draggable={false} loading="lazy" /> : <div className={s.artworkMissing} />}
      <span className={s.artCorners} aria-hidden="true" />
      {children}
    </div>
  );
}

/** Cabeçalho: nome da carta + elemento. */
export function CardHeader({ name, children }: { name: string; children?: ReactNode }) {
  return (
    <header className={s.header}>
      <h3 className={s.name}>{name}</h3>
      {children}
    </header>
  );
}

export function CardElement({ element }: { element: Element }) {
  return (
    <span className={s.element} title={ELEMENT_LABEL[element]}>
      <ElementSymbol element={element} size="100%" title />
    </span>
  );
}

export function CardCategory({ category }: { category: Category }) {
  return (
    <span className={s.category}>
      <CategorySymbol category={category} size="1.35em" />
      {CATEGORY_LABEL[category]}
    </span>
  );
}

export function CardRarity({ rarity }: { rarity: Rarity }) {
  return (
    <span className={s.rarity} title={RARITY_LABEL[rarity]}>
      <RarityMark rarity={rarity} size="1em" />
    </span>
  );
}

/** Atributos: só Agentes e Criaturas (REG-11). */
export function CardStats({ atk, def }: { atk: number; def: number }) {
  return (
    <div className={s.stats}>
      <span className={s.stat}>
        <abbr title="Ataque">ATK</abbr>
        <strong>{atk}</strong>
      </span>
      <span className={s.statDivider} aria-hidden="true" />
      <span className={s.stat}>
        <abbr title="Defesa">DEF</abbr>
        <strong>{def}</strong>
      </span>
    </div>
  );
}

export function CardEffects({ effects }: { effects: CardEffectText[] }) {
  if (!effects.length) return null;
  return (
    <div className={s.effects}>
      {effects.map((e, i) => (
        <p key={i} className={s.effect}>
          {e.label && <span className={s.effectLabel}>{e.label}</span>}
          {e.text}
        </p>
      ))}
    </div>
  );
}

export function CardNarrative({ text }: { text?: string }) {
  if (!text) return null;
  return <p className={s.narrative}>{text}</p>;
}

export function CardFooter({ card, total }: { card: Card; total?: number }) {
  return (
    <footer className={s.footer}>
      <span>{cardCode(card.collection, card.number, total)}</span>
      {card.isExample ? <span className={s.exampleStamp}>Exemplo · não oficial</span> : <span>{card.artistCredit}</span>}
    </footer>
  );
}

/** Camada holográfica. Intensidade vem de --foil-strength (raridade); posição, do ponteiro. */
export function CardFoil({ scope }: { scope: 'art' | 'card' }) {
  return <span className={s.foil} data-scope={scope} aria-hidden="true" />;
}
