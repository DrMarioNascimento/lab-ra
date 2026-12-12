# Sistemas em Corrida: compilação e transporte Firestore

O caminho estático não usa as funções TanStack ou Postgres do pacote validado inicialmente. Esse pacote permanece preservado em histórico. O motor, os oito grupos, o GLB original e a composição do telão 16:9 são os mesmos. O projeto Firebase já utilizado pelo DERIVA é compartilhado; a corrida não precisa acessar dados de seus jogos.

## Compilação

1. Com Node 24: `npm ci`, `npm run typecheck:corrida`, `npm run test:organismo` e `npm run build:corrida`.
2. Preencher os identificadores públicos da aplicação Web própria, conforme `.env.corrida.example`. Sem configuração o ensaio local funciona, mas a sala da turma não abre. Não incluir credenciais de serviço, Analytics ou usar Firebase Hosting.
3. Para teste local, usar `demo-corrida` (`VITE_CORRIDA_EMULATOR=1`) com Auth e Firestore emuladores e autorização de professor fictício. As opções de emulador não devem estar no build de publicação.
4. `dist-corrida` é o artefato a publicar sob `/sistemas-em-corrida/` no Lab-RA. O branch de fontes e seu lockfile permanecem intactos; não sobrescrever o índice-fonte pelo índice compilado. Ligar o card só após teste HTTPS.

## Autoridade e recuperação

A Mesa requer login Google verificado e autorização privada. Grupos e telão usam identidades de sessão; o código da sala não concede privilégios de Mesa. Cada grupo recebe apenas comandos e sinais próprios, mais a projeção comum. O telão não recebe controles completos nem votos individuais. A associação e posse são atômicas; a renovação normal é a cada 3,3 s, com retorno ao piloto em 5 s sem confirmação. Manter o app em primeiro plano. Quando a posse for perdida, é necessário retomá-la explicitamente.

A Mesa calcula a corrida localmente. A votação usa época e vínculo do autor com a posse; empates não fecham a urna. Salvamentos da Mesa conferem a revisão anterior em transação e não passam por fila de escrita offline. Em navegadores com Web Locks, o app veta duas Mesas na mesma sala e no mesmo navegador; operar sempre com uma Mesa por sala, inclusive entre dispositivos. Recarregar a aba da Mesa recupera o estado confirmado sem retomar automaticamente a prova. Encerramento explícito interrompe as atualizações aos grupos e ao telão; a validade da sala é limitada mesmo sem encerramento. Limpeza administrativa, quando necessária, deve afetar exclusivamente o namespace da Corrida.

## Tráfego (estimativa, não medição)

A cada 4 s em corrida, a Mesa sincroniza uma projeção pública, um checkpoint e até oito projeções privadas, sem sincronizar quadros de animação. Mudanças de fase propagam antes; telas estáveis não repetem snapshots idênticos. Se houver comandos novos, cada grupo pode antecipar até dois pulsos de renovação da posse no início, com reposição de uma antecipação a cada 15 s. A cadência não depende da aceleração da prova.

Em 45 min reais, a estimativa conservadora é de até 6.750 gravações de snapshots, 6.550 renovações de oito posses e 1.460 antecipações em regime de alteração contínua, além de eventos de partida. Medir leituras de documentos, transações e regras, reconexões e consumo conjunto com o DERIVA antes da liberação gratuita. Não interpretar a estimativa parcial como fatura nem garantia de franquia.
