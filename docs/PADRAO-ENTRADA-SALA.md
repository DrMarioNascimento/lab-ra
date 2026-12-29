# Padrão de entrada, preparo e condução de sala

Vale para toda atividade **em grupo, conduzida só pelo professor** (Ética e Fisiologia), em especial as que estão no PRISMA. Modelo: Comitê de Ética Profissional. Só muda a paleta de cada jogo.

**Não vale** para atividade em modo solo: ela é livre e não usa este documento. Projetos com entrada própria já pronta (como o Eita!, em teste aberto e com imagens próprias) ficam como estão.
Onde a atividade de grupo ainda não tem projeto, cria-se no padrão. O professor informa qual será a sala.

## 1. Tela inicial (igual em todos)
- Dois cartões: **Participar** (código da sala + botão Entrar) e **Conduzir** (professor).
- Conduzir: botão roxo com cadeado, "Só o Professor tem a chave" (login Google autorizado), e botão **Abrir telão**.
- Aluno não precisa de cadastro. Entra por código ou QR.
- Linguagem coloquial, direta, sem marca de gênero. Marca do jogo por extenso.

## 2. Três modos de condução (o professor escolhe ao criar a sala)
| Modo | Quem comanda | Telão | Entrada dos alunos |
|---|---|---|---|
| **Só celular** | celular do professor | não usa | liberada na hora; QR e código aparecem no celular |
| **Só telão** | o próprio telão (PC/TV, mouse ou teclado) | é o painel do professor | liberada pelo botão no telão; QR e código ficam no telão |
| **Celular + telão** | celular do professor | público, só mostra | sala nasce travada; o professor conecta o telão e libera |

Regra: o painel do professor tem **as mesmas funções** em qualquer modo. O que muda é só onde ele aparece. No modo Só telão, os controles ficam num menu recolhível que não aparece para a turma (ou em tela do professor separada do que se projeta).

## 3. Preparo da sala (professor, antes de liberar)
1. Escolher caso/versão, tempo e opções do jogo.
2. Escolher o modo (seção 2).
3. Ver a lista de quem já abriu o link e aguarda (sem entrar).
4. Organizar a turma quando o jogo pedir (grupos, funções, sorteio).
5. Tocar em **Liberar entrada**. Antes disso ninguém entra.
6. **Iniciar** só habilita com o mínimo de pessoas que o jogo exige.

## 4. Entrada do aluno
- Digita o **nome** (mínimo 2 letras) e escolhe **um emoji** numa grade única.
- Grade única para todos os jogos com **40 emojis**, **sem 🐸**. Até 40 alunos, ninguém repete (o já escolhido aparece apagado). Acima de 40, pode repetir. Fisiologia pode ter emojis do corpo (🫀🫁🦴💪🧠), sem sapo.
- O emoji é o ícone do aluno no telão, nas listas e nos rankings.
- Nome repetido na sala: o app pergunta "Sou eu, voltar" ou "Não sou eu, mudar o nome".
- Depois de entrar: o **manual curto** abre com botão "Entendi" e fica no "i". Deve instigar a curiosidade.
- Mensagem de espera: "Você está na sala. Aguarde o professor começar."

## 5. Poderes do professor (iguais em todos os jogos)
- **Expulsar da sala** (o nome fica livre).
- **Liberar reentrada** de quem caiu da internet (mesmo nome e emoji).
- **Ver quem está online** e há quanto tempo sem sinal.
- **Pausar / retomar**.
- **Ir para outra etapa**, com confirmação.
- **Encerrar a aula**: celulares e telão mostram "Aula encerrada". Os dados ficam guardados e dá para reabrir.
- **Sair** do painel sem encerrar a sala.
- Ação destrutiva sempre pede confirmação em frase clara.

## 6. Telão (opcional)
- Mostra só informação pública. Gabarito e avisos ficam no painel do professor.
- Botão de **tela cheia** sempre visível; em tela cheia ocupa toda a tela disponível.
- Conecta digitando o código da sala.
- Telas muito visuais: cores, ícones, desenhos; conteúdo separado por tema em páginas navegáveis.

## 7. Simulador
Todo jogo de sala tem `/simulador`: telão em cima, turma simulada embaixo, comandado pelo celular. Serve para testar o jogo sem alunos reais.

## 8. Proteção do professor
- O login Google existe porque **aluno não conduz atividade**: só o professor autorizado cria e comanda a sala. O PRISMA em si é só do professor.
- Lista de autorizados no Firebase do projeto.
- Nunca copiar a proteção das Atividades Extras para os escapes públicos, nunca removê-la.
- Domínio de cada site precisa estar autorizado no Firebase Authentication do projeto usado.

