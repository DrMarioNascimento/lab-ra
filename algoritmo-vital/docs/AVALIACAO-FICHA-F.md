# Algoritmo Vital · avaliação pela ficha F (jogos solo)

**Projeto:** Algoritmo Vital · **Versão:** 1.0 (31/12/2026) · **Escala:** F. Jogos solo: EGameFlow + GUESS-18, sem a parte social (guia de escalas v1.2) · **Escopo:** as seis salas, as três variantes de cada uma, celular em pé (320, 390 e 430 px) e computador.

**Quem avaliou:** quem fez o jogo também o avaliou. Não houve pessoas jogando nem iPhone de verdade.

**Evidência usada:** motor (`tests/algoritmo-vital.test.mjs`, 7 testes), jogadores simulados (`docs/testes/robos.cjs`, 400 sessões por perfil e por sala, três sementes) e tela em navegador sem janela (`docs/testes/tela.cjs`, 222 verificações).

**Bloqueadores definidos antes:** sala sem saída; resultado que não corresponde ao plano; comando principal inacessível em 320 px; erro de página; conteúdo fisiológico com direção errada.

## Jogadores simulados

Cada robô lê a consequência do resultado, escolhe uma correção e testa de novo. São 5 tentativas por organismo e o robô desiste com 30.

| Perfil | "sabe" | O que quer dizer |
|---|---:|---|
| Iniciante | 0,45 | Em 45% das vezes escolhe uma correção que faz sentido para a consequência lida |
| Mediano | 0,70 | Idem, 70% |
| Experiente | 0,92 | Idem, 92% |
| Não sabe o conteúdo | 0 | Muda o plano ao acaso |
| Procura atalho | — | Testa planos prontos (tudo no máximo, a mesma peça em todos os passos, rodízio) sem ler o resultado |

**Origem dos números: suposição de projeto.** Não vêm de literatura nem de partida real. Suposições a mais: quem acerta a correção também prevê qual das correções plausíveis leva o organismo mais longe; as pistas do jogo só ajudam quem já sabe alguma coisa. Com partidas reais, comparar tentativas por sala e taxa de abertura e ajustar.

## Números-alvo (definidos antes da bateria final)

| Verificação | Alvo |
|---|---|
| F4.1 | Iniciante abre a sala 1 em mais de 50% das sessões |
| F4.2 | Mediano: a média de tentativas não cai de uma sala para a seguinte (tolerância de 0,2) |
| F4.3 | De uma sala para a seguinte, a taxa de abertura cai no máximo 15 pontos (mediano) e 25 pontos (iniciante) |
| F4.4 | Mediano: mais de 50% das sessões têm ao menos um "quase" (falha no penúltimo passo ou depois) em cada sala |
| F4.5 | Experiente: a marca de mestre sai na primeira abertura em menos de 100% das sessões, da sala 2 em diante |
| F7.1 | "Não sabe o conteúdo" abre a última sala em menos de 5% das sessões |
| F7.2 | "Procura atalho" abre 0 sala |
| F7.3 | Na segunda vez (organismo novo, partindo do plano que abriu), a média de tentativas é menor que na primeira |
| F8.2 | Todo botão visível com pelo menos 44 × 44 px |

## Resultado da bateria final (semente 20261231, com as pistas do jogo)

| Sala | Iniciante | Mediano | Experiente | Não sabe | Atalho |
|---|---|---|---|---|---|
| 1 · Fôlego | 100% · 4,1 | 100% · 3,3 | 100% · 3,0 | 77% · 12,5 | 0% |
| 2 · Pressão | 99% · 4,9 | 100% · 3,4 | 100% · 2,9 | 56% · 14,0 | 0% |
| 3 · Calor | 80% · 6,3 | 93% · 3,7 | 98% · 2,3 | 5% · 17,1 | 0% |
| 4 · Sal | 100% · 5,0 | 100% · 4,6 | 100% · 3,9 | 36% · 19,7 | 0% |
| 5 · Altitude | 98% · 7,5 | 100% · 6,7 | 99% · 6,5 | 17% · 16,4 | 0% |
| 6 · Prova | 94% · 9,2 | 96% · 7,0 | 97% · 6,2 | 3% · 17,2 | 0% |

