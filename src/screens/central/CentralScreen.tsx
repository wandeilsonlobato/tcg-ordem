import s from './CentralScreen.module.css';
import { Card } from '../../components/card/Card';
import { Button, Panel, PrototypeNotice, SectionLabel, Stamp } from '../../components/ui/ui';
import { EXAMPLE_CARDS, EXAMPLE_COLLECTION, findExampleCard } from '../../data/examples/cards';
import { ELEMENTS } from '../../data/types';
import { CATEGORY_LABEL, ELEMENT_LABEL, RARITY_LABEL, cardCode } from '../../data/labels';
import { ElementSymbol } from '../../design-system/symbols/ElementSymbol';
import type { ScreenId } from '../../components/shell/navigation';

interface Props {
  onNavigate: (screen: ScreenId, param?: string) => void;
}

const FEATURED_ID = 'PRT-007';
const RECENT_IDS = ['PRT-009', 'PRT-001', 'PRT-015', 'PRT-021'];

const LOG = [
  { time: '23:41', text: 'Sincronização do arquivo concluída.' },
  { time: '23:38', text: 'Quatro registros adicionados à coleção.' },
  { time: '22:05', text: 'Sessão de campo encerrada.' },
  { time: '19:12', text: 'Acesso autorizado · terminal 07.' },
];

export function CentralScreen({ onNavigate }: Props) {
  const featured = findExampleCard(FEATURED_ID)!;
  const owned = EXAMPLE_CARDS.length;

  return (
    <div className={s.page}>
      <section className={s.hero} data-element={featured.element}>
        <div className={s.heroText}>
          <SectionLabel index="00">Central da Ordem</SectionLabel>
          <h1 className={s.title}>
            Bem-vindo de volta,
            <br />
            agente.
          </h1>
          <p className={s.lede}>O arquivo foi atualizado desde o seu último acesso. Um novo registro de nível máximo aguarda inspeção.</p>

          <div className={s.dossier}>
            <div className={s.dossierHead}>
              <span className={s.dossierLabel}>Arquivo em destaque</span>
              <Stamp>Confidencial</Stamp>
            </div>
            <p className={s.dossierName}>{featured.name}</p>
            <dl className={s.dossierMeta}>
              <div>
                <dt>Registro</dt>
                <dd>{cardCode(featured.collection, featured.number, EXAMPLE_COLLECTION.total)}</dd>
              </div>
              <div>
                <dt>Categoria</dt>
                <dd>{CATEGORY_LABEL[featured.category]}</dd>
              </div>
              <div>
                <dt>Elemento</dt>
                <dd>{ELEMENT_LABEL[featured.element]}</dd>
              </div>
              <div>
                <dt>Raridade</dt>
                <dd>{RARITY_LABEL[featured.rarity]}</dd>
              </div>
            </dl>
          </div>

          <div className={s.actions}>
            <Button onClick={() => onNavigate('inspecao', featured.id)}>Inspecionar registro</Button>
            <Button variant="ghost" onClick={() => onNavigate('campo')}>
              Entrar em campo
            </Button>
          </div>
        </div>

        <div className={s.heroCard}>
          <div className={s.heroGlow} aria-hidden="true" />
          <Card card={featured} interactive collectionTotal={EXAMPLE_COLLECTION.total} className={s.featuredCard} />
        </div>
      </section>

      <div className={s.grid}>
        <Panel title="Coleção" code={`${EXAMPLE_COLLECTION.code} · ${EXAMPLE_COLLECTION.name}`} className={s.progress}>
          <div className={s.progressBody}>
            <p className={s.progressCount}>
              <strong>{owned}</strong>
              <span>/ {EXAMPLE_COLLECTION.total} registros</span>
            </p>
            <div className={s.progressBar} role="progressbar" aria-valuemin={0} aria-valuemax={EXAMPLE_COLLECTION.total} aria-valuenow={owned}>
              <span style={{ width: `${(owned / EXAMPLE_COLLECTION.total) * 100}%` }} />
            </div>
            <ul className={s.elementList}>
              {ELEMENTS.map((el) => {
                const n = EXAMPLE_CARDS.filter((c) => c.element === el).length;
                return (
                  <li key={el} data-element={el} className={s.elementRow}>
                    <ElementSymbol element={el} size={16} />
                    <span>{ELEMENT_LABEL[el]}</span>
                    <span className={s.elementBar}>
                      <span style={{ width: `${(n / owned) * 100}%` }} />
                    </span>
                    <span className={s.elementCount}>{n}</span>
                  </li>
                );
              })}
            </ul>
            <Button variant="ghost" onClick={() => onNavigate('colecao')}>
              Abrir coleção
            </Button>
          </div>
        </Panel>

        <Panel title="Últimos registros" code="ATUALIZADO 23:38" className={s.recent}>
          <ul className={s.recentList}>
            {RECENT_IDS.map((id) => {
              const card = findExampleCard(id)!;
              return (
                <li key={id}>
                  <button type="button" className={s.recentItem} onClick={() => onNavigate('inspecao', id)}>
                    <Card card={card} variant="compact" />
                    <span className={s.recentName}>{card.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title="Diário de operações" code="TERMINAL 07" className={s.log}>
          <ol className={s.logList}>
            {LOG.map((l) => (
              <li key={l.time}>
                <time>{l.time}</time>
                <span>{l.text}</span>
              </li>
            ))}
          </ol>
          <div className={s.next}>
            <span className={s.nextLabel}>Próxima entrega</span>
            <span>Abertura de pacotes · Construção de decks · Arquivo paranormal</span>
          </div>
        </Panel>
      </div>

      <PrototypeNotice>Cartas, números e textos desta tela são exemplos visuais, sem valor de regra.</PrototypeNotice>
    </div>
  );
}
