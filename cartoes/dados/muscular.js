/* Série de cartões · Músculo e movimento */
window.CARTOES = {
  u: "muscular", titulo: "Músculo e movimento",
  lado: [
    { nome: "Que fibra é essa?", como: "Tipo I, IIa ou IIx.", bloom: "compreender", pergunta: "Que tipo de fibra é esse?", colunas: ["Tipo I", "Tipo IIa", "Tipo IIx"], cartas: [
      { t: "Vermelha, cheia de mitocôndrias e capilares.", c: 0, pq: "É a fibra lenta e oxidativa: muito O₂, muita resistência." },
      { t: "É a primeira a entrar quando você pega um copo.", c: 0, pq: "Esforço pequeno recruta primeiro as unidades motoras menores, de fibras tipo I." },
      { t: "Rápida, mas ainda usa bem o oxigênio.", c: 1, pq: "A IIa fica no meio: rápida e com boa parte oxidativa." },
      { t: "Contrai rápido e resiste à fadiga mais que a outra fibra rápida.", c: 1, pq: "Entre as duas rápidas, a IIa é a que aguenta mais." },
      { t: "A mais potente e a que cansa primeiro.", c: 2, pq: "A IIx dá muita força por pouco tempo." },
      { t: "Só entra quando o esforço é quase máximo.", c: 2, pq: "As maiores unidades motoras, de fibras IIx, são as últimas recrutadas." }] },
    { nome: "De onde vem o ATP?", como: "Três caminhos de energia.", bloom: "compreender", pergunta: "Qual caminho dá a maior parte do ATP aqui?", colunas: ["Fosfocreatina", "Glicólise (sem O₂)", "Oxidativo (com O₂)"], cartas: [
      { t: "Arranque de 5 segundos, com tudo.", c: 0, pq: "É o caminho mais rápido, mas a reserva dura poucos segundos." },
      { t: "Uma repetição máxima no levantamento de peso.", c: 0, pq: "Esforço máximo e muito curto: ATP guardado e fosfocreatina." },
      { t: "Corrida de 400 m em ritmo forte.", c: 1, pq: "Perto de 1 minuto de esforço forte: a glicólise é quem mais entrega." },
      { t: "Forma muito lactato em cerca de 1 minuto.", c: 1, pq: "O lactato sobe quando a glicólise corre na frente da mitocôndria." },
      { t: "Caminhada de 1 hora.", c: 2, pq: "Esforço leve e longo: a mitocôndria dá conta, com O₂." },
      { t: "Usa gordura como combustível.", c: 2, pq: "Gordura só vira ATP na mitocôndria, com O₂." }] },
    { nome: "Que contração é essa?", como: "Encurta, alonga ou fica parado.", bloom: "compreender", pergunta: "O músculo citado faz que tipo de contração?", colunas: ["Concêntrica", "Excêntrica", "Isométrica"], cartas: [
      { t: "Bíceps, subindo o halter na rosca.", c: 0, pq: "O músculo faz força e encurta." },
      { t: "Bíceps, descendo o halter devagar.", c: 1, pq: "O músculo faz força enquanto alonga: ele freia a descida." },
      { t: "Abdome, segurando a prancha parada.", c: 2, pq: "Faz força e o comprimento não muda." },
      { t: "Quadríceps, descendo a escada.", c: 1, pq: "O quadríceps freia o corpo enquanto o joelho dobra." },
      { t: "Quadríceps, levantando da cadeira.", c: 0, pq: "O joelho estende: o quadríceps encurta fazendo força." },
      { t: "Bíceps, segurando a sacola com o cotovelo parado.", c: 2, pq: "Há força, mas a articulação não se move." }] }
  ],
  domino: [
    { nome: "Liga e desliga", como: "Do nervo à contração, e a volta.", bloom: "analisar", correntes: [
      { gatilho: "O potencial de ação chega à placa motora.", elos: ["A acetilcolina é liberada e liga no receptor da fibra.", "O potencial de ação da fibra desce pelos túbulos T.", "O retículo sarcoplasmático solta Ca²⁺.", "O Ca²⁺ liga na troponina e a tropomiosina sai do caminho.", "A miosina prende na actina e puxa."], falsos: ["O Ca²⁺ volta para o retículo e a fibra contrai.", "A acetilcolina entra na fibra e liga na actina."], fecho: "O sinal elétrico vira força quando o Ca²⁺ libera a actina." },
      { gatilho: "O nervo para de mandar impulsos ao músculo.", elos: ["A acetilcolinesterase quebra a acetilcolina da fenda.", "A fibra para de disparar.", "A bomba leva o Ca²⁺ de volta ao retículo, gastando ATP.", "A troponina solta o Ca²⁺ e a tropomiosina cobre a actina.", "A miosina não prende mais e o músculo relaxa."], falsos: ["O Ca²⁺ sai da fibra pelos túbulos T.", "A miosina quebra a troponina."], fecho: "Relaxar também gasta ATP: é a bomba de Ca²⁺ trabalhando." }] },
    { nome: "A ponte cruzada", como: "O ciclo, com e sem ATP.", bloom: "analisar", correntes: [
      { gatilho: "A cabeça da miosina acabou de puxar e está presa na actina.", elos: ["Um ATP novo liga na miosina.", "A miosina solta a actina.", "A miosina quebra o ATP e arma a cabeça.", "A cabeça armada prende na actina mais à frente.", "O fosfato sai e a cabeça puxa o filamento."], falsos: ["Sem ATP, a miosina solta a actina.", "O Ca²⁺ quebra o ATP."], fecho: "O ATP serve para soltar e para armar. O puxão vem depois." },
      { gatilho: "Depois da morte, o ATP do músculo acaba.", elos: ["A bomba de Ca²⁺ para.", "O Ca²⁺ sobra no citosol.", "A miosina prende na actina.", "Sem ATP novo, a miosina não solta.", "O músculo fica duro (rigor mortis)."], falsos: ["A miosina solta a actina e o músculo amolece.", "O Ca²⁺ volta todo para o retículo."], fecho: "Sem ATP, a ponte cruzada fica presa. Por isso o músculo endurece." }] },
    { nome: "Reflexo e força", como: "Medula e somação.", bloom: "analisar", correntes: [
      { gatilho: "O martelo bate no tendão abaixo da patela.", elos: ["O quadríceps estica de repente.", "O fuso muscular dispara.", "A fibra sensorial leva o sinal à medula.", "O motoneurônio alfa do quadríceps é ativado.", "O quadríceps contrai e a perna chuta."], falsos: ["O sinal sobe ao córtex antes do chute.", "O órgão tendinoso de Golgi manda contrair."], fecho: "É um reflexo de uma sinapse só, na medula. O córtex fica sabendo depois." },
      { gatilho: "O motoneurônio passa a disparar cada vez mais rápido.", elos: ["Cada novo impulso chega antes de a fibra relaxar.", "O Ca²⁺ não dá tempo de voltar todo ao retículo.", "O Ca²⁺ se acumula no citosol.", "Mais pontes cruzadas ficam ativas ao mesmo tempo.", "A força sobe e fica contínua (tétano)."], falsos: ["A fibra relaxa por completo entre os impulsos.", "O potencial de ação fica maior."], fecho: "O potencial de ação não cresce. O que cresce é a soma das contrações." }] }
  ],
  ponto: [
    { nome: "Quanta força?", como: "O mesmo músculo, quatro jeitos.", bloom: "avaliar", pergunta: "Em qual situação o músculo consegue fazer mais força?", polos: ["Menos força", "Mais força"], casos: [
      { t: "Subir o peso bem rápido", p: 1, pq: "Quanto mais rápido encurta, menos pontes cruzadas se formam a tempo." },
      { t: "Subir o peso devagar", p: 2, pq: "Encurtando devagar, mais pontes participam." },
      { t: "Segurar o peso parado", p: 3, pq: "Sem encurtar, a força é maior que em qualquer subida." },
      { t: "Descer o peso freando", p: 4, pq: "Alongando sob carga, o músculo aguenta mais do que consegue levantar." }] },
    { nome: "Rápido ou duradouro?", como: "Cinco fontes de ATP.", bloom: "avaliar", pergunta: "Qual fonte entrega ATP mais depressa? Qual dura mais?", polos: ["Entrega já e acaba logo", "Entrega devagar e dura muito"], casos: [
      { t: "ATP já guardado na fibra", p: 1, pq: "Pronto para usar, mas dá para poucos segundos." },
      { t: "Fosfocreatina", p: 2, pq: "Refaz o ATP em um passo. Dura perto de 10 segundos de esforço máximo." },
      { t: "Glicólise sem O₂", p: 3, pq: "Rápida, mas rende pouco ATP por glicose." },
      { t: "Carboidrato com O₂", p: 4, pq: "Mais lento, rende muito e dura enquanto houver glicogênio." },
      { t: "Gordura com O₂", p: 5, pq: "O mais lento de todos e a maior reserva do corpo." }] },
    { nome: "Tempo de resposta", como: "Do reflexo à escolha.", bloom: "avaliar", pergunta: "Qual resposta sai mais rápido?", polos: ["Mais rápida", "Mais lenta"], casos: [
      { t: "Chute do reflexo patelar", p: 1, pq: "Uma sinapse só, na medula." },
      { t: "Tirar a mão de algo quente (reflexo de retirada)", p: 2, pq: "Ainda é medula, mas passa por mais sinapses." },
      { t: "Largar a bola ao ouvir o apito", p: 3, pq: "Já passa pelo córtex. O som é processado mais rápido que a luz." },
      { t: "Largar a bola ao ver a luz acender", p: 4, pq: "A via visual demora um pouco mais que a auditiva." },
      { t: "Ver duas luzes e escolher o botão certo", p: 5, pq: "Ter de decidir entre respostas aumenta o tempo." }] }
  ]
};
