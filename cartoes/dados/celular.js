/* Série de cartões · Membrana, potenciais e sinapse */
window.CARTOES = {
  u: "celular", titulo: "Membrana, potenciais e sinapse",
  lado: [
    { nome: "Como atravessa?", como: "Passivo, bomba ou vesícula.", bloom: "compreender", pergunta: "Como isso atravessa a membrana?", colunas: ["Passivo (sem ATP)", "Bomba (gasta ATP)", "Em vesícula"], cartas: [
      { t: "O O₂ passa do alvéolo para o sangue.", c: 0, pq: "Difusão simples: vai de onde tem mais para onde tem menos." },
      { t: "A célula joga 3 Na⁺ para fora e traz 2 K⁺ para dentro.", c: 1, pq: "Vai contra o gradiente. A bomba de Na⁺/K⁺ quebra ATP para isso." },
      { t: "O macrófago engole uma bactéria inteira.", c: 2, pq: "É grande demais para canal ou carreador: entra embrulhada em membrana (fagocitose)." },
      { t: "A glicose entra na fibra muscular pelo GLUT4.", c: 0, pq: "Difusão facilitada: precisa do carreador, mas vai a favor do gradiente." },
      { t: "O neurônio solta neurotransmissor na fenda.", c: 2, pq: "A vesícula se funde com a membrana e despeja o conteúdo (exocitose)." },
      { t: "A água entra na hemácia quando o meio fica diluído.", c: 0, pq: "Osmose: a água vai para o lado mais concentrado, sem gastar ATP." }] },
    { nome: "Incha ou murcha?", como: "O meio muda, a célula responde.", bloom: "compreender", pergunta: "O que acontece com a célula?", colunas: ["Incha", "Fica igual", "Murcha"], cartas: [
      { t: "Hemácia colocada em água pura.", c: 0, pq: "Fora não tem soluto: a água entra. Pode até estourar." },
      { t: "Hemácia em soro fisiológico (NaCl 0,9 %).", c: 1, pq: "Mesma concentração dos dois lados: entra e sai a mesma água." },
      { t: "Hemácia em solução de NaCl 3 %.", c: 2, pq: "Fora está mais concentrado: a água sai da célula." },
      { t: "Hemácia em NaCl 0,45 %.", c: 0, pq: "É metade do soro fisiológico: meio diluído, a água entra." },
      { t: "Numa prova longa, você bebe água demais e o Na⁺ do sangue cai. Suas células…", c: 0, pq: "O sangue ficou diluído em relação à célula: a água entra." },
      { t: "Você fica muito tempo sem beber água e o plasma concentra. Suas células…", c: 2, pq: "O lado de fora ficou mais concentrado: a água sai da célula." }] },
    { nome: "Graduado ou de ação?", como: "Dois sinais elétricos, dois comportamentos.", bloom: "compreender", pergunta: "De qual potencial é isso?", colunas: ["Potencial graduado", "Potencial de ação"], cartas: [
      { t: "Dois sinais fracos chegam juntos e o efeito soma.", c: 0, pq: "O graduado pode somar. O de ação é sempre do mesmo tamanho." },
      { t: "Ou acontece inteiro, ou não acontece.", c: 1, pq: "É o tudo ou nada: passou do limiar, dispara completo." },
      { t: "Vai enfraquecendo conforme se afasta do ponto onde nasceu.", c: 0, pq: "O graduado perde força pelo caminho." },
      { t: "Percorre o axônio inteiro com o mesmo tamanho.", c: 1, pq: "Ele se renova a cada trecho, porque novos canais de Na⁺ abrem." },
      { t: "Um estímulo mais forte dá uma resposta maior.", c: 0, pq: "O tamanho do graduado acompanha o estímulo." },
      { t: "Logo depois dele, a membrana fica um instante sem responder.", c: 1, pq: "É o período refratário: os canais de Na⁺ ficam travados." }] }
  ],
  domino: [
    { nome: "Portas e água", como: "Insulina, glicose e osmose.", bloom: "analisar", correntes: [
      { gatilho: "A insulina liga no receptor da fibra muscular.", elos: ["O sinal passa para dentro da célula.", "Vesículas com GLUT4 vão até a membrana.", "Aparece mais GLUT4 na membrana.", "Mais glicose entra na célula.", "A glicose do sangue cai."], falsos: ["A insulina entra e carrega a glicose.", "A glicose sai da célula."], fecho: "A insulina não carrega a glicose. Ela manda a porta (GLUT4) para a membrana." },
      { gatilho: "Você põe uma hemácia em água pura.", elos: ["O lado de fora fica menos concentrado que o de dentro.", "A água entra por osmose.", "A hemácia incha.", "A membrana estica até o limite.", "A hemácia estoura (hemólise)."], falsos: ["O sal sai da hemácia e ela murcha.", "A água sai da hemácia."], fecho: "Quem manda no sentido da água é o soluto que não atravessa." }] },
    { nome: "Disparo e sinapse", como: "Do limiar ao neurotransmissor.", bloom: "analisar", correntes: [
      { gatilho: "Um estímulo leva a membrana até o limiar.", elos: ["Os canais de Na⁺ com comporta de voltagem abrem.", "O Na⁺ entra depressa.", "O interior fica positivo (despolariza).", "Os canais de Na⁺ travam e os de K⁺ abrem.", "O K⁺ sai e o interior volta a ficar negativo."], falsos: ["O K⁺ entra e despolariza a célula.", "A bomba de Na⁺/K⁺ faz o disparo."], fecho: "Na⁺ entra e despolariza. K⁺ sai e repolariza." },
      { gatilho: "O potencial de ação chega ao terminal do axônio.", elos: ["Os canais de Ca²⁺ do terminal abrem.", "O Ca²⁺ entra no terminal.", "As vesículas se fundem com a membrana.", "O neurotransmissor cai na fenda.", "Ele liga no receptor da outra célula."], falsos: ["O neurotransmissor atravessa direto pela bicamada.", "O Na⁺ sai do terminal."], fecho: "Sem Ca²⁺ no terminal, a vesícula não solta o neurotransmissor." }] },
    { nome: "Quando algo muda", como: "Doença e hormônio.", bloom: "analisar", correntes: [
      { gatilho: "Na esclerose múltipla, a mielina é destruída.", elos: ["O axônio perde o isolante.", "A corrente vaza pela membrana.", "O impulso deixa de saltar de nó em nó.", "A condução fica lenta ou falha.", "O músculo responde fraco ou atrasado."], falsos: ["O impulso fica mais rápido.", "O axônio fica mais grosso."], fecho: "A mielina é o isolante que faz o impulso saltar. Sem ela, ele atrasa." },
      { gatilho: "A adrenalina liga no receptor da célula do fígado.", elos: ["A proteína G é ativada.", "A enzima da membrana produz AMPc.", "O AMPc liga uma cascata de enzimas.", "O glicogênio é quebrado em glicose.", "O fígado solta glicose no sangue."], falsos: ["A adrenalina entra no núcleo e age no DNA.", "O fígado guarda mais glicogênio."], fecho: "A adrenalina fica do lado de fora. Quem leva o recado para dentro é o AMPc." }] }
  ],
  ponto: [
    { nome: "Quem passa pela bicamada?", como: "Do que passa fácil ao que não passa.", bloom: "avaliar", pergunta: "Quem atravessa a bicamada de lipídios sozinho?", polos: ["Passa fácil", "Não passa sem ajuda"], casos: [
      { t: "O₂", p: 1, pq: "Pequeno e sem carga: passa direto entre os lipídios." },
      { t: "Água", p: 2, pq: "Pequena, mas polar: passa um pouco. A maior parte usa a aquaporina." },
      { t: "Glicose", p: 3, pq: "Grande e polar: quase não passa. Precisa de carreador (GLUT)." },
      { t: "Na⁺", p: 4, pq: "Tem carga: a bicamada barra. Só passa por canal ou bomba." }] },
    { nome: "Velocidade do impulso", como: "Da fibra lenta à mais rápida.", bloom: "avaliar", pergunta: "Qual fibra nervosa conduz mais rápido?", polos: ["Conduz mais devagar", "Conduz mais rápido"], casos: [
      { t: "Fibra C: fina e sem mielina (dor lenta, em queimação)", p: 1, pq: "Fina e sem mielina: a mais lenta, perto de 1 m/s." },
      { t: "Fibra Aδ: fina, com pouca mielina (dor rápida, em pontada)", p: 2, pq: "Já tem mielina, mas é fina." },
      { t: "Fibra Aβ: tato e pressão", p: 3, pq: "Mais grossa e bem mielinizada." },
      { t: "Fibra Aα: motoneurônio que manda no músculo", p: 4, pq: "A mais grossa e mais mielinizada: até 120 m/s." }] },
    { nome: "Da que mais incha à que mais murcha", como: "Cinco soluções, uma hemácia.", bloom: "avaliar", pergunta: "O que acontece com a hemácia em cada solução?", polos: ["Incha mais", "Murcha mais"], casos: [
      { t: "Água pura", p: 1, pq: "Sem soluto fora: entra o máximo de água." },
      { t: "NaCl 0,45 %", p: 2, pq: "Diluída: entra água, mas menos que na água pura." },
      { t: "NaCl 0,9 % (soro fisiológico)", p: 3, pq: "Mesma concentração da célula: fica igual." },
      { t: "NaCl 1,8 %", p: 4, pq: "Mais concentrada que a célula: sai água." },
      { t: "NaCl 3 %", p: 5, pq: "A mais concentrada: sai mais água ainda." }] }
  ]
};
