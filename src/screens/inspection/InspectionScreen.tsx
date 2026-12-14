import { useEffect } from 'react';
import s from './InspectionScreen.module.css';
import { Card } from '../../components/card/Card';
import { Button, PrototypeNotice, SectionLabel } from '../../components/ui/ui';
import { EXAMPLE_CARDS, EXAMPLE_COLLECTION, findExampleCard } from '../../data/examples/cards';
import { isUnit } from '../../data/types';
import { CATEGORY_LABEL, ELEMENT_LABEL, RARITY_LABEL, cardCode } from '../../data/labels';
import { ElementSymbol } from '../../design-system/symbols/ElementSymbol';
import { CategorySymbol } from '../../design-system/symbols/CategorySymbol';
import { RarityMark } from '../../design-system/symbols/RarityMark';
import type { ScreenId } from '../../components/shell/navigation';

interface Props {
  cardId?: string;
  onNavigate: (screen: ScreenId, param?: string) => void;
}

const ORDERED = [...EXAMPLE_CARDS].sort((a, b) => a.number - b.number);

export function InspectionScreen({ cardId, onNavigate }: Props) {
  const card = (cardId && findExampleCard(cardId)) || ORDERED[0];
  const index = ORDERED.findIndex((c) => c.id === card.id);
  const prev = ORDERED[(index - 1 + ORDERED.length) % ORDERED.length];
  const next = ORDERED[(index + 1) % ORDERED.length];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'ArrowLeft') onNavigate('inspecao', prev.id);
      if (e.key === 'ArrowRight') onNavigate('inspecao', next.id);
      if (e.key === 'Escape') onNavigate('colecao');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev.id, next.id, onNavigate]);

  return (
    <div className={s.page} data-element={card.element}>
      <div className={s.stage}>
        <div className={s.stageGlow} aria-hidden="true" />
        <div className={s.cardWrap} key={card.id}>
          <Card card={card} interactive collectionTotal={EXAMPLE_COLLECTION.total} />
        </div>
        <p className={s.hint}>Mova o cursor ou o dedo sobre a carta</p>
      </div>

      <aside className={s.sheet} aria-labelledby="ficha-nome">
        <button type="button" className={s.back} onClick={() => onNavigate('colecao')}>
          ← Coleção
        </button>

        <SectionLabel index="03">Ficha de registro</SectionLabel>
        <p className={s.code}>{cardCode(card.collection, card.number, EXAMPLE_COLLECTION.total)}</p>
        <h1 id="ficha-nome" className={s.name}>
          {card.name}
        </h1>

        <dl className={s.meta}>
          <div>
            <dt>Categoria</dt>
            <dd>
              <CategorySymbol category={card.category} size={16} />
              {CATEGORY_LABEL[card.category]}
            </dd>
          </div>
          <div>
            <dt>Elemento</dt>
            <dd className={s.elementValue}>
              <ElementSymbol element={card.element} size={16} />
              {ELEMENT_LABEL[card.element]}
            </dd>
          </div>
          <div>
            <dt>Raridade</dt>
            <dd data-rarity={card.rarity} className={s.rarityValue}>
              <RarityMark rarity={card.rarity} size={9} />
              {RARITY_LABEL[card.rarity]}
            </dd>
          </div>
          {isUnit(card) ? (
            <div>
              <dt>ATK / DEF</dt>
              <dd className={s.stats}>
                {card.stats.atk} <span>/</span> {card.stats.def}
              </dd>
            </div>
          ) : (
            <div>
              <dt>Tipo</dt>
              <dd>Suporte</dd>
            </div>
          )}
        </dl>

        <section className={s.block}>
          <h2 className={s.blockTitle}>Efeitos</h2>
          {card.effects.map((e, i) => (
            <p key={i} className={s.effect}>
              {e.text}
            </p>
          ))}
        </section>

        {card.narrative && (
          <section className={s.block}>
            <h2 className={s.blockTitle}>Registro narrativo</h2>
            <blockquote className={s.narrative}>{card.narrative}</blockquote>
          </section>
        )}

        <section className={s.block}>
          <h2 className={s.blockTitle}>Origem</h2>
          <p className={s.small}>
            {card.artistCredit} · coleção {EXAMPLE_COLLECTION.name}
          </p>
        </section>

        <div className={s.pager}>
          <Button variant="ghost" onClick={() => onNavigate('inspecao', prev.id)} aria-label={`Anterior: ${prev.name}`}>
            ← Anterior
          </Button>
          <span className={s.pagerCount}>
            {index + 1} / {ORDERED.length}
          </span>
          <Button variant="ghost" onClick={() => onNavigate('inspecao', next.id)} aria-label={`Próxima: ${next.name}`}>
            Próxima →
          </Button>
        </div>

        <PrototypeNotice>Carta de exemplo, não oficial. Atributos e efeitos sem valor de regra.</PrototypeNotice>
      </aside>
    </div>
  );
}
