/* Dedução Fisiológica · Reflexos e comando do movimento · banco de casos */
window.JOGO = { chave: "deducao-fisio-controle-v1", titulo: "Reflexos e comando do movimento", proxima: "por que o osso é um banco de cálcio?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["Reflexo ou vontade?", "Prever e corrigir", "O caminho do comando", "Quem falhou?", "Da vida real ao comando"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "O circuito do reflexo patelar fica na medula espinal.",
  "O fuso muscular mede o comprimento do músculo.",
  "O órgão tendinoso de Golgi mede a tensão.",
  "A maioria das fibras do comando motor cruza de lado no bulbo.",
  "Quem fala com o músculo é o motoneurônio α.",
  "A raiz ventral leva a saída motora da medula.",
  "A raiz dorsal traz a entrada sensitiva.",
  "O cerebelo compara o movimento previsto com o realizado.",
  "Os núcleos da base ajudam a escolher e a iniciar o movimento."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "n101", nv: 1, bloom: "entender", tit: "O martelinho no joelho", onde: "Consultório",
    boato: { quem: "Colega de turma", fala: "A perna chuta porque a pessoa decide chutar." },
    aposta: { q: "No reflexo patelar, de onde sai a ordem de contrair?", ops: ["Do córtex motor, depois de a pessoa pensar no chute", "Da medula espinal", "Do próprio tendão"], certa: 1 },
    cena: { tit: "Reflexo patelar", painel: [["Fuso do quadríceps", "sobe", "estirado"], ["Medula", "ok", "responde"], ["Quadríceps", "sobe", "contrai"]] },
    inv: {
      tipo: "pares", regra: "No reflexo de estiramento, o fuso avisa a medula, e a medula ativa direto o neurônio motor do mesmo músculo.",
      pistas: ["O martelo de borracha usado no exame tem a ponta em forma de triângulo", "A perna chuta mesmo com a pessoa distraída, sem querer chutar", "O quadríceps é um dos maiores músculos do corpo"], certa: 1,
      alibis: { 0: "O formato do martelo não diz quem deu a ordem.", 2: "Tamanho do músculo não diz quem deu a ordem." },
      lab: "Se fosse decisão, precisaria de atenção. Qual pista mostra que não precisa?"
    },
    laudo: "O reflexo patelar é resolvido na medula: o fuso percebe o estiramento, o neurônio sensitivo leva o aviso e o neurônio motor do mesmo músculo responde. A pessoa só percebe depois.",
    virada: { q: "A mão sai da panela quente antes de doer. Onde esse reflexo se resolve?", ops: ["Na medula", "No córtex, depois que a dor é sentida e avaliada", "No músculo"], certa: 0, pq: "É o reflexo de retirada: a medula responde antes da percepção.", pqs: { 1: "Se esperasse a dor, queimaria mais.", 2: "O músculo executa: não decide." } }
  },
  {
    id: "n102", nv: 1, bloom: "entender", tit: "Dois sensores", onde: "Músculo e tendão",
    boato: { quem: "Colega de treino", fala: "Sensor de músculo é tudo igual: avisa que mexeu." },
    aposta: { q: "Quem mede a tensão que o músculo está fazendo?", ops: ["O fuso muscular", "O órgão tendinoso de Golgi", "A placa motora"], certa: 1 },
    cena: { tit: "Um mede comprimento, o outro mede tensão", painel: [["Fuso muscular", "ok", "no ventre: comprimento"], ["Golgi", "ok", "junto ao tendão: tensão"]] },
    inv: {
      tipo: "pares", regra: "O fuso fica no ventre do músculo e mede comprimento. O Golgi fica na junção do músculo com o tendão e mede tensão.",
      pistas: ["O sensor é pequeno demais para ser visto sem microscópio", "O sensor que disparou fica na junção do músculo com o tendão", "O músculo testado foi o bíceps"], certa: 1,
      alibis: { 0: "Os dois sensores são pequenos.", 2: "Os dois existem no bíceps." },
      lab: "A regra separa os dois pelo lugar. Qual pista fala de lugar?"
    },
    laudo: "São dois sensores. O fuso, no ventre do músculo e em paralelo com as fibras, avisa quanto e com que velocidade o músculo estica. O Golgi, na junção com o tendão e em série, avisa a tensão. Juntos, são a base da propriocepção.",
    virada: { q: "Quem avisa com que velocidade o músculo está sendo esticado?", ops: ["O fuso muscular", "O órgão tendinoso de Golgi, que fica em série", "O tendão"], certa: 0, pq: "Comprimento e velocidade de estiramento são com o fuso.", pqs: { 1: "O Golgi mede tensão.", 2: "O tendão transmite força: quem sente é o sensor." } }
  },
  {
    id: "n103", nv: 1, bloom: "entender", tit: "Lado trocado", onde: "Do córtex à medula",
    boato: { quem: "Primo", fala: "O lado direito do cérebro manda no lado direito do corpo." },
    aposta: { q: "Onde a maior parte do comando motor cruza de lado?", ops: ["Na medula, bem na altura de cada músculo", "No bulbo", "Não cruza"], certa: 1 },
    cena: { tit: "O comando desce e cruza", painel: [["Córtex motor esquerdo", "ok", "envia"], ["Bulbo", "ok", "cruza"], ["Lado direito do corpo", "ok", "executa"]] },
    inv: {
      tipo: "pares", regra: "A maioria das fibras que descem do córtex motor cruza de lado no bulbo.",
      pistas: ["Braço e face costumam ser as partes mais afetadas num AVC", "Uma lesão no córtex motor esquerdo deixou fraco o braço direito", "O cérebro tem dois hemisférios parecidos"], certa: 1,
      alibis: { 0: "Isso diz quais partes, não de que lado.", 2: "Ter dois lados não diz quem manda em quê." },
      lab: "Qual pista mostra um lado do cérebro e o outro lado do corpo?"
    },
    laudo: "O comando motor cruza: a maioria das fibras passa para o outro lado no bulbo, na decussação das pirâmides. Por isso o lado esquerdo do cérebro comanda o lado direito do corpo.",
    virada: { q: "No mapa do córtex motor, quem ocupa mais espaço?", ops: ["Mãos e boca", "Costas e coxas, porque são as maiores partes do corpo", "Os pés"], certa: 0, pq: "O espaço acompanha a precisão do movimento, não o tamanho.", pqs: { 1: "Tamanho do corpo não é tamanho no mapa.", 2: "Os pés têm menos controle fino que as mãos." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "n201", nv: 2, bloom: "aplicar", tit: "Reflexo não é reação", onde: "Bloco de largada",
    boato: { quem: "Colega de atletismo", fala: "Sair no tiro é reflexo, igual ao do martelinho." },
    aposta: { q: "Com treino e atenção, o tempo de reação na largada...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Batida no tendão", painel: [["Decisão", "para", "não há"], ["Circuito", "ok", "na medula"], ["Tempo", "ok", "curto"]] },
    cena: { tit: "Tiro de largada", painel: [["Decisão", "ok", "voluntária"], ["Caminho do sinal", "sobe", "passa pelo encéfalo"], ["Tempo", "sobe", "mais longo"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir o tempo até a resposta no reflexo e na largada, na mesma pessoa", "Medir a força do chute no reflexo em duas pessoas de idades diferentes", "Medir a velocidade final nos 100 metros"], certa: 0, pqs: { 1: "Força do chute não é tempo de resposta.", 2: "Velocidade final não mostra como a largada começa." } },
      mudanca: "Trocar a batida pelo tiro",
      resultado: "No reflexo, o circuito está na medula e não há decisão. Na largada, o som é ouvido, o encéfalo decide e só então o comando desce. O caminho é mais longo, e o tempo também.",
      leituras: [["Decisão voluntária", "entra"], ["Caminho do sinal", "mais longo"], ["Tempo até responder", "sobe"]],
      lab: "Em qual dos dois alguém decide alguma coisa?"
    },
    selo: { ops: ["A resposta voluntária passa pelo encéfalo antes de chegar ao músculo", "O reflexo fotomotor tem circuito no tronco encefálico", "O reflexo de preensão do bebê some em poucos meses"], certa: 0 },
    laudo: "Reflexo e reação são coisas diferentes. O reflexo patelar é um circuito da medula, automático. O tempo de reação é o intervalo entre um sinal e o começo de uma resposta voluntária, e muda com atenção, prática e antecipação.",
    virada: { q: "E o reflexo da medula, pode mudar com o treino?", ops: ["Pode: as vias que descem do encéfalo modulam o reflexo", "Não pode: reflexo é um circuito fixo, igual a vida toda", "Só no bebê"], certa: 0, pq: "A resposta é automática, mas pode ser modulada pela tarefa e pelo treino.", pqs: { 1: "Automático não quer dizer imutável.", 2: "A modulação existe no adulto." } }
  },
  {
    id: "n202", nv: 2, bloom: "aplicar", tit: "A caixa vazia", onde: "Depósito",
    boato: { quem: "Colega de turma", fala: "A força a gente só ajusta depois de sentir o peso." },
    aposta: { q: "A caixa parecia cheia de livros e estava vazia. O braço sobe...", ops: ["Rápido demais", "Devagar demais", "No ritmo certo"], certa: 0 },
    cenaAntes: { tit: "Caixa cheia, como previsto", painel: [["Força planejada", "sobe"], ["Peso real", "sobe"], ["Movimento", "ok"]] },
    cena: { tit: "Caixa vazia", painel: [["Força planejada", "sobe", "alta"], ["Peso real", "cai"], ["Movimento", "sobe", "dispara"], ["Correção", "ok", "pelos sensores"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Levantar a mesma caixa vazia duas vezes e comparar as tentativas", "Levantar duas caixas diferentes, uma vez cada, de olhos fechados", "Pesar a caixa numa balança"], certa: 0, pqs: { 1: "Sem ver a caixa, não há previsão para testar.", 2: "A balança mede a caixa, não o plano do cérebro." } },
      mudanca: "Esvaziar a caixa sem avisar",
      resultado: "O cérebro planeja a força antes, pelo que vê. Com a caixa vazia, a força sobra e o braço dispara. Os sensores avisam e o gesto é corrigido. Na segunda vez, a força já sai menor.",
      leituras: [["Força planejada", "alta"], ["Peso real", "cai"], ["Velocidade do braço", "sobe"]],
      lab: "Se a força só viesse depois de sentir o peso, o braço dispararia?"
    },
    selo: { ops: ["O cérebro planeja a força antes de o movimento começar", "Fusos e Golgi informam a medula e o encéfalo o tempo todo", "As áreas pré-motoras preparam o movimento"], certa: 0 },
    laudo: "O movimento começa com uma previsão: o cérebro calcula a força antes de sentir o peso. Depois os sensores devolvem a informação e o gesto é corrigido. Na tentativa seguinte, a previsão já vem atualizada.",
    virada: { q: "Na escada rolante parada, você 'tropeça' mesmo sabendo. Por quê?", ops: ["O cérebro já tinha ajustado o corpo para o degrau que mexe", "Os músculos da perna ficam fracos quando a escada para", "O degrau é mais alto"], certa: 0, pq: "O ajuste foi feito antes de pisar, pela experiência.", pqs: { 1: "A força é a mesma: o plano é que estava errado.", 2: "O degrau é o de sempre." } }
  },
  {
    id: "n203", nv: 2, bloom: "aplicar", tit: "A panturrilha que sai antes", onde: "De pé",
    boato: { quem: "Colega do vôlei", fala: "Primeiro o braço mexe. Depois o corpo se equilibra." },
    aposta: { q: "De pé, você levanta o braço rápido à frente. A panturrilha contrai...", ops: ["Um instante antes do braço", "Bem depois do braço", "Não contrai"], certa: 0 },
    cenaAntes: { tit: "Parado", painel: [["Músculos da postura", "igual"], ["Equilíbrio", "ok"]] },
    cena: { tit: "Levantando o braço", painel: [["Panturrilha e costas", "sobe", "um instante antes"], ["Braço", "sobe", "depois"], ["Equilíbrio", "ok", "mantido"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Registrar quando a panturrilha começa e quando o braço começa", "Registrar só a altura a que o braço chega no fim do movimento", "Medir a força máxima da panturrilha"], certa: 0, pqs: { 1: "A altura do braço não mostra quem começou antes.", 2: "Força máxima não mostra a ordem das contrações." } },
      mudanca: "Levantar o braço rápido",
      resultado: "Panturrilha e costas contraem um instante antes do braço. É o ajuste postural antecipatório: o corpo se prepara para o desequilíbrio que o próprio gesto vai causar.",
      leituras: [["Panturrilha e costas", "antes"], ["Braço", "depois"], ["Equilíbrio", "mantido"]],
      lab: "Se o corpo só reagisse depois, você balançaria primeiro."
    },
    selo: { ops: ["O controle postural prepara o corpo antes de o gesto começar", "O labirinto detecta aceleração e posição da cabeça", "O giro do cíngulo liga a emoção ao plano motor"], certa: 0 },
    laudo: "A postura se ajusta antes e durante o movimento. Antes, por antecipação: o corpo se prepara. Durante, por correção: os sensores avisam e os músculos respondem.",
    virada: { q: "O pé de apoio escorrega no meio do chute. A correção usa informação...", ops: ["Do labirinto e dos proprioceptores", "Somente dos olhos, porque só eles percebem o chão", "De nenhum sensor"], certa: 0, pq: "Labirinto, fusos, Golgi e pele informam o desequilíbrio.", pqs: { 1: "A visão ajuda, mas não está sozinha.", 2: "Sem sensor não há correção." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "n301", nv: 3, bloom: "analisar", tit: "O arco do reflexo", onde: "Joelho e medula",
    boato: { quem: "Colega de turma", fala: "Todo movimento tem que passar pelo cérebro primeiro." },
    aposta: { q: "No reflexo patelar, quantas sinapses há entre o neurônio sensitivo e o motor?", ops: ["Uma", "Dezenas, espalhadas por várias áreas do encéfalo", "Nenhuma"], certa: 0 },
    cena: { tit: "Reflexo patelar", painel: [["Fuso", "sobe", "estirado"], ["Raiz dorsal", "ok", "entrada"], ["Medula", "ok", "uma sinapse"], ["Raiz ventral", "ok", "saída"], ["Quadríceps", "sobe", "contrai"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O martelo estica o tendão e, com ele, o quadríceps", "O fuso muscular percebe o estiramento", "O neurônio sensitivo leva o aviso à medula, pela raiz dorsal", "Na medula, ele ativa direto o neurônio motor do mesmo músculo", "O quadríceps contrai e a perna chuta"],
      falsos: ["O aviso sobe ao córtex para ser decidido", "O Golgi manda o quadríceps contrair"],
      pqf: ["O circuito do reflexo fecha na medula.", "Quem dispara o reflexo de estiramento é o fuso."],
      lab: "Quem sente o estiramento? Por onde o aviso entra? Por onde a ordem sai?"
    },
    selo: { ops: ["O ramo excitatório do reflexo patelar é monossináptico", "O quadríceps fica na face anterior da coxa", "A patela fica logo acima do tendão patelar"], certa: 0 },
    laudo: "O reflexo patelar tem cinco peças: receptor (fuso), via sensitiva (raiz dorsal), medula, via motora (raiz ventral) e músculo. A ligação direta entre o neurônio sensitivo e o motor é uma sinapse só.",
    virada: { q: "Pisou num prego: uma perna recolhe. E a outra?", ops: ["Firma, para sustentar o corpo", "Recolhe junto, e a pessoa cai sentada no chão", "Relaxa"], certa: 0, pq: "É o reflexo extensor cruzado: uma recolhe, a outra firma.", pqs: { 1: "Se as duas recolhessem, você cairia.", 2: "Ela precisa segurar o peso." } }
  },
  {
    id: "n302", nv: 3, bloom: "analisar", tit: "Do querer ao mexer", onde: "Do córtex ao músculo",
    boato: { quem: "Colega de turma", fala: "O cérebro fala direto com o músculo." },
    aposta: { q: "No fim da linha, quem fala com o músculo?", ops: ["O córtex motor", "O motoneurônio α", "O cerebelo"], certa: 1 },
    cena: { tit: "O comando desce em etapas", painel: [["Áreas pré-motoras", "ok", "preparam"], ["Córtex motor", "ok", "envia"], ["Bulbo", "ok", "cruza"], ["Motoneurônio α", "ok", "executa"]] },
    inv: {
      tipo: "cadeia",
      elos: ["As áreas pré-motoras preparam o movimento", "O córtex motor primário envia o comando", "A maioria das fibras cruza de lado no bulbo", "O comando desce pela medula até o motoneurônio α", "O axônio sai pela raiz ventral e chega ao músculo"],
      falsos: ["O cerebelo envia a ordem direto ao músculo", "O comando sai da medula pela raiz dorsal"],
      pqf: ["O cerebelo ajusta o comando: quem fala com o músculo é o motoneurônio α.", "A raiz dorsal é a entrada sensitiva: a saída motora é a ventral."],
      lab: "Preparar, enviar, cruzar, descer, sair."
    },
    selo: { ops: ["O córtex dá a intenção; o motoneurônio α executa", "O motoneurônio α fica no corno anterior da medula", "A cápsula interna é passagem das fibras que descem"], certa: 0 },
    laudo: "O comando desce em etapas: as áreas pré-motoras preparam, o córtex motor envia, as fibras cruzam no bulbo e descem pela medula até o motoneurônio α, que sai pela raiz ventral. Só ele fala com o músculo.",
    virada: { q: "Escreva seu nome com o pé na areia: a letra sai parecida com a da mão. Isso mostra que...", ops: ["O 'programa' do movimento fica no cérebro, não no músculo", "Os músculos do pé e os da mão são exatamente os mesmos", "O pé treinou escondido"], certa: 0, pq: "O mesmo plano pode ser executado por outros músculos.", pqs: { 1: "São músculos diferentes cumprindo o mesmo plano.", 2: "Ninguém treina a escrita com o pé." } }
  },
  {
    id: "n303", nv: 3, bloom: "analisar", tit: "Planejar, executar, sentir, corrigir", onde: "O ciclo do movimento",
    boato: { quem: "Colega de treino", fala: "Depois que o movimento começou, não dá mais para ajustar." },
    aposta: { q: "Quem compara o movimento planejado com o que está acontecendo?", ops: ["O fuso muscular", "O cerebelo", "O tendão"], certa: 1 },
    cena: { tit: "O ciclo", painel: [["Planejar", "ok", "córtex"], ["Executar", "ok", "motoneurônio"], ["Sentir", "ok", "fusos, Golgi, pele"], ["Corrigir", "ok", "cerebelo"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O cérebro planeja o gesto e prevê a força", "O comando desce e o músculo contrai", "Fusos, Golgi e pele devolvem informação", "O cerebelo compara o previsto com o realizado", "O comando é corrigido no meio do caminho"],
      falsos: ["O músculo corrige o gesto sozinho, sem avisar ninguém", "Os núcleos da base medem o comprimento do músculo"],
      pqf: ["A correção depende de sensores e do sistema nervoso.", "Quem mede comprimento é o fuso; os núcleos da base ajudam a escolher a ação."],
      lab: "A ordem está no título do caso."
    },
    selo: { ops: ["Os sensores devolvem informação e o movimento é corrigido no caminho", "A informação sensitiva entra na medula pela raiz dorsal", "O tálamo faz a ligação entre o cerebelo e o córtex"], certa: 0 },
    laudo: "O movimento é um ciclo: o cérebro planeja, o sistema nervoso executa, os sensores informam e o cerebelo ajuda a corrigir o tempo e a precisão. Esse ciclo, repetido, é a base da aprendizagem motora.",
    virada: { q: "Três meses treinando malabarismo. O que os exames mostraram no cérebro?", ops: ["Áreas aumentaram e, sem treino, voltaram a diminuir", "Nada: no adulto o cérebro não muda mais com o treino", "Neurônios sumiram"], certa: 0, pq: "É a plasticidade: o sistema nervoso muda com a prática.", pqs: { 1: "No adulto muda menos, mas muda.", 2: "Aprender não apaga neurônios." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "n401", nv: 4, bloom: "avaliar", tit: "A mão que passa do copo", onde: "Mesa da cozinha",
    boato: { quem: "Vizinho", fala: "Tremeu? É Parkinson. Sempre." },
    dado: "Ela tenta pegar o copo: a mão passa do alvo e treme quando chega perto dele. Ao andar, perde a coordenação.",
    aposta: { q: "Que parte do sistema motor falhou?" },
    cena: { tit: "Quem faz o quê", painel: [["Córtex motor", "ok", "envia o comando"], ["Núcleos da base", "ok", "escolhem e iniciam"], ["Motoneurônio α", "ok", "fala com o músculo"], ["Cerebelo", "cai", "corrige tempo e precisão"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Córtex motor: um lado do corpo fica fraco", "Núcleos da base: tremor com a mão parada", "Motoneurônio α: o músculo fica sem comando", "Cerebelo: erra o alvo e treme perto dele"], culpado: 3,
      pistas: ["Nenhum lado do corpo está mais fraco que o outro", "Com a mão parada no colo, não há tremor", "Os reflexos estão presentes e o músculo responde", "O copo era de vidro azul"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Lesão no córtex motor enfraquece o lado oposto.", 1: "O tremor dos núcleos da base aparece em repouso.", 2: "Sem motoneurônio, não haveria reflexo." },
      lab: "Fraqueza de um lado? Tremor parado? Reflexo presente?"
    },
    laudo: "É o cerebelo. Ele compara o movimento planejado com o que está acontecendo e corrige a precisão e o tempo. Quando falha, a pessoa erra o alvo, perde a coordenação e treme ao chegar perto dele. Nem todo tremor é igual.",
    virada: { q: "Qual estrutura o álcool atrapalha cedo?", ops: ["O cerebelo", "A placa motora, que deixa de liberar acetilcolina", "O tendão"], certa: 0, pq: "Daí o antigo teste de rua: andar em linha reta, dedo no nariz.", pqs: { 1: "A placa motora continua funcionando.", 2: "Tendão não é alvo do álcool." } }
  },
  {
    id: "n402", nv: 4, bloom: "avaliar", tit: "De olhos fechados", onde: "Sala de avaliação",
    boato: { quem: "Colega de turma", fala: "De olho fechado, ninguém sabe onde o próprio braço está." },
    dado: "De olhos fechados, ele diz certinho se o cotovelo foi dobrado ou esticado pelo avaliador, e se foi rápido ou devagar.",
    aposta: { q: "Que sensor deu essa informação?" },
    cena: { tit: "Sensores do movimento", painel: [["Golgi", "ok", "tensão"], ["Pele", "ok", "toque e pressão"], ["Labirinto", "ok", "cabeça"], ["Fuso muscular", "sobe", "comprimento e velocidade"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Órgão tendinoso de Golgi: mede tensão", "Receptores da pele: toque e pressão", "Labirinto: posição e aceleração da cabeça", "Fuso muscular: comprimento e velocidade"], culpado: 3,
      pistas: ["O braço estava relaxado: ele não fazia força nenhuma", "A pele daquele braço estava anestesiada", "A cabeça ficou parada e apoiada o tempo todo", "A sala estava em silêncio"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Sem força, quase não há tensão para o Golgi medir.", 1: "Pele anestesiada não informa.", 2: "O labirinto só fala da cabeça." },
      lab: "Havia tensão? A pele sentia? A cabeça mexeu?"
    },
    laudo: "Foi o fuso muscular: ele mede quanto e com que velocidade o músculo estica. Com os outros sensores, forma a propriocepção, a percepção da posição e do movimento do próprio corpo, mesmo sem olhar.",
    virada: { q: "Saber onde o corpo está, sem olhar, tem nome:", ops: ["Propriocepção", "Reflexo de retirada, o mesmo da panela quente", "Plasticidade"], certa: 0, pq: "É a informação que vem de fusos, Golgi, articulações e pele.", pqs: { 1: "Retirada é uma resposta, não uma percepção.", 2: "Plasticidade é mudança do sistema nervoso com a experiência." } }
  },
  {
    id: "n403", nv: 4, bloom: "avaliar", tit: "Sente, mas não mexe", onde: "Raízes da medula",
    boato: { quem: "Colega de turma", fala: "Nervo é nervo: se a perna sente, a perna mexe." },
    dado: "Depois de uma lesão perto da coluna, ele sente o toque e a posição da perna, mas um músculo dela não contrai.",
    aposta: { q: "Onde está a lesão?" },
    cena: { tit: "Entrada e saída da medula", painel: [["Raiz dorsal", "ok", "entrada sensitiva"], ["Raiz ventral", "cai", "saída motora"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Raiz dorsal: a entrada sensitiva", "Córtex motor: comando de todo um lado", "Cerebelo: tempo e precisão", "Raiz ventral: a saída motora"], culpado: 3,
      pistas: ["Ele sente o toque e a posição daquela perna", "Braço e face do mesmo lado estão normais", "Não há erro de alvo: o músculo simplesmente não contrai", "A lesão aconteceu numa terça-feira"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Se sente, a entrada sensitiva funciona.", 1: "Lesão no córtex costuma pegar braço e face.", 2: "Cerebelo falho descoordena: não desliga o músculo." },
      lab: "O que entra pela medula e o que sai dela usam portas diferentes."
    },
    laudo: "A medula tem duas portas. Pela raiz dorsal entra a informação sensitiva. Pela raiz ventral sai o axônio do motoneurônio α, que vai até o músculo. Com a ventral lesada, a perna sente e o músculo não recebe a ordem.",
    virada: { q: "Onde fica o corpo do motoneurônio α?", ops: ["No corno anterior da medula", "Dentro do músculo, colado à placa motora", "No córtex"], certa: 0, pq: "De lá o axônio sai pela raiz ventral.", pqs: { 1: "No músculo chega só o fim do axônio.", 2: "No córtex nasce o comando que desce até ele." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "n501", nv: 5, bloom: "avaliar", tit: "As pernas que soltaram", onde: "Vida real", sentido: "inv",
    boato: { quem: "Acompanhante", fala: "Perna dura depois da lesão é músculo forte demais." },
    dado: "Meses depois de uma lesão na medula, as pernas dele ficaram duras e os reflexos, exagerados. Com baclofeno, a rigidez diminui e a fisioterapia rende mais.",
    aposta: { q: "Onde esse remédio age?", ops: ["No músculo, segurando o cálcio dentro do retículo", "Na medula, reforçando a inibição", "No osso"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Inibição na medula", "sobe"], ["Disparo do motoneurônio α", "cai"], ["Reflexo de estiramento", "cai", "menos exagerado"], ["Rigidez", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Músculo", "Medula", "Medula", "Alvo"],
      elos: ["As pernas ficam menos duras", "O reflexo de estiramento fica menos exagerado", "O motoneurônio α dispara menos", "A inibição nos circuitos da medula aumenta", "O baclofeno ativa receptores GABA-B"],
      falsos: ["O remédio conserta a lesão da medula", "O remédio bloqueia a placa motora"],
      pqf: ["Ele reduz a espasticidade: não refaz as vias lesadas.", "A placa motora segue funcionando: o alvo está na medula."],
      lab: "O músculo está duro porque recebe ordem demais. De onde vem a ordem?"
    },
    selo: { ops: ["Sem o controle que desce do encéfalo, alguns reflexos ficam exagerados", "Os interneurônios da medula podem excitar ou inibir", "O reflexo extensor cruzado firma a outra perna"], certa: 0 },
    laudo: "A lesão medular altera o controle que desce do encéfalo sobre os circuitos da medula. Com o tempo, alguns reflexos ficam exagerados: é a espasticidade. O baclofeno atua em receptores GABA-B e pode reduzi-la.",
    virada: { q: "O dantroleno também relaxa o músculo. Onde ele age?", ops: ["No músculo, fechando o canal de cálcio do retículo", "Na medula, no mesmo receptor em que o baclofeno atua", "No córtex"], certa: 0, pq: "Mesmo efeito na vida real, alvos diferentes.", pqs: { 1: "O alvo do dantroleno é dentro da fibra muscular.", 2: "Ele não age no comando." } }
  },
  {
    id: "n502", nv: 5, bloom: "avaliar", tit: "O braço que caiu", onde: "Vida real", sentido: "inv",
    boato: { quem: "Vizinha", fala: "Braço fraco de repente é nervo pinçado no ombro." },
    dado: "De repente, o braço direito e o lado direito da face dele ficam fracos. A fala enrola.",
    aposta: { q: "Onde procurar a lesão?", ops: ["No córtex motor direito, do mesmo lado do braço fraco", "No córtex motor esquerdo", "No nervo do braço"], certa: 1 },
    cena: { tit: "AVC no córtex motor esquerdo", painel: [["Sangue no córtex esquerdo", "cai"], ["Comando que desce", "cai"], ["Braço e face à direita", "cai", "fracos"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Músculo", "Medula", "Bulbo", "Alvo"],
      elos: ["Braço e face do lado direito ficam fracos", "Os músculos desse lado recebem menos comando", "Os motoneurônios do lado direito ficam sem a ordem que desce", "O comando que desce cruza de lado no bulbo", "Faltou sangue no córtex motor esquerdo"],
      falsos: ["O músculo do braço adoeceu", "A lesão está no cerebelo"],
      pqf: ["O músculo está inteiro: falta o comando.", "Cerebelo lesado descoordena: não paralisa um lado."],
      lab: "Comece pelo lado fraco e suba. Em algum ponto o caminho troca de lado."
    },
    selo: { ops: ["Braço e face ficam na área da artéria cerebral média, a mais atingida", "Mãos e boca ocupam muito espaço no córtex motor", "O cerebelo ajusta o tempo e a precisão do movimento"], certa: 0 },
    laudo: "É o quadro do AVC no córtex motor ou no caminho que desce dele: o lado oposto do corpo fica fraco ou paralisado, porque o comando cruza no bulbo. Fraqueza súbita de um lado é emergência: o atendimento é imediato.",
    virada: { q: "Por que a fisioterapia começa cedo depois de um AVC?", ops: ["Com treino repetido, áreas vizinhas assumem parte da função", "Porque os neurônios que morreram voltam a nascer no mesmo lugar", "Para o braço não encurtar"], certa: 0, pq: "É a plasticidade trabalhando.", pqs: { 1: "A função volta por reorganização, não por reposição.", 2: "O ganho principal é no sistema nervoso." } }
  },
  {
    id: "n503", nv: 5, bloom: "avaliar", tit: "O lábio dormente", onde: "Vida real", sentido: "inv",
    boato: { quem: "Irmão", fala: "Anestesia de dentista desliga o cérebro naquela parte." },
    dado: "Depois da anestesia do dentista, com lidocaína, o lábio fica dormente e meio caído por algumas horas. Depois volta ao normal.", dado_lic: "Um aluno volta do dentista para a aula. Depois da anestesia, com lidocaína, o lábio fica dormente e meio caído por algumas horas. Depois volta ao normal.",
    aposta: { q: "Onde esse anestésico age?", ops: ["No cérebro, que para de receber qualquer tipo de sinal", "No nervo, perto de onde foi aplicado", "No dente"], certa: 1 },
    cena: { tit: "Com o anestésico", painel: [["Canais de sódio do nervo", "para", "bloqueados"], ["Potencial de ação", "para", "não passa"], ["Dor", "cai"], ["Movimento do lábio", "cai", "por um tempo"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Nervo", "Nervo", "Alvo"],
      elos: ["O lábio fica dormente e meio caído por algumas horas", "O sinal não passa: nem o da dor, nem o do comando", "O potencial de ação não se forma naquele trecho do nervo", "A lidocaína trava os canais de sódio do nervo"],
      falsos: ["O anestésico apaga a área do córtex", "O anestésico destrói o nervo"],
      pqf: ["Ele age onde foi aplicado, no nervo.", "O efeito passa: o nervo volta a conduzir."],
      lab: "Dormente e caído: sensação e comando pararam juntos. O que os dois têm em comum?"
    },
    selo: { ops: ["Sem entrada de sódio, o nervo não dispara o potencial de ação", "O nervo periférico leva fibras sensitivas e motoras", "A acetilcolina é o transmissor da placa motora"], certa: 0 },
    laudo: "O anestésico local bloqueia os canais de sódio do nervo. Sem entrada de sódio não há potencial de ação, e o sinal não passa por aquele trecho. Some a dor e, se o nervo levar fibras motoras, o comando também não chega: o lábio fica dormente e caído até o efeito passar.",
    virada: { q: "Com o lábio anestesiado, o córtex motor ainda envia o comando de sorrir?", ops: ["Sim: o comando sai, mas para no trecho bloqueado", "Não: o córtex para de enviar enquanto durar a anestesia", "Só dormindo"], certa: 0, pq: "O bloqueio é no caminho, não na origem.", pqs: { 1: "O córtex não foi anestesiado.", 2: "O comando existe acordado." } }
  },
  {
    id: "n104", nv: 1, bloom: "entender", tit: "Pisou no prego", onde: "As duas pernas",
    boato: { quem: "Primo", fala: "Pisou em algo que fura, a perna sobe e pronto. A outra perna não tem nada com isso." },
    aposta: { q: "Quando um pé pisa no prego e sobe, a outra perna...", ops: ["Relaxa junto", "Estende e segura o corpo", "Fica do jeito que estava"], certa: 1 },
    cena: { tit: "Retirada e extensão cruzada", painel: [["Perna que doeu", "sobe", "flexiona"], ["Perna do outro lado", "ok", "estende"], ["Equilíbrio", "ok", "mantido"]] },
    inv: { tipo: "pares", regra: "No reflexo de retirada, o membro que dói flexiona e o membro do outro lado estende para sustentar o corpo.",
      pistas: ["A outra perna ficou mais firme no chão no mesmo instante", "O pé que pisou no prego subiu antes de a pessoa sentir a dor", "O prego estava enferrujado"], certa: 0,
      alibis: { 1: "Subir rápido mostra a retirada, não o que a outra perna fez.", 2: "A ferrugem não muda o caminho do reflexo." }, lab: "A regra fala de dois membros. Qual pista fala do outro lado?" },
    laudo: "O mesmo sinal de dor entra na medula e faz duas coisas: flexiona a perna que doeu e, cruzando para o outro lado, estende a outra. Sem a extensão cruzada, a pessoa cairia.",
    virada: { q: "Se a mão encosta na panela quente, o braço do outro lado precisa estender?", ops: ["Não: ele não está sustentando o peso do corpo", "Sim, sempre, e com a mesma força que a perna faria no chão", "Sim, senão o braço queimado não sobe"], certa: 0, pq: "A extensão cruzada importa onde há apoio do corpo.", pqs: { 1: "No braço não há peso para sustentar.", 2: "A retirada não depende do outro braço." } }
  },
  {
    id: "n204", nv: 2, bloom: "aplicar", tit: "Para um puxar, o outro solta", onde: "Cotovelo",
    boato: { quem: "Colega de academia", fala: "Para dobrar o cotovelo é só ligar o bíceps. O tríceps nem fica sabendo." },
    aposta: { q: "Enquanto o bíceps contrai, a atividade do tríceps...", ops: ["Cai", "Sobe junto", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Braço parado", painel: [["Bíceps", "igual"], ["Tríceps", "igual"], ["Cotovelo", "igual"]] },
    cena: { tit: "Dobrando o cotovelo", painel: [["Bíceps", "sobe", "contrai"], ["Tríceps", "cai", "é freado"], ["Cotovelo", "ok", "dobra solto"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Registrar a atividade do tríceps enquanto o bíceps contrai", "Medir a força máxima do bíceps em um aparelho, três vezes seguidas", "Medir o tamanho do braço com a fita métrica"], certa: 0, pqs: { 1: "A força do bíceps não mostra o que o tríceps fez.", 2: "O tamanho do braço não mostra atividade." } },
      mudanca: "Contrair o bíceps", resultado: "O mesmo sinal que ativa o bíceps passa por um interneurônio inibitório e freia o neurônio motor do tríceps. O cotovelo dobra sem briga.",
      leituras: [["Atividade do bíceps", "sobe"], ["Atividade do tríceps", "cai"], ["Resistência ao movimento", "cai"]], lab: "Agonista e antagonista. Se os dois puxassem juntos, o que aconteceria?" },
    selo: { ops: ["Um interneurônio inibitório freia o músculo antagonista", "O fuso muscular avisa quando o músculo é esticado", "O neurônio motor sai da medula pela raiz da frente, a ventral"], certa: 0 },
    laudo: "É a inibição recíproca. Quando um músculo é ativado, a medula freia o antagonista por um interneurônio inibitório. Sem isso, os dois puxariam ao mesmo tempo e o movimento sairia duro.",
    virada: { q: "Para segurar o cotovelo firme, sem deixar ninguém mexer, o sistema nervoso...", ops: ["Ativa bíceps e tríceps juntos, de propósito", "Desliga os dois músculos e deixa a articulação por conta do osso", "Ativa só o tríceps"], certa: 0, pq: "É a coativação: os dois contraem para travar a articulação.", pqs: { 1: "Sem músculo ativo, o cotovelo fica solto.", 2: "Só o tríceps estenderia o cotovelo." } }
  },
  {
    id: "n304", nv: 3, bloom: "analisar", tit: "O freio do tendão", onde: "Tendão e medula",
    boato: { quem: "Colega de treino", fala: "Quanto mais tensão no tendão, mais o músculo contrai. Não existe freio." },
    aposta: { q: "Quando a tensão no tendão sobe demais, o músculo dele tende a...", ops: ["Contrair ainda mais", "Relaxar", "Ficar igual"], certa: 1 },
    cena: { tit: "Tensão alta no tendão", painel: [["Órgão tendinoso de Golgi", "sobe", "dispara"], ["Interneurônio inibitório", "sobe"], ["Neurônio motor do músculo", "cai"], ["Tensão", "cai"]] },
    inv: { tipo: "cadeia", elos: ["A tensão no tendão sobe muito", "O órgão tendinoso de Golgi dispara", "O sinal chega à medula pela fibra sensitiva", "Um interneurônio inibitório freia o neurônio motor do mesmo músculo", "O músculo relaxa e a tensão cai"],
      falsos: ["O fuso muscular manda o músculo contrair mais", "O cérebro precisa decidir antes"], pqf: ["O fuso responde ao estiramento, não à tensão do tendão.", "É reflexo: resolve na medula."], lab: "Quem mede tensão fica no tendão. Para onde ele manda o aviso?" },
    selo: { ops: ["O órgão tendinoso mede tensão; o fuso mede estiramento", "O reflexo patelar tem uma sinapse só", "A substância cinzenta fica no centro da medula, em forma de H"], certa: 0 },
    laudo: "O órgão tendinoso de Golgi mede a tensão. Quando ela sobe demais, ele ativa na medula um interneurônio inibitório que freia o próprio músculo. É uma proteção contra o excesso de força.",
    virada: { q: "No reflexo do martelinho, o sensor que dispara é outro. Qual, e o que ele mede?", ops: ["O fuso muscular, que mede o estiramento", "O órgão tendinoso, que mede a tensão", "O receptor de dor da pele"], certa: 0, pq: "A batida estica o músculo e o fuso responde.", pqs: { 1: "O órgão tendinoso freia, não faz o chute.", 2: "O martelinho não precisa doer." } }
  },
  {
    id: "n404", nv: 4, bloom: "avaliar", tit: "O tremor de quem está parado", onde: "Sistema motor",
    boato: { quem: "Vizinha", fala: "Tremeu a mão? É fraqueza do músculo." },
    dado: "A mão treme quando está parada no colo e melhora quando ele pega o copo. Os movimentos ficaram lentos, o passo curto e o rosto com pouca expressão. A força está normal.",
    aposta: { q: "Que parte do sistema motor falhou?" },
    cena: { tit: "Quem faz o quê", painel: [["Córtex motor", "ok", "dá a ordem"], ["Cerebelo", "ok", "ajusta o movimento"], ["Núcleos da base", "ok", "iniciam e dosam"], ["Neurônio motor", "ok", "leva ao músculo"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Cerebelo: erra o alvo e treme ao chegar perto dele", "Núcleos da base: tremor parado, movimento lento", "Neurônio motor da medula: fraqueza e músculo mole", "Córtex motor: perde a força de um lado do corpo"], culpado: 1,
      pistas: ["O tremor aparece em repouso e melhora no movimento", "A força dos músculos está normal", "Os dois lados do corpo têm força igual", "Ele tem 68 anos"], ruido: 3, alibi: { 0: 0, 2: 1, 3: 2 },
      porque: { 0: "No cerebelo o tremor aparece no movimento, perto do alvo.", 2: "Lesão do neurônio motor dá fraqueza.", 3: "Lesão do córtex motor tira a força de um lado." }, lab: "Quando treme: parado ou no movimento? E a força?" },
    laudo: "Tremor de repouso, lentidão e pouca expressão apontam para os núcleos da base, como na doença de Parkinson, em que falta dopamina. A força se mantém: o problema é iniciar e dosar o movimento.",
    virada: { q: "Por que a força dele continua normal?", ops: ["O caminho do córtex ao músculo está inteiro", "Porque o cerebelo compensa a falta de força", "Porque o tremor fortalece o músculo"], certa: 0, pq: "Os núcleos da base regulam o movimento; não são a via que leva a ordem ao músculo.", pqs: { 1: "O cerebelo ajusta a coordenação, não a força.", 2: "Tremor não é treino." } }
  },
  {
    id: "n504", nv: 5, bloom: "avaliar", tit: "A linha reta que entorta", onde: "Da calçada ao cerebelo", sentido: "inv",
    boato: { quem: "Amigo da festa", fala: "Ele está andando torto porque a bebida enfraqueceu as pernas." },
    dado: "Depois de beber, ele anda com as pernas afastadas, não consegue seguir uma linha reta e erra o nariz quando tenta tocar nele com o dedo. A força das pernas e dos braços está normal.",
    aposta: { q: "Que parte do sistema motor a bebida atrapalhou primeiro?", ops: ["Os músculos das pernas, que perderam a força aos poucos", "O cerebelo", "A medula"], certa: 1 },
    cena: { tit: "Álcool e coordenação", painel: [["Força muscular", "igual"], ["Ajuste do movimento", "cai"], ["Equilíbrio ao andar", "cai"], ["Pontaria do dedo", "cai"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Sistema motor", "Cerebelo", "Alvo"], elos: ["Não anda em linha reta", "Erra o nariz com o dedo, com a força normal", "O movimento sai, mas sem o ajuste fino", "O cerebelo deixa de comparar o movimento planejado com o executado", "O álcool atrapalha cedo o cerebelo"],
      falsos: ["O álcool cortou a ordem do córtex para o músculo", "O álcool bloqueou a junção neuromuscular"], pqf: ["A força está normal: a ordem chega.", "Com a junção bloqueada haveria fraqueza."], lab: "A força está inteira. O que falhou foi a pontaria e o equilíbrio. Quem cuida disso?" },
    selo: { ops: ["O cerebelo corrige o movimento enquanto ele acontece", "O neurônio motor leva a ordem da medula ao músculo", "O reflexo patelar tem uma sinapse só"], certa: 0 },
    laudo: "Andar em linha reta e levar o dedo ao nariz são tarefas do cerebelo, que compara o plano com o que o corpo está fazendo e corrige. O álcool atrapalha o cerebelo cedo: a força continua, mas o ajuste some. Daí o antigo teste de rua.",
    virada: { q: "Por que dirigir fica perigoso mesmo com a força e a visão aparentemente normais?", ops: ["Os ajustes rápidos e finos do movimento ficam lentos e imprecisos", "Porque os músculos do braço perdem metade da força na hora", "Porque o reflexo patelar some"], certa: 0, pq: "Dirigir exige correção contínua, que é trabalho do cerebelo.", pqs: { 1: "A força se mantém.", 2: "O reflexo da medula continua." } }
  },
  {
    id: "n105", nv: 1, bloom: "entender", tit: "Entrada e saída", onde: "Medula",
    boato: { quem: "Colega de turma", fala: "O nervo é um fio só: o que sente e o que manda passam misturados, pelo mesmo lugar." },
    aposta: { q: "Na medula, a informação que vem do corpo entra...", ops: ["Pela raiz de trás, a dorsal", "Pela raiz da frente, a ventral, junto com a ordem motora", "Pelo centro, direto"], certa: 0 },
    cena: { tit: "Duas raízes", painel: [["Raiz dorsal", "ok", "entra o que sente"], ["Raiz ventral", "ok", "sai o que manda"], ["Medula", "ok", "liga as duas"]] },
    inv: { tipo: "pares", regra: "A informação sensorial chega à medula pela raiz dorsal. A ordem para o músculo sai pela raiz ventral.",
      pistas: ["Com a raiz dorsal lesada, a pessoa não sente a região, mas o músculo ainda contrai", "A medula fica protegida dentro da coluna vertebral, do pescoço à região lombar", "Os nervos saem dos dois lados da medula"], certa: 0,
      alibis: { 1: "Estar protegida não diz por onde a informação entra.", 2: "Sair dos dois lados não separa entrada de saída." }, lab: "A regra separa sentir de mandar. Qual pista separa os dois?" },
    laudo: "A medula tem entrada e saída separadas. O que o corpo sente entra pela raiz dorsal e pode seguir em paralelo para o córtex, para o cerebelo e para os circuitos da própria medula. A ordem motora sai pela raiz ventral.",
    virada: { q: "Com a raiz ventral lesada e a dorsal inteira, a pessoa...", ops: ["Sente a região, mas não consegue contrair o músculo", "Contrai o músculo normalmente, mas não sente nada na região", "Não sente nem contrai"], certa: 0, pq: "A entrada está inteira; a saída, não.", pqs: { 1: "Isso seria lesão da raiz dorsal.", 2: "Só uma das duas raízes foi lesada." } }
  },
  {
    id: "n205", nv: 2, bloom: "aplicar", tit: "Num pé só, de olhos fechados", onde: "Equilíbrio",
    boato: { quem: "Colega de treino", fala: "Equilíbrio é força na perna. Quem tem perna forte não balança." },
    aposta: { q: "Em um pé só, ao fechar os olhos, a oscilação do corpo...", ops: ["Aumenta", "Diminui", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Olhos abertos", painel: [["Visão", "ok"], ["Sistema vestibular", "ok"], ["Sensores de músculo e articulação", "ok"], ["Oscilação", "igual"]] },
    cena: { tit: "Olhos fechados", painel: [["Visão", "cai", "sem informação"], ["Sistema vestibular", "ok"], ["Sensores de músculo e articulação", "ok"], ["Oscilação", "sobe"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Manter a mesma perna e a mesma força, e tirar só a visão", "Comparar uma pessoa forte com uma pessoa fraca, de olhos abertos", "Medir a força da coxa"], certa: 0, pqs: { 1: "Duas pessoas diferem em muitas coisas ao mesmo tempo.", 2: "A força sozinha não mostra o papel dos sentidos." } },
      mudanca: "Fechar os olhos", resultado: "A força é a mesma. Sem a visão, sobram o sistema vestibular e os sensores de músculos e articulações. Com menos informação, a correção piora e o corpo oscila mais.",
      leituras: [["Força da perna", "igual"], ["Informação sensorial", "cai"], ["Oscilação do corpo", "sobe"]], lab: "A perna é a mesma. O que você tirou do sistema?" },
    selo: { ops: ["As informações sensoriais ajustam o movimento", "O neurônio motor sai pela raiz ventral", "O córtex motor fica no lobo frontal, à frente do sulco central"], certa: 0 },
    laudo: "Equilíbrio é controle, e controle depende de informação. Visão, sistema vestibular e sensores de músculos e articulações avisam o sistema nervoso, que corrige a postura o tempo todo. Tirando uma fonte, a correção piora, mesmo com a força intacta.",
    virada: { q: "Por que treinar equilíbrio de olhos fechados é mais difícil e mais específico?", ops: ["Obriga o corpo a usar melhor os outros sentidos", "Porque deixa a perna mais fraca durante o exercício inteiro", "Porque desliga o cerebelo"], certa: 0, pq: "Sem a visão, vestibular e propriocepção trabalham mais.", pqs: { 1: "A força não muda ao fechar os olhos.", 2: "O cerebelo continua ativo." } }
  },
  {
    id: "n305", nv: 3, bloom: "analisar", tit: "Antes de doer", onde: "Mão na panela quente",
    boato: { quem: "Tia", fala: "A gente tira a mão porque sente a dor e resolve tirar." },
    aposta: { q: "A mão sai da panela quente...", ops: ["Depois de o cérebro sentir a dor e decidir o que fazer", "Antes de a dor ser percebida", "Só se a pessoa estiver olhando"], certa: 1 },
    cena: { tit: "Reflexo de retirada", painel: [["Receptor de dor na pele", "sobe", "dispara"], ["Medula", "ok", "resolve"], ["Músculos flexores", "sobe"], ["Cérebro", "ok", "avisado depois"]] },
    inv: { tipo: "cadeia", elos: ["O calor ativa receptores de dor na pele", "O sinal entra na medula pela raiz dorsal", "Interneurônios da medula ativam os neurônios motores dos flexores", "O braço dobra e a mão sai", "Só depois o aviso chega ao cérebro e a dor é sentida"],
      falsos: ["O córtex planeja o movimento antes de a mão sair", "O músculo contrai sozinho, sem passar pela medula"], pqf: ["Não dá tempo: é reflexo, resolvido na medula.", "Sem medula não há reflexo."], lab: "Quem resolve mais depressa: a medula, que está perto, ou o cérebro?" },
    selo: { ops: ["O reflexo é resolvido na medula, antes de chegar ao cérebro", "O cerebelo ajusta o movimento planejado", "Os núcleos da base ajudam a iniciar e a dosar o movimento voluntário"], certa: 0 },
    laudo: "O reflexo de retirada é resolvido na medula: receptor, raiz dorsal, interneurônios, neurônio motor, músculo. A informação também sobe ao cérebro, mas chega depois. Por isso a mão sai antes de doer.",
    virada: { q: "Dá para segurar a mão na água muito quente de propósito por um instante. Isso mostra que...", ops: ["O cérebro pode frear o reflexo da medula", "O reflexo não existe de verdade em pessoas adultas", "A dor não tem receptor"], certa: 0, pq: "As vias que descem do cérebro modulam os circuitos da medula.", pqs: { 1: "O reflexo existe; ele pode ser modulado.", 2: "A pele tem receptores de dor." } }
  },
  {
    id: "n405", nv: 4, bloom: "avaliar", tit: "Quem avisou que a cabeça virou?", onde: "Sensores do movimento",
    boato: { quem: "Colega de turma", fala: "Sem olhar, ninguém sabe em que posição o corpo está." },
    dado: "De olhos fechados, numa cadeira que gira devagar, a pessoa percebe que a cabeça virou e para que lado. Nenhum músculo dela foi esticado, e nada doeu.",
    aposta: { q: "Que sensor deu o aviso?" },
    cena: { tit: "Quatro sensores", painel: [["Fuso muscular", "ok", "estiramento do músculo"], ["Órgão tendinoso", "ok", "tensão no tendão"], ["Sistema vestibular", "ok", "movimento da cabeça"], ["Receptor de dor", "ok", "ameaça ao tecido"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Fuso muscular: mede o estiramento do músculo", "Órgão tendinoso de Golgi: mede a tensão no tendão", "Sistema vestibular: mede o movimento da cabeça", "Receptor de dor: avisa de ameaça ao tecido"], culpado: 2,
      pistas: ["Nenhum músculo foi esticado", "Não houve aumento de tensão em nenhum tendão", "Nada doeu durante o giro", "A cadeira era azul"], ruido: 3, alibi: { 0: 0, 1: 1, 3: 2 },
      porque: { 0: "Sem estiramento, o fuso não tem o que avisar.", 1: "Sem tensão no tendão, o órgão tendinoso fica quieto.", 3: "Sem ameaça ao tecido, o receptor de dor não dispara." }, lab: "O que cada sensor mede? E o que aconteceu de fato na cadeira?" },
    laudo: "Foi o sistema vestibular, no ouvido interno, que mede o movimento e a posição da cabeça. Ele trabalha junto com a visão e com os sensores de músculos e articulações para o sistema nervoso manter a postura.",
    virada: { q: "Depois de girar muito e parar de repente, a pessoa fica tonta porque...", ops: ["O sistema vestibular ainda avisa movimento, e os olhos dizem que parou", "Porque os músculos das pernas ficaram sem força de repente", "Porque o fuso muscular esticou"], certa: 0, pq: "As informações dos sentidos não combinam.", pqs: { 1: "A força das pernas não mudou.", 2: "O fuso não mede giro da cabeça." } }
  },
  {
    id: "n505", nv: 5, bloom: "avaliar", tit: "O punho que abriu", onde: "Da mão à placa motora", sentido: "inv",
    boato: { quem: "Filho", fala: "A mão do pai abriu depois da injeção porque o músculo ficou mais forte." },
    dado: "Depois de um AVC, o punho e os dedos dele ficaram fechados e duros. Com uma injeção aplicada no músculo, a mão abre com mais facilidade. Três ou quatro meses depois, o efeito passa.",
    dado_bach: "No grupo de reabilitação, um senhor que teve AVC chega com o punho e os dedos fechados e duros. Depois de uma injeção aplicada no músculo, a mão abre com mais facilidade para o exercício. Três ou quatro meses depois, o efeito passa.",
    aposta: { q: "O que a injeção fez no músculo que estava duro?", ops: ["Aumentou a força das fibras desse músculo em poucos dias", "Fez o músculo relaxar", "Cortou o tendão"], certa: 1 },
    cena: { tit: "Depois da injeção", painel: [["Acetilcolina liberada", "cai"], ["Contração do músculo injetado", "cai"], ["Abertura da mão", "sobe"], ["Duração", "ok", "3 a 4 meses"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Músculo", "Placa motora", "Alvo"], elos: ["A mão abre com mais facilidade", "O efeito passa em três a quatro meses", "O músculo que puxava demais relaxa", "O nervo deixa de liberar acetilcolina naquele músculo", "A toxina botulínica impede a saída da acetilcolina"],
      falsos: ["A injeção consertou a lesão do cérebro", "A injeção fortaleceu os músculos que abrem a mão"], pqf: ["O efeito é local e passa em meses.", "Ela relaxa o músculo injetado; não fortalece outro."], lab: "O efeito é só no músculo injetado e some em meses. Onde o nervo fala com o músculo?" },
    selo: { ops: ["Sem acetilcolina na placa motora, a fibra não contrai", "O cerebelo compara o plano com o movimento", "O órgão tendinoso de Golgi mede a tensão no tendão do músculo"], certa: 0 },
    laudo: "A toxina botulínica impede o nervo de liberar acetilcolina. O músculo injetado relaxa, e a mão, que estava fechada pela espasticidade, abre. O efeito passa em três a quatro meses, quando o nervo forma terminações novas. A indicação e a aplicação são da equipe médica.",
    virada: { q: "Por que o efeito não dura para sempre?", ops: ["O nervo forma terminações novas e volta a liberar acetilcolina", "Porque o músculo cria receptores para a toxina e a destrói", "Porque o AVC cura"], certa: 0, pq: "Com terminações novas, a placa volta a funcionar.", pqs: { 1: "Não é assim que o efeito acaba.", 2: "A lesão do cérebro continua lá." } }
  }
];
