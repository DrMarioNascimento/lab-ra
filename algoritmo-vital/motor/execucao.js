/* Algoritmo Vital · peças, limites e execução do plano.
   Puro: recebe a sala, a variante e o plano; devolve só o resultado. */
(function (G) {
  "use strict";
  var F = G.AV_FISIO;
  function n0(x) { return String(Math.round(x)); }
  function n1(x) { return x.toFixed(1).replace(".", ","); }
  function n2(x) { return x.toFixed(2).replace(".", ","); }

  /* Cada peça regula uma coisa. "vals" são os valores que o + e o − percorrem; "pad" é o valor ao encaixar. */
  var PECAS = {
    fr:    { nome: "Frequência respiratória", curto: "Respirações", mini: "Respirações", faz: "Quantas vezes o organismo respira por minuto.", sis: "ar", ic: "fr", vals: [12, 16, 20, 24, 30, 36, 42], pad: 2, rot: function (v) { return v + "/min"; }, ap: function (S, v) { S.FR = v; } },
    vc:    { nome: "Volume de cada respiração", curto: "Volume de ar", mini: "Volume de ar", faz: "Quanto ar entra em cada respiração.", sis: "ar", ic: "vc", vals: [0.5, 0.8, 1.2, 1.6, 2.0], pad: 1, rot: function (v) { return n1(v) + " L"; }, ap: function (S, v) { S.VC = v; } },
    fc:    { nome: "Frequência cardíaca", curto: "Batimentos", mini: "Batimentos", faz: "Quantas vezes o coração bate por minuto.", sis: "coracao", ic: "fc", vals: [80, 100, 120, 140, 160, 180, 200], pad: 1, rot: function (v) { return v + " bpm"; }, ap: function (S, v) { S.FC = v; } },
    contr: { nome: "Força da contração do coração", curto: "Força do coração", mini: "Força", faz: "Com quanta força o coração se contrai em cada batimento.", sis: "coracao", ic: "contr", vals: [1, 1.15, 1.3, 1.45], pad: 1, rot: function (v) { return v === 1 ? "normal" : "+" + n0((v - 1) * 100) + "%"; }, ap: function (S, v) { S.contr = v; } },
    veno:  { nome: "Apertar as veias", curto: "Apertar as veias", mini: "Veias", faz: "Aperta as veias: empurra de volta ao coração o sangue que estava guardado nelas.", sis: "vasos", ic: "veno", vals: [0, 1, 2, 3], pad: 1, rot: function (v) { return v === 0 ? "soltas" : "aperto " + v; }, ap: function (S, v) { S.veno = v; } },
    vaso:  { nome: "Fechar arteríolas do rim e do intestino", curto: "Fechar arteríolas", mini: "Arteríolas", faz: "Fecha as arteríolas do rim e do intestino: sobra pressão, mas esses órgãos recebem menos sangue.", sis: "vasos", ic: "vaso", vals: [0, 1, 2, 3], pad: 1, rot: function (v) { return v === 0 ? "abertas" : "aperto " + v; }, ap: function (S, v) { S.vaso = v; } },
    pele:  { nome: "Abrir os vasos da pele", curto: "Abrir a pele", mini: "Pele", faz: "Abre os vasos da pele: o sangue leva o calor de dentro do corpo até a pele.", sis: "pele", ic: "pele", vals: [0, 1, 2, 3], pad: 1, rot: function (v) { return v === 0 ? "fechada" : "aberta " + v; }, ap: function (S, v) { S.pele = v; } },
    suor:  { nome: "Suar", curto: "Suor", mini: "Suor", faz: "Quanto suor sai por hora. Suor que evapora tira calor da pele e leva água e sal.", sis: "pele", ic: "suor", vals: [0, 0.5, 1.0, 1.5, 2.0], pad: 1, rot: function (v) { return n1(v) + " L/h"; }, ap: function (S, v) { S.suor = v; } },
    agua:  { nome: "Beber água", curto: "Beber água", mini: "Água", faz: "Um gole de água neste passo. Age na hora, não fica valendo depois.", sis: "agua", ic: "agua", vals: [200, 400, 600, 1000], pad: 1, agora: true, rot: function (v) { return v + " mL"; }, ap: function (S, v) { S.estomago += v / 1000; } },
    iso:   { nome: "Beber isotônico", curto: "Isotônico", mini: "Isotônico", faz: "Um gole de bebida com um pouco de sal neste passo. Age na hora.", sis: "agua", ic: "iso", vals: [200, 400, 600, 1000], pad: 1, agora: true, rot: function (v) { return v + " mL"; }, ap: function (S, v) { S.estomago += v / 1000; S.naEst += v / 1000 * 25; } },
    sal:   { nome: "Comer algo salgado", curto: "Sal", mini: "Sal", faz: "Uma porção de sal neste passo. Age na hora.", sis: "agua", ic: "sal", vals: [1.5, 3, 6], pad: 0, agora: true, rot: function (v) { return n1(v).replace(",0", "") + " g"; }, ap: function (S, v) { S.cat += v * 17; } },
    ritmo: { nome: "Ritmo do exercício", curto: "Ritmo", mini: "Ritmo", faz: "O quanto do esforço pedido o organismo faz.", sis: "musculo", ic: "ritmo", vals: [0.55, 0.7, 0.85, 1], pad: 2, rot: function (v) { return n0(v * 100) + "%"; }, ap: function (S, v) { S.ritmo = v; } },
    calma: { nome: "Depois do esforço", curto: "Depois do esforço", mini: "Depois", faz: "O que o organismo faz quando o esforço acaba: ficar parado em pé, caminhar devagar ou deitar com as pernas para cima.", sis: "musculo", ic: "calma", vals: ["pe", "cam", "rep"], pad: 0, rot: function (v) { return v === "pe" ? "ficar em pé" : v === "cam" ? "caminhar" : "deitar"; }, ap: function (S, v) { S.modo = v; } }
  };

  /* Limites: quando "falha" é verdadeiro, o organismo não aguenta. "txt" conta a consequência, sem dizer a saída. */
  var LIMITES = {
    pamBaixa: { falha: function (L) { return L.PAM < 60; }, txt: function (L) { return "a pressão arterial a níveis críticos: " + n0(L.PAM) + " mmHg de pressão média. Faltou sangue no cérebro e o organismo desmaiou."; } },
    pamAlta: { falha: function (L) { return L.PAM > 160; }, txt: function (L) { return "a pressão arterial a níveis perigosos: " + n0(L.PAM) + " mmHg de pressão média. Os vasos não aguentam essa carga."; } },
    rimSeco: { falha: function (L) { return L.PAM * L.visc / 93 < 0.4; }, txt: function (L) { return "o rim e o intestino a ficar quase sem sangue: só " + n0(L.PAM * L.visc / 93 * 100) + "% do fluxo normal. Esses órgãos começaram a sofrer."; } },
    co2Alto: { falha: function (L) { return L.PaCO2 > 50; }, txt: function (L) { return "o gás carbônico a se acumular no sangue: PaCO₂ de " + n0(L.PaCO2) + " mmHg e pH " + n2(L.pH) + ". O sangue ficou ácido e veio falta de ar intensa."; } },
    co2Baixo: { falha: function (L) { return L.PaCO2 < 26; }, txt: function (L) { return "o gás carbônico a cair demais: PaCO₂ de " + n0(L.PaCO2) + " mmHg e pH " + n2(L.pH) + ". Os vasos do cérebro se fecharam: tontura, formigamento e visão escura."; } },
    satBaixa: { falha: function (L) { return L.Sa < 80; }, txt: function (L) { return "o oxigênio do sangue a níveis críticos: saturação de " + n0(L.Sa) + "% (PaO₂ de " + n0(L.PaO2) + " mmHg). O cérebro não funciona assim."; } },
    acido: { falha: function (L) { return L.La > 10; }, txt: function (L) { return "o músculo a trabalhar sem oxigênio suficiente: lactato de " + n1(L.La) + " mmol/L e pH " + n2(L.pH) + ". As pernas travaram."; } },
    tAlta: { falha: function (L) { return L.T >= 40; }, txt: function (L) { return "a temperatura do corpo a níveis críticos: " + n1(L.T) + " °C. O organismo entrou em colapso pelo calor."; } },
    seco: { falha: function (L) { return L.desid >= 4; }, txt: function (L) { return "a perda de água a níveis críticos: " + n1(L.desid) + "% da massa do corpo. O sangue ficou com pouco volume e o organismo parou."; } },
    naBaixo: { falha: function (L) { return L.Na < 130; }, txt: function (L) { return "o sódio do sangue a cair demais: " + n0(L.Na) + " mmol/L. A água entrou nas células e o cérebro inchou."; } },
    naAlto: { falha: function (L) { return L.Na > 150; }, txt: function (L) { return "o sódio do sangue a subir demais: " + n0(L.Na) + " mmol/L. A água saiu das células e elas murcharam."; } },
    ganhou: { falha: function (L) { return L.desid < -0.3; }, txt: function (L) { return "o corpo a ficar com água sobrando: " + n1(-L.desid * 0.7) + " L a mais do que no começo. Entrou mais água do que saiu, e o sódio do sangue começou a se diluir."; } },
    cheio: { falha: function (L) { return L.estomago > 0.8; }, txt: function (L) { return "o estômago a encher demais: " + n0(L.estomago * 1000) + " mL parados, acima dos 800 mL que ele aguenta. Veio enjoo e vômito."; } },
    arDemais: { falha: function (L) { return L.VE > 150; }, txt: function (L) { return "a respiração a passar do que os músculos aguentam: " + n0(L.VE) + " L de ar por minuto. Os músculos da respiração cansaram."; } }
  };

  /* Metas de chegada: conferidas só no último passo. */
  var METAS = {
    co2Faixa: { ok: function (L) { return L.PaCO2 >= 35 && L.PaCO2 <= 45; }, txt: function (L) { return "a PaCO₂ ficou em " + n0(L.PaCO2) + " mmHg, fora da faixa de 35 a 45"; } },
    pamFaixa: { ok: function (L) { return L.PAM >= 70 && L.PAM <= 105; }, txt: function (L) { return "a pressão média ficou em " + n0(L.PAM) + " mmHg, fora da faixa de 70 a 105"; } },
    pamMin: { ok: function (L, a) { return L.PAM >= a; }, txt: function (L, a) { return "a pressão média terminou em " + n0(L.PAM) + " mmHg, abaixo de " + n0(a); } },
    ritmoMin: { ok: function (L, a) { return L.ritmoMedio >= (a || 0.9) - 1e-9; }, txt: function (L, a) { return "o ritmo médio foi de " + n0(L.ritmoMedio * 100) + "%, abaixo dos " + n0((a || 0.9) * 100) + "% pedidos"; } },
    tMax: { ok: function (L, a) { return L.T <= (a || 39); }, txt: function (L, a) { return "a temperatura ficou em " + n1(L.T) + " °C, acima de " + n1(a || 39); } },
    naFaixa: { ok: function (L) { return L.Na >= 135 && L.Na <= 145; }, txt: function (L) { return "o sódio ficou em " + n0(L.Na) + " mmol/L, fora da faixa de 135 a 145"; } },
    desidMax: { ok: function (L, a) { return L.desid <= (a || 2); }, txt: function (L, a) { return "a perda de água ficou em " + n1(L.desid) + "% da massa, acima de " + n1(a || 2) + "%"; } },
    satMin: { ok: function (L, a) { return L.Sa >= (a || 88); }, txt: function (L, a) { return "a saturação ficou em " + n0(L.Sa) + "%, abaixo de " + n0(a || 88) + "%"; } },
    laMax: { ok: function (L, a) { return L.La <= (a || 4); }, txt: function (L, a) { return "o lactato ficou em " + n1(L.La) + " mmol/L, acima de " + n1(a || 4); } },
    sangueMax: { ok: function (L, a) { return L.sangrou <= a; }, txt: function (L, a) { return "o organismo perdeu " + n0(L.sangrou * 1000) + " mL de sangue, mais que " + n0(a * 1000) + " mL"; } },
    arMax: { ok: function (L, a, H) { return somaAr(H) <= a; }, txt: function (L, a, H) { return "o organismo movimentou " + n0(somaAr(H)) + " L de ar, mais que " + n0(a) + " L"; } },
    dcMin: { ok: function (L, a) { return L.DC >= a; }, txt: function (L, a) { return "o coração terminou mandando " + n1(L.DC) + " L de sangue por minuto, menos que " + n1(a) + " L"; } },
    naFina: { ok: function (L) { return L.Na >= 138 && L.Na <= 142; }, txt: function (L) { return "o sódio ficou em " + n0(L.Na) + " mmol/L, fora da faixa de 138 a 142"; } },
    fcMax: { ok: function (L, a) { return L.FC <= a; }, txt: function (L, a) { return "a frequência cardíaca terminou em " + n0(L.FC) + " bpm, acima de " + n0(a); } }
  };
  function somaAr(H) { var s = 0; for (var i = 0; i < H.length; i++) s += H[i].VE * H[i].dt; return s; }

  function confere(lista, L, H) {
    for (var i = 0; i < lista.length; i++) {
      var m = lista[i], id = typeof m === "string" ? m : m[0], a = typeof m === "string" ? undefined : m[1];
      if (!METAS[id].ok(L, a, H)) return { id: id, txt: METAS[id].txt(L, a, H) };
    }
    return null;
  }

  /* plano: lista com um item por passo; cada item é null (manter) ou { p: idDaPeça, i: índiceDoValor }. */
  function rodar(sala, v, plano) {
    var S = F.inicio(v.inicio), H = [], L = null;
    for (var t = 0; t < sala.passos; t++) {
      var it = plano[t], amb = v.amb[t];
      if (amb.set) for (var q in amb.set) S[q] = amb.set[q];
      if (it && PECAS[it.p]) PECAS[it.p].ap(S, PECAS[it.p].vals[it.i]);
      L = F.passo(S, semSet(amb), sala.dt); L.dt = sala.dt; H.push(L);
      for (var k = 0; k < sala.limites.length; k++) {
        var lim = LIMITES[sala.limites[k]];
        if (lim.falha(L)) return { ok: false, passo: t, limite: sala.limites[k], texto: lim.txt(L), hist: H, fim: L };
      }
    }
    var falta = confere(sala.metas, L, H);
    if (falta) return { ok: false, passo: sala.passos - 1, chegou: true, meta: falta.id, texto: falta.txt, hist: H, fim: L };
    var falhou = confere(sala.mestre, L, H);
    return { ok: true, mestre: !falhou, mestreFalta: falhou ? falhou.txt : "", hist: H, fim: L, ar: somaAr(H) };
  }

  function semSet(a) { if (!a.set) return a; var o = {}; for (var k in a) if (k !== "set") o[k] = a[k]; return o; }

  var LEITURAS = {
    PaCO2: function (L) { return "PaCO₂ de " + n0(L.PaCO2) + " mmHg"; },
    ar: function (L, H) { return n0(somaAr(H)) + " L de ar movimentados"; },
    PAM: function (L) { return "pressão média de " + n0(L.PAM) + " mmHg"; },
    DC: function (L) { return n1(L.DC) + " L de sangue por minuto"; },
    sangrou: function (L) { return n0(L.sangrou * 1000) + " mL de sangue perdidos"; },
    Na: function (L) { return "sódio de " + n0(L.Na) + " mmol/L"; },
    desid: function (L) { return L.desid > 0.05 ? "perda de água de " + n1(L.desid) + "% da massa" : "sem perda de água"; },
    Sa: function (L) { return "saturação de " + n0(L.Sa) + "%"; },
    La: function (L) { return "lactato de " + n1(L.La) + " mmol/L"; },
    FC: function (L) { return n0(L.FC) + " bpm"; },
    T: function (L) { return n1(L.T) + " °C"; },
    ritmo: function (L) { return "ritmo médio de " + n0(L.ritmoMedio * 100) + "%"; }
  };
  function chegada(sala, r) { return sala.leituras.map(function (k) { return LEITURAS[k](r.fim, r.hist); }).join(", "); }
  function igual(a, b) { if (!a || !b || a.length !== b.length) return false; for (var i = 0; i < a.length; i++) { var x = a[i], y = b[i]; if (!x !== !y) return false; if (x && (x.p !== y.p || x.i !== y.i)) return false; } return true; }

  function usadas(plano) { var n = 0; for (var i = 0; i < plano.length; i++) if (plano[i]) n++; return n; }

  G.AV_EXEC = { PECAS: PECAS, LIMITES: LIMITES, METAS: METAS, rodar: rodar, usadas: usadas, chegada: chegada, igual: igual, fmt: { n0: n0, n1: n1, n2: n2 } };
})(typeof window !== "undefined" ? window : globalThis);
