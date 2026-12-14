# IDENTIDADE VISUAL

**Propósito:** definir paleta de cores, tipografia, símbolos, elementos gráficos, padrões visuais e componentes da identidade do ORDEM TCG.
**Área:** Arte · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Este documento trata do **sistema visual** (regras reutilizáveis). Atmosfera, estilo de ilustração e movimento ficam em `DIRECAO-ARTISTICA.md`.
> Toda a identidade é **própria**. Não reproduzir logotipos, símbolos, sigilos ou padrões gráficos oficiais de Ordem Paranormal, nem elementos visuais do Pokémon TCG.
> Origem do conteúdo aprovado: briefing "Direção de arte e design system" do ChatGPT, trazido e aprovado pelo diretor em 2026-12-14.
> Implementação: tokens em `src/design-system/tokens.css` (ver `ARQUITETURA.md`).

---

## 1. Logotipo

`[PENDENTE]`
- Logotipo principal do ORDEM TCG.
- Versões: horizontal, reduzida/ícone, monocromática, para fundo claro/escuro.
- O protótipo usa um **logotipo tipográfico provisório** (Barlow Condensed) `[EM AVALIAÇÃO]`.
- Arquivos finais em `assets/logos/`.

## 2. Paleta de cores `[APROVADO]`

### Interface

| Token | Uso | Valor |
|---|---|---|
| `--color-bg` | Fundo | `#0B0D12` |
| `--color-surface` | Superfícies | `#171C25` |
| `--color-surface-elevated` | Superfícies elevadas | `#202733` |
| `--color-border` | Bordas | `#303744` |
| `--color-text-primary` | Texto principal | `#E8E8E5` |
| `--color-text-secondary` | Texto secundário | `#9299A5` |

### Elementos

| Elemento | Token | Valor |
|---|---|---|
| Sangue | `--element-sangue` | `#8F202B` |
| Morte | `--element-morte` | `#5A536F` |
| Conhecimento | `--element-conhecimento` | `#D1B878` |
| Energia | `--element-energia` | `#267FAD` |
| Medo | `--element-medo` | `#292929` |

- Cada elemento tem **símbolo, textura e tratamento próprios** `[APROVADO]` (requisito). Os desenhos do protótipo são `[EM AVALIAÇÃO]`.
- Medo (`#292929`) é muito próximo do fundo: o tratamento de Medo depende de contraste por borda, textura e brilho, não só da cor.
- Informações de jogo nunca são transmitidas apenas por cor (IV-06): elemento sempre tem símbolo e nome.

## 3. Tipografia `[APROVADO]`

| Fonte | Uso |
|---|---|
| **Barlow Condensed** | Títulos, nomes de cartas, chamadas |
| **IBM Plex Sans** | Textos, menus, interface |
| **IBM Plex Mono** | Códigos, identificadores, dados técnicos |

- Fontes carregadas localmente no projeto (`assets/fonts/`), com licença SIL OFL 1.1 incluída. Licença permite uso comercial, impressão e web.

## 4. Símbolos

| Símbolo | Função | Status |
|---|---|---|
| Elemento | Um por elemento | Requisito `[APROVADO]` · desenho `[EM AVALIAÇÃO]` |
| Raridade | Indicar raridade | Requisito `[APROVADO]` · desenho `[EM AVALIAÇÃO]` |
| Categoria | Identificar o tipo de carta | Desenho `[EM AVALIAÇÃO]` |
| Coleção | Identificar a expansão | `[PENDENTE]` |

- Proibido: símbolos de energia ou HP inspirados no Pokémon TCG `[APROVADO]`.
- Símbolos são vetoriais (SVG). Os do protótipo ficam em `src/design-system/symbols/`; versões finais irão para `assets/symbols/`.

## 5. Raridades `[APROVADO]`

| Raridade | Tratamento proposto no protótipo `[EM AVALIAÇÃO]` |
|---|---|
| Comum | Moldura fosca, sem foil |
| Incomum | Filete metálico discreto |
| Rara | Foil leve na ilustração |
| Épica | Foil holográfico na carta inteira |
| Lendária | Foil holográfico intenso, moldura dourada e efeito especial na revelação |

## 6. Componentes da carta `[APROVADO]`

A carta é montada por componentes independentes:

`CardArtwork` · `CardFrame` · `CardHeader` · `CardCategory` · `CardElement` · `CardRarity` · `CardStats` · `CardEffects` · `CardNarrative` · `CardFooter` · `CardFoil`

- A **ilustração é um arquivo independente**, sem textos nem atributos incorporados.
- Agentes e Criaturas exibem `CardStats` (ATK/DEF); suportes não.
- Estilos de elemento e de raridade são aplicados por tokens, nunca duplicados por carta.

## 7. Elementos gráficos e padrões

- Linguagem de **arquivo confidencial** e **interface tática**: códigos de identificação, carimbos, marcas de registro, grades e linhas técnicas `[APROVADO]` (direção).
- Evitar ornamentação excessiva e efeitos de partículas em excesso `[APROVADO]`.
- Texturas e padrões específicos: `[EM AVALIAÇÃO]` no protótipo.

## 8. Uso no digital e no físico

- Cartas são montadas por código a partir de dados + ilustração (ARQ-05) `[APROVADO]`.
- A versão de impressão reutilizará os mesmos componentes/tokens; requisitos de impressão em `DIRECAO-ARTISTICA.md` `[PENDENTE]`.

---

## Registro de decisões

### Aprovadas
- **IV-01** `[APROVADO]` Identidade visual própria, sem reproduzir elementos oficiais de Ordem Paranormal ou do Pokémon TCG. — 2026-12-14, diretor.
- **IV-03** `[APROVADO]` Paleta de interface e de elementos (seção 2). — 2026-12-14, diretor (briefing ChatGPT).
- **IV-04** `[APROVADO]` Tipografia Barlow Condensed, IBM Plex Sans e IBM Plex Mono, carregadas no projeto. — 2026-12-14, diretor.
- **IV-06** `[APROVADO]` Informação de jogo nunca transmitida só por cor. — 2026-12-14, coerente com o requisito de símbolo próprio por elemento.
- **IV-09** `[APROVADO]` Carta composta pelos 11 componentes da seção 6; arte como arquivo independente; estilos por tokens. — 2026-12-14, diretor.
- **IV-10** `[APROVADO]` Proibição de HP, custos universais e símbolos de energia no estilo Pokémon. — 2026-12-14, diretor.

### Em avaliação
- **IV-05** `[EM AVALIAÇÃO]` Desenhos dos símbolos de elemento, raridade e categoria do protótipo.
- **IV-11** `[EM AVALIAÇÃO]` Tratamentos visuais por raridade (seção 5).
- **IV-12** `[EM AVALIAÇÃO]` Logotipo tipográfico provisório.

### Pendentes
- **IV-02** `[PENDENTE]` Logotipo definitivo.
- **IV-07** `[PENDENTE]` Molduras e verso da carta física.
- **IV-13** `[PENDENTE]` Símbolo de coleção.

### Ideias futuras
- **IV-08** `[IDEIA FUTURA]` Exportar os tokens também para o pipeline de impressão.
