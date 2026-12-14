import type { Category } from '../../data/types';

/** Ícones de categoria — desenhos originais (IV-05, em avaliação). */
const PATHS: Record<Category, React.ReactNode> = {
  // Agente: credencial com retrato
  agent: (
    <>
      <rect x="4" y="3" width="16" height="18" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7.5 17.5c1-2.2 2.6-3.2 4.5-3.2s3.5 1 4.5 3.2" />
    </>
  ),
  // Criatura: três marcas de garra
  creature: (
    <>
      <path d="M6 20C7 14 8.5 8 12 3" />
      <path d="M11 21c.8-5 2.3-9.5 6-14" />
      <path d="M16 21c.6-3 1.6-5.5 4-8" />
    </>
  ),
  // Ritual: círculo de contenção com triângulo invertido
  ritual: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M6.5 8.5h11L12 18.5Z" />
    </>
  ),
  // Equipamento: retícula de mira
  equipment: (
    <>
      <circle cx="12" cy="12" r="6" />
      <path d="M12 2v6M12 16v6M2 12h6M16 12h6" />
    </>
  ),
  // Evento: relatório de ocorrência com dobra
  event: (
    <>
      <path d="M5 3h10l4 4v14H5Z" />
      <path d="M15 3v4h4M8.5 12h7M8.5 16h5" />
    </>
  ),
};

interface Props {
  category: Category;
  size?: number | string;
  className?: string;
}

export function CategorySymbol({ category, size = 20, className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
    >
      {PATHS[category]}
    </svg>
  );
}
