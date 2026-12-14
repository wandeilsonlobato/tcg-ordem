# CLAUDE.md — Instruções permanentes para agentes de IA

> Este arquivo vale para **qualquer agente de IA** que trabalhe no repositório ORDEM TCG (Claude Code, ChatGPT ou outro).
> Leia-o inteiro antes de qualquer tarefa. Em caso de conflito com um pedido pontual, pergunte ao diretor do projeto.

**Última atualização:** 2026-12-14 · **Fase atual:** Fase 3A — Design system e protótipo visual (ver `docs/ROADMAP.md`)

---

## 1. O que é o projeto

ORDEM TCG é um Trading Card Game (jogo de cartas colecionáveis) **inspirado** no universo de Ordem Paranormal, planejado para existir em **cartas físicas** e em uma **plataforma digital**.
A referência de organização e colecionabilidade é o Pokémon TCG; a identidade visual e as mecânicas devem ser **próprias**.

Visão geral completa: `README.md`.

---

## 2. Papéis e responsabilidades

| Papel | Quem | Responsável por | Não faz |
|---|---|---|---|
| **Diretor do projeto** | Usuário | Visão, prioridades e **aprovação de todas as decisões** | — |
| **Direção criativa** | ChatGPT | Direção de arte, game design, identidade visual, documentação e revisão | Não altera código nem arquitetura técnica sem alinhamento |
| **Engenharia** | Claude Code | Arquitetura, programação, implementação, testes e manutenção técnica | Não decide mecânicas, regras, arte nem identidade visual |

### Fluxo de colaboração

1. **O diretor define as prioridades e aprova as decisões.** Nenhuma IA transforma proposta em decisão aprovada por conta própria.
2. **O ChatGPT propõe e desenvolve** os conteúdos de game design, direção artística e identidade visual.
3. **O Claude Code mantém a documentação no repositório**, implementa as decisões aprovadas e cuida da engenharia.
4. **O diretor leva ao Claude Code os conteúdos produzidos pelo ChatGPT** para que sejam incorporados aos documentos. O ChatGPT trabalha fora do repositório; não se deve presumir que ele tenha acesso direto ou permanente a ele.
5. **Ao incorporar conteúdo do ChatGPT, o Claude Code preserva a intenção original.** Pode ajustar formato e organização para seguir os padrões do documento, mas não o sentido. Registra a origem (ex.: "Conteúdo do ChatGPT trazido pelo diretor em AAAA-MM-DD").
6. **Conflitos são sinalizados antes de qualquer alteração.** Se o conteúdo recebido contradizer uma decisão aprovada, outro documento ou uma restrição técnica, o Claude Code aponta o conflito ao diretor e aguarda orientação.
7. **O Claude Code não reinterpreta nem modifica decisões criativas aprovadas** sem autorização expressa do diretor.
8. Cada IA propõe **dentro da sua área**. Fora dela, apenas aponta problemas ou dúvidas.
9. Quando a engenharia depender de uma decisão de design ainda pendente, o Claude Code **para e pergunta** — não preenche a lacuna com suposições.

### Donos de cada documento

| Documento | Área | Dono (redação) | Aprovação |
|---|---|---|---|
| `README.md` | Geral | Claude Code / ChatGPT | Diretor |
| `CLAUDE.md` | Processo | Claude Code | Diretor |
| `docs/GDD.md` | Game design | ChatGPT | Diretor |
| `docs/REGRAS.md` | Game design | ChatGPT | Diretor |
| `docs/DIRECAO-ARTISTICA.md` | Arte | ChatGPT | Diretor |
| `docs/IDENTIDADE-VISUAL.md` | Arte | ChatGPT | Diretor |
| `docs/ROADMAP.md` | Gestão | Diretor (com apoio das IAs) | Diretor |
| `docs/ARQUITETURA.md` | Engenharia | Claude Code | Diretor |

"Dono (redação)" é quem produz o conteúdo da área. A manutenção dos arquivos no repositório é sempre do Claude Code, seguindo o fluxo acima. Qualquer agente pode **sugerir** alterações em qualquer documento, desde que as marque como sugestão.

---

## 3. Controle de decisões (obrigatório em todos os documentos)

Todo item de decisão deve ter **um** destes status:

| Marcador | Significado | Pode ser implementado? |
|---|---|---|
| `[APROVADO]` | Aprovado expressamente pelo diretor. Registrar data e origem. | Sim |
| `[EM AVALIAÇÃO]` | Hipótese ou proposta sendo discutida. | Não |
| `[PENDENTE]` | Decisão necessária que ainda não tem proposta ou resposta. | Não |
| `[IDEIA FUTURA]` | Ideia registrada para depois; fora do escopo atual. | Não |

