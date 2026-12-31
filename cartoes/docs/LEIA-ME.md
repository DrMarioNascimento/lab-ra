# Lado Certo · Efeito Dominó · Ponto Certo

Três Jogos de Aprendizagem em Fisiologia, modo solo, com um motor só e um banco por unidade.
As mecânicas vieram de tipos de atividade do Mosaico Sala (cartões de classificar, corrente de causa e efeito e termômetro), refeitas para um aluno sozinho no celular.

| Jogo | O que o aluno faz | Verbo | Relógio | Vidas |
| --- | --- | --- | --- | --- |
| Lado Certo | lê um caso e toca no lado em que ele fica (2 ou 3 colunas) | Compreender | 16 s por caso | 3 |
| Efeito Dominó | escolhe o que vem logo depois, peça por peça (5 peças por corrente, 2 correntes por fase) | Analisar | não tem | 3 |
| Ponto Certo | põe 4 ou 5 casos numa linha entre dois extremos e confere | Avaliar | não tem | não tem |

## Endereços

`cartoes/lado-certo/?u=UNIDADE`, `cartoes/efeito-domino/?u=UNIDADE`, `cartoes/ponto-certo/?u=UNIDADE`

UNIDADE: `celular`, `muscular`, `osteoarticular`, `cardiovascular`, `respiratorio`. Sem `?u=`, a página mostra a lista de assuntos.

## Pastas

- `motor/jogo.js`: os três jeitos de jogar. `window.MODO` (definido em cada página) escolhe qual.
- `motor/carrega.js`: lê `?u=` e carrega o banco.
- `motor/curso.js` e `motor/estilo.css`: cópias próprias da série (base: Sobe ou Cai?).
- `dados/UNIDADE.js`: `window.CARTOES = { u, titulo, lado, domino, ponto }`, três fases em cada jogo.

## Regras

- Lado Certo: acerto +2; da terceira seguida em diante, +1 a cada acerto; erro ou tempo esgotado tira uma vida. Conclui com 70 % de acertos.
- Efeito Dominó: peça certa +2; corrente inteira sem erro +3; erro tira uma vida e mostra a peça certa. As peças erradas são passos que só vêm adiante na mesma corrente ou afirmações falsas. Conclui com 70 % das peças.
- Ponto Certo: ponto exato +3; uma casa ao lado +1. Conclui com o máximo menos 4 pontos (uma troca entre vizinhos ainda passa).
- Progresso por jogo e unidade, no aparelho: `cartoes-MODO-UNIDADE-v1`.

## Conteúdo

90 casos no Lado Certo, 30 correntes no Efeito Dominó e 69 casos no Ponto Certo, escritos a partir das aulas das unidades 1 a 5.
Para acrescentar: seguir o formato do banco. No Efeito Dominó cada corrente tem 5 peças em ordem estrita (cada uma causa direta da seguinte) e 2 falsas. No Ponto Certo, `p` vai de 1 (primeiro extremo) até o número de casos, sem repetir.

## Ícones

Os três ícones (`icones/lado.webp`, `domino.webp`, `ponto.webp`) são provisórios, desenhados por código. `vida.webp` e `estrela.webp` são cópias próprias vindas do Sobe ou Cai?.
Prompts para gerar os definitivos (3D, fundo transparente, quadrado, 1024 px):

1. **Lado Certo**: "Ícone 3D de jogo, estilo brinquedo brilhante: um cartão creme caindo entre duas caixas abertas, uma verde-água e uma amarela, sobre base azul arredondada, luz suave de estúdio, sombras macias, alto acabamento, sem texto, fundo transparente."
2. **Efeito Dominó**: "Ícone 3D de jogo, estilo brinquedo brilhante: fileira de quatro peças de dominó creme, a primeira em pé e as outras tombando em sequência, sobre base coral arredondada, faísca amarela pequena na primeira peça, luz suave de estúdio, sem texto, fundo transparente."
3. **Ponto Certo**: "Ícone 3D de jogo, estilo brinquedo brilhante: uma régua horizontal escura com cinco botões redondos creme e um marcador amarelo em forma de gota apontando para um deles, sobre base lilás arredondada, luz suave de estúdio, sem texto, fundo transparente."

Depois de gerar, salvar em `cartoes/icones/` com os mesmos nomes e, com os nomes `lado-certo.webp`, `efeito-domino.webp` e `ponto-certo.webp`, em `ef-flashcards/jogos/` do site Fisiologia Interativa.


## Ícones (30/12/2026)

Os três ícones provisórios foram trocados por ícones 3D próprios (`icones/lado.webp`, `domino.webp`, `ponto.webp`). Os anteriores ficaram com o sufixo `_SUBSTITUIDO_2026-12-30`.
