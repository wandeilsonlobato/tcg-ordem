# ARQUITETURA

**Propósito:** planejamento técnico, tecnologias candidatas, estrutura futura da aplicação e decisões de engenharia.
**Área:** Engenharia · **Dono:** Claude Code · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Escolhas só valem com o marcador `[APROVADO]`. As decisões aprovadas para a Fase 3A (protótipo visual) estão na seção 0; o restante continua como análise para a Fase 4.

---

## 0. Decisões da Fase 3A — design system e protótipo visual `[APROVADO]`

Aprovadas pelo diretor em 2026-12-14.

| Item | Decisão |
|---|---|
| Linguagem | TypeScript (ARQ-02) |
| Design system e protótipos | React + Vite (ARQ-03) |
| Compatibilidade | Manter migração possível para Next.js: componentes sem APIs específicas do Vite, CSS Modules + variáveis CSS, sem roteador externo, acesso a arquivos de ilustração isolado em um único adaptador |
| Estilos | Design tokens em variáveis CSS; estilos por elemento e por raridade aplicados por atributos, nunca duplicados por carta |
| Cartas | Montadas por componentes a partir de dados + ilustração (ARQ-05) |
| Fontes | Barlow Condensed e IBM Plex em `assets/fonts/`, com licença OFL |
| Regras | Motor de regras separado da apresentação; animações não alteram a lógica (ARQ-01). O protótipo não implementa regras: o campo de batalha mostra um estado estático de exemplo |
| Testes | Vitest (executor de testes do ecossistema Vite) |

### Estrutura do código

```
ORDEM-TCG/
├── index.html · package.json · vite.config.ts · tsconfig*.json
├── assets/fonts/                 fontes + licenças OFL
├── assets/illustrations/prototype/  ilustrações provisórias (SVG, sem texto)
├── src/
│   ├── main.tsx · App.tsx        entrada e navegação
│   ├── design-system/            tokens, fontes, estilos globais, elementos, raridades, símbolos
│   ├── components/card/          Card + os 11 componentes da carta
│   ├── components/ui/            componentes de interface reutilizáveis
│   ├── components/shell/         estrutura de navegação
│   ├── screens/                  telas do protótipo
│   ├── data/                     tipos das cartas e adaptador de ilustrações
│   ├── data/examples/            dados de EXEMPLO — NÃO OFICIAIS
│   └── hooks/                    movimento reduzido, inclinação 3D
└── tests/                        testes (Vitest)
```

- `cards/` continua reservado a cartas oficiais aprovadas; dados de exemplo ficam em `src/data/examples/`.
- O motor de regras terá pasta própria (`src/rules/`) quando as regras forem trazidas ao repositório (GDD-12).

### Dependências

| Pacote | Tipo | Motivo |
|---|---|---|
| `react`, `react-dom` | produção | Interface (ARQ-03) |
| `vite`, `@vitejs/plugin-react` | desenvolvimento | Servidor e build |
| `typescript`, `@types/react`, `@types/react-dom` | desenvolvimento | Tipagem |
| `vitest` | desenvolvimento | Testes |

Nenhuma outra dependência sem aprovação.

---

## 1. Requisitos conhecidos

Derivados de decisões aprovadas:

- O jogo terá **cartas físicas e plataforma digital** (GDD-01).
- O GitHub é o repositório central (PROC-02).
- Organização de colecionabilidade no estilo do Pokémon TCG: coleções, numeração, raridade (GDD-01) — detalhes em GDD-06.

Requisitos ainda desconhecidos que afetam a arquitetura `[PENDENTE]`:

| Pergunta | Por que importa |
|---|---|
| Plataforma alvo: web, mobile, desktop? | Define tecnologia de cliente |
| Partidas online entre jogadores? | Exige servidor, contas e sincronização |
| Jogo contra o computador (IA)? | Exige motor de regras com simulação |
| Contas e coleção do jogador? | Exige backend e banco de dados |
| Monetização (GDD-09)? | Pagamentos, segurança, questões legais |
| Funcionar offline? | Afeta onde a lógica roda |
| Ligação entre carta física e digital? | Códigos de resgate, validação |

## 2. Princípios propostos `[EM AVALIAÇÃO]`

Propostas da engenharia (ARQ-01), aguardando aprovação:

1. **Fonte única das cartas.** Cada carta existe uma vez, como dado estruturado em `cards/`, e alimenta tanto o digital quanto os arquivos de impressão.
2. **Motor de regras separado da interface.** As regras vivem numa biblioteca independente, sem dependência de tela, testável isoladamente e reaproveitável no cliente e no servidor.
3. **Regras rastreáveis.** Cada regra implementada referencia o item aprovado em `REGRAS.md` (ex.: `REG-06`).
4. **Determinismo.** Partidas reproduzíveis a partir de uma semente de aleatoriedade e da lista de ações, para testes, replays e auditoria.
5. **Dados versionados.** Alterações em cartas (erratas, balanceamento) ficam no histórico do Git.

## 3. Componentes futuros (visão)

```
cards/ (dados)  ──►  Motor de regras  ──►  Cliente digital
     │                     │
     │                     └──►  Servidor (se houver partidas online)
     └──►  Gerador de cartas (render)  ──►  Imagens digitais / PDF de impressão
```

