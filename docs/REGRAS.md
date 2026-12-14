# REGRAS — Regras do TCG

**Propósito:** reservar e organizar a construção das regras oficiais do jogo.
**Área:** Game design · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Propostas entram como `[EM AVALIAÇÃO]`; somente o diretor marca `[APROVADO]`.
> A engenharia só implementa regras `[APROVADO]`, citando o código do item (ex.: `REG-05`).

> ⚠️ **Regras detalhadas ainda não registradas (GDD-12).** O diretor informou em 2026-12-14 que o funcionamento de ATK/DEF, posições de combate, turnos, efeitos, elementos, raridades, pontos de vida, espaços do campo e banimento **já foi aprovado em conversas anteriores**. Esse texto não está no repositório e o Claude Code não tem acesso a ele. Abaixo está registrado como `[APROVADO]` **somente o que consta no briefing de 2026-12-14**; o funcionamento detalhado aparece como `[PENDENTE — TEXTO A TRAZER]` até o diretor enviar o conteúdo aprovado.

---

## Como registrar uma regra

```
### REG-XX — Nome do tópico
Status: [PENDENTE] | [EM AVALIAÇÃO] | [APROVADO] | [IDEIA FUTURA]
Texto da regra: …
Justificativa de design: …
Exemplos: (marcados como EXEMPLO — NÃO OFICIAL quando usarem cartas não aprovadas)
Origem / data / aprovação: …
Impacto no digital: …
```

---

## Regras registradas

### Fundamentos
- **REG-01** Objetivo da partida e condições de vitória/derrota.
  - Cada jogador tem **pontos de vida**. `[APROVADO]` — 2026-12-14
  - Valor inicial e condições de vitória/derrota: `[PENDENTE — TEXTO A TRAZER]`
- **REG-02** Número de jogadores e formato básico de partida. `[PENDENTE]`
- **REG-03** Componentes necessários para jogar. `[PENDENTE]`

### Preparação
- **REG-04** Regras de construção de deck. `[PENDENTE]`
- **REG-05** Preparação da partida (embaralhar, mão inicial, quem começa, mulligan). `[PENDENTE]`

### Estrutura da partida
- **REG-06** Estrutura do turno.
  - A partida é organizada em **turnos**, com indicação de turno atual. `[APROVADO]` — 2026-12-14
  - Fases e ordem do turno: `[PENDENTE — TEXTO A TRAZER]`
- **REG-07** Recursos e custo para jogar cartas.
  - **Não** há custos universais nem símbolos de energia no estilo do Pokémon TCG. `[APROVADO]` — 2026-12-14
  - Se existe algum outro sistema de custo: `[PENDENTE]`
- **REG-08** Zonas de jogo. `[APROVADO]` — 2026-12-14
  - Por jogador: **5 espaços de Agentes/Criaturas**, **5 espaços de suporte**, **mão**, **deck**, **descarte** e **banimento**.
  - Funcionamento do banimento e regras de movimentação entre zonas: `[PENDENTE — TEXTO A TRAZER]`

### Cartas
- **REG-09** Anatomia da carta. `[APROVADO]` — 2026-12-14
  - Ilustração, moldura, cabeçalho (nome), categoria, elemento, raridade, atributos (só Agentes/Criaturas), efeitos, texto narrativo, rodapé (identificação/coleção) e acabamento foil.
- **REG-10** Comportamento de cada categoria.
  - Agentes e Criaturas ocupam os espaços de Agentes/Criaturas. `[APROVADO]` — 2026-12-14
  - Rituais, Equipamentos e Eventos são **suportes**. `[APROVADO]` — 2026-12-14
  - Se Eventos ocupam espaço de suporte ou são usados e descartados: `[PENDENTE]`
  - Demais comportamentos: `[PENDENTE — TEXTO A TRAZER]`
- **REG-11** Atributos numéricos. `[APROVADO]` — 2026-12-14
  - Agentes e Criaturas têm **ATK** e **DEF**. Suportes não têm. Cartas **não** têm HP.
  - Funcionamento de ATK/DEF: `[PENDENTE — TEXTO A TRAZER]`

### Interação
- **REG-12** Combate e **posições de combate**. `[PENDENTE — TEXTO A TRAZER]`
- **REG-13** Efeitos, habilidades e palavras-chave.
  - Efeitos passam por uma etapa de **resolução** visível, e a partida mantém um **histórico** de ações. `[APROVADO]` — 2026-12-14
  - Regras de efeitos: `[PENDENTE — TEXTO A TRAZER]`
- **REG-14** Ordem de resolução, timing e respostas. `[PENDENTE — TEXTO A TRAZER]`
- **REG-15** Condições e estados persistentes. `[PENDENTE]`

### Elementos e raridade
- **REG-21** Elementos. `[APROVADO]` — 2026-12-14
  - Cinco elementos: Sangue, Morte, Conhecimento, Energia, Medo (nomes experimentais — GDD-10).
  - Papel dos elementos nas regras: `[PENDENTE — TEXTO A TRAZER]`
- **REG-22** Raridades. `[APROVADO]` — 2026-12-14
  - Comum, Incomum, Rara, Épica, Lendária.
  - Se a raridade tem efeito em regras (ex.: limite de cópias): `[PENDENTE — TEXTO A TRAZER]`

### Estrutura competitiva
- **REG-16** Formatos de jogo. `[PENDENTE]`
- **REG-17** Banimentos de cartas no formato competitivo e rotação de coleções. `[PENDENTE]` (não confundir com a zona de banimento, REG-08)

### Referência
- **REG-18** Glossário de termos oficiais. `[PENDENTE]`
- **REG-19** Casos especiais e esclarecimentos. `[PENDENTE]`
- **REG-20** Diferenças entre físico e digital. `[PENDENTE]`

### Separação entre regras e apresentação `[APROVADO]` — 2026-12-14
- O motor de regras é separado da apresentação visual. Animações **não** alteram a lógica do jogo.

---

## Registro de decisões

### Aprovadas (2026-12-14, diretor — briefing de arte do ChatGPT)
- REG-01 (pontos de vida existem), REG-06 (turnos), REG-07 (sem custo universal), REG-08 (zonas), REG-09 (anatomia), REG-10 (unidades e suportes), REG-11 (ATK/DEF), REG-13 (resolução e histórico), REG-21 (elementos), REG-22 (raridades), separação regras/apresentação.

### Em avaliação
- Nenhuma.

### Pendentes
- **Texto a trazer (GDD-12):** detalhes de REG-01, REG-06, REG-08, REG-10, REG-11, REG-12, REG-13, REG-14, REG-21, REG-22.
- **Ainda sem definição:** REG-02 a REG-05, REG-15 a REG-20, uso de Eventos no campo, sistema de custo.

### Ideias futuras
- Nenhuma registrada.
