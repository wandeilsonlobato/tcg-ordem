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

A estrutura de pastas do repositório (`cards/`) foi criada com cinco categorias. **A existência dessas categorias como tipos de carta do jogo ainda não foi aprovada** — elas estão em avaliação.

| Categoria (pasta) | Nome provisório | Função no jogo | Status |
|---|---|---|---|
| `agents/` | Agentes | A definir | `[EM AVALIAÇÃO]` |
| `creatures/` | Criaturas | A definir | `[EM AVALIAÇÃO]` |
| `rituals/` | Rituais | A definir | `[EM AVALIAÇÃO]` |
| `equipment/` | Equipamentos | A definir | `[EM AVALIAÇÃO]` |
| `events/` | Eventos | A definir | `[EM AVALIAÇÃO]` |

Pendências relacionadas:
- Se a lista é completa ou se haverá outras categorias (ex.: algo equivalente a recurso/energia). `[PENDENTE]`
- Se existirão subtipos, afinidades ou "elementos" que cruzam categorias. `[PENDENTE]`
- Se criaturas e agentes são lados opostos, controlados pelo mesmo jogador, ou outra relação. `[PENDENTE]`

## 6. Colecionabilidade

Referência de **organização**: Pokémon TCG (coleções, numeração dentro da coleção, símbolos de raridade e de coleção). Detalhes `[PENDENTE]`:

- Níveis de raridade e como são indicados.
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

### Em avaliação
- **GDD-04** `[EM AVALIAÇÃO]` Cinco categorias de cartas: Agentes, Criaturas, Rituais, Equipamentos, Eventos (origem: estrutura de pastas definida pelo diretor; funções não definidas).

### Pendentes
- **GDD-02** `[PENDENTE]` Enquadramento de propriedade intelectual (fã / licenciado / universo próprio). **Bloqueia** uso de nomes, personagens e elementos oficiais como conteúdo definitivo; **não bloqueia** conceitos, mecânicas originais, protótipos abstratos e identidade visual própria (ver seção 2).
- **GDD-03** `[PENDENTE]` Pilares de design.
- **GDD-05** `[PENDENTE]` Público-alvo, faixa etária, número de jogadores e duração de partida.
- **GDD-06** `[PENDENTE]` Sistema de raridade e estrutura de coleções.
- **GDD-07** `[PENDENTE]` Paridade de regras entre físico e digital.
- **GDD-08** `[PENDENTE]` Tom e uso de narrativa.
- **GDD-09** `[PENDENTE]` Modelo de negócio (gratuito, venda de produtos, digital pago…) — depende de GDD-02 e afeta `ARQUITETURA.md`.

### Ideias futuras
- Nenhuma registrada.
