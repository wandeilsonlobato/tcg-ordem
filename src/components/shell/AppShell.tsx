import { useEffect, useState, type ReactNode } from 'react';
import s from './AppShell.module.css';
import { NAV_ITEMS, SCREEN_TITLE, type NavItem, type ScreenId } from './navigation';

interface Props {
  active: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  children: ReactNode;
}

const MOBILE_PRIMARY: ScreenId[] = ['central', 'colecao', 'campo', 'pacotes'];

function NavIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function NavButton({ item, current, onNavigate }: { item: NavItem; current: boolean; onNavigate: (id: ScreenId) => void }) {
  return (
    <button
      type="button"
      className={s.navItem}
      aria-current={current ? 'page' : undefined}
      data-delivery={item.delivery}
      onClick={() => onNavigate(item.id)}
    >
      <NavIcon d={item.icon} />
      <span className={s.navLabel}>{item.label}</span>
      {item.delivery === 2 && <span className={s.navLock}>{item.id === 'mercado' ? 'Futuro' : 'E2'}</span>}
    </button>
  );
}

/** Estrutura de navegação: trilho lateral no desktop, barra inferior no celular. */
export function AppShell({ active, onNavigate, children }: Props) {
  const [moreOpen, setMoreOpen] = useState(false);
  const navActive: ScreenId = active === 'inspecao' ? 'colecao' : active;

  useEffect(() => {
    setMoreOpen(false);
    document.title = `${SCREEN_TITLE[active]} — ORDEM TCG`;
  }, [active]);

  return (
    <div className={s.shell}>
      <a className={s.skip} href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className={s.topbar}>
        <button type="button" className={s.wordmark} onClick={() => onNavigate('central')} aria-label="ORDEM TCG — Central">
          <span className={s.wordmarkMain}>Ordem</span>
          <span className={s.wordmarkSub}>TCG</span>
        </button>
        <p className={s.breadcrumb}>
          <span>SISTEMA DA ORDEM</span>
          <span aria-hidden="true">/</span>
          <span className={s.breadcrumbCurrent}>{SCREEN_TITLE[active]}</span>
        </p>
        <div className={s.agent}>
          <span className={s.agentStatus} aria-hidden="true" />
          <span className={s.agentId}>AG-0000 · Protótipo</span>
        </div>
      </header>

      <nav className={s.rail} aria-label="Navegação principal">
        {NAV_ITEMS.map((item) => (
          <NavButton key={item.id} item={item} current={navActive === item.id} onNavigate={onNavigate} />
        ))}
      </nav>

      <main id="conteudo" className={s.content} key={active}>
        {children}
      </main>

      <nav className={s.tabbar} aria-label="Navegação principal">
        {NAV_ITEMS.filter((i) => MOBILE_PRIMARY.includes(i.id)).map((item) => (
          <NavButton key={item.id} item={item} current={navActive === item.id} onNavigate={onNavigate} />
        ))}
        <button
          type="button"
          className={s.navItem}
          aria-expanded={moreOpen}
          aria-current={!MOBILE_PRIMARY.includes(navActive) ? 'page' : undefined}
          onClick={() => setMoreOpen((v) => !v)}
        >
          <NavIcon d="M5 12h.01M12 12h.01M19 12h.01" />
          <span className={s.navLabel}>Mais</span>
        </button>
        {moreOpen && (
          <div className={s.moreSheet}>
            {NAV_ITEMS.filter((i) => !MOBILE_PRIMARY.includes(i.id)).map((item) => (
              <NavButton key={item.id} item={item} current={navActive === item.id} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
