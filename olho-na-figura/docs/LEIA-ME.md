# Olho na Figura

Jogo solo, para fora de sala, da unidade de membrana e potenciais. A pergunta aparece e a resposta é um toque no lugar certo da figura. Depois do toque, quem joga diz quanta certeza tem.

## Regras

- Toque na figura e depois a certeza. Para trocar o toque antes de apostar, é só tocar de novo.
- Pontos: Chute +1 / 0, Acho que sim +2 / −1, Tenho certeza +4 / −4.
- Três vidas por fase. Perde uma quem erra dizendo "Tenho certeza".
- A cada 4 acertos seguidos: +3.
- O tempo corre só até o toque na figura.
- Fase concluída com 70% de acertos e alguma vida. Concluir libera a seguinte.
- No fim, dois quadros: o que foi errado com certeza e o que foi acertado no chute.

## Fases e figuras

| Fase | Figura | Banco | Sorteia | Tempo |
|---|---|---|---|---|
| 1 · A membrana | A: fora, dentro e sete caminhos de transporte (letras A a G) | 14 | 8 | 26 s |
| 2 · A régua de milivolts | B: +62, +30, 0, −55, −70, −90, −95 mV | 12 | 7 | 24 s |
| 3 · O potencial de ação | C: curva com sete trechos (A a G) | 13 | 8 | 22 s |
| 4 · Dedução na figura | as três | 14 | 8 | 22 s |
| 5 · A sinapse | D, sinapse química (7 peças) | 12 | 8 | 24 s |
| 6 · Água e tonicidade | E, a mesma hemácia em três soluções de NaCl | 9 | 7 | 24 s |

As fases 5 e 6 entraram em 30/12/2026 para o jogo cobrir a unidade inteira (sinapse, osmose e tonicidade). Ficam depois da fase 4 para não mexer no progresso já guardado no aparelho de quem jogou.

As figuras são desenhadas em código (`motor/figuras.js`, SVG), com os valores da aula: Na⁺ 142 fora e 14 dentro, K⁺ 4 fora e 140 dentro, repouso −70 mV, limiar −55 mV, pico +30 mV, EK −95 mV, ENa +62 mV, repouso do músculo −90 mV. Na figura da membrana as peças não têm nome: a leitura é pelo desenho e pela legenda.

## Arquivos

- `motor/jogo.js`, `motor/estilo.css`, `motor/figuras.js`.
- `membrana/dados.js`: `window.ONF.perg`. Cada pergunta tem `f` (fase), `fig` (A, B ou C), `q`, `ok` (zonas aceitas), `r` (resposta em palavras) e `pq` (porquê).
- `icones/`: marca, régua, onda e alvo gerados no Grok (folha em `docs/folha-icones.jpg`); membrana, estrela e coração são cópias dos ícones da Dedução Fisiológica.
- Progresso no aparelho, sem login: `olho-na-figura-membrana-v1`.

## Conteúdo

As perguntas seguem as duas aulas da unidade: Transporte de membrana e Potenciais de membrana e potenciais de ação (lidas dos arquivos do PC em 28/12/2026).

## Testes (28/12/2026)

`docs/testes/onf.js` (puppeteer): partida perfeita conclui as quatro fases limpas em 320, 390 e 430 de largura; 0 erro de página; 0 estouro de largura; 0 botão menor que 44 px; progresso mantido ao recarregar; fase trancada não abre; tempo esgotado tratado. Jogador simulado que acerta 80% conclui as fases em até duas tentativas em 82 a 98% das vezes, conforme a fase; quem toca ao acaso não passa da fase 1.

Limites conhecidos: em tela de 320 por 568 a tela de jogo passa da altura e pede rolagem; nessa tela a menor zona tocável tem cerca de 30 px de largura. Falta teste em iPhone de verdade, escuta do som e jogador real.


## Atualização de 28/12/2026 (noite)

- Treze perguntas das fases 3 e 4 ganharam a pergunta de motivo (`mot`): depois do toque certo, o cartão de cima pergunta o porquê, com duas opções. Vale +1 e não tira ponto.
- Verbo de Bloom em todas as perguntas (`bloom`): 3 lembrar, 27 entender, 3 aplicar, 20 analisar.
- Pergunta de curso na entrada e papel de estágio por curso; `q_lic` e `q_bach` recontam a pergunta para outro curso.
