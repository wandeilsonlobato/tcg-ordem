# GDD — Game Design Document

**Propósito:** registrar a proposta do jogo, pilares, categorias de cartas, experiência pretendida e decisões de design.
**Área:** Game design · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Este documento trata de **o que o jogo é e por quê**. Regras detalhadas ficam em `REGRAS.md`; arte em `DIRECAO-ARTISTICA.md` e `IDENTIDADE-VISUAL.md`; técnica em `ARQUITETURA.md`.
> Nada aqui é regra oficial sem o marcador `[APROVADO]`.

---

## 1. Visão do jogo

- **Nome de trabalho:** ORDEM TCG `[APROVADO]`
- **Gênero:** Trading Card Game (jogo de cartas colecionáveis) `[APROVADO]`
- **Inspiração temática:** universo de Ordem Paranormal `[APROVADO]` — forma de uso depende de GDD-02.
- **Formatos:** cartas físicas **e** plataforma digital `[APROVADO]`
- **Referência de organização e colecionabilidade:** Pokémon TCG `[APROVADO]`
- **Mecânicas e identidade visual:** próprias, não derivadas da referência `[APROVADO]`
- **Frase-resumo do jogo (pitch):** `[PENDENTE]`

## 2. Enquadramento de propriedade intelectual

O nível de ligação com o universo de inspiração afeta tudo: nomes, cartas, arte, distribuição e monetização.

Opções a avaliar (nenhuma escolhida):

| Opção | Descrição | Implicação principal |
|---|---|---|
| A | Projeto de fã, sem fins comerciais | Distribuição e venda restritas |
| B | Projeto licenciado pelos titulares | Exige negociação; permite uso oficial |
| C | Universo próprio, apenas inspirado no tom e no gênero | Liberdade comercial; sem nomes/elementos oficiais |

Status: **GDD-02** `[PENDENTE]`.

### O que a pendência bloqueia e o que ela não bloqueia

A pendência de GDD-02 **não impede** o desenvolvimento de:
- conceitos de jogo;
- mecânicas originais;
- protótipos abstratos;
- identidade visual própria.

Até a decisão ser tomada:
- **Não** utilizar personagens, artes, símbolos ou textos oficiais como conteúdo definitivo.
- **Não** criar cartas oficiais baseadas em personagens licenciados.
- **Permitido:** exemplos abstratos e elementos originais, desde que claramente identificados como experimentais.
- **Não** assumir que o projeto poderá ser comercializado utilizando propriedade intelectual de terceiros.

## 3. Pilares de design

Os pilares guiam todas as decisões de design. **Ainda não foram definidos.**

Perguntas para defini-los `[PENDENTE]`:
- Qual sentimento central o jogador deve ter numa partida?
- O foco é competição, narrativa, colecionismo ou um equilíbrio?
- Que aspectos do universo de inspiração (investigação, horror, ocultismo, trabalho em equipe…) devem aparecer na jogabilidade?
- O que o ORDEM TCG faz que outros TCGs não fazem?

## 4. Público e experiência pretendida

Tudo `[PENDENTE]`:

| Tópico | Pergunta |
|---|---|
| Público-alvo | Fãs do universo? Jogadores de TCG? Iniciantes? |
| Faixa etária | Classificação indicativa considerando o tema de horror |
| Número de jogadores | 1x1? Multijogador? Cooperativo? Solo? |
| Duração de partida | Tempo-alvo de uma partida |
| Complexidade | Entrada fácil vs. profundidade competitiva |
| Ambiente de jogo | Casual, competitivo organizado, ou ambos |

## 5. Categorias de cartas

As cinco categorias estão **aprovadas** (GDD-04). Origem: briefing de direção de arte do ChatGPT, trazido e aprovado pelo diretor em 2026-12-14.

| Categoria (pasta) | Nome | Exibe ATK/DEF | Status |
|---|---|---|---|
| `agents/` | Agentes | Sim | `[APROVADO]` |
| `creatures/` | Criaturas | Sim | `[APROVADO]` |
| `rituals/` | Rituais | Não (suporte) | `[APROVADO]` |
| `equipment/` | Equipamentos | Não (suporte) | `[APROVADO]` |
| `events/` | Eventos | Não (suporte) | `[APROVADO]` |

- Agentes e Criaturas exibem **ATK** e **DEF**; cartas de suporte não. `[APROVADO]`
- Cartas **não** têm pontos de vida (HP). `[APROVADO]`
- O funcionamento de cada categoria está em `REGRAS.md`.

Pendências relacionadas:
- Se Eventos ocupam um espaço de suporte no campo ou são usados e descartados. `[PENDENTE]` (REG-10)
- Se criaturas e agentes podem estar no mesmo deck ou pertencem a lados diferentes. `[PENDENTE]`

## 5A. Elementos

Cinco elementos `[APROVADO]` como parte do jogo: **Sangue, Morte, Conhecimento, Energia e Medo**.

