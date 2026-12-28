/* O Golpe dos Três Pulsos · casos
   meta: lista de condições que a curva precisa cumprir.
   {t:"pico",min,max} · {t:"janela",a,b,min} · {t:"zera"} · {t:"ate",marca,min}
   fixo: pulsos travados · rec: permite recrutar a segunda unidade motora. certa é sempre o índice da opção correta. */
window.GOLPE = {
  chave: "golpe-tres-pulsos-v1",
  casos: [
    {
      id: "g1", tit: "A tranca apressada", metaTxt: "Faça o pico chegar a 12 ou mais.", meta: [{ t: "pico", min: 12 }],
      boato: { quem: "Técnico de TI", fala: "Para abrir essa tranca, só mandando um pulso mais forte. Só pode!" },
      aposta: { q: "Você tem três pulsos iguais. Dá para chegar a 12?", ops: ["Não: pulsos iguais dão sempre a mesma força", "Sim, se ficarem bem juntos", "Sim, se ficarem bem separados"], certa: 1 },
      selo: { q: "O que abriu a tranca?", ops: ["Cada pulso saiu mais forte que o anterior", "O novo abalo chegou quando ainda sobrava força do anterior", "Entrou outra unidade motora para ajudar"], certa: 1 },
      laudo: "Os abalos se somaram antes que a força voltasse à linha de base. Deu para atingir a meta sem aumentar a intensidade de nenhum pulso. Isso é a somação.",
      virada: { q: "E com os três pulsos bem separados, em 0, 6 e 12? O pico seria...", ops: ["6", "12", "18"], certa: 0, pq: "Cada abalo termina antes do próximo: nada se soma." }
    },
    {
      id: "g2", tit: "Pausa total", metaTxt: "Faça a força voltar a zero antes de cada novo pulso.", meta: [{ t: "zera" }],
      boato: { quem: "Técnico de TI", fala: "Mandou três pulsos, a fibra da tranca fica contraída direto. Não tem como relaxar no meio." },
      aposta: { q: "Dá para mandar três pulsos e ver três abalos separados?", ops: ["Sim, se houver tempo para relaxar entre eles", "Não: três pulsos sempre se somam", "Só com pulsos mais fracos"], certa: 0 },
      selo: { q: "O que a curva mostrou entre um pulso e outro?", ops: ["A força voltou à linha de base: relaxamento completo", "A força ficou parada no pico", "A força caiu abaixo de zero"], certa: 0 },
      laudo: "Com intervalo suficiente, cada pulso dá um abalo isolado: a força sobe, desce e zera antes do próximo. Mesmos pulsos, nenhuma somação.",
      virada: { q: "Trazendo o terceiro pulso para 2 marcas depois do segundo, o que aparece?", ops: ["Somação: o pico passa de 6", "Nada muda: o pico continua em 6", "A força zera mais depressa"], certa: 0, pq: "O terceiro abalo chega com força do segundo ainda presente." }
    },
    {
      id: "g3", tit: "A trava que não pode fechar", metaTxt: "Mantenha a força em 8 ou mais nas marcas 4, 5 e 6.", meta: [{ t: "janela", a: 4, b: 6, min: 8 }],
      boato: { quem: "Chefe da segurança", fala: "Para segurar a trava aberta, é só fazer o maior pico que der." },
      aposta: { q: "Os pulsos em 0, 1 e 2 dão o maior pico (14). Eles seguram 8 ou mais até a marca 6?", ops: ["Sim: quem tem o maior pico segura mais tempo", "Não: o pico vem cedo e a força cai antes"], certa: 1 },
      selo: { q: "Por que juntar tudo no começo não serve aqui?", ops: ["O pico veio cedo e a força já tinha caído na marca 6", "O pico ficou baixo demais", "Os pulsos ficaram fracos"], certa: 0 },
      laudo: "Pico e sustentação são metas diferentes. Juntos demais, os pulsos dão pico alto e curto. Distribuídos, mantêm a força por mais tempo.",
      virada: { q: "A sequência 0, 2 e 3 também seguraria 8 ou mais nas marcas 4, 5 e 6?", ops: ["Sim", "Não"], certa: 0, pq: "Dá 12, 12 e 8 nas três marcas." }
    },
    {
      id: "g4", tit: "A chave delicada", metaTxt: "O segundo pulso está preso na marca 1. Deixe o pico entre 9 e 11: mais que isso, o alarme toca.", meta: [{ t: "pico", min: 9, max: 11 }], fixo: { p2: 1 }, ini: [0, 1, 2],
      boato: { quem: "Chaveiro do banco", fala: "Com três pulsos, o pico é sempre o mesmo. Tanto faz onde fica o terceiro." },
      aposta: { q: "Com os dois primeiros em 0 e 1, atrasar o terceiro muda o pico?", ops: ["Não: o pico é sempre 14", "Sim: atrasado, ele deixa de somar no pico"], certa: 1 },
      selo: { q: "O que o terceiro pulso deixou de fazer?", ops: ["Chegou tarde e não somou com o pico dos dois primeiros", "Ficou mais fraco que os outros dois", "Apagou a força dos dois primeiros"], certa: 0 },
      laudo: "O pico depende de quanto os abalos se sobrepõem. O terceiro pulso, atrasado, encontra pouca força restante: o pico fica só com a soma dos dois primeiros.",
      virada: { q: "Segurar um copo cheio com pulsos mais espaçados nas mesmas unidades motoras. A água...", ops: ["Oscila: a força sobe e desce entre os pulsos", "Fica parada: a força não muda", "Sobe sozinha"], certa: 0, pq: "Com relaxamento parcial entre os pulsos, a força oscila." }
    },
    {
      id: "g5", tit: "A janela mudou", metaTxt: "Agora mantenha a força em 8 ou mais nas marcas 5, 6 e 7.", meta: [{ t: "janela", a: 5, b: 7, min: 8 }],
      boato: { quem: "Técnico de TI", fala: "A sequência que segurou a trava do outro cofre segura esta também." },
      aposta: { q: "Os pulsos em 0, 2 e 4 seguravam as marcas 4 a 6. Seguram a marca 7?", ops: ["Sim: a força se mantém por muito tempo", "Não: na marca 7 a força já caiu"], certa: 1 },
      selo: { q: "O que foi preciso mudar para a janela nova?", ops: ["Deslocar os pulsos para mais tarde", "Aumentar a intensidade dos pulsos", "Juntar os três no começo"], certa: 0 },
      laudo: "A força segue os pulsos no tempo. Para sustentar mais tarde, os pulsos precisam chegar mais tarde. O ritmo dos disparos desenha a curva de força.",
      virada: { q: "Para manter a força por muito tempo, o nervo precisa...", ops: ["Continuar disparando em sequência", "Mandar um único pulso bem forte", "Parar de disparar"], certa: 0, pq: "Sem novo pulso, o cálcio é recaptado e a força cai." }
    },
    {
      id: "g6", tit: "O pico inocente", metaTxt: "Uma sequência só: pico de 12 ou mais e força de 8 ou mais nas marcas 4, 5 e 6.", meta: [{ t: "pico", min: 12 }, { t: "janela", a: 4, b: 6, min: 8 }],
      boato: { quem: "Chefe da segurança", fala: "As duas gravações chegaram a 12. Então as duas abriram as duas trancas." },
      aposta: { q: "Duas sequências chegam a 12 ou mais. As duas sustentam a janela?", ops: ["Sim: chegou a 12, sustenta", "Não: depende de quando o pico acontece"], certa: 1 },
      selo: { q: "O que separa a sequência que serve da que não serve?", ops: ["A força que ainda existe na marca 6", "O tamanho do maior pico", "A intensidade de cada pulso"], certa: 0 },
      laudo: "Chegar ao pico não prova sustentação. Em 0, 1 e 2 a força despenca para 4 na marca 6. Em 0, 2 e 3 o pico é 12 e a força ainda é 8 na marca 6.",
      virada: { q: "A caixa quase caiu no fim da tarefa. O mais provável é que os pulsos tenham ficado...", ops: ["Concentrados no início", "Bem distribuídos", "Mais fortes no fim"], certa: 0, pq: "Força alta cedo e em queda no fim: faltou sustentação." }
    },
    {
      id: "g7", tit: "O reforço secreto", metaTxt: "Faça o pico chegar a 18 ou mais.", meta: [{ t: "pico", min: 18 }], rec: true,
      boato: { quem: "Técnico de TI", fala: "É só juntar mais os pulsos que chega em 18." },
      aposta: { q: "Com uma unidade motora só, três pulsos juntos chegam a 18?", ops: ["Sim, bem juntos chegam", "Não: o máximo com uma unidade é 14"], certa: 1 },
      selo: { q: "O que permitiu passar de 14?", ops: ["Entrou outra unidade motora: recrutamento", "Os pulsos ficaram mais juntos ainda", "Cada pulso ficou mais forte"], certa: 0 },
      laudo: "A somação tem teto. Para ir além, o sistema nervoso recruta outra unidade motora: mais fibras recebem cálcio e mais pontes cruzadas fazem força.",
      virada: { q: "Trocar a sacola leve por uma pesada. O que o sistema nervoso faz primeiro para dar conta?", ops: ["Recruta mais unidades motoras e dispara mais vezes", "Faz cada potencial de ação ficar maior", "Desliga as unidades pequenas"], certa: 0, pq: "O potencial de ação é tudo ou nada: a força cresce por recrutamento e frequência." }
    },
    {
      id: "g8", tit: "O cofre com pressa", metaTxt: "Chegue a 12 ou mais até a marca 3.", meta: [{ t: "ate", marca: 3, min: 12 }],
      boato: { quem: "Gerente do banco", fala: "Abrir depressa é ter força máxima maior. O resto é conversa." },
      aposta: { q: "Duas sequências chegam à mesma força máxima. O que faz uma delas vencer a trava mais cedo?", ops: ["Nada: força máxima igual, tempo igual", "Disparos iniciais mais próximos"], certa: 1 },
      selo: { q: "Por que a força subiu mais cedo?", ops: ["O novo pulso chegou com o cálcio livre ainda alto", "A fibra ficou mais grossa na hora", "O primeiro pulso foi mais forte"], certa: 0 },
      laudo: "Com os disparos iniciais mais próximos, cada pulso chega enquanto o cálcio livre ainda está elevado. A força sobe mais rápido e a trava cede mais cedo.",
      virada: { q: "No corpo é igual. Dois saltos com a mesma força máxima, mas um sai tarde demais. Nele, os primeiros abalos...", ops: ["Se sobrepuseram menos", "Se sobrepuseram mais", "Foram mais fortes"], certa: 0, pq: "Menos sobreposição no início, força subindo mais devagar." }
    }
  ]
};
