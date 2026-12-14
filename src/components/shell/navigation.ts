/** Telas do produto (briefing de 2026-12-14). Entrega 1 = disponível no protótipo. */
export type ScreenId =
  | 'central'
  | 'colecao'
  | 'inspecao'
  | 'pacotes'
  | 'decks'
  | 'campo'
  | 'arquivo'
  | 'mercado'
  | 'perfil';

export interface NavItem {
  id: ScreenId;
  label: string;
  code: string;
  delivery: 1 | 2;
  icon: string; // caminho SVG 24x24
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'central', label: 'Central', code: 'C-01', delivery: 1, icon: 'M3 11 12 4l9 7M5 10v10h5v-6h4v6h5V10' },
  { id: 'colecao', label: 'Coleção', code: 'C-02', delivery: 1, icon: 'M4 6h11v14H4ZM8 3h12v14' },
  { id: 'pacotes', label: 'Pacotes', code: 'C-03', delivery: 2, icon: 'M5 7h14v13H5ZM5 7l2-4h10l2 4M10 11h4' },
  { id: 'decks', label: 'Decks', code: 'C-04', delivery: 2, icon: 'M6 4h12v16H6ZM9 8h6M9 12h6M9 16h3' },
  { id: 'campo', label: 'Campo', code: 'C-05', delivery: 1, icon: 'M3 5h18v14H3ZM3 12h18M8 5v14M16 5v14' },
  { id: 'arquivo', label: 'Arquivo', code: 'C-06', delivery: 2, icon: 'M4 5h16v4H4ZM5 9v11h14V9M10 13h4' },
  { id: 'mercado', label: 'Mercado', code: 'C-07', delivery: 2, icon: 'M4 9h16l-1 11H5ZM8 9V6a4 4 0 0 1 8 0v3' },
  { id: 'perfil', label: 'Perfil', code: 'C-08', delivery: 2, icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' },
];

export const SCREEN_TITLE: Record<ScreenId, string> = {
  central: 'Central da Ordem',
  colecao: 'Coleção',
  inspecao: 'Inspeção de carta',
  pacotes: 'Abertura de pacotes',
  decks: 'Construção de decks',
  campo: 'Campo de batalha',
  arquivo: 'Arquivo paranormal',
  mercado: 'Mercado',
  perfil: 'Perfil e configurações',
};
