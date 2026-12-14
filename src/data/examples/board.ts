/**
 * ⚠️ EXEMPLO — NÃO OFICIAL.
 * Estado estático de uma partida, só para desenhar o campo de batalha (Fase 3A).
 * Zonas conforme REG-08 (aprovado). Nenhuma regra é executada: valores e eventos são ilustrativos.
 */

export const SLOTS_PER_ROW = 5; // REG-08: 5 espaços de Agentes/Criaturas e 5 de suporte por jogador

export interface PlayerSide {
  name: string;
  code: string;
  lifePoints: number;
  deck: number;
  discard: string[];
  banished: string[];
  handCount: number;
  units: (string | null)[];
  supports: (string | null)[];
}

export interface HistoryEntry {
  turn: number;
  actor: 'player' | 'opponent' | 'system';
  text: string;
}

export interface PendingEffect {
  sourceId: string;
  text: string;
}

export interface ExampleBoard {
  turn: number;
  active: 'player' | 'opponent';
  player: PlayerSide & { hand: string[] };
  opponent: PlayerSide;
  history: HistoryEntry[];
  resolution: PendingEffect[];
}

export const EXAMPLE_BOARD: ExampleBoard = {
  turn: 4,
  active: 'player',
  player: {
    name: 'Você',
    code: 'AG-0000',
    lifePoints: 20,
    deck: 27,
    discard: ['PRT-026', 'PRT-018'],
    banished: ['PRT-012'],
    handCount: 4,
    hand: ['PRT-004', 'PRT-015', 'PRT-021', 'PRT-029'],
    units: ['PRT-001', null, 'PRT-002', null, null],
    supports: ['PRT-018', null, null, null, null],
  },
  opponent: {
    name: 'Oponente',
    code: 'AG-4471',
    lifePoints: 17,
    deck: 25,
    discard: ['PRT-023'],
    banished: [],
    handCount: 5,
    units: [null, 'PRT-009', null, 'PRT-007', null],
    supports: [null, null, 'PRT-015', null, null],
  },
  history: [
    { turn: 4, actor: 'system', text: 'Turno 4 iniciado.' },
    { turn: 3, actor: 'opponent', text: 'Oponente posicionou O Visitante da Ala 9.' },
    { turn: 3, actor: 'opponent', text: 'Oponente ativou Selo de Contenção.' },
    { turn: 2, actor: 'player', text: 'Você posicionou Marina Okafor, Perita.' },
    { turn: 2, actor: 'player', text: 'Você equipou Lanterna de Campo Mk II.' },
    { turn: 1, actor: 'player', text: 'Você posicionou Helena Vasques.' },
  ],
  resolution: [
    { sourceId: 'PRT-015', text: 'Efeito de exemplo aguardando resolução.' },
    { sourceId: 'PRT-001', text: 'Resposta de exemplo na fila.' },
  ],
};
