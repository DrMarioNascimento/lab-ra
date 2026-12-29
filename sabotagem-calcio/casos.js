/* Sabotagem do Cálcio · casos
   leituras: só as estações que fogem do normal; as outras usam NORMAL.
   variantes: os casos escritos; pool diz a que quadro do sangue cada um pertence.
   cena_lic, cena_bach: a mesma cena contada para outro curso (Fisioterapia usa a de bach quando não há cena_fisio).
   culpado: a estação onde o recado se perdeu. prova: leituras que precisam estar abertas para a acusação valer. */
window.SABOTAGEM = {
  chave: "sabotagem-calcio-v1",
  estacoes: {
    pele: ["Pele", "sol"], figado: ["Fígado", "figado"], rimd: ["Rim: ativa a vitamina D", "rim"],
    comida: ["Comida e suplementos", "prato"], intestino: ["Intestino", "intestino"],
    parat: ["Paratireoides", "glandula"], sangue: ["Sangue", "sangue"], alb: ["pH e albumina", "balanca"],
    osso: ["Osso", "osso"], rimca: ["Rim: segura o cálcio", "rim"]
  },
  normal: {
    pele: "Vitamina D₃ formada: normal", figado: "Primeira mudança da vitamina D: normal", rimd: "Vitamina D ativa (calcitriol): normal",
    comida: "Cálcio adequado, sem excesso de nada", intestino: "Absorção de cálcio: normal", parat: "PTH: normal",
    alb: "pH normal, cálcio preso à albumina normal", osso: "Reabsorção: normal", rimca: "Reabsorção de cálcio: normal"
  },
  variantes: [
    {
      id: "v1", bloom: "analisar", pool: "baixo", tit: "O formigamento depois da cirurgia", sangue: ["Cálcio: baixo", "baixo"],
      cena: "Dias depois de uma cirurgia no pescoço, a boca formiga e as mãos travam. O cálcio do sangue caiu e não volta.",
      boato: { quem: "Acompanhante", fala: "Cálcio baixo é falta de leite. Dá um copo que passa." },
      leituras: { parat: ["PTH: baixo, mesmo com o cálcio baixo", "baixo"], osso: ["Reabsorção: baixa", "baixo"], rimca: ["Reabsorve pouco cálcio", "baixo"], rimd: ["Vitamina D ativa: baixa", "baixo"], intestino: ["Absorção de cálcio: baixa", "baixo"] },
      culpado: "parat", prova: ["parat"],
      laudo: "Na cirurgia, as paratireoides saíram junto. Sem PTH, o osso libera menos cálcio, o rim segura menos e ativa menos vitamina D. O recado se perdeu logo na primeira estação.",
      virada: { q: "Repondo o PTH na cópia, o que acontece primeiro?", ops: ["O osso libera cálcio e o rim segura mais", "A pele forma mais vitamina D", "O intestino passa a absorver menos"], certa: 0, pq: "São os dois alvos diretos do PTH." }
    },
    {
      id: "v2", bloom: "analisar", pool: "limite", tit: "Leite sem sol", sangue: ["Cálcio: no limite de baixo", "baixo"],
      cena: "Ela toma leite e cálcio todo dia. Trabalha em lugar fechado: sai antes do sol e volta à noite. O cálcio do sangue vive no limite de baixo.",
      cena_lic: "Aluno do 8º ano. Toma leite todo dia, mas passa o recreio dentro da sala e a tarde no videogame. A aula de Educação Física é na quadra coberta. O cálcio do sangue vive no limite de baixo.",
      boato: { quem: "Avó", fala: "Quem toma leite tem cálcio de sobra." },
      leituras: { pele: ["Vitamina D₃ formada: pouca", "baixo"], figado: ["Primeira mudança: pouca, falta matéria-prima", "baixo"], rimd: ["Vitamina D ativa: baixa", "baixo"], intestino: ["Absorção de cálcio: baixa", "baixo"], parat: ["PTH: alto, tentando compensar", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve mais cálcio", "alto"] },
      culpado: "pele", prova: ["pele"],
      laudo: "Sem sol, a pele forma pouca vitamina D₃. Fígado e rim ficam sem matéria-prima, falta vitamina D ativa e o intestino absorve pouco. O PTH sobe e saca cálcio do osso para segurar o sangue.",
      virada: { q: "Com o PTH alto por anos para compensar, quem paga a conta?", ops: ["O osso, que perde massa", "O músculo, que fica mais forte", "A pele, que forma mais vitamina D"], certa: 0, pq: "O sangue é protegido à custa do banco de cálcio." }
    },
    {
      id: "v3", bloom: "avaliar", pool: "baixo", tit: "O rim cansado", sangue: ["Cálcio: baixo", "baixo"],
      cena: "Doença renal de muitos anos. Toma sol, come bem, e ainda assim o cálcio do sangue está baixo.",
      boato: { quem: "Vizinho", fala: "Rim só serve para fazer xixi. Cálcio é com o osso." },
      leituras: { rimd: ["Vitamina D ativa: baixa", "baixo"], intestino: ["Absorção de cálcio: baixa", "baixo"], parat: ["PTH: alto, tentando compensar", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve pouco cálcio", "baixo"] },
      culpado: "rimd", prova: ["rimd", "figado"],
      laudo: "A vitamina D chegou pronta do fígado, mas o rim doente não fez a última etapa. Sem a forma ativa, o intestino absorve pouco cálcio. O fígado normal é o álibi de tudo o que vem antes.",
      virada: { q: "Nesse caso, tomar mais sol resolveria?", ops: ["Não: a falha está depois da pele e do fígado", "Sim: mais sol, mais vitamina D ativa", "Sim, mas só no verão"], certa: 0, pq: "Sem a etapa do rim, a vitamina D não fica ativa." }
    },
    {
      id: "v4", bloom: "avaliar", pool: "limite", tit: "O suplemento que não entra", sangue: ["Cálcio: no limite de baixo", "baixo"],
      cena: "Toma o comprimido de cálcio todo dia, junto do suco verde de espinafre e do farelo. Toma sol. O cálcio do sangue não sobe.",
      cena_lic: "Aluna do ensino médio. Toma o comprimido de cálcio todo dia, junto da vitamina verde de espinafre com farelo. Toma sol no recreio. O cálcio do sangue não sobe.",
      boato: { quem: "Colega da academia", fala: "Tomou o comprimido, o osso recebeu." },
      leituras: { comida: ["Muito oxalato e fitato junto do cálcio", "alto"], intestino: ["Absorção de cálcio: baixa", "baixo"], rimd: ["Vitamina D ativa: alta", "alto"], parat: ["PTH: alto, tentando compensar", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve mais cálcio", "alto"] },
      culpado: "comida", prova: ["comida", "rimd"],
      laudo: "A vitamina D ativa estava lá, até alta. O problema veio antes da absorção: o oxalato e o fitato prenderam o cálcio dentro do intestino. Ingerir não é absorver.",
      virada: { q: "O que resolve sem mudar a dose de cálcio?", ops: ["Tomar o cálcio longe do espinafre e do farelo", "Tomar mais sol", "Tomar o cálcio com mais farelo"], certa: 0, pq: "Sem oxalato e fitato por perto, o cálcio fica livre para ser absorvido." }
    },
    {
      id: "v5", bloom: "avaliar", pool: "baixo", tit: "O osso que não responde", sangue: ["Cálcio: baixo", "baixo"],
      cena: "Ela trata a osteoporose com alendronato. Numa semana em que comeu mal, o cálcio do sangue caiu e demorou a voltar.",
      boato: { quem: "Filha", fala: "O remédio é de cálcio. Não tem como o cálcio dela cair." },
      leituras: { parat: ["PTH: alto, pedindo cálcio", "alto"], osso: ["Reabsorção: baixa, mesmo com o PTH alto", "baixo"], rimca: ["Reabsorve mais cálcio", "alto"], rimd: ["Vitamina D ativa: alta", "alto"], comida: ["Pouco cálcio na semana", "baixo"] },
      culpado: "osso", prova: ["osso", "parat"],
      laudo: "O PTH deu a ordem de saque, mas o banco não abriu: o alendronato freia o osteoclasto. O remédio não é cálcio. Ele protege o osso justamente por reduzir a retirada.",
      virada: { q: "Por que quem usa esse remédio precisa de cálcio e vitamina D em dia?", ops: ["Porque o osso não socorre o sangue tão depressa", "Porque o remédio destrói a vitamina D", "Porque o rim para de funcionar"], certa: 0, pq: "Com o saque freado, o sangue depende mais do intestino e do rim." }
    },
    {
      id: "v6", bloom: "analisar", pool: "alto", tit: "Cálcio de sobra", sangue: ["Cálcio: alto", "alto"],
      cena: "Sede o tempo todo, muito xixi, pedra no rim. O cálcio do sangue está alto e não baixa.",
      boato: { quem: "Cunhado", fala: "Cálcio alto é de tanto tomar leite." },
      leituras: { parat: ["PTH: alto, mesmo com o cálcio alto", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve mais cálcio", "alto"], rimd: ["Vitamina D ativa: alta", "alto"], intestino: ["Absorção de cálcio: alta", "alto"] },
      culpado: "parat", prova: ["parat"],
      laudo: "Com o cálcio alto, o PTH deveria estar baixo. Uma paratireoide passou a fazer PTH sem obedecer ao freio. O osso perde massa, o rim segura cálcio e forma pedra.",
      virada: { q: "E o osso dessa pessoa, com os meses?", ops: ["Perde massa", "Ganha massa", "Não muda"], certa: 0, pq: "PTH alto por muito tempo tira cálcio do osso." }
    },
    {
      id: "v7", bloom: "avaliar", pool: "alto", tit: "A megadose", sangue: ["Cálcio: alto", "alto"],
      cena: "Náusea, muita sede, muito xixi e fraqueza. Começou há algumas semanas. O cálcio do sangue está alto.",
      cena_lic: "Um aluno do ensino médio começou por conta própria um suplemento que viu na internet. Semanas depois: náusea, muita sede, muito xixi e fraqueza na aula. O cálcio do sangue está alto.",
      cena_bach: "Um aluno da academia começou por conta própria um suplemento que viu na internet. Semanas depois: náusea, muita sede, muito xixi e fraqueza no treino. O cálcio do sangue está alto.",
      boato: { quem: "Colega de trabalho", fala: "Vitamina é natural. Quanto mais, melhor." },
      leituras: { comida: ["Vitamina D em megadose, por conta própria", "alto"], figado: ["Primeira mudança da vitamina D: muito alta", "alto"], rimd: ["Vitamina D ativa: alta", "alto"], intestino: ["Absorção de cálcio: alta", "alto"], parat: ["PTH: baixo, freado pelo cálcio alto", "baixo"] },
      culpado: "comida", prova: ["comida", "parat"],
      laudo: "A vitamina D em dose alta aumentou demais a absorção de cálcio. O PTH baixo é o álibi das paratireoides: elas frearam, como deviam. Suplemento, só com exame e orientação.",
      virada: { q: "O que separa este caso do de uma paratireoide que não obedece ao freio?", ops: ["Aqui o PTH está baixo; lá estaria alto", "Aqui o cálcio está baixo; lá estaria alto", "Nada: são o mesmo caso"], certa: 0, pq: "O mesmo cálcio alto, duas histórias. O PTH conta qual é." }
    },
    {
      id: "v8", bloom: "analisar", pool: "total", tit: "As mãos em garra", sangue: ["Cálcio total: normal", "ok"],
      cena: "Numa crise de ansiedade, ela respira rápido e fundo por minutos. A boca formiga e as mãos travam em garra. O cálcio total do sangue está normal.",
      cena_lic: "No teste de corrida da escola, uma aluna entra em crise de ansiedade e respira rápido e fundo por minutos. A boca formiga e as mãos travam em garra. O cálcio total do sangue está normal.",
      cena_bach: "Antes da largada, uma atleta entra em crise de ansiedade e respira rápido e fundo por minutos. A boca formiga e as mãos travam em garra. O cálcio total do sangue está normal.",
      boato: { quem: "Colega", fala: "Formigou a boca? É falta de comer cálcio." },
      leituras: { alb: ["pH alto: mais cálcio preso à albumina, menos cálcio livre", "alto"] },
      culpado: "alb", prova: ["alb"],
      laudo: "Nenhuma estação falhou: o cálcio está lá, mas preso. Respirando demais, sai CO₂, o pH sobe e mais cálcio gruda na albumina. Quem age no nervo é o cálcio livre, e ele caiu.",
      virada: { q: "O que devolve o cálcio livre mais depressa?", ops: ["Respirar devagar, para o CO₂ voltar", "Tomar um copo de leite", "Tomar sol"], certa: 0, pq: "Com o CO₂ de volta, o pH baixa e o cálcio solta da albumina." }
    },
    {
      id: "v9", bloom: "avaliar", pool: "baixo", tit: "O fígado que não entrega", sangue: ["Cálcio: baixo", "baixo"],
      cena: "Doença no fígado há anos. Toma sol todo dia e come bem. Mesmo assim, cãibra, formigamento e cálcio baixo no sangue.",
      boato: { quem: "Cunhado", fala: "Fígado é para bebida e gordura. Com cálcio ele não tem nada a ver." },
      leituras: { figado: ["Primeira mudança da vitamina D: baixa", "baixo"], rimd: ["Vitamina D ativa: baixa, falta matéria-prima", "baixo"], intestino: ["Absorção de cálcio: baixa", "baixo"], parat: ["PTH: alto, tentando compensar", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve mais cálcio", "alto"] },
      culpado: "figado", prova: ["figado", "pele"],
      laudo: "A pele fez a parte dela: a vitamina D₃ estava lá. O fígado doente não fez a primeira mudança, o rim ficou sem matéria-prima e o intestino absorveu pouco. A pele normal é o álibi do sol.",
      virada: { q: "Qual leitura separa este caso do de quem não toma sol?", ops: ["A da pele: aqui ela está normal", "A do intestino: aqui ele absorve bem", "A do sangue: aqui o cálcio está alto"], certa: 0, pq: "Nos dois falta vitamina D ativa. O que muda é onde a fila parou." }
    },
    {
      id: "v10", bloom: "avaliar", pool: "limite", tit: "O intestino mais curto", sangue: ["Cálcio: no limite de baixo", "baixo"],
      cena: "Depois de uma cirurgia que retirou parte do intestino, toma sol, come bem e toma o cálcio longe do espinafre. O cálcio do sangue vive no limite de baixo.",
      boato: { quem: "Irmã", fala: "Se come cálcio e toma sol, o cálcio entra. Não tem erro." },
      leituras: { intestino: ["Absorção de cálcio: baixa, falta superfície", "baixo"], rimd: ["Vitamina D ativa: alta", "alto"], parat: ["PTH: alto, tentando compensar", "alto"], osso: ["Reabsorção: alta", "alto"], rimca: ["Reabsorve mais cálcio", "alto"] },
      culpado: "intestino", prova: ["intestino", "comida"],
      laudo: "A comida estava limpa e a vitamina D ativa estava alta, pedindo absorção. Faltou intestino para absorver. A comida normal é o álibi do prato.",
      virada: { q: "Por que a vitamina D ativa está alta neste caso?", ops: ["Porque o PTH alto manda o rim ativar mais", "Porque o intestino fabrica vitamina D", "Porque sobrou cálcio no sangue"], certa: 0, pq: "Cálcio baixo, PTH alto, e o PTH estimula a última etapa no rim." }
    },
    {
      id: "v11", bloom: "avaliar", pool: "total", tit: "O exame que assusta", sangue: ["Cálcio total: baixo", "baixo"],
      cena: "O exame veio com cálcio total baixo. A pessoa não sente nada: sem formigamento, sem cãibra, sem mão travada.",
      boato: { quem: "Vizinha", fala: "Cálcio baixo no exame? Corre tomar cálcio que o osso está indo embora." },
      leituras: { alb: ["Albumina baixa: menos cálcio preso, cálcio livre normal", "baixo"] },
      culpado: "alb", prova: ["alb", "parat"],
      laudo: "O total caiu porque falta albumina para carregar cálcio. O cálcio livre, que é o que age, está normal. Por isso não há sintoma, e o PTH nem se mexeu: é o álibi das paratireoides.",
      virada: { q: "Se o cálcio livre estivesse mesmo baixo, o que o PTH mostraria?", ops: ["PTH alto, tentando compensar", "PTH baixo", "PTH igual: ele não percebe"], certa: 0, pq: "A paratireoide lê o cálcio livre. Se ele cai, o PTH sobe." }
    }
  ],
  /* casos: as oito gavetas da lista. Cada uma sorteia, em rodízio, uma variante do seu conjunto (pool). */
  casos: [
    { id: "k1", tit: "O cálcio caiu", sub: "Cálcio baixo no sangue", pool: "baixo", j: 0 },
    { id: "k2", tit: "No limite", sub: "Cálcio no limite de baixo", pool: "limite", j: 0 },
    { id: "k3", tit: "Caiu de novo", sub: "Cálcio baixo no sangue", pool: "baixo", j: 1 },
    { id: "k4", tit: "Ainda no limite", sub: "Cálcio no limite de baixo", pool: "limite", j: 1 },
    { id: "k5", tit: "Mais uma queda", sub: "Cálcio baixo no sangue", pool: "baixo", j: 2 },
    { id: "k6", tit: "Cálcio de sobra", sub: "Cálcio alto no sangue", pool: "alto", j: 0 },
    { id: "k7", tit: "Sobrou de novo", sub: "Cálcio alto no sangue", pool: "alto", j: 1 },
    { id: "k8", tit: "O exame que engana", sub: "Cálcio total e cálcio livre", pool: "total", j: 0 }
  ]
};