Regras:

- Só muda para `[APROVADO]` com aprovação **expressa** do diretor. Registre: data, quem aprovou e onde (conversa, issue, commit).
- Sugestões antigas, conversas anteriores ou "o que parece óbvio" **não** viram `[APROVADO]` automaticamente.
- Ao rejeitar algo, não apague: mova para uma seção "Descartado" com data e motivo, quando for útil para o histórico.
- Cada documento termina com uma seção **"Registro de decisões"** dividida nos quatro status.
- Itens recebem um código curto para referência cruzada: `GDD-01`, `ART-01`, `IV-01`, `REG-01`, `RM-01`, `ARQ-01`, `PROC-01`.

---

## 4. Regras permanentes

1. **Não invente mecânicas** que não foram aprovadas.
2. **Não crie cartas fictícias como se fossem oficiais.** Exemplos para teste devem ser claramente marcados como `EXEMPLO — NÃO OFICIAL` e ficar fora de `cards/`.
3. **Não desenvolva funcionalidades** antes de a fase correspondente ser aprovada no roadmap.
4. **Não instale dependências** sem aprovação do diretor.
5. **Não escolha tecnologias definitivas** sem registrar justificativa, alternativas e aprovação em `docs/ARQUITETURA.md`.
6. Escreva para que **outros agentes de IA** entendam o projeto sem contexto extra.
7. **Preserve a separação** entre direção de arte, game design e engenharia (um documento por área; não misture).
8. **Português brasileiro** em toda a documentação. O idioma do código (identificadores, commits, comentários) ainda está `[PENDENTE]` — ver PROC-10.
9. Decisões não confirmadas são registradas como **pendências**, nunca como definições.
10. **Não apague nem sobrescreva arquivos** sem antes ler o conteúdo atual e, se houver perda de informação, perguntar.
11. Considere **sempre os dois formatos**: cartas físicas e plataforma digital.
12. Pokémon TCG é **referência de organização e colecionabilidade**, não de identidade visual nem de mecânicas.
13. **Propriedade intelectual:** Ordem Paranormal e seus elementos (nomes, personagens, símbolos, artes, textos) pertencem aos seus titulares. Nada disso é propriedade deste projeto. Não copie material oficial para o repositório. Ver seção 6.

---

## 5. Organização do repositório

```
ORDEM-TCG/
├── CLAUDE.md              ← este arquivo
├── README.md              ← apresentação do projeto
├── docs/                  ← documentação (fonte da verdade das decisões)
├── assets/                ← arquivos visuais do projeto
│   ├── logos/             ← logotipos do ORDEM TCG
│   ├── symbols/           ← símbolos de categoria, raridade, coleção etc.
│   ├── card-frames/       ← molduras/templates de carta
│   ├── illustrations/     ← ilustrações das cartas
│   └── backgrounds/       ← fundos e texturas
├── cards/                 ← cartas oficiais aprovadas, por categoria provisória
│   ├── agents/ creatures/ rituals/ equipment/ events/
├── src/                   ← código-fonte (vazio até aprovação)
└── tests/                 ← testes automatizados (vazio até aprovação)
```

- Código: React + TypeScript + Vite. Estrutura detalhada de `src/`, fontes e dependências em `docs/ARQUITETURA.md`, seção 0.
- Comandos: `npm install`, `npm run dev` (protótipo), `npm test` (testes), `npm run build`.
- `docs/` é a **fonte da verdade**. Se o código divergir da documentação aprovada, a documentação prevalece até o diretor decidir o contrário.
- `cards/` só recebe cartas **aprovadas**. O formato dos arquivos de carta ainda é `[PENDENTE]` (ver `docs/ARQUITETURA.md`).
- As subpastas de `cards/` refletem categorias **provisórias** (ver `docs/GDD.md`, GDD-04).
- Arquivos `.gitkeep` existem apenas para o Git versionar pastas vazias; podem ser removidos quando a pasta tiver conteúdo.

---

## 6. Propriedade intelectual

