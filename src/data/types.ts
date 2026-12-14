/**
 * Modelo de dados das cartas.
 * Reflete apenas decisões aprovadas (GDD-04, GDD-06, GDD-10, REG-09, REG-11, REG-21, REG-22).
 * Funcionamento das regras NÃO está aqui: ver docs/REGRAS.md (GDD-12).
 */

export const ELEMENTS = ['sangue', 'morte', 'conhecimento', 'energia', 'medo'] as const;
export type Element = (typeof ELEMENTS)[number];

export const RARITIES = ['comum', 'incomum', 'rara', 'epica', 'lendaria'] as const;
export type Rarity = (typeof RARITIES)[number];

export const UNIT_CATEGORIES = ['agent', 'creature'] as const;
export const SUPPORT_CATEGORIES = ['ritual', 'equipment', 'event'] as const;
export const CATEGORIES = [...UNIT_CATEGORIES, ...SUPPORT_CATEGORIES] as const;

export type UnitCategory = (typeof UNIT_CATEGORIES)[number];
export type SupportCategory = (typeof SUPPORT_CATEGORIES)[number];
export type Category = UnitCategory | SupportCategory;

/** Texto exibido na caixa de efeitos. Sem semântica de regra no protótipo. */
export interface CardEffectText {
  label?: string;
  text: string;
}

interface CardBase {
  /** Identificador estável, ex.: "PRT-001". */
  id: string;
  /** Código da coleção, ex.: "PRT" (protótipo). */
  collection: string;
  /** Número dentro da coleção. */
  number: number;
  name: string;
  element: Element;
  rarity: Rarity;
  /** Caminho da ilustração relativo a assets/illustrations (arquivo independente, sem texto). */
  artwork: string;
  effects: CardEffectText[];
  narrative?: string;
  artistCredit?: string;
  /** true = dado de exemplo, não oficial. Exibido na carta. */
  isExample: boolean;
}

/** Agentes e Criaturas: exibem ATK e DEF (REG-11). */
export interface UnitCard extends CardBase {
  category: UnitCategory;
  stats: { atk: number; def: number };
}

/** Rituais, Equipamentos e Eventos: suportes, sem ATK/DEF (REG-10, REG-11). */
export interface SupportCard extends CardBase {
  category: SupportCategory;
  stats?: never;
}

export type Card = UnitCard | SupportCard;

export function isUnit(card: Card): card is UnitCard {
  return (UNIT_CATEGORIES as readonly string[]).includes(card.category);
}
