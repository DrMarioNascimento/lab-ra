# Aceite da versão Firestore — Sistemas em Corrida

**Estado:** v2 aprovada nos fluxos locais abaixo em Chromium e no Emulator Suite. O aceite da origem HTTPS, OAuth real, uso agregado de cotas e clique do card ainda são separados e não concluídos. O ensaio anterior de PostgreSQL permanece referência.

## 1. Preparação reproduzível

- Identifique o SHA do candidato, a saída estática, o SHA do baseline PostgreSQL (`bdbac5ed1b976008de8e2377aa00e3cd939083da`), Node, Chromium e Firebase CLI. Não altere o ambiente ou a configuração de produção para executar o ensaio local.
- Instale pelo lockfile. Execute a verificação de tipos, `npm run test:organismo` e o comando de build estático definido pelo candidato. Confirme os 24 cenários do motor e inspecione eventuais diffs do motor em relação ao baseline. Execute também o teste da aplicação, não só a suíte matemática.
- Sirva a saída do build pelo caminho de produção **/sistemas-em-corrida/** com um servidor estático estrito (404 para arquivo inexistente; sem servidor TanStack/Nitro ou reescrita de SPA no host). Abra a URL desde a barra de endereços e recarregue. Verifique JS, CSS, fontes, modelos e eventuais URLs absolutas. Nenhum acesso a dependência de API SQL ou Firebase Hosting.
- Use Auth e Firestore emuladores com alias descartável (`demo-*`), regras candidatas e conta docente sintética autorizada. Clientes e telão usam contextos isolados; não use o projeto DERIVA real, cookies pessoais ou nomes/dados de estudantes no emulador. Teste produção separadamente só após revisão e autorização necessárias.
- Use `scripts/corrida-browser.mjs` como referência de UI. O script anterior do PostgreSQL assume botão de criação direta e navegação sem autenticação: adapte os pontos de entrada e espere estados visíveis em vez de `networkidle`, que pode não estabilizar com o canal Firestore. Preserve um relatório para falhas reais; não silencie timeouts.

## 2. Teste funcional no navegador

| Etapa | Verificar | Evidência esperada |
|---|---|---|
| Entrada estática | Página, login Google da Mesa no emulador, ingresso por código, mensagem para código inválido | Caminho relativo funcional, sem exceções JS; impedir criar como visitante |
| Oito grupos | Oito contextos Chromium separados assumem grupos distintos pelo fluxo normal; visitante extra não toma posto já ocupado | Mesa vê 8 ocupados; cada grupo move um controle e seus parâmetros alcançam a Mesa; RPE apenas no Centro |
| Regra de isolamento | Segundo anfitrião de teste cria outra sala e um cliente/telão entra nela | Códigos e projeções distintos; votos/controles da segunda sala não mudam a primeira |
| Votação | 4×4, reabertura, 5×3 favorável a 10 km, todos a 11 km/h | Empate sem meta; nova urna zerada; apuração com 8/8 e meta correta |
| Estado da prova | Largar, mudar ambiente, observar resposta do motor, pausar e retomar | Distância congela na pausa, retorna sem salto; telão recebe a transição e as unidades corretas |
| Reconexão | Recarregar Mesa em prova; apagar conexão de um grupo, aguardar a posse expirar e acompanhar piloto; reassumir de forma explícita | Mesa recupera a mesma sala sem avanço enquanto está desligada; piloto só assume vaga inativa; novo dono recebe fase atual |
| Corrida completa com oito clientes | Ambiente de referência, meta 10 km. Manter 8 clientes conectados desde a largada à chegada. Para automação acelerada, manter comandos neutros/equivalentes ao piloto e exercitar o relógio em passos; separar a execução com 8 clientes da referência só com piloto | Telão em **Chegada**, 10,00 km, 100%; oito clientes veem a fase final. Registrar duração simulada e duração de parede; 54min38s é referência do piloto no baseline, não asserção rígida para intervenções |
| Desfecho alternativo | Criar prova fictícia curta ou cenário de interrupção com os controles normais; observar estado final | Mensagem, motivo e encerramento corretamente espelhados; não contar como chegada |
| Permissões e limites | Rodar a suíte do emulador sob as regras candidatas e a suíte de regressão dos DERIVA (coleções existentes intactas) | Relatório de permissões por papel/coleção e de regressão, sem gravações em salas reais fora do teste |

**Atenção ao relógio:** aceleração da simulação não é aceleração da rede, da renovação de posse ou de `serverTimestamp`. Para a amostra de consumo, use duração real; não aprove a prova acelerada se a interface trocar todos os comandos para piloto por causa da própria instrumentação.

## 3. Telas e asset

Telas de grupos: 8 × 3 larguras (320/390/430 CSS px); ausência de corte horizontal; sliders tocáveis, unidade e rótulo legíveis; RPE só no Centro. Compare com baseline em 390 px. Mesa: comandos, status de conexão, urna, pausa, retomada e resultado. Telão em 1920×1080 e 1280×720; render real de percurso, GLB e fases. Capture largada, prova, pausa e chegada, além de amostras dos painéis. Inspecione enquadramento e profundidade, não apenas DOM. Para o GLB, confirme HTTP 200 sob o prefixo e SHA-256 `ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787` no build e na resposta pública; um fallback visual não prova que o GLB original carregou. Erros JS e falhas de ativos bloqueiam a aprovação. Origem HTTPS e aparelho físico devem ser registrados separadamente.

## 4. Capacidade do Firebase compartilhado (antes do card)

Registre plano, região, consumo normal dos dois DERIVA e cotas atuais no painel e na [documentação oficial](https://firebase.google.com/docs/firestore/quotas). Se possível, use métricas por período e artefato local de contagem de operações para atribuir o consumo ao jogo; não guardar tokens, payloads ou identificadores. Chrome/Playwright e requisições WebChannel **não** medem leituras/escritas cobradas. O emulador mede comportamento/operações, não faturamento. No host de ensaio, use a métrica do Firestore para observação real, descontando o ruído do tráfego de outros jogos. Sem acesso de leitura à franquia, marque resultado indeterminado; não assuma custo zero.

Com Mesa, telão e oito grupos, faça amostras reais de 5 min — 4 min em prova e 1 min em pausa — a 2×, 3×, 5× e 8×. Registre separado o pico de entrada (todos os clientes), janela estabilizada, pausa e duas reconexões. Conte escritas de projeção/estado/posse/voto, leituras entregues aos ouvintes por projeção, leituras das transações/regras (quando cobradas), erros, latência do clique até a outra tela e bytes. Valide que a taxa depende do tempo de parede, não do multiplicador de passos fisiológicos. Ouvintes podem multiplicar leituras: um documento público alterado e observado por 9 clientes pode entregar 9 leituras; acesso privado por documento reduz duplicação, mas meça o resultado. Evite transações de leitura/escrita de documentos inalterados por quadro. Registre margem a partir do uso conjunto, tamanho da aula e número contemporâneo de salas, considerando o maior período observado, não só média.

| Ritmo | Leituras / min em prova | Escritas / min em prova | Leituras / min pausada | Escritas / min pausada | P95 atualização | Reconexões |
|---|---:|---:|---:|---:|---:|---:|
| 2× | | | | | | |
| 3× | | | | | | |
| 5× | | | | | | |
| 8× | | | | | | |

Projeção: entradas da aula + `minutos em marcha × taxa de marcha` + `minutos em pausa × taxa de pausa` + reconexões + margem. Somar consumo previsto dos outros jogos. Se não couber, reduzir periodicidade/duplicação de documentos e medir de novo, sem sacrificar expiração da posse nem visibilidade das transições.

## 5. Porta de publicação

Só ativar o card após: build estático verificado, regras testadas e conferidas contra as implantadas, aprovação das regressões, cota suficiente, simulação HTTPS com oito grupos e chegada, visual do telão e do GLB original. Publicar com link relativo `sistemas-em-corrida/` no card já existente e clicar pela página pública do Lab-RA, sem alterar cards vizinhos. Arquivar SHA, log e capturas e distinguir simuladores, aparelhos físicos e teste com turma. Este roteiro não declara nenhum teste de Firestore concluído.

## Execução do roteiro automatizado

Os arquivos `scripts/corrida-firestore-browser.mjs` e `scripts/corrida-traffic.mjs` adaptam a suíte do baseline para a URL prefixada e preparam a medição. Estão com sintaxe validada; ainda precisam ser executados contra o candidato Firestore e as etiquetas de botão finais. Configure `CORRIDA_SETUP` como caminho absoluto do adaptador `scripts/corrida-emulator-login.mjs` ao usar o Auth Emulator. Ele autentica duas identidades sintéticas, `mesa1@example.test` e `mesa2@example.test`, previamente permitidas no Firestore de teste com `enabled:true` abaixo de `config/corrida-mestres/usuarios/`. Compile a versão dedicada com `VITE_CORRIDA_EMULATOR=1 VITE_CORRIDA_PROJECT_ID=demo-corrida`, portas do emulador, e verifique que a função de teste não existe no bundle público. Em ambiente hospedado, o adaptador deve autenticar pelo fluxo Google real devidamente aprovado, não pelo emulador.

```sh
CORRIDA_URL=http://127.0.0.1:8080/sistemas-em-corrida/ \
CORRIDA_SETUP="$PWD/scripts/corrida-emulator-login.mjs" \
CORRIDA_WALL_RACE=1 node scripts/corrida-firestore-browser.mjs
# Em execução própria, use CORRIDA_SAMPLE_RATE=2 (depois 3, 5, 8) em vez de CORRIDA_WALL_RACE.
```

`CHROMIUM_PATH` e `CORRIDA_SCREENSHOTS` são opcionais; crie a pasta de capturas antes. O modo hospedado requer HTTPS e `CORRIDA_ALLOW_HOSTED=1` de forma explícita, após a autorização pertinente. Não execute nele o login do emulador. A instrumentação CDP registra só requisições do transporte, bytes recebidos e erros por fase, não segredos nem a contagem de operações faturáveis. O relatório de aprovação ainda precisa do painel de uso do Firebase.

### Prova com posse manual: fixture validada no motor

A configuração inicial de repouso, se congelada manualmente pelos oito grupos ao largar, não é neutra: o motor do baseline interrompe precocemente por pressão baixa. Para testar o fluxo completo sem confundir isso com um erro de sincronização, o roteiro ajusta os sliders dos oito grupos a uma configuração sintética, arredondada aos passos visíveis dos controles. Uma execução do motor original com os oito grupos manuais e esses valores chegou a 10,00 km em **54min02s simulados**. O cenário só com piloto, já verificado anteriormente no navegador PostgreSQL, permanece outro teste. O teste e os números não são recomendações para pessoas nem instruções entregues ao jogador.

### Risco pedagógico a verificar no primeiro ensaio humano

No baseline, a seleção explica que postos não assumidos ficam no piloto, mas não diz que assumir congela os comandos de repouso até o grupo agir. O painel já permite ajustar os controles antes da largada e tem uma dica própria; não há confirmação de prontidão. A Mesa pode largar assim que a votação define a meta. Com oito grupos manuais, os valores iniciais intactos interromperam a simulação após 16,4 s (cerca de 3,3 s reais a 5× ou 2,1 s a 8×). Não há tempo para a turma entender a consequência e corrigir depois de largar. Sugestão para o briefing ou para a Mesa, sem indicar a resposta: “Os controles dos grupos que assumiram não se ajustam sozinhos. Antes da largada, comparem as leituras e combinem os comandos a partir da meta da turma.” Não mexer em valores, piloto, ritmo inicial ou regras com base apenas neste teste.

### Estado do ensaio v2 local

Candidato com fontes correspondentes a `a100f8ef05dcb7b71b8156ea18b756351bf569c2` e bundle emulado SHA-256 `dd609b2953a12a138b6d15ba30cc3f2c230d13246792c71bde4ee283fec7c032`; regras locais compostas SHA-256 `f1d35020d2f90142a01d3acf77bc8c1b4515efdf70c44ae522fd1037e70d1568`. Chromium 158.0.8127.0. Vinte e quatro verificações de layout móvel (oito painéis × três larguras); telão renderizado a 1920×1080 e 1280×720, com o GLB original servido sob o prefixo correto. A Mesa foi criada pelo Auth Emulator com identidade Google sintética, sem abrir o popup Google real. Os oito grupos assumiram, alteraram os controles e a Mesa recebeu os comandos. A urna empatou em 4×4, reabriu e confirmou 10 km após 5×3. Segunda sala isolada; largada, pausa, recarga da Mesa e reassunção explícita verificados. Veja o resultado final abaixo.

### Resultado final do navegador v2 (emulador, não produção)

- O teste registrou **407 s reais** com aceleração do jogo 8×, sem acelerar o relógio do navegador, a rede ou a posse. No telão: **54min02s simulados**, **10,00 km percorridos**, **0,00 km restantes**, **100,0% concluído** e “Chegada”. Os oito clientes permaneceram em controle manual e viram a chegada. Referência fisiológica e fixture de comandos sintéticos. Resultado do executor: **exit 0**.
- Regressão de pico separada (`CORRIDA_BURST_ONLY=1`): oito ingressos simultâneos, oito postos distintos, nono visitante vê todos ocupados, **exit 0**. A revisão anterior sofria perda de posse em teste prolongado e falha pontual de ingresso concorrente; esses dois cenários passaram na v2. Não se trata de distribuição de carga real de turmas.
- Durante a fase conectada, o CDP contou **1.210 requisições de transporte Firestore e 1.326.686 bytes codificados de resposta**, zero erro de transporte, entre Mesa, telão e oito grupos. Não inclui entrada inicial, carregamento do GLB nem autenticação; requisições WebChannel/RPC não equivalem a leituras/escritas faturáveis. Não substitui a medição no Firebase compartilhado antes do card.
- Sem validação no iPhone ou Android físicos, sem turma real, sem mudança em regras de produção e sem habilitação do card. A aprovação técnica local não libera sozinha a origem HTTPS.

[Captura do telão na chegada local](chegada-firestore-local.png).

### Verificação pública inicial do pacote estático

Em 12/12/2026, [a URL pública HTTPS do jogo](https://lab-ra.dragongames.dev.br/sistemas-em-corrida/) retornou HTTP 200 e abriu o Ensaio sem login, com oito escolhas e controles funcionais no painel Respiratório. O HTML e o JavaScript servidos bateram exatamente com os blobs da main (`f55dcdcbdb8fc5363f3cc5230e5644f8aedeb682` e `749e9f30d3fc86b8564f0af6e445e2335a364275`). SHA-256 do JS: `34f2abb667dc3c32c35a5b71e2e4d4ca258f26a89639ccc37e949d41b75e010d`; do GLB: `ea48038c94cd50bd4ab006c9a011c8472217109d70509f4bb963e359e624e787`. Em teste HTTPS com Chromium e SwiftShader, sem desligar a validação TLS, o telão mediu 1920×1080 e renderizou o corredor original, sem falhas de recurso ou exceções JS. Chrome sem WebGL mostrou o fallback de forma explícita, mantendo as métricas do telão.

A [página pública de bancadas](https://lab-ra.dragongames.dev.br/bancadas.html#sistemas-em-corrida) ainda mostrava “Em desenvolvimento”, sem link ativo no momento da verificação. O [DERIVA publicado](https://lab-ra.dragongames.dev.br/deriva-jornada/) abriu sua tela inicial “Jornada entre Ilhas”, sem entrar em salas existentes. Abertura de sala no Firebase de produção, OAuth real e cotas compartilhadas não foram verificados nesta etapa.

### Sessão de produção dedicada, fase de preparação

Em 12/12/2026, o titular abriu a Mesa com a conta Google autorizada e comunicou o código privado de teste. No site HTTPS, o telão entrou sem credenciais docentes e oito abas independentes de Chrome, com identidades anônimas de teste, assumiram os oito painéis. Cada grupo registrou corretamente o voto de 10 km a 11 km/h; os 20 valores de controle da configuração sintética foram confirmados na interface. A posse dos oito grupos permaneceu ativa em observações entre aproximadamente 15:00:35 e 15:08:18 UTC, no lobby. Nesse recorte, a Mesa ainda não havia apurado e o telão exibia “Aguardando largada”; isso não demonstra corrida, chegada ou capacidade durante a fase ativa em produção. O ensaio completo do emulador é separado.

Às 15:13:54 UTC, os oito grupos retornaram à tela inicial pelos controles normais; em seguida foram fechadas as oito abas de grupo e o telão. Sala docente preservada. A última leitura do telão foi “Aguardando largada”. Ao retomar, abra a Mesa, confirme a conexão, assuma os oito postos e use uma urna válida: novas posses podem invalidar votos da geração anterior. O ensaio ativo em produção continua pendente.
