# TR Lab — Laboratório de Tempo de Reação

**GDD 1.0 | Especificação consolidada para desenvolvimento | 14/12/2026**  
**Nome de trabalho:** TR Lab (a identidade definitiva ainda pode ser alterada).  
**Escopo:** ferramenta acadêmica de experimentação sensório-motora, com Modo Individual e Modo em Grupo.  
**Estado da entrega:** especificação consolidada; versão individual inicial v0.1.0 executável em HTML. A homologação pelas escalas e pelo guia de fechamento depende das versões que o professor ainda enviará. A publicação e a integração Firebase não fazem parte desta entrega.

## 1. Visão e objetivo

Permitir que estudantes observem, registrem e interpretem o tempo de reação (TR) em milissegundos, diferenciando os efeitos da modalidade sensorial, discriminação, seleção de respostas, concorrência entre estímulos, previsibilidade e atenção. A ferramenta deve funcionar como laboratório experimental, não como jogo de ranking nem instrumento clínico validado. O ganho pedagógico reside na formulação de hipóteses, na comparação de condições e na discussão dos dados, inclusive erros e variabilidade.

O TR observado em um navegador representa o intervalo estimado entre início local do estímulo e início do toque, clique ou tecla. Inclui processamento sensorial e central, seleção/execução da resposta e atrasos instrumentais. Não é uma medida direta de condução nervosa, nem permite separar isoladamente cada etapa fisiológica. Um movimento de alcance deve ser estudado em tarefa própria, com início e fim definidos.

### Princípios

- Todo cálculo temporal ocorre no equipamento que apresenta o estímulo e recebe a resposta.
- Modalidade sensorial não é sinônimo de tipo de tarefa.
- Dados brutos são preservados, com critérios transparentes de validade, e nunca são apagados por o TR ser elevado.
- A estatística robusta é central, sem classificação arbitrária de normalidade ou diagnóstico.
- Visual sofisticado nas telas de configuração e resultado; neutralidade e estabilidade visual durante a medição.
- Uma aplicação, um motor experimental, duas modalidades de utilização; o Modo Individual não precisa de Firebase.
- Código do participante opcional; sem exigência de nome, dado de saúde, CPF, e-mail ou identificação pública.

## 2. Aproveitamento dos rascunhos e referência DERIVA

Rascunhos consultados na pasta do projeto: `simulador_tempo_reacao.html`, `Simulador-de-Tempo-de-Reação-HTML.html`, `teste_atencao_sustentada.html` e `teste_atencao_sustentada (1).html`. Aproveitar: instrução por fase, estímulos em área delimitada, preparação, indicadores, resultados por bloco, registro de data/hora/duração, histórico e exportação. Não herdar o código que fornece pista visual do som, registra duas respostas para uma tentativa, marca rejeição correta como omissão, ou altera a cadência de vigilância dependendo da resposta. Nenhum arquivo original foi modificado.