Cada célula: sessões que abriram a porta · média de tentativas de quem abriu. As saídas completas das três sementes e da bateria sem pistas estão em `docs/testes/resultados/`.

Outros números da mesma bateria, perfil mediano: "quase" em 74% a 100% das sessões; segunda vez em 1,1 a 2,9 tentativas; marca de mestre na primeira abertura em 89%, 47%, 0%, 2%, 94% e 29% das sessões (salas 1 a 6).

## Ficha F

Cada dimensão tem cinco verificações de 2 pontos. Corte: mais de 9, sem arredondar.

| Dimensão | R1 | R2 | R3 | Evidência na versão final | Estado |
|---|---:|---:|---:|---|---|
| F1 Concentração | 8,0 | 10 | 10 | Sempre há peça para encaixar; organismo esgotado é trocado. Explicação da peça numa linha fixa acima da bandeja. No máximo dois avisos juntos. Nenhuma animação de enfeite depois do primeiro encaixe. | Demonstrado |
| F2 Clareza da meta | 10 | 10 | 10 | Meta em uma frase na capa. Primeiro gesto mostrado por uma peça-fantasma. Cada sala diz o que muda e marca as peças novas. Cada peça explica o que faz ao ser tocada. Barra de portas, luzes e contador de tentativas. | Demonstrado |
| F3 Retorno | 10 | 10 | 10 | Som e movimento em toda ação. A falha traz o passo, a variável e o número. O resultado fica na tela até o toque. A abertura mostra a chegada e "Por que funcionou". "Para a marca de mestre" aponta o que melhorar. | Demonstrado |
| F4 Desafio | 8,0 | 10 | 10 | Alvos F4.1 a F4.5 cumpridos nas três sementes e na bateria sem pistas (ver quadro acima). | Demonstrado em simulação |
| F5 Autonomia | 9,0 | 10 | 10 | Nenhuma variante sem saída (teste do motor). Teste em branco e plano repetido não gastam tentativa. Toque triplo em Executar gasta uma. Limpar tem Desfazer. Não há relógio. Recarga preserva plano e progresso. | Demonstrado |
| F6 Imersão e envolvimento | 10 | 10 | 10 | Três variantes por sala. Porta, cadeado, luzes e som contam a mesma situação. "Quase" frequente. Recomeçar em um toque. Estrelas, recorde e marca de mestre dão motivo para voltar. | Condições demonstradas; envolvimento real pendente |
| F7 Ganho de conhecimento | 8,0 | 10 | 10 | Alvos F7.1 a F7.3 cumpridos. Equações com fonte em `MODELO.md` e valores de repouso conferidos em teste. Cada sala declara o que o modelo deixa de fora. | Demonstrado em simulação; falta a conferência do professor |
| F8 Facilidade de jogar | 8,8 | 10 | 10 | Manual em três passos e gesto mostrado. Todos os botões com 44 px ou mais em 320, 390 e 430 px. Valores inteiros em 320 px. Mesmo comando nas seis salas. Zero erro de página. | Demonstrado em navegador simulado |
| F9 Diversão (condições) | 9,0 | 10 | 10 | Primeira ação em um toque. Execução em cerca de 2 segundos. Organismo novo, peças novas por sala e a virada do fim da Prova. Sequência de aberturas e estrela de poucas tentativas. Derrota curta, sem castigo. | Condições demonstradas; diversão real pendente |
| F10 Gratificação pessoal | 10 | 10 | 10 | Recorde de tentativas por sala. Progresso guardado. Marca de mestre ligada a um alvo fisiológico. Diário mostra a evolução dos testes. Nenhuma frase diminui quem errou: a falha fala do organismo. | Condições demonstradas |
| F11 Som | 10 | 10 | 10 | Sons diferentes para passo certo, falha, porta e mestre. Silenciar em um toque, guardado. Tudo o que o som diz também está na tela. Volume baixo e sons curtos. | Demonstrado no código; som no aparelho pendente |
| F12 Visual | 9,5 | 9,5 | 9,5 | Luzes, cadeado e contorno do passo distinguem os estados. Cor sempre com desenho e nome. Peças com o mesmo volume e encaixe. Foco da tela na trilha. Meio ponto a menos: os desenhos das peças são provisórios, em linha, ao lado de ícones 3D. | Demonstrado; ícones 3D das peças pendentes |

