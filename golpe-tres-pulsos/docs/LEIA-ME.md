# O Golpe dos Três Pulsos

Jogo solo, para fora de sala, da unidade de músculo. Nasceu do rascunho "GDD Dedução Fisiológica" de 28/12/2026. Quem joga tem três pulsos iguais e muda só o momento de cada um para cumprir a meta da tranca. Abrir não basta: é preciso dizer o que fez a diferença, com grau de certeza.

## Contexto

Alguém trancou os cofres de um banco com uma tranca copiada do músculo: só obedece a pulsos iguais, três por tentativa. A TI tentou aumentar a força do pulso e não abriu. Quem joga faz estágio em fisiologia e foi chamado pela polícia. Cada caso é um cofre; o boato é o palpite de alguém da equipe (TI, segurança, chaveiro, gerente).

## Ciclo do caso

1. Boato e aposta (a aposta pode mudar sem custo e reaparece no fim).
2. Bancada: programar os pulsos 2 e 3 e disparar. A curva anterior fica pontilhada para comparar.
3. Pista que selou: pergunta com certeza (Chute +1 / 0, Acho que sim +2 / −1, Tenho certeza +4 / −4).
4. Laudo e reviravolta, também com certeza.
5. Carimbo. Estrela para quem fecha sem erro. Abrir em até 2 disparos vale +2.

Três vidas por caso; perde uma quem erra dizendo "Tenho certeza". Sem vidas, o caso é arquivado e pode ser jogado de novo. Fechar um caso libera o seguinte.

## Variação a cada partida (28/12/2026)

- O pulso 1 não sai mais sempre da marca 0: a cada partida ele fica na marca 0, 1, 2 ou 3, em rodízio, e cofres vizinhos começam em marcas diferentes. Metas, janelas, pulso preso e textos acompanham o deslocamento (no `casos.js`, `{m4}` quer dizer "marca 4 contada a partir do pulso 1").
- Os oito cofres trocam a meta em rodízio (`alts`); os cinco que só mudavam de posição ganharam metas novas em 28/12 à noite (somação parcial, janela com 9, pulso preso em outra marca, janela mais tarde, janela mais cedo). Os três primeiros a ter variação: A tranca apressada (pico 12 ou 14), O reforço secreto (18, 24 ou 28) e O cofre com pressa (12 até a marca 3, 14 até a marca 3, 9 até a marca 2).
- Cinco tentativas por carga: na quinta sem abrir, o alarme toca, sai uma vida e a contagem recomeça. Sem vidas, o cofre fica trancado e pode ser jogado de novo.
- Régua dos pulsos de 0 a 15, leitura até a marca 21. A tabela abaixo mostra a meta com o pulso 1 na marca 0.

## Modelo

Régua de 0 a 15 para os pulsos, leitura até a marca 21. Cada pulso soma a sequência 0, 3, 6, 5, 3, 1, 0 a partir da sua marca; a força em cada marca é a soma das parcelas. No caso com recrutamento, a segunda unidade motora dobra a força. As marcas e as unidades são fictícias, e o aviso aparece na tela e no manual. O modelo representa a soma de respostas mecânicas de uma mesma unidade motora; não soma potenciais de ação.

## Casos

| Caso | Meta | Soluções possíveis |
|---|---|---|
| A tranca apressada | pico de 12 ou mais | 2 |
| Pausa total | força zera antes de cada pulso | 1 |
| A trava que não pode fechar | 8 ou mais nas marcas 4 a 6 | 2 |
| A chave delicada | pico entre 9 e 11, pulso 2 preso na marca 1 | 10 |
| A janela mudou | 8 ou mais nas marcas 5 a 7 | 1 |
| O pico inocente | pico de 12 ou mais e janela 4 a 6 | 1 |
| O reforço secreto | pico de 18 ou mais (só com recrutamento) | 38 |
| O cofre com pressa | 12 ou mais até a marca 3 | 1 |

Todo caso começa numa configuração que não cumpre a meta.

## Arquivos

`casos.js` (`window.GOLPE`), `motor/base.js` (certeza, vidas, som, progresso), `motor/jogo.js`, `motor/estilo.css`, `icones/`. Progresso no aparelho: `golpe-tres-pulsos-v1`. A marca (porta de cofre) foi gerada no Grok; os demais ícones são cópias dos da Dedução Fisiológica.

## Testes (28/12/2026)

`docs/testes/golpe.js`: todas as combinações de pulsos em 12 partidas seguidas de cada cofre (toda variação tem solução e nenhuma começa resolvida); alarme na quinta tentativa conferido; partida perfeita fecha os oito casos sem erro em 320, 390 e 430 de largura; 0 erro de página; 0 estouro de largura; 0 botão menor que 44 px; progresso mantido ao recarregar; errar com certeza tira vida. Em 320 por 568 algumas telas pedem rolagem.

Falta: iPhone de verdade, som no aparelho, jogador real e a escala solo.
