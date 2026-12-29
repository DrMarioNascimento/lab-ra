/* Dedução Fisiológica · Sangue, coração e pressão · banco de casos */
window.JOGO = { chave: "deducao-fisio-cardio-v1", titulo: "Sangue, coração e pressão", proxima: "quem manda você respirar?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["Que peça é essa?", "Mexeu numa peça, e a pressão?", "A cadeia do reflexo", "Quem mexeu no sistema?", "Da vida real ao coração"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "As arteríolas são os vasos de resistência.",
  "Em repouso, o freio vagal mantém a frequência cardíaca abaixo de 100.",
  "A pressão arterial é o débito cardíaco vezes a resistência periférica.",
  "As veias guardam a maior parte do sangue.",
  "No começo do exercício, primeiro o freio vagal é solto.",
  "Os barorreceptores disparam mais quando a artéria estica.",
  "A trombina transforma fibrinogênio em fibrina.",
  "A contração da panturrilha ajuda o sangue a voltar ao coração."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "v101", nv: 1, bloom: "entender", tit: "Onde a pressão despenca", onde: "Vasos",
    boato: { quem: "Colega de turma", fala: "A pressão vai caindo aos poucos, igual, da aorta até a veia." },
    aposta: { q: "Em que trecho a pressão do sangue cai mais?", ops: ["Nos capilares, porque são os vasos mais finos de todos", "Nas arteríolas", "Nas veias"], certa: 1 },
    cena: { tit: "Cada vaso, um papel", painel: [["Artéria", "ok", "conduz sob pressão"], ["Arteríola", "cai", "resistência: a pressão despenca"], ["Capilar", "ok", "troca"], ["Veia", "ok", "reservatório"]] },
    inv: {
      tipo: "pares", regra: "A pressão cai mais no trecho que oferece mais resistência ao sangue.",
      pistas: ["Os capilares são os vasos mais numerosos do corpo inteiro", "As arteríolas têm parede muscular e raio pequeno", "As veias guardam a maior parte do sangue do corpo"], certa: 1,
      alibis: { 0: "São tantos, lado a lado, que a resistência do conjunto é baixa.", 2: "Guardar sangue é ser reservatório, não resistência." },
      lab: "A regra fala de resistência. Qual vaso consegue apertar a passagem?"
    },
    laudo: "As arteríolas são os vasos de resistência: parede muscular e raio pequeno. É nelas que a pressão despenca. Capilar é vaso de troca; veia, de reservatório.",
    virada: { q: "Por que o capilar é o vaso de troca?", ops: ["Porque tem a parede mais grossa e forte de todos os vasos", "Porque tem parede de uma camada só e fluxo lento", "Porque tem válvulas"], certa: 1, pq: "Parede fina e sangue devagar dão tempo para a troca.", pqs: { 0: "Parede grossa atrapalharia a troca.", 2: "Válvulas ficam nas veias, principalmente das pernas." } }
  },
  {
    id: "v102", nv: 1, bloom: "entender", tit: "O coração sem nervos", onde: "Nó sinoatrial",
    boato: { quem: "Colega de treino", fala: "Em repouso, o coração bate no ritmo natural dele." },
    aposta: { q: "Em repouso o coração bate perto de 60 a 70 vezes por minuto porque...", ops: ["Esse é o ritmo próprio do nó sinoatrial quando nada interfere", "O freio vagal segura o ritmo", "O simpático está desligado"], certa: 1 },
    cena: { tit: "Quem ajusta o ritmo", painel: [["Nó sinoatrial sozinho", "ok", "perto de 100"], ["Vago", "cai", "freia"], ["Simpático", "sobe", "acelera"]] },
    inv: {
      tipo: "pares", regra: "Sem nervos, o coração segue o ritmo do nó sinoatrial, que é perto de 100 por minuto.",
      pistas: ["O coração humano tem quatro câmaras, quatro valvas e dois lados", "O coração transplantado, sem nervos, bate perto de 100", "O atleta de resistência tem o coração maior"], certa: 1,
      alibis: { 0: "O número de câmaras não diz quem dita o ritmo.", 2: "Tamanho do coração não mostra o ritmo próprio do nó." },
      lab: "A regra fala de um coração sem nervos. Qual pista mostra um?"
    },
    laudo: "Sozinho, o nó sinoatrial faria perto de 100 batimentos por minuto. Em repouso, o freio vagal segura a frequência abaixo disso. O coração transplantado, sem nervos, mostra o ritmo próprio.",
    virada: { q: "A atropina tira o efeito do vago. A frequência cardíaca em repouso...", ops: ["Sobe", "Cai", "Não muda"], certa: 0, pq: "Sem freio, o ritmo vai em direção ao do nó sinoatrial.", pqs: { 1: "Tirar o freio não desacelera.", 2: "Em repouso o vago está agindo o tempo todo." } }
  },
  {
    id: "v103", nv: 1, bloom: "entender", tit: "Sangue grosso", onde: "Sangue",
    boato: { quem: "Colega de pedal", fala: "Quanto mais hemácia, melhor. Não tem lado ruim." },
    aposta: { q: "Com o hematócrito muito alto, o coração trabalha...", ops: ["Menos, porque cada gota de sangue leva mais oxigênio", "Mais", "Igual"], certa: 1 },
    cena: { tit: "Hematócrito subindo", painel: [["Células no sangue", "sobe"], ["Viscosidade", "sobe"], ["Resistência ao fluxo", "sobe"], ["Trabalho do coração", "sobe"]] },
    inv: {
      tipo: "pares", regra: "Mais células no mesmo volume deixam o sangue mais viscoso, e sangue viscoso flui com mais resistência.",
      pistas: ["As hemácias maduras não têm núcleo nem mitocôndria", "O hematócrito subiu de 45% para 55%", "O plasma é a maior fração do volume do sangue"], certa: 1,
      alibis: { 0: "Isso descreve a hemácia, não quantas existem.", 2: "Isso é a regra geral, não diz que algo mudou." },
      lab: "A regra fala de mais células no mesmo volume. Qual pista mede isso?"
    },
    laudo: "Hematócrito é a fração do sangue ocupada pelas células. Quando sobe, a viscosidade sobe, a resistência sobe e o coração trabalha mais. Mais hemácia tem custo.",
    virada: { q: "Depois de uma prova longa no calor, com pouca água, o hematócrito sobe. Por quê?", ops: ["O corpo fabricou hemácias novas durante a prova", "O sangue perdeu plasma", "As hemácias incharam"], certa: 1, pq: "Menos plasma, mesma quantidade de células: hemoconcentração.", pqs: { 0: "Fabricar hemácia leva dias.", 2: "O hematócrito subiu porque o líquido diminuiu." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "v201", nv: 2, bloom: "aplicar", tit: "Um aperto de nada", onde: "Arteríola",
    boato: { quem: "Colega de turma", fala: "Vaso um pouco mais fechado, fluxo um pouco menor." },
    aposta: { q: "O raio de um vaso cai pela metade. A resistência fica...", ops: ["16 vezes maior", "2 vezes maior", "4 vezes maior"], certa: 0 },
    cenaAntes: { tit: "Raio inteiro", painel: [["Resistência", "igual"], ["Fluxo", "ok"]] },
    cena: { tit: "Metade do raio", painel: [["Resistência", "sobe", "16 vezes"], ["Fluxo", "cai", "16 vezes, na mesma pressão"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Mudar só o raio, mantendo pressão e viscosidade", "Mudar o raio e a pressão ao mesmo tempo e ver o que dá", "Mudar só o comprimento do vaso e medir o fluxo de novo"], certa: 0, pqs: { 1: "Com duas mudanças juntas, você não sabe qual fez o efeito.", 2: "O boato fala do raio, não do comprimento." } },
      mudanca: "Reduzir o raio à metade",
      resultado: "Com a mesma pressão, o fluxo cai 16 vezes. A resistência depende do raio elevado à quarta potência.",
      leituras: [["Raio", "metade"], ["Resistência", "16 vezes maior"], ["Fluxo", "16 vezes menor"]],
      lab: "O raio entra na conta mais de uma vez. Quantas?"
    },
    selo: { ops: ["A resistência varia com o raio elevado à quarta potência", "Fluxo é a diferença de pressão dividida pela resistência do vaso", "O sangue é um líquido mais viscoso do que a água pura"], certa: 0 },
    laudo: "Pequena mudança no raio, enorme mudança no fluxo. Por isso as arteríolas, abrindo e fechando um pouco, decidem quanto sangue cada tecido recebe.",
    virada: { q: "No músculo que começa a trabalhar, as arteríolas dilatam um pouco. O fluxo local...", ops: ["Sobe muito", "Sobe só um pouco", "Não muda"], certa: 0, pq: "Raio na quarta potência: pouco raio a mais, muito fluxo a mais.", pqs: { 1: "O efeito do raio é multiplicado.", 2: "Dilatar baixa a resistência." } }
  },
  {
    id: "v202", nv: 2, bloom: "aplicar", tit: "A linha de chegada", onde: "Pernas",
    boato: { quem: "Colega de corrida", fala: "Cruzou a linha? Para e fica em pé quietinho que passa." },
    aposta: { q: "Você para de repente depois da corrida. O retorno de sangue ao coração...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Correndo", painel: [["Bomba da panturrilha", "ok"], ["Retorno venoso", "ok"], ["Pressão", "ok"]] },
    cena: { tit: "Parou de repente", painel: [["Bomba da panturrilha", "para"], ["Retorno venoso", "cai"], ["Volume sistólico", "cai"], ["Pressão", "cai", "tontura"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Comparar a pressão de quem para com a de quem segue andando", "Medir só a frequência cardíaca de quem parou, durante cinco minutos", "Comparar a pressão de quem correu com a de quem ficou sentado"], certa: 0, pqs: { 1: "Sem o outro grupo, não dá para saber o efeito de parar.", 2: "Assim você compara correr com não correr, não o jeito de parar." } },
      mudanca: "Parar de repente",
      resultado: "As pernas ainda estão com os vasos dilatados e a panturrilha parou de espremer as veias. O sangue fica embaixo, volta menos ao coração e a pressão cai.",
      leituras: [["Bomba muscular", "parada"], ["Retorno venoso", "cai"], ["Pressão arterial", "cai"]],
      lab: "Quem empurra o sangue das pernas para cima enquanto você corre?"
    },
    selo: { ops: ["A panturrilha espreme as veias e empurra o sangue", "O vago volta a frear o coração logo depois do esforço", "As veias guardam a maior parte de todo o sangue do corpo"], certa: 0 },
    laudo: "Parar de repente desliga a bomba muscular. O retorno venoso cai, o volume sistólico cai, a pressão cai e vem a tontura. Por isso a volta à calma é andando.",
    virada: { q: "Seguir caminhando alguns minutos depois da prova ajuda porque...", ops: ["Mantém a panturrilha bombeando o sangue de volta", "Faz o coração bater mais forte ainda do que na própria corrida", "Fecha as válvulas das veias de vez"], certa: 0, pq: "A bomba muscular segue ligada enquanto os vasos voltam ao normal.", pqs: { 1: "A ideia é desacelerar com retorno de sangue garantido.", 2: "As válvulas abrem e fecham a cada passo: é isso que empurra." } }
  },
  {
    id: "v203", nv: 2, bloom: "aplicar", tit: "Levantou, escureceu", onde: "Barorreflexo",
    boato: { quem: "Mãe", fala: "Tontura ao levantar é falta de açúcar no sangue." },
    aposta: { q: "Você levanta rápido da cama. Nos segundos seguintes, a frequência cardíaca...", ops: ["Sobe", "Cai", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Deitado", painel: [["Pressão", "ok"], ["Barorreceptores", "ok"], ["Frequência cardíaca", "igual"]] },
    cena: { tit: "Logo depois de levantar", painel: [["Pressão no 1º instante", "cai"], ["Disparo dos barorreceptores", "cai"], ["Frequência cardíaca", "sobe"], ["Arteríolas", "sobe", "contraem"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir pressão e pulso deitado e logo depois de levantar", "Medir pressão e pulso só deitado, três vezes, com calma", "Dar um copo de suco e perguntar se a tontura melhorou"], certa: 0, pqs: { 1: "Sem a medida em pé, você não vê o que a mudança de posição faz.", 2: "Melhorar depois do suco não mostra o que causou a tontura." } },
      mudanca: "Levantar rápido",
      resultado: "O sangue desce para as pernas e a pressão cai por um instante. Os barorreceptores disparam menos, o reflexo solta o freio e pisa no acelerador.",
      leituras: [["Pressão no 1º instante", "cai"], ["Barorreceptores", "disparam menos"], ["Frequência cardíaca", "sobe"]],
      lab: "Quem sente a pressão cair e avisa o bulbo?"
    },
    selo: { ops: ["Os barorreceptores disparam menos quando a pressão cai", "O nó sinoatrial sozinho faria perto de cem batimentos por minuto", "O simpático usa a noradrenalina como transmissor"], certa: 0 },
    laudo: "Ao levantar, a pressão cai por um instante. O barorreflexo corrige em segundos: menos vago, mais simpático, coração acelera e vasos contraem. A tontura é o atraso desse ajuste.",
    virada: { q: "Em idosos o barorreflexo é mais lento. Ao levantar rápido, a tontura...", ops: ["Dura mais", "Some de vez", "Dura o mesmo tempo"], certa: 0, pq: "Reflexo menos sensível demora mais a corrigir a pressão.", pqs: { 1: "Reflexo lento piora a correção.", 2: "A velocidade do reflexo muda o resultado." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "v301", nv: 3, bloom: "analisar", tit: "A pressão que subiu", onde: "Barorreflexo",
    boato: { quem: "Colega de turma", fala: "Pressão subiu? O coração acelera para dar conta." },
    aposta: { q: "A pressão arterial sobe de repente. O reflexo faz a frequência cardíaca...", ops: ["Subir, para o sangue circular mais depressa", "Cair", "Ficar igual"], certa: 1 },
    cena: { tit: "Pressão sobe: o reflexo freia", painel: [["Barorreceptores", "sobe", "disparam mais"], ["Vago", "sobe"], ["Simpático", "cai"], ["Pressão", "ok", "volta"]] },
    inv: {
      tipo: "cadeia",
      elos: ["A pressão arterial sobe", "A artéria estica e os barorreceptores disparam mais", "O bulbo recebe o aviso", "Sobe o vago e cai o simpático", "O coração desacelera, os vasos relaxam e a pressão volta"],
      falsos: ["O simpático sobe para ajudar", "Os quimiorreceptores sentem a artéria esticar"],
      pqf: ["Mais simpático subiria a pressão ainda mais.", "Quem sente a artéria esticar é o barorreceptor."],
      lab: "Primeiro alguém precisa sentir a pressão. Depois alguém decide."
    },
    selo: { ops: ["Barorreceptores do seio carotídeo e do arco aórtico sentem a artéria esticar", "A pressão arterial é o débito cardíaco vezes a resistência periférica", "O simpático contrai a maioria dos vasos por meio do receptor alfa 1"], certa: 0 },
    laudo: "O barorreflexo funciona ao contrário do boato: pressão subiu, o reflexo freia. Mais vago, menos simpático, coração mais lento e vasos relaxados.",
    virada: { q: "Por que o pulso do pescoço se mede de leve e de um lado só?", ops: ["Apertar forte estica o seio carotídeo e o reflexo pode frear o coração", "A artéria do pescoço é fraca e rasga com facilidade", "Dos dois lados o pulso some"], certa: 0, pq: "O bulbo entende o aperto como pressão alta.", pqs: { 1: "A carótida é uma artéria grande e forte.", 2: "O motivo é o reflexo, não o pulso sumir." } }
  },
  {
    id: "v302", nv: 3, bloom: "analisar", tit: "O primeiro segundo da corrida", onde: "Coração",
    boato: { quem: "Colega de treino", fala: "Saiu correndo, o simpático acelera o coração na hora." },
    aposta: { q: "Quem acelera o coração já no primeiro segundo do exercício?", ops: ["O simpático, que entra em ação antes de tudo", "A retirada do freio vagal", "A adrenalina do sangue"], certa: 1 },
    cena: { tit: "Início do exercício", painel: [["1º: freio vagal", "cai", "é solto"], ["2º: simpático", "sobe", "segundos depois"], ["Débito cardíaco", "sobe"]] },
    inv: {
      tipo: "cadeia",
      elos: ["Você decide correr", "O freio vagal é solto", "A frequência sobe já no primeiro segundo", "O simpático entra segundos depois", "Sobem a força de contração e o débito cardíaco"],
      falsos: ["O coração espera o músculo pedir oxigênio", "O vago aumenta a força do ventrículo"],
      pqf: ["O comando central ajusta o coração antes de o músculo pedir.", "O vago quase não muda a força dos ventrículos."],
      lab: "Soltar o freio é mais rápido do que pisar no acelerador."
    },
    selo: { ops: ["O vago age batimento a batimento; o simpático leva segundos", "O débito cardíaco é a frequência vezes o volume sistólico", "O treino aeróbio costuma baixar a frequência de repouso"], certa: 0 },
    laudo: "No início do exercício, primeiro o freio é solto (retirada vagal) e só depois o acelerador é pisado (simpático). O vago é rápido; o simpático leva segundos.",
    virada: { q: "Um coração transplantado, sem nervos, no começo da corrida...", ops: ["Demora a acelerar", "Acelera mais rápido que o normal", "Não acelera nunca"], certa: 0, pq: "Sem nervos, ele depende da adrenalina que chega pelo sangue.", pqs: { 1: "Falta o caminho rápido, que é o nervo.", 2: "A adrenalina do sangue ainda chega e acelera." } }
  },
  {
    id: "v303", nv: 3, bloom: "analisar", tit: "O corte que parou de sangrar", onde: "Hemostasia",
    boato: { quem: "Irmão mais novo", fala: "O corte para de sangrar porque o sangue seca." },
    aposta: { q: "O que firma o tampão no lugar do corte?", ops: ["O ar, que seca o sangue na superfície da pele", "Uma rede de fibrina", "As hemácias grudadas"], certa: 1 },
    cena: { tit: "Hemostasia, na ordem", painel: [["1. Vaso contrai", "ok"], ["2. Tampão de plaquetas", "ok"], ["3. Trombina", "ok"], ["4. Rede de fibrina", "ok"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O vaso lesado contrai", "As plaquetas grudam e formam o tampão", "A cascata da coagulação forma trombina", "A trombina transforma fibrinogênio em fibrina", "A rede de fibrina firma o coágulo"],
      falsos: ["As hemácias fabricam a fibrina", "O coágulo aparece antes de o vaso contrair"],
      pqf: ["A fibrina vem do fibrinogênio, uma proteína do plasma.", "A primeira resposta é o vaso contrair."],
      lab: "Do mais rápido ao mais firme: vaso, plaquetas, cascata, rede."
    },
    selo: { ops: ["A trombina converte o fibrinogênio em fibrina", "A protrombina é feita no fígado e depende de vitamina K", "Hemostasia e homeostasia são palavras parecidas e diferentes"], certa: 0 },
    laudo: "Hemostasia tem ordem: o vaso contrai, as plaquetas formam o tampão, a cascata gera trombina e a trombina faz a rede de fibrina. Não é o sangue secando.",
    virada: { q: "A varfarina atrapalha a ação da vitamina K. Quem toma...", ops: ["Coagula mais devagar", "Coagula mais rápido", "Fica com mais plaquetas"], certa: 0, pq: "Sem vitamina K, o fígado faz menos fatores, como a protrombina.", pqs: { 1: "Menos fator de coagulação não acelera nada.", 2: "Ela age nos fatores, não nas plaquetas." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "v401", nv: 4, bloom: "avaliar", tit: "A perna que inchou", onde: "Capilar",
    boato: { quem: "Tia", fala: "Inchou? É sal demais na comida." },
    dado: "Depois de um voo de doze horas, uma perna só ficou inchada.",
    aposta: { q: "O que empurrou líquido para fora do capilar?" },
    cena: { tit: "Por que o líquido sobra no tecido", painel: [["Pressão dentro do capilar", "sobe", "empurra para fora"], ["Proteína do plasma", "ok", "segura líquido"], ["Linfático", "ok", "drena a sobra"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Falta de proteína no plasma", "Linfático bloqueado", "Capilar mais permeável, por inflamação", "Pressão alta no capilar, por veia obstruída"], culpado: 3,
      pistas: ["A albumina do sangue está normal", "O exame mostra os linfáticos drenando normalmente", "A pele não está quente nem vermelha", "O inchaço piora no fim do dia"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Com albumina normal, o plasma segura o líquido.", 1: "Se o linfático drena, o bloqueio não é ali.", 2: "Sem calor e sem vermelhidão, não há sinal de inflamação." },
      lab: "Proteína, drenagem, inflamação. Uma pista para cada."
    },
    laudo: "Com a veia obstruída, o sangue represa e a pressão dentro do capilar sobe. Mais líquido é empurrado para o tecido do que o linfático consegue drenar: edema. Perna inchada de um lado só pede avaliação médica.",
    virada: { q: "Na desnutrição grave, com pouca albumina, o inchaço aparece porque...", ops: ["Falta proteína no plasma para segurar o líquido", "A pressão dentro do capilar dobra", "Os linfáticos somem"], certa: 0, pq: "Menos proteína, menos força puxando o líquido de volta.", pqs: { 1: "Aqui o que mudou foi a proteína, não a pressão.", 2: "Os linfáticos continuam lá." } }
  },
  {
    id: "v402", nv: 4, bloom: "avaliar", tit: "O pulso que subiu sozinho", onde: "Corrida no calor",
    boato: { quem: "Colega de corrida", fala: "Pulso subindo no fim do treino é sinal de que você apertou o ritmo." },
    dado: "Corrida de uma hora no calor, sempre na mesma velocidade. O pulso sobe aos poucos, do começo ao fim.",
    aposta: { q: "Por que o pulso subiu?" },
    cena: { tit: "Deriva cardiovascular", painel: [["Plasma", "cai", "suor"], ["Volume sistólico", "cai"], ["Frequência cardíaca", "sobe", "compensa"], ["Débito cardíaco", "igual"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Ele acelerou sem perceber", "O coração cansou e passou a bombear menos", "A pressão arterial disparou", "Perdeu plasma no suor: o volume sistólico cai e a frequência compensa"], culpado: 3,
      pistas: ["O relógio mostra a mesma velocidade do início ao fim", "O débito cardíaco se manteve durante todo o treino", "A pressão arterial ficou estável", "Ele estreou um tênis novo"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Velocidade igual: não foi o ritmo.", 1: "Se bombeasse menos, o débito cairia.", 2: "Pressão estável não explica o pulso subir." },
      lab: "Ritmo, débito, pressão. Qual pista fala de cada um?"
    },
    laudo: "É a deriva cardiovascular. No calor, o suor leva plasma e mais sangue vai para a pele. Volta menos sangue ao coração, o volume sistólico cai e a frequência sobe para manter o débito.",
    virada: { q: "O que atenua essa subida do pulso na próxima corrida?", ops: ["Repor líquido durante o treino", "Correr de agasalho", "Prender a respiração"], certa: 0, pq: "Com mais plasma, o volume sistólico cai menos.", pqs: { 1: "Mais calor, mais suor, mais deriva.", 2: "Prender o ar não repõe o plasma perdido." } }
  },
  {
    id: "v403", nv: 4, bloom: "avaliar", tit: "O desmaio na fila", onde: "Fila da vacina",
    boato: { quem: "Amiga", fala: "Ela desmaiou porque o coração disparou de nervoso." },
    dado: "Na fila da vacina, ao ver a agulha, ela fica pálida, o pulso fica lento e ela desmaia. Deitada, acorda em um minuto.",
    aposta: { q: "O que derrubou a pressão?" },
    cena: { tit: "Síncope vasovagal", painel: [["Vago", "sobe", "freia o coração"], ["Vasos", "cai", "relaxam"], ["Pressão", "cai"], ["Sangue no cérebro", "cai"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Hemorragia: perdeu sangue", "Falta de açúcar no sangue", "Arritmia grave do coração", "Reflexo vasovagal: o vago freia e os vasos relaxam"], culpado: 3,
      pistas: ["Não houve sangramento nenhum", "Ela tinha almoçado meia hora antes", "O eletrocardiograma feito depois é normal", "A fila estava longa"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Sem sangramento, não há perda de sangue.", 1: "Com refeição recente, não falta açúcar.", 2: "Coração com ritmo normal no exame." },
      lab: "Sangue, açúcar, ritmo. Qual pista fala de cada um?"
    },
    laudo: "É a síncope vasovagal. De repente o vago freia o coração e os vasos relaxam. A pressão cai e falta sangue no cérebro. O coração não disparou: ele freou. Desmaio que se repete pede avaliação médica.",
    virada: { q: "Por que deitar com as pernas elevadas resolve?", ops: ["O sangue volta com facilidade ao coração e ao cérebro", "O vago é desligado pela posição", "O açúcar sobe"], certa: 0, pq: "A gravidade deixa de segurar o sangue nas pernas.", pqs: { 1: "A posição não desliga o nervo: ajuda o retorno do sangue.", 2: "O problema era pressão, não açúcar." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "v501", nv: 5, bloom: "avaliar", tit: "O pré-treino e a palpitação", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega da academia", fala: "Pré-treino só dá energia para o músculo." },
    dado: "Ele tomou pré-treino, café e energético. No aquecimento: coração disparado, tremor nas mãos e, à noite, insônia.", dado_lic: "Antes da aula de Educação Física, um aluno do ensino médio tomou pré-treino, café e energético. No aquecimento: coração disparado, tremor nas mãos e, à noite, insônia.",
    aposta: { q: "Esses estimulantes agem como qual sistema?", ops: ["O parassimpático, o do nervo vago", "O simpático", "Nenhum: agem só no músculo"], certa: 1 },
    cena: { tit: "Estimulante em dose alta", painel: [["Ação simpática", "sobe"], ["Frequência cardíaca", "sobe"], ["Pressão", "sobe"], ["Freio vagal", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Coração", "Coração", "Alvo"],
      elos: ["Coração disparado, tremor e insônia", "A frequência cardíaca e a pressão sobem", "O nó sinoatrial recebe mais estímulo no receptor β1", "Os estimulantes agem como o simpático"],
      falsos: ["O nervo vago fica mais ativo", "O músculo esquelético empurra o coração"],
      pqf: ["Mais vago deixaria o coração mais lento.", "Quem dita o ritmo é o nó sinoatrial."],
      lab: "Coração acelerado. Qual dos dois sistemas acelera?"
    },
    selo: { ops: ["O simpático acelera o coração pelo receptor β1", "O vago usa acetilcolina e o receptor muscarínico M2", "O coração saudável não bate como um metrônomo"], certa: 0 },
    laudo: "Cafeína em dose alta e outros estimulantes agem como o simpático: frequência e pressão sobem, com tremor, palpitação e insônia. Somados, podem causar arritmia. Quem tem hipertensão ou doença do coração não deve usar.",
    virada: { q: "Com o simpático alto todo dia, a variabilidade da frequência cardíaca tende a...", ops: ["Cair", "Subir", "Não mudar"], certa: 0, pq: "Mais acelerador e menos freio: o intervalo entre batimentos varia menos.", pqs: { 1: "Variabilidade alta combina com freio vagal forte.", 2: "O balanço entre os dois sistemas muda a variabilidade." } }
  },
  {
    id: "v502", nv: 5, bloom: "avaliar", tit: "O ronco e a pressão", onde: "Vida real", sentido: "inv",
    boato: { quem: "Esposa", fala: "Ronco só atrapalha quem dorme do lado." },
    dado: "Ele ronca e para de respirar muitas vezes por noite. De dia, a pressão anda alta. Passou a dormir com CPAP e, com o tempo, a pressão melhorou.",
    aposta: { q: "O que as pausas na respiração faziam com o simpático?", ops: ["Desligavam o simpático durante a noite toda", "Disparavam o simpático a cada pausa", "Nada: sono e pressão não conversam"], certa: 1 },
    cena: { tit: "Dormindo com CPAP", painel: [["Via aérea", "ok", "aberta"], ["O₂ durante a noite", "ok", "não cai"], ["Quimiorreceptores", "cai", "disparam menos"], ["Simpático", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Vasos", "Sensor", "Sangue", "Alvo"],
      elos: ["A pressão de dia melhora", "O simpático fica menos ativo", "Os quimiorreceptores param de disparar a cada pausa", "O O₂ não cai mais durante a noite", "O CPAP mantém a via aérea aberta"],
      falsos: ["O CPAP aumenta o sangue do corpo", "Os barorreceptores passam a sentir o O₂"],
      pqf: ["O aparelho manda ar, não sangue.", "Quem sente O₂ é o quimiorreceptor."],
      lab: "A pressão melhorou. Qual sistema estava pisando no acelerador toda noite?"
    },
    selo: { ops: ["Quando o O₂ cai, os quimiorreceptores aumentam o simpático", "Os barorreceptores ficam no seio carotídeo e no arco aórtico", "Medir a variabilidade pede sempre a mesma posição do corpo"], certa: 0 },
    laudo: "Na apneia do sono, cada pausa baixa o O₂, os quimiorreceptores disparam e o simpático sobe. Com os anos, o acelerador fica ligado também de dia. O CPAP mantém a via aberta e reduz esse simpático.",
    virada: { q: "No mergulho com o rosto na água fria e o ar preso, a frequência cardíaca...", ops: ["Cai: o vago freia e poupa O₂", "Dispara, como na apneia do sono", "Não muda"], certa: 0, pq: "É o reflexo do mergulho: sensores do rosto ativam o vago.", pqs: { 1: "Aqui quem responde primeiro é o vago.", 2: "O reflexo muda a frequência em segundos." } }
  },
  {
    id: "v503", nv: 5, bloom: "avaliar", tit: "O pulso que não sobe", onde: "Vida real", sentido: "dir",
    boato: { quem: "Aluno da academia", fala: "Meu pulso não sobe no treino: estou em ótima forma." },
    dado: "Ele começou a tomar um betabloqueador (atenolol) para a pressão.",
    aposta: { q: "Onde esse remédio age?", ops: ["No nervo vago, aumentando a força do freio", "No receptor β1 do coração", "Na parede das veias"], certa: 1 },
    cena: { tit: "Com o betabloqueador", painel: [["Receptor β1", "para", "bloqueado"], ["Ação do simpático no coração", "cai"], ["Frequência no esforço", "cai", "sobe menos"], ["Pressão", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Alvo", "Coração", "Coração", "Vida real"],
      elos: ["O remédio bloqueia o receptor β1 do coração", "A noradrenalina age menos no nó sinoatrial", "A frequência e a força de contração sobem menos", "No treino, o pulso fica abaixo do esperado para o esforço"],
      falsos: ["O remédio aumenta o volume de sangue", "O remédio fecha as valvas do coração"],
      pqf: ["Ele não mexe na quantidade de sangue.", "As valvas seguem abrindo e fechando normalmente."],
      lab: "Comece pelo receptor. Quem usa esse receptor para acelerar o coração?"
    },
    selo: { ops: ["O simpático acelera o coração pela noradrenalina no receptor β1", "A pressão arterial média fica mais perto da diastólica", "O volume sistólico é o sangue que sai a cada batimento"], certa: 0 },
    laudo: "O betabloqueador ocupa o receptor β1. O simpático acelera menos o coração e a pressão cai. No treino, o pulso sobe menos: usar a frequência cardíaca para medir o esforço deixa de funcionar do mesmo jeito.",
    virada: { q: "Para quem usa esse remédio, o que serve melhor para dosar o esforço?", ops: ["A percepção de esforço", "A mesma tabela de pulso de antes", "A cor do rosto"], certa: 0, pq: "O pulso deixou de acompanhar o esforço como antes.", pqs: { 1: "A tabela foi feita para um coração sem o bloqueio.", 2: "Cor do rosto não mede intensidade." } }
  },
  {
    id: "v104", nv: 1, bloom: "entender", tit: "Tum-tá", onde: "Valvas do coração",
    boato: { quem: "Primo", fala: "O barulho do coração é o músculo batendo no peito." },
    aposta: { q: "O som do coração vem...", ops: ["Do músculo batendo contra as costelas a cada contração", "Do fechamento das valvas", "Do sangue entrando nas veias"], certa: 1 },
    cena: { tit: "Um batimento", painel: [["Valvas atrioventriculares", "ok", "fecham: primeiro som"], ["Valvas da aorta e da pulmonar", "ok", "fecham: segundo som"], ["Sangue", "ok", "um sentido só"]] },
    inv: { tipo: "pares", regra: "As valvas abrem e fecham pela diferença de pressão entre os dois lados. Os sons do coração vêm do fechamento delas.",
      pistas: ["O primeiro som aparece quando o ventrículo começa a contrair e a pressão dele sobe", "O coração bate cerca de 70 vezes por minuto em repouso", "O som é ouvido melhor do lado esquerdo do peito, perto do esterno"], certa: 0,
      alibis: { 1: "A frequência não diz de onde vem o som.", 2: "O lugar onde se ouve não explica o que faz o som." }, lab: "A regra liga som a pressão. Qual pista liga os dois?" },
    laudo: "Quando o ventrículo contrai, a pressão sobe e fecha as valvas atrioventriculares: é o primeiro som. Quando relaxa, as valvas da aorta e da pulmonar fecham: é o segundo. Valva não tem músculo próprio: quem manda é a pressão.",
    virada: { q: "Uma valva que não fecha direito deixa o sangue...", ops: ["Voltar para trás", "Passar mais depressa para a frente, sem perda nenhuma", "Parar de vez"], certa: 0, pq: "A valva existe para o sangue ir em um sentido só.", pqs: { 1: "Parte do sangue retorna.", 2: "O fluxo continua, com refluxo." } }
  },
  {
    id: "v204", nv: 2, bloom: "aplicar", tit: "Encheu mais, mandou mais", onde: "Ventrículo",
    boato: { quem: "Colega de treino", fala: "O coração manda sempre a mesma quantidade de sangue por batida. Só muda a frequência." },
    aposta: { q: "Chega mais sangue ao ventrículo antes da batida. O volume ejetado...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Em pé, parado", painel: [["Retorno venoso", "igual"], ["Enchimento do ventrículo", "igual"], ["Volume por batida", "igual"]] },
    cena: { tit: "Deitado, pernas para cima", painel: [["Retorno venoso", "sobe"], ["Enchimento do ventrículo", "sobe", "fibra mais esticada"], ["Volume por batida", "sobe"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Aumentar o retorno venoso e medir o volume de cada batida", "Contar o pulso por um minuto, de manhã e à noite, por uma semana", "Medir a temperatura da pele"], certa: 0, pqs: { 1: "O pulso mostra frequência, não volume por batida.", 2: "A temperatura não mede o que o coração ejeta." } },
      mudanca: "Aumentar o retorno venoso", resultado: "Com mais sangue chegando, o ventrículo enche mais e as fibras esticam. Dentro do limite, fibra mais esticada contrai com mais força e ejeta mais.",
      leituras: [["Retorno venoso", "sobe"], ["Enchimento do ventrículo", "sobe"], ["Volume por batida", "sobe"]], lab: "O coração só ejeta o que recebe. E se receber mais?" },
    selo: { ops: ["A fibra cardíaca mais esticada contrai com mais força", "O lado direito manda o sangue para os pulmões", "A aorta é a maior artéria do corpo"], certa: 0 },
    laudo: "O coração ajusta a força a cada batida: quanto mais enche, mais forte contrai, dentro de um limite. Assim, o que chega pelas veias sai pelas artérias, sem sobrar sangue para trás.",
    virada: { q: "No exercício, a bomba dos músculos da perna aumenta o retorno venoso. O volume por batida...", ops: ["Sobe", "Cai, porque o coração se cansa de receber tanto sangue", "Zera"], certa: 0, pq: "Mais retorno, mais enchimento, mais força.", pqs: { 1: "Dentro do limite, encher mais aumenta a força.", 2: "O coração segue ejetando." } }
  },
  {
    id: "v304", nv: 3, bloom: "analisar", tit: "O caminho da faísca", onde: "Sistema de condução",
    boato: { quem: "Colega de turma", fala: "O coração inteiro contrai de uma vez, feito um soco." },
    aposta: { q: "Quem contrai primeiro?", ops: ["Os ventrículos", "Os átrios", "Todos juntos"], certa: 1 },
    cena: { tit: "Do marca-passo à ponta", painel: [["Nó sinoatrial", "ok", "dispara"], ["Átrios", "ok", "contraem"], ["Nó atrioventricular", "ok", "atrasa"], ["Ventrículos", "ok", "contraem depois"]] },
    inv: { tipo: "cadeia", elos: ["O nó sinoatrial dispara sozinho", "O sinal se espalha pelos átrios, que contraem", "O nó atrioventricular atrasa o sinal por um instante", "O sinal desce pelo feixe de His, pelos ramos e pelas fibras de Purkinje", "Os ventrículos contraem, já cheios"],
      falsos: ["O cérebro manda cada batida", "Os ventrículos contraem antes dos átrios"], pqf: ["O coração bate sozinho; o sistema nervoso só ajusta o ritmo.", "Primeiro os átrios terminam de encher os ventrículos."], lab: "Onde nasce o sinal? E por que ele faz uma pausa no meio?" },
    selo: { ops: ["O atraso no nó atrioventricular dá tempo de o ventrículo encher", "O coração tem quatro cavidades", "As artérias coronárias irrigam o próprio coração"], certa: 0 },
    laudo: "O sinal nasce no nó sinoatrial, passa pelos átrios, faz uma pausa no nó atrioventricular e só então desce aos ventrículos. A pausa dá tempo de os átrios terminarem de encher os ventrículos antes da ejeção.",
    virada: { q: "Sem esse atraso, o que aconteceria?", ops: ["Átrios e ventrículos contrairiam juntos e o enchimento seria pior", "O coração bateria mais forte e ejetaria mais sangue a cada batida", "Nada mudaria"], certa: 0, pq: "O ventrículo fecharia as valvas antes de receber o sangue do átrio.", pqs: { 1: "Com menos enchimento, sai menos sangue.", 2: "A ordem das contrações importa." } }
  },
  {
    id: "v404", nv: 4, bloom: "avaliar", tit: "Que vaso é esse?", onde: "Circulação",
    boato: { quem: "Colega de turma", fala: "Vaso é tudo cano: muda só o tamanho." },
    dado: "Parede fina, pouco músculo, pressão baixa. Tem válvulas por dentro e, em repouso, guarda a maior parte do sangue do corpo.",
    aposta: { q: "Que vaso é esse?" },
    cena: { tit: "Quatro vasos, quatro tarefas", painel: [["Artéria grande", "ok", "pressão alta, elástica"], ["Arteríola", "ok", "controla a resistência"], ["Capilar", "ok", "faz a troca"], ["Veia", "ok", "guarda e devolve"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Artéria grande: parede elástica e pressão alta", "Arteríola: muito músculo, regula a resistência", "Capilar: uma camada de células, onde ocorre a troca", "Veia: parede fina, válvulas, reservatório"], culpado: 3,
      pistas: ["A pressão dentro do vaso é baixa", "A parede tem pouco músculo", "O vaso tem válvulas e mais de uma camada na parede", "O vaso foi visto na perna"], ruido: 3, alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Na artéria grande a pressão é alta.", 1: "A arteríola tem muito músculo na parede.", 2: "O capilar tem uma camada só e não tem válvulas." }, lab: "Pressão, músculo e válvulas: uma pista para cada suspeito." },
    laudo: "É a veia: parede fina, pressão baixa, válvulas e muito sangue guardado. As válvulas e a contração dos músculos da perna empurram o sangue de volta ao coração, contra a gravidade.",
    virada: { q: "Ficar muito tempo em pé, parado, faz o sangue...", ops: ["Acumular nas veias das pernas", "Subir todo para a cabeça, por causa da pressão das artérias", "Sair dos capilares"], certa: 0, pq: "Sem a bomba dos músculos, o retorno venoso cai.", pqs: { 1: "A gravidade puxa para baixo.", 2: "O sangue segue dentro dos vasos." } }
  },
  {
    id: "v504", nv: 5, bloom: "avaliar", tit: "O remédio do banheiro", onde: "Da pressão ao rim", sentido: "inv",
    boato: { quem: "Vizinha", fala: "Remédio de pressão que faz urinar não presta: só tira água e não mexe na pressão." },
    dado: "Desde que começou um comprimido receitado para a pressão alta, ele vai mais vezes ao banheiro e a pressão medida baixou. Em dia de muito calor, sente tontura ao levantar depressa.",
    dado_bach: "Um aluno do grupo de exercício começou um comprimido receitado para a pressão alta. Vai mais vezes ao banheiro e a pressão medida baixou. Em dia de muito calor, sente tontura ao levantar depressa do aparelho.",
    aposta: { q: "Onde esse remédio age?", ops: ["No coração, deixando cada batida mais lenta e mais fraca", "No rim, que passa a reabsorver menos sódio", "Na parede das veias"], certa: 1 },
    cena: { tit: "Com o diurético", painel: [["Sódio reabsorvido no rim", "cai"], ["Sódio e água na urina", "sobe"], ["Volume de sangue", "cai"], ["Pressão arterial", "cai"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Coração e vasos", "Sangue", "Rim", "Alvo"], elos: ["Mais idas ao banheiro", "A pressão medida fica mais baixa", "Com menos volume, o coração enche menos e ejeta menos", "O volume de sangue diminui", "Mais sódio vai para a urina, e a água vai junto", "O diurético faz o rim reabsorver menos sódio"],
      falsos: ["O remédio relaxa o músculo do coração", "O remédio destrói o sódio do sangue"], pqf: ["Ele age no rim, não no coração.", "O sódio sai pela urina; não é destruído."], lab: "Por que urinar mais baixa a pressão? Pense no volume de sangue." },
    selo: { ops: ["No longo prazo, o rim acerta a pressão pelo volume de sangue", "A pressão é maior nas artérias do que nas veias", "O ventrículo esquerdo tem a parede mais grossa"], certa: 0 },
    laudo: "Com menos sódio reabsorvido, mais sódio e mais água saem na urina. O volume de sangue cai, o coração enche e ejeta menos e a pressão baixa. Urinar mais é o caminho do efeito, não um defeito do remédio. No calor, o suor soma perda de água: daí a tontura ao levantar.",
    virada: { q: "Num dia de muito calor e treino longo, o que exige mais atenção em quem toma esse remédio?", ops: ["A desidratação e a queda de pressão", "O ganho de peso por água retida no corpo durante o treino", "O excesso de sódio no sangue"], certa: 0, pq: "Suor e diurético somam perda de água e de sais.", pqs: { 1: "O remédio reduz a água retida.", 2: "O sódio está sendo perdido, não acumulado." } }
  },
  {
    id: "v105", nv: 1, bloom: "entender", tit: "Artéria azul?", onde: "Coração e pulmões",
    boato: { quem: "Colega de turma", fala: "Artéria leva sangue rico em oxigênio e veia leva sangue pobre. Sempre." },
    aposta: { q: "A artéria pulmonar leva sangue...", ops: ["Rico em oxigênio, como toda artéria do corpo", "Pobre em oxigênio, do coração para os pulmões", "Dos pulmões para o coração"], certa: 1 },
    cena: { tit: "Circulação pulmonar", painel: [["Ventrículo direito", "ok", "manda pela artéria pulmonar"], ["Pulmões", "ok", "pega O₂, solta CO₂"], ["Átrio esquerdo", "ok", "recebe pelas veias pulmonares"]] },
    inv: { tipo: "pares", regra: "Artéria é o vaso que sai do coração; veia é o vaso que chega ao coração. O nome não depende de quanto oxigênio o sangue leva.",
      pistas: ["O ventrículo direito manda sangue pobre em oxigênio pela artéria pulmonar", "A aorta é a maior artéria do corpo e sai do ventrículo esquerdo", "O coração fica no meio do peito, um pouco à esquerda"], certa: 0,
      alibis: { 1: "A aorta segue a ideia do boato: não o desmente.", 2: "A posição do coração não fala de artéria ou veia." }, lab: "Procure o caso em que artéria e oxigênio não andam juntos." },
    laudo: "O que define artéria é o sentido: sai do coração. A artéria pulmonar leva sangue pobre em oxigênio aos pulmões, e as veias pulmonares trazem sangue rico em oxigênio de volta ao átrio esquerdo.",
    virada: { q: "As veias pulmonares levam sangue...", ops: ["Rico em oxigênio, dos pulmões ao átrio esquerdo", "Pobre em oxigênio, como todas as outras veias do corpo", "Do átrio para os pulmões"], certa: 0, pq: "São veias porque chegam ao coração.", pqs: { 1: "Elas acabaram de passar pelos pulmões.", 2: "Veia chega ao coração; não sai dele." } }
  },
  {
    id: "v205", nv: 2, bloom: "aplicar", tit: "O freio que ninguém vê", onde: "Nó sinoatrial",
    boato: { quem: "Colega de treino", fala: "Em repouso o coração bate no ritmo natural dele. O nervo só entra para acelerar." },
    aposta: { q: "Se o vago for bloqueado em repouso, a frequência cardíaca...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Repouso normal", painel: [["Vago", "ok", "freando"], ["Simpático", "ok", "pouco ativo"], ["Frequência", "igual", "de repouso"]] },
    cena: { tit: "Vago bloqueado", painel: [["Vago", "cai", "sem efeito"], ["Simpático", "ok", "pouco ativo"], ["Frequência", "sobe"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Bloquear o vago com atropina e ver o que acontece com a frequência", "Medir a frequência durante uma corrida bem forte, do início ao fim", "Medir a pressão no braço"], certa: 0, pqs: { 1: "Na corrida várias coisas mudam ao mesmo tempo.", 2: "A pressão não mostra quem comanda o ritmo." } },
      mudanca: "Tirar o vago", resultado: "A frequência sobe. Isso mostra que, em repouso, o vago está freando o nó sinoatrial o tempo todo. Tirando o vago e o simpático, aparece a frequência própria do coração.",
      leituras: [["Efeito do vago", "cai"], ["Frequência cardíaca", "sobe"], ["Simpático", "igual"]], lab: "Se tirar o freio muda a velocidade, o freio estava apertado?" },
    selo: { ops: ["Em repouso, o vago freia o nó sinoatrial", "O ventrículo esquerdo manda o sangue pela aorta", "As veias guardam a maior parte do sangue"], certa: 0 },
    laudo: "O nó sinoatrial dispara sozinho, mas em repouso o vago o mantém freado. O bloqueio com atropina tira o vago e o propranolol tira o simpático: sem os dois, aparece a frequência intrínseca do coração.",
    virada: { q: "No primeiro segundo de uma corrida, a frequência sobe porque...", ops: ["O freio do vago é solto", "O coração cresce de tamanho nos primeiros passos da corrida", "O sangue fica mais fino"], certa: 0, pq: "Soltar o vago é a resposta mais rápida; o simpático entra depois.", pqs: { 1: "O tamanho do coração não muda em um segundo.", 2: "A viscosidade não muda em um segundo." } }
  },
  {
    id: "v305", nv: 3, bloom: "analisar", tit: "O rim que segura a pressão", onde: "Rim, vasos e suprarrenal",
    boato: { quem: "Colega de turma", fala: "Pressão é assunto do coração. O rim não entra nessa história." },
    aposta: { q: "Quando a pressão cai, o rim libera...", ops: ["Renina", "Insulina, em resposta à queda de pressão", "Bile"], certa: 0 },
    cena: { tit: "Renina, angiotensina, aldosterona", painel: [["Pressão ou sódio", "cai"], ["Renina", "sobe"], ["Angiotensina II", "sobe", "contrai os vasos"], ["Aldosterona", "sobe", "segura sódio e água"]] },
    inv: { tipo: "cadeia", elos: ["A pressão ou o sódio caem", "O rim libera renina", "Forma-se a angiotensina I, que a ECA transforma em angiotensina II", "A angiotensina II contrai os vasos e faz liberar aldosterona", "O rim segura sódio e água, e a pressão sobe"],
      falsos: ["O coração libera renina", "A angiotensina II relaxa os vasos"], pqf: ["Quem libera renina é o rim.", "Ela é um dos vasoconstritores mais fortes."], lab: "Quem sente a queda, qual enzima faz a troca e o que a angiotensina II faz?" },
    selo: { ops: ["A ECA forma a angiotensina II", "O nó sinoatrial é o marca-passo do coração", "A veia é um vaso de capacitância"], certa: 0 },
    laudo: "O rim sente a queda de pressão ou de sódio e libera renina. Daí nasce a angiotensina II, que contrai os vasos e faz liberar aldosterona. Com mais sódio e água retidos, o volume e a pressão sobem. No longo prazo, quem acerta a pressão é o rim.",
    virada: { q: "Um remédio que bloqueia a ECA faz a pressão...", ops: ["Cair: forma-se menos angiotensina II", "Subir, porque sobra mais renina circulando no sangue", "Ficar igual"], certa: 0, pq: "Menos angiotensina II, menos vasoconstrição e menos aldosterona.", pqs: { 1: "A renina sozinha não contrai os vasos.", 2: "O sistema inteiro depende da angiotensina II." } }
  },
  {
    id: "v405", nv: 4, bloom: "avaliar", tit: "O que mexeu no volume da batida?", onde: "Ventrículo esquerdo",
    boato: { quem: "Colega de treino", fala: "O volume que o coração manda por batida só depende de quanto sangue chega." },
    dado: "Chega a mesma quantidade de sangue ao ventrículo e a frequência é a mesma. Mesmo assim, o volume ejetado caiu. A pressão na aorta está bem mais alta do que antes.",
    aposta: { q: "O que fez o volume por batida cair?" },
    cena: { tit: "O que muda o volume sistólico", painel: [["Pré-carga", "ok", "quanto enche"], ["Contratilidade", "ok", "força a um mesmo enchimento"], ["Pós-carga", "ok", "pressão a vencer"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Pré-carga: quanto o ventrículo enche antes de contrair", "Contratilidade: a força para um mesmo enchimento", "Pós-carga: a pressão que o ventrículo precisa vencer"], culpado: 2,
      pistas: ["O enchimento do ventrículo não mudou", "Não houve mudança no simpático nem na adrenalina", "O exame foi feito à tarde"], ruido: 2, alibi: { 0: 0, 1: 1 },
      porque: { 0: "Com o mesmo enchimento, a pré-carga é a mesma.", 1: "Sem mudança no simpático, a contratilidade é a mesma." }, lab: "Enchimento igual, força igual. O que sobrou?" },
    laudo: "Foi a pós-carga. Com a pressão na aorta mais alta, o ventrículo gasta mais para abrir a valva aórtica e ejeta menos. O volume por batida depende de três coisas: quanto enche, com que força contrai e contra que pressão ejeta.",
    virada: { q: "No treino aeróbio de meses, o volume por batida sobe principalmente porque...", ops: ["O ventrículo fica maior e mais complacente, e enche mais", "A pressão na aorta fica cada vez mais alta em repouso", "O coração perde músculo"], certa: 0, pq: "Mais enchimento, mais volume ejetado.", pqs: { 1: "Pós-carga alta reduz o volume ejetado.", 2: "O coração treinado não perde músculo." } }
  },
  {
    id: "v505", nv: 5, bloom: "avaliar", tit: "O remédio que veio da jararaca", onde: "Da pressão à enzima", sentido: "inv",
    boato: { quem: "Vizinho", fala: "Se baixou a pressão sem mexer no pulso nem no xixi, é calmante." },
    dado: "Ele começou um comprimido para a pressão alta. A pressão baixou. O pulso de repouso não mudou e ele não passou a urinar muito mais. No exame, há menos angiotensina II no sangue.",
    aposta: { q: "Onde esse remédio age?", ops: ["No nó sinoatrial, deixando o coração mais lento", "Na ECA, a enzima que forma a angiotensina II", "No cérebro"], certa: 1 },
    cena: { tit: "Com o inibidor da ECA", painel: [["ECA", "cai", "bloqueada"], ["Angiotensina II", "cai"], ["Vasos", "ok", "relaxam"], ["Pressão arterial", "cai"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Vasos", "Sangue", "Alvo"], elos: ["A pressão medida baixou", "O pulso de repouso não mudou", "Os vasos ficam menos contraídos", "Forma-se menos angiotensina II", "O remédio bloqueia a ECA"],
      falsos: ["O remédio freou o nó sinoatrial", "O remédio aumentou a renina e por isso a pressão caiu"], pqf: ["O pulso não mudou.", "Renina sem angiotensina II não contrai os vasos."], lab: "O pulso é o mesmo. Então a pressão caiu por outro caminho. Quem contrai os vasos nessa história?" },
    selo: { ops: ["A angiotensina II contrai os vasos e faz liberar aldosterona", "A pressão cai mais nas arteríolas", "O barorreceptor avisa o bulbo quando a pressão muda"], certa: 0 },
    laudo: "O remédio bloqueia a ECA, a enzima que forma a angiotensina II. Com menos angiotensina II, os vasos relaxam e sai menos aldosterona: a pressão cai sem frear o coração. O primeiro remédio dessa família, o captopril, nasceu do estudo do veneno da jararaca.",
    virada: { q: "Com menos aldosterona, o rim passa a...", ops: ["Segurar menos sódio e água", "Segurar mais sódio e mais água do que segurava antes", "Parar de filtrar"], certa: 0, pq: "A aldosterona é quem manda o rim segurar sódio.", pqs: { 1: "Isso aconteceria com mais aldosterona.", 2: "A filtração continua." } }
  }
];