## 9. Fora do padrão
- Atividades em **modo solo** (Escapes, Dilema do Bonde, Operações op-1 a op-16, Limiar Ético um-dia sem sala): livres, sem este documento. Só entram se virarem atividade de grupo conduzida pelo professor.
- **Eita!**: projeto à parte, em teste aberto, com imagens próprias.

## 10. Situação atual (20/12/2026)
| Atividade | Falta para o padrão |
|---|---|
| Comitê, Mosaico Vila / Vila Ética | emoji do aluno; modo Só telão |
| Íon Race, Chaveamento, OSTEON | tela inicial Participar/Conduzir, preparo com liberar entrada, expulsar e reentrada completos, `/simulador`, trocar a lista de ícones (tirar 🐸) |
| Limiar Ético (sala) | liberar entrada, expulsar, telão completo, `/simulador` |
| DERIVA Tripulação | **no padrão desde 20/12/2026** (mantém a sala própria `salasEtica`) |

Escopo agora: **só as atividades que estão no PRISMA**. Ordem: Íon Race, Chaveamento, OSTEON, depois as demais de grupo do PRISMA. Um jogo por vez, testado do começo ao fim (celular, telão, professor). Dúvida na implantação: perguntar ao professor.
Unidade 4: ainda falta criar a atividade de grupo. Unidade 5 e demais: o professor informa qual será. Nota mínima das escalas: fica como está (atividade competitiva).

## 10-A. Situação em 29/12/2026

| Atividade | Onde | Situação |
|---|---|---|
| Operações de sala (16), Íon Race, Chaveamento Muscular, OSTEON, VAR (3), TR Lab da sala | PRISMA | Entrada no padrão, com as três formas de conduzir, e painel **Turma · relatórios** (PDF, imagem e CSV) |
| Mosaico Vila Ética | Site de Ética | No padrão desde 29/12/2026: figurinha, Como você conduz (celular + telão, só celular com a tela da vila no celular, só telão com o painel em gaveta), Liberar entrada e Turma · relatórios |
| DERIVA Tripulação | Site de Ética | No padrão desde 20/12/2026. Em 29/12/2026 ganhou Turma · relatórios (um cartão por barco) |
| Limiar Ético | Site de Ética e lab-ra | Hoje é atividade individual. A sala ao vivo ficou só como arquivo histórico; não há sala para padronizar |
| Casos Éticos | Site de Ética | Atividade individual. O professor só gera um link que fixa o caso; não há sala |
| Comitê de Ética Profissional | Repositório próprio | Modelo do padrão. Tem liberar entrada, expulsar, reentrada e relatório em CSV. Não tem figurinha nem as formas "só celular" e "só telão" |
| Cópias do lab-ra (Mosaico Vila, Mosaico Vila Ética, DERIVA) | lab-ra | Não recebem esta padronização: o lab-ra é o laboratório e a referência é o PRISMA |

O componente da turma (`turma-ao-vivo.js`) tem cópia própria em cada projeto.

## 11. Gravação na sala: cada pessoa no próprio documento (28/12/2026)

Regra: ninguém além de quem conduz edita o documento da sala. Cada participante grava só no que é dele, em uma de duas formas:

- **Documento próprio:** `salas/{id}/jogadores/{uid}` (ou `equipes/{uid}`, `alunos/{id}`). A regra do banco só deixa a pessoa escrever onde o `uid` é o dela.
- **Ação avulsa:** `salas/{id}/acoes/{autoId}` (ou `pedidos/{autoId}`). Cada toque vira um documento novo, e só o navegador de quem conduz junta as ações e atualiza o estado.

Motivo: com trinta celulares escrevendo no mesmo documento, as gravações colidem, refazem e atrasam. Com um documento por pessoa ou por ação, não há disputa.

Situação conferida em 28/12/2026 (Mosaico Loop corrigido em 29/12/2026):

| Atividade | Como grava | Situação |
|---|---|---|
| Operações de sala (16) | `salas/{id}/equipes/{uid}` | Dentro da regra |
| Íon Race, Chaveamento Muscular, OSTEON, VAR (3), TR Lab da sala | `jogos/{c}/pedidos/{autoId}`; só quem conduz grava o estado | Dentro da regra |
| Mosaico Vila, DERIVA Tripulação | `salas/{c}/pedidos/{autoId}`; só quem conduz grava o estado | Dentro da regra |
| Limiar Ético (sala) | `sessoes/{codigo}/alunos/{id}` | Dentro da regra |
| Mosaico Loop, sala conduzida | `mosaico/{salaId}/jogadores/{uid}`; só quem conduz grava a sala | Dentro da regra |
| Mosaico Loop, sala cooperativa entre amigos (até 6 pessoas) | Documento único `loopRooms/{code}`: cada pessoa grava uma vez, ao entrar ou sair, e depois só quem abriu a sala avança | Fora do desenho, mas sem disputa de gravação na prática. Fica como está. |
