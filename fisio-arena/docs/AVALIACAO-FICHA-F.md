# Fisio Arena · Defesa imune (solo): ficha F e decisões

Documento de projeto, não vai para o jogador. 25/12/2026. Base: Fisio_Arena_GDD_v1.1. Régua: guia v1.1, ficha F, corte acima de 9.

**Tudo é simulado. Quem avaliou criou o jogo. Não houve pessoas jogando nem teste em iPhone físico.**

## A pergunta do GDD: escolher o alvo muda o resultado?

Com os números de partida do GDD, não mudava: qualquer estratégia vencia. As rotas, o ritmo e a velocidade foram recalibrados, o que o GDD permite. As fases 2 e 3 são acréscimo.

| Conclusão das fases 1/2/3 | |
|---|---|
| Vai em quem chega antes ao tecido | 100/100/91% |
| Vai na mais próxima de si | 50/30/9% |
| Vai na que acabou de entrar | 0/0/0% |
| Atira sem parar / fica parado | 0/0/0% |
| Experiente | 100/99/90% |
| Mediano | 99/89/88% |
| Iniciante | 86/81/61% |

200 partidas por perfil e fase. Nas fases 1 e 2, perseguir a mais próxima ainda vence com frequência; só a fase 3 barra esse atalho.

## Alvos (os mesmos dos outros jogos)

Iniciante passa a fase 1 em 70%; cada fase mais difícil; nenhuma derruba mais da metade de quem passou a anterior; mediano em aperto na fase 3; atalho no máximo 10%. **Cumpridos na bateria principal.** Também cumpridos com os perfis lento e apressado (200 partidas cada).

O motor ficou determinado por busca com jogadores simulados, e a bateria final usou outras sementes. A precisão, a reação e o conhecimento de cada perfil são suposição.

## Notas

| F1 | F2 | F3 | F4 | F5 | F6 | F7 | F8 | F9 | F10 | F11 | F12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10 | 10 | 10 | 9,5 | 10 | 10 | 9,5 | 10 | 10 | 10 | 10* | 10 |

F4: o experiente quase não sente aperto nas fases 1 e 2. F7: o atalho só é barrado na fase 3. *Conforto do som não ouvido. Diversão, imersão e gratificação avaliam só as condições.

## Regras mantidas do GDD

Arena 24×14, 150 s, 24 bactérias, vitória com homeostase ≥ 60 e ≥ 20 capturas, −12 por passagem, −5 por tiro no tecido, contato −20, volta em 5 s, 3 cargas a 1,5 s, especial 18 s, esquiva 4 s, sinal 3 s, pontos 10C + 2H − 5D. 20 capturas e 4 passagens = 52, 304 pontos, derrota.

## Conferido pela interface (844×390, 568×320 e em pé 390×844)

Três fases vencidas com dois dedos; partida refeita pelos comandos gravados dá o mesmo resultado; voltar ao centro cancela sem custo; perder o foco ou toque interrompido não dispara; treino completo; nenhum botão sobreposto ou menor que 44 px.

## Diferenças do GDD

- Celular em pé: a cena gira sozinha e fica deitada.
- Botão de som no topo, além dos sete. Som, tela cheia e pausa têm 44 px, menos que os 48 px do GDD.
- Ajustes de lugar dos botões valem para as duas orientações (a cena é sempre deitada).
- Tela cheia no iPhone depende de adicionar à Tela de Início.
- Outras arenas, cooperação e campeonato: não feitos.

## Segunda versão (25/12/2026, pedido do professor)

- Vasos no lugar das fibras: arteríola, vênula e vaso linfático, distribuídos em vários níveis do campo (3, 4 e 5 por fase), com células correndo dentro.
- Três feridas no alto e à esquerda, uma no alto ao centro e uma embaixo ao centro. Nenhuma fica atrás dos controles.
- Câmera em perspectiva, chão em relevo com capilares, tecido em degraus e feridas em cratera.
- Caminhos curvos, sem encostar nos vasos (folga mínima de 1,05 unidade). Velocidades e entradas recalibradas.
- Simplificação: os tamanhos não estão em escala, e o neutrófilo de verdade consegue atravessar a parede da vênula.

## Terceira versão: a captura (25/12/2026)

