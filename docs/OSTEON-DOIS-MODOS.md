# OSTEON — Construa o Osso

**Guia do professor e análise de jogabilidade · v2.2**

[Entrar no jogo](https://lab-ra.dragongames.dev.br/construa-o-osso/) · [Ver a bancada](https://lab-ra.dragongames.dev.br/bancadas.html#osteon)

## Uma primeira aula com 35 estudantes

Abra **Entrar como professor**, selecione **Construtor → Rápido** e indique 35 alunos. Experimente 120 segundos por missão. A estimativa é de 16 a 17 minutos com entrada e discussão breve. Reserve mais tempo para o fechamento. A prévia permite ao docente experimentar o percurso sem abrir uma sala.

1. Projete o telão separado. Compartilhe o código ou QR. Cada estudante entra com apelido e figurinha. Conserve a aba do professor aberta e conectada durante o jogo.
2. Sorteie após conferir os presentes. Com 35 alunos, o sorteio produz oito quartetos e um trio. Antes de iniciar é possível ajustar a composição, respeitando três a cinco pessoas por grupo.
3. Peça uma previsão em uma frase antes do primeiro encaixe. “Que resultado esperam ver na diáfise e o que precisa permanecer estável?”
4. Resolva a primeira missão. Dê tempo para cada aluno ler a explicação e abrir **E se…?**. Peça que alguém mostre uma troca que melhorou um indicador e piorou outro.
5. Na segunda missão, explique o pacto e deixe as equipes decidirem. Depois de revelar os votos, pergunte quantas equipes precisariam mudar de ideia para alterar o resultado.
6. Na rodada sobre o pH, peça que distingam cálcio total de cálcio livre. Termine comparando o osso inicial com o final. Para guardar os resultados por equipe, exporte o CSV antes de sair.

Para uma segunda aula, experimente **Arena → Rápido**. Mantenha o percurso para comparar decisões e habilite a disputa por RANKL quando a turma já souber explicar o custo de deslocar a função de remodelação para a disputa. A classificação do campeonato e o objetivo integrado são resultados distintos.

## O que motivou as mudanças

| Problema observado na versão anterior | Mudança no jogo | Pergunta para discutir |
| --- | --- | --- |
| Uma sequência de construção conseguia pontuação alta com todas as evidências erradas. | O objetivo integrado exige explicações corretas e desempenho do osso. | Que evidência justifica a estratégia do grupo? |
| Era possível ganhar crédito pela retirada de tecido mesmo sem reposição. | A adaptação considera o contexto do estímulo, a proteção oportuna ou a renovação com reposição de matriz. | Quando a retirada de tecido cria um custo para a próxima rodada? |
| Perfusão e reservas tinham pouco peso nas decisões. | Baixa perfusão reduz a produção de osteoide e limita o reparo. Mineralizar agora pode consumir o recurso que faltará no calo duro. | O que a equipe decide conservar antes da missão de fratura? |
| A repetição favorecia memorizar alternativas. | Há quatro situações por missão, opções embaralhadas, pistas, resposta de incerteza e explicação individual. | A explicação ainda funciona se mudar a condição inicial? |
| Era difícil atribuir a mudança a uma carta específica. | Cada missão mostra duas metas e o histórico. O ensaio individual troca uma carta ou peça mantendo as demais decisões, o evento e a pressão recebida. | Trocar uma decisão muda o diagnóstico da equipe sobre o que aconteceu? |

## Percursos e responsabilidades

O mesmo endereço dá acesso aos dois modos. O professor escolhe a atividade após a autorização. O aluno entra na sala que recebeu. A prévia é reservada ao docente. As salas desta revisão têm códigos iniciados por **OT**. Códigos **OS** da edição anterior não são retomados nesta versão.

| Percurso | Missões | Construtor | Arena | Foco |
| --- | ---: | :---: | :---: | --- |
| Estação expressa | 1 | Sim | — | Transmissão de força e estrutura |
| Relâmpago | 3 | Sim | Sim | Arquitetura, impacto e carga |
| Rápido | 5 | Sim | Sim | Estrutura, remodelação, carga, pH e articulação |
| Intermediário | 8 | Sim | Sim | Integração e reparo |
| Completo | 14 | Sim | Sim | Integração de todas as missões |
| Oficina de arquitetura | 4 | Sim | — | Microarquitetura, medula e perfusão |
| Oficina mineral | 4 | Sim | — | Cálcio, fosfato, pH, vitamina D e PTH |
| Oficina de movimento | 4 | Sim | — | Carga, articulação e crescimento |
| Oficina de reparo | 5 | Sim | — | Remodelação e consolidação |

O Construtor aceita de 3 a 48 alunos e compara cada equipe com sua situação inicial. A Arena exige pelo menos duas equipes e aceita de 6 a 48. O professor pode deixar o tempo livre ou escolher 30, 45, 60, 90, 120 ou 180 segundos, pausar, retomar, acrescentar 30 segundos, resolver a rodada e avançar.

As funções de matriz, minerais, remodelação e articulação se alternam. Num trio, uma pessoa acumula duas funções. Num quinteto, a quinta pessoa assume a representação. O representante escolhe o encaixe e registra o voto coletivo. Todos recebem uma questão individual. O conselho permite solicitar uma ação a um colega, que mantém a decisão final.

A ordem de resolução é matriz, minerais, remodelação, articulação, encaixe e ajustes fisiológicos. A previsão de encaixe considera as cartas conhecidas. Os efeitos posteriores e as escolhas simultâneas dos adversários podem mudar o desfecho. A turma enfrenta o mesmo evento ambiental por missão.

## Teoria dos jogos aplicada

### Pacto de pesquisa

É um jogo de coordenação com limiar. O projeto próprio rende um encaixe extra. A pesquisa em rede rende dois aos participantes se ao menos dois terços das equipes ativas aderirem, com arredondamento para cima. Abaixo do limiar, a rede rende zero. Quem se abstém recebe zero. O saldo pode ser usado a partir da missão seguinte, um extra por rodada, pagando os materiais e realizando um primeiro encaixe válido.

Cada par da tabela indica os encaixes extras de A e B, nessa ordem.

| Escolha de A | B escolhe projeto próprio | B escolhe rede |
| --- | ---: | ---: |
| Projeto próprio | 1, 1 | 1, 0 |
| Rede | 0, 1 | 2, 2 |

Com duas equipes e valor igual para cada encaixe, há dois equilíbrios de Nash em estratégias puras. Se ambas escolherem o mesmo projeto, nenhuma ganha mudando sozinha. Se a probabilidade estimada de atingir o quórum ao aderir for p, a rede rende em média 2p e o projeto próprio rende 1. A indiferença ocorre em 50%. O segundo encaixe pode valer menos quando faltam materiais ou rodadas. Isso altera a decisão mesmo com estimativas de confiança iguais.

Em uma sala com nove equipes, seis precisam aderir. Se cinco já estão na rede, o sexto voto muda o retorno para todas elas. A tela revela o resultado e o que aconteceria se apenas o próprio grupo mudasse de escolha. Na campanha completa, os pactos das missões 2, 6 e 10 permitem rever a confiança após cada rodada. Com uma equipe, o jogo identifica o parceiro simulado e exibe sua probabilidade de adesão. A estação de uma missão dispensa o pacto.

### Disputa e custo de oportunidade

Na Arena, uma interferência ocupa a carta de remodelação que poderia beneficiar a própria equipe. A OPG pode bloquear o excesso de sinal. Uma defesa desnecessária também tem custo, pois ocupa a vez da função. A disputa é opcional e limitada a adversários da mesma chave ou divisão. Nos percursos de 3, 5, 8 e 14 missões, cada equipe recebe respectivamente 1, 1, 2 e 3 usos ofensivos.

A partir de quatro equipes, o campeonato reorganiza as chaves após 1, 2, 3 ou 6 missões, respectivamente. Todas continuam. O desempate considera arquitetura, equilíbrio mineral e evidências, nessa ordem. Empates persistentes compartilham a posição. A colocação é relativa aos adversários. O objetivo integrado usa critérios comuns a todos.

## Como interpretar a pontuação

Uma missão rende um selo quando as duas metas são atingidas juntas. Para alcançar o **objetivo integrado**, a equipe precisa terminar o percurso, atingir pelo menos 65 pontos, conquistar pelo menos 60% dos selos, acertar pelo menos 60% das evidências e completar o reparo quando o percurso inclui fratura. Em cinco missões são necessários três selos. Em 14, são nove.

| Dimensão | Peso |
| --- | ---: |
| Arquitetura, perfusão e medula | 25 |
| Equilíbrio de cálcio e fosfato ao longo do percurso | 20 |
| Evidências individuais agregadas | 15 |
| Metas atingidas | 15 |
| Articulação | 10 |
| Reparo quando aplicável | 10 |
| Adaptação ao contexto | 5 |

Sem fratura, o total é normalizado de 90 para 100. As grandezas, os limiares e a duração das fases são convenções didáticas. A disputa entre ossos é uma metáfora de jogo. O modelo simplifica a fisiologia e não deve orientar diagnóstico, prescrição de carga ou atribuição automática de nota.

## Verificação e limites

O ensaio abaixo usa o Construtor completo com três integrantes, conjuntos de sementes reproduzíveis e apenas o encaixe principal. Todos votam pela pesquisa em rede. A estratégia adaptada observa as reservas, a perfusão, a carga e a proximidade do reparo. O teste mantém as mesmas decisões nas duas últimas linhas e varia os acertos.

| Estratégia | Partidas | Pontos médios | Selos médios em 14 | Objetivo integrado |
| --- | ---: | ---: | ---: | ---: |
| Cartas, peças e respostas sorteadas | 2.000 | 43,99 | 2,44 | 0 |
| Adaptada, todas as respostas erradas | 100 | 72,90 | 13,00 | 0 |
| Adaptada, todas as respostas certas | 100 | 87,90 | 13,00 | 100 |

O resultado demonstra o efeito da regra de vitória nas estratégias testadas. O acerto mínimo é obrigatório por construção. A estratégia programada conhece o funcionamento do modelo. Estes números não permitem estimar dificuldade percebida, diversão ou aprendizagem de estudantes reais.

Os testes cobrem os 13 percursos com 12 e 35 alunos simulados, rotação, saída e retorno, pausa, privacidade no telão, quórum, controle de interferências, resolução, reparo e a comparação de alternativas. O ensaio de navegador executa cinco missões por modo com professor, telão e seis participantes locais. As transações simultâneas têm um teste separado com documentos simulados. No site publicado, o ensaio de acesso confirmou login docente, criação e encerramento da sala, entrada anônima de um participante e contagem no telão sem revelar o apelido. O desempenho de dezenas de celulares na rede da instituição exige observação em aula.

**Para a primeira aplicação**, peça antes e depois que os alunos expliquem, sem apoiar-se no placar, como uma alteração de pH pode mudar o cálcio livre. Registre quantos grupos preveem o sentido da mudança e justificam o mecanismo. Colete separadamente a clareza das ações e a vontade de jogar novamente. Esses dados permitem rever tempo e dificuldade. Até essa etapa, a meta de satisfação permanece em aberto.

### Reprodução técnica

Com as dependências do projeto instaladas e Chromium disponível para o Playwright, execute na raiz do repositório.

```sh
node --test tests/osteon.test.mjs
node tests/osteon-simulacao.cjs
node tests/osteon-sala.cjs
OSTEON_ARENA=1 node tests/osteon-sala.cjs
OSTEON_ENCERRAR=1 node tests/osteon-sala.cjs
```

Os ensaios de navegador usam o endereço local de retorno e bloqueiam conexões externas. O serviço em produção usa Google para o docente, a lista compartilhada de mestres do projeto e identidade anônima para os participantes e o telão.

### Leituras para aprofundar os mecanismos

- [Osteócitos e adaptação à carga mecânica](https://pmc.ncbi.nlm.nih.gov/articles/PMC7310270/)
- [Homeostase do cálcio e do fosfato, Endotext](https://www.ncbi.nlm.nih.gov/books/NBK279023/)
- [Mecanismos de consolidação secundária de fraturas](https://pmc.ncbi.nlm.nih.gov/articles/PMC6262839/)