Narrativa e liberdade criativa (GUESS-18, opcionais): criar faz parte da tarefa. O guia não traz verificações para elas; fica o registro de que cada variante tem de 0,2% a 12% de planos que abrem a porta, ou seja, milhares de saídas diferentes.

**Resultado:** na rodada 3, todas as dimensões aplicáveis passam de 9. Nenhum bloqueador no escopo testado.

## Rodadas

| Rodada | O que foi feito | Pior nota | Correção |
|---|---|---|---|
| 1. Diagnóstico | Primeira bateria completa e primeiro teste de tela | F1, F4 e F7 com 8,0 | Ver os registros abaixo |
| 2. Correção e reteste | Mesmos cenários e perfis, semente 20261231 | F12 com 9,5 | Nenhuma |
| 3. Confirmação | Sementes 7 e 99 e bateria sem pistas; tela em três larguras e no computador | F12 com 9,5 | Encerrar |

### Registros das notas baixas da rodada 1

| Dimensão | O que joga a nota para cima | O que joga a nota para baixo | Correção e reteste |
|---|---|---|---|
| F1 (8,0) | A trilha e a bandeja ficam sempre à vista | Ao tocar numa peça, um aviso grande cobria o topo da trilha por 3 segundos, em 320 px | A explicação da peça foi para uma linha fixa acima da bandeja. Reteste: o texto aparece na linha e nada cobre a trilha |
| F4 (8,0) | A dificuldade já crescia de sala em sala para o mediano | Na Prova, a taxa de abertura do mediano caía de 99% para 83%. A faixa de pressão de chegada reprovava quem deitava o organismo no fim | A chegada da Prova passou a pedir pressão de pelo menos 70 mmHg. Reteste: 96% |
| F5 (9,0) | Plano repetido e teste em branco já não gastavam tentativa | Limpar apagava o plano sem volta | Limpar ganhou Desfazer. Reteste na tela |
| F7 (8,0) | Atalhos já não abriam nenhuma sala | O robô que não sabe o conteúdo abria a última sala em 6% das sessões | A Prova ganhou um passo (subida) e passou a oito passos. Reteste: 3% a 4% |
| F8 (8,8) | Comando igual em todas as salas | O botão de tirar a peça tinha 38 px (34 px em tela de 320). Valores longos apareciam cortados em 320 px | Botão com 44 px. Rótulos mais curtos ("16/min", "caminhar", "1,5 g") e quebra em duas linhas em tela estreita |
| F9 (9,0) | Tom crescente a cada passo que acende | Não havia recompensa para acertos em sequência | Sequência de aberturas sem esgotar um organismo, mostrada no resultado e na capa |

Correções de fisiologia feitas durante a rodada 1, antes das notas: caminhar devagar depois do tiro final deixava a pressão em 58 mmHg (o coração voltava para 110 bpm; passou a 120 bpm e a bomba muscular da caminhada foi corrigida); o lactato passou a subir e ser retirado ao mesmo tempo, para um passo de 10 minutos não decidir a sala sozinho.

## O que não foi testado

- Pessoas jogando: diversão, envolvimento, aprendizagem e tempo para aprender os comandos.
- iPhone de verdade: arrastar com o dedo, som, tela cheia e barra do Safari.
- Conferência do conteúdo pelo professor (modelo, limites e textos de "Por que funcionou").
- A página publicada: só foi conferido se abre e se os arquivos carregam.