- Queixa do professor: soltar no verde às vezes não capturava. Causas: comando ignorado enquanto a célula engolia a anterior; dedo rolando ao soltar; bactéria perto demais, com o ângulo mudando rápido.
- Correção: alvo travado quando fica verde (tolerância proporcional à distância) e fila de um comando enquanto a célula está ocupada. Teste pela tela, com o dedo tremendo ao soltar: de 84% para 100% (200 tentativas); com a célula ocupada, de 0 em 16 para 11 em 12.
- A trava vai além da ajuda de mira de 4 graus prevista no GDD e vale para todos.
- Alcance de 2,7/2,6/2,3 para 4/3,8/3,6 unidades; bactérias mais rápidas para compensar. Os jogadores simulados passaram a usar a mesma trava.
- "Atirar" virou "Capturar"; pseudópode e fagocitose visíveis; o treino começa com uma demonstração em câmera lenta.

## Quarta versão: uma etapa da defesa por fase (25/12/2026)

- Fase 1, Fagocitose: 16 bactérias, uma de cada vez, 2 min, meta de 11. Fases 2 e 3: 24 bactérias, 2 min 30 s, meta de 20.
- Fase 2, Anticorpos: 1 em cada 3 tem cápsula e só pode ser capturada depois do anticorpo (opsonização). O botão Anticorpo substitui o Sinal do GDD.
- Fase 3, Inflamação: a célula gasta em 6 capturas e é trocada na vênula; capturar a menos de 3 unidades do tecido custa 4 de homeostase; 1 em cada 5 tem cápsula.
- Mira verde só quando a captura vai dar certo; dourada na cápsula sem anticorpo; cinza sem carga ou com a célula gasta.
- Simulação (200 por perfil, fases 1/2/3): iniciante 100/75/63%, mediano 100/92/85%, experiente 100/99/88%; só a mais próxima 100/27/12%; sem usar anticorpo 100/0/0%. O atalho da fase 3 passa do alvo de 10%. A fase 1 não tem aperto nem barra atalho, por escolha: é a de aprender. As notas da ficha F não foram refeitas para esta versão.
- Simplificações: anticorpo aplicado pelo jogador; 6 capturas por célula; troca instantânea; tamanhos fora de escala; vênula como único ponto de saída.
- Visual: fundo escuro, luz de contorno, hemácias nas feridas, partículas no plasma, vinheta.

## Ciclo com o guia 1.2 (27/12/2026)

Guia em `docs/ESCALAS_v1.2.md` (raiz do LAB-RA). Além dos atalhos antigos, o jogo foi medido com **quem joga bem e ignora uma regra**. Quem avaliou também fez as mudanças. Não houve pessoas jogando nem iPhone físico.

| Campo | Registro |
|---|---|
| Ficha, eixo, fase | F, F7 (ganho de conhecimento), fase 3 |
| Nota obtida e corte | F7 8,0 no diagnóstico com o atalho novo; corte acima de 9 |
| Fonte da evidência | Motor, 300 partidas por perfil e fase, duas sementes; tela em 844×390, 568×320 e 390×844 |
| **O que joga a nota para cima?** | Sem anticorpo ninguém passa as fases 2 e 3 (0%). Quem vai sempre na bactéria mais nova ou fica parado também não (0%) |
| Exemplo a reaproveitar | A mira muda de cor conforme a regra (dourada na cápsula sem anticorpo, cinza com a célula gasta): a pessoa vê por que não deu certo |
| **O que joga a nota para baixo?** | Quem nunca ia à vênula passava a fase 3 em 30%: a troca acontecia sozinha quando a célula passava perto. Quem ia sempre na bactéria mais perto passava a fase 3 em 8 a 13% |
| Correção prioritária | A troca agora pede parar 0,6 s junto da vênula, com o aviso "chamando outra…". Na fase 3, bactérias um pouco mais rápidas (1,84 para 1,88) e célula um pouco mais rápida (2,97 para 3,03) |
| Reteste | Mesmos perfis e sementes, mais "não troca na vênula" e "mais perto" com o nível do mediano |
| Resultado após o ajuste | Fase 3: não troca na vênula 6–8%; mais perto 4–8% (4–7% com o nível do mediano). Iniciante 100/72/50–55% (entre quem passou a anterior: 72% e 53–57%); mediano 100/88–93/83–84%, em aperto na fase 3 em 47–50%; experiente 100/98/86–87%. **F4 9,5 e F7 9,5** |

Seguem valendo as duas ressalvas de antes: o experiente quase não sente aperto nas fases 1 e 2, e os atalhos só são barrados de vez na fase 3 (na fase 2, "mais perto" ainda passa em 25 a 36%). A regra "não lutar colado no tecido" não tem atalho medido: nenhum jogador simulado desvia do tecido de propósito.
