# Ensaios de rede do Chaveamento Muscular

Este diretório contém ensaios locais. Não é uma modalidade da atividade, não cria salas de produção e não permite contornar o acesso docente. Todos os serviços usam o projeto fictício `demo-chaveamento-muscular` nos emuladores em `127.0.0.1`.

## Reproduzir

Requer Node 22 ou superior e Java 21 ou superior. No diretório deste arquivo:

```sh
npm ci
npm run revision:network
npm run revision:formation
npm run revision:ui
```

Os comandos de revisão são os ensaios focados da versão **1.1.0**. `revision:network` cobre o transporte; `revision:formation` verifica a chegada após o sorteio; `revision:ui` percorre a interface real com 35 participantes, professor e telão em contextos isolados do Chromium.

O preparo copia, sem modificações, `../../deriva-jornada-source/firebase/firestore.rules` para `.emulator/firestore.rules` e registra o SHA-256. A cópia temporária, as dependências, os logs e as capturas locais são ignorados pelo Git. A cópia é necessária porque a CLI exige que o arquivo de regras esteja dentro do diretório de sua configuração. Em um checkout parcial, inclua `deriva-jornada-source/firebase` antes de executar os comandos.

### Cenários da revisão 1.1

- `revision-network.mjs`: 35 identidades, sete equipes de cinco, observação sem resposta competitiva ou omissão, primeira resposta única, envio anterior à pausa entregue durante a pausa, retomada docente, repescagem com final adicional, classificação de todas as equipes, recuperação do fechamento e isolamento de salas. Também retoma uma sala 1.0 produzida pelo motor do commit publicado `d520d20`, preservando o estado e as respostas anteriores. A fixture contém somente nomes e identidades sintéticas.
- `formation-network.mjs`: chegada de uma quinta pessoa após o sorteio de quatro. Confirma a invalidação da formação na projeção e em todas as visões individuais, o novo sorteio com três equipes de tamanhos 2, 2 e 1 e a reentrada da mesma identidade sem desfazer a formação.
- `revision-ui.mjs`: configuração padrão com tamanho cinco; alterações para quatro, seis e cinco; formação baseada nos 35 presentes em uma sala de 40 vagas; confirmação de alteração de uma formação já sorteada; novo sorteio obrigatório; início preservando a formação revisada. Percorre um campeonato inteiro com 35 aparelhos emulados, sete equipes, repescagem e final adicional. Verifica observadores sem botões de envio, ausência de omissões artificiais, recarga do aluno e do professor, balanço individual e telão sem controles docentes. Confere os estados novos em 320 e 390 px.

Os ensaios usam o SDK real e as regras de referência. A interface usa Firebase 11.10.0, a mesma versão do aplicativo publicado. Os relatórios locais são `revision-network-report.json`, `formation-network-report.json` e `revision-ui-report.json`; as capturas ficam em `screenshots/revision/`. As evidências aprovadas da revisão são preservadas separadamente em `evidencias/repescagem-rede-1.1.json`, `evidencias/formacao-entrada-1.1.json` e `evidencias/repescagem-interface-1.1.json`, sem substituir os registros históricos de 1.0. Os testes do motor ficam registrados em `evidencias/repescagem-motor-1.1.json`.

Na execução registrada da interface, as 319 verificações passaram: sete equipes, sete rodadas, 14 questões e final adicional, com 260 respostas e nenhuma omissão. As oportunidades individuais variaram de quatro a 12 questões, pois a observação não entra no denominador. Não houve exceção JavaScript. A rede passou nos nove cenários focados; a regressão de chegada após o sorteio passou nas quatro verificações. São evidências locais com identidades sintéticas, sem criar uma nova sessão no serviço de produção.

### Regressão do protocolo anterior

```sh
npm test
```

`npm test` inicia Authentication e Firestore, carrega as regras de referência existentes do DERIVA e executa:

