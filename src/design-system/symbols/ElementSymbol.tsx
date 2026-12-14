import type { Element } from '../../data/types';
import { ELEMENT_LABEL } from '../../data/labels';

/**
 * Símbolos de elemento — desenhos originais do ORDEM TCG (IV-05, em avaliação).
 * Geometria própria; não reproduz sigilos ou símbolos oficiais do universo de inspiração.
 */
const PATHS: Record<Element, React.ReactNode> = {
  // Sangue: gota facetada com corte horizontal
  sangue: (
    <>
      <path d="M12 2.5 18.2 13a6.2 6.2 0 1 1-12.4 0Z" />
      <path d="M8 14.5h8" />
    </>
  ),
  // Morte: anel interrompido atravessado por um eixo
  morte: (
    <>
      <path d="M8.2 4.4A8 8 0 1 0 15.8 4.4" />
      <path d="M12 2v12" />
      <circle cx="12" cy="17" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  // Conhecimento: losango-lente com ponto central e linha de leitura
  conhecimento: (
    <>
      <path d="M12 3 21 12 12 21 3 12Z" />
      <path d="M6.5 12h11" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </>
  ),
  // Energia: descarga em três degraus dentro de colchetes
  energia: (
    <>
      <path d="M13.5 3 8 12h5l-2.5 9 6-10.5h-5L15 3" />
      <path d="M5 5H3.5v14H5M19 5h1.5v14H19" />
    </>
  ),
  // Medo: quadrado partido por uma fissura deslocada
  medo: (
    <>
      <path d="M4 4h9l-2 5 3 3-2 8H4Z" />
      <path d="M15.5 4H20v16h-6.5l2-8-3-3Z" />
    </>
  ),
};

interface Props {
  element: Element;
  size?: number | string;
  title?: boolean;
  className?: string;
}

export function ElementSymbol({ element, size = 24, title = false, className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ? ELEMENT_LABEL[element] : undefined}
    >
      {PATHS[element]}
    </svg>
  );
}
