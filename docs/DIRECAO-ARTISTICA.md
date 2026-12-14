# DIREÇÃO ARTÍSTICA

**Propósito:** definir referências visuais, atmosfera, estilo artístico, composição das cartas e diretrizes de ilustração.
**Área:** Arte · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Este documento trata do **olhar e do sentimento** da arte. Elementos sistemáticos (paleta, tipografia, símbolos, molduras) ficam em `IDENTIDADE-VISUAL.md`.
> A identidade visual deve ser **própria**: o universo de inspiração e o Pokémon TCG não são modelos visuais a copiar.

---

## 1. Atmosfera

`[PENDENTE]` — depende do tom definido no GDD (GDD-08).

Perguntas a responder:
- Que emoção a arte deve provocar (medo, mistério, tensão, admiração)?
- Nível de horror gráfico aceitável (depende da faixa etária — GDD-05).
- Ambientação: urbana, contemporânea, rural, onírica, mista?

## 2. Referências visuais

`[PENDENTE]`

- Montar um painel de referências (moodboard) com **origem registrada** de cada imagem.
- Referências servem para inspirar clima, luz e composição — **não** para reprodução.
- Material oficial de Ordem Paranormal pode ser estudado como referência temática, mas não reproduzido nem adicionado a `assets/` (ver GDD-02).

## 3. Estilo artístico

`[PENDENTE]`

| Tópico | Pergunta |
|---|---|
| Técnica | Pintura digital, ilustração em traço, semirrealismo, estilizado? |
| Consistência | Estilo único para toda a coleção ou estilos por categoria/artista? |
| Personagens | Proporções, nível de detalhe, expressões |
| Criaturas | Grau de abstração do "paranormal" |
| Luz e cor | Uso de contraste, sombras, cor como sinal do sobrenatural |

## 4. Composição das cartas

A composição depende das informações que cada carta terá (REG-09) — **não definir antes das regras**.

Pendências `[PENDENTE]`:
- Formato e tamanho físico da carta. (Hipótese técnica não aprovada: tamanho padrão de TCG, 63 × 88 mm, por compatibilidade com protetores — `ART-05`.)
- Orientação (retrato/paisagem; se varia por categoria).
- Proporção da janela de ilustração vs. área de texto.
- Ilustração de borda a borda (full art) como variante?
- Verso da carta (único para todo o jogo?).
- Legibilidade em tamanho físico **e** em telas pequenas do digital.

## 5. Diretrizes de ilustração

Pendências `[PENDENTE]`:

- **Origem das ilustrações:** artistas contratados, ilustração própria, IA generativa ou combinação. Afeta direitos de uso, custos e comercialização — **decisão crítica** (`ART-03`).
- Modelo de briefing de ilustração (o que cada pedido de arte precisa conter).
- Fluxo de aprovação de arte (rascunho → revisão → final).
- Crédito de artista na carta.
- **Registro de origem e licença** de cada arquivo em `assets/illustrations/` (formato a definir: planilha, arquivo de metadados ao lado da imagem etc.).

## 6. Requisitos técnicos de arte (para impressão e digital)

Itens técnicos levantados pela engenharia — **não aprovados**, apenas para orientar a discussão (`ART-06`, `[EM AVALIAÇÃO]`):

- Impressão costuma exigir 300 dpi no tamanho final, área de sangria e margem de segurança; valores exatos dependem da gráfica.
- Guardar arquivos-fonte em camadas e exportações separadas para impressão e para tela.
- Perfil de cor para impressão (CMYK) vs. tela (sRGB) precisa ser planejado desde o início.

---

## Registro de decisões

### Aprovadas
- **ART-01** `[APROVADO]` Identidade visual própria; Pokémon TCG não é referência visual. — 2026-12-14, diretor.

### Em avaliação
- **ART-05** `[EM AVALIAÇÃO]` Tamanho físico padrão de TCG (63 × 88 mm) — hipótese da engenharia.
- **ART-06** `[EM AVALIAÇÃO]` Requisitos técnicos de impressão (seção 6) — hipótese da engenharia.

### Pendentes
- **ART-02** `[PENDENTE]` Atmosfera e estilo artístico.
- **ART-03** `[PENDENTE]` Origem das ilustrações (artistas, própria, IA, mista) e política de direitos.
- **ART-04** `[PENDENTE]` Composição da carta (depende de REG-09 e GDD-04).
- **ART-07** `[PENDENTE]` Fluxo de briefing e aprovação de arte.
- **ART-08** `[PENDENTE]` Registro de origem/licença dos assets.

### Ideias futuras
- **ART-09** `[IDEIA FUTURA]` Variantes de arte (alternativa, full art) como item de colecionismo.
