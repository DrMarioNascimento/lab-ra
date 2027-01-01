# Algoritmo Vital · documento de projeto

Versão 1.0 · 31 de dezembro de 2026 · © Prof. Mário César Nascimento, PhD · Fisiologia Interativa

Nasceu do FisioGênese (GDD 1.0 e 1.1). Mudou o centro: em vez de construir um organismo e otimizar, o jogo entrega um problema e o aluno testa hipóteses até o organismo atravessar.

## Em uma frase

Neste jogo você vive o papel de quem programa o organismo: monta a resposta em peças, numa ordem, testa e lê só o resultado.

## Decisões do professor (conversa de 31/12/2026)

| Decisão | Como entrou no jogo |
|---|---|
| Jogo solo, fora de sala, totalmente independente | Sem sala, sem professor, sem conta. O jogo julga sozinho. Progresso no aparelho. |
| O jogo põe um problema e o aluno testa hipóteses | Cada sala é um problema. Cada teste é um plano executado. O diário guarda os testes para comparar. |
| O retorno é a consequência: "Falhou! Sua decisão levou a queda de pressão a níveis críticos!" | Toda falha é "Falhou no passo N! Sua decisão levou…", com a variável e o número. |
| Sem gráfico: só retornar o resultado | O resultado é texto. As luzes da porta mostram até que passo o organismo chegou. |
| Como uma sala de escape | Seis salas trancadas. A porta abre quando o organismo atravessa o desafio. |
| Atender ao verbo Criar (Bloom revista) | Não há alternativas prontas. O aluno gera a hipótese, planeja a sequência e produz o plano. |
| Peças, arrastar e soltar numa ordem, botões + e −, como um algoritmo montado | Bandeja de peças, trilha de passos, + e − em cada peça. O encaixe é igual em todas as peças. |
| Criar é integrar | As salas juntam sistemas. As três últimas pedem dois ou mais ao mesmo tempo. |

## O ciclo de uma sala

1. Ler o problema: o que o organismo enfrenta, como ele está agora e o que muda em cada passo.
2. Montar o plano: uma peça por passo, ou nenhuma (manter como está). Regular com + e −.
3. Executar: o organismo percorre os passos. Para no primeiro passo em que um limite estoura.
4. Ler o resultado: a consequência, com a variável e o número. Nada de gráfico.
5. Mudar o plano e testar de novo, ou seguir para a próxima sala.

## Regras

- **Peça vale dali para a frente.** Até outra peça mudar a mesma coisa. Bebida e sal agem só no passo em que entram.
- **Uma peça por passo.** A ordem é uma escolha de prioridade: o que o organismo resolve primeiro.
- **Cinco tentativas por organismo.** Acabaram, chega outro organismo, com números diferentes. O plano fica na trilha.
- **Teste em branco é grátis.** Executar sem peça mostra o problema sem resposta e não gasta tentativa.
- **Plano repetido não conta.** O jogo avisa e não gasta tentativa.
- **Pistas.** A primeira abre depois de duas falhas na sala; a segunda, depois de quatro. São conceitos, não respostas.
- **Três estrelas por sala.** Abrir a porta; abrir em até 3 tentativas; marca de mestre (um alvo fisiológico mais fino).
- **Sequência.** Conta as aberturas seguidas sem esgotar um organismo.
- **Cada sala tem três variantes.** A ideia é a mesma, os números mudam.

## As seis salas

| Sala | Sistemas | Problema | Peças | Passos | Marca de mestre |
|---|---|---|---|---|---|
| 1 · Fôlego | Respiração | O esforço sobe e o gás carbônico também | Respirações, Volume de ar | 5 de 1 min | Movimentar no máximo 125 L de ar |
| 2 · Pressão | Coração e vasos | Perda de sangue | Batimentos, Força, Veias, Arteríolas | 6 de 1 min | Terminar com débito de pelo menos 4,5 L/min |
| 3 · Calor | Calor, pele, coração | Uma hora de corrida num dia quente | Pele, Suor, Batimentos, Água, Ritmo | 6 de 10 min | Até 38,9 °C, ritmo cheio, perda de água de até 1% |
| 4 · Sal | Água, sal e célula | Quatro horas suando | Água, Isotônico, Sal | 8 de 30 min | Sódio de 138 a 142 mmol/L e perda de água de até 1,2% |
| 5 · Altitude | Respiração e coração | Subir a pé a 2.400 m | Respirações, Volume de ar, Batimentos, Força | 6 de 1 min | Terminar com até 140 bpm |
| 6 · Prova | Integração | Aquecer, correr, subir, dar o tiro final e parar de repente | Batimentos, Força, Arteríolas, Veias, Depois do esforço | 8 de 2 min | Terminar com lactato de até 2 mmol/L |

