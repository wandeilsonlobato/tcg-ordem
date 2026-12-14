import type { Category, Element, Rarity } from './types';

/** Rótulos de interface em português (os identificadores de código ficam em inglês — ARQ-13). */

export const ELEMENT_LABEL: Record<Element, string> = {
  sangue: 'Sangue',
  morte: 'Morte',
  conhecimento: 'Conhecimento',
  energia: 'Energia',
  medo: 'Medo',
};

export const CATEGORY_LABEL: Record<Category, string> = {
  agent: 'Agente',
  creature: 'Criatura',
  ritual: 'Ritual',
  equipment: 'Equipamento',
  event: 'Evento',
};

export const CATEGORY_PLURAL: Record<Category, string> = {
  agent: 'Agentes',
  creature: 'Criaturas',
  ritual: 'Rituais',
  equipment: 'Equipamentos',
  event: 'Eventos',
};

export const RARITY_LABEL: Record<Rarity, string> = {
  comum: 'Comum',
  incomum: 'Incomum',
  rara: 'Rara',
  epica: 'Épica',
  lendaria: 'Lendária',
};

export const RARITY_RANK: Record<Rarity, number> = {
  comum: 1,
  incomum: 2,
  rara: 3,
  epica: 4,
  lendaria: 5,
};

export function cardCode(collection: string, number: number, total?: number): string {
  const n = String(number).padStart(3, '0');
  return total ? `${collection}-${n}/${String(total).padStart(3, '0')}` : `${collection}-${n}`;
}
