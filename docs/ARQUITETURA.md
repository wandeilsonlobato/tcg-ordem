# ARQUITETURA

**Propósito:** planejamento técnico, tecnologias candidatas, estrutura futura da aplicação e decisões de engenharia.
**Área:** Engenharia · **Dono:** Claude Code · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> **Nenhuma tecnologia foi escolhida e nenhuma dependência foi instalada.**
> Tudo abaixo é análise para orientar decisões futuras (Fase 4 do roadmap). Escolhas só valem com o marcador `[APROVADO]`.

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
- Nenhuma decisão técnica aprovada.

### Em avaliação
- **ARQ-01** `[EM AVALIAÇÃO]` Princípios da seção 2 (fonte única, motor separado, rastreabilidade, determinismo, versionamento).
- **ARQ-06** `[EM AVALIAÇÃO]` Pasta `cards/` contém **dados** das cartas; imagens ficam em `assets/` e são referenciadas pelos dados.

### Pendentes
- **ARQ-02** `[PENDENTE]` Linguagem principal.
- **ARQ-03** `[PENDENTE]` Tecnologia do cliente digital e plataformas alvo.
- **ARQ-04** `[PENDENTE]` Formato dos arquivos de carta.
- **ARQ-05** `[PENDENTE]` Estratégia de geração visual das cartas.
- **ARQ-07** `[PENDENTE]` Necessidade de servidor, contas e partidas online.
- **ARQ-08** `[PENDENTE]` Estratégia de armazenamento de arquivos grandes (ilustrações em alta resolução no Git vs. armazenamento externo).

### Ideias futuras
- **ARQ-09** `[IDEIA FUTURA]` Editor/visualizador interno de cartas.
- **ARQ-10** `[IDEIA FUTURA]` Oponente controlado por computador.
- **ARQ-11** `[IDEIA FUTURA]` Replays de partidas a partir do registro de ações.
