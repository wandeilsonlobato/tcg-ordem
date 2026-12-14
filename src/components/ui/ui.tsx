import type { ButtonHTMLAttributes, ReactNode } from 'react';
import s from './ui.module.css';

/** Botão. primary: ação principal; ghost: secundária. */
export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }) {
  return <button className={[s.button, className].filter(Boolean).join(' ')} data-variant={variant} {...props} />;
}

/** Rótulo de seção em estilo de arquivo: "01 // COLEÇÃO". */
export function SectionLabel({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className={s.sectionLabel}>
      {index && <span className={s.sectionIndex}>{index} //</span>}
      {children}
    </p>
  );
}

/** Painel com cabeçalho técnico. */
export function Panel({
  title,
  code,
  children,
  className,
}: {
  title?: ReactNode;
  code?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={[s.panel, className].filter(Boolean).join(' ')}>
      {(title || code) && (
        <header className={s.panelHeader}>
          {title && <h2 className={s.panelTitle}>{title}</h2>}
          {code && <span className={s.panelCode}>{code}</span>}
        </header>
      )}
      {children}
    </section>
  );
}

/** Carimbo de documento (ex.: CONFIDENCIAL). */
export function Stamp({ children }: { children: ReactNode }) {
  return <span className={s.stamp}>{children}</span>;
}

/** Faixa de aviso para conteúdo de exemplo/protótipo. */
export function PrototypeNotice({ children }: { children: ReactNode }) {
  return (
    <p className={s.notice} role="note">
      <span className={s.noticeTag}>Protótipo</span>
      {children}
    </p>
  );
}
