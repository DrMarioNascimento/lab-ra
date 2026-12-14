# C2 — condução docente

## Resultado executado

**Dez sessões docentes independentes completaram o ciclo de criação ao balanço recarregado.** As notas foram **10 / 10 / 10 / 10 / 10 / 10 / 10 / 10 / 10 / 10**, com média aritmética **10/10**, superior ao corte estrito de 9/10. Não houve exceção JavaScript nessas sessões.

Foram abertas dez salas, com quatro participantes de teste por sala, quatro equipes e duas questões-base por etapa. O percurso incluiu desempates conceituais e sorteios registrados quando necessários. As dez salas encerraram **52 questões** no total, com **208 oportunidades de resposta**, um erro e uma omissão programados por sessão. Esses números descrevem o ensaio, não resultados de alunos reais.

O relatório completo é [evidencias/docente.json](evidencias/docente.json). Ele contém a configuração de cada tela, os registros que sustentam cada item, o livro de envios, os resultados esperados e as notas individuais.

| Perfis | Largura | Altura | Evidência |
|---|---:|---:|---|
| 1 e 6 | 320 px | 844 px | Navegador emulado |
| 2 e 7 | 390 px | 844 px | Navegador emulado |
| 3 e 8 | 430 px | 844 px | Navegador emulado |
| 4 e 9 | 1280 px | 900 px | Navegador emulado |
| 5 e 10 | 1360 px | 900 px | Navegador emulado |

## Régua fixada antes da bateria

Cada item vale um ponto. Item não executado fica pendente; uma falha não é compensada por um item diferente.

| Item | Adaptação ao professor que não joga | Prova executada |
|---:|---|---|
| 1 | Ação principal e estado reconhecíveis. | Presença de comandos na espera, pergunta, explicação, transição e final; convite visível. |
| 2 | Layout sem rolagem horizontal. | Comparação de `scrollWidth` e largura da janela em cada fase inspecionada. |
| 3 | Controles principais com pelo menos 44 × 44 px. | Medidas dos botões, campos e seletores visíveis e habilitados, inclusive modais. |
| 4 | Operação confirmada no estado e na tela. | Início, pausa, retomada e avanço observados no Firestore emulado e na interface. |
| 5 | Planejar ou revisar não executa a ação. | Editar configuração não cria sala; abrir retirada ou encerramento e fechar o modal não retira nem encerra. |
| 6 | Recarga preserva os dados devidos. | Retomar a mesma sala após recarregar pausa a partida e mantém equipes, pergunta e respostas já aceitas. |
| 7 | Balanço legível e coerente. | Valores da tela comparados com o livro independente de envios: acertos, respostas, omissões e quantidade de questões. |
| 8 | Avanço único e sem interrupção. | Dois acionamentos consecutivos da confirmação encerram uma única questão e aumentam a sequência uma vez. |
| 9 | Histórico acessível após concluir. | Balanço e todas as questões encerradas permanecem disponíveis depois de outra recarga e retomada. |
| 10 | Valores e sessões independentes. | Estados finais de todas as salas comparados após conduzir outras salas e retomar uma sala anterior. |

O professor não é jogador do campeonato; **C1 não se aplica a esse papel**. Sua operação é avaliada aqui por C2. A experiência do participante possui uma bateria própria.

## Diagnóstico e correções

A primeira tentativa identificou seletores de equipe com aproximadamente **26,28 × 44 px** na espera de 320 px. A bateria foi interrompida; os demais itens continuaram pendentes. A correção fez o nome ocupar sua própria linha e definiu largura mínima do seletor. O registro permanece em [docente-C2-diagnostico-alvos.json](evidencias/docente-C2-diagnostico-alvos.json).

O reteste dessa correção identificou largura de documento de **323 px** para uma janela de 320 px. O conteúdo mínimo do convite expandia a grade. Foram ajustadas as colunas da grade, a largura mínima dos seus filhos e a tipografia do código na menor largura. O registro está em [docente-C2-diagnostico-largura.json](evidencias/docente-C2-diagnostico-largura.json).

Depois dessas duas correções, **a bateria completa de dez sessões foi executada novamente e passou**. Os relatórios interrompidos não receberam notas globais inventadas.

## Reproduzir

No diretório `chaveamento-muscular/qa`, com as dependências instaladas conforme o README:

```sh
npm run bundle
npx firebase emulators:exec --only firestore,auth --project demo-chaveamento-muscular --config firebase.json "node teacher.mjs"
```

O servidor HTTP local usa a porta 8881; os emuladores usam 8792 e 9098. O comando grava um novo `teacher-report.json` e capturas em `teacher-screenshots/`. Esses resultados de novas execuções não substituem silenciosamente as evidências versionadas.

## Limites e interpretação

O ensaio usa Chromium isolado, a interface real do aplicativo, o transporte real de `network.js`, os emuladores de Authentication/Firestore e as regras de referência versionadas. Cada sessão docente tem contexto de navegador separado; todas usam a mesma conta fictícia autorizada do ambiente de teste. Os quatro participantes por sala enviam pedidos pelo SDK sob identidades emuladas distintas, sem interfaces de aluno. Nenhum estado da partida é modificado diretamente para completar o fluxo.

Isso demonstra o funcionamento observado da condução nesse ambiente. Não representa dez pessoas jogando, login Google de produção, dispositivos físicos, a rede da universidade, satisfação ou aprendizagem. C2 não equivale à régua ponderada de produção. Os relatórios preservam os limites de cada evidência.
