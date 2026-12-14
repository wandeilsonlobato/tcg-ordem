import s from './BattlefieldScreen.module.css';
import { Card } from '../../components/card/Card';
import { CardBack } from '../../components/card/CardBack';
import { PrototypeNotice } from '../../components/ui/ui';
import { EXAMPLE_BOARD, type PlayerSide } from '../../data/examples/board';
import { findExampleCard } from '../../data/examples/cards';
import type { ScreenId } from '../../components/shell/navigation';

/*
 * Campo de batalha — apresentação apenas.
 * Lê um estado estático de exemplo; não há motor de regras (ARQ-01). Clicar em uma carta abre a inspeção.
 */

interface Props {
  onNavigate: (screen: ScreenId, param?: string) => void;
}

function Slot({ id, kind, onOpen }: { id: string | null; kind: 'unit' | 'support'; onOpen: (id: string) => void }) {
  const card = id ? findExampleCard(id) : undefined;
  return (
    <li className={s.slot} data-kind={kind} data-empty={!card || undefined}>
      {card ? (
        <button type="button" className={s.slotButton} onClick={() => onOpen(card.id)} aria-label={`Inspecionar ${card.name}`}>
          <Card card={card} variant="compact" />
        </button>
      ) : (
        <span className={s.slotLabel}>{kind === 'unit' ? 'Agente / Criatura' : 'Suporte'}</span>
      )}
    </li>
  );
}

function Row({ ids, kind, label, onOpen }: { ids: (string | null)[]; kind: 'unit' | 'support'; label: string; onOpen: (id: string) => void }) {
  return (
    <ol className={s.row} aria-label={label}>
      {ids.map((id, i) => (
        <Slot key={i} id={id} kind={kind} onOpen={onOpen} />
      ))}
    </ol>
  );
}

function Piles({ side, onOpen }: { side: PlayerSide; onOpen: (id: string) => void }) {
  const topDiscard = side.discard.at(-1);
  const topBanished = side.banished.at(-1);
  const pile = (label: string, count: number, top?: string, faceDown = false) => {
    const card = top ? findExampleCard(top) : undefined;
    return (
      <div className={s.pile}>
        <div className={s.pileCard}>
          {faceDown && count > 0 ? (
            <CardBack />
          ) : card ? (
            <button type="button" className={s.slotButton} onClick={() => onOpen(card.id)} aria-label={`${label}: ${card.name}`}>
              <Card card={card} variant="compact" />
            </button>
          ) : (
            <span className={s.pileEmpty} />
          )}
        </div>
        <span className={s.pileLabel}>
          {label} <strong>{count}</strong>
        </span>
      </div>
    );
  };
  return (
    <div className={s.piles}>
      {pile('Deck', side.deck, undefined, true)}
      {pile('Descarte', side.discard.length, topDiscard)}
      {pile('Banimento', side.banished.length, topBanished)}
    </div>
  );
}

function PlayerPlate({ side, active, position }: { side: PlayerSide; active: boolean; position: 'top' | 'bottom' }) {
  return (
    <div className={s.plate} data-position={position} data-active={active || undefined}>
      <div>
        <p className={s.plateName}>{side.name}</p>
        <p className={s.plateCode}>{side.code}</p>
      </div>
      <div className={s.life} aria-label={`Pontos de vida: ${side.lifePoints}`}>
        <span className={s.lifeLabel}>PV</span>
        <span className={s.lifeValue}>{side.lifePoints}</span>
      </div>
    </div>
  );
}

export function BattlefieldScreen({ onNavigate }: Props) {
  const b = EXAMPLE_BOARD;
  const open = (id: string) => onNavigate('inspecao', id);
  const current = b.resolution[0];
  const currentCard = current ? findExampleCard(current.sourceId) : undefined;

  return (
    <div className={s.page}>
      <div className={s.table}>
        {/* Oponente */}
        <div className={s.sideInfo} data-position="top">
          <PlayerPlate side={b.opponent} active={b.active === 'opponent'} position="top" />
          <Piles side={b.opponent} onOpen={open} />
        </div>

        <div className={s.board}>
          <div className={s.opponentHand} aria-label={`Mão do oponente: ${b.opponent.handCount} cartas`}>
            {Array.from({ length: b.opponent.handCount }, (_, i) => (
              <span key={i} className={s.handBack}>
                <CardBack />
              </span>
            ))}
          </div>

          <div className={s.half} data-side="opponent">
            <Row ids={b.opponent.supports} kind="support" label="Suportes do oponente" onOpen={open} />
            <Row ids={b.opponent.units} kind="unit" label="Agentes e criaturas do oponente" onOpen={open} />
          </div>

          <div className={s.divider}>
            <span className={s.turn}>
              <span className={s.turnNumber}>Turno {b.turn}</span>
              <span className={s.turnWho}>{b.active === 'player' ? 'Seu turno' : 'Turno do oponente'}</span>
            </span>
          </div>

          <div className={s.half} data-side="player">
            <Row ids={b.player.units} kind="unit" label="Seus agentes e criaturas" onOpen={open} />
            <Row ids={b.player.supports} kind="support" label="Seus suportes" onOpen={open} />
          </div>
        </div>

        {/* Jogador */}
        <div className={s.sideInfo} data-position="bottom">
          <Piles side={b.player} onOpen={open} />
          <PlayerPlate side={b.player} active={b.active === 'player'} position="bottom" />
        </div>

        {/* Painéis */}
        <aside className={s.panels}>
          <section className={s.panel} aria-labelledby="resolucao">
            <h2 id="resolucao" className={s.panelTitle}>
              Resolução de efeitos
            </h2>
            {current && currentCard ? (
              <div className={s.resolving} data-element={currentCard.element}>
                <div className={s.resolvingCard}>
                  <Card card={currentCard} variant="compact" />
                </div>
                <div className={s.resolvingText}>
                  <span className={s.resolvingTag}>Em resolução</span>
                  <p className={s.resolvingName}>{currentCard.name}</p>
                  <p className={s.resolvingDesc}>{current.text}</p>
                </div>
              </div>
            ) : (
              <p className={s.muted}>Nenhum efeito pendente.</p>
            )}
            {b.resolution.length > 1 && (
              <ol className={s.queue}>
                {b.resolution.slice(1).map((q, i) => (
                  <li key={i}>
                    <span>{i + 2}</span>
                    {findExampleCard(q.sourceId)?.name} — {q.text}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className={s.panel} aria-labelledby="historico">
            <h2 id="historico" className={s.panelTitle}>
              Histórico
            </h2>
            <ol className={s.history}>
              {b.history.map((h, i) => (
                <li key={i} data-actor={h.actor}>
                  <span className={s.historyTurn}>T{h.turn}</span>
                  {h.text}
                </li>
              ))}
            </ol>
          </section>
        </aside>

        {/* Mão */}
        <div className={s.hand} aria-label={`Sua mão: ${b.player.hand.length} cartas`}>
          {b.player.hand.map((id, i) => {
            const card = findExampleCard(id)!;
            const mid = (b.player.hand.length - 1) / 2;
            return (
              <button
                key={id}
                type="button"
                className={s.handCard}
                style={{ '--i': i - mid } as React.CSSProperties}
                onClick={() => open(id)}
                aria-label={`Inspecionar ${card.name}`}
              >
                <Card card={card} />
              </button>
            );
          })}
        </div>
      </div>

      <PrototypeNotice>Estado de partida estático, só visual. Nenhuma regra é executada; números e eventos são exemplos.</PrototypeNotice>
    </div>
  );
}
