/* Série de cartões · Osso, cálcio e articulações */
window.CARTOES = {
  u: "osteoarticular", titulo: "Osso, cálcio e articulações",
  lado: [
    { nome: "Que célula faz isso?", como: "Constrói, vigia ou desmonta.", bloom: "compreender", pergunta: "Qual célula do osso faz isso?", colunas: ["Osteoblasto", "Osteócito", "Osteoclasto"], cartas: [
      { t: "Deposita matriz nova, rica em colágeno.", c: 0, pq: "O osteoblasto é quem constrói." },
      { t: "Dissolve o osso com ácido e enzimas.", c: 2, pq: "O osteoclasto é quem desmonta." },
      { t: "Fica preso dentro da matriz e sente a carga.", c: 1, pq: "O osteócito é o vigia: percebe a deformação do osso." },
      { t: "É ligado pelo RANKL.", c: 2, pq: "O RANKL ativa o osteoclasto. A OPG faz o contrário." },
      { t: "Avisa as outras células quando um trecho do osso é pouco usado.", c: 1, pq: "O osteócito manda os sinais que chamam quem constrói ou quem desmonta." },
      { t: "Fica cercado pela matriz que produziu e muda de função.", c: 0, pq: "O osteoblasto preso na própria matriz vira osteócito." }] },
    { nome: "Sobe ou baixa o cálcio?", como: "Hormônios e células.", bloom: "compreender", pergunta: "O que isso faz com o cálcio do sangue?", colunas: ["Sobe o cálcio", "Baixa o cálcio"], cartas: [
      { t: "As paratireoides soltam mais PTH.", c: 0, pq: "O PTH tira cálcio do osso e segura cálcio no rim." },
      { t: "O rim ativa mais vitamina D (calcitriol).", c: 0, pq: "O calcitriol faz o intestino absorver mais cálcio." },
      { t: "A tireoide solta calcitonina.", c: 1, pq: "A calcitonina freia o osteoclasto: menos cálcio sai do osso." },
      { t: "Os osteoclastos ficam mais ativos.", c: 0, pq: "Osso reabsorvido libera cálcio no sangue." },
      { t: "Os osteoblastos mineralizam muita matriz nova.", c: 1, pq: "O cálcio sai do sangue e vai para o osso." },
      { t: "O rim passa a perder mais cálcio na urina.", c: 1, pq: "O que sai na urina deixa de estar no sangue." }] },
    { nome: "Ganha ou perde osso?", como: "A carga decide.", bloom: "compreender", pergunta: "O que acontece com a massa óssea?", colunas: ["Ganha massa", "Perde massa"], cartas: [
      { t: "Treino com saltos, três vezes por semana.", c: 0, pq: "Impacto deforma o osso e estimula quem constrói." },
      { t: "Musculação com carga, por meses.", c: 0, pq: "O músculo puxa o osso com força: é carga também." },
      { t: "Meses de cama, sem ficar de pé.", c: 1, pq: "Sem carga, o osso entende que está sobrando e é reabsorvido." },
      { t: "Astronauta, seis meses sem gravidade.", c: 1, pq: "Sem peso, pernas e coluna perdem massa rapidamente." },
      { t: "Ginasta treinando aterrissagens.", c: 0, pq: "Impacto alto e repetido: forte estímulo ao osso." },
      { t: "Queda do estrogênio na menopausa.", c: 1, pq: "Sem o freio do estrogênio, o osteoclasto reabsorve mais." }] }
  ],
  domino: [
    { nome: "O cálcio do sangue", como: "PTH e vitamina D.", bloom: "analisar", correntes: [
      { gatilho: "O cálcio livre do sangue cai.", elos: ["As paratireoides percebem a queda.", "Elas soltam mais PTH.", "O osteoclasto fica mais ativo.", "O osso libera cálcio.", "O cálcio do sangue volta a subir."], falsos: ["A tireoide solta calcitonina.", "O osteoblasto guarda mais cálcio no osso."], fecho: "O osso é o cofre. O PTH é quem abre o cofre quando o sangue precisa." },
      { gatilho: "O sol bate na pele.", elos: ["A pele produz vitamina D₃.", "O fígado faz a primeira ativação.", "O rim faz a segunda e forma o calcitriol.", "O calcitriol abre o intestino para o cálcio.", "Mais cálcio da comida chega ao sangue."], falsos: ["A vitamina D já sai da pele pronta para agir.", "O calcitriol fecha o intestino para o cálcio."], fecho: "Vitamina D só age depois de ativada no fígado e no rim." }] },
    { nome: "Use ou perca", como: "O osso responde à carga.", bloom: "analisar", correntes: [
      { gatilho: "Você começa a treinar com impacto.", elos: ["O osso deforma um pouquinho a cada aterrissagem.", "O líquido corre nos canalículos do osso.", "O osteócito sente e manda sinal.", "O osteoblasto deposita osso novo ali.", "O osso fica mais denso onde recebe carga."], falsos: ["O osteoclasto reabsorve o osso que recebeu carga.", "O osso cresce em comprimento."], fecho: "O osso ganha massa onde é cobrado." },
      { gatilho: "Uma pessoa passa meses na cama.", elos: ["O osso quase não recebe carga.", "O osteócito sinaliza que aquele osso está sobrando.", "O osteoclasto reabsorve mais do que o osteoblasto repõe.", "A massa óssea cai.", "O risco de fratura sobe."], falsos: ["O osteoblasto compensa e o osso fica mais denso.", "O cálcio do osso para de se mexer."], fecho: "Sem carga, o osso perde massa. E perde rápido." }] },
    { nome: "Quando falta", como: "Estrogênio e vitamina D.", bloom: "analisar", correntes: [
      { gatilho: "Na menopausa, o estrogênio cai.", elos: ["O freio sobre o osteoclasto diminui.", "O osteoclasto vive mais e reabsorve mais.", "A reabsorção passa a formação.", "As trabéculas afinam e se desconectam.", "O osso quebra com uma queda simples."], falsos: ["O osteoblasto passa a construir mais.", "O osso fica mais denso."], fecho: "Osteoporose é desequilíbrio: desmonta-se mais do que se constrói." },
      { gatilho: "Uma criança fica muito tempo sem vitamina D.", elos: ["O intestino absorve pouco cálcio.", "O PTH sobe para segurar o cálcio do sangue.", "Falta cálcio e fosfato para mineralizar a matriz nova.", "O osso novo fica mole.", "As pernas entortam com o peso do corpo."], falsos: ["O osso fica duro e quebradiço.", "O intestino absorve mais cálcio."], fecho: "No raquitismo há matriz, mas falta mineral: o osso dobra." }] }
  ],
  ponto: [
    { nome: "Quanto estimula o osso?", como: "Da falta de carga ao impacto.", bloom: "avaliar", pergunta: "Qual situação estimula mais o osso a ganhar massa?", polos: ["Estimula menos", "Estimula mais"], casos: [
      { t: "Astronauta sem gravidade", p: 1, pq: "Sem carga nenhuma: o osso perde massa." },
      { t: "Natação", p: 2, pq: "Há força muscular, mas a água tira o impacto." },
      { t: "Caminhada", p: 3, pq: "Carga do peso do corpo, com impacto baixo." },
      { t: "Corrida", p: 4, pq: "Cada passada bate com duas a três vezes o peso do corpo." },
      { t: "Saltos e aterrissagens", p: 5, pq: "Impacto alto e rápido: o maior estímulo." }] },
    { nome: "Quanto a articulação mexe?", como: "Da que quase não mexe à mais móvel.", bloom: "avaliar", pergunta: "Qual articulação tem mais liberdade de movimento?", polos: ["Mexe menos", "Mexe mais"], casos: [
      { t: "Sutura do crânio", p: 1, pq: "Fibrosa: no adulto, praticamente não se move." },
      { t: "Sínfise púbica", p: 2, pq: "Cartilaginosa: cede só um pouco." },
      { t: "Cotovelo (dobrar e esticar)", p: 3, pq: "Sinovial em dobradiça: um eixo." },
      { t: "Punho", p: 4, pq: "Sinovial com dois eixos: dobra, estica e vai para os lados." },
      { t: "Ombro", p: 5, pq: "Sinovial esférica, três eixos: a mais móvel do corpo." }] },
    { nome: "Do menor ao maior", como: "A arquitetura do osso.", bloom: "avaliar", pergunta: "Qual o tamanho de cada estrutura do osso?", polos: ["Menor", "Maior"], casos: [
      { t: "Cristal de hidroxiapatita", p: 1, pq: "É o mineral: cristais minúsculos de cálcio e fosfato." },
      { t: "Fibrila de colágeno", p: 2, pq: "Os cristais se depositam ao longo dela." },
      { t: "Lamela", p: 3, pq: "Uma camada de fibrilas, todas na mesma direção." },
      { t: "Ósteon", p: 4, pq: "Várias lamelas em volta de um canal com vaso e nervo." },
      { t: "Diáfise do fêmur", p: 5, pq: "Osso compacto, feito de milhares de ósteons." }] }
  ]
};
