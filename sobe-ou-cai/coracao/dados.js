/* Sobe ou Cai? · Coração e pressão · banco de situações */
window.SOC = {
  chave: "sobe-ou-cai-coracao-v1", titulo: "Coração e pressão", icone: "coracao",
  outra: ["respiracao", "Respiração e pH", "pulmao"],
  cores: [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"]],
  sit: [
    /* ───── Fase 1 · Um de cada vez ───── */
    { id: "c101", bloom: "aplicar", f: 1, cena: "O raio de uma arteríola aumenta um pouco.", itens: [{ v: "Resistência ao fluxo", r: "c", pq: "Raio um pouco maior, resistência muito menor." }] },
    { id: "c102", bloom: "aplicar", f: 1, cena: "As arteríolas de um músculo ativo abrem.", itens: [{ v: "Sangue que chega a esse músculo", r: "s", pq: "Raio maior, resistência menor: passa mais sangue." }] },
    { id: "c103", bloom: "aplicar", f: 1, cena: "Na anemia, o hematócrito cai: menos hemácias no mesmo volume de sangue.", itens: [{ v: "Viscosidade do sangue", r: "c", pq: "Menos células por volume, sangue mais ralo." }] },
    { id: "c104", bloom: "aplicar", f: 1, cena: "Em repouso, o vago age mais forte sobre o coração.", itens: [{ v: "Frequência cardíaca", r: "c", pq: "O vago é o freio do nó sinoatrial." }] },
    { id: "c105", bloom: "aplicar", f: 1, cena: "O simpático age mais forte sobre o coração.", itens: [{ v: "Frequência cardíaca", r: "s", pq: "O simpático é o acelerador." }] },
    { id: "c106", bloom: "aplicar", f: 1, cena: "A pressão arterial cai de repente.", itens: [{ v: "Disparo dos barorreceptores", r: "c", pq: "Parede menos esticada, barorreceptor dispara menos." }] },
    { id: "c107", bloom: "aplicar", f: 1, cena: "A panturrilha contrai e aperta as veias da perna.", itens: [{ v: "Retorno venoso", r: "s", pq: "É a bomba muscular: empurra o sangue de volta ao coração." }] },
    { id: "c108", bloom: "aplicar", f: 1, cena: "Uma veia da perna fica obstruída.", itens: [{ v: "Pressão dentro dos capilares dessa perna", r: "s", pq: "O sangue represa atrás do bloqueio." }] },
    { id: "c109", bloom: "aplicar", f: 1, cena: "Um coração é transplantado e fica sem nervos.", itens: [{ v: "Frequência cardíaca de repouso", r: "s", pq: "Sem o freio do vago, aparece o ritmo próprio do nó sinoatrial, perto de 100." }] },
    { id: "c110", bloom: "aplicar", f: 1, cena: "Volta menos sangue ao coração a cada batida.", itens: [{ v: "Volume sistólico", r: "c", pq: "Menos sangue chegando, menos sangue ejetado." }] },
    { id: "c111", bloom: "aplicar", f: 1, cena: "A frequência cardíaca dobra e o volume sistólico cai pela metade.", itens: [{ v: "Débito cardíaco", r: "i", pq: "Débito é frequência vezes volume sistólico: um compensou o outro." }] },
    { id: "c112", bloom: "aplicar", f: 1, cena: "O sangue atravessa as arteríolas, do começo ao fim.", itens: [{ v: "Pressão do sangue nesse trecho", r: "c", pq: "As arteríolas são os vasos de resistência: é nelas que a pressão despenca." }] },

    { id: "c113", bloom: "aplicar", f: 1, cena: "No atleta de resistência em repouso, cada batida ejeta mais sangue e o coração bate mais devagar.", itens: [{ v: "Débito cardíaco de repouso", r: "i", pq: "Mais volume por batida e menos batidas: o débito de repouso é o mesmo." }] },

    /* ───── Fase 2 · Em corrente ───── */
    { id: "c201", bloom: "analisar", f: 2, cena: "Você levanta rápido da cama. Primeiro instante, antes de qualquer ajuste.", itens: [
      { v: "Retorno venoso", r: "c", pq: "O sangue desce para as pernas e volta menos ao coração." },
      { v: "Volume sistólico", r: "c", pq: "Chega menos sangue, sai menos sangue." },
      { v: "Pressão arterial", r: "c", pq: "Menos sangue ejetado, pressão menor." },
      { v: "Disparo dos barorreceptores", r: "c", pq: "Parede menos esticada, eles disparam menos." }] },
    { id: "c202", bloom: "analisar", f: 2, cena: "A pressão caiu e o barorreflexo entra em ação.", itens: [
      { v: "Vago sobre o coração", r: "c", pq: "O reflexo solta o freio." },
      { v: "Simpático", r: "s", pq: "E pisa no acelerador." },
      { v: "Frequência cardíaca", r: "s", pq: "Menos vago e mais simpático." },
      { v: "Raio das arteríolas", r: "c", pq: "O simpático contrai os vasos." },
      { v: "Pressão arterial", r: "s", pq: "Coração mais rápido e vasos contraídos: a pressão volta." }] },
    { id: "c203", bloom: "analisar", f: 2, cena: "Você cruza a linha de chegada e para de repente, em pé.", itens: [
      { v: "Bomba muscular das pernas", r: "c", pq: "Músculo parado não aperta as veias." },
      { v: "Retorno venoso", r: "c", pq: "O sangue fica nas pernas." },
      { v: "Volume sistólico", r: "c", pq: "Volta menos, sai menos." },
      { v: "Pressão arterial", r: "c", pq: "Daí a tontura. A volta à calma é andando." }] },
    { id: "c204", bloom: "analisar", f: 2, cena: "A pressão arterial sobe de repente e o barorreflexo responde.", itens: [
      { v: "Disparo dos barorreceptores", r: "s", pq: "Parede mais esticada." },
      { v: "Vago sobre o coração", r: "s", pq: "Pressão subiu, o reflexo freia." },
      { v: "Simpático", r: "c", pq: "E tira o pé do acelerador." },
      { v: "Frequência cardíaca", r: "c", pq: "Mais vago, menos simpático." },
      { v: "Raio das arteríolas", r: "s", pq: "Com menos simpático, os vasos relaxam." }] },
    { id: "c205", bloom: "analisar", f: 2, cena: "Em pé na fila, no calor, a pessoa empalidece e desmaia (síncope vasovagal).", itens: [
      { v: "Vago sobre o coração", r: "s", pq: "De repente o vago freia forte." },
      { v: "Frequência cardíaca", r: "c", pq: "O coração não disparou: ele freou." },
      { v: "Raio dos vasos", r: "s", pq: "Os vasos relaxam." },
      { v: "Pressão arterial", r: "c", pq: "Coração lento e vasos abertos." },
      { v: "Sangue que chega ao cérebro", r: "c", pq: "Por isso o desmaio." }] },
    { id: "c206", bloom: "analisar", f: 2, cena: "Uma veia da perna é bloqueada por um coágulo.", itens: [
      { v: "Pressão dentro do capilar", r: "s", pq: "O sangue represa." },
      { v: "Líquido empurrado para o tecido", r: "s", pq: "Pressão maior no capilar empurra mais líquido para fora." },
      { v: "Volume da perna", r: "s", pq: "Sai mais líquido do que o linfático drena: edema." }] },

    /* ───── Fase 3 · O tempo muda tudo ───── */
    { id: "c301", bloom: "analisar", f: 3, cena: "Você levanta rápido da cama.", itens: [
      { v: "Pressão arterial", q: "No primeiro segundo", r: "c", pq: "O sangue desce para as pernas antes de o reflexo agir." },
      { v: "Frequência cardíaca", q: "Segundos depois", r: "s", pq: "O barorreflexo solta o vago e sobe o simpático." },
      { v: "Pressão arterial", q: "Segundos depois, comparada com o primeiro segundo", r: "s", pq: "O reflexo corrige: a tontura é o atraso desse ajuste." }] },
    { id: "c302", bloom: "analisar", f: 3, cena: "Você sai do repouso e começa a correr.", itens: [
      { v: "Vago sobre o coração", q: "No primeiro segundo", r: "c", pq: "Primeiro o freio é solto: a retirada vagal é rápida." },
      { v: "Frequência cardíaca", q: "No primeiro segundo", r: "s", pq: "Só de soltar o freio, o coração já acelera." },
      { v: "Simpático sobre o coração", q: "No primeiro segundo", r: "i", pq: "O simpático leva alguns segundos para chegar." },
      { v: "Simpático sobre o coração", q: "Vários segundos depois", r: "s", pq: "Agora, sim, o acelerador é pisado." }] },
    { id: "c303", bloom: "analisar", f: 3, cena: "Corrida longa no calor, no mesmo ritmo do começo ao fim.", itens: [
      { v: "Volume de plasma", q: "Dos 10 aos 50 minutos", r: "c", pq: "O suor leva plasma." },
      { v: "Volume sistólico", q: "Dos 10 aos 50 minutos", r: "c", pq: "Menos plasma e mais sangue na pele: volta menos ao coração." },
      { v: "Frequência cardíaca", q: "Dos 10 aos 50 minutos", r: "s", pq: "É a deriva cardiovascular: sobe para compensar." },
      { v: "Débito cardíaco", q: "Dos 10 aos 50 minutos", r: "i", pq: "A frequência sobe justamente para manter o débito." }] },
    { id: "c304", bloom: "analisar", f: 3, cena: "Uma pessoa tem apneia do sono, sem tratamento, por anos.", itens: [
      { v: "O₂ do sangue", q: "Durante cada pausa", r: "c", pq: "Sem ar entrando, o O₂ cai." },
      { v: "Simpático", q: "Durante cada pausa", r: "s", pq: "O O₂ baixo dispara os quimiorreceptores." },
      { v: "Simpático", q: "Anos depois, de dia, acordada", r: "s", pq: "Com os anos, o acelerador fica ligado também de dia." },
      { v: "Pressão arterial", q: "Anos depois, de dia", r: "s", pq: "Simpático alto o dia todo, pressão alta." }] },
    { id: "c305", bloom: "analisar", f: 3, cena: "Depois do tiro final, em vez de parar, você segue andando devagar.", itens: [
      { v: "Retorno venoso", q: "Comparado com parar em pé", r: "s", pq: "A panturrilha continua bombeando o sangue de volta." },
      { v: "Chance de tontura", q: "Comparada com parar em pé", r: "c", pq: "Com retorno venoso mantido, a pressão não despenca." }] },

    /* ───── Fase 4 · Vida real ───── */
    { id: "c401", bloom: "analisar", f: 4, cena: "Uma pessoa toma atenolol, um betabloqueador, e vai treinar.", cena_bach: "Na reabilitação cardíaca, um aluno toma atenolol, um betabloqueador, e vai treinar.", itens: [
      { v: "Efeito do simpático no coração", r: "c", pq: "O remédio ocupa o receptor β1." },
      { v: "Frequência cardíaca no treino", q: "Comparada com o treino sem o remédio", r: "c", pq: "O pulso sobe menos: medir o esforço pela frequência deixa de funcionar igual." },
      { v: "Pressão arterial", r: "c", pq: "Coração acelera menos e bate com menos força." }] },
    { id: "c402", bloom: "analisar", f: 4, cena: "Antes do treino, uma dose alta de pré-treino com cafeína.", cena_lic: "Antes da aula de Educação Física, um aluno toma uma lata de energético com muita cafeína.", itens: [
      { v: "Frequência cardíaca", r: "s", pq: "Estimulante age como o simpático." },
      { v: "Pressão arterial", r: "s", pq: "Coração mais rápido e vasos mais contraídos." },
      { v: "Risco de arritmia", r: "s", pq: "Estimulantes somados podem causar arritmia." }] },
    { id: "c403", bloom: "analisar", f: 4, cena: "Num pedal longo, o ciclista desidrata e perde plasma.", cena_lic: "Na gincana ao sol, um aluno corre sem beber água: desidrata e perde plasma.", itens: [
      { v: "Total de hemácias", r: "i", pq: "Nenhuma hemácia nova: mudou o líquido em volta." },
      { v: "Hematócrito", r: "s", pq: "As mesmas hemácias em menos plasma." },
      { v: "Viscosidade do sangue", r: "s", pq: "Sangue mais concentrado, mais grosso." },
      { v: "Trabalho do coração", r: "s", pq: "Sangue grosso pede mais força para ser empurrado." }] },
    { id: "c404", bloom: "analisar", f: 4, cena: "Exercício intenso: coração e pulmão respondem juntos.", cena_lic: "Pega-pega intenso na aula: coração e pulmão respondem juntos.", itens: [
      { v: "Débito cardíaco", r: "s", pq: "Frequência e volume sistólico sobem." },
      { v: "Raio das arteríolas do músculo ativo", r: "s", pq: "Elas abrem para o sangue chegar." },
      { v: "CO₂ produzido pelo músculo", r: "s", pq: "Mais trabalho, mais CO₂." },
      { v: "Ventilação", r: "s", pq: "O pulmão acompanha para eliminar o CO₂." }] },
    { id: "c405", bloom: "analisar", f: 4, cena: "Quem tinha apneia do sono passa a dormir com CPAP toda noite.", itens: [
      { v: "Pausas na respiração", r: "c", pq: "O CPAP mantém a via aberta." },
      { v: "Quedas de O₂ durante a noite", r: "c", pq: "Sem pausa, o O₂ não despenca." },
      { v: "Simpático", r: "c", pq: "Sem as quedas de O₂, os quimiorreceptores disparam menos." },
      { v: "Pressão arterial", r: "c", pq: "Menos simpático, pressão menor." }] }
  ]
};
