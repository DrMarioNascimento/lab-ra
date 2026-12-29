# Sobe ou Cai?

Jogo solo, para fora de sala. Algo muda no corpo e quem joga diz, contra o relógio, se cada variável sobe, cai ou fica igual. Depois diz quanta certeza tem.

Duas versões, com o mesmo motor:

| Pasta | Tema | Situações | Respostas |
|---|---|---|---|
| `coracao/` | Coração e pressão | 29 | 74 |
| `respiracao/` | Respiração e pH | 30 | 77 |

## Regras

- Três toques por rodada: a seta (Sobe, Cai, Fica igual) e depois a certeza.
- Pontos: Chute +1 / 0, Acho que sim +2 / −1, Tenho certeza +4 / −4.
- Três vidas por fase. Perde uma quem erra dizendo "Tenho certeza".
- Corrente inteira certa: +3.
- O tempo corre só até a escolha da seta. Tempo esgotado conta como erro sem perda de pontos.
- A fase é concluída com pelo menos 70% de acertos e alguma vida sobrando. Concluir libera a seguinte.
- No fim de cada fase aparecem dois quadros: o que foi errado com certeza e o que foi acertado no chute.

## Fases

1. Um de cada vez: uma mudança, uma variável (14 s).
2. Em corrente: uma mudança puxa de três a cinco variáveis (12 s).
3. O tempo muda tudo: a mesma variável em momentos diferentes (11 s).
4. Vida real: remédio, treino e doença (10 s).

Cada partida sorteia parte do banco: 7 situações na fase 1 e 3 nas outras.

## Arquivos

- `motor/jogo.js` e `motor/estilo.css`: iguais para as duas versões.
- `<versão>/dados.js`: `window.SOC`, com `sit` (situações). Cada situação tem `f` (fase), `cena` e `itens`; cada item tem `v` (variável), `q` (quando, opcional), `r` (`s`, `c` ou `i`) e `pq` (porquê, mostrado depois da resposta).
- `icones/`: ícones próprios do jogo. As setas e a marca foram geradas no Grok (folha em `docs/folha-icones.jpg`); coração, pulmão e estrela são cópias dos ícones da Dedução Fisiológica.
- Progresso no aparelho, sem login: `sobe-ou-cai-coracao-v1` e `sobe-ou-cai-respiracao-v1`.

## Conteúdo

As situações seguem as aulas das unidades de cardiovascular e de respiratório e reaproveitam os mecanismos já usados na Dedução Fisiológica dessas unidades. O caso da crise de ansiedade cruza com o cálcio iônico da unidade de osso.

## Testes (28/12/2026)

`docs/testes/soc.js` (puppeteer). Nas duas versões: partida perfeita conclui as quatro fases limpas em 320, 390 e 430 de largura; 0 erro de página; 0 estouro de largura; 0 botão menor que 44 px; nenhuma tela de jogo mais alta que a janela; progresso mantido ao recarregar; fase trancada não abre; tempo esgotado tratado. Jogador simulado que acerta 80% conclui as fases em até duas tentativas em 87 a 98% das vezes; quem responde ao acaso quase nunca passa da fase 1.

Falta: teste em iPhone de verdade, escuta do som no aparelho e jogador real.


## Atualização de 28/12/2026 (noite)

- Pergunta de curso na entrada e papel de estágio por curso. Oito situações da fase Vida real têm `cena_lic` ou `cena_bach`.
- Verbo de Bloom em todas as situações (`bloom`): fase 1 aplicar; fases 2 a 4 analisar.
- Limite conhecido: na versão Respiração, em tela de 664 px de altura, a tela de jogo passa 2 px.
