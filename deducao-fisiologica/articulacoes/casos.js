/* Dedução Fisiológica · Articulações, tendões e crescimento · banco de casos */
window.JOGO = { chave: "deducao-fisio-articulacao-v1", titulo: "Articulações, tendões e crescimento", proxima: "o que tem dentro de uma gota de sangue?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["Que peça é essa?", "Mexer, inchar, voltar", "Do músculo à articulação", "Quem foi?", "Da vida real à articulação"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "Tendão liga músculo a osso.",
  "Ligamento liga osso a osso.",
  "A cartilagem articular não tem vasos.",
  "A membrana sinovial produz o líquido sinovial.",
  "A membrana sinovial não cobre a cartilagem articular.",
  "Os discos entre as vértebras perdem água ao longo do dia.",
  "Artrite quer dizer inflamação da articulação.",
  "A placa de crescimento é feita de cartilagem.",
  "O calo de uma fratura é osso novo, ainda desorganizado."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "a101", nv: 1, bloom: "entender", tit: "A corda do calcanhar", onde: "Tornozelo",
    boato: { quem: "Colega de treino", fala: "Tendão e ligamento são a mesma coisa, com dois nomes." },
    aposta: { q: "O que prende o músculo ao osso?", ops: ["O ligamento", "O tendão", "A cartilagem articular"], certa: 1 },
    cena: { tit: "Duas cordas, dois papéis", painel: [["Tendão", "ok", "músculo com osso"], ["Ligamento", "ok", "osso com osso"]] },
    inv: {
      tipo: "pares", regra: "Tendão liga músculo a osso. Ligamento liga osso a osso.",
      pistas: ["A corda atrás do tornozelo é grossa e fácil de sentir com os dedos", "Essa corda sai do músculo da panturrilha e termina no osso do calcanhar", "Ela leva o nome de um herói grego"], certa: 1,
      alibis: { 0: "A grossura não diz o que a corda liga.", 2: "O nome não diz o que ela liga." },
      lab: "A regra fala do que cada corda liga. Qual pista conta as duas pontas?"
    },
    laudo: "É um tendão: o de Aquiles, que liga a panturrilha ao calcanhar. O músculo puxa, o tendão transmite e o osso trabalha como alavanca. Ligamento é outra peça: liga osso a osso e segura a articulação.",
    virada: { q: "O LCA prende o fêmur à tíbia, dentro do joelho. Ele é...", ops: ["Um ligamento", "Um tendão, porque fica perto do músculo da coxa", "Um menisco"], certa: 0, pq: "Osso com osso: ligamento.", pqs: { 1: "Tendão teria um músculo numa das pontas.", 2: "O LCA é uma corda que prende, não um coxim." } }
  },
  {
    id: "a102", nv: 1, bloom: "entender", tit: "Estalar os dedos", onde: "Mão",
    boato: { quem: "Avó", fala: "Para de estalar esse dedo que dá artrose!" },
    aposta: { q: "O estalo do dedo vem de...", ops: ["Osso raspando em osso, sem cartilagem entre eles", "Uma bolha de gás no líquido sinovial", "Um tendão rasgando"], certa: 1 },
    cena: { tit: "Dentro da articulação", painel: [["Líquido sinovial", "ok", "lubrifica e nutre"], ["Bolha de gás", "sobe", "o estalo"], ["Cartilagem", "igual"]] },
    inv: {
      tipo: "pares", regra: "O estalo é uma bolha de gás que se forma no líquido sinovial. Nenhum estudo mostrou que ele cause artrose.",
      pistas: ["O estalo é alto: dá para ouvir do outro lado da sala de aula", "Quem estala há décadas não tem mais artrose na mão do que quem não estala", "Tem gente que estala também o pescoço"], certa: 1,
      alibis: { 0: "Barulho alto não quer dizer dano.", 2: "Onde mais estala não diz se faz mal." },
      lab: "O boato fala de artrose. Qual pista compara quem estala com quem não estala?"
    },
    laudo: "O estalo é cavitação: uma bolha de gás no líquido sinovial. Nenhum estudo mostrou que estalar os dedos cause artrose. O líquido sinovial lubrifica, nutre a cartilagem e ajuda a amortecer.",
    virada: { q: "Joelho 'enferrujado' de manhã melhora depois de andar. Por quê?", ops: ["Com o movimento, o líquido sinovial fica mais fluido", "A cartilagem cria vasos novos a cada passo que a pessoa dá", "O osso esquenta"], certa: 0, pq: "Fluido, ele lubrifica e nutre melhor.", pqs: { 1: "A cartilagem articular não tem vasos.", 2: "Quem muda é o líquido, não o osso." } }
  },
  {
    id: "a103", nv: 1, bloom: "entender", tit: "Mais baixo no fim do dia", onde: "Coluna",
    boato: { quem: "Colega de turma", fala: "Altura de adulto não muda. É a mesma de manhã e de noite." },
    aposta: { q: "Do acordar até a hora de deitar, a sua altura...", ops: ["Aumenta de 1 a 2 cm", "Diminui de 1 a 2 cm", "Fica exatamente igual"], certa: 1 },
    cena: { tit: "Disco entre as vértebras", painel: [["Carga do dia", "sobe"], ["Água no disco", "cai"], ["Altura", "cai", "1 a 2 cm"]] },
    inv: {
      tipo: "pares", regra: "Os discos entre as vértebras perdem água com a carga do dia e recuperam durante o sono.",
      pistas: ["A coluna é formada por dezenas de vértebras, empilhadas umas sobre as outras", "A diferença de altura some depois de uma noite deitado", "Pessoas altas costumam ter pernas compridas"], certa: 1,
      alibis: { 0: "Quantas vértebras existem não explica a mudança.", 2: "Perna comprida não muda do dia para a noite." },
      lab: "A regra fala de perder e recuperar. Qual pista mostra a recuperação?"
    },
    laudo: "No fim do dia você está de 1 a 2 cm mais baixo. Os discos intervertebrais perdem água com a carga e recuperam no sono, sem carga. Articulação também responde ao que você faz com ela.",
    virada: { q: "O tornozelo torcido incha. Por quê?", ops: ["O ligamento estirado inflama: chega mais sangue e líquido", "O músculo cresce em poucas horas para proteger o tornozelo", "O osso aumenta"], certa: 0, pq: "Inflamação traz sangue e líquido para o local.", pqs: { 1: "Músculo não cresce em horas.", 2: "Osso não aumenta em horas." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "a201", nv: 2, bloom: "aplicar", tit: "Joelho no gesso", onde: "Articulação parada",
    boato: { quem: "Tio", fala: "Articulação parada é articulação poupada. Quanto menos mexer, melhor." },
    aposta: { q: "Semanas sem mexer. A nutrição da cartilagem...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Em movimento", painel: [["Líquido sinovial", "ok", "circula"], ["Nutrição da cartilagem", "ok"]] },
    cena: { tit: "Imobilizada", painel: [["Circulação do líquido", "cai"], ["Nutrição da cartilagem", "cai"], ["Rigidez", "sobe"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Comparar a mesma articulação com e sem movimento, por semanas", "Comparar o joelho de uma pessoa com o cotovelo de outra, num só dia", "Medir a temperatura do quarto em que a pessoa ficou de repouso"], certa: 0, pqs: { 1: "Pessoas e articulações diferentes: não dá para saber o que mudou.", 2: "A temperatura do quarto não mostra a cartilagem." } },
      mudanca: "Tirar o movimento",
      resultado: "A cartilagem não tem vaso: vive do líquido sinovial, que circula quando a articulação se mexe. Parada, o líquido circula pouco e a cartilagem recebe menos.",
      leituras: [["Circulação do líquido sinovial", "cai"], ["Nutrição da cartilagem", "cai"], ["Rigidez", "sobe"]],
      lab: "Sem vaso, por onde o nutriente chega? E o que faz esse caminho andar?"
    },
    selo: { ops: ["O líquido sinovial circula quando a articulação se mexe", "A membrana sinovial forra a cápsula por dentro", "A articulação sinovial é a mais comum e a mais móvel"], certa: 0 },
    laudo: "A cartilagem articular não tem vasos. Quem a nutre é o líquido sinovial, e ele circula com o movimento. Imobilizar é às vezes necessário, mas tem custo: por isso o movimento volta assim que a lesão permite.",
    virada: { q: "Na artrose, o exercício bem dosado...", ops: ["Ajuda", "Piora sempre, porque gasta o que sobrou da cartilagem", "Não faz diferença"], certa: 0, pq: "Força, mobilidade e tolerância à carga melhoram a função.", pqs: { 1: "Bem dosado, ele ajuda.", 2: "A função muda com o treino." } }
  },
  {
    id: "a202", nv: 2, bloom: "aplicar", tit: "A junta que inchou", onde: "Joelho",
    boato: { quem: "Vizinha", fala: "Junta inchada é osso crescendo para fora." },
    aposta: { q: "Com a membrana sinovial inflamada, a produção de líquido...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Sem inflamação", painel: [["Membrana sinovial", "ok"], ["Líquido", "igual"], ["Movimento", "ok"]] },
    cena: { tit: "Com inflamação", painel: [["Membrana sinovial", "sobe", "inflamada"], ["Líquido", "sobe"], ["Volume da articulação", "sobe"], ["Movimento", "cai"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Comparar o volume de líquido da articulação com e sem inflamação", "Medir o comprimento do osso da perna num único dia, pela manhã", "Contar quantos degraus a pessoa sobe por dia"], certa: 0, pqs: { 1: "Uma medida só não mostra osso crescendo.", 2: "Contar degraus não mostra o que encheu a articulação." } },
      mudanca: "Inflamar a membrana",
      resultado: "A membrana sinovial inflamada produz mais líquido. A articulação aumenta de volume, fica quente e dolorida, e o movimento diminui.",
      leituras: [["Líquido produzido", "sobe"], ["Volume da articulação", "sobe"], ["Amplitude de movimento", "cai"]],
      lab: "Quem fabrica o líquido da articulação?"
    },
    selo: { ops: ["A membrana sinovial inflamada pode produzir mais líquido", "O periósteo prende tendões e ligamentos ao osso", "Cristais de urato costumam doer na base do dedão"], certa: 0 },
    laudo: "O inchaço da articulação inflamada é líquido, não osso. A membrana sinovial inflamada produz mais líquido, o volume aumenta e o movimento fica limitado. Artrite é isso: inflamação da articulação. A causa é que muda.",
    virada: { q: "Dor súbita, articulação quente, muito inchada, e febre. O que fazer?", ops: ["Buscar avaliação rápida", "Treinar mais forte, para soltar a articulação de uma vez", "Esperar um mês"], certa: 0, pq: "Pode ser infecção dentro da articulação.", pqs: { 1: "Carga numa articulação assim pode piorar a lesão.", 2: "Esse quadro não espera." } }
  },
  {
    id: "a203", nv: 2, bloom: "aplicar", tit: "Unido não é pronto", onde: "Pé, oito semanas depois",
    boato: { quem: "Colega do futsal", fala: "Tirou o gesso e não dói? Pode jogar." },
    aposta: { q: "Trocando a caminhada pelo jogo, a exigência sobre o osso...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Caminhar em linha reta", painel: [["Carga", "ok", "leve, numa direção"], ["Calo ósseo", "ok", "aguenta"]] },
    cena: { tit: "Mudar de direção no jogo", painel: [["Carga", "sobe", "giro, freada, salto"], ["Calo ósseo", "cai", "ainda desorganizado"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Testar o pé em tarefas cada vez mais exigentes, antes do jogo", "Repetir a mesma radiografia do pé, parado, mais uma vez no mês", "Perguntar se dói com o pé em repouso no sofá"], certa: 0, pqs: { 1: "A imagem mostra união, não a resposta à carga.", 2: "Não doer parado não diz o que acontece no giro." } },
      mudanca: "Trocar a caminhada pelo jogo",
      resultado: "A imagem mostra que as pontas se uniram. Ela não mede se o osso aguenta giro, freada e salto. O calo é osso novo: a remodelação, guiada pela carga, leva meses.",
      leituras: [["Osso unido na imagem", "sim"], ["Exigência do jogo", "sobe"], ["Remodelação completa", "ainda não"]],
      lab: "O que a imagem mede? E o que o jogo pede?"
    },
    selo: { ops: ["A remodelação reorganiza o osso aos poucos, guiada pela carga", "O sangue dos vasos rompidos coagula no foco da fratura", "Na criança, o osso une mais rápido do que no adulto"], certa: 0 },
    laudo: "Sem dor e osso unido não quer dizer osso pronto. O osso une em semanas e se reorganiza em meses. A volta é em degraus: a carga sobe aos poucos, porque é ela que orienta a remodelação.",
    virada: { q: "Corte na pele deixa cicatriz. E o osso, depois de meses?", ops: ["Volta à forma original, com a remodelação", "Fica com um caroço duro para o resto da vida, sem exceção", "Vira cartilagem"], certa: 0, pq: "A remodelação tira o excesso do calo.", pqs: { 1: "O caroço é do começo: depois é remodelado.", 2: "A cartilagem do calo mole é que vira osso." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "a301", nv: 3, bloom: "analisar", tit: "Quem estende o joelho?", onde: "Coxa e joelho",
    boato: { quem: "Colega de turma", fala: "Quem mexe o osso é a articulação." },
    aposta: { q: "Quem gera a força que move o osso?", ops: ["A cartilagem", "O músculo", "O ligamento"], certa: 1 },
    cena: { tit: "A força anda em fila", painel: [["Quadríceps", "sobe", "contrai"], ["Tendão patelar", "sobe", "tracionado"], ["Tíbia", "ok", "alavanca"], ["Joelho", "ok", "estende"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O quadríceps contrai", "A força passa pelo tendão patelar", "O tendão puxa a tíbia, onde ele se prende", "A tíbia gira no joelho, como alavanca", "O joelho estende"],
      falsos: ["O ligamento contrai e puxa a tíbia", "A cartilagem empurra o osso"],
      pqf: ["Ligamento não contrai: ele segura e limita.", "Cartilagem reduz o atrito e amortece: não empurra."],
      lab: "Comece por quem gasta ATP. Depois siga a corda até o osso."
    },
    selo: { ops: ["O tendão transmite ao osso a força do músculo", "A patela fica na frente do joelho", "O líquido sinovial também ajuda a amortecer o impacto"], certa: 0 },
    laudo: "A articulação permite o movimento, mas não o produz. O músculo contrai, o tendão transmite a força e o osso gira na articulação como alavanca. Os ligamentos seguram os ossos no lugar.",
    virada: { q: "Nesse chute, quem impede a tíbia de escorregar para a frente do fêmur?", ops: ["O LCA, um ligamento", "O tendão patelar, que é quem puxa a tíbia", "O líquido sinovial"], certa: 0, pq: "Ligamento liga osso a osso e limita o movimento.", pqs: { 1: "O tendão transmite força: não é ele que trava.", 2: "O líquido lubrifica, não segura." } }
  },
  {
    id: "a302", nv: 3, bloom: "analisar", tit: "Artrose não é só cartilagem", onde: "Joelho",
    boato: { quem: "Vizinho", fala: "Artrose é a cartilagem que gastou, e mais nada." },
    aposta: { q: "Na artrose, o que muda?", ops: ["Só a cartilagem", "A articulação toda: cartilagem, osso e sinóvia", "Só o líquido"], certa: 1 },
    cena: { tit: "Artrose", painel: [["Cartilagem", "cai", "fissuras, mais fina"], ["Osso sob a cartilagem", "sobe", "remodela"], ["Osteófitos", "sobe", "nas margens"], ["Sinóvia", "sobe", "inflama em episódios"]] },
    inv: {
      tipo: "cadeia",
      elos: ["A matriz da cartilagem perde organização", "A superfície ganha fissuras e fica mais fina", "O osso que fica sob a cartilagem se remodela", "Surgem osteófitos nas margens da articulação", "A sinóvia inflama em episódios: dor e inchaço"],
      falsos: ["A cartilagem cria vasos e se refaz sozinha", "O ligamento vira osso"],
      pqf: ["A cartilagem articular não tem vasos e repara mal.", "Osteófito nasce do osso, na margem da articulação."],
      lab: "Comece pela superfície lisa. Depois, o que fica embaixo dela."
    },
    selo: { ops: ["Na artrose, o osso sob a cartilagem também se remodela", "A escala de Kellgren e Lawrence vai de 0 a 4", "Hálux é o nome do dedão do pé"], certa: 0 },
    laudo: "A artrose envolve a articulação inteira: a cartilagem perde organização e afina, o osso por baixo se remodela, aparecem osteófitos e a sinóvia inflama em episódios.",
    virada: { q: "Duas pessoas com radiografias de joelho parecidas. A capacidade de subir escada...", ops: ["Pode ser bem diferente entre as duas", "É igual: a imagem já diz tudo o que a pessoa consegue fazer", "Depende só da idade"], certa: 0, pq: "A radiografia explica só parte da dor e da função.", pqs: { 1: "Imagem parecida não garante função parecida.", 2: "Força e mobilidade também pesam." } }
  },
  {
    id: "a303", nv: 3, bloom: "analisar", tit: "Torceu e inchou", onde: "Tornozelo",
    boato: { quem: "Colega do vôlei", fala: "Inchou assim? Quebrou o osso, certeza." },
    aposta: { q: "Na torção do tornozelo, a peça que mais sofre costuma ser...", ops: ["O tendão", "O ligamento", "A cartilagem"], certa: 1 },
    cena: { tit: "Entorse", painel: [["Ligamento", "cai", "estirado"], ["Inflamação", "sobe"], ["Sangue e líquido no local", "sobe"], ["Volume", "sobe", "incha"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O pé vira além do limite da articulação", "O ligamento é estirado", "As fibras lesadas do ligamento inflamam", "Chega mais sangue e mais líquido ao local", "O tornozelo incha"],
      falsos: ["O osso cresce para proteger o tornozelo", "O músculo incha de tanto contrair"],
      pqf: ["Osso não cresce em horas.", "O inchaço é líquido da inflamação, não músculo."],
      lab: "Quem limita o movimento da articulação? É essa peça que estica primeiro."
    },
    selo: { ops: ["O ligamento liga osso a osso e limita o movimento", "O tendão de Aquiles se prende ao osso do calcanhar", "A cápsula envolve a articulação sinovial"], certa: 0 },
    laudo: "Inchaço não prova fratura. Na torção, quem estica além do limite é o ligamento. Ele inflama, chega sangue e líquido, e o tornozelo incha. A fratura se investiga por outros sinais.",
    virada: { q: "Em que situação parar a atividade e encaminhar para avaliação?", ops: ["Deformidade, dor intensa ou não conseguir apoiar o pé", "Qualquer inchaço, mesmo pequeno, sem dor e com apoio normal", "Nunca"], certa: 0, pq: "São os sinais de alerta: proteja a região e encaminhe.", pqs: { 1: "Inchaço leve, sem esses sinais, pede observação.", 2: "Há sinais que exigem avaliação." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "a401", nv: 4, bloom: "avaliar", tit: "O dedão da madrugada", onde: "Pé",
    boato: { quem: "Cunhado", fala: "Dor na junta é tudo reumatismo. É da idade." },
    dado: "Ele acorda de madrugada com dor muito forte na base do dedão do pé. Está vermelho, quente e inchado.",
    aposta: { q: "Que tipo de problema articular é esse?" },
    cena: { tit: "Artrite: várias causas", painel: [["Autoimunidade", "ok", "dos dois lados"], ["Desgaste", "ok", "artrose"], ["Infecção", "ok", "com febre"], ["Cristais de urato", "sobe", "dor súbita"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Artrite reumatoide: pequenas articulações dos dois lados", "Artrose: a articulação toda se desgasta", "Artrite infecciosa: micróbio na articulação", "Gota: cristais de urato na articulação"], culpado: 3,
      pistas: ["É uma articulação só, de um lado só do corpo", "O raio X não mostra osteófito nem espaço articular estreito", "Não há febre nem ferida por onde um micróbio entrasse", "Ele calça 42"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "A reumatoide costuma pegar os dois lados.", 1: "Sem osteófito nem espaço estreito, não parece artrose.", 2: "Sem febre nem porta de entrada, infecção fica improvável." },
      lab: "Quantas articulações? O que a imagem mostra? Há sinal de infecção?"
    },
    laudo: "Dor intensa e súbita na base do hálux é o retrato da gota: cristais de urato desencadeiam a inflamação. Artrite é inflamação da articulação, e a causa pode ser autoimune, cristal ou infecção. É a causa que orienta a conduta.",
    virada: { q: "A palavra 'artrite' quer dizer...", ops: ["Inflamação da articulação", "Desgaste do osso por falta de cálcio na alimentação", "Ruptura de tendão"], certa: 0, pq: "O final 'ite' indica inflamação.", pqs: { 1: "Isso não é artrite.", 2: "Tendão rompido é outra lesão." } }
  },
  {
    id: "a402", nv: 4, bloom: "avaliar", tit: "O joelho que falseia", onde: "Campo de futebol",
    boato: { quem: "Colega do time", fala: "Foi só um mau jeito. Gelo e amanhã joga." },
    dado: "Giro com o pé preso no chão. O joelho incha e, nos dias seguintes, 'falseia': sai do lugar ao mudar de direção.",
    aposta: { q: "Que peça rompeu?" },
    cena: { tit: "Peças do joelho", painel: [["Tendão patelar", "ok", "transmite a força"], ["Cartilagem", "ok", "desliza"], ["Fêmur e tíbia", "ok", "inteiros"], ["LCA", "cai", "rompido"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Tendão patelar: liga o quadríceps à tíbia", "Cartilagem articular: superfície lisa", "Fêmur: o osso da coxa", "LCA: ligamento que prende o fêmur à tíbia"], culpado: 3,
      pistas: ["Ele estende o joelho contra resistência, com força", "O joelho dobra e estica liso, sem raspar nem ranger", "A radiografia não mostra fratura", "O jogo era à noite"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Com o tendão rompido, faltaria força para estender.", 1: "Cartilagem lesada daria atrito, não frouxidão.", 2: "Sem fratura, o osso está inteiro." },
      lab: "Força, deslize, osso. Sobra quem segura um osso no outro."
    },
    laudo: "É o ligamento cruzado anterior. Ele prende o fêmur à tíbia e rompe num giro com o pé preso. Rompido por completo, quase nunca cola: muitas vezes pede cirurgia com enxerto de tendão e meses de reabilitação.",
    virada: { q: "Por que o joelho 'falseia' sem o LCA?", ops: ["Falta quem limite o deslize da tíbia em relação ao fêmur", "Falta força no quadríceps, que para de contrair por completo", "Falta líquido"], certa: 0, pq: "Ligamento segura os ossos no lugar e limita o movimento.", pqs: { 1: "A força do músculo continua lá.", 2: "O líquido não segura um osso no outro." } }
  },
  {
    id: "a403", nv: 4, bloom: "avaliar", tit: "O braço que dobrou", onde: "Antebraço, 8 anos",
    boato: { quem: "Pai", fala: "Osso de criança quebra igual ao de adulto, só que menor." },
    dado: "Uma criança de 8 anos cai do balanço sobre o braço. No raio X, o osso curvou e quebrou só de um lado.",
    aposta: { q: "Que tipo de lesão é essa?" },
    cena: { tit: "Osso que ainda cresce", painel: [["Osso infantil", "ok", "curva antes de partir"], ["Placa de crescimento", "ok", "aberta"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Fratura completa: o osso partiu de lado a lado", "Fratura em tórus: a cortical só abaulou", "Lesão da placa de crescimento", "Fratura em galho verde: quebra de um lado só"], culpado: 3,
      pistas: ["Uma das faces do osso continua inteira", "Há uma linha de quebra, e não só um abaulamento", "A lesão está no meio do osso, longe da ponta", "O balanço era de corrente"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Na completa, as duas faces se partem.", 1: "No tórus a cortical abaula, sem linha de quebra.", 2: "A placa fica perto da ponta do osso." },
      lab: "Quantas faces partiram? Tem linha? Onde fica?"
    },
    laudo: "É a fratura em galho verde: o osso infantil se curva e quebra numa face, e a outra continua inteira. O osso da criança fratura de modo diferente. A lesão que mais preocupa é a da placa de crescimento.",
    virada: { q: "Por que a lesão na placa de crescimento preocupa mais?", ops: ["Pode comprometer o crescimento em comprimento daquele osso", "Porque a placa não tem mais função depois dos dois anos de idade", "Porque nunca dói"], certa: 0, pq: "É ali que o osso longo cresce.", pqs: { 1: "A placa trabalha até o fim da adolescência.", 2: "Dor não é o critério." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "a501", nv: 5, bloom: "avaliar", tit: "O caroço abaixo da patela", onde: "Vida real", sentido: "inv",
    boato: { quem: "Treinador", fala: "Dor no joelho de menino é manha. Treina que passa." },
    dado: "Um menino de 12 anos, em pleno estirão, treina salto e chute quase todo dia. Dói logo abaixo da patela, onde apareceu um carocinho.", dado_lic: "Um aluno de 12 anos, em pleno estirão, faz a aula de Educação Física e ainda treina salto e chute quase todo dia. Dói logo abaixo da patela, onde apareceu um carocinho.",
    aposta: { q: "Onde está o problema?", ops: ["Dentro da articulação, na cartilagem que cobre o fêmur", "Onde o tendão se prende ao osso que cresce", "Na panturrilha"], certa: 1 },
    cena: { tit: "No estirão", painel: [["Tração do tendão patelar", "sobe", "repetida"], ["Tuberosidade da tíbia", "cai", "região de crescimento"], ["Dor", "sobe"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Osso", "Tendão", "Alvo"],
      elos: ["Dor abaixo da patela ao saltar e chutar", "A tuberosidade da tíbia, região de crescimento, fica irritada", "O tendão patelar traciona esse ponto muitas vezes", "O quadríceps estende o joelho com força, quase todo dia"],
      falsos: ["A cartilagem do joelho gastou", "Faltou cálcio no osso"],
      pqf: ["A dor é fora da articulação, onde o tendão se prende.", "O problema é tração repetida num ponto de crescimento."],
      lab: "Onde dói? Que corda se prende ali? Que músculo puxa essa corda?"
    },
    selo: { ops: ["A apófise é uma região de crescimento onde um tendão se insere", "O estirão vem antes do fechamento da placa de crescimento", "O tendão de Aquiles vem dos músculos da panturrilha"], certa: 0 },
    laudo: "É a doença de Osgood-Schlatter, uma apofisite. No estirão, a região onde o tendão patelar se prende ainda é de crescimento, e a tração repetida causa dor. Dor que se repete e limita a participação pede redução da carga e avaliação.",
    virada: { q: "Na doença de Sever, a dor é no calcanhar. Que tendão traciona ali?", ops: ["O de Aquiles, da panturrilha", "O patelar, o mesmo do joelho, que desce até o pé", "O do bíceps"], certa: 0, pq: "Na propulsão, a panturrilha puxa o calcâneo pelo tendão de Aquiles.", pqs: { 1: "O patelar termina na tíbia.", 2: "O bíceps fica no braço." } }
  },
  {
    id: "a502", nv: 5, bloom: "avaliar", tit: "O mais baixo dos irmãos", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega de academia", fala: "Anabolizante cedo faz crescer mais. Olha o tamanho dele." },
    dado: "Aos 14 anos ele usa anabolizante por conta própria e cresce depressa por um tempo. Aos 20, é o mais baixo dos irmãos.", dado_lic: "Um aluno de 14 anos usa anabolizante por conta própria e cresce depressa por um tempo. Aos 20, é o mais baixo dos irmãos.",
    aposta: { q: "O que encurtou a altura final?", ops: ["O peso do músculo comprimiu os ossos da perna", "A placa de crescimento fechou antes da hora", "Faltou proteína"], certa: 1 },
    cena: { tit: "Hormônio sexual em excesso", painel: [["Hormônio sexual", "sobe"], ["Placa de crescimento", "para", "fecha cedo"], ["Comprimento do osso", "para"], ["Altura final", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Osso", "Placa", "Alvo"],
      elos: ["A altura final ficou menor", "O osso longo parou de crescer em comprimento mais cedo", "A placa de crescimento fechou antes da hora", "O hormônio sexual em excesso apressa o fechamento da placa"],
      falsos: ["O anabolizante dissolveu a cartilagem do joelho", "O músculo forte encurtou o osso"],
      pqf: ["O alvo aqui é a placa de crescimento, não a cartilagem articular.", "Músculo não encurta osso."],
      lab: "Onde o osso cresce em comprimento? O que faz essa região fechar?"
    },
    selo: { ops: ["Os hormônios sexuais aceleram o estirão e depois fecham a placa", "O GH e os hormônios da tireoide fazem a placa trabalhar", "A idade óssea aparece no raio X do punho"], certa: 0 },
    laudo: "O anabolizante é hormônio sexual em excesso: acelera o estirão e fecha a placa de crescimento antes da hora. A altura final pode ficar menor. Sem indicação médica ainda traz acne, lesão no fígado, problema no coração, mudança de humor e queda do hormônio do próprio corpo.",
    virada: { q: "Uma criança entra na puberdade muito cedo. Na vida adulta, ela pode ficar...", ops: ["Mais baixa: a placa fecha mais cedo", "Mais alta, porque começou a crescer antes de todo mundo", "Igual"], certa: 0, pq: "Cresce antes, mas para antes também.", pqs: { 1: "Sair na frente não garante chegar mais longe.", 2: "O momento do fechamento muda a altura final." } }
  },
  {
    id: "a503", nv: 5, bloom: "avaliar", tit: "O remédio de todo dia", onde: "Vida real", sentido: "dir",
    boato: { quem: "Cunhado", fala: "Remédio de gota é analgésico. Toma quando dói." },
    dado: "Depois de várias crises de gota, o médico receita alopurinol, para tomar todo dia, mesmo sem dor.",
    aposta: { q: "Onde esse remédio age?", ops: ["Na dor, como um analgésico comum de farmácia", "Na produção de ácido úrico", "Na cartilagem"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Produção de ácido úrico", "cai"], ["Urato no sangue", "cai"], ["Cristais na articulação", "cai"], ["Crises", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Alvo", "Sangue", "Articulação", "Vida real"],
      elos: ["O remédio reduz a produção de ácido úrico", "O urato do sangue cai", "Formam-se menos cristais de urato na articulação", "As crises de dor no dedão ficam raras"],
      falsos: ["O remédio lubrifica a articulação", "O remédio refaz a cartilagem"],
      pqf: ["Quem lubrifica é o líquido sinovial.", "Ele não mexe na cartilagem."],
      lab: "A crise vem do cristal. De onde vem o cristal?"
    },
    selo: { ops: ["Cristais de urato na articulação desencadeiam a inflamação", "A membrana sinovial forra a cápsula da articulação", "A artrite pode afetar cartilagem, osso e sinóvia"], certa: 0 },
    laudo: "O alopurinol não tira a dor da crise: ele previne. Reduz a produção de ácido úrico, o urato do sangue cai e formam-se menos cristais na articulação. Por isso é de uso contínuo, com acompanhamento médico.",
    virada: { q: "Na crise, a articulação fica quente, vermelha e inchada. Isso é...", ops: ["Inflamação: uma artrite", "Desgaste: uma artrose, que se instala em poucas horas", "Fratura"], certa: 0, pq: "Calor, vermelhidão e inchaço são sinais de inflamação.", pqs: { 1: "A artrose se instala ao longo de anos.", 2: "Não houve trauma." } }
  },
  {
    id: "a104", nv: 1, bloom: "entender", tit: "Torceu: tendão ou ligamento?", onde: "Tornozelo",
    boato: { quem: "Colega de futsal", fala: "Tendão e ligamento são a mesma coisa. Muda só o nome." },
    aposta: { q: "O ligamento prende...", ops: ["Músculo a osso", "Osso a osso", "Músculo a músculo"], certa: 1 },
    cena: { tit: "Dois cordões, dois papéis", painel: [["Tendão", "ok", "músculo a osso"], ["Ligamento", "ok", "osso a osso"], ["Os dois", "ok", "colágeno"]] },
    inv: { tipo: "pares", regra: "O tendão liga músculo a osso e transmite a força. O ligamento liga osso a osso e limita o movimento da articulação.",
      pistas: ["A estrutura lesada ia de um osso da perna a um osso do pé", "O tornozelo inchou em menos de uma hora e ficou roxo no dia seguinte", "A torção aconteceu na aterrissagem de um salto"], certa: 0,
      alibis: { 1: "Inchar não diz que estrutura foi lesada.", 2: "O jeito da torção não mostra onde a estrutura se prende." }, lab: "A regra fala do que cada um prende. Qual pista fala das duas pontas?" },
    laudo: "Se a estrutura vai de osso a osso, é ligamento: ele segura a articulação no lugar. O tendão é a ponta do músculo que puxa o osso. Na entorse, o que estica ou rompe é o ligamento.",
    virada: { q: "O que prende o músculo da panturrilha ao osso do calcanhar é...", ops: ["Um tendão", "Um ligamento", "Uma cartilagem"], certa: 0, pq: "Liga músculo a osso: é o tendão calcâneo.", pqs: { 1: "Ligamento vai de osso a osso.", 2: "A cartilagem reveste, não puxa." } }
  },
  {
    id: "a204", nv: 2, bloom: "aplicar", tit: "Um dedo mais longe do eixo", onde: "Cotovelo",
    boato: { quem: "Colega de academia", fala: "Braço forte é só músculo grande. Onde o tendão prende não muda nada." },
    aposta: { q: "Se o tendão prende um pouco mais longe da articulação, com o mesmo músculo, o giro que ele produz...", ops: ["Aumenta", "Diminui", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Tendão perto do eixo", painel: [["Força do músculo", "igual"], ["Distância do eixo", "igual"], ["Giro produzido", "igual"]] },
    cena: { tit: "Tendão mais longe do eixo", painel: [["Força do músculo", "igual"], ["Distância do eixo", "sobe"], ["Giro produzido", "sobe"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Manter a força do músculo e mudar só a distância entre o tendão e o eixo", "Comparar duas pessoas com músculos de tamanhos diferentes, em dias diferentes de treino", "Medir a circunferência do braço relaxado"], certa: 0, pqs: { 1: "Duas pessoas diferem em muitas coisas ao mesmo tempo.", 2: "A medida do braço não mostra a alavanca." } },
      mudanca: "Afastar o tendão do eixo", resultado: "O osso funciona como alavanca. Com a mesma força, quanto mais longe do eixo o tendão puxa, maior o giro que ele produz na articulação.",
      leituras: [["Força do músculo", "igual"], ["Distância do tendão ao eixo", "sobe"], ["Giro na articulação", "sobe"]], lab: "Pense na porta: empurrar perto da dobradiça ou longe dela?" },
    selo: { ops: ["O músculo gera a força, o tendão puxa e o osso é a alavanca", "A cartilagem articular não tem vasos", "A cápsula envolve a articulação sinovial e guarda o líquido lá dentro"], certa: 0 },
    laudo: "O movimento sai de três peças: o músculo gera a força, o tendão transmite e o osso faz de alavanca. O lugar onde o tendão prende muda o efeito da mesma força. Por isso duas pessoas com músculos parecidos podem ter resultados diferentes.",
    virada: { q: "Segurar o halter com o braço esticado para a frente é mais difícil porque...", ops: ["O peso ficou mais longe do eixo do ombro", "O halter ficou mais pesado quando o braço saiu de perto do corpo", "O músculo perdeu fibras"], certa: 0, pq: "Mais distância do eixo, maior o giro que o peso produz.", pqs: { 1: "O peso do halter é o mesmo.", 2: "As fibras são as mesmas." } }
  },
  {
    id: "a304", nv: 3, bloom: "analisar", tit: "A esponja do joelho", onde: "Cartilagem articular",
    boato: { quem: "Tia", fala: "Cartilagem gasta com o uso. Quanto menos mexer, mais ela dura." },
    aposta: { q: "A cartilagem não tem vasos. Como o alimento chega às células dela?", ops: ["Por vasos novos, que crescem dentro dela durante o repouso da noite", "Pelo líquido sinovial, que entra e sai com o movimento", "Ela não precisa de alimento"], certa: 1 },
    cena: { tit: "Carga e descarga", painel: [["Cartilagem", "ok", "sem vasos"], ["Compressão", "sobe", "líquido sai"], ["Alívio", "ok", "líquido entra"], ["Condrócito", "ok", "nutrido"]] },
    inv: { tipo: "cadeia", elos: ["O movimento comprime a cartilagem", "O líquido é espremido para fora, como numa esponja", "A carga alivia e a cartilagem suga líquido sinovial de volta", "Nutrientes e oxigênio chegam aos condrócitos", "A matriz da cartilagem é mantida"],
      falsos: ["Vasos da cartilagem trazem o alimento", "O repouso total faz a cartilagem crescer"], pqf: ["A cartilagem articular não tem vasos.", "Sem movimento, o líquido não circula."], lab: "Pense na esponja debaixo d'água: aperta, solta, aperta, solta." },
    selo: { ops: ["A cartilagem articular é nutrida pelo líquido sinovial", "O ligamento liga um osso a outro osso", "A membrana sinovial reveste a cápsula por dentro e fabrica o líquido"], certa: 0 },
    laudo: "A cartilagem articular não tem vasos. Ela se alimenta do líquido sinovial, que entra e sai quando a articulação recebe e alivia a carga. Movimento na medida nutre a cartilagem; imobilização prolongada a deixa sem alimento.",
    virada: { q: "Por que a cartilagem lesada demora tanto a se recuperar?", ops: ["Sem vasos, chegam poucas células e pouco alimento", "Porque ela é feita de osso muito duro, que quase não se regenera", "Porque o líquido sinovial a dissolve"], certa: 0, pq: "Sem sangue direto, o reparo é lento e limitado.", pqs: { 1: "Cartilagem não é osso.", 2: "O líquido sinovial nutre e lubrifica." } }
  },
  {
    id: "a404", nv: 4, bloom: "avaliar", tit: "Que junta é essa?", onde: "Três articulações",
    boato: { quem: "Colega de turma", fala: "Articulação é sempre a mesma coisa: dois ossos e um líquido no meio." },
    dado: "Os ossos são cobertos de cartilagem e não se tocam direto. Entre eles há uma cavidade com líquido, fechada por uma cápsula. É a que mais se move.",
    aposta: { q: "Que tipo de articulação é essa?" },
    cena: { tit: "Três jeitos de unir ossos", painel: [["Fibrosa", "ok", "quase não move"], ["Cartilagínea", "ok", "move pouco"], ["Sinovial", "ok", "move muito"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Fibrosa: ossos presos por tecido fibroso, como na sutura do crânio", "Cartilagínea: ossos unidos por cartilagem, como entre as vértebras", "Sinovial: cavidade com líquido e cápsula, como no joelho"], culpado: 2,
      pistas: ["Existe uma cavidade com líquido entre os ossos", "A articulação faz movimentos amplos", "Os ossos dela têm medula vermelha"], ruido: 2, alibi: { 0: 1, 1: 0 },
      porque: { 0: "Na fibrosa os ossos quase não se movem.", 1: "Na cartilagínea não há cavidade: a cartilagem une os ossos." }, lab: "Tem cavidade? Move muito ou pouco?" },
    laudo: "Cavidade com líquido, cápsula e cartilagem cobrindo os ossos: é articulação sinovial, como joelho, ombro e quadril. A fibrosa quase não move e a cartilagínea move pouco. A estrutura explica o quanto cada uma se mexe.",
    virada: { q: "O disco entre duas vértebras une os ossos com cartilagem e permite pouco movimento. Ele é...", ops: ["Uma articulação cartilagínea", "Uma articulação sinovial, igual à do joelho", "Uma articulação fibrosa"], certa: 0, pq: "Sem cavidade, com cartilagem unindo os ossos.", pqs: { 1: "Não há cavidade com líquido.", 2: "O que une é cartilagem, não tecido fibroso." } }
  },
  {
    id: "a504", nv: 5, bloom: "avaliar", tit: "As mãos duras de manhã", onde: "Da mão à sinóvia", sentido: "inv",
    boato: { quem: "Cunhada", fala: "Junta dura de manhã é desgaste da idade. É só a cartilagem gasta." },
    dado: "Ela tem 35 anos. Acorda com as duas mãos duras e inchadas por igual, e leva mais de uma hora para soltar. Anda cansada. Com o tempo, os dedos começaram a entortar.",
    aposta: { q: "Onde a doença começa?", ops: ["Na cartilagem, por desgaste", "Na membrana sinovial, por inflamação", "No músculo da mão"], certa: 1 },
    cena: { tit: "Artrite reumatoide", painel: [["Ataque do sistema imune", "sobe"], ["Membrana sinovial", "sobe", "inflama e engrossa"], ["Cartilagem e osso", "cai", "são corroídos"], ["Rigidez de manhã", "sobe"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Articulação", "Articulação", "Alvo"], elos: ["As duas mãos acordam duras por mais de uma hora", "Com os anos, os dedos entortam", "Cartilagem e osso são corroídos aos poucos", "A membrana sinovial inflama, engrossa e produz líquido demais", "O sistema imune ataca a própria membrana sinovial"],
      falsos: ["A cartilagem gastou só pelo uso, como na artrose", "Um cristal se depositou em uma junta só"], pqf: ["Desgaste não pega as duas mãos por igual aos 35 anos.", "Cristal dá crise forte em uma articulação, não rigidez nas duas mãos."], lab: "Dois lados iguais, pessoa jovem, rigidez longa. Isso combina com desgaste?" },
    selo: { ops: ["Na artrite a inflamação começa na membrana sinovial", "O disco entre as vértebras perde água ao longo do dia e a recupera à noite", "O tendão transmite a força do músculo ao osso"], certa: 0 },
    laudo: "Na artrite reumatoide, o sistema imune ataca a membrana sinovial. Ela inflama, engrossa e passa a corroer cartilagem e osso. Por isso pega os dois lados por igual e deixa rigidez longa de manhã. Na artrose, o começo é o desgaste da cartilagem, e a rigidez passa em poucos minutos.",
    virada: { q: "Qual sinal aponta mais para artrose do que para artrite?", ops: ["Dor que piora com o uso e rigidez de poucos minutos", "As duas mãos inchadas por igual, com cansaço no corpo todo", "Rigidez de mais de uma hora ao acordar"], certa: 0, pq: "Na artrose o problema é mecânico: piora com a carga.", pqs: { 1: "Simetria aponta para a artrite.", 2: "Rigidez longa aponta para inflamação." } }
  },
  {
    id: "a105", nv: 1, bloom: "entender", tit: "O óleo da junta", onde: "Articulação sinovial",
    boato: { quem: "Avô", fala: "Junta é osso raspando em osso. Por isso gasta." },
    aposta: { q: "Numa articulação sadia, o que impede osso de raspar em osso?", ops: ["Nada: os ossos se tocam e vão gastando com os anos", "A cartilagem lisa e o líquido sinovial", "O músculo"], certa: 1 },
    cena: { tit: "Por dentro da junta", painel: [["Cartilagem articular", "ok", "lisa"], ["Líquido sinovial", "ok", "lubrifica e nutre"], ["Atrito", "cai"]] },
    inv: { tipo: "pares", regra: "Na articulação sinovial, a cartilagem cobre as pontas dos ossos e o líquido sinovial lubrifica: o atrito fica muito baixo.",
      pistas: ["As superfícies deslizam uma na outra com muito pouco atrito", "O joelho é a maior articulação do corpo humano", "A articulação fica entre dois ossos"], certa: 0,
      alibis: { 1: "O tamanho não explica por que desliza.", 2: "Ficar entre dois ossos vale para toda articulação." }, lab: "A regra fala de atrito. Qual pista fala de deslizar?" },
    laudo: "Os ossos não se tocam direto. A cartilagem articular é lisa e o líquido sinovial lubrifica e ainda alimenta a cartilagem. O resultado é um deslizamento com muito pouco atrito.",
    virada: { q: "Além de lubrificar, o líquido sinovial...", ops: ["Nutre a cartilagem, que não tem vasos", "Fabrica osso novo dentro da articulação o tempo todo", "Contrai a articulação"], certa: 0, pq: "A cartilagem articular depende dele para se alimentar.", pqs: { 1: "Quem fabrica osso é o osteoblasto.", 2: "Quem contrai é o músculo." } }
  },
  {
    id: "a205", nv: 2, bloom: "aplicar", tit: "A altura que volta de manhã", onde: "Disco entre as vértebras",
    boato: { quem: "Colega de trabalho", fala: "Altura de adulto não muda. De manhã ou de noite, é a mesma medida." },
    aposta: { q: "Depois de uma noite deitado, a altura da pessoa...", ops: ["Fica um pouco maior", "Fica um pouco menor", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Fim do dia, em pé", painel: [["Carga sobre os discos", "sobe"], ["Água nos discos", "cai"], ["Altura", "cai", "um pouco"]] },
    cena: { tit: "Manhã, depois de deitar", painel: [["Carga sobre os discos", "cai"], ["Água nos discos", "sobe", "recuperada"], ["Altura", "sobe", "volta"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir a mesma pessoa à noite e na manhã seguinte, do mesmo jeito", "Comparar a altura de duas pessoas diferentes, uma de manhã e outra à noite", "Medir o peso de manhã"], certa: 0, pqs: { 1: "Duas pessoas não servem de comparação.", 2: "O peso não mede o disco." } },
      mudanca: "Tirar a carga da coluna por uma noite", resultado: "Em pé, a carga espreme água para fora dos discos ao longo do dia. Deitado, a carga some e os discos recuperam água. A coluna volta a ficar um pouco mais alta.",
      leituras: [["Carga sobre os discos", "cai"], ["Água nos discos", "sobe"], ["Altura", "sobe"]], lab: "O disco funciona como esponja. O que acontece quando a carga sai?" },
    selo: { ops: ["O disco perde água com a carga e a recupera sem ela", "A sutura do crânio é uma articulação fibrosa", "O ligamento liga um osso a outro osso"], certa: 0 },
    laudo: "O disco entre as vértebras tem muita água. A carga do dia espreme parte dela e a pessoa termina o dia um pouco mais baixa. À noite, sem carga, o disco se reidrata. É a mesma lógica de esponja da cartilagem.",
    virada: { q: "Com a idade, o disco segura menos água. O que isso muda?", ops: ["O disco amortece menos e a pessoa perde um pouco de altura", "O disco passa a amortecer melhor do que amortecia antes", "A vértebra vira cartilagem"], certa: 0, pq: "Menos água, menos altura e menos amortecimento.", pqs: { 1: "Com menos água ele amortece pior.", 2: "A vértebra continua sendo osso." } }
  },
  {
    id: "a305", nv: 3, bloom: "analisar", tit: "O cristal no dedão", onde: "Base do hálux",
    boato: { quem: "Cunhado", fala: "Dor forte no dedão de madrugada é pancada que a pessoa não lembra." },
    aposta: { q: "Na gota, o que desencadeia a dor?", ops: ["Uma pancada antiga, que só aparece na madrugada", "Cristais de urato na articulação", "Falta de cálcio"], certa: 1 },
    cena: { tit: "Crise de gota", painel: [["Urato no sangue", "sobe"], ["Cristais na articulação", "sobe"], ["Inflamação", "sobe"], ["Dor", "sobe", "súbita e intensa"]] },
    inv: { tipo: "cadeia", elos: ["O urato do sangue fica alto", "Cristais de urato se formam dentro da articulação", "As células de defesa atacam os cristais", "A articulação inflama: fica quente, vermelha e muito inchada", "Vem a dor intensa e súbita, muitas vezes na base do dedão"],
      falsos: ["A cartilagem gastou pelo uso de muitos anos", "O sistema imune ataca a membrana sinovial dos dois lados"], pqf: ["Isso é artrose, que piora aos poucos.", "Isso é artrite reumatoide, que é simétrica."], lab: "Do sangue para a junta: o que se forma lá dentro e quem reage?" },
    selo: { ops: ["Cristais de urato podem desencadear dor intensa e súbita", "A cartilagem articular não tem vasos", "A cápsula fecha a articulação sinovial"], certa: 0 },
    laudo: "Na gota, o urato em excesso forma cristais dentro da articulação. As células de defesa reagem e a inflamação aparece de repente, com dor intensa, muitas vezes na base do dedão. Articulação quente e muito inchada pede avaliação rápida.",
    virada: { q: "O que separa a gota da artrite reumatoide logo de cara?", ops: ["Na gota a crise é súbita e costuma pegar uma articulação", "Na gota as duas mãos incham por igual e ficam duras de manhã", "Na gota não há inflamação"], certa: 0, pq: "A artrite reumatoide é simétrica e arrastada.", pqs: { 1: "Isso descreve a artrite reumatoide.", 2: "A gota inflama muito." } }
  },
  {
    id: "a405", nv: 4, bloom: "avaliar", tit: "A dor de quem ainda cresce", onde: "Aula de Educação Física",
    boato: { quem: "Pai", fala: "Dor em criança que joga bola é manha. Passa correndo mais." },
    dado: "Menino de 10 anos, joga futsal quase todo dia. Dor no calcanhar que piora ao correr e saltar e melhora com descanso. Não houve pancada nem torção.",
    aposta: { q: "O que explica essa dor?" },
    cena: { tit: "Dores do osso que cresce", painel: [["Osgood-Schlatter", "ok", "abaixo da patela"], ["Doença de Sever", "ok", "no calcanhar"], ["Fratura por estresse", "ok", "canela e pé"], ["Entorse", "ok", "depois de torcer"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Osgood-Schlatter: dor na tuberosidade da tíbia, abaixo da patela", "Doença de Sever: dor na apófise do calcâneo", "Entorse: ligamento esticado depois de uma torção", "Artrose: desgaste da cartilagem"], culpado: 1,
      pistas: ["A dor é no calcanhar, e não abaixo do joelho", "Não houve torção nem queda antes de a dor começar", "Ele tem 10 anos e está em fase de crescimento", "Ele usa chuteira azul"], ruido: 3, alibi: { 0: 0, 2: 1, 3: 2 },
      porque: { 0: "No Osgood-Schlatter a dor é abaixo da patela.", 2: "Entorse aparece depois de torcer.", 3: "Artrose é de quem já usou a articulação por décadas." }, lab: "Onde dói, se houve torção e que idade ele tem." },
    laudo: "É a doença de Sever: dor na apófise do calcâneo, perto de onde o tendão de Aquiles se prende. No osso que cresce, essa região é mais frágil que o tendão, e a tração repetida da corrida e do salto irrita o local. Dor que persiste pede avaliação e ajuste da carga.",
    virada: { q: "Na mesma lógica, a dor abaixo da patela no adolescente que salta muito é...", ops: ["Osgood-Schlatter: tração do tendão patelar na tíbia", "Doença de Sever, que também aparece abaixo do joelho", "Gota"], certa: 0, pq: "Mesma ideia: tendão forte puxando uma apófise em crescimento.", pqs: { 1: "Sever é no calcanhar.", 2: "Gota é cristal, e em adulto." } }
  },
  {
    id: "a505", nv: 5, bloom: "avaliar", tit: "A canela que reclama", onde: "Do treino ao osso", sentido: "inv",
    boato: { quem: "Colega de corrida", fala: "Dor na canela é falta de costume. Corre mais que o osso acostuma." },
    dado: "Em um mês, ela dobrou o volume de corrida. Apareceu uma dor na canela, em um ponto só, que piora correndo e melhora parada. Não houve pancada.",
    dado_lic: "Uma aluna entrou na equipe de atletismo da escola e, em um mês, passou a treinar todos os dias. Apareceu uma dor na canela, em um ponto só, que piora correndo e melhora parada. Não houve pancada.",
    aposta: { q: "O que aconteceu com o osso?", ops: ["Quebrou de uma vez, numa pancada que ela não percebeu", "Rachou aos poucos, por sobrecarga repetida", "Perdeu todo o cálcio"], certa: 1 },
    cena: { tit: "Carga demais, descanso de menos", painel: [["Carga repetida", "sobe", "depressa"], ["Microdano no osso", "sobe"], ["Tempo para remodelar", "cai"], ["Dor em um ponto", "sobe"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Osso", "Osso", "Alvo"], elos: ["Dor em um ponto da canela, que piora correndo", "Não houve pancada, e a dor veio aos poucos", "Forma-se uma pequena rachadura no osso", "O microdano se acumula mais depressa do que a remodelação repara", "A carga de treino subiu rápido demais, sem descanso"],
      falsos: ["Um ligamento do tornozelo se rompeu", "O osso é fraco por falta de leite"], pqf: ["Não houve torção, e a dor é no osso.", "O gatilho foi a mudança brusca de carga."], lab: "O osso se adapta à carga, mas precisa de tempo. O que faltou?" },
    selo: { ops: ["Na fratura por estresse o osso racha por sobrecarga, sem pancada", "O osso esponjoso fica nas pontas dos ossos longos", "O periósteo prende tendões e ligamentos"], certa: 0 },
    laudo: "O osso se adapta à carga, mas a remodelação leva tempo. Quando o volume sobe depressa, o microdano se acumula antes de ser reparado e o osso racha sem pancada: é a fratura por estresse, comum na canela e no pé. Dor que persiste pede avaliação.",
    virada: { q: "O que protege contra esse tipo de lesão?", ops: ["Aumentar a carga aos poucos, com dias de descanso", "Treinar todos os dias, sem pausa, para o osso se acostumar logo", "Correr só em subida"], certa: 0, pq: "A progressão dá tempo para o osso se remodelar.", pqs: { 1: "Sem descanso o dano se acumula.", 2: "O terreno não substitui a progressão." } }
  }
];
