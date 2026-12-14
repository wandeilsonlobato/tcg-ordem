import { useMemo, useState } from 'react';
import s from './CollectionScreen.module.css';
import { Card } from '../../components/card/Card';
import { PrototypeNotice, SectionLabel } from '../../components/ui/ui';
import { EXAMPLE_CARDS, EXAMPLE_COLLECTION } from '../../data/examples/cards';
import { CATEGORIES, ELEMENTS, RARITIES, type Card as CardData, type Category, type Element, type Rarity } from '../../data/types';
import { CATEGORY_PLURAL, ELEMENT_LABEL, RARITY_LABEL, RARITY_RANK } from '../../data/labels';
import { ElementSymbol } from '../../design-system/symbols/ElementSymbol';
import { CategorySymbol } from '../../design-system/symbols/CategorySymbol';
import type { ScreenId } from '../../components/shell/navigation';

type Sort = 'number' | 'rarity' | 'name';

interface Props {
  onNavigate: (screen: ScreenId, param?: string) => void;
}

function toggle<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function CollectionScreen({ onNavigate }: Props) {
  const [elements, setElements] = useState<Set<Element>>(new Set());
  const [categories, setCategories] = useState<Set<Category>>(new Set());
  const [rarity, setRarity] = useState<Rarity | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('number');

  const filtering = elements.size > 0 || categories.size > 0 || rarity !== 'all' || query.trim() !== '';

  const cards = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('pt-BR');
    const list = EXAMPLE_CARDS.filter(
      (c) =>
        (!elements.size || elements.has(c.element)) &&
        (!categories.size || categories.has(c.category)) &&
        (rarity === 'all' || c.rarity === rarity) &&
        (!q || c.name.toLocaleLowerCase('pt-BR').includes(q)),
    );
    const by: Record<Sort, (a: CardData, b: CardData) => number> = {
      number: (a, b) => a.number - b.number,
      rarity: (a, b) => RARITY_RANK[b.rarity] - RARITY_RANK[a.rarity] || a.number - b.number,
      name: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
    };
    return [...list].sort(by[sort]);
  }, [elements, categories, rarity, query, sort]);

  /** Sem filtros e em ordem numérica, mostra também os números ainda não registrados. */
  const slots: (CardData | number)[] =
    !filtering && sort === 'number'
      ? Array.from({ length: EXAMPLE_COLLECTION.total }, (_, i) => cards.find((c) => c.number === i + 1) ?? i + 1)
      : cards;

  const clear = () => {
    setElements(new Set());
    setCategories(new Set());
    setRarity('all');
    setQuery('');
  };

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div>
          <SectionLabel index="02">{`${EXAMPLE_COLLECTION.code} · ${EXAMPLE_COLLECTION.name}`}</SectionLabel>
          <h1 className={s.title}>Coleção</h1>
        </div>
        <p className={s.count}>
          <strong>{EXAMPLE_CARDS.length}</strong> / {EXAMPLE_COLLECTION.total} registros
        </p>
      </header>

      <div className={s.filters} role="search">
        <label className={s.search}>
          <span className="visually-hidden">Buscar carta pelo nome</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 4 4" />
          </svg>
          <input type="search" placeholder="Buscar por nome" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>

        <fieldset className={s.group}>
          <legend>Elemento</legend>
          {ELEMENTS.map((el) => (
            <button
              key={el}
              type="button"
              className={s.chip}
              data-element={el}
              aria-pressed={elements.has(el)}
              onClick={() => setElements((v) => toggle(v, el))}
            >
              <ElementSymbol element={el} size={15} />
              {ELEMENT_LABEL[el]}
            </button>
          ))}
        </fieldset>

        <fieldset className={s.group}>
          <legend>Categoria</legend>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={s.chip}
              aria-pressed={categories.has(cat)}
              onClick={() => setCategories((v) => toggle(v, cat))}
            >
              <CategorySymbol category={cat} size={15} />
              {CATEGORY_PLURAL[cat]}
            </button>
          ))}
        </fieldset>

        <div className={s.selects}>
          <label className={s.select}>
            <span>Raridade</span>
            <select value={rarity} onChange={(e) => setRarity(e.target.value as Rarity | 'all')}>
              <option value="all">Todas</option>
              {RARITIES.map((r) => (
                <option key={r} value={r}>
                  {RARITY_LABEL[r]}
                </option>
              ))}
            </select>
          </label>
          <label className={s.select}>
            <span>Ordenar</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="number">Número</option>
              <option value="rarity">Raridade</option>
              <option value="name">Nome</option>
            </select>
          </label>
          {filtering && (
            <button type="button" className={s.clear} onClick={clear}>
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      <p className={s.result} aria-live="polite">
        {filtering ? `${cards.length} ${cards.length === 1 ? 'carta encontrada' : 'cartas encontradas'}` : 'Todos os registros'}
      </p>

      {slots.length === 0 ? (
        <div className={s.empty}>
          <p>Nenhum registro corresponde aos filtros.</p>
          <button type="button" className={s.clear} onClick={clear}>
            Limpar filtros
          </button>
        </div>
      ) : (
        <ul className={s.grid}>
          {slots.map((slot) =>
            typeof slot === 'number' ? (
              <li key={`empty-${slot}`} className={s.missing} aria-label={`Número ${slot} não registrado`}>
                <span className={s.missingNumber}>{String(slot).padStart(3, '0')}</span>
                <span className={s.missingLabel}>Não registrado</span>
              </li>
            ) : (
              <li key={slot.id}>
                <button type="button" className={s.cardButton} onClick={() => onNavigate('inspecao', slot.id)}>
                  <Card card={slot} collectionTotal={EXAMPLE_COLLECTION.total} />
                </button>
              </li>
            ),
          )}
        </ul>
      )}

      <PrototypeNotice>Coleção de exemplo com cartas não oficiais.</PrototypeNotice>
    </div>
  );
}
