# IDENTIDADE VISUAL

**Propósito:** definir paleta de cores, tipografia, símbolos, elementos gráficos, padrões visuais e componentes da identidade do ORDEM TCG.
**Área:** Arte · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Este documento trata do **sistema visual** (regras reutilizáveis). Atmosfera e estilo de ilustração ficam em `DIRECAO-ARTISTICA.md`.
> Toda a identidade é **própria**. Não reproduzir logotipos, símbolos, sigilos ou padrões gráficos oficiais de Ordem Paranormal, nem elementos visuais do Pokémon TCG.

---

## 1. Logotipo

`[PENDENTE]`
- Logotipo principal do ORDEM TCG.
- Versões: horizontal, reduzida/ícone, monocromática, para fundo claro/escuro.
- Área de proteção e tamanho mínimo.
- Arquivos finais em `assets/logos/`.

## 2. Paleta de cores

`[PENDENTE]`

| Grupo | Uso | Valores |
|---|---|---|
| Cores principais | Marca, embalagem, interface | A definir |
| Cores de categoria | Identificar categorias de carta (se usado) | A definir — depende de GDD-04 |
| Cores de raridade | Indicar raridade (se usado) | A definir — depende de GDD-06 |
| Neutras | Textos, fundos, molduras | A definir |

Requisito sugerido pela engenharia (`IV-06`, `[EM AVALIAÇÃO]`): informações de jogo **não** devem depender apenas de cor (acessibilidade para daltonismo); sempre combinar cor com símbolo ou texto.

## 3. Tipografia

`[PENDENTE]`
- Fonte de títulos (nome da carta, logotipo).
- Fonte de texto de regras (alta legibilidade em tamanho pequeno).
- Fonte de texto de ambientação (se houver).
- **Licença** de cada fonte deve permitir impressão comercial e uso em aplicação digital/web.

## 4. Símbolos

`[PENDENTE]`

| Símbolo | Função | Depende de |
|---|---|---|
| Categoria | Identificar o tipo de carta | GDD-04 |
| Raridade | Indicar raridade | GDD-06 |
| Coleção | Identificar a expansão | GDD-06 |
| Iconografia de regras | Representar custos, atributos, efeitos | REG-07, REG-11, REG-13 |

Arquivos finais em `assets/symbols/`, preferencialmente vetoriais.

## 5. Elementos gráficos e padrões

`[PENDENTE]`
- Texturas, ornamentos, grafismos recorrentes.
- Padrões de fundo (arquivos em `assets/backgrounds/`).
- Linguagem gráfica do "paranormal" (como o sobrenatural aparece no design gráfico, distinta das ilustrações).

## 6. Componentes

`[PENDENTE]`

| Componente | Descrição | Pasta |
|---|---|---|
| Moldura de carta | Uma por categoria? Única com variação? | `assets/card-frames/` |
| Verso da carta | Padrão único | `assets/card-frames/` |
| Caixa de texto | Estilo do texto de regras e ambientação | — |
| Marcadores/tokens físicos | Se o jogo usar | — |
| Componentes de interface digital | Botões, painéis, zonas de jogo | Futuro (ver `ARQUITETURA.md`) |

## 7. Uso no digital

`[PENDENTE]`
- As molduras serão imagens prontas ou montadas por código a partir de dados (ver `ARQUITETURA.md`, ARQ-05)?
- Tokens de design (cores, fontes, espaçamentos) em arquivo compartilhado entre impressão e digital? `[IDEIA FUTURA]`

---

## Registro de decisões

### Aprovadas
- **IV-01** `[APROVADO]` Identidade visual própria, sem reproduzir elementos oficiais de Ordem Paranormal ou do Pokémon TCG. — 2026-12-14, diretor.

### Em avaliação
- **IV-06** `[EM AVALIAÇÃO]` Informação de jogo nunca transmitida só por cor — sugestão da engenharia.

### Pendentes
- **IV-02** `[PENDENTE]` Logotipo.
- **IV-03** `[PENDENTE]` Paleta de cores.
- **IV-04** `[PENDENTE]` Tipografia e licenças.
- **IV-05** `[PENDENTE]` Sistema de símbolos.
- **IV-07** `[PENDENTE]` Molduras e verso da carta (depende de ART-04).

### Ideias futuras
- **IV-08** `[IDEIA FUTURA]` Tokens de design compartilhados entre impressão e plataforma digital.
