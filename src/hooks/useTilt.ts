import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Inclinação 3D e posição do reflexo para a inspeção de cartas (ART-11, nível "inspeção").
 * Só escreve variáveis CSS no elemento: não re-renderiza o React e não toca em dados do jogo.
 * Com movimento reduzido, não inclina; o reflexo acompanha o ponteiro sem rotação.
 */
export function useTilt(ref: RefObject<HTMLElement | null>, enabled: boolean, maxDeg = 14) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;

    const set = (px: number, py: number, active: boolean) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--pointer-x', `${px * 100}%`);
        el.style.setProperty('--pointer-y', `${py * 100}%`);
        el.style.setProperty('--foil-active', active ? '1' : '0.3');
        if (!reduced) {
          el.style.setProperty('--tilt-x', `${(0.5 - py) * maxDeg}deg`);
          el.style.setProperty('--tilt-y', `${(px - 0.5) * maxDeg}deg`);
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      el.dataset.tilting = 'true';
      set(px, py, true);
    };
    const onLeave = () => {
      delete el.dataset.tilting;
      set(0.5, 0.5, false);
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, enabled, reduced, maxDeg]);
}
