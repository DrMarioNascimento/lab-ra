/* Algoritmo Vital · as seis salas.
   Cada sala tem três variantes (os números mudam, a ideia é a mesma). "amb" traz um item por passo.
   "set" é o que o organismo faz sozinho naquele passo; a peça encaixada no passo manda mais que o "set". */
(function (G) {
  "use strict";
  function passos(lista, fixo) {
    return lista.map(function (a) { var o = {}; var k; for (k in fixo) o[k] = fixo[k]; for (k in a) o[k] = a[k]; return o; });
  }
  function folego(vo2s, ev) {
    return { eventos: ev, inicio: {}, amb: vo2s.map(function (x) { return { modo: "exe", VO2: x, cardioAuto: true }; }) };
  }
  function alt(vo2s, pb, ev) { return { eventos: ev, inicio: { FC: 90, contr: 1.15 }, amb: vo2s.map(function (x) { return { modo: "exe", VO2: x, PB: pb }; }) }; }
  function prova(vo2s, ev) {
    return { eventos: ev, inicio: { FC: 110, contr: 1.15, vaso: 1 }, amb: vo2s.map(function (x) { return x ? { modo: "exe", VO2: x, Tamb: 24, respAuto: true } : { modo: "pe", Tamb: 24, respAuto: true, set: { FC: 120, contr: 1, vaso: 0, veno: 0 } }; }) };
  }
  function sangue(ml, ev) { return { eventos: ev, inicio: {}, amb: ml.map(function (x) { return { modo: "rep", sangra: x / 1000 }; }) }; }

  function sal(suor, na, ev) {
    return { eventos: ev, inicio: {}, amb: suor.map(function (x) { return { modo: "exe", VO2: 1.3, Tamb: 28, naSuor: na, respAuto: true, cardioAuto: true, set: { pele: 2, suor: x } }; }) };
  }

  G.AV_SALAS = [
    {
      id: "folego", nome: "Sala do Fôlego", tema: "Respiração", cor: "#63B8FF", sombra: "#2f78d0", sis: "ar", dt: 1, un: "min", passos: 5,
      pecas: ["fr", "vc"], limites: ["co2Alto", "co2Baixo", "arDemais"], metas: ["co2Faixa"], mestre: [["arMax", 125]],
      leituras: ["PaCO2", "ar"],
      novo: "Primeira sala: duas peças, as duas da respiração.",
      simplifica: "O modelo usa um espaço morto fixo de 0,15 L e não calcula o cansaço dos músculos da respiração.",
      missao: "O organismo começa a pedalar. Quanto mais esforço, mais gás carbônico ele fabrica. Programe a respiração para a PaCO₂ chegar ao fim entre 35 e 45 mmHg.",
      cena: "Quem pedala é alguém em um treino leve na bicicleta.",
      cena_lic: "Quem pedala é alguém da turma, na aula de Educação Física.",
      cena_fisio: "Quem pedala é alguém na bicicleta da reabilitação.",
      agora: "Agora: 12 respirações por minuto, 0,5 L de ar em cada uma.",
      sozinho: "O coração acelera sozinho nesta sala.",
      alvoMestre: "Gastar pouco fôlego: no máximo 125 L de ar movimentados.",
      pistas: [
        "Nem todo o ar que entra chega aos alvéolos. Em cada respiração, 0,15 L fica parado nos tubos.",
        "Compare dois planos que movimentam o mesmo ar por minuto: um com respirações curtas e rápidas, outro com respirações fundas e lentas."
      ],
      porque: "O que limpa o gás carbônico é o ar que chega aos alvéolos: respirações por minuto × (volume de cada uma − 0,15 L do espaço morto). Respirar só mais rápido gasta fôlego com ar que não troca gás. Respirar mais fundo aproveita melhor cada respiração.",
      variantes: [
        folego([0.6, 0.9, 1.2, 1.5, 1.5], ["leve", "sobe", "sobe", "forte", "forte"]),
        folego([0.7, 1.0, 1.0, 1.4, 1.6], ["leve", "sobe", "igual", "sobe", "forte"]),
        folego([0.5, 0.9, 1.3, 1.3, 1.7], ["leve", "sobe", "sobe", "igual", "forte"])
      ]
    },
    {
      id: "pressao", nome: "Sala da Pressão", tema: "Coração e vasos", cor: "#FF7478", sombra: "#c9383d", sis: "coracao", dt: 1, un: "min", passos: 6,
      pecas: ["fc", "contr", "veno", "vaso"], limites: ["pamBaixa", "pamAlta", "rimSeco"], metas: ["pamFaixa"], mestre: [["dcMin", 4.5]],
      leituras: ["PAM", "DC", "sangrou"],
      novo: "Agora são quatro peças: duas do coração e duas dos vasos. O que você faz num passo muda o que acontece nos seguintes.",
      simplifica: "O modelo não inclui a passagem de líquido dos tecidos para o sangue, que ajuda depois de alguns minutos.",
      missao: "O organismo está perdendo sangue. Programe coração e vasos para a pressão média não cair abaixo de 60 mmHg e chegar ao fim entre 70 e 105 mmHg.",
      cena: "O sangramento é de um corte fundo na perna, depois de uma queda no treino.",
      cena_lic: "O sangramento é de um corte fundo na perna, depois de uma queda na quadra.",
      cena_fisio: "O sangramento é de um corte fundo na perna, em alguém que caiu em casa.",
      agora: "Agora: deitado, 70 bpm, pressão média de 90 mmHg.",
      sozinho: "Cuidado: quanto mais alta a pressão, mais sangue sai pelo corte.",
      alvoMestre: "Manter o fluxo: o coração termina mandando pelo menos 4,5 L de sangue por minuto.",
      pistas: [
        "O coração só bombeia o sangue que volta para ele. Com menos sangue nas veias, cada batimento sai mais fraco.",
        "Pressão é o produto de duas coisas: o sangue que o coração manda por minuto e o aperto dos vasos. Teste mexer em uma de cada vez."
      ],
      porque: "Pressão média = sangue que o coração manda por minuto × resistência dos vasos. Com a perda de sangue, volta menos sangue ao coração e cada batimento sai menor. Apertar as veias devolve sangue ao coração; acelerar e contrair com mais força aumentam o que sai; fechar arteríolas segura a pressão, mas tira sangue do rim e do intestino.",
      variantes: [
        sangue([300, 400, 400, 300, 100, 0], ["sangra", "sangra muito", "sangra muito", "sangra", "sangra pouco", "parou"]),
        sangue([450, 450, 300, 200, 100, 0], ["sangra muito", "sangra muito", "sangra", "sangra", "sangra pouco", "parou"]),
        sangue([200, 300, 450, 400, 150, 0], ["sangra pouco", "sangra", "sangra muito", "sangra muito", "sangra pouco", "parou"])
      ]
    },
    {
      id: "calor", nome: "Sala do Calor", tema: "Calor, pele e coração", cor: "#FF9F57", sombra: "#d96a1c", sis: "pele", dt: 10, un: "min", passos: 6,
      pecas: ["pele", "suor", "fc", "agua", "ritmo"], limites: ["tAlta", "pamBaixa", "acido", "seco", "cheio"], metas: [["ritmoMin", 0.9], ["tMax", 39.3], ["desidMax", 1.5]], mestre: [["tMax", 38.9], ["ritmoMin", 1], ["desidMax", 1]],
      leituras: ["T", "ritmo", "desid"],
      novo: "Cada passo agora dura 10 minutos. Cinco peças: pele, suor, coração, água e ritmo.",
      simplifica: "O modelo trata a temperatura da pele como fixa para cada clima e não inclui o calor perdido pela respiração.",
      missao: "Uma hora de corrida num dia quente. O músculo fabrica calor sem parar. Programe pele, suor, coração e água para a temperatura chegar ao fim em até 39,3 °C, com ritmo médio de pelo menos 90% e perda de água de até 1,5% da massa.",
      cena: "A corrida é um treino de rua ao meio-dia.",
      cena_lic: "A corrida é o teste de resistência da turma, na quadra descoberta, ao meio-dia.",
      cena_fisio: "A corrida é o treino de alguém que voltou de lesão, num dia abafado.",
      agora: "Agora: 37,0 °C, 150 bpm, vasos da pele fechados, sem suor.",
      sozinho: "A respiração se ajusta sozinha nesta sala.",
      alvoMestre: "Terminar em até 38,9 °C, sem baixar o ritmo nenhuma vez e com perda de água de até 1% da massa.",
      pistas: [
        "O calor sai do corpo em duas etapas: o sangue leva o calor do músculo até a pele, e o suor evaporando tira o calor da pele. Sem uma, a outra não resolve.",
        "O sangue que vai para a pele é o mesmo que o músculo está pedindo. Teste abrir a pele com e sem mexer no coração."
      ],
      porque: "O músculo transforma em calor a maior parte da energia que gasta. Esse calor só sai se o sangue o levar até a pele e o suor evaporar. Mas abrir os vasos da pele tira sangue do músculo e do retorno ao coração, e suar reduz o volume de sangue. Por isso o coração precisa acelerar para a pressão e o músculo não ficarem sem sangue.",
      variantes: [
        { eventos: ["34 °C", "34 °C", "34 °C", "34 °C", "34 °C", "34 °C"], inicio: { FC: 150, contr: 1.3, vaso: 2 }, amb: passos([{}, {}, {}, {}, {}, {}], { modo: "exe", VO2: 1.8, Tamb: 34, evapMax: 34, respAuto: true }) },
        { eventos: ["32 °C", "32 °C", "subida", "subida", "32 °C", "32 °C"], inicio: { FC: 150, contr: 1.3, vaso: 2 }, amb: passos([{}, {}, { VO2: 2.0 }, { VO2: 2.0 }, {}, {}], { modo: "exe", VO2: 1.7, Tamb: 32, evapMax: 34, respAuto: true }) },
        { eventos: ["36 °C", "36 °C", "36 °C", "sombra", "sombra", "36 °C"], inicio: { FC: 150, contr: 1.3, vaso: 2 }, amb: passos([{}, {}, {}, { Tamb: 30 }, { Tamb: 30 }, {}], { modo: "exe", VO2: 1.8, Tamb: 36, evapMax: 32, respAuto: true }) }
      ]
    },
    {
      id: "sal", nome: "Sala do Sal", tema: "Água, sal e célula", cor: "#B49BFF", sombra: "#6f4fd6", sis: "agua", dt: 30, un: "h", passos: 8,
      pecas: ["agua", "iso", "sal"], limites: ["seco", "ganhou", "naBaixo", "naAlto", "cheio"], metas: ["naFaixa", ["desidMax", 1.5]], mestre: ["naFina", ["desidMax", 1.2]],
      leituras: ["Na", "desid"],
      novo: "Cada passo dura meia hora. As três peças agem só no passo em que entram: não ficam valendo depois.",
      simplifica: "O modelo junta sódio e potássio numa conta só e mantém a urina fixa em 1 mL por minuto.",
      missao: "Quatro horas de prova no calor. O organismo sua sem parar e perde água e sal. Programe o que beber e comer para o sódio terminar entre 135 e 145 mmol/L e a perda de água não passar de 1,5% da massa.",
      cena: "A prova é uma corrida de montanha.",
      cena_lic: "A prova é uma caminhada longa da gincana da escola.",
      cena_fisio: "A prova é uma trilha longa de um grupo de reabilitação cardíaca.",
      agora: "Agora: sódio de 140 mmol/L, 42 L de água no corpo.",
      sozinho: "O estômago só passa adiante 0,6 L a cada meia hora. No esforço, o rim quase não faz urina.",
      alvoMestre: "Chegar inteiro: sódio entre 138 e 142 mmol/L e perda de água de até 1,2% da massa.",
      pistas: [
        "O suor leva água e sal, mas leva mais água do que sal. E a água pura que entra não traz sal nenhum.",
        "A água atravessa a membrana das células para o lado onde há mais partículas. Compare beber só água com beber a mesma quantidade com sal."
      ],
      porque: "O sódio do sangue é a conta entre o sal e a água do corpo. Sem beber, sobra sal para pouca água: o sódio sobe e a água sai das células. Beber só água, e muita, dilui o sal que restou: o sódio cai e a água entra nas células. Repor água e sal juntos mantém as células do mesmo tamanho.",
      variantes: [
        sal([1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1, 1.1], 85, ["sua", "sua", "sua", "sua", "sua", "sua", "sua", "sua"]),
        sal([0.6, 0.9, 1.3, 1.6, 1.6, 1.3, 0.9, 0.6], 85, ["sua pouco", "sua", "sua muito", "sua muito", "sua muito", "sua", "sua", "sua pouco"]),
        sal([1.6, 1.6, 1.4, 1.1, 1.1, 0.8, 0.6, 0.6], 88, ["sua muito", "sua muito", "sua muito", "sua", "sua", "sua pouco", "sua pouco", "sua pouco"])
      ]
    },
    {
      id: "altitude", nome: "Sala da Altitude", tema: "Respiração e coração", cor: "#5ED9A6", sombra: "#1f9c6b", sis: "ar", dt: 1, un: "min", passos: 6,
      pecas: ["fr", "vc", "fc", "contr"], limites: ["satBaixa", "co2Baixo", "acido", "pamBaixa", "pamAlta"], metas: [["satMin", 86], ["laMax", 4]], mestre: [["fcMax", 140]],
      leituras: ["Sa", "La", "FC"],
      novo: "Respiração e coração juntos: quatro peças para um ar com menos oxigênio.",
      simplifica: "O modelo não inclui as mudanças lentas da altitude, como o aumento das hemácias, nem o desvio da curva da hemoglobina.",
      missao: "O organismo chegou a 2.400 m de altitude e começa a subir a pé. Lá em cima o ar tem menos oxigênio. Programe respiração e coração para a saturação chegar ao fim em pelo menos 86%, com lactato de até 4 mmol/L.",
      cena: "A subida é o primeiro dia de um treino de altitude.",
      cena_lic: "A subida é uma excursão da escola à serra.",
      cena_fisio: "A subida é um passeio na serra de alguém em reabilitação.",
      agora: "Agora: 12 respirações de 0,5 L por minuto, 90 bpm, força do coração em +15%.",
      sozinho: "Respirar demais também derruba: com a PaCO₂ abaixo de 26 mmHg, os vasos do cérebro se fecham.",
      alvoMestre: "Poupar o coração: terminar com até 140 bpm.",
      pistas: [
        "No alvéolo, oxigênio e gás carbônico dividem o mesmo espaço. Quando sai mais gás carbônico, sobra lugar para mais oxigênio.",
        "Com menos oxigênio em cada litro de sangue, o músculo precisa de mais litros por minuto. Teste o mesmo plano de respiração com e sem mexer no coração."
      ],
      porque: "Na altitude, a pressão do ar é menor e entra menos oxigênio no alvéolo. Respirar mais tira gás carbônico do alvéolo e deixa mais lugar para o oxigênio, mas só até certo ponto: gás carbônico de menos fecha os vasos do cérebro. Como cada litro de sangue leva menos oxigênio, o coração precisa mandar mais litros para o músculo receber o mesmo.",
      variantes: [
        alt([0.3, 0.3, 0.9, 0.9, 1.3, 1.3], 568, ["parado", "parado", "sobe", "sobe", "íngreme", "íngreme"]),
        alt([0.3, 0.8, 0.8, 1.3, 1.3, 1.3], 572, ["parado", "sobe", "sobe", "íngreme", "íngreme", "íngreme"]),
        alt([0.3, 0.3, 1.0, 1.0, 1.0, 1.4], 564, ["parado", "parado", "sobe", "sobe", "sobe", "íngreme"])
      ]
    },
    {
      id: "prova", nome: "Sala da Prova", tema: "Integração", cor: "#FFD16B", sombra: "#d99a1c", sis: "musculo", dt: 2, un: "min", passos: 8,
      pecas: ["fc", "contr", "vaso", "veno", "calma"], limites: ["pamBaixa", "pamAlta", "acido"], metas: [["ritmoMin", 1], ["pamMin", 70], ["laMax", 3.5]], mestre: [["laMax", 2]],
      leituras: ["PAM", "La"],
      novo: "Última sala: o esforço muda a cada passo e, no fim, para de repente.",
      simplifica: "O modelo desce a frequência cardíaca para 120 bpm de uma vez e não inclui a regulação pelo barorreflexo.",
      missao: "A prova inteira: aquecer, correr, subir, dar o tiro final e parar. Programe coração e vasos para o organismo atravessar tudo e terminar com pressão média de pelo menos 70 mmHg e lactato de até 3,5 mmol/L.",
      cena: "A prova é uma corrida de 3.000 m.",
      cena_lic: "A prova é a corrida do festival de atletismo da escola.",
      cena_fisio: "A prova é o teste de esforço do fim da reabilitação.",
      agora: "Agora: 110 bpm, força do coração em +15%, arteríolas no aperto 1.",
      sozinho: "A respiração se ajusta sozinha. Quando o esforço para, o coração volta sozinho para 120 bpm, os vasos e as veias se soltam e o organismo fica parado em pé.",
      alvoMestre: "Sobrar no fim: terminar com lactato de até 2 mmol/L.",
      pistas: [
        "Nos dois últimos passos o esforço já acabou, mas os vasos do músculo continuam abertos por alguns minutos. E as pernas pararam de empurrar o sangue de volta.",
        "O músculo só recebe o oxigênio que o sangue entrega. Teste o tiro final com e sem preparar o coração um passo antes."
      ],
      porque: "No esforço, o músculo abre os próprios vasos e pede mais sangue: o coração precisa acelerar e contrair com mais força, e a respiração precisa acompanhar o gás carbônico. Quando o esforço para de repente, os vasos do músculo seguem abertos e as pernas deixam de empurrar o sangue para cima. O retorno ao coração despenca e a pressão cai. Caminhar devagar ou deitar com as pernas para cima mantém o sangue voltando.",
      variantes: [
        prova([1.2, 1.8, 2.2, 1.8, 2.5, 2.5, 0, 0], ["aquece", "corre", "subida", "corre", "tiro", "tiro", "parou", "parou"]),
        prova([1.2, 1.8, 2.5, 1.8, 2.2, 2.6, 0, 0], ["aquece", "corre", "tiro", "corre", "subida", "tiro", "parou", "parou"]),
        prova([1.0, 1.6, 2.1, 2.1, 1.7, 2.6, 0, 0], ["aquece", "corre", "subida", "subida", "corre", "tiro", "parou", "parou"])
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
