/* Sobe ou Cai? · Respiração e pH · banco de situações */
window.SOC = {
  chave: "sobe-ou-cai-respiracao-v1", titulo: "Respiração e pH", icone: "pulmao",
  outra: ["coracao", "Coração e pressão", "coracao"],
  cores: [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"]],
  sit: [
    /* ───── Fase 1 · Um de cada vez ───── */
    { id: "r101", bloom: "aplicar", f: 1, cena: "O CO₂ do sangue sobe.", itens: [{ v: "pH do sangue", r: "c", pq: "Mais CO₂, mais H⁺: o sangue fica mais ácido." }] },
    { id: "r102", bloom: "aplicar", f: 1, cena: "O CO₂ do sangue cai.", itens: [{ v: "pH do sangue", r: "s", pq: "Menos CO₂, menos H⁺: o sangue fica menos ácido." }] },
    { id: "r103", bloom: "aplicar", f: 1, cena: "Você respira de menos (hipoventila).", itens: [{ v: "CO₂ do sangue", r: "s", pq: "Sai menos CO₂ do que o corpo produz." }] },
    { id: "r104", bloom: "aplicar", f: 1, cena: "Você respira demais (hiperventila).", itens: [{ v: "CO₂ do sangue", r: "c", pq: "Sai mais CO₂ do que o corpo produz." }] },
    { id: "r105", bloom: "aplicar", f: 1, cena: "O CO₂ do sangue cai abaixo do normal.", itens: [{ v: "Vontade de respirar", r: "c", pq: "Os quimiorreceptores respondem principalmente ao CO₂ e ao H⁺: com pouco CO₂, o alarme demora." }] },
    { id: "r106", bloom: "aplicar", f: 1, cena: "Você passa a respirar curto e rápido, com os mesmos litros por minuto.", itens: [{ v: "Ventilação alveolar", r: "c", pq: "Em cada respiração, cerca de 150 mL ficam no espaço morto. Respirando curto, sobra pouco para o alvéolo." }] },
    { id: "r107", bloom: "aplicar", f: 1, cena: "Falta surfactante no alvéolo.", itens: [{ v: "Tensão superficial", r: "s", pq: "O surfactante é o que reduz essa tensão." }] },
    { id: "r108", bloom: "aplicar", f: 1, cena: "No enfisema, o pulmão perde a mola.", itens: [{ v: "Complacência do pulmão", r: "s", pq: "Pulmão mole demais: estica fácil e esvazia mal." }] },
    { id: "r109", bloom: "aplicar", f: 1, cena: "Na fibrose, o pulmão fica rígido.", itens: [{ v: "Complacência do pulmão", r: "c", pq: "Pulmão rígido estica pouco." }] },
    { id: "r110", bloom: "aplicar", f: 1, cena: "Na crise de asma, o músculo liso aperta os bronquíolos.", itens: [{ v: "Resistência à passagem do ar", r: "s", pq: "Raio menor, resistência maior." }] },
    { id: "r111", bloom: "aplicar", f: 1, cena: "No músculo ativo há mais CO₂, mais H⁺ e mais calor.", itens: [{ v: "O₂ que a hemoglobina solta ali", r: "s", pq: "É o efeito Bohr: a curva vai para a direita." }] },
    { id: "r112", bloom: "aplicar", f: 1, cena: "Entra ar entre as pleuras de um lado (pneumotórax).", itens: [{ v: "Volume desse pulmão", r: "c", pq: "Sem a pressão negativa entre as pleuras, o pulmão recolhe." }] },
    { id: "r113", bloom: "aplicar", f: 1, cena: "A ventilação alveolar dobra.", itens: [{ v: "CO₂ no alvéolo", r: "c", pq: "Dobrou a ventilação, o CO₂ alveolar cai pela metade." }] },
    { id: "r114", bloom: "aplicar", f: 1, cena: "O O₂ do sangue cai bastante, como na altitude.", itens: [{ v: "Ventilação", r: "s", pq: "O O₂ baixo estimula os quimiorreceptores periféricos." }] },

    { id: "r115", bloom: "aplicar", f: 1, cena: "Você prende a respiração por cinco segundos.", itens: [{ v: "O₂ do sangue", r: "i", pq: "Em poucos segundos o O₂ quase não muda. O que sobe primeiro é o CO₂." }] },

    /* ───── Fase 2 · Em corrente ───── */
    { id: "r201", bloom: "analisar", f: 2, cena: "Você prende a respiração.", itens: [
      { v: "O₂ do sangue", q: "Nos primeiros segundos", r: "i", pq: "O O₂ demora a cair de verdade." },
      { v: "CO₂ do sangue", r: "s", pq: "O corpo continua produzindo e nada sai." },
      { v: "pH do sangue", r: "c", pq: "Mais CO₂, mais H⁺." },
      { v: "Disparo dos quimiorreceptores", r: "s", pq: "Eles respondem ao CO₂ e ao H⁺." },
      { v: "Vontade de respirar", r: "s", pq: "Ela vem do CO₂ subindo, bem antes de o O₂ faltar." }] },
    { id: "r202", bloom: "analisar", f: 2, cena: "Você respira fundo e rápido, de propósito, por um minuto.", itens: [
      { v: "Ventilação alveolar", r: "s", pq: "Mais ar novo chegando ao alvéolo." },
      { v: "CO₂ do sangue", r: "c", pq: "Sai mais CO₂ do que se produz." },
      { v: "pH do sangue", r: "s", pq: "Menos CO₂, menos H⁺: alcalose respiratória." },
      { v: "O₂ levado pela hemoglobina", r: "i", pq: "Quase não sobe: a hemoglobina já estava quase cheia." }] },
    { id: "r203", bloom: "analisar", f: 2, cena: "Depois da cirurgia, o paciente recebe um opioide e respira lento e raso.", itens: [
      { v: "Resposta do bulbo ao CO₂", r: "c", pq: "O opioide freia o centro respiratório." },
      { v: "Ventilação", r: "c", pq: "Com o bulbo respondendo menos, respira-se menos." },
      { v: "CO₂ do sangue", r: "s", pq: "Hipoventilar acumula CO₂." },
      { v: "pH do sangue", r: "c", pq: "Acidose respiratória." }] },
    { id: "r204", bloom: "analisar", f: 2, cena: "Um coágulo bloqueia um ramo da artéria pulmonar (embolia).", itens: [
      { v: "Sangue que chega àqueles alvéolos", r: "c", pq: "O coágulo bloqueia a passagem." },
      { v: "Ar que chega àqueles alvéolos", r: "i", pq: "A via aérea está livre: o ar entra normalmente." },
      { v: "Troca de gás naquele trecho", r: "c", pq: "Para trocar é preciso ar e sangue no mesmo lugar." },
      { v: "Espaço morto alveolar", r: "s", pq: "Alvéolo ventilado e sem sangue vira espaço morto." }] },
    { id: "r205", bloom: "analisar", f: 2, cena: "Cetoacidose: o H⁺ do sangue sobe, e o pulmão está saudável.", itens: [
      { v: "pH do sangue", r: "c", pq: "Mais H⁺: acidose metabólica." },
      { v: "Ventilação", r: "s", pq: "A acidose estimula: respiração funda e rápida, de Kussmaul." },
      { v: "CO₂ do sangue", r: "c", pq: "O pulmão elimina CO₂ para compensar." },
      { v: "pH do sangue", q: "Depois que o pulmão compensa", r: "s", pq: "Com menos CO₂, o pH é puxado de volta." }] },
    { id: "r206", bloom: "analisar", f: 2, cena: "Na crise de asma, a pessoa usa a bombinha de salbutamol.", itens: [
      { v: "Contração do músculo liso do bronquíolo", r: "c", pq: "O salbutamol ativa o receptor β2 e o músculo relaxa." },
      { v: "Raio do bronquíolo", r: "s", pq: "Músculo relaxado, passagem mais larga." },
      { v: "Resistência à passagem do ar", r: "c", pq: "Raio maior, resistência menor." },
      { v: "Chiado", r: "c", pq: "Não é oxigênio: é passagem aberta." }] },

    /* ───── Fase 3 · O tempo muda tudo ───── */
    { id: "r301", bloom: "analisar", f: 3, cena: "Você sobe para a altitude e fica lá.", itens: [
      { v: "O₂ do sangue", q: "Na chegada", r: "c", pq: "Lá em cima entra menos O₂." },
      { v: "Ventilação", q: "Nas primeiras horas", r: "s", pq: "O O₂ baixo estimula os quimiorreceptores periféricos." },
      { v: "CO₂ do sangue", q: "Nas primeiras horas", r: "c", pq: "Hiperventilando, sai mais CO₂." },
      { v: "pH do sangue", q: "Nas primeiras horas", r: "s", pq: "Menos CO₂: alcalose respiratória." },
      { v: "Bicarbonato do sangue", q: "Em 1 a 3 dias", r: "c", pq: "O rim elimina bicarbonato para compensar." },
      { v: "Hemácias", q: "Em semanas", r: "s", pq: "A eritropoetina sobe e a medula produz mais." }] },
    { id: "r302", bloom: "analisar", f: 3, cena: "Antes de mergulhar em apneia, a pessoa hiperventila bastante.", itens: [
      { v: "CO₂ do sangue", q: "Antes de prender o ar", r: "c", pq: "Hiperventilar joga CO₂ fora." },
      { v: "O₂ guardado no sangue", q: "Antes de prender o ar", r: "i", pq: "Quase não sobe: a hemoglobina já estava quase cheia." },
      { v: "Tempo até vir a vontade de respirar", q: "Durante a apneia", r: "s", pq: "O alarme do CO₂ atrasa." },
      { v: "Risco de desmaiar sem aviso", q: "Durante a apneia", r: "s", pq: "O O₂ pode acabar antes de o alarme tocar." }] },
    { id: "r303", bloom: "analisar", f: 3, cena: "Acidose metabólica: quem compensa, e quando?", itens: [
      { v: "Ventilação", q: "Em minutos", r: "s", pq: "O pulmão responde em minutos." },
      { v: "CO₂ do sangue", q: "Em minutos", r: "c", pq: "Hiperventilando, sai CO₂." },
      { v: "Ajuste feito pelo rim", q: "Em minutos", r: "i", pq: "O rim ainda não teve tempo." },
      { v: "Ajuste feito pelo rim", q: "Em dias", r: "s", pq: "O pulmão responde em minutos; o rim, em dias." }] },
    { id: "r304", bloom: "analisar", f: 3, cena: "Um bebê prematuro nasce com pouco surfactante e depois recebe reposição.", itens: [
      { v: "Tensão superficial no alvéolo", q: "Antes da reposição", r: "s", pq: "Falta quem reduza a tensão." },
      { v: "Trabalho para reabrir os alvéolos", q: "Antes da reposição", r: "s", pq: "Os alvéolos fecham a cada expiração." },
      { v: "Tensão superficial no alvéolo", q: "Depois da reposição", r: "c", pq: "O surfactante reduz a tensão." },
      { v: "Trabalho para respirar", q: "Depois da reposição", r: "c", pq: "O alvéolo fica aberto e expandir custa menos." }] },

    /* ───── Fase 4 · Vida real ───── */
    { id: "r401", bloom: "analisar", f: 4, cena: "Alguém respira monóxido de carbono num ambiente fechado.", itens: [
      { v: "Hemoglobina ocupada pelo monóxido", r: "s", pq: "Ele se liga com muito mais força que o O₂." },
      { v: "O₂ levado pela hemoglobina", r: "c", pq: "O lugar do O₂ está ocupado." },
      { v: "Cor arroxeada dos lábios", r: "i", pq: "Esse sangue continua vermelho vivo: a falta do roxo engana." }] },
    { id: "r402", bloom: "analisar", f: 4, cena: "Exercício intenso: olhe para o músculo que trabalha.", cena_lic: "Corrida intensa na aula: olhe para o músculo que trabalha.", itens: [
      { v: "CO₂ e H⁺ no músculo", r: "s", pq: "Mais trabalho, mais CO₂ e mais ácido." },
      { v: "Temperatura do músculo", r: "s", pq: "Músculo ativo esquenta." },
      { v: "Afinidade da hemoglobina pelo O₂", r: "c", pq: "CO₂, H⁺ e calor levam a curva para a direita." },
      { v: "O₂ entregue ao músculo", r: "s", pq: "A hemoglobina solta mais O₂ onde mais se precisa." }] },
    { id: "r403", bloom: "analisar", f: 4, cena: "Anos de cigarro: enfisema.", cena_bach: "Reabilitação pulmonar: anos de cigarro, enfisema.", itens: [
      { v: "Área de troca", r: "c", pq: "As paredes dos alvéolos são destruídas." },
      { v: "Complacência do pulmão", r: "s", pq: "Pulmão mole demais." },
      { v: "Mola para esvaziar o pulmão", r: "c", pq: "Sem mola, o ar entra e não sai direito." },
      { v: "Dificuldade para expirar", r: "s", pq: "No enfisema, o difícil é soltar o ar." }] },
    { id: "r404", bloom: "analisar", f: 4, cena: "Numa crise de ansiedade, a pessoa respira rápido e fundo por vários minutos.", cena_lic: "Antes de apresentar o trabalho, uma aluna em crise de ansiedade respira rápido e fundo por minutos.", itens: [
      { v: "CO₂ do sangue", r: "c", pq: "Saiu CO₂ demais." },
      { v: "pH do sangue", r: "s", pq: "Alcalose respiratória." },
      { v: "Cálcio iônico do sangue", r: "c", pq: "Com o pH mais alto, mais cálcio gruda na albumina." },
      { v: "Excitabilidade dos nervos", r: "s", pq: "Menos cálcio livre: formigamento e mãos em garra." }] },
    { id: "r405", bloom: "analisar", f: 4, cena: "Exercício intenso: pulmão e coração respondem juntos.", cena_lic: "Pega-pega intenso na aula: pulmão e coração respondem juntos.", itens: [
      { v: "O₂ consumido pelo músculo", r: "s", pq: "Mais trabalho, mais consumo." },
      { v: "CO₂ produzido", r: "s", pq: "Mais metabolismo, mais CO₂." },
      { v: "Ventilação", r: "s", pq: "O pulmão acompanha para eliminar o CO₂." },
      { v: "Débito cardíaco", r: "s", pq: "O coração leva mais sangue ao pulmão e ao músculo." }] }
  ]
};
