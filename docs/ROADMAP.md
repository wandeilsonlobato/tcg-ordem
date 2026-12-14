# ROADMAP

**Propósito:** organizar as etapas do desenvolvimento, prioridades, entregáveis e objetivos de cada fase.
**Área:** Gestão · **Dono:** diretor (com apoio das IAs) · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> A **Fase 0 está concluída** e a **Fase 3A (protótipo visual)** está autorizada. As demais fases continuam como **proposta de sequência** (`RM-02`, `[EM AVALIAÇÃO]`).
> Nenhuma fase começa sem aprovação expressa do diretor.

---

## Visão geral

| Fase | Nome | Áreas principais | Status |
|---|---|---|---|
| 0 | Fundação documental | Processo | **Concluída** — aprovada em 2026-12-14 |
| 3A | Design system e protótipo visual | Arte, engenharia | **Em andamento** `[APROVADO]` |
| 1 | Conceito e enquadramento | Design, gestão | `[EM AVALIAÇÃO]` |
| 2 | Regras v0 e protótipo em papel | Design | `[EM AVALIAÇÃO]` |
| 3 | Identidade visual e anatomia da carta | Arte | `[EM AVALIAÇÃO]` |
| 4 | Modelo de dados e arquitetura | Engenharia | `[EM AVALIAÇÃO]` |
| 5 | Protótipo digital | Engenharia | `[EM AVALIAÇÃO]` |
| 6 | Primeira coleção | Design, arte, engenharia | `[EM AVALIAÇÃO]` |
| 7 | Produção física e lançamento digital | Todas | `[EM AVALIAÇÃO]` |

Fases 2 e 3 podem correr em paralelo depois da Fase 1. A Fase 4 pode começar em paralelo à Fase 2, mas só fecha depois das regras v0.

---

## Fase 0 — Fundação documental

- **Objetivo:** estrutura do repositório e documentação base, sem desenvolvimento.
- **Entregáveis:** estrutura de pastas; `CLAUDE.md`; `README.md`; os seis documentos de `docs/`.
- **Responsável:** Claude Code (redação), diretor (aprovação).

| Etapa | Descrição | Status |
|---|---|---|
| 1. Planejamento | Escopo e entregáveis definidos pelo diretor (Prompt 01) | `[APROVADO]` — 2026-12-14 |
| 2. Execução | Entregáveis produzidos e enviados para https://github.com/wandeilsonlobato/tcg-ordem; ajustes pós-revisão (Prompt 02) | Concluída |
| 3. Revisão e aprovação final | Diretor revisa a documentação final e a aprova expressamente | `[APROVADO]` — 2026-12-14 |

- **Critério de conclusão:** a Fase 0 só é considerada concluída quando o diretor **aprovar expressamente** a documentação final. Entregar os arquivos ou enviá-los ao GitHub não conclui a fase.
- **Concluída em 2026-12-14** por aprovação expressa do diretor.

## Fase 3A — Design system e protótipo visual `[APROVADO]`

Antecipada por decisão do diretor (2026-12-14), antes das Fases 1 e 2. Usa dados de exemplo e não implementa regras.

- **Objetivo:** identidade visual aplicada, design system centralizado e componentes de carta reutilizáveis, com protótipos das telas principais.
- **Base:** briefing "Direção de arte e design system" do ChatGPT (ver `IDENTIDADE-VISUAL.md` e `DIRECAO-ARTISTICA.md`).
- **Tecnologia:** React + TypeScript + Vite (ARQ-03).
- **Fora do escopo:** regras de jogo, economia e mercado reais.

| Entrega | Conteúdo | Status |
|---|---|---|
| 1 | Design system, componentes de carta, carta de demonstração e telas **Central da Ordem, Coleção, Inspeção de Carta e Campo de Batalha** | Em andamento |
| 2 | Abertura de pacotes, Construção de decks, Arquivo paranormal, Mercado futuro, Perfil e configurações | Só após o diretor aprovar a Entrega 1 |

- **Critério de conclusão:** diretor aprova expressamente as duas entregas.

## Fase 1 — Conceito e enquadramento

