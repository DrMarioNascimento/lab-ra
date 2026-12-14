# Verificação do Chaveamento Muscular

## Revisão 1.2.0 — escolhas do professor e tempo como limite

**14/12/2026.** A configuração mantém tamanho das equipes, formato e quantidade de perguntas escolhidos pelo professor. A estimativa orienta sem impor ajustes nem bloquear uma partida por duração prevista. O tempo máximo, de 1 a 120 minutos, passa a contar somente em **Iniciar campeonato** e inclui explicações, transições e pausas. Pode ser ajustado no lobby sem refazer a formação.

### Resultados executados nesta revisão

| Escopo | Resultado | Evidência |
|---|---|---|
| Motor 1.2 | 988 verificações em 17 casos focados: fronteiras de prazo, pausa, pergunta, explicação, transição, reação, final e reset | [Motor](qa/evidencias/tempo-motor-1.2.json) |
| Rede e regras de referência | Oito cenários com SDK real e emuladores; fila de 91 pedidos drenada antes de encerrar; confirmação anterior preservada; timestamp igual/posterior e tentativa de forjar horário rejeitados | [Rede](qa/evidencias/tempo-rede-1.2.json) |
| Interface 1.2 | 37 verificações em um minuto real, com quatro participantes, professor e telão; configuração, pausa, retomada, corte, balanço e CSV; zero exceções JavaScript | [Interface](qa/evidencias/tempo-interface-1.2.json) |
| Contador durante a pausa | 12 verificações adicionais em um percurso curto: segundos da fase visíveis e congelados em 320 px e desktop, enquanto o total diminui; singular de “1 minuto” conferido | [Pausa](qa/evidencias/tempo-pausa-1.2.json) |
| Compatibilidade | Fixture 1.1 autêntica comparada ao motor original em cada transição, com estado, projeção, visão pessoal, classificação, estatísticas e CSV equivalentes; 29.272 verificações legadas 1.0 aprovadas | [Motor](qa/evidencias/tempo-motor-1.2.json), [fixture 1.1](qa/fixtures/sala-v1.1.json) e `verificar.mjs` |

### Fronteira de encerramento e resultados parciais

O prazo global é absoluto e permanece após recarga ou retomada. O relógio da fase é separado: pausar impede novos envios e conserva o tempo da pergunta, mas não amplia o limite total. O encerramento funciona inclusive durante uma explicação com avanço manual ou enquanto o professor confere a rodada anterior.

O horário aceito é o carimbo atribuído pelo servidor, estritamente anterior ao vencimento. A margem de 800 ms do transporte serve para processar pedidos já confirmados; não amplia o prazo de resposta. Nos quatro cenários de fase, o balanço foi publicado de 844 a 948 ms depois do corte. A fila extensa fechou em 1.069 ms, conservando o mesmo prazo de validade dos envios.

Na pergunta cortada, as respostas válidas permanecem no balanço. Quem ainda não respondeu recebe **Interrompida pelo limite**, fora da contagem de erro, omissão e oportunidade. Omissões de questões cujo prazo terminou normalmente continuam registradas. No ensaio da fila extensa, uma omissão anterior permaneceu; a questão interrompida teve duas respostas válidas, seis interrupções e nenhuma nova omissão.

O percurso de navegador não acelerou o relógio: usou um limite real de 60.000 ms, com encerramento publicado em 60.929 ms após a drenagem. A primeira questão manteve três omissões anteriores; na segunda, cortada enquanto pausada, uma resposta foi preservada e três participações ficaram marcadas como interrompidas. Nenhuma terceira pergunta foi aberta, nenhum campeão foi fabricado e a janela de ajuda aberta foi fechada para revelar o balanço. Recargas do aluno e do professor preservaram os dados, e a exportação incluiu o prazo e as interrupções.

As telas de configuração, preparação, dois relógios, pausa e balanço foram conferidas em larguras de 320, 390 e 1.360 px. Os estados exercitados não apresentaram transbordamento horizontal; os controles ativos medidos tinham pelo menos 44 px. A revisão visual também separou os rótulos dos dois relógios e o registro de interrupção no histórico pessoal.

