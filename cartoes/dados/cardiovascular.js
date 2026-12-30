/* Série de cartões · Sangue, coração e vasos */
window.CARTOES = {
  u: "cardiovascular", titulo: "Sangue, coração e vasos",
  lado: [
    { nome: "Quem faz isso no sangue?", como: "Hemácia, leucócito ou plaqueta.", bloom: "compreender", pergunta: "De quem é esse papel?", colunas: ["Hemácia", "Leucócito", "Plaqueta"], cartas: [
      { t: "Leva O₂ preso na hemoglobina.", c: 0, pq: "A hemácia é quase só hemoglobina: cada uma leva até 4 O₂." },
      { t: "Faz o primeiro tampão quando um vaso rompe.", c: 2, pq: "As plaquetas grudam no local e fecham o buraco." },
      { t: "Engole a bactéria que entrou pelo corte.", c: 1, pq: "Neutrófilos e macrófagos fazem fagocitose." },
      { t: "Seu número sobe no exame durante uma infecção.", c: 1, pq: "A medula solta mais células de defesa." },
      { t: "Está em falta na anemia.", c: 0, pq: "Anemia é pouca hemácia ou pouca hemoglobina." },
      { t: "Sua produção é pedida pela trombopoetina.", c: 2, pq: "EPO pede hemácia. Trombopoetina pede plaqueta." }] },
    { nome: "Acelerador ou freio?", como: "Simpático e vago no coração e nos vasos.", bloom: "compreender", pergunta: "Quem está agindo?", colunas: ["Simpático", "Parassimpático (vago)"], cartas: [
      { t: "A frequência cardíaca sobe antes da largada.", c: 0, pq: "O simpático é o acelerador do nó sinoatrial." },
      { t: "Em repouso, o coração bate a 60 e não a 100.", c: 1, pq: "O vago segura o ritmo próprio do nó sinoatrial." },
      { t: "O coração bate com mais força.", c: 0, pq: "Força de contração é com o simpático. O vago quase não chega ao ventrículo." },
      { t: "Os vasos da pele fecham no susto.", c: 0, pq: "A noradrenalina fecha esses vasos (receptor α1)." },
      { t: "A FC cai depressa no primeiro minuto depois do esforço.", c: 1, pq: "É o vago voltando a frear." },
      { t: "A FC oscila junto com a respiração, em repouso.", c: 1, pq: "É a arritmia sinusal respiratória: a assinatura do vago." }] },
    { nome: "Mexeu em quê?", como: "Pré-carga, pós-carga ou contratilidade.", bloom: "compreender", pergunta: "O que mudou para o ventrículo?", colunas: ["Pré-carga", "Pós-carga", "Contratilidade"], cartas: [
      { t: "A bomba muscular manda mais sangue de volta ao coração.", c: 0, pq: "Pré-carga é o quanto o ventrículo enche antes de contrair." },
      { t: "A pressão na aorta sobe.", c: 1, pq: "Pós-carga é a pressão que o ventrículo precisa vencer para ejetar." },
      { t: "A adrenalina age no músculo do coração.", c: 2, pq: "Com o mesmo enchimento, o ventrículo contrai com mais força." },
      { t: "Uma hemorragia reduz o sangue que chega ao coração.", c: 0, pq: "Menos retorno venoso, menos enchimento." },
      { t: "A valva aórtica fica estreita.", c: 1, pq: "A saída ficou apertada: o ventrículo empurra contra mais resistência." },
      { t: "Um infarto mata parte do músculo do ventrículo.", c: 2, pq: "Menos músculo vivo, menos força de contração." }] }
  ],
  domino: [
    { nome: "Impulso e coágulo", como: "O caminho da eletricidade e o do reparo.", bloom: "analisar", correntes: [
      { gatilho: "O nó sinoatrial dispara.", elos: ["O impulso se espalha pelos átrios.", "Chega ao nó atrioventricular, que atrasa um pouco.", "Desce pelo feixe de His e seus ramos.", "Corre pelas fibras de Purkinje.", "Os ventrículos contraem."], falsos: ["O impulso volta ao nó sinoatrial.", "Os ventrículos contraem antes dos átrios."], fecho: "O atraso no nó atrioventricular dá tempo de o ventrículo encher." },
      { gatilho: "Um vaso pequeno rompe.", elos: ["O vaso se fecha um pouco.", "As plaquetas grudam no colágeno exposto.", "Forma-se o tampão de plaquetas.", "A fibrina amarra o tampão e forma o coágulo.", "Depois do reparo, a plasmina desmancha o coágulo."], falsos: ["As hemácias fecham o buraco sozinhas.", "A plasmina forma a fibrina."], fecho: "Tampão primeiro, fibrina depois. No fim, a plasmina limpa." }] },
    { nome: "A pressão caiu", como: "Reflexo rápido e ajuste lento.", bloom: "analisar", correntes: [
      { gatilho: "Você levanta rápido da cama.", elos: ["O sangue desce para as pernas e volta menos ao coração.", "A pressão arterial cai.", "Os barorreceptores disparam menos.", "O bulbo aumenta o simpático e tira o vago.", "A FC sobe, os vasos fecham e a pressão volta."], falsos: ["Os barorreceptores disparam mais.", "O vago acelera o coração."], fecho: "Barorreceptor é sensor de estiramento: pressão menor, menos disparo." },
      { gatilho: "A pressão que chega ao rim cai.", elos: ["O rim solta renina.", "A renina forma angiotensina I.", "A ECA transforma em angiotensina II.", "A angiotensina II fecha os vasos e pede aldosterona.", "O rim segura sódio e água, e a pressão sobe."], falsos: ["O rim elimina mais sódio e água.", "A aldosterona forma a renina."], fecho: "É o ajuste lento da pressão: mexe no volume de sangue." }] },
    { nome: "Altitude e calor", como: "O corpo se adapta ao ambiente.", bloom: "analisar", correntes: [
      { gatilho: "Você passa semanas na altitude.", elos: ["Chega menos O₂ ao rim.", "O rim solta eritropoetina (EPO).", "A medula óssea produz mais hemácias.", "O hematócrito sobe.", "O sangue leva mais O₂ e fica mais viscoso."], falsos: ["O fígado destrói mais hemácias.", "O hematócrito cai."], fecho: "Quem percebe a falta de O₂ e pede hemácia é o rim." },
      { gatilho: "Você corre por muito tempo no calor.", elos: ["O corpo esquenta.", "Mais sangue vai para a pele e o suor tira água do plasma.", "Volta menos sangue ao coração.", "O volume sistólico cai.", "A FC sobe para manter o débito, no mesmo ritmo de corrida."], falsos: ["O volume sistólico sobe.", "Volta mais sangue ao coração."], fecho: "É a deriva cardiovascular: mesmo ritmo, FC cada vez mais alta." }] }
  ],
  ponto: [
    { nome: "A pressão pelo caminho", como: "Da saída do coração à volta.", bloom: "avaliar", pergunta: "Onde a pressão do sangue é maior?", polos: ["Pressão mais alta", "Pressão mais baixa"], casos: [
      { t: "Aorta", p: 1, pq: "Logo na saída do ventrículo esquerdo: perto de 100 mmHg, em média." },
      { t: "Arteríola", p: 2, pq: "É o vaso de resistência: aqui acontece a maior queda." },
      { t: "Capilar", p: 3, pq: "Chega com pressão baixa, o que protege a parede fina." },
      { t: "Veia", p: 4, pq: "Pressão baixa. Por isso precisa de válvulas e da bomba muscular." },
      { t: "Átrio direito", p: 5, pq: "Fim do caminho: perto de zero." }] },
    { nome: "Sangue para o músculo", como: "Do repouso ao esforço máximo.", bloom: "avaliar", pergunta: "Que fatia do débito cardíaco vai para os músculos?", polos: ["Fatia menor", "Fatia maior"], casos: [
      { t: "Sentado, em repouso", p: 1, pq: "Perto de 15 % do débito." },
      { t: "Caminhada leve", p: 2, pq: "As arteríolas dos músculos ativos começam a abrir." },
      { t: "Corrida moderada", p: 3, pq: "Mais músculo ativo, mais arteríolas abertas." },
      { t: "Esforço máximo", p: 4, pq: "Mais de 80 % do débito vai para os músculos." }] },
    { nome: "Frequência cardíaca", como: "Quatro corações.", bloom: "avaliar", pergunta: "Quem tem a frequência cardíaca mais alta?", polos: ["FC mais baixa", "FC mais alta"], casos: [
      { t: "Maratonista em repouso", p: 1, pq: "Volume sistólico grande e vago forte: pode ficar abaixo de 50." },
      { t: "Pessoa não treinada em repouso", p: 2, pq: "Perto de 75 por minuto." },
      { t: "Coração transplantado em repouso", p: 3, pq: "Sem o freio do vago, fica no ritmo do nó sinoatrial: perto de 100." },
      { t: "Pessoa jovem em esforço máximo", p: 4, pq: "Vago retirado e simpático no máximo." }] }
  ]
};
