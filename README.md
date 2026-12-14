# ORDEM TCG

> Trading Card Game inspirado no universo de Ordem Paranormal — cartas físicas e plataforma digital.

**Status:** Fase 0 — Fundação documental. Ainda não há regras, cartas nem aplicação.
**Última atualização:** 2026-12-14

---

## O que é

ORDEM TCG é um jogo de cartas colecionáveis (TCG) em desenvolvimento, inspirado no universo de Ordem Paranormal. O projeto prevê duas frentes que compartilham as mesmas cartas:

- **Cartas físicas** — para colecionar, trocar e jogar presencialmente.
- **Plataforma digital** — para jogar, consultar e gerenciar coleção.

## Objetivos

1. Criar um TCG com **mecânicas próprias** e **identidade visual própria**.
2. Oferecer uma experiência de **colecionabilidade** organizada, tendo o Pokémon TCG como referência de organização (coleções, numeração, raridades) — não de mecânica nem de visual.
3. Manter uma base única de cartas que alimente tanto a produção física quanto a plataforma digital.
4. Documentar tudo de forma que pessoas e agentes de IA possam colaborar com clareza.

## Proposta

Traduzir a atmosfera de investigação paranormal e horror do universo de inspiração em um jogo de cartas. O tom, os pilares de design e o público-alvo ainda estão **pendentes** — ver [`docs/GDD.md`](docs/GDD.md).

## Visão de longo prazo

> Itens abaixo são aspirações, não compromissos aprovados. Ver [`docs/ROADMAP.md`](docs/ROADMAP.md).

- Primeira coleção jogável e testada.
- Produção de cartas físicas.
- Plataforma digital para jogar e gerenciar coleção.
- Expansões periódicas.

## Equipe e divisão de trabalho

| Papel | Responsável | Área |
|---|---|---|
| Diretor do projeto | Usuário | Visão e aprovação de todas as decisões |
| Direção criativa | ChatGPT | Direção de arte, game design, identidade visual, documentação, revisão |
| Engenharia | Claude Code | Arquitetura, programação, implementação, testes, manutenção técnica |

O repositório central do projeto é https://github.com/wandeilsonlobato/tcg-ordem. Regras de trabalho para agentes de IA: [`CLAUDE.md`](CLAUDE.md).

## Documentação

| Documento | Conteúdo |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Instruções permanentes para agentes de IA |
| [`docs/GDD.md`](docs/GDD.md) | Game Design Document: proposta, pilares, categorias, experiência |
| [`docs/REGRAS.md`](docs/REGRAS.md) | Regras do jogo (tópicos a definir) |
| [`docs/DIRECAO-ARTISTICA.md`](docs/DIRECAO-ARTISTICA.md) | Atmosfera, estilo, composição e ilustração |
| [`docs/IDENTIDADE-VISUAL.md`](docs/IDENTIDADE-VISUAL.md) | Paleta, tipografia, símbolos e componentes |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Fases, entregáveis e prioridades |
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Planejamento técnico e decisões de engenharia |

## Como ler o status das decisões

| Marcador | Significado |
|---|---|
| `[APROVADO]` | Aprovado pelo diretor |
| `[EM AVALIAÇÃO]` | Hipótese em discussão |
| `[PENDENTE]` | Decisão necessária, sem resposta |
| `[IDEIA FUTURA]` | Fora do escopo atual |

## Estrutura do repositório

```
ORDEM-TCG/
├── CLAUDE.md · README.md
├── docs/      documentação
├── assets/    logos, símbolos, molduras, ilustrações, fundos
├── cards/     cartas aprovadas (agents, creatures, rituals, equipment, events)
├── src/       código-fonte (futuro)
└── tests/     testes (futuro)
```

## Aviso de propriedade intelectual

Ordem Paranormal e todos os seus elementos (nomes, personagens, símbolos, artes e textos) pertencem aos seus respectivos titulares. Este projeto é **inspirado** nesse universo e não reivindica nenhuma propriedade sobre ele. Pokémon e Pokémon TCG são marcas de seus respectivos titulares e são citados apenas como referência de organização.

O enquadramento legal do projeto (fã, licenciado ou universo próprio) ainda está **pendente**.