Referência de navegação: [DERIVA — ending-screen.tsx](https://github.com/DrMarioNascimento/lab-ra/blob/main/deriva-jornada-source/components/game/ending-screen.tsx), cujo encerramento possui abas Desfecho, Diário, Bússola e Reflexão com largura igual. TR Lab adota a mesma lógica funcional: abas fixas, uma página ativa, subabas para camadas mais densas, navegação sem rolagem horizontal. Não copiar as temáticas ou a identidade de DERIVA.

## 3. Modos de utilização

### 3.1 Modo Individual (primeira entrega)

O próprio participante configura a sessão, prepara os sentidos, pratica, executa e interpreta os resultados. O HTML deve ser autossuficiente, sem CDN, login ou comunicação de rede durante a tarefa. Uma vez carregado, o núcleo da sessão não depende de internet. Persistência local opcional e exportação explícita. Em iOS, abrir arquivo HTML no visualizador de arquivos não equivale a executar uma aplicação Safari; a versão hospedada HTTPS deverá ser validada antes da distribuição a alunos.

### 3.2 Modo em Grupo (segunda entrega)

O professor abre uma sala, define o protocolo e controla a atividade no PC. Participantes entram por código/QR; o telão mostra instruções e resultados agregados. O professor pode usar uma estação PC com teclado para demonstração individual, mantendo o monitor como fonte primária ou registrando explicitamente o projetor como fonte visual.

Duas formas de comando remoto: **disparo de tentativa** (professor libera tentativa, cliente dispara localmente) e **liberação de bloco** (professor autoriza um bloco e o cliente executa a sequência). A segunda é preferível para avaliações com conectividade variável.

O fluxo de dados é PC → Firebase → página aberta no celular → estímulo local → tempo local → resultado local → Firebase → PC. Nenhum timestamp do servidor é usado para subtrair o instante do estímulo do instante da resposta. Exemplo: o comando demora 500 ms, o TR local é 260 ms e o retorno demora 2 s. O relatório informa 260 ms, não 2.760 ms. A rede ainda pode afetar preparação, atrasos entre alunos e distrações; não pode ser considerada irrelevante para o contexto da tarefa.

## 4. Tipos de tarefa

| Código | Definição operacional | Exemplo | Respostas possíveis |
|---|---|---|---|
| TRS | Um estímulo conhecido e uma resposta pré-definida | Aparece círculo ou ouve tom: tocar | Uma |
| TRD | Um alvo exige resposta; não alvos exigem inibição | Vermelho: responder; azul, verde e amarelo: não responder | Uma ou contenção |
| TRE | Cada alternativa tem uma resposta distinta | Círculo: 1; quadrado: 2; triângulo: 3; losango: 4 | 2–4 (expansível) |
| CPT | Atenção sustentada, alvos menos frequentes | Responder somente à letra X | Uma ou contenção |

TRS alternado com qualquer modalidade como alvo é uma condição de resposta única com modalidade imprevisível, não exatamente a situação clássica de um único estímulo conhecido; manter essa nomenclatura descritiva no relatório.

### 4.1 Modalidades e apresentação

Modalidades elementares: visual (formas e cores, distinguindo preferência e acessibilidade), auditiva (tons de 500, 850, 1.250 e 1.750 Hz, amplitude e duração controladas em software), vibrotátil (pulsos produzidos pelo aparelho compatível). A frequência, duração e volume não são aferidos fisicamente no navegador.

| Apresentação | Regra | TRS | TRD | TRE |
|---|---|---|---|---|
| Isolada | Um bloco por modalidade | Detecção | Alvo vs. distratores | 2–4 associações |
| Combinada | Componentes apresentados nominalmente juntos | Sinais redundantes para mesma resposta | Conjunção: todos os componentes devem satisfazer o critério; combinações discordantes são não alvos | Alternativas multimodais congruentes associadas a botões |
| Alternada | Modalidades intercaladas aleatoriamente, sem ordem fixa | Responder a qualquer modalidade | Responder apenas à modalidade-alvo | Cada modalidade corresponde a um botão |

Quando há vibração no TRE isolado/combinado, limitar inicialmente a duas alternativas de padrão (dois pulsos vs. um pulso). No TRD vibrotátil, a detecção do padrão depende da informação temporal que o distingue; registrar latência desde a solicitação do primeiro pulso e interpretar como reconhecimento de padrão, não como detecção simples. Não permitir comparação direta como se as condições compartilhassem o mesmo instante informativo. A modalidade alternada pode utilizar pulso único e escolha pela modalidade, evitando esse problema.

O conjunto de estímulos de TRD combinado inclui alvos inteiramente corretos, distratores com um componente incompatível e distratores com todos incompatíveis; nenhum sentido isolado prediz todos os acertos. Para TRS combinado, distinguir facilitação redundante de uma exigência lógica de combinação (que pertence ao TRD). A simultaneidade física entre tela, som e motor de vibração deve ser aferida com instrumentos externos; a primeira versão fornece disparo nominal local e registra estimativas disponíveis, não simultaneidade laboratorial comprovada.

### 4.2 Extensões previstas e não implementadas nesta primeira versão

- Alternância **de regra** (pista anuncia regra vigente; ensaios de repetição e troca, custo de alternância), distinta da alternância de modalidades.
- Distratores congruentes/incongruentes (flanker), compatibilidade espacial (Simon), interferência semântica e tarefa de stop-signal com desenho específico.
- Dupla tarefa com avaliação da atividade secundária; manipulação de instruções de rapidez/acurácia; reação versus movimento com dois eventos distintos.
- Lei de Hick–Hyman com blocos de 1/2/4 alternativas equiprováveis (e outras quantidades, se apropriadas); relação TR × log₂(N), regressão e incerteza. O TRE já permite configurar alternativas, mas esse experimento longitudinal e sua análise dedicada ainda não foram implementados.
- Comparação entre sessões equivalentes em painel próprio, importação JSON e relatório XLSX. A v0.1 permite reabrir sessões salvas e exportar CSV/JSON, mas não reúne múltiplas sessões em um único comparador.

## 5. Fluxo de experiência

1. Tela de início: escolher TRS, TRD, TRE ou CPT; modalidade(s); apresentação; alternativas/estímulo-alvo; forma de resposta; protocolo; limites e identificação opcional.
2. Preparação: conferir posição, ruído e conexão; teste de áudio desbloqueado por gesto do usuário, teste de vibração e confirmação perceptiva. Não iniciar modalidade sem suporte e confirmação. Registrar saída de áudio informada e configuração do aparelho.
3. Instruções específicas de cada bloco e demonstração das associações relevantes.
4. Familiarização obrigatória em cada bloco, com no mínimo 6 tentativas e ciclos inteiros. Feedback didático disponível apenas no treino.
5. Avaliação: área central neutra, botões fixos, toque inicial (`pointerdown`) ou tecla inicial (`keydown`, sem repetição automática), sem revelação visual do tom ou vibração. Intervalo de espera aleatório, sem transições no estímulo; feedback avaliativo apenas no relatório. Pausa disponível; mudança de foco/visibilidade interrompe tentativa e requer retomada explícita.
6. Pausa entre blocos e avanço voluntário. Permitir encerrar com relatório parcial; indicar condições não realizadas.
7. Relatório estatístico em abas e subabas; opção salvar localmente, exportar, imprimir ou retornar à configuração.

## 6. Protocolos de avaliação

### 6.1 Geração das tentativas

Cada ciclo inclui uma exposição por estrato-alvo de interesse; TRD inclui não alvos de forma explícita. A ordem dentro de cada ciclo é embaralhada. Ciclos equilibrados facilitam comparações e impedem que uma condição desapareça ao atingir a precisão antes das demais. Ciclo curto também cria uma restrição de previsibilidade (sem reposição); isso precisa ser documentado e aperfeiçoado para estudos com exigência de aleatorização mais complexa. Não mostrar ao aluno a composição do próximo ciclo.

Uma tentativa possui ID único, estado e desfecho principal único. O estado passa por espera, apresentação, resposta/janela encerrada e intervalo. Não confundir não resposta correta ao não alvo com omissão. Uma resposta posterior ao desfecho pode ser armazenada como evento secundário, sem mudar o desfecho principal nem criar registro duplicado.

Parâmetros iniciais de engenharia (não normas fisiológicas): espera de 900–2.600 ms; janela de 1.500 ms; estímulo visual 300 ms; classificação operacional de antecipação antes do estímulo ou TR menor que 80 ms. Todos os registros ficam exportáveis, inclusive lentos, respostas erradas e falhas técnicas. Respostas fora da janela são marcadas/registradas conforme fase. Os valores podem ser revistos após piloto; não servem para diagnóstico.

CPT: duração fixa de aproximadamente 2, 4 ou 6 minutos (60, 120 ou 180 apresentações, 20% de alvos em ciclos de cinco); visual por 250 ms, janela 800 ms, cadência nominal de 2 s independentemente da resposta; não interromper por precisão estatística. Evitar pista de cor para letra alvo. Pausas devem constar como quebra de continuidade. Cadência física e jitter precisam ser aferidos.

### 6.2 Protocolos disponíveis

| Protocolo | Encerramento | Uso recomendado |
|---|---|---|
| Adaptativo (padrão individual) | Critérios operacionais de precisão e tendência por condição, com limite de ciclos/tempo | Estimativa intraindividual |
| Fixo | Ciclos previamente definidos (10, 20, 30, 40, 60 ou 80) ou limite de segurança de duração | Comparação experimental, mesma exposição |
| Por tempo | Limite configurado; concluir ciclo em andamento | Aula de duração limitada |
| CPT | Quantidade/duração própria, independente do adaptativo | Análise temporal de vigilância |

O encerramento é avaliado no limite entre ciclos, por isso o tempo real pode ultrapassar ligeiramente o limite solicitado; informar duração efetiva. Nunca excluir respostas lentas para atingir precisão. Se uma condição não atinge critérios no limite, registrar como limite atingido, não como desempenho inválido ou estável.

### 6.3 Critério adaptativo não paramétrico — v0.1

Mediana é o estimador principal. Utilizar intervalo por estatísticas de ordem com distribuição binomial Bin(n, 0,5), sem pressupor normalidade. Sob observações independentes e uma distribuição estável com mediana comum, para amostra ordenada X_(1)…X_(n), escolher o maior k tal que 2 P[Bin(n,0,5) ≤ k−1] ≤ α local. Intervalo [X_(k), X_(n−k+1)]. Se não houver k válido, intervalo indisponível. Empates tornam o procedimento conservador sob condições usuais.

Verificações planejadas em **20, 30, 40, 50, 60, 70, 80 respostas válidas por estrato**, máximo de sete por estrato. O orçamento α de 0,05 de cada bloco é dividido por sete e pelo número de estratos; Bonferroni garante controle simultâneo entre os pontos planejados, sob os pressupostos. O software usa o último ponto disponível, explicitando o n do intervalo, que pode diferir do n final. Não chamar isso de implementação literal da confidence sequence de Howard e Ramdas; trata-se de uma alternativa conservadora de olhares planejados. A extensão para uma sequência de confiança otimizada é possível, mas requer implementação e validação próprias.

Critério de largura: IC com largura ≤ 2 × semilargura-alvo selecionada (20, 30 ou 40 ms). Critério descritivo adicional: diferença absoluta das medianas das duas últimas janelas de dez respostas válidas ≤ máximo(15 ms, semilargura-alvo). Ambos devem ser satisfeitos em todos os estratos. A tendência não é teste formal de equivalência; não provar estabilidade fisiológica nem declarar que p>0,05 significa equivalência. Resposta muito variável pode ser estimada se houver dados suficientes; não impor teto de variabilidade como exclusão.

Limite padrão: 80 ciclos por bloco e 8 min (2, 4, 8 ou 12 min configuráveis), o que ocorrer primeiro após ciclo, salvo interrupção. Cada ciclo contém uma exposição de cada estrato-alvo; se houver erros, pode-se encerrar antes de obter 80 válidas. Registrar verificações, motivo e duração. Um participante sem resposta válida terá relatório com campos ausentes, não zeros artificiais.

Pseudocódigo:

```text
para cada bloco:
    familiarizar (registros separados)
    enquanto não encerrado:
        gerar ciclo equilibrado e aleatorizar ordem
        para cada ensaio do ciclo:
            aguardar; apresentar estímulo local; registrar onset estimado
            aceitar primeira resposta pertinente à janela; classificar
            persistir desfecho único e dados brutos
        se adaptativo:
            para cada estrato:
                válidas = acertos daquele estrato
                selecionar último n de verificação disponível
                calcular IC não paramétrico ajustado no primeiro n válido
                calcular diferença entre medianas das últimas duas janelas
            se todos satisfazem critérios: finalizar por precisão
        verificar limite de ciclos e de tempo; finalizar com motivo explícito
```

Premissas e limitações: erros e omissões selecionam as respostas que compõem a distribuição dos acertos. Aprendizagem, fadiga, dependência serial, alteração de estratégia e diferenças de hardware podem romper o modelo; o intervalo não é garantia incondicional para a população ou para o estado fisiológico do participante. Testar cobertura em simulação e testar-retestar em piloto antes de afirmar validade. Reportar acurácia e n simultaneamente.

## 7. Estatística e relatório

### 7.1 Indicadores

Para acertos válidos: mediana, média complementar, Q1, Q3, IIQ, MAD não escalonado, DP amostral, mínimo, máximo, P10 e P90. Quartis/percentis por interpolação linear (tipo 7). Número de válidas, total, acertos, contenções corretas, falsos alarmes/comissões, omissões, escolha errada, antecipações, respostas tardias, interrupções e falhas técnicas. Acurácia = (acertos + contenções corretas)/tentativas elegíveis; taxa de acerto de alvo = acertos/alvos elegíveis; falsos alarmes = comissões/não alvos elegíveis. Antecipações, interrupções e falhas técnicas fora desses denominadores, mas informadas em contagem. Sem dados elegíveis, mostrar ausente (—). No CPT, comparar quatro segmentos cronológicos de igual quantidade de ensaios, com contagens/taxas próprias.

### 7.2 Inferência

Spearman ρ entre ordem das respostas válidas e TR, descritivo e sem p-valor nesta versão. Para o TRS alternado com **duas modalidades**, protocolo fixo concluído, todos os ciclos completos e corretos, oferecer teste exploratório de randomização bilateral por trocas de rótulo dentro dos ciclos, diferença de medianas e p Monte Carlo (1.999 replicações, ajuste +1, semente fixa). Não executar para coleta adaptativa, condições sem pareamento ou dados incompletos. O teste pressupõe o desenho de randomização e ausência de efeitos de sequência que invalidem a permutação. A escolha das análises deve respeitar a questão experimental; não usar significância como regra de encerramento.

Para Modo em Grupo: agregar por participante e condição (medianas individuais), não tratar tentativas da turma como participantes independentes. Wilcoxon pareado (duas condições pareadas, com hipóteses apropriadas) e Friedman (três ou mais condições pareadas) são possibilidades futuras, com tamanho de efeito, ajuste de multiplicidade e dados ausentes descritos. Evitar ranking irrestrito entre aparelhos diferentes. Para modo individual, não parear tentativas arbitrariamente; inferência em séries individuais exige delineamento e tratamento da dependência.

### 7.3 Arquitetura visual inspirada em DERIVA

| Orelha principal | Conteúdo e subcamadas |
|---|---|
| **Visão geral** | Cartões com mediana, acurácia, IIQ e válidas/total; proporção de desfechos; motivo de encerramento e interpretação prudente |
| **Evolução** | Série temporal com pontos esféricos e mediana acumulada; histograma; diagrama dos cinco números em subabas |
| **Estatística** | Centro/dispersão, precisão da estimativa com gráfico de intervalos, qualidade/acurácia em subabas |
| **Comparar** | Medianas e IIQ por condição em escala comum; teste inferencial quando o desenho for elegível; CPT por trechos |
| **Dados** | Linhas de tentativas, desfechos e metadados; exportação de todos os ensaios incluindo treino |

Cabeçalho com condição selecionável e barra de cinco botões fixos, sem navegação horizontal. Exibir apenas o conteúdo ativo, com ações de salvar, CSV, JSON, imprimir e início. Para conteúdo extenso, permitir rolagem interna controlada (tabela e detalhamento), não uma página de resultados interminável. No relatório de demonstração, rotular permanentemente **DADOS SIMULADOS** e impedir salvamento como avaliação real.

### 7.4 Identidade visual

Paleta escura azul-grafite, ciano e branco, contraste legível; profundidade em cards e botões, relevo com sombras e reflexos; pontos esféricos e preenchimentos de barra com volume sutil. Não inclinar eixos nem usar perspectiva 3D que modifique áreas, comprimentos ou posições estatísticas. Nos gráficos, unidades, legenda, eixo, n e rótulo do conteúdo são essenciais. Durante o teste, fixação neutra e ausência de animações decorativas, pistas sonoras de interface ou brilho que sinalize o instante do estímulo. Formas como alternativa às cores. Navegação por toque e teclado; orientação vertical por padrão, sem exigir rotação. Tela cheia nativa apenas quando suportada.

## 8. Arquitetura técnica e modelo de dados

### 8.1 Núcleo individual

- `engine.js`: gerador de ciclos/estratos, classificação, estatística descritiva, IC por postos, critério de precisão e teste de randomização. Independente de DOM e rede.
- `app.js`: controlador de fase, scheduler, interação, estimativas locais, pré-teste sensorial, relatório, armazenamento, exportação e interface.
- `style.css`: sistema visual responsivo e impressão.
- `index.template.html` + `build.py`: geração de `index.html` autossuficiente, adequado à hospedagem estática (GitHub Pages), sem dependências externas.
- `TRLocal`: interface de observação inicial (versão, estado, relatório). Na fase grupo, adicionar entradas explícitas de comando ao controlador; não confundir essa interface atual com uma integração remota já disponível.

Cronometragem monotônica local baseada em `performance.now()` e timestamp de eventos, com fallback para leitura local. Onset estimado no dispatch em frame de renderização, ou estimativa de saída de áudio em bloco exclusivamente auditivo via `AudioContext.getOutputTimestamp()` quando disponível. Guardar origem da estimativa, horário de solicitação, jitter, timestamp de resposta e modalidade. Não corrigir universalmente latência com constante inventada. Para combinado, referência local ao disparo, sinalizando possível assincronia física. A saída Bluetooth, a tela, o teclado, o toque e a vibração podem adicionar latência; repetir no mesmo dispositivo e aferir com fotodiodo, microfone/loopback e sensor/atuador quando finalidade exigir.

Estrutura de dados:

```text
Session { id, version, createdAt, endAt, durationMs, status, config,
          blocks[] }
Block { id, type, title, mods, presentation, conditions, responses,
        startAt, endAt, durationMs, endReason, training[], records[],
        checks[], finalCheck, pauses[] }
Trial { id, blockId, phase, trial, cycle, stimulus, modalities, stratum,
        expected, response, presented, plannedOnset, commandAt,
        onsetEstimate, onsetBasis, audioOutputEstimate, dispatchJitterMs,
        inputAt, rt, outcome, recordedAt, lateInput }
```

A configuração armazena versão, código opcional, dispositivo/navegador, fuso, modalidade, protocolo, parâmetros e saída de áudio quando relevante. CSV longo, uma linha por ensaio, compatível com Excel e importação em software estatístico; JSON preserva hierarquia, verificações e metadados. Proteger CSV contra células de fórmula e escapar entradas de texto. Armazenamento individual v0.1: localStorage por origem, acionado pelo usuário (manual ou opção prévia de salvar ao final), conferência de escrita e mensagem de erro em caso de falha. Não garante preservação se limpar dados, usar modo privado, fechar antes de salvar ou atingir quota. Histórico permite reabrir e excluir sessão específica. Para v1 futura, IndexedDB e salvamento progressivo recuperável.

### 8.2 Adaptador futuro de Modo em Grupo

Modelo lógico, a validar no repositório e na infraestrutura do professor:

```text
rooms/{roomId}/config {ownerUid,protocolVersion,parameters,status}
rooms/{roomId}/participants/{uid} {code,capabilities,presence,lastAck}
rooms/{roomId}/commands/{commandId} {seq,kind,blockId,trialId,issuedAt,expiresAt}
rooms/{roomId}/acks/{uid}/{commandId} {received,status}
rooms/{roomId}/results/{uid}/{sessionId}/{blockId}/{trialId} = Trial
```

- Autenticação e regras de segurança: professor autenticado controla apenas sua sala; alunos autenticados anonimamente leem a configuração e escrevem apenas seus dados; telão recebe agregados/visão autorizada; nenhum resultado individual de terceiros exposto por padrão. Definir retenção e exclusão; LGPD e finalidade pedagógica. Nunca gravar credenciais em código. Escolher projeto Firebase, Firestore ou Realtime Database e namespace após auditoria do ambiente; não alterar regras compartilhadas com outros jogos sem aprovação.
- Comandos idempotentes, sequência monotônica, IDs únicos, expiração e confirmação. Reentrada ou replay de listener não pode disparar novamente uma tentativa executada. A página precisa estar aberta e preparada; nenhuma promessa de disparar vibração com app suspenso ou background.
- Recebido comando válido, cliente agenda espera local e apresenta estímulo; envia ack e resultado em momentos separados. Atraso de envio não interfere no TR. Não calcular TR pelo timestamp Firebase.
- Se cair rede durante bloco autorizado, cliente termina localmente; grava fila persistente IndexedDB e sincroniza por ID quando voltar. Se cair antes de receber comando, não inventar estímulo remoto, aguardar ou escolher modo independente. Professor distingue “preparado”, “comando recebido”, “em coleta”, “resultado local informado”, “resultado recebido”, “offline” e “pendente”; uma pausa remota não alcança instantaneamente cliente desconectado.
- Painel professor: sala/código, entrada, capabilities, protocolo, liberar/disparar, pausar/retomar, avançar, repetir identificado, remover conexão problemática e permitir retorno, encerrar. Não usar estímulos do telão como fonte de medição do celular. Telão para instruções, evolução coletiva e agregados; não revelar alvos auditivos/visuais de outros participantes durante tarefa. Usar fones ou estações no auditivo.
- Contrato de aceitação: simular 35 clientes e variação artificial de latência/perda; validar que TR local permanece idêntico com atrasos diferentes e que cada resultado chega uma só vez. Verificar permissões e resistência a replay. Testar projetos atuais sem alterar outros aplicativos. Modo em Grupo não está implementado na v0.1.

## 9. Validação e fechamento

### 9.1 Aceitação funcional

- A tela não exige Firebase ou rede durante teste individual; navegador compatível carrega HTML autossuficiente.
- Cada tipo de tarefa tem regra e classificação distintas; TRD preserva contenção; TRE tem respostas diferentes, alternância de modalidades é imprevisível dentro das restrições de ciclo.
- Áudio exige interação e confirmação; não apresenta pista visual do onset; vibração só liberada com suporte/confirmada. Falhas de hardware ou suspensão de página não geram TR válido.
- Uma tentativa, um desfecho principal; clique/tap tardio ou repetido não duplica; pausa/interrupção preserva registros.
- Estatísticas correspondem a dados conhecidos; intervalos usam os postos e níveis definidos; sem validade suficiente, indicar ausência. Adaptativo distingue limite e critério atingido.
- Relatório: abas e subabas interativas, escala correta, dados simulados rotulados, CSV/JSON e salvamento explícito. Verificar smartphone 320–430 px, tablet, PC, teclado e acessibilidade.

### 9.2 Testes e auditoria da primeira implementação

Há testes automatizados do núcleo (Node) e fluxo de interface (Chromium/Playwright, relógio simulado), arquivos incluídos no pacote. Consultar `RELATORIO_QA.md` para resultados e limitações efetivas. Não substituir a checagem física de áudio/vibração/latência, uso com iPhone e Android reais, validação de storage/exports no ambiente hospedado e avaliação por usuários.

### 9.3 Piloto acadêmico antes de classificar como validado

1. Validar temporização instrumental: tela (fotodiodo), áudio (microfone/loopback), vibração (acelerômetro externo), resposta (atuador ou referência temporal). Quantificar viés, dispersão e desvio entre modalidades/dispositivos. Não inventar compensação.
2. Simular distribuições assimétricas, erros, dependência, drift, censura e limites, e verificar taxas de cobertura/encerramento. Critérios atuais são proposta de piloto, não regra validada universalmente.
3. Piloto com estudantes: compreensão das regras, conforto, tempo real, taxa de perda, efeito de prática, consistência teste–reteste e viabilidade em aula. Controlar ordem dos blocos (contrabalanceamento) e aparelho quando a pergunta exigir inferência.
4. Aplicar os instrumentos oficiais de avaliação e guia de finalização fornecidos pelo professor, registrar evidência por item, corrigir e repetir até os limiares exigidos ou relatar justificadamente o que falta. Não atribuir pontuação fictícia, nem confundir execução automatizada com avaliação real de alunos.
5. Conferir licença, autoria institucional e créditos antes da publicação; usar identidade final definida pelo professor. Publicar o modo individual somente após checagem adequada; desenvolver grupo depois com o mesmo núcleo.

## 10. Referências técnicas e científicas

- Hick, W. E. (1952). On the rate of gain of information. *Quarterly Journal of Experimental Psychology*, 4, 11–26. https://doi.org/10.1080/17470215208416600
- Hyman, R. (1953). Stimulus information as a determinant of reaction time. *Journal of Experimental Psychology*, 45, 188–196. https://doi.org/10.1037/h0056940
- Howard, S. R.; Ramdas, A. (2022). Sequential estimation of quantiles with applications to A/B-testing and best-arm identification. https://arxiv.org/abs/1906.09712 (fundamento para inferência sequencial; algoritmo da v0.1 usa olhares planejados e Bonferroni, não a sequência de confiança do artigo).
- Anwyl-Irvine, A. L. et al. Realistic precision and accuracy of online experiment platforms, web browsers, and devices. *Behavior Research Methods*. https://doi.org/10.3758/s13428-020-01501-5
- Bridges, D. et al. (2020). The timing mega-study: comparing a range of experiment generators, both lab-based and online. *PeerJ*, 8, e9414. https://pmc.ncbi.nlm.nih.gov/articles/PMC7512138/
- MDN Web Docs. Vibration API. https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API
- MDN Web Docs. AudioContext.getOutputTimestamp(). https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/getOutputTimestamp
- Firebase. Web offline capabilities and read/write data. https://firebase.google.com/docs/database/web/offline-capabilities ; https://firebase.google.com/docs/database/web/read-and-write

## 11. Decisões de projeto e pendências explícitas

Nome provisório TR Lab; escolha de HTML estático sem dependências; protocolo adaptativo padrão com semilargura de 30 ms, limite padrão de 8 min, critérios provisórios; vibrotátil dependente de hardware, reconhecimento de padrão exploratório; análise inferencial restrita ao desenho aplicável; relatório com relevo sem distorção dos eixos. Essas decisões são propostas técnicas e podem ser revistas pelo professor. A especificação é consolidada, mas a implementação inicial não equivale a produto homologado. Nenhum repositório, card ou Firebase foi alterado. As escalas oficiais e guia de fechamento ainda não foram anexados nesta conversa neste ponto, e nenhuma nota foi inventada.
