/* Dedução Fisiológica · Osso, cálcio e articulações · banco de casos */
window.JOGO = { chave: "deducao-fisio-osso-v1", titulo: "Osso, cálcio e articulações", proxima: "quem segura um osso no outro?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["De que o osso é feito?", "O osso que se refaz", "O caminho do cálcio", "Quem mexeu no osso?", "Da vida real ao osso"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "O osso guarda cerca de 99% do cálcio do corpo.",
  "O colágeno dá ao osso resistência à tração.",
  "O osteoclasto reabsorve a matriz do osso.",
  "A forma ativa da vitamina D fica pronta no rim.",
  "O PTH sobe quando o cálcio do sangue cai.",
  "A cartilagem articular não tem vasos.",
  "O adulto não cresce mais em comprimento porque as epífises se fundiram.",
  "Carga mecânica estimula a formação de osso."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "o101", nv: 1, bloom: "entender", tit: "O osso que dobra", onde: "Matriz óssea",
    boato: { quem: "Colega de turma", fala: "Osso é duro porque é feito de cálcio. Só isso." },
    aposta: { q: "Você tira todo o mineral de um osso de frango. Ele fica...", ops: ["Um punhado de pó no fundo do pote", "Flexível, mas com a forma de osso", "Igual: o mineral quase não faz diferença"], certa: 1 },
    cena: { tit: "Dois materiais, duas forças", painel: [["Hidroxiapatita", "ok", "aguenta compressão"], ["Colágeno tipo I", "ok", "aguenta tração"]] },
    inv: {
      tipo: "pares", regra: "O mineral dá a dureza e o colágeno dá a flexibilidade. Tirou um, sobra o que o outro faz.",
      pistas: ["O osso de frango é bem mais leve do que o osso de boi", "Depois de dias no vinagre, o osso dobra sem quebrar", "O vinagre tem cheiro forte e gosto azedo de sobra"], certa: 1,
      alibis: { 0: "Peso não mostra de que o osso é feito.", 2: "O cheiro do vinagre não diz o que ele tirou do osso." },
      lab: "A regra fala do que sobra quando um dos dois sai. Qual pista mostra isso?"
    },
    laudo: "O vinagre tira o mineral (hidroxiapatita, feita de cálcio e fosfato). Sobra o colágeno: o osso fica flexível e mantém a forma. O osso é dois materiais trabalhando juntos.",
    virada: { q: "E um osso que perdeu o colágeno e ficou só com o mineral?", ops: ["Fica flexível como borracha de apagar", "Fica duro, mas quebradiço", "Fica mais resistente a pancadas"], certa: 1, pq: "Sem colágeno falta resistência à tração: ele esfarela.", pqs: { 0: "Flexível é o osso sem mineral.", 2: "Sem colágeno, qualquer pancada trinca." } }
  },
  {
    id: "o102", nv: 1, bloom: "entender", tit: "Crescer depois dos vinte", onde: "Osso longo",
    boato: { quem: "Vendedor de suplemento", fala: "Com o treino certo, adulto ainda cresce uns centímetros." },
    aposta: { q: "Um adulto pode crescer em comprimento com treino?", ops: ["Sim, se treinar alongamento todo dia", "Não: a placa de crescimento já fechou", "Sim, se tomar bastante cálcio"], certa: 1 },
    cena: { tit: "Osso longo no adulto", painel: [["Placa epifisária", "para", "fundida"], ["Comprimento", "igual"], ["Espessura", "sobe", "com carga"]] },
    inv: {
      tipo: "pares", regra: "O osso longo só cresce em comprimento enquanto a placa epifisária está aberta.",
      pistas: ["O adulto costuma pesar bem mais do que o adolescente", "No raio X do adulto, as epífises já estão fundidas", "O fêmur é o osso mais comprido do corpo humano"], certa: 1,
      alibis: { 0: "Peso não diz se a placa está aberta.", 2: "Ser o maior osso não diz se ele ainda cresce." },
      lab: "A regra fala da placa. Qual pista fala dela?"
    },
    laudo: "O crescimento em comprimento acontece na placa epifisária (ossificação endocondral). No fim da adolescência as epífises se fundem e o comprimento para. Em espessura, o osso ainda muda.",
    virada: { q: "No adulto que treina força, o osso...", ops: ["Fica mais comprido aos poucos, ano após ano", "Ganha espessura e densidade", "Não muda em nada"], certa: 1, pq: "Carga estimula a formação de osso: mais denso, não mais comprido.", pqs: { 0: "Comprimento depende da placa, que já fechou.", 2: "O osso responde à carga a vida toda." } }
  },
  {
    id: "o103", nv: 1, bloom: "entender", tit: "O joelho sem sangue", onde: "Articulação sinovial",
    boato: { quem: "Colega do futebol", fala: "Cartilagem machucada sara rápido, igual à pele." },
    aposta: { q: "A cartilagem articular lesada costuma reparar...", ops: ["Rápido, como um corte na pele do braço", "Devagar e mal", "Sozinha, em poucos dias"], certa: 1 },
    cena: { tit: "Dentro da articulação", painel: [["Cartilagem articular", "para", "sem vasos"], ["Líquido sinovial", "ok", "nutre e lubrifica"]] },
    inv: {
      tipo: "pares", regra: "Tecido sem vasos recebe nutrientes devagar e repara mal.",
      pistas: ["A cartilagem do joelho é lisa, branca e brilhante por fora", "A cartilagem articular não tem vasos sanguíneos", "O joelho é a maior articulação do corpo humano"], certa: 1,
      alibis: { 0: "A aparência não diz como ela é nutrida.", 2: "Tamanho da articulação não muda o reparo." },
      lab: "A regra fala de vasos. Qual pista fala disso?"
    },
    laudo: "A cartilagem articular não tem vasos: é nutrida pelo líquido sinovial. Por isso repara devagar e mal. Ela existe para reduzir o atrito e distribuir a carga.",
    virada: { q: "Quem produz o líquido que nutre essa cartilagem?", ops: ["A medula óssea vermelha, dentro do osso", "A membrana sinovial", "O periósteo"], certa: 1, pq: "A membrana sinovial forra a cápsula e produz o líquido.", pqs: { 0: "A medula vermelha produz células do sangue.", 2: "O periósteo reveste o osso por fora." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "o201", nv: 2, bloom: "aplicar", tit: "O osso do astronauta", onde: "Remodelação óssea",
    boato: { quem: "Colega de turma", fala: "Osso é como pedra: depois de pronto, não muda mais." },
    aposta: { q: "Meses sem peso sobre o esqueleto. A massa óssea...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Com carga", painel: [["Formação", "ok"], ["Reabsorção", "ok"], ["Massa óssea", "igual", "em equilíbrio"]] },
    cena: { tit: "Sem carga", painel: [["Formação", "cai"], ["Reabsorção", "ok", "continua"], ["Massa óssea", "cai"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir a densidade do osso antes e depois dos meses sem carga", "Medir a densidade do osso uma única vez, no dia em que ele volta", "Medir a altura do astronauta antes e depois da viagem inteira"], certa: 0, pqs: { 1: "Sem a medida de antes, não dá para saber se mudou.", 2: "Altura não mostra quanto osso existe." } },
      mudanca: "Tirar a carga",
      resultado: "Sem carga, o osteoblasto forma menos. O osteoclasto continua reabsorvendo. O saldo fica negativo e o osso perde massa.",
      leituras: [["Formação (osteoblasto)", "cai"], ["Reabsorção (osteoclasto)", "continua"], ["Massa óssea", "cai"]],
      lab: "O osso é refeito o tempo todo. O que acontece se um lado da conta diminuir?"
    },
    selo: { ops: ["A carga mecânica estimula o osteoblasto a formar osso", "O osso guarda quase todo o cálcio que existe no corpo", "O osteoclasto é uma célula grande, com vários núcleos"], certa: 0 },
    laudo: "O osso é vivo e se remodela o tempo todo: osteoclasto reabsorve, osteoblasto forma. A carga mecânica puxa a conta para a formação (lei de Wolff). Sem carga, o osso afina.",
    virada: { q: "No tenista, o osso do braço que segura a raquete é...", ops: ["Mais denso que o do outro braço", "Mais fino, de tanto apanhar da bola e do chão", "Igual ao do outro braço"], certa: 0, pq: "Mais impacto e força, mais formação de osso naquele lado.", pqs: { 1: "Carga dentro do limite fortalece, não afina.", 2: "O osso responde ao uso de cada lado." } }
  },
  {
    id: "o202", nv: 2, bloom: "aplicar", tit: "Leite sem sol", onde: "Intestino",
    boato: { quem: "Avó", fala: "Para ter osso forte, basta tomar leite." },
    aposta: { q: "Falta vitamina D ativa. A absorção de cálcio no intestino...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Com vitamina D ativa", painel: [["Calcitriol", "ok"], ["Absorção de cálcio", "ok"]] },
    cena: { tit: "Sem vitamina D ativa", painel: [["Calcitriol", "cai"], ["Absorção de cálcio", "cai"], ["Cálcio perdido nas fezes", "sobe"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Dar a mesma dose de cálcio com e sem vitamina D e medir a absorção", "Dar o dobro de cálcio para todo mundo e medir a altura depois de um ano", "Anotar só quantos copos de leite cada pessoa toma por dia"], certa: 0, pqs: { 1: "Assim você muda a dose, não a vitamina D.", 2: "Tomar não é absorver: falta medir o que entra no sangue." } },
      mudanca: "Tirar a vitamina D",
      resultado: "Com a mesma dose de cálcio, entra bem menos no sangue. Sem calcitriol, grande parte do cálcio segue direto para as fezes.",
      leituras: [["Calcitriol", "cai"], ["Cálcio absorvido", "cai"], ["Cálcio nas fezes", "sobe"]],
      lab: "Ingerir é uma coisa. O que faz o cálcio atravessar o intestino?"
    },
    selo: { ops: ["O calcitriol aumenta a absorção de cálcio no intestino", "O leite é um dos alimentos mais ricos em cálcio que existem", "O cálcio é o mineral mais abundante de todo o esqueleto"], certa: 0 },
    laudo: "Não basta ingerir cálcio: é preciso absorver. Quem aumenta a absorção no intestino é o calcitriol, a vitamina D ativa. Pouco sol, menos vitamina D, menos cálcio absorvido.",
    virada: { q: "Na criança, a falta prolongada de vitamina D ou de cálcio causa...", ops: ["Raquitismo", "Ossos mais densos que o normal", "Crescimento acelerado"], certa: 0, pq: "O osso em crescimento mineraliza mal e entorta.", pqs: { 1: "Falta mineral: o osso fica mais mole.", 2: "O crescimento fica prejudicado, não acelerado." } }
  },
  {
    id: "o203", nv: 2, bloom: "aplicar", tit: "O banco de cálcio", onde: "Paratireoides",
    boato: { quem: "Colega de turma", fala: "Se o cálcio do sangue baixar, o corpo espera a próxima refeição." },
    aposta: { q: "O cálcio do sangue caiu um pouco. O PTH...", ops: ["Sobe", "Cai", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Cálcio normal", painel: [["PTH", "igual"], ["Cálcio no sangue", "ok"]] },
    cena: { tit: "Cálcio caiu", painel: [["PTH", "sobe"], ["Osso", "sobe", "libera cálcio"], ["Rim", "sobe", "reabsorve cálcio"], ["Cálcio no sangue", "ok", "volta"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Baixar um pouco o cálcio do sangue e medir o PTH", "Dar uma refeição rica em cálcio e medir a fome depois de uma hora", "Medir o peso dos ossos de quem toma leite todos os dias"], certa: 0, pqs: { 1: "Fome não mostra o que o corpo faz com o cálcio.", 2: "Isso não mostra a resposta à queda do cálcio." } },
      mudanca: "Baixar o cálcio",
      resultado: "As paratireoides soltam PTH em minutos. O osso libera cálcio, o rim reabsorve mais e ativa mais vitamina D. O cálcio do sangue volta.",
      leituras: [["PTH", "sobe"], ["Cálcio liberado do osso", "sobe"], ["Cálcio reabsorvido no rim", "sobe"]],
      lab: "O corpo tem um estoque de cálcio. Quem dá a ordem de saque?"
    },
    selo: { ops: ["As paratireoides soltam PTH quando o cálcio do sangue cai", "A calcitonina vem das células C, que ficam na tireoide", "Metade do cálcio do plasma circula na forma iônica, livre"], certa: 0 },
    laudo: "O osso é o banco de cálcio do corpo. Quando o cálcio do sangue cai, o PTH manda sacar: mais reabsorção no osso, mais reabsorção no rim e mais vitamina D ativa.",
    virada: { q: "A calcitonina faz o caminho contrário. Ela...", ops: ["Inibe os osteoclastos e baixa o cálcio", "Ativa os osteoclastos e sobe o cálcio", "Aumenta a absorção de cálcio no intestino"], certa: 0, pq: "Menos reabsorção, menos cálcio saindo do osso.", pqs: { 1: "Isso combina com o PTH.", 2: "Quem faz isso é o calcitriol." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "o301", nv: 3, bloom: "analisar", tit: "A vitamina que vem do sol", onde: "Pele, fígado e rim",
    boato: { quem: "Colega de turma", fala: "Vitamina D a gente só consegue comendo." },
    aposta: { q: "Onde a vitamina D fica pronta para agir?", ops: ["Na pele, assim que o sol bate nela", "No rim", "No estômago"], certa: 1 },
    cena: { tit: "Três paradas", painel: [["Pele", "ok", "forma a vitamina D₃"], ["Fígado", "ok", "primeira mudança"], ["Rim", "ok", "forma ativa: calcitriol"], ["Intestino", "sobe", "absorve mais cálcio"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O sol bate na pele", "A pele forma colecalciferol, a vitamina D₃", "O fígado faz a primeira transformação", "O rim forma o calcitriol, a vitamina D ativa", "O intestino absorve mais cálcio"],
      falsos: ["O osso ativa a vitamina D", "O intestino fabrica o calcitriol"],
      pqf: ["O osso recebe o cálcio: quem ativa a vitamina é o rim.", "O intestino é o alvo do calcitriol, não a fábrica."],
      lab: "Comece por onde a luz chega. Depois siga o sangue: fígado antes do rim."
    },
    selo: { ops: ["A pele forma vitamina D quando recebe sol", "Oxalato e fitato atrapalham a absorção de cálcio no intestino", "O cálcio do plasma circula livre ou ligado a proteínas"], certa: 0 },
    laudo: "A vitamina D começa na pele, com o sol, passa pelo fígado e só fica ativa no rim, como calcitriol. Aí ela aumenta a absorção de cálcio no intestino.",
    virada: { q: "Na doença renal crônica, o que acontece com a absorção de cálcio?", ops: ["Sobe, porque o rim elimina menos cálcio", "Cai, porque falta calcitriol", "Não muda"], certa: 1, pq: "Sem rim funcionando, a vitamina D não fica ativa.", pqs: { 0: "A absorção no intestino depende do calcitriol.", 2: "A última etapa da ativação é no rim." } }
  },
  {
    id: "o302", nv: 3, bloom: "analisar", tit: "A cola do osso", onde: "Fratura",
    boato: { quem: "Colega do futebol", fala: "Osso quebrado cola como madeira: seca e pronto." },
    aposta: { q: "O primeiro tecido que une as duas pontas da fratura é...", ops: ["Osso duro, já pronto para aguentar carga", "Um calo mole, de fibra e cartilagem", "Músculo"], certa: 1 },
    cena: { tit: "Reparo da fratura", painel: [["1. Hematoma", "ok"], ["2. Calo mole", "ok"], ["3. Calo ósseo", "ok"], ["4. Remodelação", "ok"]] },
    inv: {
      tipo: "cadeia",
      elos: ["Forma-se um hematoma no local da fratura", "Surge o calo fibrocartilaginoso, mole", "O calo mole é trocado por calo ósseo, duro", "A remodelação devolve a forma do osso"],
      falsos: ["O calo ósseo aparece antes do hematoma", "As pontas do osso derretem e grudam"],
      pqf: ["Primeiro vem o sangue do vaso rompido.", "Osso não derrete: células constroem tecido novo."],
      lab: "Vaso rompido, tecido mole, tecido duro, acabamento."
    },
    selo: { ops: ["Osteoclastos e osteoblastos remodelam o calo por meses", "O periósteo reveste o osso e serve de ponto de fixação", "O osso longo tem epífises nas pontas e diáfise no meio"], certa: 0 },
    laudo: "O reparo tem ordem: hematoma, calo fibrocartilaginoso, calo ósseo e remodelação. É tecido vivo sendo construído e depois lapidado pelo par osteoclasto e osteoblasto.",
    virada: { q: "Na reabilitação, por que a carga volta aos poucos?", ops: ["Porque carga nenhuma deixaria o osso mais forte ainda", "Porque a carga orienta a remodelação do calo", "Porque o calo ósseo é feito de músculo"], certa: 1, pq: "O osso se organiza conforme a força que recebe.", pqs: { 0: "Sem carga o osso perde massa.", 2: "O calo é tecido ósseo." } }
  },
  {
    id: "o303", nv: 3, bloom: "analisar", tit: "Formigamento depois da cirurgia", onde: "Pescoço",
    boato: { quem: "Acompanhante", fala: "Cálcio baixo deixa o músculo fraco e mole." },
    aposta: { q: "Com pouco cálcio no sangue, nervo e músculo ficam...", ops: ["Menos excitáveis: tudo amolece e relaxa", "Mais excitáveis", "Iguais"], certa: 1 },
    cena: { tit: "Sem PTH", painel: [["PTH", "cai"], ["Cálcio no sangue", "cai"], ["Fosfato no sangue", "sobe"], ["Excitabilidade", "sobe", "espasmos"]] },
    inv: {
      tipo: "cadeia",
      elos: ["Na cirurgia da tireoide, as paratireoides saem junto", "O PTH cai", "O osso libera menos cálcio e o rim reabsorve menos", "O cálcio do sangue cai", "Nervo e músculo ficam mais excitáveis: formigamento e espasmo"],
      falsos: ["O cálcio do sangue sobe", "O músculo amolece por falta de cálcio"],
      pqf: ["Sem PTH, o cálcio cai.", "Com pouco cálcio fora da célula, o nervo dispara fácil: o músculo contrai demais."],
      lab: "Quem saiu na cirurgia? Que hormônio essa glândula faz?"
    },
    selo: { ops: ["Com pouco cálcio fora da célula, o nervo dispara com mais facilidade", "PTH e paratormônio são dois nomes para o mesmo hormônio", "A tireoide fica na frente do pescoço, abaixo da laringe"], certa: 0 },
    laudo: "Sem paratireoides, o PTH cai e o cálcio do sangue cai. Cálcio baixo deixa nervo e músculo mais excitáveis: formigamento e espasmos (tetania), não fraqueza mole.",
    virada: { q: "Nesse mesmo caso, o fosfato do sangue...", ops: ["Sobe: sem PTH o rim elimina menos fosfato", "Cai junto com o cálcio, porque os dois sempre andam lado a lado", "Não muda"], certa: 0, pq: "O PTH faz o rim eliminar fosfato. Sem ele, o fosfato sobe.", pqs: { 1: "Os dois não andam juntos aqui.", 2: "O PTH também cuida do fosfato." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "o401", nv: 4, bloom: "avaliar", tit: "Quem roeu o osso?", onde: "Lâmina de osso",
    boato: { quem: "Colega de turma", fala: "Célula de osso só serve para construir." },
    dado: "Na lâmina, uma célula grande está sobre o osso, soltando ácido e enzimas. Embaixo dela, uma cova.",
    aposta: { q: "Que célula é essa?" },
    cena: { tit: "Quem faz o quê", painel: [["Osteoblasto", "sobe", "forma matriz"], ["Osteócito", "ok", "mantém e sente a carga"], ["Osteoclasto", "cai", "reabsorve matriz"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Osteoblasto: forma e deposita matriz", "Osteócito: mantém o osso e sente a carga", "Condrócito: célula da cartilagem", "Osteoclasto: reabsorve a matriz"], culpado: 3,
      pistas: ["A célula está desfazendo matriz, não depositando", "A célula está solta na superfície, fora de qualquer lacuna", "A célula está sobre osso mineralizado, longe de cartilagem", "A lâmina foi corada de rosa e roxo"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Osteoblasto constrói: ele deposita.", 1: "Osteócito vive preso dentro da lacuna.", 2: "Condrócito fica na cartilagem." },
      lab: "Constrói ou desfaz? Está presa ou solta? Está em que tecido?"
    },
    laudo: "É o osteoclasto: célula grande, com vários núcleos, que solta ácido e enzimas e reabsorve a matriz. O que vai para o sangue são íons, cálcio e fosfato. Osso se constrói e se desfaz o tempo todo.",
    virada: { q: "A calcitonina age principalmente sobre qual célula?", ops: ["Osteoclasto, que ela inibe", "Osteócito, que ela destrói", "Condrócito, que ela ativa"], certa: 0, pq: "Menos osteoclasto ativo, menos cálcio saindo do osso.", pqs: { 1: "A calcitonina não destrói osteócitos.", 2: "O alvo dela está no osso, não na cartilagem." } }
  },
  {
    id: "o402", nv: 4, bloom: "avaliar", tit: "O cálcio que não chegou", onde: "Intestino",
    boato: { quem: "Vizinha", fala: "Tomou o comprimido de cálcio, o osso recebeu." },
    dado: "Ela toma cálcio todo dia e, mesmo assim, absorve pouco. Trabalha em lugar fechado: sai antes do sol e volta à noite.",
    aposta: { q: "O que está segurando o cálcio do lado de fora?" },
    cena: { tit: "O que ajuda e o que atrapalha", painel: [["Vitamina D ativa", "sobe", "ajuda a absorver"], ["Oxalato e fitato", "cai", "prendem o cálcio"], ["Sal e cafeína", "cai", "aumentam a perda"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Oxalato e fitato da comida prendem o cálcio", "Café e sal demais aumentam a perda", "A dose de cálcio é pequena demais", "Pouco sol: falta vitamina D ativa"], culpado: 3,
      pistas: ["Ela quase não come folhas escuras nem grãos integrais", "Ela não toma café nem refrigerante e usa pouco sal", "A dose de cálcio está dentro do recomendado", "Ela prefere tomar o comprimido à noite"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Sem essas fontes, quase não há oxalato nem fitato.", 1: "Sem excesso de cafeína e de sal, essa perda é pequena.", 2: "Dose adequada não explica absorver pouco." },
      lab: "Cada pista fala de um hábito. De qual suspeito ela fala?"
    },
    laudo: "Ingerir não é absorver. Sem sol, forma-se pouca vitamina D, falta calcitriol e o intestino absorve pouco cálcio, por melhor que seja a dose.",
    virada: { q: "Espinafre tem cálcio, mas pouco dele é aproveitado. Por quê?", ops: ["O oxalato do espinafre prende o cálcio", "O espinafre destrói a vitamina D", "O cálcio do espinafre é de outro tipo"], certa: 0, pq: "Cálcio preso ao oxalato não é absorvido.", pqs: { 1: "Ele não age na vitamina D.", 2: "O cálcio é o mesmo: o problema é quem o segura." } }
  },
  {
    id: "o403", nv: 4, bloom: "avaliar", tit: "O joelho que range", onde: "Joelho",
    boato: { quem: "Tio", fala: "Joelho que range é falta de óleo. Só isso." },
    dado: "Joelho que dói e range ao subir escada. O exame foi olhar peça por peça da articulação.",
    aposta: { q: "Que peça falhou?" },
    cena: { tit: "Peças da articulação", painel: [["Ligamento", "ok", "osso com osso"], ["Tendão", "ok", "músculo com osso"], ["Líquido sinovial", "ok", "lubrifica e nutre"], ["Cartilagem", "cai", "gasta"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Ligamento: liga osso a osso", "Tendão: liga músculo a osso", "Membrana sinovial: produz o líquido", "Cartilagem articular: superfície lisa que reduz o atrito"], culpado: 3,
      pistas: ["O joelho está firme: os ossos não saem do lugar", "O músculo move a perna com força normal", "Há líquido sinovial em quantidade normal", "A dor piora nos dias frios"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Ligamento rompido deixaria o joelho frouxo.", 1: "Tendão rompido tiraria a força do movimento.", 2: "Se há líquido, a membrana está produzindo." },
      lab: "Firmeza, força, líquido. Uma pista para cada peça."
    },
    laudo: "O óleo estava lá. O que gastou foi a cartilagem articular, a superfície lisa que reduz o atrito. Sem vasos, ela repara mal, e o osso passa a raspar no osso.",
    virada: { q: "Torceu o tornozelo e ele ficou frouxo, saindo do lugar. Que peça falhou?", ops: ["O ligamento", "O tendão", "A cartilagem"], certa: 0, pq: "Ligamento liga osso a osso e limita o movimento.", pqs: { 1: "Tendão liga músculo a osso: falharia a força.", 2: "Cartilagem gasta dá atrito, não frouxidão." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "o501", nv: 5, bloom: "avaliar", tit: "O comprimido da osteoporose", onde: "Vida real", sentido: "inv",
    boato: { quem: "Vizinha", fala: "Remédio de osteoporose é cálcio concentrado." },
    dado: "Uma senhora com osteoporose toma alendronato uma vez por semana, em jejum e com um copo cheio de água. Dois anos depois, o exame mostra que o osso parou de perder massa, e ela não teve fratura.",
    aposta: { q: "Onde esse remédio age?", ops: ["No intestino, absorvendo mais cálcio da comida", "No osteoclasto", "No músculo"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Osteoclasto", "cai", "menos ativo"], ["Reabsorção", "cai"], ["Massa óssea", "igual", "para de cair"], ["Risco de fratura", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Osso", "Osso", "Alvo"],
      elos: ["Ela não teve fratura", "A massa óssea parou de cair", "A reabsorção do osso diminuiu", "O remédio gruda no mineral do osso e freia o osteoclasto"],
      falsos: ["O remédio é feito de cálcio puro", "O remédio alonga o osso"],
      pqf: ["Ele não é cálcio: ele freia quem desfaz o osso.", "Comprimento depende da placa epifisária, que já fechou."],
      lab: "O osso parou de perder massa. Qual lado da conta precisa ter diminuído?"
    },
    selo: { ops: ["A massa do osso depende do saldo entre reabsorção e formação", "O osso guarda quase todo o cálcio e boa parte do fósforo", "O osteoblasto vem de uma célula osteogênica, não do monócito"], certa: 0 },
    laudo: "O alendronato freia o osteoclasto. Com menos reabsorção, o saldo da remodelação melhora e o osso para de perder massa. Não é cálcio: é um freio em quem desfaz o osso.",
    virada: { q: "Depois da menopausa o estrogênio cai e o osteoclasto trabalha mais. A massa óssea...", ops: ["Cai mais rápido", "Sobe mais rápido", "Fica igual à de antes"], certa: 0, pq: "Mais reabsorção com a mesma formação: saldo negativo.", pqs: { 1: "Mais osteoclasto é mais osso desfeito.", 2: "O saldo muda quando um dos lados acelera." } }
  },
  {
    id: "o502", nv: 5, bloom: "avaliar", tit: "A queda boba", onde: "Vida real", sentido: "dir",
    boato: { quem: "Filha", fala: "Quebrou porque caiu de mau jeito. Azar." },
    dado: "Depois da menopausa, o estrogênio dela caiu. Dez anos depois, aos 62, ela tropeça no tapete e apoia a mão no chão.",
    aposta: { q: "O que a queda do estrogênio faz com o osso, ao longo dos anos?", ops: ["Falta de força no músculo do antebraço", "Mais reabsorção do que formação, por anos", "Pouca água no corpo"], certa: 1 },
    cena: { tit: "Depois da menopausa", painel: [["Estrogênio", "cai"], ["Osteoclasto", "sobe", "mais ativo"], ["Massa óssea", "cai"], ["Fratura em queda leve", "sobe"]] },
    inv: {
      tipo: "cadeia", andares: ["Alvo", "Osso", "Osso", "Vida real"],
      elos: ["Com menos estrogênio, o osteoclasto trabalha mais", "A reabsorção fica maior que a formação", "O osso fica mais fino e mais poroso", "Uma queda leve quebra o punho"],
      falsos: ["O osso perdeu colágeno de uma hora para outra", "A placa epifisária voltou a abrir"],
      pqf: ["A perda é lenta e de osso inteiro, mineral e matriz.", "No adulto as epífises estão fundidas."],
      lab: "Comece pela célula que desfaz o osso. Se ela trabalha mais, o que acontece com o saldo?"
    },
    selo: { ops: ["O estrogênio segura a atividade do osteoclasto", "A cartilagem articular reduz o atrito entre os ossos", "A medula óssea vermelha produz as células do sangue"], certa: 0 },
    laudo: "A queda foi só o gatilho. Com menos estrogênio, o osteoclasto trabalha mais, a reabsorção passa a formação e o osso afina por anos, sem dar sinal. É a osteoporose.",
    virada: { q: "O que ajuda a puxar o saldo para o lado da formação?", ops: ["Exercício com impacto e força, com orientação", "Repouso na cama pelo maior tempo possível", "Cortar o sol"], certa: 0, pq: "Carga mecânica estimula o osteoblasto.", pqs: { 1: "Sem carga o osso perde massa.", 2: "Sem sol falta vitamina D para absorver cálcio." } }
  },
  {
    id: "o503", nv: 5, bloom: "avaliar", tit: "As mãos em garra", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega de trabalho", fala: "Formigou a boca? É falta de comer cálcio." },
    dado: "Numa crise de ansiedade, ela respira rápido e fundo por minutos. A boca formiga e as mãos travam em garra. O cálcio total do sangue está normal.", dado_lic: "Antes de uma prova, numa crise de ansiedade, uma aluna respira rápido e fundo por minutos. A boca formiga e as mãos travam em garra. O cálcio total do sangue está normal.",
    aposta: { q: "Se o cálcio total está normal, o que mudou?", ops: ["A quantidade de cálcio guardada no osso", "A parte do cálcio que fica livre, iônica", "A vitamina D"], certa: 1 },
    cena: { tit: "Respirando demais", painel: [["CO₂ no sangue", "cai"], ["pH", "sobe"], ["Cálcio preso à albumina", "sobe"], ["Cálcio iônico", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Nervo", "Sangue", "Sangue", "Alvo"],
      elos: ["A boca formiga e as mãos travam em garra", "Os nervos ficam mais excitáveis", "O cálcio iônico do sangue cai", "Mais cálcio gruda na albumina", "Saiu CO₂ demais e o pH do sangue subiu"],
      falsos: ["O osso sugou o cálcio do sangue", "O intestino parou de absorver cálcio"],
      pqf: ["Em minutos o osso não muda o cálcio assim.", "O cálcio total nem mudou: mudou a parte livre."],
      lab: "Com menos H⁺ no sangue, a albumina fica com vaga livre. Quem ocupa?"
    },
    selo: { ops: ["O H⁺ disputa com o cálcio as vagas da albumina", "As paratireoides ficam atrás da tireoide, no pescoço", "O cálcio também participa da coagulação do sangue"], certa: 0 },
    laudo: "Respirando demais sai CO₂, o pH sobe e sobra vaga na albumina. Mais cálcio gruda nela e o cálcio iônico cai. Nervo mais excitável: formigamento e espasmo, com cálcio total normal.",
    virada: { q: "Na acidose, com muito H⁺ no sangue, o cálcio iônico...", ops: ["Sobe: o H⁺ toma as vagas da albumina", "Cai ainda mais, porque ácido e cálcio não combinam", "Não muda"], certa: 0, pq: "Com H⁺ ocupando a albumina, sobra mais cálcio livre.", pqs: { 1: "Isso é o que acontece quando o pH sobe.", 2: "O pH muda quanto cálcio fica livre." } }
  },
  {
    id: "o104", nv: 1, bloom: "entender", tit: "O braço do tenista", onde: "Úmero",
    boato: { quem: "Colega de quadra", fala: "Osso de adulto é igual a pedra: está pronto e não muda mais." },
    aposta: { q: "No tenista, o úmero do braço que bate na bola é...", ops: ["Igual ao do outro braço, porque osso adulto não muda", "Mais denso e mais grosso que o do outro braço", "Mais fino, de tanto uso"], certa: 1 },
    cena: { tit: "Braço que bate, braço que não bate", painel: [["Carga no osso", "sobe", "braço da raquete"], ["Osteoblasto", "sobe", "deposita mais"], ["Massa óssea", "sobe"]] },
    inv: { tipo: "pares", regra: "O osso se adapta à carga: onde a força é maior e repetida, o osteoblasto deposita mais matriz.",
      pistas: ["O úmero do braço da raquete é mais grosso que o do outro braço", "O tenista treina desde os dez anos de idade", "Os dois braços têm o mesmo comprimento"], certa: 0,
      alibis: { 1: "O tempo de treino não compara um braço com o outro.", 2: "O comprimento igual não fala de massa nem de espessura." }, lab: "A regra compara carga e osso. Qual pista compara os dois braços?" },
    laudo: "O osso é vivo e se remodela a vida inteira. Onde recebe mais carga, ganha massa; onde a carga some, perde. No tenista, a diferença entre os dois braços mostra isso na mesma pessoa.",
    virada: { q: "E o braço que fica semanas imobilizado no gesso?", ops: ["Perde massa óssea na região", "Ganha massa, porque descansou", "Fica igual, porque osso não muda"], certa: 0, pq: "Sem carga, a reabsorção passa a ganhar da formação.", pqs: { 1: "Descanso não estimula o osteoblasto.", 2: "O osso se remodela o tempo todo." } }
  },
  {
    id: "o204", nv: 2, bloom: "aplicar", tit: "O sal que leva o cálcio", onde: "Rim",
    boato: { quem: "Tio", fala: "Cálcio é questão de comer cálcio. O que a pessoa come de resto não interfere." },
    aposta: { q: "Com muito sal na comida todos os dias, o cálcio que sai na urina...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Sal na medida", painel: [["Sódio na urina", "igual"], ["Cálcio na urina", "igual"], ["Cálcio que fica no corpo", "ok"]] },
    cena: { tit: "Sal em excesso", painel: [["Sódio na urina", "sobe"], ["Cálcio na urina", "sobe", "vai junto"], ["Cálcio que fica no corpo", "cai"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Manter o cálcio da dieta igual, aumentar o sal e medir o cálcio da urina", "Dobrar o cálcio da dieta e medir o cálcio do sangue no dia seguinte", "Pesar a pessoa antes e depois de uma semana"], certa: 0, pqs: { 1: "Mudar o cálcio não testa o efeito do sal.", 2: "O peso não mostra para onde o cálcio foi." } },
      mudanca: "Aumentar o sal", resultado: "Com sal em excesso, o rim solta mais sódio na urina e mais cálcio vai junto. O cálcio da comida é o mesmo, mas sobra menos no corpo.",
      leituras: [["Sódio na urina", "sobe"], ["Cálcio na urina", "sobe"], ["Cálcio da dieta", "igual"]], lab: "Mude uma coisa só. O que precisa ficar igual para o teste valer?" },
    selo: { ops: ["Com sal em excesso, o rim solta mais cálcio na urina", "A hidroxiapatita é feita de cálcio e fosfato", "Metade do cálcio do sangue circula livre"], certa: 0 },
    laudo: "O saldo de cálcio depende do que entra e do que sai. Sal em excesso faz o rim perder mais cálcio na urina. Cafeína em excesso faz o mesmo. Comer cálcio é só um lado da conta.",
    virada: { q: "Qual hábito também aumenta o cálcio perdido na urina?", ops: ["Muito café, chá preto e energético", "Tomar sol antes das dez da manhã", "Comer brócolis e couve todo dia"], certa: 0, pq: "Cafeína em excesso aumenta a perda de cálcio na urina.", pqs: { 1: "O sol ajuda a formar vitamina D.", 2: "São boas fontes de cálcio, com pouco oxalato." } }
  },
  {
    id: "o304", nv: 3, bloom: "analisar", tit: "O osso que se remenda", onde: "Fratura",
    boato: { quem: "Avô", fala: "Osso quebrado cola feito cola branca: juntou as pontas, secou, está pronto." },
    aposta: { q: "O que aparece primeiro no lugar da fratura?", ops: ["Osso duro e definitivo", "Um coágulo de sangue", "Cartilagem lisa de articulação"], certa: 1 },
    cena: { tit: "Do coágulo ao osso", painel: [["Hematoma", "ok", "horas"], ["Calo mole", "ok", "semanas"], ["Calo duro", "ok", "semanas a meses"], ["Remodelação", "ok", "meses a anos"]] },
    inv: { tipo: "cadeia", elos: ["Os vasos rompem e forma-se um hematoma", "Células chegam e formam um calo mole, de cartilagem e colágeno", "O calo mole vira calo duro, de osso novo", "Osteoclastos e osteoblastos remodelam o calo", "O osso recupera a forma e a resistência"],
      falsos: ["O osso antigo derrete e solda as pontas", "A cartilagem da articulação cresce até a fratura"], pqf: ["Não há solda: o reparo é feito por células.", "O calo nasce no local, não vem da articulação."], lab: "Primeiro o sangue, depois algo mole, depois algo duro. E no fim?" },
    selo: { ops: ["O calo passa de mole a duro antes de ser remodelado", "O osso compacto fica por fora e o esponjoso por dentro", "A medula vermelha fabrica as células do sangue"], certa: 0 },
    laudo: "Fratura cura em etapas: hematoma, calo mole, calo duro e remodelação. O osso unido ainda não está pronto: a remodelação, que devolve forma e resistência, leva meses.",
    virada: { q: "Por que a volta à carga é aos poucos, mesmo depois de o osso unir?", ops: ["A remodelação ainda está devolvendo a resistência", "Porque o hematoma ainda não se formou", "Porque o osso unido não tem células vivas"], certa: 0, pq: "Unido não é pronto: a carga aos poucos guia a remodelação.", pqs: { 1: "O hematoma é a primeira etapa.", 2: "O osso novo está cheio de células." } }
  },
  {
    id: "o404", nv: 4, bloom: "avaliar", tit: "Quem sente a carga?", onde: "Dentro do osso",
    boato: { quem: "Colega de turma", fala: "Célula do osso é tudo igual: todas fabricam osso." },
    dado: "Uma célula presa dentro da matriz, em uma pequena cavidade. Ela tem prolongamentos finos que passam por canalículos e avisa as vizinhas quando o osso recebe carga.",
    aposta: { q: "Que célula é essa?" },
    cena: { tit: "As células do osso", painel: [["Osteoblasto", "ok", "na superfície, fabrica"], ["Osteócito", "ok", "preso na matriz, sente"], ["Osteoclasto", "ok", "vários núcleos, reabsorve"], ["Condrócito", "ok", "na cartilagem"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Osteoblasto: fica na superfície e deposita matriz", "Osteoclasto: célula grande, de vários núcleos, que reabsorve", "Osteócito: preso na matriz, com prolongamentos", "Condrócito: célula da cartilagem"], culpado: 2,
      pistas: ["A célula está dentro da matriz, e não na superfície", "A célula é pequena e tem um núcleo só", "A matriz em volta dela é mineralizada, com cálcio e fosfato", "A lâmina veio do fêmur"], ruido: 3, alibi: { 0: 0, 1: 1, 3: 2 },
      porque: { 0: "O osteoblasto trabalha na superfície do osso.", 1: "O osteoclasto é grande e tem vários núcleos.", 3: "A matriz da cartilagem não é mineralizada assim." }, lab: "Onde ela fica, que tamanho tem e o que há em volta dela." },
    laudo: "É o osteócito: um osteoblasto que ficou preso na matriz que ele mesmo fabricou. Pelos prolongamentos, ele sente a carga e avisa osteoblastos e osteoclastos onde formar e onde retirar osso.",
    virada: { q: "Sem os osteócitos avisando, o que o osso perderia?", ops: ["A capacidade de se adaptar à carga", "A cor branca", "Todo o cálcio em um dia"], certa: 0, pq: "São eles que sentem a carga e coordenam a remodelação.", pqs: { 1: "A cor vem do mineral.", 2: "O cálcio sai aos poucos, por ação dos osteoclastos." } }
  },
  {
    id: "o504", nv: 5, bloom: "avaliar", tit: "A caixa que quebrou a vértebra", onde: "Da coluna à célula", sentido: "inv",
    boato: { quem: "Vizinho", fala: "Quebrou a coluna pegando uma caixa? Então a caixa era pesada demais." },
    dado: "Ela usa um glicocorticoide em comprimido há anos, com receita, por causa de uma doença crônica. Ao pegar uma caixa leve no chão, sentiu uma dor forte nas costas: fratura de vértebra.",
    dado_bach: "Uma aluna do grupo de exercício usa um glicocorticoide em comprimido há anos, com receita. Ao pegar um peso leve no chão, sentiu uma dor forte nas costas: fratura de vértebra.",
    aposta: { q: "O que o uso prolongado desse remédio faz no osso?", ops: ["Deixa o osso mais denso", "Reduz a formação de osso novo", "Aumenta o colágeno do osso"], certa: 1 },
    cena: { tit: "Anos de glicocorticoide", painel: [["Osteoblasto", "cai", "forma menos"], ["Absorção de cálcio no intestino", "cai"], ["Massa óssea", "cai"], ["Risco de fratura", "sobe"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Osso", "Osso", "Célula", "Alvo"], elos: ["Fratura de vértebra com esforço pequeno", "O osso esponjoso da vértebra ficou fraco", "A massa óssea caiu ao longo dos anos", "Os osteoblastos formam menos osso do que os osteoclastos retiram", "O glicocorticoide em uso prolongado freia o osteoblasto"],
      falsos: ["A caixa era pesada demais para qualquer coluna", "O remédio dissolveu o osso em poucos dias"], pqf: ["A caixa era leve: o osso é que estava fraco.", "A perda leva meses e anos."], lab: "A caixa era leve. Então o problema estava no osso. O que tirou massa dele aos poucos?" },
    selo: { ops: ["A massa óssea depende do saldo entre formar e reabsorver", "A epífise é a ponta do osso longo", "O periósteo cobre o osso por fora"], certa: 0 },
    laudo: "O glicocorticoide usado por muito tempo freia o osteoblasto e reduz a absorção de cálcio. A formação perde da reabsorção e a massa óssea cai, sobretudo no osso esponjoso das vértebras. É um fator de risco conhecido de fratura por fragilidade. Quem decide sobre o remédio é a equipe médica.",
    virada: { q: "Que outro fator, da mesma lista de risco, age pelo mesmo saldo negativo?", ops: ["A menopausa, com a queda do estrogênio", "Tomar sol todos os dias de manhã", "Treino de força com orientação"], certa: 0, pq: "Sem estrogênio, a reabsorção passa a ganhar da formação.", pqs: { 1: "O sol ajuda a formar vitamina D.", 2: "A carga estimula a formação de osso." } }
  },
  {
    id: "o105", nv: 1, bloom: "entender", tit: "Leve por dentro, forte por fora", onde: "Osso longo",
    boato: { quem: "Primo", fala: "Osso bom é osso maciço. Se tiver buraco por dentro, é osso fraco." },
    aposta: { q: "Por dentro, a ponta de um osso longo sadio é...", ops: ["Maciça, sem nenhum espaço, de uma ponta à outra", "Uma rede de traves, o osso esponjoso", "Oca e vazia"], certa: 1 },
    cena: { tit: "Compacto e esponjoso", painel: [["Osso compacto", "ok", "por fora, denso"], ["Osso esponjoso", "ok", "por dentro, em traves"], ["Peso", "cai", "mais leve"], ["Resistência", "ok", "mantida"]] },
    inv: { tipo: "pares", regra: "O osso longo é compacto por fora e esponjoso por dentro. As traves do esponjoso se orientam no sentido das forças e distribuem o esforço.",
      pistas: ["As traves da cabeça do fêmur seguem as linhas por onde o peso passa", "O fêmur é o osso mais comprido do corpo humano", "O osso recém-tirado é mais rosado do que branco"], certa: 0,
      alibis: { 1: "O comprimento não explica a arquitetura de dentro.", 2: "A cor não fala de como o osso aguenta carga." }, lab: "A regra liga as traves às forças. Qual pista liga as duas coisas?" },
    laudo: "O osso esponjoso não é osso fraco: é osso organizado. As traves seguem as linhas de força e distribuem o esforço, e o osso fica leve e resistente ao mesmo tempo. O compacto, por fora, dá a casca firme.",
    virada: { q: "Na osteoporose, as traves ficam mais finas e perdem ligações. Onde a fratura por fragilidade é mais comum?", ops: ["Em ossos ricos em osso esponjoso, como as vértebras", "No meio da diáfise do fêmur, onde o osso compacto é mais grosso", "Nos dentes"], certa: 0, pq: "Com menos traves, o esponjoso perde resistência primeiro.", pqs: { 1: "Ali predomina o compacto.", 2: "Dente não é osso." } }
  },
  {
    id: "o205", nv: 2, bloom: "aplicar", tit: "O freio do osso", onde: "Tireoide e osso",
    boato: { quem: "Colega de turma", fala: "Só existe hormônio para subir o cálcio do sangue. Para baixar, o corpo não tem nada." },
    aposta: { q: "Quando o cálcio do sangue sobe, a calcitonina...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Cálcio normal", painel: [["Calcitonina", "igual"], ["Osteoclasto", "igual"], ["Cálcio no sangue", "igual"]] },
    cena: { tit: "Cálcio subiu", painel: [["Calcitonina", "sobe"], ["Osteoclasto", "cai", "freado"], ["Cálcio no sangue", "cai", "volta"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Subir o cálcio do sangue e medir a calcitonina e a atividade do osteoclasto", "Medir o PTH de uma pessoa com o cálcio baixo, de manhã e à noite", "Pesar o osso"], certa: 0, pqs: { 1: "Isso testa o hormônio que sobe o cálcio, não o que baixa.", 2: "O peso do osso não muda em horas." } },
      mudanca: "Subir o cálcio do sangue", resultado: "Com o cálcio alto, a tireoide libera calcitonina. Ela freia o osteoclasto: sai menos cálcio do osso para o sangue, e o cálcio volta a baixar.",
      leituras: [["Calcitonina", "sobe"], ["Atividade do osteoclasto", "cai"], ["Cálcio no sangue", "cai"]], lab: "PTH sobe o cálcio tirando do osso. Qual seria o caminho contrário?" },
    selo: { ops: ["A calcitonina freia o osteoclasto", "O PTH é feito nas paratireoides", "A vitamina D ativa é formada no rim"], certa: 0 },
    laudo: "PTH e calcitonina puxam em sentidos opostos. Com o cálcio baixo, o PTH manda o osteoclasto retirar. Com o cálcio alto, a calcitonina freia o osteoclasto. No adulto, o PTH pesa bem mais no dia a dia.",
    virada: { q: "E quando o cálcio do sangue cai, qual hormônio sobe?", ops: ["O PTH", "A calcitonina, ainda mais do que antes da queda", "Nenhum"], certa: 0, pq: "O PTH tira cálcio do osso, segura no rim e ativa a vitamina D.", pqs: { 1: "A calcitonina baixa o cálcio; ela cai.", 2: "O cálcio do sangue é vigiado o tempo todo." } }
  },
  {
    id: "o305", nv: 3, bloom: "analisar", tit: "Como o osso fica comprido", onde: "Placa de crescimento",
    boato: { quem: "Tio", fala: "O osso cresce esticando inteiro, feito elástico." },
    aposta: { q: "O osso longo cresce em comprimento...", ops: ["No meio da diáfise, que estica aos poucos a cada ano", "Na placa de crescimento, perto das pontas", "Na cartilagem da articulação"], certa: 1 },
    cena: { tit: "Na placa", painel: [["GH e hormônios da tireoide", "ok", "mandam trabalhar"], ["Cartilagem da placa", "sobe", "multiplica"], ["Cartilagem calcificada", "ok", "vira osso"], ["Comprimento", "sobe"]] },
    inv: { tipo: "cadeia", elos: ["O hormônio do crescimento e os da tireoide fazem a placa trabalhar", "As células da cartilagem da placa se multiplicam", "A cartilagem mais antiga calcifica", "O osso substitui a cartilagem calcificada", "O osso fica mais comprido"],
      falsos: ["O osso compacto da diáfise estica", "O cálcio do leite empurra as pontas do osso"], pqf: ["Osso pronto não estica: cresce pela placa.", "O cálcio mineraliza a matriz; não empurra o osso."], lab: "Primeiro cartilagem, depois osso. Quem dá a ordem?" },
    selo: { ops: ["O osso cresce em comprimento pela placa de crescimento", "O periósteo reveste o osso por fora", "A medula amarela guarda gordura"], certa: 0 },
    laudo: "O osso longo cresce pela placa de crescimento, que fica na metáfise. A cartilagem se multiplica, calcifica e é substituída por osso: é a ossificação endocondral. GH e hormônios da tireoide mantêm a placa trabalhando.",
    virada: { q: "No fim da puberdade, o que faz o crescimento em altura parar?", ops: ["Os hormônios sexuais fecham a placa", "Acaba o cálcio disponível no sangue para formar osso novo", "O GH some do corpo"], certa: 0, pq: "Eles aceleram o estirão e depois fecham a placa.", pqs: { 1: "O cálcio do sangue segue normal.", 2: "O adulto continua produzindo GH." } }
  },
  {
    id: "o405", nv: 4, bloom: "avaliar", tit: "Quem fechou a placa?", onde: "Hormônios e osso",
    boato: { quem: "Avó", fala: "Menino cresce até quando quiser comer bem. Altura é só comida." },
    dado: "Aos 13 anos, ele deu um estirão: cresceu muito em pouco tempo. Aos 17, a radiografia mostra as placas de crescimento fechadas. A altura não muda mais.",
    aposta: { q: "Qual hormônio acelera o estirão e depois fecha a placa?" },
    cena: { tit: "Quem age na placa", painel: [["GH", "ok", "faz a placa trabalhar"], ["Hormônios da tireoide", "ok", "ajudam a placa"], ["Hormônios sexuais", "ok", "estirão, depois fecham"], ["PTH", "ok", "cuida do cálcio do sangue"]] },
    inv: { tipo: "suspeitos", suspeitos: ["GH: mantém a placa trabalhando", "Hormônios da tireoide: ajudam a placa a trabalhar", "Hormônios sexuais: aceleram o estirão e fecham a placa", "PTH: regula o cálcio do sangue"], culpado: 2,
      pistas: ["O crescimento parou, embora o GH continue presente no adulto", "A tireoide dele sempre funcionou normalmente", "O cálcio do sangue dele sempre esteve normal", "Ele joga basquete"], ruido: 3, alibi: { 0: 0, 1: 1, 3: 2 },
      porque: { 0: "Se dependesse só do GH, a placa seguiria aberta.", 1: "Com a tireoide normal do começo ao fim, ela não explica a parada.", 3: "O PTH cuida do cálcio, não do fechamento da placa." }, lab: "Quem aparece na puberdade, acelera e depois encerra?" },
    laudo: "Os hormônios sexuais fazem as duas coisas: aceleram o crescimento na puberdade e, depois, fecham a placa. Placa fechada, a altura está definida. Por isso hormônio sexual em excesso, antes da hora, pode deixar a altura final menor.",
    virada: { q: "Depois que a placa fecha, o osso ainda consegue...", ops: ["Engrossar e se remodelar com a carga", "Crescer em comprimento, se a pessoa treinar bastante", "Nada: fica igual para sempre"], certa: 0, pq: "A remodelação e o ganho de espessura continuam a vida inteira.", pqs: { 1: "Sem placa não há crescimento em comprimento.", 2: "O osso se remodela sempre." } }
  },
  {
    id: "o505", nv: 5, bloom: "avaliar", tit: "A vitamina em dobro, em triplo", onde: "Da sede ao intestino", sentido: "inv",
    boato: { quem: "Colega de trabalho", fala: "Vitamina não faz mal. Se um pouco é bom, muito é melhor ainda." },
    dado: "Há algumas semanas ela sente náusea, muita sede, urina muito e anda fraca. O exame mostra o cálcio do sangue alto. Ela conta que começou cápsulas e injeção por conta própria.",
    dado_lic: "Um aluno do ensino médio anda com náusea, muita sede, vai ao banheiro várias vezes durante a aula e se sente fraco. O exame mostra o cálcio do sangue alto. Ele conta que toma várias cápsulas por conta própria, para ficar forte.",
    aposta: { q: "O que ela tomou em excesso?", ops: ["Vitamina C, em comprimidos que fazem espuma na água", "Vitamina D", "Ferro"], certa: 1 },
    cena: { tit: "Vitamina D em megadose", painel: [["Vitamina D", "sobe", "demais"], ["Absorção de cálcio no intestino", "sobe"], ["Cálcio no sangue", "sobe"], ["PTH", "cai", "freado"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Rim", "Sangue", "Intestino", "Alvo"], elos: ["Náusea, muita sede, muito xixi e fraqueza", "O rim perde água tentando eliminar o cálcio que sobra", "O cálcio do sangue fica alto", "O intestino absorve cálcio demais", "A vitamina D em megadose aumenta a absorção de cálcio"],
      falsos: ["As paratireoides passaram a fabricar PTH demais", "O osso soltou todo o cálcio de uma vez"], pqf: ["Com o cálcio alto, o PTH está freado.", "A origem é a absorção no intestino."], lab: "De onde veio tanto cálcio? Quem abre o intestino para o cálcio?" },
    selo: { ops: ["A vitamina D ativa aumenta a absorção de cálcio no intestino", "O osso guarda quase todo o cálcio do corpo", "O PTH é feito nas paratireoides"], certa: 0 },
    laudo: "A vitamina D abre o intestino para o cálcio. Em megadose, a absorção passa da conta e o cálcio do sangue sobe demais: é a hipercalcemia, com náusea, sede, muito xixi e fraqueza. Suplemento, só com exame e orientação.",
    virada: { q: "Nesse quadro, como fica o PTH?", ops: ["Baixo: o cálcio alto freia as paratireoides", "Alto, porque acompanha o cálcio do sangue para cima", "Igual"], certa: 0, pq: "O PTH responde ao cálcio: se o cálcio sobe, ele cai.", pqs: { 1: "PTH e cálcio andam em sentidos opostos.", 2: "As paratireoides reagem ao cálcio alto." } }
  }
];