- **Objetivo:** decisões que bloqueiam todo o resto.
- **Entregáveis:** enquadramento de PI (GDD-02); pilares (GDD-03); público e experiência (GDD-05); tom (GDD-08); categorias de carta confirmadas (GDD-04); modelo de negócio inicial (GDD-09).
- **Responsável:** ChatGPT (propostas), diretor (aprovação).
- **Critério de saída:** itens acima marcados `[APROVADO]` no GDD.

## Fase 2 — Regras v0 e protótipo em papel

- **Objetivo:** primeira versão jogável das regras, testada sem tecnologia.
- **Entregáveis:** tópicos essenciais de `REGRAS.md` (REG-01 a REG-14) aprovados; conjunto de cartas de teste marcadas como `EXEMPLO — NÃO OFICIAL`; relatório de partidas de teste.
- **Responsável:** ChatGPT (design), diretor (teste e aprovação).
- **Critério de saída:** regras v0 aprovadas.

## Fase 3 — Identidade visual e anatomia da carta

- **Objetivo:** sistema visual e layout da carta.
- **Entregáveis:** direção de arte (ART-02, ART-03); logotipo, paleta, tipografia, símbolos; moldura e verso da carta.
- **Responsável:** ChatGPT (direção), diretor (aprovação).
- **Critério de saída:** IV-02 a IV-07 e ART-04 aprovados.

## Fase 4 — Modelo de dados e arquitetura

- **Objetivo:** definir tecnicamente como as cartas e o jogo serão representados.
- **Entregáveis:** formato dos arquivos de carta (ARQ-04); escolha de tecnologias com justificativa (ARQ-02, ARQ-03); convenções de código; repositório configurado.
- **Responsável:** Claude Code (proposta), diretor (aprovação).
- **Critério de saída:** decisões ARQ aprovadas; nenhuma dependência instalada antes disso.

## Fase 5 — Protótipo digital

- **Objetivo:** validar regras v0 em código.
- **Entregáveis:** motor de regras com testes; interface mínima para partida de teste; gerador de visualização de cartas a partir dos dados.
- **Responsável:** Claude Code.
- **Critério de saída:** partida completa jogável no protótipo, com testes cobrindo as regras aprovadas.

## Fase 6 — Primeira coleção

- **Objetivo:** primeira coleção oficial.
- **Entregáveis:** lista de cartas aprovadas em `cards/`; ilustrações com licença registrada; balanceamento testado.
- **Critério de saída:** coleção aprovada pelo diretor.

## Fase 7 — Produção física e lançamento digital

- **Objetivo:** levar o jogo às pessoas.
- **Entregáveis:** arquivos de impressão; fornecedor gráfico; plataforma digital publicada.
- **Dependências:** GDD-02 (PI) e GDD-09 (modelo de negócio) resolvidos.

---

## Prioridades atuais

1. Fase 3A — Entrega 1 do protótipo visual.
2. Trazer ao repositório as regras detalhadas já aprovadas (GDD-12).
3. Resolver **GDD-02 — propriedade intelectual**: é a decisão de maior impacto.
4. Definir pilares (Fase 1).

---

## Registro de decisões

### Aprovadas
- **RM-01** `[APROVADO]` Planejamento da Fase 0 como etapa atual; nenhuma implementação antes de aprovação. — 2026-12-14, diretor.
- **RM-08** `[APROVADO]` A Fase 0 só é concluída com aprovação expressa do diretor sobre a documentação final. — 2026-12-14, diretor (Prompt 02).
- **RM-09** `[APROVADO]` Fase 0 concluída. — 2026-12-14, diretor.
- **RM-10** `[APROVADO]` Fase 3A (design system e protótipo visual) antecipada, em duas entregas. — 2026-12-14, diretor.

### Em avaliação
- **RM-02** `[EM AVALIAÇÃO]` Sequência de fases 1 a 7 — proposta do Claude Code.
- **RM-03** `[EM AVALIAÇÃO]` Prototipagem em papel antes do protótipo digital.

### Pendentes
- **RM-04** `[PENDENTE]` Prazos ou metas de tempo por fase.
- **RM-05** `[PENDENTE]` Ferramenta de acompanhamento de tarefas (GitHub Issues/Projects ou outra).

### Ideias futuras
- **RM-06** `[IDEIA FUTURA]` Expansões periódicas após a primeira coleção.
- **RM-07** `[IDEIA FUTURA]` Cena competitiva/organizada.