O glifo inicialmente usado para indicar a pausa não aparecia na fonte do contador. Foi substituído pelos segundos restantes congelados, ao lado do selo **Pausado**. Uma prova curta posterior, encerrada antes do limite, confirmou `90s` constantes enquanto o total caía de `1:00` para `0:59` em 320 px e de `0:59` para `0:57` no desktop. As 12 verificações dessa correção estão separadas das 37 da sessão completa; não houve repetição da bateria de motor ou de rede.

Uma rodada incompleta fica no histórico sem novos vencedores, derrotas ou colocações. O tempo não cria um sorteio para decidir empate pendente. Uma final efetivamente concluída pode confirmar o título; se ainda falta a final adicional da repescagem, não há campeão. Respostas parciais são dados para discussão, sem substituir a conclusão dos confrontos.

### Ajuste encontrado no transporte

No teste com o listener de chegada deliberadamente atrasado, a consulta com a mesma forma do listener podia observar uma fotografia anterior à última resposta já confirmada por outro cliente. O fechamento passou a consultar a fila ordenada pelo carimbo `em`, separadamente do listener, antes de `next`, `finish` ou `timeout`. Esse campo já é obrigatório nas regras de referência. A consulta e a drenagem em lotes preservaram a resposta colocada após os primeiros 80 pedidos, sem conceder validade a respostas posteriores ao corte.

### Reprodução e alcance

Na raiz do repositório, execute `node chaveamento-muscular/tempo.mjs`. A comparação histórica requer a revisão `8f08f4836f18369b6dc2b8c24ab2df03dc54df10` disponível no clone. Os comandos `npm run time:network` e `npm run time:ui`, no diretório `chaveamento-muscular/qa`, estão documentados no [guia de QA](qa/README.md).

Os ensaios usam identidades sintéticas e emuladores; nenhuma nova sala, conta docente, regra ou configuração de produção foi necessária. Esta revisão não repete os 105 campeonatos da 1.1 nem transfere suas evidências como se fossem uma nova execução. Não foram atribuídas notas C1/C2, aprendizagem ou satisfação. A publicação estática é conferida separadamente no endereço público.

Salas criadas nas versões 1.0 e 1.1 continuam com o comportamento original, sem receber retroativamente um teto. **Uma nova sala usa o limite efetivo da versão 1.2.**

---

## Histórico — revisão 1.1.0: tamanho desejado e repescagem

**14/12/2026.** Esta revisão aplica a formação dos esquadrões do Eita: o professor informa o tamanho desejado, o sistema calcula o número de equipes a partir dos inscritos presentes e os distribui equilibradamente. Acrescenta repescagem por dupla eliminação e amplia a classificação completa para quantidades variáveis de equipes.

### Resultados executados nesta revisão

| Escopo | Resultado | Evidência |
|---|---|---|
| Motor 1.1 | 105 campeonatos completos; 179.767 verificações; de 2 a 32 equipes nos dois formatos | [Motor](qa/evidencias/repescagem-motor-1.1.json) |
| Oportunidades reais | 1.431 questões abertas; 28.688 respostas aceitas; 25.503 tentativas de observadores rejeitadas | [Motor](qa/evidencias/repescagem-motor-1.1.json) |
| Rede e regras de referência | Nove cenários; 35 identidades; sete equipes de cinco; sete rodadas e 14 questões até a final adicional | [Rede](qa/evidencias/repescagem-rede-1.1.json) |
| Entrada depois do sorteio | Quatro verificações: invalidação da formação, atualização de todas as visões, novo sorteio e reentrada da mesma identidade | [Formação](qa/evidencias/formacao-entrada-1.1.json) |
| Interface real em Chromium | 35 participantes, professor e telão; 319 verificações; 260 respostas; zero omissões e zero exceções JavaScript | [Interface](qa/evidencias/repescagem-interface-1.1.json) |
| Compatibilidade 1.0 | 29.272 regressões do formato anterior; fixture da revisão publicada continuada com estado, ranking, estatísticas e CSV equivalentes ao motor original | [Roteiro do motor](repescagem.mjs) e [fixture](qa/fixtures/sala-v1.0.json) |

