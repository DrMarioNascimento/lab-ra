# Sistemas em Corrida: compilação e transporte Firestore

O caminho estático não usa as funções TanStack ou Postgres do pacote validado inicialmente. Esse pacote permanece preservado em histórico. O motor, os oito grupos, o GLB original e a composição do telão 16:9 são os mesmos. O projeto Firebase já utilizado pelo DERIVA é compartilhado; a corrida não precisa acessar dados de seus jogos.

## Compilação

1. Com Node 24: `npm ci`, `npm run typecheck:corrida`, `npm run test:organismo` e `npm run build:corrida`.
2. Preencher os identificadores públicos da aplicação Web própria, conforme `.env.corrida.example`. Sem configuração o ensaio local funciona, mas a sala da turma não abre. Não incluir credenciais de serviço, Analytics ou usar Firebase Hosting.
3. Para teste local, usar `demo-corrida` (`VITE_CORRIDA_EMULATOR=1`) com Auth e Firestore emuladores e autorização de professor fictício. As opções de emulador não devem estar no build de publicação.
4. `dist-corrida` é o artefato a publicar sob `/sistemas-em-corrida/` no Lab-RA. O branch de fontes e seu lockfile permanecem intactos; não sobrescrever o índice-fonte pelo índice compilado. Ligar o card só após teste HTTPS.

## Autoridade e recuperação

A Mesa requer login Google verificado e autorização privada. Grupos e telão usam identidades de sessão; o código da sala não concede privilégios de Mesa. Cada grupo recebe apenas comandos e sinais próprios, mais a projeção comum. O telão não recebe controles completos nem votos individuais. A associação e posse são atômicas; a renovação normal é a cada 7,3 s, com retorno ao piloto em 12 s sem confirmação. Cada posse tem geração própria, validada nas regras também para votos. A renovação funciona por relógio de rede, independente dos quadros do navegador. Não manter abas inativas por períodos longos, pois o navegador pode suspender temporizadores. Quando a posse for perdida, é necessário retomá-la explicitamente.

A Mesa calcula a corrida localmente. A votação usa época e vínculo do autor com a posse; empates não fecham a urna. Salvamentos da Mesa conferem a revisão anterior em transação e não passam por fila de escrita offline. Em navegadores com Web Locks, o app veta duas Mesas na mesma sala e no mesmo navegador; operar sempre com uma Mesa por sala, inclusive entre dispositivos. Recarregar a aba da Mesa recupera o estado confirmado sem retomar automaticamente a prova. Encerramento explícito interrompe as atualizações aos grupos e ao telão; a validade da sala é limitada mesmo sem encerramento. Limpeza administrativa, quando necessária, deve afetar exclusivamente o namespace da Corrida.

## Tráfego (estimativa, não medição)

A Mesa publica as projeções visíveis a cada 4,8–5,5 s durante a corrida, e o estado privado de recuperação aproximadamente a cada 10 s. Mudanças importantes (largada, pausa, confirmação de votação, chegada, ocupação) antecipam a sincronização; quadros de animação não são sincronizados, e a Mesa não repete snapshots idênticos enquanto parada. O grupo em posse acompanha um único documento privado, que inclui a projeção comum; não mantém em paralelo ouvintes de telão e posse. A Mesa abre ouvintes de votos apenas enquanto a urna está aberta. Cada grupo tem até duas antecipações curtas de comandos, recompostas à razão de uma por minuto; o pulso normal sempre inclui o último comando.

Ensaio de orçamento para 45 min reais com oito grupos, um telão e uma Mesa, mesmo no intervalo visível mais curto:

| Parcela | Hipótese | Leituras estimadas |
|---|---|---:|
| Projeções visíveis | 563 ciclos × 9 clientes × (1 resultado + 2 dependências das regras) | 15.201 |
| Posse | Até 3.336 pulsos × (1 dependência de escrita + 2 na observação pela Mesa + 2 na rechecagem de acesso do grupo) | 16.680 |
| Publicação da Mesa | 563 transações × (1 leitura de revisão + até 2 dependências) | 1.689 |
| **Subtotal projetado** | Sem contar ingresso inicial, votação, transições, reconexões ou DERIVA | **33.570** |

Até aproximadamente 8.700 gravações no mesmo cenário, antes dos eventos de partida. Esses números são um cálculo conservador de operações, não medição de cobrança. O volume agregado do projeto Spark depende de eventuais partidas paralelas e do próprio DERIVA. Verificar uso real e limites no console antes de liberar turmas que excedam o ensaio. Fonte: [cobrança de leituras dependentes e listeners](https://firebase.google.com/docs/firestore/pricing#cloud-firestore-security-rules) e [cotas gratuitas](https://firebase.google.com/docs/firestore/quotas#free-quota).

Smoke em Chromium e emuladores locais: Mesa autorizada fictícia, aluno anônimo, posse de um grupo, voto, apuração e renovação por mais de 15 s passaram. Não valida oito pessoas, trânsito no host público, Google OAuth real ou duração total de uma turma.
