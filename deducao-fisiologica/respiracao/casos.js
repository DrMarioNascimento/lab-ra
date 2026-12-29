/* Dedução Fisiológica · Respiração e trocas gasosas · banco de casos */
window.JOGO = { chave: "deducao-fisio-respiracao-v1", titulo: "Respiração e trocas gasosas", proxima: "os hormônios entram em cena.", nota: "Os painéis mostram só o sentido da mudança (sobe, cai, para), sem valores, salvo quando o número é a pista." };
window.PATENTES = window.fazPatentes(["Conduz ou troca?", "Mexeu no fole", "O caminho do gás", "Quem tirou o fôlego?", "Da vida real ao alvéolo"]);
window.SEM_RELAMPAGO = [];
window.FATOS = [
  "Traqueia e brônquios conduzem o ar e não trocam gás.",
  "O surfactante é produzido pelo pneumócito tipo II.",
  "O que mais comanda a ventilação é o CO₂.",
  "O oxigênio passa do alvéolo para o sangue por difusão.",
  "Hipoventilar faz o CO₂ do sangue subir.",
  "A maior parte do CO₂ viaja no sangue como bicarbonato.",
  "No músculo ativo, a hemoglobina solta o O₂ com mais facilidade.",
  "O volume residual não sai nem na expiração forçada."
];
window.CASOS = [
  /* ───── Patente 1 · Olho Vivo ───── */
  {
    id: "r101", nv: 1, bloom: "entender", tit: "Fundo ou rapidinho?", onde: "Vias aéreas",
    boato: { quem: "Colega de turma", fala: "Respirar curto e rápido ventila igual a respirar fundo e devagar." },
    aposta: { q: "Dois jeitos movem 6 litros de ar por minuto. Qual leva mais ar novo aos alvéolos?", ops: ["O curto e rápido, porque renova o ar muito mais vezes", "O fundo e devagar", "Os dois levam o mesmo"], certa: 1 },
    cena: { tit: "Mesmos 6 litros por minuto", painel: [["250 mL × 24", "cai", "2,4 L chegam ao alvéolo"], ["500 mL × 12", "sobe", "4,2 L chegam ao alvéolo"]] },
    inv: {
      tipo: "pares", regra: "Os primeiros 150 mL de cada respiração ficam nas vias de condução e não trocam gás.",
      pistas: ["O pulmão direito tem três lobos e o esquerdo tem dois", "Traqueia e brônquios só conduzem: não têm alvéolos", "O ar pode entrar tanto pelo nariz quanto pela boca"], certa: 1,
      alibis: { 0: "O número de lobos não diz onde a troca acontece.", 2: "A porta de entrada não muda quanto ar chega ao alvéolo." },
      lab: "A regra fala de um trecho que só conduz. Qual pista fala dele?"
    },
    laudo: "Em cada respiração, cerca de 150 mL ficam no espaço morto anatômico. Respirando curto, sobra pouco para o alvéolo. Ventilação alveolar = (volume corrente − espaço morto) × frequência.",
    virada: { q: "Respirar por um tubo comprido, como um snorkel longo, faz o espaço morto...", ops: ["Diminuir, porque o tubo guia melhor o ar", "Aumentar", "Ficar igual"], certa: 1, pq: "O tubo é mais um trecho que só conduz.", pqs: { 0: "O tubo soma volume que não troca gás.", 2: "Mais via de condução, mais espaço morto." } }
  },
  {
    id: "r102", nv: 1, bloom: "entender", tit: "A bolha que não fecha", onde: "Alvéolo",
    boato: { quem: "Colega de turma", fala: "O alvéolo fica aberto porque está cheio de ar, como um balão." },
    aposta: { q: "Sem surfactante, os alvéolos tendem a...", ops: ["Estourar, porque nada mais segura a parede", "Fechar", "Ficar como estão"], certa: 1 },
    cena: { tit: "Na parede do alvéolo", painel: [["Água", "cai", "puxa para fechar"], ["Surfactante", "ok", "reduz essa força"], ["Alvéolo", "ok", "fica aberto"]] },
    inv: {
      tipo: "pares", regra: "A água que forra o alvéolo puxa a parede para fechar. O surfactante reduz essa força.",
      pistas: ["Há centenas de milhões de alvéolos em cada pulmão", "O pneumócito tipo II produz o surfactante", "A parede do alvéolo é extremamente fina"], certa: 1,
      alibis: { 0: "A quantidade não explica o que mantém cada um aberto.", 2: "Parede fina ajuda a troca, não segura o alvéolo aberto." },
      lab: "A regra fala do surfactante. Qual pista fala dele?"
    },
    laudo: "A água na parede do alvéolo cria tensão superficial, que tende a fechá-lo. O surfactante, feito pelo pneumócito tipo II, reduz essa tensão e facilita a expansão.",
    virada: { q: "Na parede do alvéolo, quem forma a superfície fina por onde o gás passa?", ops: ["O macrófago alveolar, que também limpa a região", "O pneumócito tipo I", "A célula caliciforme"], certa: 1, pq: "O tipo I é fino e cobre quase toda a área de troca.", pqs: { 0: "O macrófago é a célula de defesa.", 2: "A célula caliciforme faz muco nas vias aéreas." } }
  },
  {
    id: "r103", nv: 1, bloom: "entender", tit: "Quem manda respirar", onde: "Quimiorreceptores",
    boato: { quem: "Colega de natação", fala: "A vontade de respirar vem porque o oxigênio acabou." },
    aposta: { q: "Você prende o ar. O que dá primeiro a vontade de respirar?", ops: ["O oxigênio caindo até quase acabar no sangue", "O CO₂ subindo", "O pulmão vazio"], certa: 1 },
    cena: { tit: "Quem sente o quê", painel: [["CO₂ e H⁺", "sobe", "mandam na ventilação"], ["O₂", "igual", "só pesa quando cai muito"]] },
    inv: {
      tipo: "pares", regra: "O que mais comanda a ventilação é o CO₂ (com o H⁺). O O₂ só pesa quando cai muito.",
      pistas: ["O ar que respiramos tem cerca de 21% de oxigênio", "Na apneia, a vontade vem com o O₂ ainda alto", "O diafragma é o principal músculo da inspiração"], certa: 1,
      alibis: { 0: "Isso descreve o ar, não o que dispara a vontade.", 2: "O músculo executa: não decide quando respirar." },
      lab: "Se a vontade vem com O₂ ainda alto, o O₂ é o gatilho?"
    },
    laudo: "Os quimiorreceptores respondem principalmente ao CO₂ e ao H⁺. Na apneia, a vontade de respirar vem do CO₂ subindo, bem antes de o O₂ cair de verdade.",
    virada: { q: "Quem hiperventila antes de mergulhar em apneia corre risco porque...", ops: ["Baixa o CO₂ e atrasa o aviso de respirar", "Enche demais o sangue de oxigênio e intoxica o cérebro", "Cansa o diafragma"], certa: 0, pq: "Com o aviso atrasado, o O₂ pode cair demais antes da vontade.", pqs: { 1: "A hemoglobina já sai quase saturada: hiperventilar quase não acrescenta O₂.", 2: "O risco é o apagão, não o cansaço." } }
  },

  /* ───── Patente 2 · Faro Fino ───── */
  {
    id: "r201", nv: 2, bloom: "aplicar", tit: "O furo que desinfla", onde: "Pleuras",
    boato: { quem: "Colega de turma", fala: "O pulmão enche porque puxa o ar com a força dele." },
    aposta: { q: "Entra ar entre as duas pleuras de um lado. O pulmão desse lado...", ops: ["Murcha", "Enche mais", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Pleuras intactas", painel: [["Pressão entre as pleuras", "cai", "negativa"], ["Pulmão", "ok", "preso à parede"]] },
    cena: { tit: "Entrou ar entre as pleuras", painel: [["Pressão entre as pleuras", "para", "deixa de ser negativa"], ["Pulmão desse lado", "cai", "recolhe"], ["Outro pulmão", "ok"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Deixar entrar ar entre as pleuras de um lado e comparar os lados", "Tapar o nariz por alguns segundos e medir o volume dos dois pulmões", "Medir apenas o pulmão do lado intacto, antes e depois"], certa: 0, pqs: { 1: "Isso não mexe na ligação entre o pulmão e a parede.", 2: "Sem olhar o lado alterado, não há o que comparar." } },
      mudanca: "Deixar entrar ar",
      resultado: "O pulmão é elástico e tende a recolher. Sem a pressão negativa que o segura na parede, ele murcha. O outro lado segue ventilando.",
      leituras: [["Pressão entre as pleuras", "deixa de ser negativa"], ["Pulmão do outro lado", "ventila normal"], ["Pulmão desse lado", "recolhe"]],
      lab: "O que mantém o pulmão colado na parede do tórax?"
    },
    selo: { ops: ["A pressão negativa entre as pleuras mantém o pulmão preso à parede", "São só duas pleuras: a parietal e a visceral, com líquido entre elas", "O diafragma desce na inspiração e sobe de volta na expiração"], certa: 0 },
    laudo: "O pulmão não tem músculo para se encher. Ele segue a parede do tórax porque a pressão entre as pleuras é negativa. Perdeu essa pressão, ele recolhe.",
    virada: { q: "Na inspiração em repouso, quem aumenta o volume do tórax?", ops: ["O diafragma e os intercostais externos", "O próprio pulmão, que se estica sozinho para os lados", "Os músculos do abdome"], certa: 0, pq: "Eles expandem o tórax e o pulmão acompanha.", pqs: { 1: "O pulmão é passivo: acompanha a parede.", 2: "O abdome entra na expiração forçada." } }
  },
  {
    id: "r202", nv: 2, bloom: "aplicar", tit: "Mole demais", onde: "Pulmão",
    boato: { quem: "Colega de turma", fala: "Pulmão doente é sempre pulmão duro." },
    aposta: { q: "No enfisema, as paredes dos alvéolos são destruídas. A complacência do pulmão...", ops: ["Sobe", "Cai", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Pulmão saudável", painel: [["Complacência", "ok"], ["Recolhimento elástico", "ok"], ["Ar que sobra", "igual"]] },
    cena: { tit: "Enfisema", painel: [["Complacência", "sobe"], ["Recolhimento elástico", "cai"], ["Ar que sobra no pulmão", "sobe"], ["Área de troca", "cai"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Aplicar a mesma variação de pressão em dois pulmões e medir o volume que entra", "Aplicar pressões diferentes em cada pulmão e medir o volume que entra em cada um", "Contar quantas vezes cada pessoa respira por minuto em repouso"], certa: 0, pqs: { 1: "Com pressões diferentes, a comparação não vale.", 2: "Frequência não mede o quanto o pulmão cede." } },
      mudanca: "Destruir paredes alveolares",
      resultado: "Com a mesma pressão, entra mais volume: a complacência subiu. Mas o pulmão perdeu a mola e recolhe mal: o ar fica preso.",
      leituras: [["Complacência", "sobe"], ["Recolhimento elástico", "cai"], ["Ar preso no fim da expiração", "sobe"]],
      lab: "Complacência é quanto volume entra para cada variação de pressão."
    },
    selo: { ops: ["Complacência é volume por variação de pressão", "A capacidade vital é o máximo de ar movido em uma respiração", "Os cílios das vias aéreas empurram o muco em direção à garganta"], certa: 0 },
    laudo: "No enfisema o pulmão fica mole demais: complacência alta, pouca mola para esvaziar e menos área de troca. Na fibrose é o contrário: pulmão rígido, complacência baixa.",
    virada: { q: "Na fibrose pulmonar, a complacência cai. Inspirar exige...", ops: ["Mais trabalho", "Menos trabalho", "O mesmo trabalho"], certa: 0, pq: "Pulmão rígido precisa de mais pressão para o mesmo volume.", pqs: { 1: "Rígido é mais difícil de encher.", 2: "A complacência muda o esforço." } }
  },
  {
    id: "r203", nv: 2, bloom: "aplicar", tit: "Respirar de menos", onde: "Sangue arterial",
    boato: { quem: "Colega de turma", fala: "Respirar pouco só faz faltar oxigênio. O resto não muda." },
    aposta: { q: "A ventilação alveolar cai pela metade. O CO₂ do sangue arterial...", ops: ["Sobe", "Cai", "Não muda"], certa: 0 },
    cenaAntes: { tit: "Ventilação normal", painel: [["CO₂ no sangue", "igual"], ["pH", "ok"]] },
    cena: { tit: "Hipoventilação", painel: [["CO₂ no sangue", "sobe"], ["H⁺", "sobe"], ["pH", "cai", "acidose respiratória"]] },
    inv: {
      tipo: "ese",
      teste: { q: "Qual teste pode desmentir o boato?", ops: ["Reduzir a ventilação e medir CO₂ e pH no sangue arterial", "Reduzir a ventilação e medir somente a frequência do pulso", "Medir o CO₂ do ar da sala antes e depois do experimento"], certa: 0, pqs: { 1: "O pulso não mostra o que aconteceu com o CO₂.", 2: "O que importa é o gás do sangue, não o da sala." } },
      mudanca: "Reduzir a ventilação",
      resultado: "O CO₂ produzido continua chegando ao pulmão, mas sai menos. Ele se acumula, forma mais ácido e o pH cai.",
      leituras: [["CO₂ arterial", "sobe"], ["H⁺", "sobe"], ["pH", "cai"]],
      lab: "O corpo produz CO₂ o tempo todo. Por onde ele sai?"
    },
    selo: { ops: ["O CO₂ reage com a água e forma ácido, que libera H⁺", "Cerca de 70% do CO₂ viaja no sangue na forma de bicarbonato", "O rim leva dias para compensar um distúrbio do pH do sangue"], certa: 0 },
    laudo: "Hipoventilar sobe o CO₂, sobe o H⁺ e baixa o pH: acidose respiratória. A ventilação alveolar controla o CO₂ do sangue.",
    virada: { q: "E quem hiperventila sem necessidade?", ops: ["Perde CO₂ e o pH sobe", "Acumula CO₂ e o pH cai", "Mantém o pH: só entra mais oxigênio"], certa: 0, pq: "Menos CO₂, menos ácido: alcalose respiratória.", pqs: { 1: "Isso é hipoventilar.", 2: "O CO₂ cai e leva o pH junto." } }
  },

  /* ───── Patente 3 · Fio da Meada ───── */
  {
    id: "r301", nv: 3, bloom: "analisar", tit: "O caminho do oxigênio", onde: "Do ar ao tecido",
    boato: { quem: "Colega de turma", fala: "O pulmão empurra o oxigênio para dentro do sangue." },
    aposta: { q: "O que faz o O₂ passar do alvéolo para o sangue?", ops: ["Uma bomba da membrana, que gasta ATP para puxar o gás", "A diferença de pressão parcial", "A força do diafragma"], certa: 1 },
    cena: { tit: "Pressão parcial de O₂", painel: [["Alvéolo", "sobe", "≈ 100 mmHg"], ["Sangue que chega", "cai", "≈ 40 mmHg"], ["O₂", "ok", "difunde do maior para o menor"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O diafragma contrai e a pressão no alvéolo cai", "O ar entra até o alvéolo", "O O₂ difunde do alvéolo para o capilar", "O O₂ liga-se ao ferro da hemoglobina", "No tecido, a hemoglobina solta o O₂"],
      falsos: ["Uma bomba gasta ATP para puxar o O₂", "O O₂ sai do sangue venoso para o alvéolo"],
      pqf: ["Não há bomba de O₂: é difusão.", "O O₂ vai de onde há mais pressão parcial (alvéolo) para onde há menos."],
      lab: "Primeiro o ar tem de chegar. Depois o gás atravessa. Depois alguém carrega."
    },
    selo: { ops: ["O O₂ passa do lado de maior pressão parcial para o de menor", "O ar que entra pelo nariz tem cerca de 21% de oxigênio", "A hemoglobina fica dentro das hemácias, e não solta no plasma"], certa: 0 },
    laudo: "Ninguém empurra o O₂. A ventilação renova o ar do alvéolo, e o gás difunde a favor da pressão parcial: do alvéolo para o sangue e, no tecido, do sangue para a célula.",
    virada: { q: "Na altitude, a pressão do O₂ no ar é menor. A passagem para o sangue...", ops: ["Fica mais rápida, porque o ar é mais leve", "Fica mais lenta", "Não muda"], certa: 1, pq: "Diferença de pressão menor, difusão menor. O corpo responde hiperventilando.", pqs: { 0: "O que manda é a diferença de pressão parcial.", 2: "O gradiente diminuiu." } }
  },
  {
    id: "r302", nv: 3, bloom: "analisar", tit: "A entrega no músculo", onde: "Hemoglobina",
    boato: { quem: "Colega de treino", fala: "A hemoglobina entrega sempre a mesma quantidade de oxigênio." },
    aposta: { q: "No músculo em exercício, a hemoglobina solta o O₂...", ops: ["Com mais dificuldade, para não faltar no resto do corpo", "Com mais facilidade", "Do mesmo jeito"], certa: 1 },
    cena: { tit: "Músculo ativo", painel: [["CO₂ e H⁺", "sobe"], ["Temperatura", "sobe"], ["Afinidade da hemoglobina", "cai"], ["O₂ entregue", "sobe"]] },
    inv: {
      tipo: "cadeia",
      elos: ["O músculo ativo produz mais CO₂, H⁺ e calor", "A curva da hemoglobina vai para a direita", "A hemoglobina segura menos o O₂", "Mais O₂ é solto justamente onde se trabalha"],
      falsos: ["A hemoglobina passa a segurar mais o O₂", "O músculo ativo fica mais frio"],
      pqf: ["No músculo ativo a afinidade cai, não sobe.", "Trabalho muscular produz calor."],
      lab: "O que o músculo que trabalha joga no sangue?"
    },
    selo: { ops: ["Calor, pH baixo e CO₂ alto diminuem a afinidade da hemoglobina", "Com pressão de O₂ de 100 mmHg, a saturação fica perto de 97%", "O ferro da hemoglobina liga o oxigênio de modo reversível"], certa: 0 },
    laudo: "É o efeito Bohr. CO₂, H⁺ e calor deslocam a curva para a direita: a hemoglobina solta mais O₂ exatamente no tecido que mais precisa.",
    virada: { q: "No frio e com o pH alto, a curva vai para a esquerda. No tecido, a hemoglobina...", ops: ["Solta mais O₂ do que o normal", "Solta menos O₂", "Solta o mesmo"], certa: 1, pq: "Afinidade maior: ela segura mais o O₂.", pqs: { 0: "Para a esquerda é segurar mais.", 2: "A curva mudou de lugar." } }
  },
  {
    id: "r303", nv: 3, bloom: "analisar", tit: "A respiração que compensa", onde: "Bulbo",
    boato: { quem: "Acompanhante", fala: "Respiração funda e rápida é sempre problema de pulmão." },
    aposta: { q: "Sobra ácido no sangue por um problema fora do pulmão. A ventilação...", ops: ["Diminui, para guardar CO₂", "Aumenta", "Não muda"], certa: 1 },
    cena: { tit: "Acidose metabólica", painel: [["H⁺ no sangue", "sobe"], ["Quimiorreceptores", "sobe", "disparam"], ["Ventilação", "sobe"], ["CO₂", "cai", "sai mais"]] },
    inv: {
      tipo: "cadeia",
      elos: ["Sobra ácido no sangue", "O H⁺ sobe e os quimiorreceptores disparam", "O bulbo aumenta a ventilação", "Sai mais CO₂ pelo pulmão", "O pH volta em direção ao normal"],
      falsos: ["O rim corrige tudo em segundos", "O pulmão passa a reter CO₂"],
      pqf: ["O rim compensa em dias. Rápido é o pulmão.", "Reter CO₂ deixaria o sangue mais ácido."],
      lab: "Alguém sente o H⁺. Alguém manda respirar mais. O que sai?"
    },
    selo: { ops: ["Os quimiorreceptores sentem o H⁺ e o CO₂", "O bulbo gera o ritmo e a ponte ajuda a modular a respiração", "O rim compensa em dias, eliminando mais H⁺ pela urina"], certa: 0 },
    laudo: "Na acidose metabólica, o pulmão está saudável e trabalha para compensar: hiperventila, elimina CO₂ e puxa o pH de volta. O pulmão responde em minutos; o rim, em dias.",
    virada: { q: "Na alcalose metabólica, o pulmão compensa...", ops: ["Respirando menos, para segurar CO₂", "Respirando mais, para tirar CO₂", "Parando de trocar oxigênio"], certa: 0, pq: "Segurar CO₂ traz o pH de volta para baixo.", pqs: { 1: "Isso deixaria o sangue ainda mais alcalino.", 2: "A troca de O₂ continua." } }
  },

  /* ───── Patente 4 · Detetive ───── */
  {
    id: "r401", nv: 4, bloom: "avaliar", tit: "Quem tirou o fôlego?", onde: "Pulmão",
    boato: { quem: "Vizinho", fala: "Falta de ar é pulmão que não enche." },
    dado: "Trinta anos de cigarro. Cansaço aos esforços, tórax em barril, expiração longa e muito ar preso no pulmão.",
    aposta: { q: "O que está por trás desse quadro?" },
    cena: { tit: "Enfisema", painel: [["Paredes alveolares", "cai", "destruídas"], ["Complacência", "sobe"], ["Ar preso", "sobe"], ["Área de troca", "cai"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Fibrose: pulmão rígido", "Fraqueza do diafragma", "Anemia: falta hemoglobina", "Enfisema: paredes alveolares destruídas"], culpado: 3,
      pistas: ["A complacência do pulmão está alta, não baixa", "A força dos músculos inspiratórios está normal", "A hemoglobina do sangue está normal", "Ele tosse mais de manhã"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Na fibrose a complacência cai.", 1: "Com força normal, o músculo dá conta.", 2: "Com hemoglobina normal, não é anemia." },
      lab: "Rigidez, força, sangue. Uma pista para cada."
    },
    laudo: "É enfisema: paredes alveolares destruídas, menos área de troca, pulmão mole e sem mola para esvaziar. O ar entra, mas não sai direito. O difícil é expirar.",
    virada: { q: "Por que, no enfisema, o difícil é soltar o ar?", ops: ["As vias pequenas perdem sustentação e fecham na expiração", "O diafragma fica forte demais", "A traqueia entope"], certa: 0, pq: "Sem a tração das paredes vizinhas, as vias pequenas colabam.", pqs: { 1: "O diafragma fica até em desvantagem, achatado.", 2: "O problema está nas vias pequenas e nos alvéolos." } }
  },
  {
    id: "r402", nv: 4, bloom: "avaliar", tit: "Sem roxo, sem alarme?", onde: "Banheiro fechado",
    boato: { quem: "Vizinha", fala: "Se a boca não está roxa, o oxigênio está chegando." },
    dado: "Banho longo com aquecedor a gás e janela fechada. Dor de cabeça, tontura e desmaio. Os lábios não estão arroxeados.",
    aposta: { q: "O que impediu o oxigênio de chegar aos tecidos?" },
    cena: { tit: "Monóxido de carbono", painel: [["CO na hemoglobina", "sobe", "ocupa o lugar do O₂"], ["O₂ carregado", "cai"], ["O₂ dissolvido no sangue", "igual"], ["Tecidos", "cai", "sem O₂"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Anemia: pouca hemoglobina", "O pulmão parou de passar o gás", "A pressão caiu com o banho quente", "O monóxido de carbono ocupou a hemoglobina"], culpado: 3,
      pistas: ["A quantidade de hemoglobina no sangue é normal", "A pressão de O₂ no sangue arterial está normal", "A pressão arterial medida no local era normal", "O banho durou vinte minutos"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "Hemoglobina não falta.", 1: "Se o O₂ chega ao sangue, o pulmão está passando o gás.", 2: "Com pressão arterial normal, o sangue estava circulando." },
      lab: "Quantidade de hemoglobina, troca no pulmão, circulação. Uma pista para cada."
    },
    laudo: "O monóxido de carbono liga-se à hemoglobina com muito mais força que o O₂ e ocupa o lugar dele. O sangue circula, o pulmão troca, mas a hemoglobina não carrega oxigênio. A falta do roxo engana: esse sangue continua vermelho vivo.",
    virada: { q: "Por que o tratamento usa oxigênio em alta concentração?", ops: ["Muito O₂ desloca o CO da hemoglobina mais depressa", "O oxigênio destrói a hemoglobina ocupada", "O oxigênio fabrica hemácias novas"], certa: 0, pq: "Com mais O₂ disputando, o CO sai mais rápido.", pqs: { 1: "A hemoglobina não é destruída: é liberada.", 2: "Fabricar hemácia leva dias." } }
  },
  {
    id: "r403", nv: 4, bloom: "avaliar", tit: "Ar que entra, troca que falha", onde: "Ventilação e perfusão",
    boato: { quem: "Estagiário", fala: "Se o ar está entrando, a troca está acontecendo." },
    dado: "Dias depois de uma cirurgia, falta de ar de repente. O exame mostra um coágulo em uma artéria do pulmão.",
    aposta: { q: "O que está errado na região atingida?" },
    cena: { tit: "Ventilação × perfusão", painel: [["Ar no alvéolo", "ok", "chega"], ["Sangue no capilar", "para", "não chega"], ["Troca nessa região", "para"]] },
    inv: {
      tipo: "suspeitos",
      suspeitos: ["Shunt: passa sangue, não chega ar", "Hipoventilação: entra pouco ar no pulmão todo", "Difusão lenta: membrana espessa", "Espaço morto alveolar: chega ar, não passa sangue"], culpado: 3,
      pistas: ["Na região atingida, os alvéolos estão abertos e recebem ar", "O volume de ar que entra por minuto está acima do normal", "A membrana entre alvéolo e capilar está fina, sem alteração", "O paciente está em jejum"], ruido: 3,
      alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "No shunt, o ar é que não chega ao alvéolo.", 1: "Ele está ventilando até mais que o normal.", 2: "Com membrana normal, a difusão não é o problema." },
      lab: "Chega ar? Entra ar suficiente no total? A membrana está normal?"
    },
    laudo: "O coágulo bloqueia o sangue. O alvéolo recebe ar, mas não recebe sangue: vira espaço morto alveolar. Para trocar gás é preciso ventilação e perfusão juntas, no mesmo lugar.",
    virada: { q: "Um alvéolo fechado (atelectasia) com sangue passando normalmente é um caso de...", ops: ["Shunt", "Espaço morto", "Hiperventilação"], certa: 0, pq: "Passa sangue, não chega ar: o sangue sai sem trocar.", pqs: { 1: "Espaço morto é o contrário: ar sem sangue.", 2: "Ali o ar nem entra." } }
  },

  /* ───── Patente 5 · Lenda da Dedução ───── */
  {
    id: "r501", nv: 5, bloom: "avaliar", tit: "O chiado que sumiu", onde: "Vida real", sentido: "inv",
    boato: { quem: "Colega de quadra", fala: "A bombinha dá mais oxigênio para o pulmão." },
    dado: "Em crise de asma, com chiado e aperto no peito, ele usa salbutamol inalado. Em minutos o chiado some e o ar passa.", dado_lic: "Na aula de Educação Física, um aluno entra em crise de asma, com chiado e aperto no peito. Ele usa a bombinha de salbutamol. Em minutos o chiado some e o ar passa.",
    aposta: { q: "Onde esse remédio age?", ops: ["Na hemoglobina, que passa a carregar mais oxigênio", "No músculo liso dos bronquíolos", "No diafragma"], certa: 1 },
    cena: { tit: "Depois da bombinha", painel: [["Músculo liso do bronquíolo", "cai", "relaxa"], ["Raio da via aérea", "sobe"], ["Resistência ao ar", "cai"], ["Chiado", "para"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Via aérea", "Via aérea", "Músculo liso", "Alvo"],
      elos: ["O chiado some e o ar passa", "A resistência das vias aéreas cai", "O raio do bronquíolo aumenta", "O músculo liso do bronquíolo relaxa", "O remédio ativa o receptor β2"],
      falsos: ["O remédio é oxigênio concentrado", "O remédio fortalece o diafragma"],
      pqf: ["A bombinha não leva oxigênio: ela abre a passagem.", "O problema é a via apertada, não a força do músculo."],
      lab: "O ar voltou a passar. O que precisa ter acontecido com o tubo?"
    },
    selo: { ops: ["Pequeno aumento do raio derruba a resistência da via aérea", "Os cílios e o muco limpam o ar nas vias de condução", "A zona respiratória começa nos bronquíolos respiratórios"], certa: 0 },
    laudo: "Na crise de asma, o músculo liso aperta os bronquíolos. O salbutamol ativa o receptor β2, o músculo relaxa, o raio aumenta e a resistência cai. Não é oxigênio: é passagem aberta.",
    virada: { q: "Depois de várias doses, o coração acelera e a mão treme. Por quê?", ops: ["Parte do remédio estimula também receptores do coração e do músculo", "O oxigênio em excesso irrita o coração", "O pulmão aberto empurra o coração"], certa: 0, pq: "Em dose alta, o estímulo não fica só no bronquíolo.", pqs: { 1: "A bombinha não é oxigênio.", 2: "Não há esse efeito mecânico." } }
  },
  {
    id: "r502", nv: 5, bloom: "avaliar", tit: "O sono que respira pouco", onde: "Vida real", sentido: "inv",
    boato: { quem: "Acompanhante", fala: "Remédio forte para dor só mexe com a dor." },
    dado: "No hospital, depois de uma cirurgia, o paciente recebeu morfina para a dor. Horas depois está sonolento, com a respiração lenta e rasa.",
    aposta: { q: "Além da dor, em que centro esse remédio age?", ops: ["No nó sinoatrial, que marca o ritmo do coração", "No centro respiratório do bulbo", "No diafragma"], certa: 1 },
    cena: { tit: "Com opioide", painel: [["Resposta do bulbo ao CO₂", "cai"], ["Ventilação", "cai"], ["CO₂ no sangue", "sobe"], ["pH", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Sangue", "Pulmão", "Bulbo", "Alvo"],
      elos: ["A respiração fica lenta e a pessoa, sonolenta", "O CO₂ do sangue sobe e o pH cai", "A ventilação diminuiu", "O bulbo responde menos ao CO₂", "O opioide freia o centro respiratório do bulbo"],
      falsos: ["O remédio paralisa o diafragma", "O remédio fecha os alvéolos"],
      pqf: ["O músculo funciona: falta o comando chegar com a mesma força.", "Os alvéolos seguem abertos."],
      lab: "Respiração lenta e rasa. O que acontece com o gás que deveria estar saindo?"
    },
    selo: { ops: ["O bulbo ajusta a ventilação conforme o CO₂ e o H⁺", "O reflexo de Hering-Breuer limita a insuflação do pulmão", "O volume corrente em repouso fica perto de meio litro"], certa: 0 },
    laudo: "O opioide reduz a resposta do bulbo ao CO₂. A ventilação cai, o CO₂ sobe e o pH cai. Por isso quem recebe opioide no hospital é monitorado: a respiração é o que se vigia.",
    virada: { q: "Nesse paciente, o sangue arterial mostra...", ops: ["CO₂ alto e pH baixo", "CO₂ baixo e pH alto", "Tudo normal"], certa: 0, pq: "É hipoventilação: acidose respiratória.", pqs: { 1: "Isso é hiperventilação.", 2: "Com menos ventilação, o CO₂ se acumula." } }
  },
  {
    id: "r503", nv: 5, bloom: "avaliar", tit: "O primeiro fôlego do prematuro", onde: "Vida real", sentido: "inv",
    boato: { quem: "Parente", fala: "Ele respira com esforço porque o pulmão é pequeno." },
    dado: "Um bebê muito prematuro respira com grande esforço. A equipe aplica surfactante pela traqueia. Em pouco tempo, ele respira com menos trabalho.",
    aposta: { q: "O que faltava nesse pulmão?", ops: ["Espaço, porque o tórax ainda é pequeno demais", "Surfactante", "Hemoglobina"], certa: 1 },
    cena: { tit: "Depois do surfactante", painel: [["Tensão superficial", "cai"], ["Alvéolos no fim da expiração", "ok", "ficam abertos"], ["Complacência", "sobe"], ["Trabalho para respirar", "cai"]] },
    inv: {
      tipo: "cadeia", andares: ["Vida real", "Pulmão", "Alvéolo", "Alvo"],
      elos: ["Ele respira com menos esforço", "O pulmão fica mais fácil de encher", "Os alvéolos param de fechar a cada expiração", "O surfactante reduz a tensão superficial do alvéolo"],
      falsos: ["O remédio aumenta o tamanho do tórax", "O remédio fortalece o diafragma do bebê"],
      pqf: ["O tórax é o mesmo: o que mudou foi a parede do alvéolo.", "O músculo é o mesmo: o pulmão é que ficou mais fácil de abrir."],
      lab: "Ficou fácil de encher. O que parava de abrir antes?"
    },
    selo: { ops: ["A tensão superficial puxa o alvéolo para fechar", "O pneumócito tipo I forma a superfície de troca do alvéolo", "O líquido pleural deixa as duas pleuras deslizarem"], certa: 0 },
    laudo: "O pneumócito tipo II só produz surfactante suficiente no fim da gestação. Sem ele, a tensão superficial fecha os alvéolos a cada expiração e reabrir custa muito trabalho. Repor o surfactante resolve a causa.",
    virada: { q: "Sem surfactante, a complacência do pulmão é...", ops: ["Baixa: é preciso muita pressão para pouco volume", "Alta: o pulmão enche fácil demais", "Normal"], certa: 0, pq: "Alvéolo que fecha é difícil de reabrir.", pqs: { 1: "Fácil de encher é o pulmão com surfactante.", 2: "A tensão superficial muda a complacência." } }
  },
  {
    id: "r104", nv: 1, bloom: "entender", tit: "Quem puxa o ar?", onde: "Tórax",
    boato: { quem: "Irmão mais novo", fala: "O pulmão é um músculo: ele se enche sozinho e puxa o ar." },
    aposta: { q: "O ar entra porque...", ops: ["O pulmão contrai, feito um músculo, e suga o ar para dentro", "O tórax aumenta e a pressão lá dentro cai", "O nariz empurra o ar"], certa: 1 },
    cena: { tit: "Inspiração", painel: [["Diafragma", "ok", "contrai e desce"], ["Volume do tórax", "sobe"], ["Pressão no pulmão", "cai", "abaixo da de fora"], ["Ar", "ok", "entra"]] },
    inv: { tipo: "pares", regra: "Na inspiração o diafragma contrai e desce. O tórax aumenta, a pressão dentro do pulmão fica menor que a de fora e o ar entra.",
      pistas: ["A barriga vai para a frente quando a pessoa inspira fundo", "O ar que sai do pulmão é mais quente e mais úmido do que o ar que entrou", "A pessoa respira cerca de 12 vezes por minuto"], certa: 0,
      alibis: { 1: "Ar quente e úmido não mostra quem fez o ar entrar.", 2: "A frequência não mostra o mecanismo." }, lab: "Se o diafragma desce, quem ele empurra?" },
    laudo: "O pulmão não tem músculo para se encher. O diafragma desce e empurra as vísceras: a barriga vai para a frente. O tórax fica maior, a pressão lá dentro cai e o ar entra a favor da diferença de pressão.",
    virada: { q: "Em repouso, a expiração acontece porque...", ops: ["O diafragma relaxa e o pulmão recolhe sozinho", "Os músculos da barriga contraem com toda a força a cada ciclo", "O ar é sugado para fora"], certa: 0, pq: "Em repouso, soltar o ar é passivo: o pulmão é elástico.", pqs: { 1: "Isso só acontece na expiração forçada.", 2: "Nada suga: o pulmão volta ao tamanho menor." } }
  },
  {
    id: "r204", nv: 2, bloom: "aplicar", tit: "O ar da montanha", onde: "3.000 metros",
    boato: { quem: "Colega de trilha", fala: "Na montanha o ar tem menos oxigênio: a porcentagem cai lá em cima." },
    aposta: { q: "A 3.000 metros, a porcentagem de oxigênio no ar...", ops: ["É a mesma: perto de 21%", "Cai para a metade", "Sobe"], certa: 0 },
    cenaAntes: { tit: "No nível do mar", painel: [["Oxigênio no ar", "igual", "21%"], ["Pressão do ar", "igual"], ["Pressão de O₂ no alvéolo", "igual"]] },
    cena: { tit: "A 3.000 metros", painel: [["Oxigênio no ar", "igual", "21%"], ["Pressão do ar", "cai"], ["Pressão de O₂ no alvéolo", "cai"], ["Ventilação", "sobe"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir a porcentagem de O₂ e a pressão do ar nos dois lugares", "Contar quantas vezes a pessoa respira no alto da montanha, logo ao chegar", "Medir a temperatura do ar"], certa: 0, pqs: { 1: "Respirar mais não diz o que mudou no ar.", 2: "A temperatura não mede oxigênio." } },
      mudanca: "Subir a montanha", resultado: "A porcentagem de oxigênio é a mesma. O que cai é a pressão do ar e, com ela, a pressão de O₂ que empurra o gás do alvéolo para o sangue.",
      leituras: [["Porcentagem de O₂ no ar", "igual"], ["Pressão do ar", "cai"], ["Pressão de O₂ no alvéolo", "cai"]], lab: "O gás passa para o sangue por diferença de pressão. O que mudou lá em cima?" },
    selo: { ops: ["O gás se move pela diferença de pressão parcial", "A traqueia tem anéis de cartilagem", "O pulmão direito tem três lobos"], certa: 0 },
    laudo: "O ar da montanha tem os mesmos 21% de oxigênio. O que cai é a pressão do ar. Com menos pressão de O₂ no alvéolo, menos oxigênio passa para o sangue. O corpo responde respirando mais.",
    virada: { q: "Quem fica semanas na altitude passa a fabricar mais hemácias. Qual hormônio dá essa ordem?", ops: ["A EPO, feita principalmente no rim", "A insulina, feita no pâncreas depois das refeições", "A adrenalina"], certa: 0, pq: "Com menos O₂, o rim libera mais EPO.", pqs: { 1: "A insulina cuida da glicose.", 2: "A adrenalina age em segundos, não em semanas." } }
  },
  {
    id: "r304", nv: 3, bloom: "analisar", tit: "A viagem do CO₂", onde: "Do músculo ao pulmão",
    boato: { quem: "Colega de turma", fala: "O CO₂ viaja no sangue do mesmo jeito que o oxigênio: grudado na hemoglobina e pronto." },
    aposta: { q: "A maior parte do CO₂ viaja no sangue como...", ops: ["Gás dissolvido no plasma, em bolhas bem pequenas", "Bicarbonato", "CO₂ preso ao ferro"], certa: 1 },
    cena: { tit: "Na hemácia", painel: [["CO₂ que sai do músculo", "sobe"], ["Anidrase carbônica", "ok", "acelera"], ["Bicarbonato no plasma", "sobe"], ["H⁺", "sobe", "tamponado pela hemoglobina"]] },
    inv: { tipo: "cadeia", elos: ["O músculo produz CO₂, que passa para o sangue", "O CO₂ entra na hemácia", "A anidrase carbônica junta CO₂ e água", "Formam-se H⁺ e bicarbonato, e o bicarbonato sai para o plasma", "No pulmão a reação volta, e o CO₂ sai no ar expirado"],
      falsos: ["O CO₂ se prende ao ferro do heme", "O rim elimina o CO₂ na urina a cada minuto"], pqf: ["No ferro do heme quem se liga é o oxigênio.", "Quem elimina o CO₂ a cada respiração é o pulmão."], lab: "Dentro da hemácia há uma enzima. O que ela faz com CO₂ e água?" },
    selo: { ops: ["A maior parte do CO₂ viaja como bicarbonato", "A hemoglobina tem quatro grupos heme", "O alvéolo é envolvido por capilares"], certa: 0 },
    laudo: "A maior parte do CO₂ viaja como bicarbonato. Na hemácia, a anidrase carbônica junta CO₂ e água e forma H⁺ e bicarbonato. No pulmão, a reação volta e o CO₂ sai. Por isso CO₂ e pH andam juntos.",
    virada: { q: "Se a pessoa respira de menos e o CO₂ se acumula, o pH do sangue...", ops: ["Cai", "Sobe, porque sobra bicarbonato para segurar todo o ácido", "Não muda"], certa: 0, pq: "Mais CO₂, mais H⁺ formado.", pqs: { 1: "O bicarbonato sobe junto com o H⁺.", 2: "CO₂ e pH estão ligados pela mesma reação." } }
  },
  {
    id: "r404", nv: 4, bloom: "avaliar", tit: "O ar que nunca sai", onde: "Espirômetro",
    boato: { quem: "Colega de natação", fala: "Se soprar com toda a força, o pulmão esvazia por completo." },
    dado: "Depois de soprar tudo o que consegue, ainda fica ar nos pulmões. Esse ar não aparece no espirômetro comum e impede os alvéolos de colarem.",
    aposta: { q: "Que volume é esse?" },
    cena: { tit: "Os volumes do pulmão", painel: [["Volume corrente", "ok", "respiração calma"], ["Reserva inspiratória", "ok", "o a mais que entra"], ["Reserva expiratória", "ok", "o a mais que sai"], ["Volume residual", "ok", "o que sempre fica"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Volume corrente: o ar de uma respiração calma", "Reserva inspiratória: o que ainda entra depois de inspirar normal", "Reserva expiratória: o que ainda sai depois de expirar normal", "Volume residual: o que fica depois de soprar tudo"], culpado: 3,
      pistas: ["Esse ar não entra nem sai na respiração calma", "Esse ar continua lá depois da inspiração máxima e da expiração máxima", "Esse ar não consegue ser soprado para fora", "A pessoa mede 1,70 m"], ruido: 3, alibi: { 0: 0, 1: 1, 2: 2 },
      porque: { 0: "O volume corrente entra e sai a cada respiração calma.", 1: "A reserva inspiratória é ar que entra, não ar que fica.", 2: "A reserva expiratória pode ser soprada." }, lab: "Dá para soprar esse ar? Ele se move na respiração calma?" },
    laudo: "É o volume residual: o ar que fica mesmo depois da expiração máxima. Ele mantém os alvéolos abertos e a troca de gases contínua entre uma respiração e outra. O espirômetro comum não o mede porque ele nunca sai.",
    virada: { q: "No enfisema, o pulmão perde elasticidade e o ar fica preso. O volume residual...", ops: ["Aumenta", "Diminui, porque o pulmão passa a esvaziar com mais facilidade", "Vai a zero"], certa: 0, pq: "Com menos recolhimento elástico, sobra mais ar no fim da expiração.", pqs: { 1: "Esvaziar fica mais difícil, não mais fácil.", 2: "Sempre fica ar no pulmão." } }
  },
  {
    id: "r504", nv: 5, bloom: "avaliar", tit: "O ar que entra e não sai", onde: "Da escada ao alvéolo", sentido: "inv",
    boato: { quem: "Cunhado", fala: "Falta de ar em fumante é falta de preparo. É só treinar que passa." },
    dado: "Ele fuma há trinta anos. Cansa para subir um lance de escada. O ar entra, mas demora a sair, e ele solta o ar com os lábios quase fechados.",
    dado_bach: "No grupo de reabilitação pulmonar, um senhor que fumou por trinta anos cansa para subir um lance de escada. O ar entra, mas demora a sair, e ele solta o ar com os lábios quase fechados.",
    aposta: { q: "O que foi destruído no pulmão dele?", ops: ["O diafragma", "As paredes dos alvéolos", "A traqueia"], certa: 1 },
    cena: { tit: "Enfisema", painel: [["Paredes dos alvéolos", "cai", "destruídas"], ["Área de troca", "cai"], ["Recolhimento elástico", "cai"], ["Ar preso", "sobe"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Vida real", "Pulmão", "Alvéolo", "Alvo"], elos: ["Falta de ar para subir a escada", "O ar demora a sair e fica preso", "O pulmão recolhe mal e as vias pequenas fecham na expiração", "Paredes de alvéolos destruídas: menos área de troca e menos fibras elásticas", "A fumaça inflama o pulmão por anos e as enzimas da inflamação destroem as fibras elásticas"],
      falsos: ["O diafragma perdeu a força", "Falta oxigênio no ar que ele respira"], pqf: ["O ar entra bem: a dificuldade é na saída.", "O ar é o mesmo de todo mundo."], lab: "O problema é para o ar entrar ou para sair? Quem faz o pulmão voltar ao tamanho menor?" },
    selo: { ops: ["A expiração calma depende do recolhimento elástico do pulmão", "O surfactante reduz a tensão dentro do alvéolo", "O centro respiratório fica no tronco encefálico"], certa: 0 },
    laudo: "No enfisema, a fumaça mantém o pulmão inflamado por anos e as paredes dos alvéolos são destruídas. Sobra menos área para a troca e menos elástico para empurrar o ar. O ar fica preso e a falta de ar aparece no esforço. O dano não volta, e parar de fumar freia a perda.",
    virada: { q: "Por que soltar o ar com os lábios quase fechados ajuda?", ops: ["Mantém pressão nas vias pequenas, que demoram mais a fechar", "Porque aumenta a porcentagem de oxigênio do ar que ele inspira em seguida", "Porque fortalece os lábios"], certa: 0, pq: "A resistência na boca segura as vias abertas por mais tempo.", pqs: { 1: "O ar inspirado é o mesmo.", 2: "O efeito é na via aérea, não no lábio." } }
  },
  {
    id: "r105", nv: 1, bloom: "entender", tit: "A esteira que limpa o ar", onde: "Traqueia e brônquios",
    boato: { quem: "Tio", fala: "O que a gente respira vai direto para o fundo do pulmão. Não tem filtro nenhum no caminho." },
    aposta: { q: "O que segura a poeira antes de ela chegar aos alvéolos?", ops: ["Nada: tudo o que entra vai até o fundo do pulmão", "O muco e os cílios das vias aéreas", "O diafragma"], certa: 1 },
    cena: { tit: "Via aérea", painel: [["Muco", "ok", "gruda a sujeira"], ["Cílios", "ok", "empurram para cima"], ["Alvéolo", "ok", "recebe ar limpo"]] },
    inv: { tipo: "pares", regra: "A traqueia e os brônquios têm epitélio com cílios e muco. O muco prende as partículas e os cílios empurram tudo em direção à garganta.",
      pistas: ["O catarro sobe até a garganta mesmo sem a pessoa tossir", "A traqueia tem anéis de cartilagem que a mantêm aberta o tempo todo", "O pulmão direito é um pouco maior que o esquerdo"], certa: 0,
      alibis: { 1: "Os anéis mantêm a via aberta; não limpam o ar.", 2: "O tamanho do pulmão não fala de limpeza." }, lab: "A regra fala de empurrar para cima. Qual pista mostra algo subindo?" },
    laudo: "As vias aéreas limpam o ar antes de ele chegar aos alvéolos. O muco prende poeira e micróbios e os cílios batem sem parar, levando o muco até a garganta. É por isso que o catarro sobe sozinho.",
    virada: { q: "A fumaça do cigarro paralisa os cílios. O que acontece com o muco?", ops: ["Acumula, e a pessoa passa a depender da tosse", "Passa a subir mais depressa do que subia antes do cigarro", "Some"], certa: 0, pq: "Sem os cílios, sobra a tosse para limpar.", pqs: { 1: "Sem cílios o muco fica parado.", 2: "A produção de muco costuma aumentar." } }
  },
  {
    id: "r205", nv: 2, bloom: "aplicar", tit: "Respirar demais", onde: "Sangue e CO₂",
    boato: { quem: "Colega de natação", fala: "Respirar bem fundo e bem rápido antes do esforço enche o sangue de oxigênio." },
    aposta: { q: "Respirando rápido e fundo por um minuto, em repouso, o CO₂ do sangue...", ops: ["Cai", "Sobe", "Fica igual"], certa: 0 },
    cenaAntes: { tit: "Respiração calma", painel: [["CO₂ no sangue", "igual"], ["pH", "igual"], ["Oxigênio na hemoglobina", "ok", "já quase cheia"]] },
    cena: { tit: "Hiperventilando", painel: [["CO₂ no sangue", "cai"], ["pH", "sobe"], ["Oxigênio na hemoglobina", "igual", "quase não muda"]] },
    inv: { tipo: "ese", teste: { q: "Qual teste pode desmentir o boato?", ops: ["Medir oxigênio e CO₂ do sangue antes e depois de hiperventilar", "Perguntar se a pessoa se sente mais disposta depois de respirar fundo", "Contar as respirações"], certa: 0, pqs: { 1: "Sentir disposição não mede o gás do sangue.", 2: "Contar não mostra o que mudou no sangue." } },
      mudanca: "Hiperventilar em repouso", resultado: "A hemoglobina já sai do pulmão quase cheia de oxigênio: respirar mais acrescenta muito pouco. O que muda de verdade é o CO₂, que cai. Com menos CO₂, o pH sobe.",
      leituras: [["Oxigênio na hemoglobina", "igual"], ["CO₂ no sangue", "cai"], ["pH do sangue", "sobe"]], lab: "O que o pulmão joga fora a cada expiração?" },
    selo: { ops: ["Hiperventilar baixa o CO₂ e sobe o pH", "O alvéolo é envolvido por capilares", "O diafragma é o principal músculo da inspiração"], certa: 0 },
    laudo: "Hiperventilar quase não aumenta o oxigênio do sangue, porque a hemoglobina já está quase cheia. O efeito real é lavar o CO₂: o pH sobe, é a alcalose respiratória. Daí a tontura e o formigamento. Ao sentir isso, o certo é pausar e respirar naturalmente.",
    virada: { q: "Por que aparecem tontura e formigamento?", ops: ["O CO₂ caiu e o pH do sangue subiu", "Porque o sangue ficou com oxigênio demais para o cérebro", "Porque o diafragma cansou"], certa: 0, pq: "São sinais da alcalose respiratória.", pqs: { 1: "O oxigênio quase não mudou.", 2: "O sinal vem do pH, não do músculo." } }
  },
  {
    id: "r305", nv: 3, bloom: "analisar", tit: "O chiado", onde: "Bronquíolos",
    boato: { quem: "Tia", fala: "Asma é pulmão fraco: não tem força para puxar o ar." },
    aposta: { q: "Na crise de asma, o que estreita a passagem do ar?", ops: ["O diafragma, que perde a força durante a crise", "O músculo liso em volta dos bronquíolos", "As costelas"], certa: 1 },
    cena: { tit: "Crise de asma", painel: [["Músculo liso do bronquíolo", "sobe", "contrai"], ["Calibre da via", "cai"], ["Resistência ao ar", "sobe"], ["Saída do ar", "cai", "lenta"]] },
    inv: { tipo: "cadeia", elos: ["Um gatilho irrita as vias aéreas", "O músculo liso em volta dos bronquíolos contrai", "A passagem fica estreita e a resistência sobe", "O ar sai devagar e com chiado", "Parte do ar fica presa e vem a falta de ar"],
      falsos: ["As paredes dos alvéolos são destruídas", "O diafragma fica paralisado"], pqf: ["Isso é enfisema, que não volta ao normal.", "O diafragma funciona: o problema é a via estreita."], lab: "Quem regula a passagem do ar nos bronquíolos?" },
    selo: { ops: ["O músculo liso dos bronquíolos regula a passagem do ar", "A parede do alvéolo é muito fina", "A traqueia tem cílios e muco"], certa: 0 },
    laudo: "Na asma, o músculo liso dos bronquíolos contrai e a via estreita. O ar sai devagar e com chiado: é um padrão obstrutivo. Diferente do enfisema, a crise pode reverter quando o músculo relaxa.",
    virada: { q: "Um remédio que relaxa o músculo liso dos bronquíolos faz...", ops: ["A via abrir e o ar sair com mais facilidade", "As paredes dos alvéolos destruídas se refazerem em minutos", "O diafragma parar"], certa: 0, pq: "É o efeito do broncodilatador.", pqs: { 1: "Na asma o problema não é parede destruída.", 2: "O alvo é o bronquíolo." } }
  },
  {
    id: "r405", nv: 4, bloom: "avaliar", tit: "Quem sopra a vela?", onde: "Músculos da respiração",
    boato: { quem: "Colega de turma", fala: "Para soltar o ar, nenhum músculo trabalha. É sempre passivo." },
    dado: "Ao soprar com força para apagar várias velas, um grupo de músculos aumenta a pressão dentro do abdome e empurra o diafragma para cima.",
    aposta: { q: "Que músculos fizeram isso?" },
    cena: { tit: "Quem faz o quê", painel: [["Diafragma", "ok", "desce: inspira"], ["Intercostais externos", "ok", "sobem as costelas"], ["Abdominais", "ok", "expiração forçada"]] },
    inv: { tipo: "suspeitos", suspeitos: ["Diafragma: contrai e desce na inspiração", "Intercostais externos: levantam as costelas na inspiração", "Abdominais: aumentam a pressão no abdome"], culpado: 2,
      pistas: ["O movimento empurrou o diafragma para cima, e não para baixo", "As costelas não foram levantadas", "As velas eram de aniversário"], ruido: 2, alibi: { 0: 0, 1: 1 },
      porque: { 0: "O diafragma, quando contrai, desce.", 1: "Os intercostais externos levantam as costelas." }, lab: "Para que lado foi o diafragma? E as costelas?" },
    laudo: "Em repouso, soltar o ar é passivo: o diafragma relaxa e o pulmão recolhe. Na expiração forçada, os abdominais contraem, aumentam a pressão no abdome e empurram o diafragma para cima. Soprar, tossir e cantar forte usam esse reforço.",
    virada: { q: "Em repouso, qual fase da respiração gasta energia do músculo?", ops: ["A inspiração", "A expiração, que é sempre a fase mais trabalhosa", "Nenhuma das duas"], certa: 0, pq: "Na inspiração o diafragma contrai; na expiração calma ele só relaxa.", pqs: { 1: "Em repouso a expiração é passiva.", 2: "A inspiração exige contração." } }
  },
  {
    id: "r505", nv: 5, bloom: "avaliar", tit: "O banho que deu sono", onde: "Do banheiro à hemoglobina", sentido: "inv",
    boato: { quem: "Vizinho", fala: "Passou mal no banho quente? Foi o vapor: faltou ar no banheiro." },
    dado: "Banheiro fechado, aquecedor a gás antigo. Depois de um banho longo, ela sai com dor de cabeça forte, tontura e muito sono. Respira sem esforço, e o pulmão está normal.", dado_lic: "Casa de um aluno: banheiro fechado, aquecedor a gás antigo. Depois de um banho longo, ele sai com dor de cabeça forte, tontura e muito sono. Respira sem esforço, e o pulmão está normal.",
    aposta: { q: "O que impediu o oxigênio de chegar aos tecidos?", ops: ["O vapor, que ocupou o lugar do ar dentro do pulmão", "O monóxido de carbono, que ocupou a hemoglobina", "O CO₂"], certa: 1 },
    cena: { tit: "Monóxido de carbono", painel: [["Ventilação", "ok", "normal"], ["Hemoglobina livre para o O₂", "cai"], ["Oxigênio entregue aos tecidos", "cai"], ["Cérebro", "cai", "sente primeiro"]] },
    inv: { tipo: "cadeia", andares: ["Vida real", "Tecidos", "Sangue", "Sangue", "Alvo"], elos: ["Dor de cabeça, tontura e muito sono", "Chega pouco oxigênio ao cérebro", "O sangue carrega menos oxigênio, mesmo com o pulmão normal", "O monóxido de carbono ocupa o ferro da hemoglobina no lugar do oxigênio", "O aquecedor a gás, em lugar fechado, liberou monóxido de carbono"],
      falsos: ["O CO₂ do ar ocupou a hemoglobina", "O vapor encheu os alvéolos de água"], pqf: ["Quem ocupa o ferro é o CO, e não o CO₂.", "Ela respira sem esforço: o ar entra bem."], lab: "O ar entra bem. Então o problema é no transporte. Quem carrega o oxigênio?" },
    selo: { ops: ["O CO se liga à hemoglobina com muito mais força que o O₂", "A maior parte do CO₂ viaja como bicarbonato", "O alvéolo faz a troca com o capilar"], certa: 0 },
    laudo: "O monóxido de carbono ocupa o ferro da hemoglobina no lugar do oxigênio, com ligação cerca de duzentas vezes mais forte. O ar entra, o pulmão funciona, mas o sangue não consegue carregar o oxigênio. É o CO, e não o CO₂. Aquecedor a gás exige ventilação.",
    virada: { q: "Por que tirar a pessoa do ambiente e dar oxigênio ajuda?", ops: ["Com muito O₂ e sem CO no ar, o oxigênio volta a ocupar a hemoglobina", "Porque o oxigênio destrói a hemoglobina que estava ocupada", "Porque o CO vira CO₂"], certa: 0, pq: "A ligação é forte, mas reversível: a disputa passa a favorecer o O₂.", pqs: { 1: "A hemoglobina é recuperada, não destruída.", 2: "O CO é eliminado pela respiração." } }
  }
];