O percurso do navegador criou uma sala com **40 vagas e 35 inscritos**. Os tamanhos 4, 6 e 5 produziram nove, seis e sete equipes, demonstrando que o cálculo usa quem entrou, não a capacidade informada. Alterar uma formação já sorteada pediu confirmação. Iniciar manteve a distribuição conferida.

A mesma sessão testou seleção e confirmação, recarga do aluno, retomada docente pelo fluxo de entrada, pausa, primeira derrota, segunda derrota, observação, final adicional e balanços após recarga. A participação pessoal variou de quatro a doze questões em um campeonato com quatorze questões globais; as demais foram corretamente excluídas do denominador. A revisão visual usou as capturas dessa sessão: configuração, formação, espera e eliminação em 320 px; repescagem, final adicional e resultado em 390 px. Não se trata de observação de pessoas reais nem de teste em aparelhos físicos.

### Regras verificadas

- Nenhum inscrito é excluído para completar grupos; os tamanhos diferem no máximo em uma pessoa.
- Uma equipe apenas impede o início e pede ajuste; uma equipe individual resultante da distribuição é permitida, com aviso.
- A primeira derrota leva à repescagem e a segunda encerra a disputa. Se a equipe da repescagem vencer a primeira final, é realizada a final decisiva.
- Esperas, eliminação e desempates de outros confrontos não geram pontos, erros ou omissões. A rede rejeita o envio de quem não foi convocado.
- Equipes eliminadas na mesma rodada compartilham a colocação, sem um desempate inventado.
- Encerrar cedo preserva somente as colocações confirmadas; não promove uma equipe a campeã sem concluir a chave.
- A composição elegível permanece fixa durante os confrontos. Resposta repetida, pausa, retomada e timestamp anterior à pausa mantêm as garantias anteriores.
- O banco não repete questões reveladas. Foram executados os limites de 32 equipes com duas questões por rodada (30 itens, contando extras e final decisiva) e 18 equipes com três (todos os 36 itens). A configuração de 32 equipes com três questões é recusada por exigir uma reserva de 40 itens.

### Ajustes encontrados durante a conferência

Uma nova entrada depois do sorteio invalida a formação. A revisão encontrou que os colegas podiam conservar temporariamente o identificador da equipe na visão privada. O transporte passou a publicar todas as visões quando a formação deixa de estar confirmada; a interface também consulta esse estado antes de afirmar que a equipe está definida. A prova específica confirmou a limpeza e a recuperação após novo sorteio, sem repetir a distribuição na reentrada do mesmo participante.

A primeira tentativa do roteiro de navegador precisou ser corrigida para usar o fluxo real de retomada: após recarregar o painel, entrar como professor e selecionar **Retomar sala**. A sessão completa seguinte executou esse fluxo e preservou as respostas. Não houve alteração da autorização para contornar o login.

### Escopo, reprodução e limites

Os ensaios de rede e interface usam SDK real, emuladores e as regras de referência do Deriva. O preparo copia essas regras sem modificação para um diretório temporário e registra seu hash. Nenhuma configuração de produção ou regra de acesso foi alterada.

O motor pode ser conferido com `node chaveamento-muscular/repescagem.mjs`. A comparação histórica requer o commit `d520d20fe1bbc2d68ccde24110ddd82766c7d99c` disponível no clone; em um clone raso, recupere-o com `git fetch origin d520d20fe1bbc2d68ccde24110ddd82766c7d99c`. Os comandos de emulador e navegador estão no [guia de QA](qa/README.md).

As notas C1/C2 abaixo pertencem ao formato 1.0. **Não foram transferidas como notas de participação, usabilidade ou aprendizagem da repescagem 1.1.** Esta revisão documenta os comportamentos efetivamente exercitados e suas evidências. O login Google docente real, a rede da universidade e aparelhos físicos não foram testados nesta rodada. A publicação estática é conferida separadamente no endereço público.

---

## Histórico — verificação da versão 1.0.0

