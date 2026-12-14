# Chaveamento Muscular · Unidade 2

**Aplicativo 1.1.0 · Formação por tamanho desejado e repescagem**

A revisão 1.1 amplia a versão 1.0.0, publicada em 13 de dezembro de 2026. As evidências de execução pertencem ao [relatório de verificação](VALIDACAO.md); esta atualização não antecipa notas de teste.

[Abrir a atividade](https://lab-ra.dragongames.dev.br/chaveamento-muscular/) · [Card Deriva](https://lab-ra.dragongames.dev.br/bancadas.html#chaveamento-muscular) · [Análise pedagógica completa](../docs/CHAVEAMENTO-MUSCULAR-ANALISE.md)

Campeonato de revisão de excitabilidade, junção neuromuscular, sarcômero e contração. Cada aluno responde no próprio aparelho e contribui para sua equipe. O professor escolhe o tamanho desejado dos grupos; o sistema distribui quem efetivamente entrou. A modalidade **Repescagem** usa dupla eliminação. A opção **Classificação completa** preserva a disputa das demais colocações depois de cada confronto.

## Para usar em aula

1. Abra **Entrar como professor** com a conta Google já autorizada para o DERIVA.
2. Informe alunos previstos, tempo disponível e **tamanho desejado da equipe, de 2 a 15 pessoas**. O padrão é cinco, com Repescagem, duas questões por confronto, 25 minutos disponíveis e 30 segundos por resposta. Escolha o formato e confira a previsão de equipes e duração. A quantidade definitiva depende dos participantes presentes no momento do sorteio.
3. **Criar sala** mostra código e QR. **Copiar convite** leva à mesma entrada. **Abrir telão** abre a projeção da sala em outra aba. Em outro computador, abra a atividade, escolha **Abrir telão** e informe o código.
4. Cada aluno entra com código/QR, apelido e figurinha, sem conta Google. A modalidade usa um aparelho por aluno, com várias pessoas podendo integrar a mesma equipe.
5. **Sortear equipes** embaralha os inscritos presentes e os distribui de modo equilibrado. Confira a formação; ajustes manuais são possíveis antes do início. Se o tamanho escolhido formar apenas uma equipe, reduza-o para obter pelo menos duas. Uma equipe com um integrante é permitida e recebe aviso; não se exclui o aluno para completar os outros grupos.
6. **Iniciar campeonato** mantém a formação conferida. Equipes vazias ou desequilíbrio superior a uma pessoa precisam ser corrigidos antes da largada. Novo sorteio pede confirmação; entradas ou saídas na preparação exigem conferir novamente. Depois do início, novos ingressos ficam fechados; participantes existentes podem retornar pela mesma identidade técnica.
7. Quando sua equipe estiver disputando, o aluno marca e confirma uma alternativa. Selecionar ainda não envia. A primeira resposta aceita prevalece. Rapidez na resposta conceitual não acrescenta pontos.
8. Quando estiver aguardando, de folga ou eliminada da chave, a equipe acompanha os confrontos como observadora. Essas questões não contam como erro nem omissão no histórico pessoal. No desempate, somente as equipes envolvidas respondem para a disputa.
9. O professor pode pausar, retomar e avançar. Encerrar uma fase antes do prazo pede confirmação. A explicação pode ter avanço manual ou automático; a passagem entre rodadas é conduzida pelo professor.
10. No final, consulte balanço, chave e questões. O professor exporta CSV; cada aluno consulta o histórico das oportunidades em que sua equipe efetivamente disputou.

**O painel docente deve permanecer aberto e ativo**, pois processa os pedidos. **Sala → Sair do painel** aguarda a confirmação da pausa. Para continuar em outro aparelho, use a mesma conta e **Retomar sala**. A retomada transfere a condução para uma única aba.

Celular em orientação vertical. Conteúdos longos permitem rolagem para preservar texto e toque. Tela cheia utiliza a capacidade do navegador; quando indisponível, a atividade continua na janela atual.

## Formação de equipes, no padrão do Eita

O professor escolhe o tamanho desejado, não uma quantidade fixa de quatro ou oito equipes. Para a formação, “presentes” são os inscritos que continuam na sala, sem retirada operacional. Ausência de sinal não comprova ausência física; o professor confere a lista antes do sorteio. A formação usa:

\[
\text{número de equipes} = \left\lceil\frac{\text{participantes presentes}}{\text{tamanho desejado}}\right\rceil.
\]

Depois de embaralhar os participantes, a distribuição equilibra os grupos, com diferença máxima de uma pessoa. O tamanho informado é o máximo desejado por equipe; o tamanho final pode ser menor. Não há obrigação de completar o último grupo nem de deixar alguém fora.

| Presentes | Tamanho desejado | Equipes calculadas | Formação equilibrada |
|---:|---:|---:|---|
| 35 | 3 | 12 | Onze equipes de 3 e uma de 2 |
| 35 | 4 | 9 | Oito equipes de 4 e uma de 3 |
| 35 | 5 | 7 | Sete equipes de 5 |
| 35 | 6 | 6 | Cinco equipes de 6 e uma de 5 |
| 35 | 15 | 3 | Duas equipes de 12 e uma de 11 |
| 3 | 2 | 2 | Uma equipe de 2 e uma de 1, com aviso |
| 10 | 15 | 1 | Reduzir o tamanho desejado antes de iniciar |

Na preparação da sala, o professor pode aplicar outro tamanho antes do sorteio. Se já houver formação, a alteração pede confirmação e exige conferir a nova distribuição.

A chave aceita **de 2 a 32 equipes**, com até 64 participantes. Não é preciso que a quantidade seja potência de dois. Folgas e esperas acomodam a chave: não geram acertos, pontos fictícios ou derrotas.

Uma equipe individual resultante do balanceamento continua pertencendo à sala conduzida. Isso não cria um modo solo aberto. O aviso permite ao professor considerar a oportunidade de colaboração sem impedir automaticamente a participação.

## Formatos de campeonato

### Repescagem — dupla eliminação

Esta é a opção inicial da configuração nova. Uma equipe começa sem derrotas. Ao perder pela primeira vez, continua na disputa pelo título pela repescagem. A segunda derrota encerra sua participação competitiva; os integrantes ainda podem observar o andamento, e suas respostas permanecem disponíveis no balanço final.

| Situação | O que acontece |
|---|---|
| Nenhuma derrota | Continua na chave principal. |
| Primeira derrota | Passa à repescagem; continua podendo ser campeã. |
| Segunda derrota | Sai da disputa pelo título e acompanha como observadora. |
| Folga ou espera | Aguarda um confronto; não recebe derrota nem oportunidade fictícia de resposta. |
| Final vencida pela equipe invicta | A adversária recebe a segunda derrota e o campeonato termina. |
| Primeira final vencida pela equipe da repescagem | A equipe antes invicta recebe sua primeira derrota. Há uma **final adicional** para decidir o título. |

A final adicional preserva a mesma regra para ambas: nenhuma equipe perde o campeonato com apenas uma derrota. Ela não é uma extensão facultativa do professor quando a regra de dupla eliminação foi escolhida.

Equipes eliminadas na mesma rodada podem compartilhar colocação. O resultado não inventa um desempate entre equipes que não se enfrentaram para essa posição. Acertos acumulados não refazem a chave nem desfazem uma eliminação.

### Classificação completa

É a continuidade da proposta original: perder um confronto muda a faixa de colocação disputada. As equipes continuam tendo confrontos de classificação, em vez de serem eliminadas pela segunda derrota. Com quantidade variável de equipes, algumas rodadas podem incluir folgas ou esperas; essas situações ficam fora da contagem de oportunidades.

O professor escolhe o formato antes de começar. A tela dos alunos recebe o formato da sala; não solicita uma segunda escolha individual.

## Participação, pontuação e observação

Cada confronto usa duas ou três questões-base. Confrontos da mesma rodada podem ocorrer simultaneamente com a mesma questão; a indicação da tela informa se a equipe está disputando ou observando. As alternativas são embaralhadas por sala e mantêm correspondência com o telão.

**Proporção no confronto = acertos ÷ (integrantes elegíveis no início × questões-base efetivamente destinadas à equipe naquele confronto).**

A composição elegível é fixada no início. Retirada ou falta de sinal não favorece uma equipe reduzindo sua base. Essa regra só é aplicada às questões em que a equipe estava convocada a responder. Observar, aguardar ou ter uma folga não cria uma oportunidade de resposta e não entra no denominador.

| Registro | Como é contado |
|---|---|
| Equipe disputando; resposta correta confirmada | Acerto em uma oportunidade real. |
| Equipe disputando; alternativa incorreta confirmada | Erro em uma oportunidade real. |
| Equipe disputando; participante não envia no prazo | Omissão, separada de erro. |
| Equipe aguardando, de folga ou observando após eliminação | Não conta como oportunidade, erro ou omissão. |
| Questão extra de outro confronto | Observação, sem afetar o resultado pessoal ou o da equipe. |
| Reação de outro confronto | Não exige envio nem cobertura dos observadores. |

Não há ranking público individual. Percentuais de pessoas com números diferentes de oportunidades não são uma classificação de aprendizagem. O histórico pessoal mostra apenas o que aquela pessoa teve oportunidade competitiva de responder.

### Desempates

Primeiro vem uma questão extra, destinada às equipes cujos confrontos permanecem empatados. As demais acompanham. Persistindo empate, o padrão faz um sorteio com semente e resultado registrados, reproduzível após recarga.

Opcionalmente, há reação recreativa: treino e três tentativas, mesmo estímulo visual, auditivo ou combinado para os participantes do desempate, com alvo fixo. Cada pessoa precisa de duas medidas válidas. Calcula-se a mediana pessoal e a média dessas medianas na equipe. Todos os integrantes elegíveis dos dois times envolvidos precisam ter medida válida; observadores não entram nessa exigência.

Abaixo de 120 ms, acima de dois segundos ou indisponibilidade = tentativa inválida, nunca zero. Amostra incompleta ou médias iguais levam ao sorteio registrado. A fase dura quarenta segundos, com pausa disponível.

Aparelhos influenciam os milissegundos; isso não é diagnóstico ou medida isolada de capacidade. [Evidência experimental sobre latências](https://pmc.ncbi.nlm.nih.gov/articles/PMC9918597/).

### Duração

O campo de tempo oferece 10, 15, 20, 25, 30 e 40 minutos. A previsão depende de presentes, tamanho desejado, formato, número de questões, prazo de resposta e tempo de devolutiva. Mais equipes e a repescagem podem ampliar o campeonato. O tempo informado não encerra automaticamente a aula e não garante que qualquer configuração caiba em dez a quinze minutos.

Como orçamento do torneio, a dupla eliminação completa tem **2N−2 confrontos** quando a equipe invicta vence a primeira final, ou **2N−1** quando é necessária a final adicional, sendo N o número de equipes. Confrontos simultâneos compartilham tempo: a duração depende das rodadas efetivamente programadas, não da multiplicação indiscriminada desse total por todo o tempo de pergunta.

O professor confere a estimativa antes de iniciar. Pausas, discussão, conexão, desempates e a possível final adicional alteram o tempo. O orçamento do banco reserva, para cada rodada prevista, as questões-base e uma eventual questão extra: rodadas × (questões-base + 1) deve caber nas 36 questões. A reserva inclui o limite de rodadas do formato, com possível final adicional. Se a configuração ultrapassar o banco, é necessário ajustá-la antes do início; não se repete silenciosamente um gabarito já revelado.

## Banco e fechamento

**36 questões autorais:** nove para reconhecer, prever, aplicar e analisar. Todas têm explicação geral e por alternativa. O banco aborda excitabilidade, placa motora, Ca²⁺, ACh, sarcômero, ATP, tipos de contração, comprimento–tensão e controle da força. Os valores são exemplos didáticos.

A revisão inicial corrigiu a ambiguidade na sequência do ATP, a equivalência indevida entre articulação imóvel e fascículo sem encurtamento, a falta de distinção entre tensão ativa e passiva e a concentração de gabaritos em B. Referências primárias estão em **Fontes** e na análise completa. O material estático é educacional, sem promessa de gabarito secreto para exames.

O motivo real aparece no fim: campeonato concluído, encerramento docente ou sala encerrada antes de começar. Chave incompleta não recebe campeão inventado. Na repescagem, o histórico registra o caminho de derrotas e a final adicional quando necessária.

| Indicador | Base e limite |
|---|---|
| Resultado pessoal | Acertos, erros e omissões nas questões encerradas para as quais a equipe estava convocada; exclui futuro, observação e folgas. |
| Turma | Acertos/envios e oportunidades efetivas, com omissões explícitas; não usa a turma inteira quando só algumas equipes disputavam. |
| Questões para retomar | Até três maiores proporções de erro sobre envios; não inventa dificuldades se ninguém errou. |
| Reação | Mediana pessoal e média de equipe, com cobertura dos times do desempate; ausência nunca vira zero. |
| Colocação | Confrontos, derrotas e critérios efetivamente registrados; empates de colocação permanecem visíveis. |

A revisão individual recupera escolha, resposta esperada e explicação. Quem ficou observando não recebe uma resposta fictícia. A reflexão é opcional e fica só no aparelho: **“Que estrutura e mecanismo explicam a resposta, e qual registro sustenta sua explicação?”**

CSV com pseudônimos P1/P2, sem UID ou apelido, protegido contra fórmulas. A base pessoal deve corresponder às oportunidades reais. Registros de sala permanecem no Firebase até remoção administrativa; não há exclusão automática prometida.

## Classificação e acesso

Categoria **D**, atividade acadêmica de sala conduzida. Professor não joga; painel privado e telão são separados. A vitrine oferece um único acesso com cadeado. Alunos não escolhem modalidade nem criam sala. Identificação é apelido + figurinha; identidade técnica, autorização e equipe são independentes.

Fechar entradas não equivale a pausar. Retirada é operacional, sem banimento. O mesmo aparelho/navegador recupera a identidade; apelido não autentica. Participantes que efetivamente jogaram podem recuperar o balanço mesmo se estavam retirados no encerramento.

O jogo fica no card Deriva ao lado do Íon Race. Não altera regras, enredo ou salas dos outros jogos. Não há modo solo ou simulador de aula público.

## Compatibilidade e manutenção

Na configuração nova, `teamSize` registra o tamanho desejado e `format` distingue `repechage` de `placement`. Salas antigas sem `teamSize`, que registravam explicitamente quatro ou oito equipes, preservam o comportamento de classificação da versão anterior. Retomar uma sala antiga não deve convertê-la automaticamente em dupla eliminação.

Aplicação estática: engine.js (motor), questions.js (banco), network.js (rede), app.js (interface), design.css, QR e fontes locais. verificar.mjs contém testes do motor/C1; qa contém emuladores e testes de regras, transporte e navegador.

Firebase **deriva-32857**, SDK **11.10.0**. Identificação chaveamento-muscular; memória em salas/{código}/kv/chave, projeção em pub/chave e visões em visoes/{uid}. Regras existentes e autorização config/mestres preservadas. Alunos enviam pedidos com UID próprio e timestamp de servidor; somente o dono altera estado/pontuação.

Uma concessão por sala evita duas abas docentes simultâneas. Consumo e confirmação são transacionais. Intervalos ativos preservam envios válidos pré-pausa entregues com atraso e rejeitam envios originados durante a pausa. O servidor decide os prazos.

~~~sh
node chaveamento-muscular/verificar.mjs
~~~

Para rede e navegador, consulte [qa/README.md](qa/README.md). Evidências e limites estão em [VALIDACAO.md](VALIDACAO.md). Notas da versão 1.0 não validam automaticamente formação variável, observação, repescagem ou final adicional da versão 1.1.

Publicação no GitHub Pages existente. Reverter o commit remove o acesso e os arquivos, sem apagar sessões no Firebase. Nenhum novo serviço pago, domínio, provedor ou Firebase Hosting.

Barlow sob SIL OFL (OFL.txt); QR sob MIT (QR-LICENSE.txt). Materiais autorais seguem a licença do repositório.
