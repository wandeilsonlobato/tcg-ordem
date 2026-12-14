import s from './PlaceholderScreen.module.css';
import { Button, SectionLabel } from '../../components/ui/ui';
import { SCREEN_TITLE, type ScreenId } from '../../components/shell/navigation';

const NOTES: Partial<Record<ScreenId, string>> = {
  pacotes: 'Apresentação do pacote, abertura, revelação carta a carta, efeitos por raridade e registro na coleção.',
  decks: 'Montagem de decks a partir da coleção. Depende das regras de construção (REG-04).',
  arquivo: 'Arquivo paranormal com registros e conteúdo narrativo.',
  mercado: 'Tela futura. Nenhuma economia ou mercado real nesta etapa.',
  perfil: 'Perfil do agente e configurações, incluindo preferências de movimento.',
};

/** Telas da Entrega 2: só a estrutura de navegação existe nesta etapa (ROADMAP, Fase 3A). */
export function PlaceholderScreen({ screen, onNavigate }: { screen: ScreenId; onNavigate: (s: ScreenId) => void }) {
  return (
    <div className={s.page}>
      <div className={s.box}>
        <SectionLabel>{screen === 'mercado' ? 'Ideia futura' : 'Entrega 2 · aguardando aprovação'}</SectionLabel>
        <h1 className={s.title}>{SCREEN_TITLE[screen]}</h1>
        <p className={s.text}>{NOTES[screen]}</p>
        <Button variant="ghost" onClick={() => onNavigate('central')}>
          Voltar à Central
        </Button>
      </div>
    </div>
  );
}