| Componente | Responsabilidade | Status |
|---|---|---|
| Dados de cartas | Definição de cada carta | `[PENDENTE]` formato (ARQ-04) |
| Esquema de validação | Garantir que toda carta tem os campos corretos | `[PENDENTE]` depende de REG-09 |
| Motor de regras | Estado da partida, ações válidas, resolução de efeitos | `[PENDENTE]` depende de regras v0 |
| Gerador de cartas | Montar a carta visual a partir dos dados + moldura | `[PENDENTE]` (ARQ-05) |
| Cliente digital | Interface de jogo e coleção | `[PENDENTE]` |
| Servidor | Contas, coleção, partidas online | `[PENDENTE]` — pode nem existir na v1 |
| Ferramentas internas | Editor/visualizador de cartas para a equipe | `[IDEIA FUTURA]` |

## 4. Tecnologias candidatas `[EM AVALIAÇÃO]`

Comparação inicial, **sem escolha**. Cada escolha futura deve virar um registro de decisão (seção 6).

### 4.1 Formato dos dados de carta (ARQ-04)

| Opção | Prós | Contras |
|---|---|---|
| JSON + JSON Schema | Universal, validação madura | Menos confortável de editar à mão |
| YAML + esquema | Legível para não programadores | Ambiguidades de sintaxe |
| Planilha exportada | Fácil para a equipe criativa | Difícil de versionar e validar |

### 4.2 Linguagem principal (ARQ-02)

| Opção | Prós | Contras |
|---|---|---|
| TypeScript | Mesma linguagem em web, servidor e ferramentas; tipagem | Ecossistema com muitas dependências |
| C# (Unity) | Forte para jogos multiplataforma | Engine pesada para um jogo de cartas; licenciamento |
| GDScript/C# (Godot) | Engine livre, exporta para várias plataformas | Integração web e servidor menos direta |

### 4.3 Cliente digital (ARQ-03)

| Opção | Prós | Contras |
|---|---|---|
| Aplicação web | Acesso imediato, sem loja de apps | Experiência mobile depende do navegador |
| Engine de jogo | Animações e efeitos ricos | Mais complexo para interfaces de coleção |
| Web empacotada como app (desktop/mobile) | Um código, várias plataformas | Camada extra de build |

### 4.4 Gerador de cartas (ARQ-05)

| Opção | Prós | Contras |
|---|---|---|
| Montagem por código (HTML/SVG → imagem/PDF) | Uma mudança de dado atualiza todas as cartas | Exige moldura modular |
| Cartas montadas manualmente em ferramenta de design | Controle artístico total | Retrabalho a cada errata; risco de divergência dos dados |

## 5. Organização do código (futuro)

`[PENDENTE]` até a Fase 4:
- Estrutura interna de `src/` (ex.: separar motor, cliente, servidor, ferramentas).
- Organização de `tests/` (unitários do motor, validação de cartas, ponta a ponta).
- Idioma do código e convenções de nomes (PROC-10).
- Ferramentas de qualidade (formatação, verificação estática, integração contínua).
- Monorepo ou repositórios separados.

## 6. Registro de decisões de arquitetura (modelo)

Cada decisão técnica relevante usa este formato:

```
### ARQ-XX — Título
Status: [EM AVALIAÇÃO] | [APROVADO] | [PENDENTE] | descartado
Contexto: qual problema estamos resolvendo
Opções consideradas: …
Decisão: …
Justificativa: …
Consequências: o que fica mais fácil / mais difícil
Aprovação: data e diretor
```

---

## Registro de decisões

### Aprovadas
- **ARQ-01** `[APROVADO]` (parcial) Motor de regras separado da apresentação; animações não alteram a lógica; dados das cartas, ilustrações, componentes, estilos por elemento/raridade, animações e regras ficam separados. — 2026-12-14, diretor. Determinismo e rastreabilidade continuam em avaliação (ARQ-01b).
- **ARQ-02** `[APROVADO]` TypeScript. — 2026-12-14, diretor.
- **ARQ-03** `[APROVADO]` React + Vite para design system e protótipos, mantendo compatibilidade com uma possível migração para Next.js. Plataforma definitiva continua pendente (ARQ-03b). — 2026-12-14, diretor.
- **ARQ-05** `[APROVADO]` Cartas montadas por componentes a partir de dados + ilustração independente. — 2026-12-14, diretor.
- **ARQ-12** `[APROVADO]` Fontes hospedadas no projeto com licença OFL. — 2026-12-14, diretor.

### Em avaliação
- **ARQ-01b** `[EM AVALIAÇÃO]` Determinismo das partidas e rastreabilidade das regras no código.
- **ARQ-06** `[EM AVALIAÇÃO]` Pasta `cards/` contém **dados** das cartas; imagens ficam em `assets/` e são referenciadas pelos dados.
- **ARQ-13** `[EM AVALIAÇÃO]` Identificadores de código em inglês e textos de interface em português (relacionado a PROC-10).

### Pendentes
- **ARQ-03b** `[PENDENTE]` Plataforma e framework da aplicação definitiva (Next.js é candidato).
- **ARQ-04** `[PENDENTE]` Formato dos arquivos de carta oficiais em `cards/` (o protótipo usa tipos TypeScript).
- **ARQ-07** `[PENDENTE]` Necessidade de servidor, contas e partidas online.
- **ARQ-08** `[PENDENTE]` Estratégia de armazenamento de arquivos grandes (ilustrações em alta resolução no Git vs. armazenamento externo).

### Ideias futuras
- **ARQ-09** `[IDEIA FUTURA]` Editor/visualizador interno de cartas.
- **ARQ-10** `[IDEIA FUTURA]` Oponente controlado por computador.
- **ARQ-11** `[IDEIA FUTURA]` Replays de partidas a partir do registro de ações.
