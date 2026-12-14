# Ensaios de rede do Chaveamento Muscular

Este diretório contém ensaios locais. Não é uma modalidade da atividade, não cria salas de produção e não permite contornar o acesso docente. Todos os serviços usam o projeto fictício `demo-chaveamento-muscular` nos emuladores em `127.0.0.1`.

## Reproduzir

Requer Node 22 ou superior e Java 21 ou superior. No diretório deste arquivo:

```sh
npm ci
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

## Baterias completas de interface

Após npm ci, os comandos npm run ui, npm run teacher e npm run reaction executam, respectivamente, dez participantes com telão e professor; dez sessões docentes independentes; e o desempate recreativo com toque/teclado, pausa, retomada e amostra indisponível. Para a confirmação de oito equipes, use CHAVE_TEAMS=8 npm run ui. Os resultados desta execução estão em evidencias/. Os testes usam contas fictícias e emuladores.

O protocolo docente e seus dois ciclos de correção estão em [DOCENTE-C2.md](DOCENTE-C2.md). A avaliação consolidada está em [VALIDACAO.md](../VALIDACAO.md).