**13/12/2026 · evidências separadas por escopo.**

Esta versão passou pelas baterias abaixo. Simulação não representa experiência de pessoas, aprendizagem medida ou certificação clínica. As notas do GDD original não foram reutilizadas como resultado do código atual.

### Resultados executados

| Escopo | Resultado | Evidência |
|---|---:|---|
| Motor e banco | 29.272 assertivas; 25 cenários principais, além das baterias C1 | [Motor/C1](qa/evidencias/motor-c1.json) |
| Regras de referência do DERIVA | 35/35 provas | [Regras](qa/evidencias/regras-referencia.json) |
| Transporte real no emulador | 14/14 cenários; 35 clientes; nove questões até o fim | [Rede](qa/evidencias/rede-35-clientes.json) |
| Interface, quatro equipes | Dez alunos em contextos independentes, professor e telão; cinco questões; 257 verificações | [Interface 4](qa/evidencias/interface-4-equipes.json) |
| Interface, confirmação com oito equipes | Dez alunos em novos contextos, professor e telão; oito questões; 383 verificações | [Interface 8](qa/evidencias/interface-8-equipes.json) |
| C2 docente | Dez sessões independentes; 52 questões e 208 oportunidades auditadas | [Docente](qa/evidencias/docente.json) |
| Reação | Onze verificações, duas etapas, toque/teclado, pausa/retomada e indisponibilidade | [Reação](qa/evidencias/reacao.json) |
| Serviço real | Domínio autorizado e autenticação anônima ativos; lista docente/criação negadas ao anônimo | [Produção: permissões](qa/evidencias/producao-permissoes.json) |
| Catálogo Lab-RA | Cinco testes existentes passaram, incluindo caminhos e integridade dos materiais | node --test tests/biblioteca.test.mjs |

Os ensaios completos da interface terminaram sem exceções JavaScript. O prazo de noventa segundos nas baterias instrumentadas permite conferir cada passo, com fechamento manual. O transporte também testa a condução automática e os limites temporais do motor.

### C1 — jogador

Cinco parcelas fixadas antes da bateria: envio aceito; alternativa que muda o acerto pessoal e a proporção do time; efeito da resposta efetivamente enviada; quatro tipos cognitivos respondidos; devolutiva que identifica escolha ou ausência. O contrafactual duplica o estado e altera somente a resposta do perfil.

Dez perfis independentes por tamanho de chave e por bateria. Acertos, erros e omissões são programados; não se inventam satisfação ou aprendizagem. O professor não é um papel jogável: C1 não se aplica à condução, que tem C2 própria.

| Bateria | 4 equipes | 8 equipes | Corte |
|---|---:|---:|---|
| Linha de base | 4,9464285714 | 4,9595959596 | > 4 |
| Repetição das mesmas condições | 4,9464285714 | 4,9595959596 | > 4 |
| Confirmação com novas sementes e percurso curto | 4,8500000000 | 4,9428571429 | > 4 |

Notas individuais, na ordem dos dez perfis:

- Base/reteste, quatro equipes: 5; 5; 5; 5; 4,75; 5; 5; 5; 5; 4,7142857143.
- Base/reteste, oito equipes: 5; 5; 5; 5; 4,7777777778; 5; 5; 5; 5; 4,8181818182.
- Confirmação, quatro equipes: 5; 5; 5; 5; 4,25; 5; 5; 5; 5; 4,25.
- Confirmação, oito equipes: 5; 5; 5; 5; 4,7142857143; 5; 5; 5; 5; 4,7142857143.

Comparações de corte usam valores sem arredondamento. A rotina verificar.mjs gera também os rastros por questão.

### C2 — participante e professor separados

| Papel | Notas individuais | Média exata | Corte |
|---|---|---:|---|
| Participante, confirmação | 10; 10; 10; 10; 10; 10; 10; 10; 10; 10 | 10/10 | > 9 |
| Professor, dez sessões | 10; 10; 10; 10; 10; 10; 10; 10; 10; 10 | 10/10 | > 9 |

