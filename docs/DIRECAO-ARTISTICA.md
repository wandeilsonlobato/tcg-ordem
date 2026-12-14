# DIREÇÃO ARTÍSTICA

**Propósito:** definir referências visuais, atmosfera, estilo artístico, composição das cartas e diretrizes de ilustração.
**Área:** Arte · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> Este documento trata do **olhar e do sentimento** da arte. Elementos sistemáticos (paleta, tipografia, símbolos, molduras) ficam em `IDENTIDADE-VISUAL.md`.
> A identidade visual deve ser **própria**: o universo de inspiração e o Pokémon TCG não são modelos visuais a copiar.

---

## 1. Atmosfera `[APROVADO]`

> Origem: briefing "Direção de arte e design system" do ChatGPT, trazido e aprovado pelo diretor em 2026-12-14.

A experiência deve transmitir a sensação de um **sistema digital de uma organização investigativa secreta**, combinando horror paranormal, investigação, colecionismo premium e interface tática moderna.

**Palavras-chave:** investigação paranormal · horror moderno · arquivos confidenciais · tecnologia tática · colecionismo premium · interface cinematográfica · design editorial.

**Evitar:**
- Fantasia medieval genérica.
- Aparência de template de IA.
- Textos gerados dentro de imagens.
- Ornamentação excessiva.
- Excesso de efeitos e partículas.
- Interface semelhante a painel administrativo genérico.

Ainda `[PENDENTE]`: nível de horror gráfico aceitável (depende da faixa etária — GDD-05).

## 1A. Movimento e animação `[APROVADO]`

| Nível | Onde | Tratamento |
|---|---|---|
| Navegação | Troca de telas, menus | Discreto |
| Inspeção | Carta em destaque | Inclinação 3D (tilt), reflexos e holografia |
| Eventos especiais | Abertura de pacotes, raridades altas | Cinematográfico |

- Suporte a dispositivos móveis, desempenho adequado e respeito à preferência do sistema por **movimento reduzido**.
- Animações nunca alteram a lógica do jogo.

### Sequência de abertura de pacotes `[APROVADO]`
1. Apresentação do pacote.
2. Interação para abrir.
3. Ruptura e animação do invólucro.
4. Revelação individual das cartas.
5. Efeitos proporcionais à raridade.
6. Registro das cartas na coleção.

Com opção de **revelar todas** de uma vez.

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
- A ilustração é um **arquivo independente, sem textos ou atributos incorporados** `[APROVADO]` — 2026-12-14. Nome, atributos e efeitos são sempre sobrepostos pelos componentes da carta.
- O protótipo usa **ilustrações abstratas provisórias** (SVG originais, sem figuras do universo de inspiração), marcadas como placeholder `[EM AVALIAÇÃO]`.

## 6. Requisitos técnicos de arte (para impressão e digital)

Itens técnicos levantados pela engenharia — **não aprovados**, apenas para orientar a discussão (`ART-06`, `[EM AVALIAÇÃO]`):

- Impressão costuma exigir 300 dpi no tamanho final, área de sangria e margem de segurança; valores exatos dependem da gráfica.
- Guardar arquivos-fonte em camadas e exportações separadas para impressão e para tela.
- Perfil de cor para impressão (CMYK) vs. tela (sRGB) precisa ser planejado desde o início.

---

## Registro de decisões

### Aprovadas
- **ART-01** `[APROVADO]` Identidade visual própria; Pokémon TCG não é referência visual. — 2026-12-14, diretor.
- **ART-02** `[APROVADO]` (parcial) Atmosfera, palavras-chave e lista do que evitar (seção 1). Estilo de ilustração continua pendente (ART-02b). — 2026-12-14, diretor (briefing ChatGPT).
- **ART-10** `[APROVADO]` Ilustração como arquivo independente, sem texto. — 2026-12-14, diretor.
- **ART-11** `[APROVADO]` Três níveis de animação, suporte a movimento reduzido e sequência de abertura de pacotes (seção 1A). — 2026-12-14, diretor.

### Em avaliação
- **ART-05** `[EM AVALIAÇÃO]` Tamanho físico padrão de TCG (63 × 88 mm) — hipótese da engenharia. O protótipo usa a proporção 63:88.
- **ART-06** `[EM AVALIAÇÃO]` Requisitos técnicos de impressão (seção 6) — hipótese da engenharia.
- **ART-12** `[EM AVALIAÇÃO]` Ilustrações abstratas provisórias do protótipo.

### Pendentes
- **ART-02b** `[PENDENTE]` Estilo artístico das ilustrações.
- **ART-03** `[PENDENTE]` Origem das ilustrações (artistas, própria, IA, mista) e política de direitos.
- **ART-04** `[PENDENTE]` Composição da carta (depende de REG-09 e GDD-04).
- **ART-07** `[PENDENTE]` Fluxo de briefing e aprovação de arte.
- **ART-08** `[PENDENTE]` Registro de origem/licença dos assets.

### Ideias futuras
- **ART-09** `[IDEIA FUTURA]` Variantes de arte (alternativa, full art) como item de colecionismo.