- `rules.mjs`: 35 verificações de autorização, propriedade, leitura privada, projeção, pedidos e timestamp atribuído pelo servidor. Usa identidades fictícias, inclusive contas Google autorizadas, não autorizadas e sem email verificado.
- `runtime.mjs`: 14 cenários sobre o código de transporte de produção, com 35 clientes independentes, sorteio equilibrado, escolhas simultâneas, duplicação, pausa com pedido anterior entregue por listener atrasado, retirada/retorno, retomada docente, campeonato completo, recarga final e isolamento entre salas.

O ensaio de transporte injeta somente o SDK e as identidades do emulador. Executa as funções de `network.js` e o motor de `engine.js`. As regras são executadas pelo emulador real. A injeção vive no script Node e não no aplicativo publicado.

Os relatórios `rules-report.json` e `runtime-report.json` são produzidos localmente e ignorados pelo Git. O relatório de regras inclui o hash da fonte utilizada. Erros `PERMISSION_DENIED` nos casos negativos são esperados e devem ser confirmados pelas asserções.

## Conferência da interface

```sh
npm run smoke
```

O servidor local usa os arquivos reais do aplicativo. Somente a resposta HTTP local de `network.js` troca o projeto pelo ambiente de demonstração e a URL do SDK por um pacote local. O SDK do navegador permanece na versão 11.10.0, igual à produção. O Google é emulado com uma identidade fictícia verificada; nenhuma conta pessoal ou sessão real é reutilizada.

`smoke.mjs` abre um Chromium isolado, entra como docente e cria uma sala. É uma verificação de integração básica, não substitui os ensaios completos de interface ou o uso em aparelhos físicos. O binário de Chromium e as dependências são obtidos pelo gerenciador de pacotes e não são publicados com a aplicação.

`server.mjs` exporta `startServer(port=8878)`, retornando `{url, testEnv, close}` para outras baterias. O servidor é limitado à interface local. Os pacotes do SDK de teste de regras usam Firebase 12.19.0; o pacote separado `firebase11` mantém o SDK do navegador em 11.10.0. O arquivo de lock fixa as versões.

## Limites da evidência

Regras executadas no emulador são evidência das regras de referência versionadas, não uma leitura administrativa das regras implantadas no projeto real. Estes testes não simulam a rede da universidade, não medem aprendizagem ou satisfação e não atestam funcionamento em iPhone físico. Os emuladores não alteram regras ou configurações de produção.

## Conferência restrita em produção

`production-probe.py` é uma prova separada, executada com autorização do autor. Consulta a configuração pública de Authentication, cria uma identidade anônima técnica descartável e verifica duas negativas: leitura da lista docente e criação de sala. A tentativa de criação utiliza os mesmos metadados da aplicação (`jogo`, `dono`, `em=REQUEST_TIME`) e precondição de inexistência; não lê nem sobrescreve salas existentes. Se a criação for aceita inesperadamente, remove somente esse documento recém-criado. Ao final apaga a identidade técnica criada. Não altera regras ou configurações e não imprime nem salva tokens.

O registro sanitizado está em `evidencias/producao-permissoes.json`: domínio do Lab-RA autorizado, autenticação anônima disponível, leitura docente negada com HTTP 403, criação de sala negada com HTTP 403 e remoção da identidade confirmada com HTTP 200. Isso confirma esses acessos específicos; não equivale a uma sessão real conduzida por conta Google docente nem à leitura administrativa das regras implantadas.

Para repetir essa prova autorizada, execute `python production-probe.py` neste diretório. Ela extrai a configuração pública de `network.js`, mantém as credenciais temporárias somente na memória e grava um novo relatório local ignorado pelo Git.

## Baterias históricas de interface da versão 1.0

Os scripts `ui.mjs`, `teacher.mjs` e `reaction.mjs` e suas evidências registram a avaliação da interface **1.0**, no commit `d520d20`: dez participantes com quatro ou oito equipes, dez sessões docentes independentes e o desempate recreativo. Esses roteiros usam seletores da configuração antiga e devem ser reproduzidos nesse commit. Não são evidência de uma nova execução da versão 1.1. Para a interface atual, use `npm run revision:ui`.

O protocolo docente e seus dois ciclos de correção estão em [DOCENTE-C2.md](DOCENTE-C2.md). A avaliação consolidada está em [VALIDACAO.md](../VALIDACAO.md).
