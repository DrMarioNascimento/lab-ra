/* Olho na Figura · Membrana e potenciais · banco de perguntas
   fig: A membrana · B régua de milivolts · C potencial de ação. ok: zonas aceitas. r: resposta em palavras. */
window.ONF = {
  chave: "olho-na-figura-membrana-v1", titulo: "Membrana e potenciais", icone: "membrana",
  cores: [["#5fe0c8", "#1ea58d"], ["#6fb6ff", "#2f78d0"], ["#ffd16b", "#e39a1c"], ["#ff9a8a", "#e0574a"]],
  perg: [
    /* ───── Fase 1 · A membrana ───── */
    { id: "a01", f: 1, fig: "A", q: "De que lado da membrana há mais sódio (Na⁺)?", ok: ["fora"], r: "Fora da célula", pq: "Fora, cerca de 142; dentro, cerca de 14 (mEq/L)." },
    { id: "a02", f: 1, fig: "A", q: "De que lado da membrana há mais potássio (K⁺)?", ok: ["dentro"], r: "Dentro da célula", pq: "Dentro, cerca de 140; fora, cerca de 4 (mEq/L)." },
    { id: "a03", f: 1, fig: "A", q: "De que lado o cálcio livre (Ca²⁺) é quase zero?", ok: ["dentro"], r: "Dentro da célula", pq: "No citosol o cálcio livre é mínimo; fora há cerca de dez mil vezes mais." },
    { id: "a04", f: 1, fig: "A", q: "O oxigênio vai entrar na célula. Por onde ele passa?", ok: ["bicamada"], r: "Peça A: direto pela bicamada", pq: "O₂ e CO₂ atravessam os lipídios por difusão simples." },
    { id: "a05", f: 1, fig: "A", q: "O remédio do adesivo de nicotina é lipossolúvel. Por onde ele atravessa?", ok: ["bicamada"], r: "Peça A: direto pela bicamada", pq: "Molécula lipossolúvel atravessa a bicamada por difusão simples." },
    { id: "a06", f: 1, fig: "A", q: "Em repouso, o K⁺ vaza para fora da célula. Por onde?", ok: ["canal"], r: "Peça B: canal de íons", pq: "Canal aberto, íon a favor do gradiente, sem ATP." },
    { id: "a07", f: 1, fig: "A", q: "Por onde passa quase toda a água?", ok: ["aquaporina"], r: "Peça C: aquaporina", pq: "A água passa um pouco pela bicamada; quase toda vai pelas aquaporinas." },
    { id: "a08", f: 1, fig: "A", q: "A glicose entra no músculo a favor do gradiente, sem gastar ATP. Por onde?", ok: ["carreador"], r: "Peça D: carreador de uma substância", pq: "É o GLUT: difusão facilitada, leva só a glicose (uniporte)." },
    { id: "a09", f: 1, fig: "A", q: "Qual peça gasta ATP para empurrar íons contra o gradiente?", ok: ["bomba"], r: "Peça E: a bomba", pq: "Transporte ativo primário: a bomba usa ATP direto." },
    { id: "a10", f: 1, fig: "A", q: "Três Na⁺ saem e dois K⁺ entram. Qual peça faz isso?", ok: ["bomba"], r: "Peça E: a bomba de Na⁺/K⁺", pq: "É ela que mantém os gradientes de sódio e de potássio." },
    { id: "a11", f: 1, fig: "A", q: "No intestino, a glicose entra de carona com o sódio. Por onde?", ok: ["simporte"], r: "Peça F: carreador de duas substâncias", pq: "É o SGLT: o Na⁺ entra a favor do gradiente e puxa a glicose junto (ativo secundário)." },
    { id: "a12", f: 1, fig: "A", q: "Uma partícula grande, como o LDL, vai entrar na célula. Por onde?", ok: ["vesicula"], r: "Peça G: vesícula", pq: "Na endocitose, a membrana envolve o material e forma uma vesícula." },
    { id: "a13", f: 1, fig: "A", q: "O CO₂ produzido pela célula vai sair. Por onde?", ok: ["bicamada"], r: "Peça A: direto pela bicamada", pq: "Gás pequeno e sem carga: difusão simples pelos lipídios." },
    { id: "a14", f: 1, fig: "A", q: "Para onde o Na⁺ quer ir, se abrirem um canal para ele?", ok: ["dentro"], r: "Para dentro da célula", pq: "Há muito mais Na⁺ fora, e o interior é negativo: os dois puxam para dentro." },

    /* ───── Fase 2 · A régua de milivolts ───── */
    { id: "b01", f: 2, fig: "B", q: "Onde fica o potencial de repouso do neurônio?", ok: ["m70"], r: "−70 mV", pq: "No neurônio em repouso, o interior fica cerca de 70 mV mais negativo que o exterior." },
    { id: "b02", f: 2, fig: "B", q: "Onde fica o limiar do neurônio, o ponto sem volta do disparo?", ok: ["m55"], r: "−55 mV", pq: "Chegou ao limiar, nasce o potencial de ação." },
    { id: "b03", f: 2, fig: "B", q: "Se só o K⁺ pudesse passar, onde a membrana iria parar?", ok: ["m95"], r: "−95 mV", pq: "É o potencial de equilíbrio do potássio (EK)." },
    { id: "b04", f: 2, fig: "B", q: "Se só o Na⁺ pudesse passar, onde a membrana iria parar?", ok: ["p62"], r: "+62 mV", pq: "É o potencial de equilíbrio do sódio (ENa)." },
    { id: "b05", f: 2, fig: "B", q: "Onde fica o repouso da fibra muscular?", ok: ["m90"], r: "−90 mV", pq: "A fibra muscular repousa mais negativa que o neurônio." },
    { id: "b06", f: 2, fig: "B", q: "Até onde chega o pico do potencial de ação do neurônio?", ok: ["p30"], r: "+30 mV", pq: "No pico, o interior fica positivo por um instante." },
    { id: "b07", f: 2, fig: "B", q: "Em repouso a membrana deixa passar muito mais K⁺ que Na⁺. O repouso fica perto do equilíbrio de qual íon? Toque no valor dele.", ok: ["m95"], r: "−95 mV, o equilíbrio do K⁺", pq: "Quem passa mais puxa a membrana para o seu valor." },
    { id: "b08", f: 2, fig: "B", q: "Abriram em massa os canais de Na⁺. O potencial corre em direção a qual marca?", ok: ["p62"], r: "+62 mV, o equilíbrio do Na⁺", pq: "Agora quem passa mais é o Na⁺, e ele puxa para o valor dele." },
    { id: "b09", f: 2, fig: "B", q: "Os canais de K⁺ demoram a fechar depois do disparo. O potencial se aproxima de qual marca?", ok: ["m95"], r: "−95 mV", pq: "Com saída extra de K⁺, a membrana fica mais negativa que o repouso: hiperpolarização." },
    { id: "b10", f: 2, fig: "B", q: "Neurônio em −70 mV recebe juntos três sinais que despolarizam 10 mV cada. Que marca ele ultrapassa?", ok: ["m55"], r: "−55 mV, o limiar", pq: "Somados, levam a −40 mV: passou do limiar, dispara." },
    { id: "b11", f: 2, fig: "B", q: "No platô do coração, o potencial fica estacionado perto de qual marca?", ok: ["p0"], r: "0 mV", pq: "A entrada de Ca²⁺ quase compensa a saída de K⁺." },
    { id: "b12", f: 2, fig: "B", q: "Potássio alto no sangue: o K⁺ vaza menos. Partindo de −70 mV, o repouso do neurônio anda em direção a qual marca vizinha?", ok: ["m55"], r: "−55 mV", pq: "O repouso fica menos negativo: a célula fica um pouco despolarizada o tempo todo." },

    /* ───── Fase 3 · O potencial de ação ───── */
    { id: "c01", f: 3, fig: "C", q: "Em que trecho a membrana está em repouso, antes do estímulo?", ok: ["repouso"], r: "Trecho A", pq: "Canais de Na⁺ e de K⁺ dependentes de voltagem fechados: −70 mV." },
    { id: "c02", f: 3, fig: "C", q: "Em que trecho o estímulo leva a membrana até o limiar?", ok: ["limiar"], r: "Trecho B", pq: "A despolarização sobe de −70 até −55 mV." },
    { id: "c03", f: 3, fig: "C", q: "Em que trecho o Na⁺ entra em massa?", ok: ["subida"], r: "Trecho C: a subida", pq: "Canais de Na⁺ abertos: é a despolarização." },
    { id: "c04", f: 3, fig: "C", q: "Em que trecho o interior da célula fica positivo?", ok: ["pico"], r: "Trecho D: o pico", pq: "É a inversão do potencial: passa de 0 e chega perto de +30 mV." },
    { id: "c05", f: 3, fig: "C", q: "Em que trecho o K⁺ sai e o potencial desce?", ok: ["descida"], r: "Trecho E: a descida", pq: "O canal de Na⁺ travou e o de K⁺ abriu: é a repolarização." },
    { id: "c06", f: 3, fig: "C", q: "Em que trecho o potencial fica mais negativo que o repouso?", ok: ["hiper"], r: "Trecho F", pq: "É a hiperpolarização: os canais de K⁺ demoram a fechar." },
    { id: "c07", f: 3, fig: "C", q: "Entrou Na⁺, despolarizou, abriu mais canal, entrou mais Na⁺. Em que trecho isso acontece?", ok: ["subida"], r: "Trecho C: a subida", pq: "É a retroalimentação positiva que faz a curva disparar." },
    { id: "c08", f: 3, fig: "C", q: "Um estímulo fraco demais morre e a membrana volta ao repouso. Em que trecho ele para?", ok: ["limiar"], r: "Trecho B", pq: "Sem chegar ao limiar, fica só um potencial graduado." },
    { id: "c09", f: 3, fig: "C", q: "Toque num trecho em que nenhum estímulo, por mais forte, dispara outro potencial.", ok: ["subida", "pico", "descida"], r: "Trechos C, D e E", pq: "É o período refratário absoluto: os canais de Na⁺ já abriram ou estão travados." },
    { id: "c10", f: 3, fig: "C", q: "Em que trecho só um estímulo mais forte que o normal consegue disparar outro potencial?", ok: ["hiper"], r: "Trecho F", pq: "É o período refratário relativo: parte dos canais já se recuperou e a membrana está mais negativa." },
    { id: "c11", f: 3, fig: "C", q: "Em que trecho o canal de K⁺ dependente de voltagem está mais aberto?", ok: ["descida", "hiper"], r: "Trechos E e F", pq: "Ele abre depois do de Na⁺ e demora a fechar: faz a descida e o passar do ponto." },
    { id: "c12", f: 3, fig: "C", q: "Em que trecho a comporta de inativação tampa o canal de Na⁺?", ok: ["pico", "descida"], r: "Trechos D e E", pq: "Frações de milissegundo depois de abrir, o canal trava por dentro." },
    { id: "c13", f: 3, fig: "C", q: "Em que trecho a curva cruza a linha tracejada do limiar pela primeira vez?", ok: ["limiar", "subida"], r: "Entre os trechos B e C", pq: "A linha tracejada é −55 mV: dali para cima, a subida dispara." },

    /* ───── Fase 4 · Dedução na figura ───── */
    { id: "d01", f: 4, fig: "A", q: "A tetrodotoxina do baiacu bloqueia a passagem de Na⁺. Em que tipo de peça ela pega?", ok: ["canal"], r: "Peça B: canal de íons", pq: "Ela bloqueia canais de Na⁺ dependentes de voltagem." },
    { id: "d02", f: 4, fig: "A", q: "O omeprazol trava a peça que joga H⁺ no estômago gastando ATP. Que tipo de peça é?", ok: ["bomba"], r: "Peça E: uma bomba", pq: "A bomba de prótons é transporte ativo primário." },
    { id: "d03", f: 4, fig: "A", q: "No diabetes tipo 2, a insulina age mal e uma peça sobe pouco para a membrana do músculo. Qual?", ok: ["carreador"], r: "Peça D: o carreador de glicose", pq: "É o GLUT4: com pouco dele na membrana, a glicose fica no sangue." },
    { id: "d04", f: 4, fig: "A", q: "A célula ficou sem ATP. Qual peça para primeiro?", ok: ["bomba"], r: "Peça E: a bomba", pq: "É a única que usa ATP direto." },
    { id: "d05", f: 4, fig: "A", q: "Sem a bomba, o gradiente de Na⁺ vai sumindo. Qual outra peça deixa de funcionar por causa disso?", ok: ["simporte"], r: "Peça F: o carreador de duas substâncias", pq: "Ela depende do Na⁺ entrando a favor do gradiente para puxar a glicose." },
    { id: "d06", f: 4, fig: "A", q: "O soro caseiro tem sal e açúcar juntos de propósito. Que peça do intestino ele aproveita?", ok: ["simporte"], r: "Peça F: o carreador de Na⁺ com glicose", pq: "Sódio e glicose entram juntos, e a água vai atrás." },
    { id: "d07", f: 4, fig: "A", q: "Uma hemácia em água pura incha até romper. Por onde a água entrou, quase toda?", ok: ["aquaporina"], r: "Peça C: aquaporina", pq: "Solução hipotônica: a água entra por osmose." },
    { id: "d08", f: 4, fig: "B", q: "Um estímulo duas vezes mais forte dispara o neurônio. O pico chega a qual marca?", ok: ["p30"], r: "+30 mV, o mesmo de sempre", pq: "É tudo ou nada: estímulo mais forte faz mais disparos, não um disparo maior." },
    { id: "d09", f: 4, fig: "B", q: "Com o cálcio do sangue baixo, os canais de Na⁺ abrem mais fácil. Fica mais fácil chegar a qual marca?", ok: ["m55"], r: "−55 mV, o limiar", pq: "Nervos e músculos ficam excitáveis demais: formigamento." },
    { id: "d10", f: 4, fig: "B", q: "Um bloqueador de canal de cálcio age no coração. Ele mexe na fase que fica estacionada perto de qual marca?", ok: ["p0"], r: "0 mV, o platô", pq: "No platô, quem segura o potencial é a entrada de Ca²⁺." },
    { id: "d11", f: 4, fig: "C", q: "A lidocaína do dentista trava o canal de Na⁺ do nervo. Que trecho da curva deixa de acontecer?", ok: ["subida"], r: "Trecho C: a subida", pq: "Sem Na⁺ entrar, o potencial de ação não nasce e a dor não chega ao cérebro." },
    { id: "d12", f: 4, fig: "C", q: "Uma droga impede os canais de K⁺ dependentes de voltagem de abrir. Que trecho fica mais lento?", ok: ["descida"], r: "Trecho E: a descida", pq: "É a saída de K⁺ que traz o potencial de volta." },
    { id: "d13", f: 4, fig: "C", q: "Com o K⁺ alto fora da célula por muito tempo, muitos canais de Na⁺ ficam travados. Que trecho fica prejudicado?", ok: ["subida"], r: "Trecho C: a subida", pq: "Com poucos canais de Na⁺ disponíveis, a célula gera menos potenciais de ação: fraqueza e arritmia." },
    { id: "d14", f: 4, fig: "C", q: "O impulso anda para a frente e não volta. Qual trecho, logo atrás da onda, impede a volta?", ok: ["descida", "hiper"], r: "Trechos E e F", pq: "O trecho de trás está refratário: canais de Na⁺ travados e K⁺ saindo." }
  ]
};
