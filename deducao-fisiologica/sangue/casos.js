/* Dedução Fisiológica · Sangue e defesa · banco de casos */
window.JOGO = { chave: "deducao-fisio-sangue-v1", titulo: "Sangue e defesa", proxima: "quem segura a pressão quando você levanta?", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores." };
window.PATENTES = window.fazPatentes(["O que tem no sangue?", "Hemácia, ferro e fôlego", "Caminhos do sangue", "Quem foi?", "Do remédio ao sangue"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "O plasma é a parte líquida do sangue.",
  "O soro é o plasma sem as proteínas da coagulação.",
  "A hemácia madura não tem núcleo.",
  "A hemácia vive cerca de 120 dias.",
  "A EPO é feita principalmente no rim.",
  "Cada hemoglobina leva até quatro moléculas de O₂.",
  "As plaquetas são pedaços de uma célula grande, o megacariócito.",
  "O fígado precisa de vitamina K para fabricar a protrombina.",
  "No sistema ABO, o antígeno fica na hemácia e o anticorpo, no plasma."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "s101", nv: 1, bloom: "entender", tit: "A bolha do tênis novo", onde: "Calcanhar",
    boato: { quem: "Colega de corrida", fala: "Bolha é suor que ficou preso debaixo da pele." },
    aposta: { q: "O líquido claro da bolha vem...", ops: ["Do suor que não conseguiu sair pelos poros", "Do plasma, a parte líquida do sangue", "Da gordura da pele"], certa: 1 },
    cena: { tit: "As duas partes do sangue", painel: [["Plasma", "ok", "líquido, amarelado"], ["Hemácias", "ok", "ficam nos vasos"]] },
    inv: {
      tipo: "pares", regra: "O plasma é a parte líquida e amarelada do sangue. O vermelho vem das hemácias, que ficam dentro dos vasos.",
      pistas: ["A bolha apareceu no calcanhar, bem onde o tênis aperta mais", "O líquido da bolha é claro e amarelado, sem nada de vermelho", "A bolha dói quando o tênis encosta nela"], certa: 1,
      alibis: { 0: "O lugar da bolha não diz de onde veio o líquido.", 2: "A dor não mostra do que o líquido é feito." },
      lab: "A regra fala de cor. Qual pista fala da cor do líquido?"
    },
    laudo: "O líquido da bolha saiu do plasma, a parte líquida do sangue. As hemácias ficaram nos vasos, por isso ele não é vermelho. O sangue é plasma mais elementos figurados: hemácias, leucócitos e plaquetas.",
    virada: { q: "O sangue coagulou no tubo e foi centrifugado. O líquido que sobra é...", ops: ["Soro: plasma sem as proteínas da coagulação", "Plasma completo, com o fibrinogênio ainda dentro dele", "Água pura"], certa: 0, pq: "O fibrinogênio foi gasto no coágulo: o que sobra é o soro.", pqs: { 1: "O fibrinogênio virou fibrina e ficou no coágulo.", 2: "O soro ainda leva proteínas, sais e nutrientes." } }
  },
  {
    id: "s102", nv: 1, bloom: "entender", tit: "Sangue azul", onde: "Veia do braço",
    boato: { quem: "Primo", fala: "Sangue da veia é azul. Fica vermelho quando encontra o ar." },
    aposta: { q: "O sangue que sai da veia, na coleta, é...", ops: ["Azul, e muda de cor assim que toca o ar do tubo", "Vermelho-escuro", "Vermelho-vivo"], certa: 1 },
    cena: { tit: "A cor depende do O₂", painel: [["Hemoglobina com O₂", "ok", "vermelho-vivo"], ["Hemoglobina sem O₂", "ok", "vermelho-escuro"]] },
    inv: {
      tipo: "pares", regra: "Hemoglobina com O₂ é vermelho-vivo. Com menos O₂, vermelho-escuro. Azul, nunca.",
      pistas: ["A veia do braço parece azulada quando é vista por cima da pele", "No tubo fechado, sem contato com o ar, o sangue da veia já é vermelho-escuro", "O tubo usado na coleta tem tampa colorida"], certa: 1,
      alibis: { 0: "Isso é a veia vista através da pele, não a cor do sangue.", 2: "A cor da tampa não muda a cor do sangue." },
      lab: "Qual pista mostra a cor do sangue sem a pele na frente e sem ar?"
    },
    laudo: "Sangue humano é sempre vermelho: vivo quando a hemoglobina está com O₂, escuro quando está com menos. A veia parece azulada por causa da pele que fica por cima dela.",
    virada: { q: "Cada hemoglobina leva até quantas moléculas de O₂?", ops: ["Até 4, uma em cada ferro", "Só 1, presa na globina", "Até 120"], certa: 0, pq: "São 4 hemes, cada um com um ferro que liga 1 O₂.", pqs: { 1: "O O₂ liga no ferro do heme, e são quatro.", 2: "120 é a vida da hemácia, em dias." } }
  },
  {
    id: "s103", nv: 1, bloom: "entender", tit: "Segmentados altos", onde: "Hemograma",
    boato: { quem: "Colega de turma", fala: "Glóbulo branco é tudo igual. Subiu, é virose." },
    aposta: { q: "Febre e 'segmentados altos' no laudo. Que célula subiu?", ops: ["O linfócito", "O neutrófilo", "A plaqueta"], certa: 1 },
    cena: { tit: "Leucograma", painel: [["Neutrófilos", "sobe", "segmentados"], ["Linfócitos", "igual"], ["Hemácias", "igual"]] },
    inv: {
      tipo: "pares", regra: "Segmentado é o neutrófilo: o núcleo dele tem de 2 a 5 lobos. Ele chega primeiro e engole bactérias.",
      pistas: ["O sangue do exame foi colhido de manhã cedo, com a pessoa em jejum", "Na lâmina, as células em alta têm o núcleo dividido em vários lobos", "A contagem de hemácias está na faixa"], certa: 1,
      alibis: { 0: "A hora da coleta não diz qual célula subiu.", 2: "Hemácia não é célula de defesa." },
      lab: "A regra fala do formato do núcleo. Qual pista fala disso?"
    },
    laudo: "Segmentado é o neutrófilo, o leucócito de núcleo em lobos. Ele sobe sobretudo na infecção por bactéria: chega primeiro ao local e faz a fagocitose. Os leucócitos são de cinco tipos, cada um com seu papel.",
    virada: { q: "O pus amarelado de um machucado inflamado é, em boa parte...", ops: ["Neutrófilos que morreram depois de engolir bactérias", "Plasma que secou e endureceu por cima do machucado", "Hemácias sem cor"], certa: 0, pq: "Eles chegam primeiro, fagocitam e morrem ali.", pqs: { 1: "Plasma seco não forma pus.", 2: "Hemácia não perde a cor nem faz defesa." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "s201", nv: 2, bloom: "aplicar", tit: "A hemoglobina que caiu", onde: "Três dias depois da maratona",
    boato: { quem: "Colega de corrida", fala: "Hemoglobina caiu depois da maratona? Perdeu hemácia. É anemia." },
    aposta: { q: "O plasma aumentou e as hemácias são as mesmas. A hemoglobina por decilitro...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Antes da maratona", painel: [["Volume de plasma", "igual"], ["Total de hemácias", "ok"], ["Hemoglobina por dL", "igual"]] },
    cena: { tit: "Três dias depois", painel: [["Volume de plasma", "sobe"], ["Total de hemácias", "igual", "as mesmas"], ["Hemoglobina por dL", "cai", "diluída"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir também o volume de plasma, e não só a concentração", "Repetir a mesma dosagem de hemoglobina duas vezes no mesmo dia", "Perguntar se o corredor ainda se sente cansado da corrida"], certa: 0, pqs: { 1: "A mesma medida repetida não separa diluição de perda.", 2: "Cansaço não mostra quantas hemácias existem." } },
      mudanca: "Aumentar o plasma",
      resultado: "Dias depois de um esforço longo, o volume de plasma pode aumentar. As mesmas hemácias ficam em mais líquido: a concentração cai sem nenhuma hemácia perdida.",
      leituras: [["Volume de plasma", "sobe"], ["Total de hemácias", "igual"], ["Hemoglobina por dL", "cai"]],
      lab: "O exame mede concentração. Concentração depende de duas coisas: quais?"
    },
    selo: { ops: ["A concentração depende de quanto plasma há em volta das hemácias", "A hemácia vive cerca de 120 dias e depois é retirada pelo baço", "Hemoglobina e hematócrito têm faixas próprias para cada grupo"], certa: 0 },
    laudo: "Hemoglobina por decilitro é concentração: depende das hemácias e do plasma em volta. Depois da maratona o plasma pode aumentar e diluir o sangue. Só esse dado não confirma nem exclui anemia.",
    virada: { q: "Na hora da corrida, desidratado, o hematócrito desse corredor...", ops: ["Sobe: as mesmas hemácias em menos plasma", "Não muda, porque nenhuma hemácia nova foi fabricada", "Cai"], certa: 0, pq: "É a hemoconcentração: menos líquido, sangue mais grosso.", pqs: { 1: "Sem hemácia nova, ainda muda o líquido em volta.", 2: "Perder plasma concentra, não dilui." } }
  },
  {
    id: "s202", nv: 2, bloom: "aplicar", tit: "Jogo em La Paz", onde: "3.600 m de altitude",
    boato: { quem: "Comentarista", fala: "Chegou na altitude, o corpo fabrica hemácia na hora." },
    aposta: { q: "Nas primeiras horas na altitude, o que sobe primeiro?", ops: ["A EPO", "O número de hemácias", "O tamanho de cada hemácia"], certa: 0 },
    cenaAntes: { tit: "Ao nível do mar", painel: [["O₂ no sangue", "ok"], ["EPO", "igual"], ["Hemácias", "igual"]] },
    cena: { tit: "Primeiro dia na altitude", painel: [["O₂ no sangue", "cai"], ["EPO", "sobe", "em horas"], ["Hemácias", "igual", "ainda as mesmas"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Dosar a EPO e contar as hemácias no 1º dia e semanas depois", "Contar as hemácias uma única vez, logo na chegada ao estádio", "Medir a temperatura da cidade na hora em que o jogo começa"], certa: 0, pqs: { 1: "Uma contagem só não mostra o que mudou com o tempo.", 2: "Temperatura não mostra a resposta do sangue." } },
      mudanca: "Subir para a altitude",
      resultado: "Entra menos O₂ no sangue. O rim sente e solta EPO em horas. A medula recebe a ordem, mas somar hemácias leva semanas.",
      leituras: [["O₂ no sangue", "cai"], ["EPO", "sobe"], ["Hemácias no 1º dia", "iguais"]],
      lab: "Dar a ordem é rápido. Fabricar a célula é outra história."
    },
    selo: { ops: ["O rim sente a falta de O₂ e solta EPO", "A medula óssea vermelha fabrica todas as células do sangue", "A hemoglobina ocupa cerca de um terço da hemácia"], certa: 0 },
    laudo: "Falta O₂, o rim solta eritropoetina (EPO) em horas e a medula passa a fazer mais hemácias. Só que isso leva semanas. Quem sobe na véspera joga com as hemácias de sempre.",
    virada: { q: "Na doença renal crônica, por que aparece anemia?", ops: ["O rim doente produz pouca EPO", "O rim doente destrói as hemácias que passam por dentro dele", "A medula fica sem espaço"], certa: 0, pq: "Sem a ordem do rim, a medula produz menos hemácias.", pqs: { 1: "Quem retira hemácia velha é o baço.", 2: "O problema é a falta da ordem, não de espaço." } }
  },
  {
    id: "s203", nv: 2, bloom: "aplicar", tit: "Ferro e fôlego", onde: "Medula óssea",
    boato: { quem: "Tia", fala: "Anemia é sangue fraco. Descansa uns dias que passa." },
    aposta: { q: "Falta ferro por meses. A hemoglobina...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Ferro em dia", painel: [["Ferro", "ok"], ["Hemoglobina", "ok"], ["O₂ por litro de sangue", "ok"]] },
    cena: { tit: "Faltou ferro", painel: [["Ferro", "cai"], ["Hemoglobina", "cai"], ["Hemácias", "cai", "pequenas e pálidas"], ["Fôlego no esforço", "cai"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Comparar a hemoglobina antes e depois de repor o ferro", "Comparar a hemoglobina de duas pessoas, medida uma vez em cada", "Contar as horas de sono antes e depois de um feriado longo"], certa: 0, pqs: { 1: "Pessoas diferentes já têm faixas diferentes.", 2: "Sono não mostra o que falta para fazer hemoglobina." } },
      mudanca: "Tirar o ferro",
      resultado: "Sem ferro não se monta o heme. A medula faz menos hemoglobina e as hemácias saem pequenas e pálidas. Cada litro de sangue leva menos O₂.",
      leituras: [["Ferro disponível", "cai"], ["Hemoglobina", "cai"], ["O₂ levado por litro", "cai"]],
      lab: "Onde o O₂ se prende dentro da hemoglobina?"
    },
    selo: { ops: ["O ferro faz parte do heme, onde o O₂ se liga", "A vitamina B12 vem dos alimentos de origem animal", "O adulto tem só 4 a 5 gramas de ferro no corpo todo"], certa: 0 },
    laudo: "Na anemia ferropriva falta ferro, a medula faz menos hemoglobina e o fôlego acaba mais cedo. Descanso não repõe ferro. A reposição é com orientação: ferro em excesso se acumula no fígado e no coração e lesa.",
    virada: { q: "Quando falta B12 ou ácido fólico, as hemácias saem...", ops: ["Grandes e imaturas", "Pequenas e pálidas, como na falta de ferro", "Com dois núcleos"], certa: 0, pq: "Sem eles a célula não faz DNA direito: é a anemia megaloblástica.", pqs: { 1: "Pequena e pálida é a da falta de ferro.", 2: "A hemácia madura nem tem núcleo." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "s301", nv: 3, bloom: "analisar", tit: "A plaqueta que só gruda no furo", onde: "Vaso lesado",
    boato: { quem: "Colega de turma", fala: "Plaqueta vive grudando na parede do vaso. É o trabalho dela." },
    aposta: { q: "No vaso inteiro, sadio, as plaquetas...", ops: ["Grudam na parede o tempo todo, para deixar o vaso forrado", "Passam sem grudar", "Ficam paradas"], certa: 1 },
    cena: { tit: "Hemostasia primária", painel: [["Endotélio sadio", "ok", "freia as plaquetas"], ["Colágeno exposto", "sobe", "na lesão"], ["Plaquetas ativadas", "sobe"], ["Tampão", "ok", "em segundos"]] },
    inv: {
      tipo: "cadeia",
      elos: ["A lesão expõe o colágeno que fica sob o endotélio", "As plaquetas grudam no colágeno, com a ajuda do fator de von Willebrand", "As plaquetas mudam de forma e soltam ADP e tromboxano A₂", "Novas plaquetas são chamadas e se unem às primeiras", "Forma-se o tampão de plaquetas"],
      falsos: ["As plaquetas grudam no endotélio sadio", "O fígado fabrica a fibrina no local do corte"],
      pqf: ["O endotélio íntegro freia as plaquetas: elas só grudam onde há lesão.", "O fígado só fabrica os fatores e os solta no sangue."],
      lab: "Comece pelo que a lesão deixa à mostra. Depois, quem gruda e quem chama reforço."
    },
    selo: { ops: ["O endotélio íntegro freia a ativação das plaquetas", "As plaquetas ficam entre 150 e 450 mil por milímetro cúbico", "A trombopoetina vem do fígado e mantém as plaquetas no normal"], certa: 0 },
    laudo: "A plaqueta só gruda onde o vaso foi lesado e o colágeno apareceu. Ali ela é ativada, solta ADP e tromboxano A₂ e chama outras. Em segundos, o tampão de plaquetas reduz o sangramento e serve de base para a coagulação.",
    virada: { q: "Plaqueta ativada chama plaqueta, que chama mais plaqueta. Isso é...", ops: ["Uma resposta que cresce sozinha, até fechar o furo", "Uma retroalimentação negativa, que freia a si mesma", "Um reflexo"], certa: 0, pq: "ADP e TXA₂ aumentam a ativação: o sinal se amplifica.", pqs: { 1: "Na negativa, o resultado freia o começo. Aqui ele acelera.", 2: "Reflexo envolve nervo: aqui é química local." } }
  },
  {
    id: "s302", nv: 3, bloom: "analisar", tit: "Ferro velho, ferro novo", onde: "Baço e medula",
    boato: { quem: "Colega de turma", fala: "Hemácia velha é jogada fora inteira, com ferro e tudo." },
    aposta: { q: "O ferro de uma hemácia velha, na maior parte...", ops: ["Sai pela urina no mesmo dia em que a célula é destruída", "É reaproveitado", "Fica solto no plasma"], certa: 1 },
    cena: { tit: "Reciclagem do ferro", painel: [["Hemácia velha", "para", "120 dias"], ["Macrófago", "ok", "engole e desmonta"], ["Transferrina", "ok", "leva o ferro"], ["Medula", "sobe", "hemácia nova"]] },
    inv: {
      tipo: "cadeia",
      elos: ["A hemácia envelhece, depois de uns 120 dias", "Um macrófago do baço engole a hemácia velha", "A hemoglobina é desmontada e o ferro sai do heme", "O ferro viaja no plasma preso à transferrina", "A medula usa esse ferro numa hemácia nova"],
      falsos: ["O ferro da hemácia velha é eliminado na urina", "A hemácia velha se divide em duas novas"],
      pqf: ["Não existe via ativa para eliminar ferro: ele é reaproveitado.", "Hemácia não tem núcleo: não se divide."],
      lab: "Quem engole, o que desmonta, quem carrega, quem usa."
    },
    selo: { ops: ["O macrófago desmonta a hemoglobina e devolve o ferro ao sangue", "A hepcidina é feita no fígado e bloqueia a ferroportina", "O ferro guardado fica como ferritina, sobretudo no fígado"], certa: 0 },
    laudo: "O corpo quase não perde ferro: recicla. O macrófago engole a hemácia velha, desmonta a hemoglobina e devolve o ferro, que viaja preso à transferrina até a medula. A globina vira aminoácidos, também reaproveitados.",
    virada: { q: "E o heme, depois que o ferro sai, vira o quê?", ops: ["Bilirrubina, eliminada na bile", "Fibrina, que forma a rede do coágulo no vaso lesado", "Glicose"], certa: 0, pq: "Heme vira biliverdina e depois bilirrubina. É o que muda a cor da mancha roxa.", pqs: { 1: "Fibrina vem do fibrinogênio, não do heme.", 2: "O heme não vira açúcar." } }
  },
  {
    id: "s303", nv: 3, bloom: "analisar", tit: "A segunda gestação", onde: "Mãe Rh⁻, bebê Rh⁺",
    boato: { quem: "Vizinha", fala: "Se o primeiro filho nasceu bem, o segundo não tem risco nenhum." },
    aposta: { q: "A mãe Rh⁻ já nasce com anti-D no plasma?", ops: ["Sim, desde que nasceu, como acontece no sistema ABO", "Não: o anti-D só surge depois de contato", "Sim, mas só nas hemácias"], certa: 1 },
    cena: { tit: "Rh na gestação", painel: [["1ª gestação", "ok", "sem anti-D"], ["Parto", "sobe", "hemácias do bebê entram na mãe"], ["Anti-D da mãe", "sobe"], ["2º bebê Rh⁺", "cai", "hemácias destruídas"]] },
    inv: {
      tipo: "cadeia",
      elos: ["Mãe Rh⁻ gera um primeiro bebê Rh⁺", "No parto, hemácias do bebê entram no sangue da mãe", "A mãe passa a fazer anticorpo anti-D", "Na gestação seguinte, o anti-D atravessa a placenta", "As hemácias do segundo bebê Rh⁺ são destruídas"],
      falsos: ["A mãe já tinha anti-D antes da primeira gestação", "O antígeno D fica solto no plasma do bebê"],
      pqf: ["O anti-D só aparece depois de contato: transfusão ou gestação.", "O antígeno fica na hemácia; no plasma ficam os anticorpos."],
      lab: "Primeiro o contato, depois o anticorpo, depois a travessia."
    },
    selo: { ops: ["O anti-D só aparece depois de contato com hemácias Rh⁺", "O tipo O não tem antígeno A nem antígeno B na hemácia", "Uma doação de sangue pode ajudar até quatro pessoas"], certa: 0 },
    laudo: "No Rh, o anticorpo não vem de fábrica: a mãe Rh⁻ só faz anti-D depois de ter contato com hemácias Rh⁺, em geral no parto. O risco fica para a gestação seguinte: é a doença hemolítica do recém-nascido.",
    virada: { q: "Como se previne esse problema?", ops: ["Com imunoglobulina anti-D aplicada na mãe", "Com transfusão de sangue Rh⁺ na mãe, antes do parto", "Com vitamina K no bebê"], certa: 0, pq: "Ela evita que a mãe fabrique o próprio anti-D.", pqs: { 1: "Isso daria justamente o contato que faz surgir o anti-D.", 2: "Vitamina K é para a coagulação do recém-nascido." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "s401", nv: 4, bloom: "avaliar", tit: "Quem é quem na lâmina", onde: "Esfregaço de sangue",
    boato: { quem: "Colega de turma", fala: "No microscópio, glóbulo branco é tudo a mesma bolinha." },
    dado: "Na lâmina, uma célula grande com núcleo em forma de rim. Ela sai do sangue, entra no tecido e passa a engolir restos de células.",
    aposta: { q: "Que leucócito é esse?" },
    cena: { tit: "Cada núcleo, uma célula", painel: [["Neutrófilo", "ok", "vários lobos"], ["Linfócito", "ok", "redondo, ocupa quase tudo"], ["Basófilo", "ok", "escondido por grânulos"], ["Monócito", "ok", "em rim ou ferradura"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Neutrófilo: núcleo em 2 a 5 lobos", "Linfócito: núcleo redondo que ocupa quase a célula toda", "Basófilo: núcleo escondido por grânulos escuros", "Monócito: núcleo em rim; vira macrófago"], culpado: 3,
      pistas: ["O núcleo é uma peça só, sem lobos separados", "Sobra bastante espaço na célula em volta do núcleo", "O núcleo aparece limpo, sem grânulos escuros por cima", "A lâmina foi vista com aumento de 400 vezes"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "O neutrófilo é o segmentado: núcleo em lobos.", 1: "No linfócito o núcleo ocupa quase tudo.", 2: "No basófilo os grânulos escondem o núcleo." },
      lab: "Lobos, espaço em volta, grânulos. Uma pista para cada um."
    },
    laudo: "É o monócito: núcleo em rim ou ferradura. Ele sai do sangue e vira macrófago no tecido, onde engole restos e invasores. Cada leucócito se reconhece pelo núcleo e tem a sua função.",
    virada: { q: "Qual célula fabrica os anticorpos?", ops: ["O linfócito B, que vira plasmócito", "O neutrófilo, logo depois de engolir a bactéria", "A plaqueta"], certa: 0, pq: "O B reconhece o antígeno e vira plasmócito, a fábrica de anticorpos.", pqs: { 1: "O neutrófilo fagocita: não faz anticorpo.", 2: "Plaqueta cuida do tampão." } }
  },
  {
    id: "s402", nv: 4, bloom: "avaliar", tit: "O sangramento que volta", onde: "Corte no dedo",
    boato: { quem: "Tio", fala: "Sangra muito? É falta de plaqueta. Sempre." },
    dado: "Um corte pequeno para de sangrar em poucos minutos e volta a sangrar horas depois. Isso se repete desde a infância.",
    aposta: { q: "Que etapa falha?" },
    cena: { tit: "As etapas da hemostasia", painel: [["1. Vaso contrai", "ok"], ["2. Tampão de plaquetas", "ok"], ["3. Rede de fibrina", "cai", "demora"], ["Fibrinólise", "igual"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Vasoconstrição: o vaso não contraiu", "Tampão de plaquetas: elas não grudaram", "Fibrinólise: o coágulo foi desmanchado cedo", "Coagulação: a rede de fibrina demora a se formar"], culpado: 3,
      pistas: ["Logo depois do corte, o vaso contraiu e o sangue diminuiu", "O tampão se formou: o sangramento parou no começo", "O dímero D, resto de fibrina desmanchada, não está alto", "O corte foi no dedo indicador da mão esquerda"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Se o vaso contraiu, a primeira etapa funcionou.", 1: "Se parou no começo, as plaquetas fizeram o tampão.", 2: "Fibrina desmanchada demais deixaria o dímero D alto." },
      lab: "São três etapas e uma limpeza. Cada pista livra uma delas."
    },
    laudo: "As plaquetas fizeram o tampão, mas faltou a rede de fibrina para firmar. O tampão solta e o sangramento volta. É o que acontece na hemofilia, doença genética em que falta um fator da via intrínseca: o VIII (hemofilia A) ou o IX (hemofilia B).",
    virada: { q: "Sangue num tubo de vidro coagula sem nenhum tecido machucado por perto. Qual via começou?", ops: ["A intrínseca: começa no próprio sangue, por contato", "A extrínseca: começa com o fator tecidual de um tecido lesado", "Nenhuma"], certa: 0, pq: "O vidro tem carga negativa e ativa a via de contato.", pqs: { 1: "No tubo não há tecido lesado para expor fator tecidual.", 2: "Se coagulou, alguma via começou." } }
  },
  {
    id: "s403", nv: 4, bloom: "avaliar", tit: "Catapora, uma vez só", onde: "Em casa",
    boato: { quem: "Avó", fala: "Ela não pegou de novo porque tem o sangue forte." },
    dado: "Ela teve catapora aos 6 anos. Aos 30, cuida do filho com catapora por uma semana e não adoece.",
    aposta: { q: "Quem a protegeu?" },
    cena: { tit: "Duas linhas de defesa", painel: [["Inata", "ok", "rápida, igual para todos"], ["Adaptativa", "ok", "específica, com memória"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Pele e mucosas: a barreira não deixou o vírus entrar", "Neutrófilos: chegaram primeiro e engoliram tudo", "Febre: o calor atrapalhou o vírus", "Linfócitos de memória: reconheceram aquele vírus"], culpado: 3,
      pistas: ["O vírus entrou: ela respirou o mesmo ar do filho por dias", "Não houve inflamação nem pus em lugar nenhum", "Ela não teve febre em nenhum momento", "O filho pegou catapora na escola"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Se o vírus entrou, a barreira não foi o que resolveu.", 1: "Sem inflamação, os neutrófilos não fizeram o serviço.", 2: "Sem febre, não foi o calor." },
      lab: "Barreira, células que chegam primeiro, febre. O que cada pista descarta?"
    },
    laudo: "Foi a imunidade adaptativa. Na primeira infecção ficaram linfócitos de memória, que reconhecem aquele vírus e respondem mais rápido e mais forte na segunda visita. A inata age em minutos e é igual para todo invasor; a adaptativa leva dias e lembra.",
    virada: { q: "Por que a vacina da gripe é tomada todo ano?", ops: ["O vírus da gripe muda de 'cara' e engana a memória", "A memória imunológica dura só um ano, para qualquer vírus", "A vacina é fraca"], certa: 0, pq: "Vírus que muda pede memória nova.", pqs: { 1: "A da catapora dura décadas.", 2: "O problema é o vírus mudar, não a vacina." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "s501", nv: 5, bloom: "avaliar", tit: "O sangue grosso do ciclista", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega de pedal", fala: "Hematócrito alto é sinal de saúde. Quanto mais, melhor." },
    dado: "Um ciclista aparece com o hematócrito muito acima da faixa, sem ter subido serra e sem estar desidratado. Semanas depois, tem uma trombose na perna.",
    aposta: { q: "O que pode subir as hemácias sem altitude?", ops: ["Comer muita carne vermelha durante a semana da corrida", "EPO aplicada de fora", "Treino de força"], certa: 1 },
    cena: { tit: "Com EPO de laboratório", painel: [["EPO", "sobe", "de fora"], ["Hemácias", "sobe"], ["Viscosidade", "sobe"], ["Trabalho do coração", "sobe"], ["Risco de trombose", "sobe"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Sangue", "Sangue", "Medula", "Alvo"],
      elos: ["Trombose na perna", "O sangue ficou muito mais viscoso", "O hematócrito subiu além da faixa", "A medula produziu hemácias demais", "A EPO de laboratório deu a ordem para a medula"],
      falsos: ["O rim sentiu falta de O₂ e pediu mais hemácias", "As hemácias incharam de água"],
      pqf: ["Não houve altitude nem anemia: a ordem veio de fora.", "Hematócrito alto aqui é mais célula, não célula maior."],
      lab: "Comece pelo vaso entupido. O que deixa o sangue difícil de empurrar?"
    },
    selo: { ops: ["A EPO é o hormônio que manda a medula fazer hemácias", "A EPO do corpo vem quase toda do rim e um pouco do fígado", "O hematócrito médio do homem fica perto de 45%"], certa: 0 },
    laudo: "A alfaepoetina é a EPO feita em laboratório. Ela trata a anemia da doença renal. Como doping, sobe demais as hemácias: o sangue engrossa, o coração trabalha mais e cresce o risco de trombose, infarto e AVC. É proibida no esporte.",
    virada: { q: "Com hemácias sobrando, a EPO do próprio rim desse ciclista...", ops: ["Cai: é a retroalimentação negativa", "Sobe junto, para acompanhar a dose aplicada", "Fica igual"], certa: 0, pq: "Com O₂ de sobra, o rim reduz a EPO.", pqs: { 1: "O rim responde ao O₂, não à dose.", 2: "O rim ajusta a EPO o tempo todo." } }
  },
  {
    id: "s502", nv: 5, bloom: "avaliar", tit: "A mancha que cresce", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega de academia", fala: "Ficou roxo fácil? É pele fina." },
    dado: "Sasha toma varfarina, receitada pela equipe médica. Bate o antebraço na máquina e a mancha roxa cresce em poucos minutos.",
    aposta: { q: "Que etapa está mais lenta?", ops: ["A contração do vaso logo depois da pancada", "A rede de fibrina", "O tampão de plaquetas"], certa: 1 },
    cena: { tit: "Com varfarina", painel: [["Vitamina K no fígado", "cai", "atrapalhada"], ["Protrombina e fatores", "cai"], ["Rede de fibrina", "cai", "demora"], ["Plaquetas", "ok"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Vaso", "Sangue", "Fígado", "Alvo"],
      elos: ["A mancha roxa cresce depressa", "O tampão de plaquetas se forma, mas não firma", "A rede de fibrina demora a aparecer", "O fígado fabrica menos protrombina e menos fatores VII, IX e X", "A varfarina atrapalha a vitamina K no fígado"],
      falsos: ["A varfarina destrói as plaquetas", "A varfarina dissolve o coágulo pronto"],
      pqf: ["As plaquetas seguem fazendo o tampão.", "Quem desmancha o coágulo é a plasmina, na fibrinólise."],
      lab: "O sangue continua vazando. O que falta para firmar o tampão?"
    },
    selo: { ops: ["O fígado precisa de vitamina K para fabricar a protrombina", "A trombina transforma o fibrinogênio em fibrina", "As duas vias da coagulação se encontram no fator X"], certa: 0 },
    laudo: "A varfarina atrapalha a vitamina K no fígado, que fabrica menos protrombina e menos fatores. As plaquetas fazem o tampão; o que demora é a rede de fibrina. Mancha que cresce em quem usa anticoagulante é sinal para parar a atividade e buscar avaliação.",
    virada: { q: "Suspensos hoje, qual deixa de fazer efeito primeiro: heparina na veia ou varfarina?", ops: ["A heparina: ela bloqueia a trombina direto no sangue", "A varfarina: o fígado repõe todos os fatores em minutos", "As duas, juntas"], certa: 0, pq: "Depois da varfarina, o fígado ainda leva dias para repor os fatores.", pqs: { 1: "Fabricar fator leva de horas a dias.", 2: "Os alvos são diferentes, e os tempos também." } }
  },
  {
    id: "s503", nv: 5, bloom: "avaliar", tit: "O corte da barba", onde: "Vida real", sentido: "dir",
    boato: { quem: "Vizinho", fala: "Esse remedinho afina o sangue: tira água dele." },
    dado: "Um senhor toma ácido acetilsalicílico (Aspirina®) em dose baixa todo dia, por indicação médica.",
    aposta: { q: "Onde esse remédio pega?", ops: ["No fígado, na fabricação dos fatores de coagulação", "Na plaqueta", "Na hemácia"], certa: 1 },
    cena: { tit: "Com o remédio", painel: [["Tromboxano A₂", "cai"], ["Plaquetas chamadas", "cai"], ["Tampão de plaquetas", "cai", "mais lento"], ["Tempo de sangramento", "sobe"]] },
    inv: {
      tipo: "cadeia", andares: ["Alvo", "Plaqueta", "Vaso", "Vida real"],
      elos: ["O remédio bloqueia a produção de tromboxano A₂ na plaqueta", "Menos plaquetas são chamadas e ativadas", "O tampão de plaquetas se forma mais devagar", "Um corte ao fazer a barba sangra por mais tempo"],
      falsos: ["O remédio atrapalha a vitamina K no fígado", "O remédio tira água do plasma"],
      pqf: ["Quem faz isso é a varfarina.", "Ele não mexe no volume de plasma: mexe na plaqueta."],
      lab: "Comece pelo sinal que a plaqueta usa para chamar reforço."
    },
    selo: { ops: ["O tromboxano A₂ chama e ativa novas plaquetas", "As plaquetas em repouso têm a forma de discos lisos", "O megacariócito é a célula grande que solta as plaquetas"], certa: 0 },
    laudo: "O ácido acetilsalicílico reduz o tromboxano A₂ da plaqueta. Sem esse sinal, menos plaquetas se juntam e o tampão demora. Isso dificulta coágulos indesejados dentro das artérias, e também faz um corte sangrar por mais tempo. Uso contínuo, só com indicação médica.",
    virada: { q: "Antes de uma cirurgia, por que a equipe pode mandar suspender esse remédio?", ops: ["Para as plaquetas voltarem a formar bem o tampão", "Para o sangue engrossar e a pressão subir durante a operação", "Para subir as hemácias"], certa: 0, pq: "Com o tampão normal, o risco de sangrar na cirurgia é menor.", pqs: { 1: "Ele não muda a viscosidade nem a pressão.", 2: "Ele não age na produção de hemácias." } }
  },
  {
    id: "s104", nv: 1, bloom: "entender", tit: "Quem pode doar para quem?", onde: "Bolsa de sangue",
    boato: { quem: "Colega de turma", fala: "Sangue é tudo igual. Na emergência, qualquer bolsa serve para qualquer pessoa." },
    aposta: { q: "Uma pessoa do tipo A recebe hemácias do tipo B. O que acontece?", ops: ["Nada: hemácia é tudo igual, em qualquer pessoa do mundo", "Os anticorpos dela grudam nas hemácias recebidas", "As hemácias viram do tipo A"], certa: 1 },
    cena: { tit: "Tipo A recebe tipo B", painel: [["Hemácia doada", "ok", "antígeno B"], ["Plasma de quem recebe", "ok", "anticorpo anti-B"], ["Aglutinação", "sobe"]] },
    inv: { tipo: "pares", regra: "A hemácia leva na membrana o antígeno do seu tipo. O plasma leva anticorpos contra o antígeno que a pessoa não tem.",
      pistas: ["O plasma de quem é do tipo A tem anticorpo anti-B", "A bolsa ficou guardada na geladeira do hospital por duas semanas", "A transfusão foi feita em um braço só"], certa: 0,
      alibis: { 1: "O tempo de geladeira não fala de antígeno nem de anticorpo.", 2: "O braço escolhido não muda o tipo do sangue." }, lab: "A regra fala de antígeno e de anticorpo. Qual pista fala de um deles?" },
    laudo: "O tipo A tem antígeno A na hemácia e anticorpo anti-B no plasma. Se receber hemácias B, os anticorpos grudam nelas e elas aglutinam. Por isso o tipo é conferido antes de toda transfusão.",
    virada: { q: "As hemácias do tipo O podem ser doadas a todos os tipos porque...", ops: ["Não têm antígeno A nem B na membrana", "São as maiores hemácias que existem", "Não têm hemoglobina"], certa: 0, pq: "Sem antígeno A ou B, os anticorpos não têm onde grudar.", pqs: { 1: "O tamanho não define o tipo.", 2: "Toda hemácia leva hemoglobina." } }
  },
  {
    id: "s204", nv: 2, bloom: "aplicar", tit: "Doou hoje, corre amanhã?", onde: "Depois da doação",
    boato: { quem: "Colega de equipe", fala: "Doou sangue, tomou um suco e pronto: no dia seguinte está tudo de volta." },
    aposta: { q: "Depois de doar, o que volta primeiro ao normal?", ops: ["O volume de plasma", "O total de hemácias", "Os dois, no mesmo dia"], certa: 0 },
    cenaAntes: { tit: "Antes de doar", painel: [["Volume de plasma", "igual"], ["Total de hemácias", "igual"], ["EPO", "igual"]] },
    cena: { tit: "Dois dias depois", painel: [["Volume de plasma", "ok", "já voltou"], ["Total de hemácias", "cai", "ainda falta"], ["EPO", "sobe", "manda fabricar"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir plasma e hemácias em separado, nos dias seguintes à doação", "Perguntar ao doador se ele se sente bem no dia seguinte da doação", "Medir a pressão do doador logo depois"], certa: 0, pqs: { 1: "Sentir-se bem não mostra quantas hemácias voltaram.", 2: "A pressão não separa plasma de hemácia." } },
      mudanca: "Retirar uma bolsa de sangue", resultado: "O plasma volta em um ou dois dias, com água e sais. As hemácias precisam ser fabricadas na medula: levam semanas. Nesse tempo, o sangue carrega menos oxigênio.",
      leituras: [["Volume de plasma, em 2 dias", "igual"], ["Total de hemácias, em 2 dias", "cai"], ["EPO", "sobe"]], lab: "Água se repõe bebendo. E célula, como se repõe?" },
    selo: { ops: ["Fabricar hemácias na medula leva dias a semanas", "O plasma é mais da metade do volume do sangue", "A hemoglobina dá a cor vermelha ao sangue"], certa: 0 },
    laudo: "O volume volta depressa porque é água e sais. As hemácias não: a EPO sobe e a medula leva semanas para repor. Por isso o esforço máximo pode cair por um tempo depois da doação, mesmo com a pessoa se sentindo bem.",
    virada: { q: "Qual esforço sente mais a falta dessas hemácias?", ops: ["Uma corrida longa em ritmo forte", "Um salto vertical, feito uma vez só e com descanso", "Um arremesso"], certa: 0, pq: "Esforço longo depende do oxigênio que o sangue leva.", pqs: { 1: "O salto dura menos de um segundo.", 2: "O arremesso quase não depende de oxigênio." } }
  },
  {
    id: "s304", nv: 3, bloom: "analisar", tit: "Do tampão à rede", onde: "Coagulação",
    boato: { quem: "Primo", fala: "Quem para o sangramento é a plaqueta. O resto do sangue só assiste." },
    aposta: { q: "O tampão de plaquetas sozinho é...", ops: ["Firme e definitivo, capaz de segurar o corte por vários dias", "Frouxo: precisa de uma rede para firmar", "Feito de fibrina"], certa: 1 },
    cena: { tit: "Hemostasia secundária", painel: [["Protrombina", "cai", "vira trombina"], ["Trombina", "sobe"], ["Fibrinogênio", "cai", "vira fibrina"], ["Rede de fibrina", "sobe", "firma o tampão"]] },
    inv: { tipo: "cadeia", elos: ["A lesão ativa os fatores da coagulação, em cascata", "A protrombina vira trombina", "A trombina transforma o fibrinogênio em fibrina", "Os fios de fibrina formam uma rede sobre o tampão", "O coágulo fica firme"],
      falsos: ["As plaquetas viram fibrina", "A hemoglobina endurece e fecha o corte"], pqf: ["A fibrina vem do fibrinogênio do plasma.", "A hemoglobina carrega gases; não faz coágulo."], lab: "Duas trocas de nome seguidas: quem vira trombina, e o que a trombina faz?" },
    selo: { ops: ["A trombina transforma fibrinogênio em fibrina", "As plaquetas vivem cerca de dez dias no sangue", "O baço retira do sangue as hemácias que envelheceram"], certa: 0 },
    laudo: "O tampão de plaquetas é a primeira resposta, mas é frouxo. A cascata da coagulação gera trombina, que transforma o fibrinogênio em fios de fibrina. A rede prende o tampão e forma o coágulo firme.",
    virada: { q: "Os fatores da coagulação são fabricados no fígado. Com o fígado muito doente, o sangramento tende a...", ops: ["Demorar mais a parar", "Parar mais depressa do que o normal, por excesso de fibrina", "Não mudar"], certa: 0, pq: "Menos fatores, menos trombina e menos fibrina.", pqs: { 1: "Faltam fatores, não sobram.", 2: "A cascata depende do que o fígado fabrica." } }
  },
  {
    id: "s404", nv: 4, bloom: "avaliar", tit: "Quem subiu no hemograma?", onde: "Leucograma",
    boato: { quem: "Tia", fala: "Glóbulo branco alto é sempre infecção por bactéria." },
    dado: "Uma criança com verminose e coceira de alergia. No hemograma, só um tipo de leucócito está acima da faixa.",
    aposta: { q: "Qual leucócito subiu?" },
    cena: { tit: "Cada um, uma tarefa", painel: [["Neutrófilo", "ok", "bactéria"], ["Linfócito", "ok", "vírus, memória"], ["Eosinófilo", "ok", "verme, alergia"], ["Monócito", "ok", "vira macrófago"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Neutrófilo: primeira linha contra bactérias", "Linfócito: resposta a vírus e memória", "Eosinófilo: parasitas e alergias", "Monócito: vira macrófago no tecido"], culpado: 2,
      pistas: ["Não há febre nem pus em lugar nenhum", "Não há sinal de virose: nada de coriza, tosse ou dor no corpo", "Ninguém observou restos de tecido para limpar ou ferida aberta", "A coleta foi feita em jejum"], ruido: 3, alibi: { 0: 0, 1: 1, 3: 2 },
      porque: { 0: "Neutrófilo sobe em infecção por bactéria, com febre e pus.", 1: "Linfócito sobe mais nas viroses.", 3: "O monócito age na limpeza dos tecidos." }, lab: "Verme e alergia juntos. Qual célula cuida dos dois?" },
    laudo: "Parasita e alergia fazem subir os eosinófilos. O leucograma não diz só que há defesa em ação: o tipo de célula que sobe dá a pista do que o corpo está enfrentando.",
    virada: { q: "Numa infecção por bactéria, com febre e pus, quem costuma subir?", ops: ["Os neutrófilos", "Os eosinófilos e os basófilos, ao mesmo tempo", "As plaquetas"], certa: 0, pq: "São a primeira linha contra bactérias.", pqs: { 1: "Esses respondem a parasitas e alergias.", 2: "Plaqueta é da hemostasia." } }
  },
  {
    id: "s504", nv: 5, bloom: "avaliar", tit: "O comprimido das fezes escuras", onde: "Do fôlego à medula", sentido: "inv",
    boato: { quem: "Colega de treino", fala: "Fezes escuras e mais fôlego? Deve ser algum estimulante." },
    dado: "Ela começou um comprimido receitado depois de um exame de sangue. As fezes ficaram escuras. Em algumas semanas, o cansaço diminuiu e a subida da ladeira ficou mais fácil.",
    dado_lic: "Uma aluna do ensino médio, sempre cansada na aula de Educação Física, começou um comprimido receitado depois de um exame de sangue. As fezes ficaram escuras. Em algumas semanas, ela passou a acompanhar a turma na corrida.",
    aposta: { q: "Que comprimido explica as duas coisas?", ops: ["Cafeína em dose alta, tomada todos os dias de manhã", "Ferro", "Vitamina C"], certa: 1 },
    cena: { tit: "Com o ferro", painel: [["Ferro disponível", "sobe"], ["Hemoglobina por hemácia", "sobe"], ["Oxigênio levado", "sobe"], ["Cansaço", "cai"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Sangue", "Medula", "Alvo"], elos: ["O cansaço diminui e o fôlego melhora", "As fezes escurecem, pelo ferro que não foi absorvido", "O sangue passa a levar mais oxigênio", "A medula monta hemácias com mais hemoglobina", "O ferro do comprimido repõe o que faltava"],
      falsos: ["O comprimido acelerou o coração", "O comprimido aumentou o plasma"], pqf: ["Estimulante age em horas, não em semanas.", "Mais plasma diluiria a hemoglobina."], lab: "O efeito levou semanas. O que no sangue leva semanas para ser fabricado?" },
    selo: { ops: ["O ferro fica no centro do grupo heme da hemoglobina", "A hemácia tem a forma de um disco de duas faces côncavas", "A medula vermelha fica dentro dos ossos"], certa: 0 },
    laudo: "Sem ferro, a medula monta hemácias com pouca hemoglobina, e o sangue leva menos oxigênio. Com o ferro reposto, as hemácias novas saem completas. Leva semanas porque depende de fabricar células. O ferro que sobra no intestino escurece as fezes. Só com exame e receita.",
    virada: { q: "Por que a melhora não aparece no dia seguinte?", ops: ["Porque depende de a medula fabricar hemácias novas", "Porque o ferro só é absorvido uma vez por mês, e em jejum", "Porque o fôlego não depende do sangue"], certa: 0, pq: "Hemácia nova leva dias para ficar pronta, e são muitas.", pqs: { 1: "A absorção acontece todos os dias.", 2: "O sangue leva o oxigênio do fôlego." } }
  },
  {
    id: "s105", nv: 1, bloom: "entender", tit: "A célula que não se conserta", onde: "Hemácia",
    boato: { quem: "Colega de turma", fala: "A hemácia é uma célula como outra qualquer: quando estraga, ela mesma se conserta e se divide." },
    aposta: { q: "A hemácia madura consegue se dividir?", ops: ["Sim, a cada poucos dias, dentro dos vasos do corpo", "Não: ela não tem núcleo", "Só no baço"], certa: 1 },
    cena: { tit: "Vida de hemácia", painel: [["Núcleo", "cai", "não tem"], ["Tempo de vida", "ok", "cerca de 120 dias"], ["Retirada", "ok", "no baço"], ["Reposição", "ok", "pela medula"]] },
    inv: { tipo: "pares", regra: "A hemácia madura não tem núcleo. Por isso não se divide nem se conserta: vive cerca de 120 dias e é retirada pelo baço.",
      pistas: ["Ao microscópio, a hemácia madura aparece sem núcleo", "A hemácia tem a forma de um disco, mais fino no centro do que na borda", "O sangue tem milhões de hemácias em cada gota"], certa: 0,
      alibis: { 1: "A forma ajuda na troca de gases; não fala de divisão.", 2: "A quantidade não diz como ela é reposta." }, lab: "Para se dividir, a célula precisa de quê?" },
    laudo: "Sem núcleo, a hemácia não fabrica proteína nova nem se divide. Ela dura cerca de 120 dias. As velhas são retiradas pelo baço e a medula óssea vermelha repõe, o tempo todo.",
    virada: { q: "Então, de onde vêm as hemácias novas?", ops: ["Da medula óssea vermelha", "Da divisão das hemácias que já circulam no sangue", "Do fígado do adulto"], certa: 0, pq: "É na medula que a célula-tronco dá origem às hemácias.", pqs: { 1: "Sem núcleo, a hemácia não se divide.", 2: "No adulto a produção é na medula." } }
  },
  {
    id: "s205", nv: 2, bloom: "aplicar", tit: "Hematócrito de quem suou", onde: "Depois do treino no calor",
    boato: { quem: "Colega de treino", fala: "Hematócrito subiu depois do treino? Fabricou hemácia. Está mais forte." },
    aposta: { q: "A pessoa desidrata e perde plasma. As hemácias são as mesmas. O hematócrito...", ops: ["Sobe", "Cai", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Hidratado", painel: [["Volume de plasma", "igual"], ["Total de hemácias", "igual"], ["Hematócrito", "igual"]] },
    cena: { tit: "Desidratado", painel: [["Volume de plasma", "cai"], ["Total de hemácias", "igual", "as mesmas"], ["Hematócrito", "sobe", "mais concentrado"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Hidratar a pessoa e medir o hematócrito de novo", "Medir o hematócrito mais uma vez, na mesma hora e do mesmo jeito", "Contar os batimentos"], certa: 0, pqs: { 1: "Repetir a medida não separa concentração de produção.", 2: "O pulso não mede hemácia." } },
      mudanca: "Perder plasma pelo suor", resultado: "O hematócrito é a parte do sangue ocupada pelas hemácias. Com menos plasma em volta, as mesmas hemácias ocupam uma fração maior. Hidratando, o valor volta.",
      leituras: [["Volume de plasma", "cai"], ["Total de hemácias", "igual"], ["Hematócrito", "sobe"]], lab: "Hematócrito é uma proporção. O que muda quando o líquido diminui?" },
    selo: { ops: ["O hematócrito é quanto do sangue é hemácia", "A EPO é feita nos rins quando falta oxigênio", "O ferro faz parte do heme"], certa: 0 },
    laudo: "Fabricar hemácias leva dias. Num treino, o que muda depressa é o plasma. Menos plasma, hematócrito mais alto, com as mesmas hemácias. É o contrário de quando o plasma aumenta e dilui o sangue.",
    virada: { q: "E na anemia, sem desidratação, o hematócrito fica...", ops: ["Baixo", "Alto, porque as hemácias ficam bem mais concentradas", "Igual"], certa: 0, pq: "Há menos hemácias para o mesmo volume.", pqs: { 1: "Na anemia faltam hemácias.", 2: "A proporção muda." } }
  },
  {
    id: "s305", nv: 3, bloom: "analisar", tit: "A encomenda de hemácias", onde: "Do rim à medula",
    boato: { quem: "Colega de turma", fala: "Quem percebe que falta hemácia é a própria medula, sozinha." },
    aposta: { q: "Quem percebe a falta de oxigênio e manda fabricar hemácias?", ops: ["O pulmão, que mede o ar que entra a cada respiração", "O rim", "O coração"], certa: 1 },
    cena: { tit: "Fabricando hemácias", painel: [["Oxigênio que chega ao rim", "cai"], ["EPO", "sobe"], ["Medula vermelha", "sobe", "trabalha mais"], ["Hemácias", "sobe", "em dias"]] },
    inv: { tipo: "cadeia", elos: ["Chega menos oxigênio ao rim", "O rim libera mais eritropoetina", "A eritropoetina estimula a medula óssea vermelha", "Os eritroblastos amadurecem e viram reticulócitos", "Os reticulócitos viram hemácias maduras no sangue"],
      falsos: ["O baço fabrica as hemácias novas", "A hemácia velha se divide em duas"], pqf: ["O baço retira as velhas; não fabrica as novas.", "Sem núcleo, a hemácia não se divide."], lab: "Quem sente a falta, qual hormônio leva o recado e onde fica a fábrica?" },
    selo: { ops: ["A eritropoetina é o estímulo principal para fabricar hemácias", "A hemoglobina tem quatro cadeias de globina", "O plasma leva proteínas e sais"], certa: 0 },
    laudo: "O rim percebe a falta de oxigênio e libera eritropoetina. Ela faz a medula vermelha acelerar: célula-tronco, eritroblasto, reticulócito e hemácia madura. A fábrica precisa de ferro, vitamina B12 e ácido fólico para entregar a encomenda.",
    virada: { q: "Com os rins muito doentes, o que tende a acontecer com as hemácias?", ops: ["Caem: falta eritropoetina", "Sobem, porque o rim doente deixa de eliminar as hemácias velhas", "Não mudam"], certa: 0, pq: "Sem o hormônio, a medula recebe menos estímulo.", pqs: { 1: "Quem retira as velhas é o baço.", 2: "A produção depende da EPO." } }
  },
  {
    id: "s405", nv: 4, bloom: "avaliar", tit: "Que anemia é essa?", onde: "Hemograma",
    boato: { quem: "Vizinha", fala: "Anemia é sempre falta de ferro. É só comer feijão e fígado." },
    dado: "Ela não come nada de origem animal há anos e não toma suplemento. No exame, poucas hemácias, e elas são grandes e imaturas. Os rins funcionam bem.",
    aposta: { q: "O que está faltando para a medula?" },
    cena: { tit: "O que a fábrica precisa", painel: [["Ferro", "ok", "faz parte do heme"], ["B12 e ácido fólico", "ok", "para a célula se dividir"], ["Eritropoetina", "ok", "dá a ordem"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Falta de ferro: hemácias pequenas e pálidas", "Falta de vitamina B12 ou de ácido fólico: hemácias grandes e imaturas", "Falta de eritropoetina, por doença dos rins"], culpado: 1,
      pistas: ["As hemácias são grandes, e não pequenas e pálidas", "Os rins funcionam bem", "O exame foi colhido de manhã"], ruido: 2, alibi: { 0: 0, 2: 1 },
      porque: { 0: "Na falta de ferro as hemácias são pequenas e pálidas.", 2: "Com rins bons, a eritropoetina não é o problema." }, lab: "O tamanho da hemácia e o estado do rim: uma pista para cada suspeito." },
    laudo: "É a anemia megaloblástica. A vitamina B12 e o ácido fólico são necessários para fazer DNA e a célula se dividir. Sem eles, saem hemácias grandes, imaturas e que funcionam mal. Nem toda anemia é falta de ferro: o tamanho da hemácia dá a pista.",
    virada: { q: "Na anemia por falta de ferro, as hemácias são...", ops: ["Pequenas e pálidas", "Grandes e imaturas, como na falta de vitamina B12", "Normais"], certa: 0, pq: "Sem ferro falta hemoglobina para encher a célula.", pqs: { 1: "Isso é da falta de B12 ou de ácido fólico.", 2: "A falta de ferro muda o tamanho e a cor." } }
  },
  {
    id: "s505", nv: 5, bloom: "avaliar", tit: "A injeção que age na hora", onde: "Da picada à trombina", sentido: "inv",
    boato: { quem: "Acompanhante", fala: "Remédio para afinar o sangue é tudo igual: demora dias e é sempre comprimido." },
    dado: "No hospital, ele recebe uma injeção para evitar trombose. O efeito começa quase na hora. Os lugares de picada sangram um pouco mais e demoram a parar.",
    aposta: { q: "Que anticoagulante age assim?", ops: ["Varfarina, tomada em comprimido todos os dias à noite", "Heparina", "Ferro"], certa: 1 },
    cena: { tit: "Com heparina", painel: [["Antitrombina", "sobe", "mais ativa"], ["Trombina e fator Xa", "cai", "bloqueados"], ["Fibrina", "cai"], ["Tempo para parar de sangrar", "sobe"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Sangue", "Sangue", "Alvo"], elos: ["As picadas demoram mais a parar de sangrar", "O efeito começou quase na hora da injeção", "A rede de fibrina se forma menos", "A trombina e o fator Xa ficam bloqueados", "A heparina se liga à antitrombina e aumenta a ação dela"],
      falsos: ["O remédio destruiu as plaquetas", "O fígado parou de fabricar os fatores"], pqf: ["As plaquetas continuam lá.", "Isso levaria dias: aqui o efeito foi imediato."], lab: "Efeito na hora: o alvo já estava pronto no sangue. Quem transforma fibrinogênio em fibrina?" },
    selo: { ops: ["A trombina transforma o fibrinogênio em fibrina", "As plaquetas formam o primeiro tampão", "O fígado fabrica os fatores da coagulação"], certa: 0 },
    laudo: "A heparina se liga à antitrombina e bloqueia a trombina e o fator Xa: o fibrinogênio não vira fibrina. Como age sobre o que já está no sangue, o efeito é quase imediato. A varfarina age no fígado, na fabricação dos fatores, e por isso demora horas a dias.",
    virada: { q: "Por que a varfarina demora mais que a heparina?", ops: ["Ela reduz a fabricação dos fatores, e os que já circulam ainda duram", "Porque ela precisa atravessar a pele antes de chegar ao sangue", "Porque ela age nas hemácias"], certa: 0, pq: "Os fatores prontos continuam no sangue por um tempo.", pqs: { 1: "Ela é tomada por boca.", 2: "O alvo são os fatores feitos no fígado." } }
  }
];