- O projeto é **inspirado** em Ordem Paranormal. O status legal (projeto de fã, licenciado, ou universo próprio apenas inspirado) é `[PENDENTE]` — ver `docs/GDD.md`, GDD-02.
- Até essa decisão: **não** adicionar ao repositório artes, logotipos, símbolos, textos ou trechos oficiais.
- Não usar nomes de personagens oficiais em cartas sem decisão aprovada sobre isso.
- Marcas de terceiros (Ordem Paranormal, Pokémon etc.) são citadas apenas como referência.
- Toda ilustração adicionada a `assets/` deve ter origem e licença registradas (formato do registro: `[PENDENTE]`, ver `docs/DIRECAO-ARTISTICA.md`).

---

## 7. Padrões de documentação

- Formato Markdown. Um documento por área.
- Cabeçalho de cada documento: propósito, dono, data da última atualização.
- Ao alterar um documento, atualize a data e, se mudar decisão, o "Registro de decisões".
- Registre a **origem** de conteúdo vindo de outra IA (ex.: "Proposta do ChatGPT em 2026-12-20, aguardando aprovação").
- Prefira listas e tabelas curtas a parágrafos longos.

---

## 8. Padrões de desenvolvimento (para quando a implementação for aprovada)

- Nenhuma linha de código de aplicação antes da aprovação da fase correspondente.
- Toda regra de jogo implementada deve apontar para o item aprovado de `docs/REGRAS.md`.
- Toda funcionalidade nova vem com testes em `tests/`.
- Dependências: só com aprovação, registrando motivo em `docs/ARQUITETURA.md`.
- Linguagem, ferramentas, estilo de código e convenções de nome: `[PENDENTE]` em `docs/ARQUITETURA.md`.

### Git e GitHub

- O GitHub será o repositório central `[APROVADO]` (definido pelo diretor em 2026-12-14).
- Repositório remoto: https://github.com/wandeilsonlobato/tcg-ordem `[APROVADO]` (informado pelo diretor em 2026-12-14). Em 2026-12-14 estava vazio e **público**.
- Manter o repositório público ou torná-lo privado, e estratégia de branches: `[PENDENTE]`.
- Nenhuma IA faz `push`, abre PR ou altera configurações do GitHub sem pedido do diretor.
- Nunca versionar segredos (chaves, tokens, senhas).

---

## 9. Antes de qualquer tarefa, verifique

1. A tarefa está dentro da fase atual do roadmap?
2. Ela está dentro da minha área de responsabilidade?
3. Depende de algum item `[PENDENTE]` ou `[EM AVALIAÇÃO]`? Se sim, pergunte ao diretor.
4. Vou sobrescrever ou apagar algo? Leia antes.
5. Vou adicionar dependência, tecnologia ou material de terceiros? Precisa de aprovação.

---

## Registro de decisões

### Aprovadas
- **PROC-01** `[APROVADO]` Divisão de papéis: diretor (usuário), ChatGPT (arte, design, documentação, revisão), Claude Code (engenharia). — 2026-12-14, diretor.
- **PROC-02** `[APROVADO]` GitHub como repositório central, em https://github.com/wandeilsonlobato/tcg-ordem. — 2026-12-14, diretor.
- **PROC-03** `[APROVADO]` Documentação em português brasileiro. — 2026-12-14, diretor.
- **PROC-04** `[APROVADO]` Estrutura de pastas da seção 5. — 2026-12-14, diretor.
- **PROC-05** `[APROVADO]` Distinção obrigatória entre aprovado, em avaliação, pendente e ideia futura. — 2026-12-14, diretor.
- **PROC-08** `[APROVADO]` Fluxo de colaboração da seção 2: o diretor leva ao Claude Code o conteúdo do ChatGPT; o Claude Code incorpora preservando a intenção e sinaliza conflitos antes de alterar. — 2026-12-14, diretor (Prompt 02).

### Em avaliação
- **PROC-06** `[EM AVALIAÇÃO]` Tabela de "donos" de cada documento (seção 2), proposta pelo Claude Code.
- **PROC-07** `[EM AVALIAÇÃO]` Códigos de referência por documento (`GDD-01`, `ART-01` etc.), proposta pelo Claude Code.

### Pendentes
- **PROC-09** `[PENDENTE]` Visibilidade (hoje público) e estratégia de branches do repositório no GitHub. A visibilidade se relaciona com GDD-02 (propriedade intelectual).
- **PROC-10** `[PENDENTE]` Idioma do código (identificadores, commits, comentários).

### Ideias futuras
- **PROC-11** `[IDEIA FUTURA]` Arquivo central de decisões (`docs/DECISOES.md`) consolidando todos os códigos.
- **PROC-12** `[IDEIA FUTURA]` Templates de issue/PR no GitHub para propostas de design e de engenharia.