A ficha do [participante](qa/evidencias/participante-c2.json) liga os dez itens a interface, regras e transporte. Foram observados seleção sem envio, confirmação aceita, conservação após recarga, devolutiva correspondente à escolha, histórico completo e telas de 320–430 px. Unicidade e isolamento também são demonstrados pelas provas de transporte com 35 clientes e pelas negativas de regras.

A ficha [docente](qa/DOCENTE-C2.md) usa dez contextos/salas próprios, cada um com quatro alunos por SDK. As larguras 320, 390, 430, 1280 e 1360 px aparecem duas vezes. As 52 questões produziram 198 envios, 188 acertos, dez erros e dez omissões; os balanços foram comparados a um livro independente de envios.

Telão é uma superfície pública, não um jogador. Sua apresentação foi conferida, inclusive ausência de controles docentes, convite, questões, confrontos e balanço. Não recebe uma nota fictícia de participação.

### Correções durante a execução

1. Configuração: uma alteração tardia do campo de alunos podia reaplicar a sugestão e substituir perguntas/prazo escolhidos. A adaptação automática ficou vinculada à mudança do tempo disponível; a escolha explícita foi preservada e retestada.
2. Percurso de dez minutos: acrescentados vinte segundos ao seletor e alinhados cálculo e devolutiva.
3. Pausa: o motor registra intervalos ativos. Uma resposta realmente confirmada no servidor antes da pausa, entregue por listener atrasado durante a pausa, permanece válida; envio originado na pausa continua rejeitado.
4. Encerramento: participante elegível retirado consegue recuperar o próprio balanço, sem reativação ou mudança de pontuação.
5. Reação: retomada reabilita o controle; troca de aba/conexão cancela timers; respostas assíncronas não acessam um objeto descartado após mudança de fase; tentativa inválida não vira zero.
6. Interface: título acessível separado, foco dos controles preservado, opções estáticas alinhadas e campos móveis legíveis.
7. Docente em 320 px: seletor de equipe abaixo de 44 px foi corrigido. O reteste encontrou overflow de três pixels no convite; a grade e o código foram ajustados. Depois disso, as dez sessões completas passaram.

Os dois diagnósticos docentes interrompidos estão preservados em qa/evidencias. Itens ainda não executados nesses diagnósticos ficaram pendentes, sem nota inventada.

### Segurança, privacidade e finalização

As regras testadas impedem que um aluno crie a sala, altere pontuação/estado, leia a memória privada, consulte a visão alheia ou modifique a lista docente. Requisições usam UID próprio e timestamp atribuído pelo servidor. A retomada revoga a aba docente anterior.

Na verificação real, a tentativa anônima usou os mesmos campos da aplicação e recebeu PERMISSION_DENIED. Nenhuma sala foi criada. A identidade anônima descartável do teste foi apagada; tokens não foram gravados no relatório.

O fechamento identifica motivo, dados e limites; separa erro de omissão; preserva respostas após recarga; não cria campeão para chave incompleta; mostra equipes no telão e histórico pessoal no aparelho. O CSV funciona e omite apelidos/UIDs. A reflexão opcional não bloqueia a saída.

### Limites precisos

- As partidas multicliente e o login Google docente foram exercitados no emulador com SDK real e identidades fictícias. Não foi feito login Google docente de produção.
- Em produção foram conferidos domínio, autenticação anônima e negativas de permissão, além da publicação estática registrada na entrega.
- Chromium com larguras móveis não equivale a iPhone/Android físico. Não se realizou uma aula na rede da universidade, nem teste de projeção em TV física.
- Não houve observação de alunos reais. Engajamento, compreensão percebida e interesse em repetir continuam sem medida humana.
- A régua ponderada de produção não recebeu uma nota global de 95/100; não se preencheram eixos subjetivos com resultados automáticos.
- O tempo de reação é recreativo e depende do aparelho. O material estático não é um sistema de exame com gabarito secreto.

Não foi necessária nova autorização para publicar: o pedido do autor autorizou implementação e publicação no Lab-RA; o acesso ao repositório estava disponível. Não foram alteradas regras, contas docentes, provedores, domínios ou serviços pagos.