- ⚠️ **Os nomes coincidem com os elementos oficiais do universo de Ordem Paranormal.** Pela regra da GDD-02, eles estão em uso como **experimentais** até a decisão de propriedade intelectual (decisão do diretor em 2026-12-14). Se a GDD-02 exigir universo próprio, os nomes precisarão ser trocados.
- Símbolos, texturas e tratamentos visuais de cada elemento são **originais** do ORDEM TCG (ver `IDENTIDADE-VISUAL.md`).
- O papel dos elementos nas regras está em `REGRAS.md` (REG-21).

## 6. Colecionabilidade

Referência de **organização**: Pokémon TCG (coleções, numeração dentro da coleção, símbolos de raridade e de coleção).

**Raridades** `[APROVADO]`: Comum, Incomum, Rara, Épica e Lendária. Tratamento visual em `IDENTIDADE-VISUAL.md`.

**Pacotes (boosters) digitais** `[APROVADO]` como parte da experiência, com a sequência de abertura descrita em `DIRECAO-ARTISTICA.md`. Conteúdo e probabilidades de cada pacote: `[PENDENTE]`.

**Mercado** `[IDEIA FUTURA]`: aparece na interface como tela futura; nenhuma economia ou mercado real nesta etapa.

Detalhes `[PENDENTE]`:

- Indicação da raridade na carta física.
- Estrutura de coleções/expansões e tamanho de cada uma.
- Numeração das cartas (ex.: número/total da coleção).
- Variantes (arte alternativa, acabamento especial).
- Produtos físicos (boosters, decks prontos, caixas).
- Relação entre coleção física e coleção digital (códigos de resgate? coleções separadas?).

## 7. Físico e digital

Tudo `[PENDENTE]`:

- As regras serão **idênticas** nos dois formatos, ou o digital terá variações?
- O jogo deve ser **jogável sem a plataforma digital** (somente cartas físicas)? Recomendação técnica (não aprovada): sim, para manter a fonte única de regras.
- Cartas exclusivas de um formato?

## 8. Tom e narrativa

- Tom geral (horror sério, horror com humor, investigação, ação) `[PENDENTE]`
- Presença de narrativa/lore nas cartas (texto de ambientação) `[PENDENTE]`
- Uso de personagens oficiais — depende de GDD-02 `[PENDENTE]`

---

## Registro de decisões

### Aprovadas
- **GDD-01** `[APROVADO]` Nome de trabalho ORDEM TCG; gênero TCG; inspiração em Ordem Paranormal; cartas físicas e plataforma digital; Pokémon TCG como referência de organização e colecionabilidade; mecânicas e identidade visual próprias. — 2026-12-14, diretor.
- **GDD-04** `[APROVADO]` Cinco categorias: Agentes e Criaturas (com ATK/DEF) e Rituais, Equipamentos e Eventos (suportes, sem ATK/DEF). Cartas sem HP. — 2026-12-14, diretor (briefing de arte do ChatGPT).
- **GDD-06** `[APROVADO]` (parcial) Cinco raridades: Comum, Incomum, Rara, Épica, Lendária. Estrutura de coleções continua pendente (GDD-06b). — 2026-12-14, diretor.
- **GDD-10** `[APROVADO]` Cinco elementos: Sangue, Morte, Conhecimento, Energia, Medo — **nomes experimentais** por causa da GDD-02. — 2026-12-14, diretor.
- **GDD-11** `[APROVADO]` Abertura de pacotes digitais como parte da experiência; mercado apenas como tela futura, sem economia real. — 2026-12-14, diretor.

### Em avaliação
- Nenhuma.

### Pendentes
- **GDD-12** `[PENDENTE]` **Regras detalhadas aprovadas em conversas anteriores** (funcionamento de ATK/DEF, posições de combate, turnos, efeitos, elementos, raridades, pontos de vida, espaços do campo e banimento). O diretor informou que já foram aprovadas, mas o texto ainda não foi trazido ao repositório. O Claude Code não tem acesso a essas conversas e não reconstruiu as regras. Ver `REGRAS.md`.
- **GDD-06b** `[PENDENTE]` Estrutura de coleções, numeração, conteúdo e probabilidades dos pacotes.
- **GDD-02** `[PENDENTE]` Enquadramento de propriedade intelectual (fã / licenciado / universo próprio). **Bloqueia** uso de nomes, personagens e elementos oficiais como conteúdo definitivo; **não bloqueia** conceitos, mecânicas originais, protótipos abstratos e identidade visual própria (ver seção 2).
- **GDD-03** `[PENDENTE]` Pilares de design.
- **GDD-05** `[PENDENTE]` Público-alvo, faixa etária, número de jogadores e duração de partida.
- **GDD-07** `[PENDENTE]` Paridade de regras entre físico e digital.
- **GDD-08** `[PENDENTE]` Tom e uso de narrativa.
- **GDD-09** `[PENDENTE]` Modelo de negócio (gratuito, venda de produtos, digital pago…) — depende de GDD-02 e afeta `ARQUITETURA.md`.

### Ideias futuras
- Nenhuma registrada.
