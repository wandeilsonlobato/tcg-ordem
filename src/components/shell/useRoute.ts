import { useCallback, useSyncExternalStore } from 'react';
import type { ScreenId } from './navigation';

/**
 * Navegação por hash (#/colecao, #/inspecao/PRT-001), sem dependência de roteador.
 * Numa migração para Next.js, este hook é substituído pelo roteamento do framework.
 */
export interface Route {
  screen: ScreenId;
  param?: string;
}

const SCREENS: ScreenId[] = ['central', 'colecao', 'inspecao', 'pacotes', 'decks', 'campo', 'arquivo', 'mercado', 'perfil'];

function parse(hash: string): Route {
  const [screen, param] = hash.replace(/^#\/?/, '').split('/');
  return SCREENS.includes(screen as ScreenId)
    ? { screen: screen as ScreenId, param: param ? decodeURIComponent(param) : undefined }
    : { screen: 'central' };
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '');
  const route = parse(hash);
  const navigate = useCallback((screen: ScreenId, param?: string) => {
    window.location.hash = param ? `/${screen}/${encodeURIComponent(param)}` : `/${screen}`;
  }, []);
  return { route, navigate };
}
