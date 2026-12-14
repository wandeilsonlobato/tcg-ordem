import s from './CardBack.module.css';

/** Verso da carta — provisório (IV-07 pendente). Usado na mão do oponente e nas pilhas. */
export function CardBack({ className }: { className?: string }) {
  return (
    <div className={[s.back, className].filter(Boolean).join(' ')} aria-hidden="true">
      <span className={s.mark}>O</span>
    </div>
  );
}
