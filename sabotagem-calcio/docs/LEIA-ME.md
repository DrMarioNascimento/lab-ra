# Sabotagem do Cálcio

Jogo solo, para fora de sala, da unidade de osso e cálcio. Usa a mecânica "seguir o sinal" do rascunho "GDD Dedução Fisiológica" de 28/12/2026 (Sabotagem muscular), levada para a regulação do cálcio. O cálcio do sangue saiu do lugar; quem joga inspeciona as estações, acha a que falhou e prova.

## Ciclo do caso

1. O caso e o boato, com os três passos na tela. Sem toque no mapa aqui (a aposta inicial no mapa saiu em 28/12: parecia acusação). O boato reaparece no fim, ao lado do que a investigação mostrou.
2. Investigação: 3 fichas por passagem; cada toque abre a leitura de uma estação. Acabaram as fichas, dá para abrir nova passagem; as leituras abertas continuam valendo.
3. Acusação com certeza (Chute +1 / 0, Acho que sim +2 / −1, Tenho certeza +4 / −4). Só vale com a prova aberta: a leitura da estação acusada e, em alguns casos, o álibi de quem vem antes. Acusação certa sem prova volta para a inspeção, sem perda.
4. Laudo e reviravolta com certeza.
5. Carimbo. Estrela para quem fecha sem erro e numa passagem só. Resolver na primeira passagem vale +2.

Três vidas por caso; perde uma quem erra dizendo "Tenho certeza".

## Variação e curso (28/12/2026)

- A lista tem oito gavetas. Cada gaveta sorteia, em rodízio, uma variante do seu quadro do sangue: cálcio baixo (4 variantes: paratireoides, rim, osso, fígado), no limite de baixo (3: pele, comida, intestino), alto (2: paratireoides, megadose) e total × livre (2: pH alto, albumina baixa). São 11 casos escritos; a primeira volta não repete nenhum.
- Três casos são novos: O fígado que não entrega, O intestino mais curto e O exame que assusta. O do intestino não está na aula da unidade (ressalva: aguarda aprovação do professor).
- Na primeira vez, o jogo pergunta o curso (Educação Física Bacharelado, Educação Física Licenciatura ou Fisioterapia). A resposta fica no aparelho, na chave `fisiologia-curso-v1`, e vale para todos os jogos solo. É só direcionamento: dá para trocar no botão "Curso" da lista. `?curso=lic` no endereço fixa o curso sem perguntar.
- O papel muda com o curso (estágio numa escola, numa clínica ou num programa de treino e reabilitação), e alguns casos têm a cena recontada (`cena_lic`, `cena_bach`).

## Estações

Pele, fígado, rim (ativa a vitamina D), comida e suplementos, intestino, paratireoides, sangue (sempre visível), pH e albumina, osso, rim (segura o cálcio).

## Casos

| Caso | Sangue | Onde o recado se perdeu | Prova exigida |
|---|---|---|---|
| O formigamento depois da cirurgia | cálcio baixo | paratireoides | PTH |
| Leite sem sol | cálcio no limite | pele | pele |
| O rim cansado | cálcio baixo | rim (ativação da vitamina D) | rim e fígado |
| O suplemento que não entra | cálcio no limite | comida (oxalato e fitato) | comida e vitamina D ativa |
| O osso que não responde | cálcio baixo | osso (osteoclasto freado) | osso e PTH |
| Cálcio de sobra | cálcio alto | paratireoides | PTH |
| A megadose | cálcio alto | suplemento de vitamina D | suplemento e PTH |
| As mãos em garra | cálcio total normal | pH e albumina | pH e albumina |

Os mecanismos seguem a aula da unidade (PTH em osso, rim e intestino; vitamina D em pele, fígado e rim; hipocalcemia e hipercalcemia; megadose de vitamina D; alendronato; pH e cálcio iônico). O caso do alendronato é um modelo didático: a queda do cálcio aparece numa semana de pouca ingestão.

## Arquivos

`casos.js` (`window.SABOTAGEM`), `motor/base.js`, `motor/jogo.js`, `motor/estilo.css`, `icones/`. Progresso no aparelho: `sabotagem-calcio-v1`. Sol, fígado, rim, intestino, glândula, prato, balança e a marca (cabo cortado) foram gerados no Grok (`docs/folha-icones.jpg`); sangue, osso, estrela, carimbo e coração são cópias dos da Dedução Fisiológica.

## Testes (28/12/2026)

`docs/testes/sabo.js`: partida perfeita fecha os oito casos em 320, 390 e 430 de largura; 0 erro de página; 0 estouro de largura; 0 botão menor que 44 px; progresso mantido ao recarregar; prova insuficiente devolve para a inspeção sem perda; acusação errada com certeza tira vida; fichas e nova passagem conferidas. Em 320 por 568 algumas telas pedem rolagem.

Falta: iPhone de verdade, som no aparelho, jogador real e a escala solo.
