import { describe, expect, it } from 'vitest';
import { EXAMPLE_CARDS, EXAMPLE_COLLECTION } from '../src/data/examples/cards';
import { EXAMPLE_BOARD, SLOTS_PER_ROW } from '../src/data/examples/board';
import { CATEGORIES, ELEMENTS, RARITIES, SUPPORT_CATEGORIES, UNIT_CATEGORIES, isUnit } from '../src/data/types';

const ILLUSTRATIONS = new Set(
  Object.keys(import.meta.glob('../assets/illustrations/prototype/*')).map((p) => p.replace('../assets/illustrations/', '')),
);

describe('dados das cartas de exemplo', () => {
  it('todas estão marcadas como exemplo (não oficiais)', () => {
    expect(EXAMPLE_CARDS.every((c) => c.isExample)).toBe(true);
  });

  it('ids e números são únicos e cabem na coleção', () => {
    expect(new Set(EXAMPLE_CARDS.map((c) => c.id)).size).toBe(EXAMPLE_CARDS.length);
    expect(new Set(EXAMPLE_CARDS.map((c) => c.number)).size).toBe(EXAMPLE_CARDS.length);
    for (const c of EXAMPLE_CARDS) {
      expect(c.number).toBeGreaterThanOrEqual(1);
      expect(c.number).toBeLessThanOrEqual(EXAMPLE_COLLECTION.total);
    }
  });

  it('usam só categorias, elementos e raridades aprovados', () => {
    for (const c of EXAMPLE_CARDS) {
      expect(CATEGORIES).toContain(c.category);
      expect(ELEMENTS).toContain(c.element);
      expect(RARITIES).toContain(c.rarity);
    }
  });

  it('Agentes e Criaturas têm ATK/DEF; suportes não (REG-11)', () => {
    for (const c of EXAMPLE_CARDS) {
      if ((UNIT_CATEGORIES as readonly string[]).includes(c.category)) {
        expect(isUnit(c)).toBe(true);
        expect(c.stats).toEqual({ atk: expect.any(Number), def: expect.any(Number) });
      }
      if ((SUPPORT_CATEGORIES as readonly string[]).includes(c.category)) {
        expect(isUnit(c)).toBe(false);
        expect(c.stats).toBeUndefined();
      }
    }
  });

  it('cada ilustração referenciada existe como arquivo independente', () => {
    for (const c of EXAMPLE_CARDS) expect(ILLUSTRATIONS.has(c.artwork)).toBe(true);
  });

  it('a coleção de exemplo cobre todas as categorias, elementos e raridades', () => {
    expect(new Set(EXAMPLE_CARDS.map((c) => c.category)).size).toBe(CATEGORIES.length);
    expect(new Set(EXAMPLE_CARDS.map((c) => c.element)).size).toBe(ELEMENTS.length);
    expect(new Set(EXAMPLE_CARDS.map((c) => c.rarity)).size).toBe(RARITIES.length);
  });
});

describe('campo de batalha de exemplo (REG-08)', () => {
  const ids = new Set(EXAMPLE_CARDS.map((c) => c.id));
  const byId = new Map(EXAMPLE_CARDS.map((c) => [c.id, c]));

  for (const side of [EXAMPLE_BOARD.player, EXAMPLE_BOARD.opponent]) {
    it(`${side.name}: 5 espaços de Agentes/Criaturas e 5 de suporte`, () => {
      expect(side.units).toHaveLength(SLOTS_PER_ROW);
      expect(side.supports).toHaveLength(SLOTS_PER_ROW);
    });

    it(`${side.name}: unidades só nos espaços de unidade e suportes só nos de suporte`, () => {
      for (const id of side.units) if (id) expect(isUnit(byId.get(id)!)).toBe(true);
      for (const id of side.supports) if (id) expect(isUnit(byId.get(id)!)).toBe(false);
    });

    it(`${side.name}: todas as cartas citadas existem`, () => {
      for (const id of [...side.units, ...side.supports, ...side.discard, ...side.banished]) if (id) expect(ids.has(id)).toBe(true);
    });
  }
});
