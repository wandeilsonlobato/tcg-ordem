# REGRAS — Regras do TCG

**Propósito:** reservar e organizar a construção das regras oficiais do jogo.
**Área:** Game design · **Dono:** ChatGPT · **Aprovação:** diretor
**Última atualização:** 2026-12-14

> **Nenhuma regra foi definida.** Este documento lista apenas os **tópicos** que precisarão ser decididos.
> Não preencha tópicos com suposições. Propostas entram como `[EM AVALIAÇÃO]`; somente o diretor marca `[APROVADO]`.
> A engenharia só implementa regras `[APROVADO]`, citando o código do item (ex.: `REG-05`).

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

## Tópicos a definir

Todos com status `[PENDENTE]`.

### Fundamentos
- **REG-01** Objetivo da partida e condições de vitória/derrota.
- **REG-02** Número de jogadores e formato básico de partida.
- **REG-03** Componentes necessários para jogar (deck, marcadores, dados, tabuleiro/playmat…).

### Preparação
- **REG-04** Regras de construção de deck (tamanho, cópias por carta, restrições).
- **REG-05** Preparação da partida (embaralhar, mão inicial, quem começa, mulligan).

### Estrutura da partida
- **REG-06** Estrutura do turno (fases e ordem).
- **REG-07** Recursos: como se paga para jogar cartas (se houver custo).
- **REG-08** Zonas de jogo (mão, deck, descarte, campo, outras).

### Cartas
- **REG-09** Anatomia da carta: que informações cada carta possui (depende de GDD-04).
- **REG-10** Comportamento de cada categoria de carta (depende de GDD-04).
- **REG-11** Atributos numéricos (se houver) e seu significado.

### Interação
- **REG-12** Conflito/combate: se existe e como funciona.
- **REG-13** Efeitos, habilidades e palavras-chave.
- **REG-14** Ordem de resolução, timing e respostas.
- **REG-15** Condições e estados persistentes.

### Estrutura competitiva
- **REG-16** Formatos de jogo (ex.: padrão, livre, limitado).
- **REG-17** Política de banimentos e rotação de coleções.

### Referência
- **REG-18** Glossário de termos oficiais.
- **REG-19** Casos especiais e esclarecimentos.
- **REG-20** Diferenças entre físico e digital, se houver (depende de GDD-07).

---

## Registro de decisões

### Aprovadas
- Nenhuma.

### Em avaliação
- Nenhuma.

### Pendentes
- REG-01 a REG-20 (lista acima).

### Ideias futuras
- Nenhuma registrada.