A ordem foi definida pela dificuldade medida com os jogadores simulados (ver `AVALIACAO-FICHA-F.md`), não pela ordem das unidades.

## O que cada sala ensina

- **Fôlego.** O que limpa o gás carbônico é a ventilação alveolar, não o volume-minuto. Espaço morto.
- **Pressão.** Pressão = débito × resistência. Retorno venoso e volume sistólico. O custo de fechar arteríolas. Pressão alta sangra mais.
- **Calor.** O calor sai em duas etapas (sangue até a pele, suor evaporando). A pele disputa sangue com o músculo.
- **Sal.** O sódio é a conta entre o sal e a água do corpo. Desidratação, hiponatremia por excesso de água e osmose na célula.
- **Altitude.** Equação do gás alveolar. Hiperventilar ajuda até certo ponto. Menos oxigênio por litro pede mais litros.
- **Prova.** O coração precisa se antecipar ao esforço. Parar em pé de repente derruba a pressão; a volta à calma segura.

## Taxonomia de Bloom revista

| Processo do Criar | Onde aparece |
|---|---|
| Gerar | A hipótese sobre o que está limitando o organismo, a partir da consequência lida. |
| Planejar | A ordem das peças diante do que muda em cada passo. |
| Produzir | O plano montado e executável. |

Cada variante tem milhares de planos que abrem a porta (de 0,2% a 12% dos planos possíveis, conforme a sala). Não existe uma resposta única.

## Tela e comandos

- Celular em pé primeiro. Funciona de 320 px a computador.
- Arrastar e soltar, ou tocar na peça e depois no passo. Tudo também pelo teclado.
- Alvos de toque de pelo menos 44 px. A cor nunca vai sozinha: cada peça tem desenho e nome.
- Som feito na hora, com botão de silenciar. Tela cheia no padrão dos outros materiais.
- O manual abre na primeira entrada, em três passos, com "Entendi". Depois fica no "i".
- Pergunta de curso (Bacharelado, Licenciatura, Fisioterapia): muda só a cena de cada sala.

## Arquivos

| Arquivo | Papel |
|---|---|
| `motor/fisiologia.js` | Modelo do organismo. Puro, sem tela. |
| `motor/execucao.js` | Peças, limites, metas, execução do plano e frases do resultado. Puro. |
| `salas.js` | As seis salas, as variantes e os textos. |
| `motor/estado.js` | Progresso no aparelho (`algoritmo-vital-v1`). |
| `motor/arrasto.js` | Arrastar e soltar por ponteiro. |
| `motor/som.js`, `motor/icones.js` | Sons e desenhos das peças. |
| `motor/jogo.js` | Telas e comandos. |
| `docs/MODELO.md` | Equações, fontes e simplificações. |
| `docs/testes/` | Jogadores simulados, teste de tela e resultados. |
| `../tests/algoritmo-vital.test.mjs` | Testes do motor e das salas. |

## Fora desta versão

- Unidade 3 (osso): o modelo é de minutos a horas, e a adaptação do osso leva meses.
- Peça de condição ("se a pressão cair, então…").
- Envio do resultado ao professor.
- Ícones 3D próprios para as peças e para a marca (ver `ICONES-PROMPTS.md`).

## Rotatividade (1/jan/2027)

A cada entrada na sala, e a cada organismo novo, a bandeja muda a ordem das peças e cada peça encaixa com um valor sorteado da sua lista. A ordem e os valores nunca repetem os da entrada anterior. O aluno não consegue decorar posição nem número de toques: precisa ler o valor e decidir pela fisiologia.
