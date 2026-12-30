/* Série de cartões · Respiração */
window.CARTOES = {
  u: "respiratorio", titulo: "Respiração",
  lado: [
    { nome: "Conduz ou troca?", como: "O caminho do ar.", bloom: "compreender", pergunta: "O que acontece com o ar aqui?", colunas: ["Só conduz o ar", "Troca gás"], cartas: [
      { t: "Traqueia", c: 0, pq: "Parede grossa, com cartilagem: o ar só passa." },
      { t: "Brônquio", c: 0, pq: "Ainda é via de condução." },
      { t: "Bronquíolo terminal", c: 0, pq: "É o último trecho que só conduz." },
      { t: "Bronquíolo respiratório", c: 1, pq: "Já tem alvéolos na parede: aqui começa a troca." },
      { t: "Ducto alveolar", c: 1, pq: "Parede toda feita de alvéolos." },
      { t: "Alvéolo", c: 1, pq: "Parede finíssima, colada no capilar." }] },
    { nome: "Que músculo trabalha?", como: "Repouso ou esforço.", bloom: "compreender", pergunta: "Quando esse músculo trabalha?", colunas: ["Inspirar em repouso", "Inspirar forçado", "Expirar forçado"], cartas: [
      { t: "Diafragma", c: 0, pq: "É o principal músculo da inspiração, mesmo em repouso." },
      { t: "Intercostais externos", c: 0, pq: "Levantam as costelas na inspiração." },
      { t: "Esternocleidomastóideo", c: 1, pq: "Músculo acessório: puxa o tórax para cima quando falta ar." },
      { t: "Peitoral menor", c: 1, pq: "Acessório da inspiração: ajuda a levantar as costelas." },
      { t: "Reto do abdome", c: 2, pq: "Aperta o abdome e empurra o diafragma para cima." },
      { t: "Intercostais internos", c: 2, pq: "Puxam as costelas para baixo." }] },
    { nome: "Enfisema ou fibrose?", como: "Dois problemas opostos.", bloom: "compreender", pergunta: "De qual doença é isso?", colunas: ["Enfisema", "Fibrose"], cartas: [
      { t: "O pulmão estica fácil demais.", c: 0, pq: "Complacência alta: perdeu a mola elástica." },
      { t: "O pulmão fica duro.", c: 1, pq: "Complacência baixa: tecido cicatrizado não estica." },
      { t: "O ar fica preso na hora de soltar.", c: 0, pq: "Sem a tração elástica, a via pequena fecha antes de o ar sair." },
      { t: "Todos os volumes pulmonares ficam pequenos.", c: 1, pq: "O pulmão não consegue se expandir." },
      { t: "As paredes dos alvéolos são destruídas.", c: 0, pq: "Sobram menos alvéolos, e maiores: menos área de troca." },
      { t: "A parte difícil é encher o pulmão.", c: 1, pq: "É preciso muita pressão para pouco volume." }] }
  ],
  domino: [
    { nome: "Entra e sai", como: "A mecânica de um ciclo.", bloom: "analisar", correntes: [
      { gatilho: "O diafragma contrai.", elos: ["O diafragma desce e o tórax aumenta.", "A pressão intrapleural fica mais negativa.", "O pulmão acompanha e se expande.", "A pressão no alvéolo fica abaixo da atmosférica.", "O ar entra."], falsos: ["A pressão no alvéolo fica acima da atmosférica.", "O pulmão encolhe."], fecho: "O ar não é puxado: ele vai da pressão maior para a menor." },
      { gatilho: "O diafragma relaxa, em repouso.", elos: ["O diafragma sobe e o tórax diminui.", "O pulmão recolhe, como um elástico solto.", "A pressão no alvéolo fica acima da atmosférica.", "O ar sai.", "As pressões se igualam e o ar para de sair."], falsos: ["Os músculos do abdome empurram o ar para fora.", "A pressão no alvéolo cai."], fecho: "Expirar em repouso é passivo: ninguém faz força." }] },
    { nome: "Quem manda respirar", como: "CO₂, pH e ventilação.", bloom: "analisar", correntes: [
      { gatilho: "Você prende a respiração.", elos: ["O CO₂ se acumula no sangue.", "Aparece mais H⁺ no líquido em volta do bulbo.", "Os quimiorreceptores centrais disparam.", "O centro respiratório manda mais impulsos aos músculos.", "A vontade de respirar fica impossível de segurar."], falsos: ["O CO₂ do sangue cai.", "O centro respiratório desliga."], fecho: "O que mais manda respirar é o CO₂ subindo, não o O₂ caindo." },
      { gatilho: "Uma pessoa respira rápido e fundo sem precisar.", elos: ["Sai CO₂ demais.", "A PCO₂ do sangue cai.", "O pH do sangue sobe.", "Os vasos do cérebro fecham e o cálcio livre cai.", "Vêm a tontura e o formigamento."], falsos: ["O pH do sangue cai.", "A PCO₂ do sangue sobe."], fecho: "Hiperventilar não enche de O₂: tira CO₂ e mexe no pH." }] },
    { nome: "O₂ e alvéolo", como: "Entrega no músculo e surfactante.", bloom: "analisar", correntes: [
      { gatilho: "O músculo trabalha forte.", elos: ["Ele produz mais CO₂, H⁺ e calor.", "Ali, a hemoglobina segura o O₂ com menos força.", "Ela solta mais O₂ no músculo.", "O sangue venoso sai com menos O₂.", "A diferença entre o O₂ arterial e o venoso aumenta."], falsos: ["A hemoglobina segura o O₂ com mais força.", "O sangue venoso sai com mais O₂."], fecho: "Onde o músculo mais precisa, a hemoglobina mais entrega." },
      { gatilho: "Um bebê nasce muito antes da hora, com pouco surfactante.", elos: ["A tensão superficial nos alvéolos fica alta.", "Os alvéolos tendem a murchar na expiração.", "Cada inspiração precisa reabrir alvéolos fechados.", "O trabalho de respirar fica enorme.", "O bebê cansa e falta O₂ no sangue."], falsos: ["Os alvéolos ficam mais fáceis de abrir.", "A tensão superficial desaparece."], fecho: "O surfactante baixa a tensão e não deixa o alvéolo murchar." }] }
  ],
  ponto: [
    { nome: "O O₂ pelo caminho", como: "Do ar até a célula.", bloom: "avaliar", pergunta: "Onde a pressão de O₂ (PO₂) é maior?", polos: ["PO₂ mais alta", "PO₂ mais baixa"], casos: [
      { t: "Ar de fora, ao nível do mar", p: 1, pq: "Perto de 159 mmHg." },
      { t: "Ar dentro do alvéolo", p: 2, pq: "Perto de 104 mmHg: mistura com vapor de água e com o ar que ficou." },
      { t: "Sangue arterial", p: 3, pq: "Um pouco abaixo do alvéolo, perto de 95 mmHg." },
      { t: "Sangue venoso que volta ao pulmão", p: 4, pq: "Perto de 40 mmHg, em repouso." },
      { t: "Mitocôndria da célula", p: 5, pq: "É onde o O₂ é consumido: a menor de todas." }] },
    { nome: "Volumes do pulmão", como: "Do menor ao maior.", bloom: "avaliar", pergunta: "Qual o tamanho de cada volume no adulto?", polos: ["Menor volume", "Maior volume"], casos: [
      { t: "Espaço morto", p: 1, pq: "Perto de 150 mL: o ar que fica nas vias e não troca gás." },
      { t: "Volume corrente em repouso", p: 2, pq: "Perto de 500 mL por respiração." },
      { t: "Volume residual", p: 3, pq: "Perto de 1.200 mL: o ar que nunca sai." },
      { t: "Capacidade vital", p: 4, pq: "O máximo que entra e sai: perto de 4.800 mL." },
      { t: "Capacidade pulmonar total", p: 5, pq: "Capacidade vital mais volume residual: perto de 6.000 mL." }] },
    { nome: "Quem renova mais o alvéolo?", como: "Os mesmos 6 litros por minuto.", bloom: "avaliar", pergunta: "Todos ventilam 6 L por minuto. Quem leva mais ar novo ao alvéolo?", polos: ["Renova menos", "Renova mais"], casos: [
      { t: "30 respirações de 200 mL", p: 1, pq: "Tirando os 150 mL do espaço morto, sobram 50 mL por respiração: 1,5 L por minuto." },
      { t: "20 respirações de 300 mL", p: 2, pq: "Sobram 150 mL por respiração: 3 L por minuto." },
      { t: "12 respirações de 500 mL", p: 3, pq: "Sobram 350 mL por respiração: 4,2 L por minuto." },
      { t: "6 respirações de 1.000 mL", p: 4, pq: "Sobram 850 mL por respiração: 5,1 L por minuto." }] }
  ]
};
