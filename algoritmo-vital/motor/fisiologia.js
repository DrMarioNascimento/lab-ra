/* Algoritmo Vital · motor fisiológico.
   Puro: não toca na tela nem no aparelho. Roda igual no navegador e no Node (testes).
   Cada "passo" dura dt minutos. As regulagens (FC, vasos, respiração…) ficam como estão até outra peça mudar.
   Equações e fontes: ver docs/MODELO.md. */
(function (G) {
  "use strict";

  var K = {
    massa: 70,            // kg
    TBW0: 42,             // L de água corporal total (60% da massa)
    BV0: 5.0,             // L de sangue
    BVu: 3.5,             // L de volume não estressado (não gera pressão de enchimento)
    Hb: 15,               // g/dL
    VSteto: 110,          // mL · teto da curva de Frank-Starling com contratilidade normal
    Gvital: 1.0 / 93,     // L/min/mmHg · cérebro e coração (não entram na vasoconstrição)
    Gvisc: 2.7 / 93,      // rim, intestino e demais territórios em repouso
    GmRep: 1.0 / 93,      // músculo em repouso
    kM: 0.06,             // hiperemia funcional: condutância por L/min de VO2 acima do repouso
    fluxoPele: [0.3, 1.2, 2.2, 3.5], // L/min a 93 mmHg, por nível de vasodilatação da pele
    poolPele: [0, 0.08, 0.16, 0.25], // L de sangue parado nas veias da pele
    cSangue: 3.85,        // kJ/L/°C
    cCorpo: 3.47,         // kJ/kg/°C
    calorSuor: 2430,      // kJ por litro de suor evaporado
    eqO2: 20.9,           // kJ por litro de O2
    extracaoMax: 0.85,    // fração máxima de O2 que o músculo retira do sangue
    laPorDeficit: 4.8,    // mmol/L de lactato por litro de O2 em déficit
    laLimpa: 0.05,        // por minuto · fração do lactato acima do repouso retirada do sangue
    absorcao: 0.02,       // L/min · esvaziamento gástrico máximo (1,2 L/h)
    plasmaPorAgua: 0.12,  // fração da água perdida ou ganha que sai do plasma ou entra nele
    naSuor: 50,           // mmol/L
    tauCO2: 2.0,          // min
    tauO2: 1.0,           // min · consumo de O2 depois do esforço
    tauAbre: 1.0,         // min · os vasos do músculo abrem depressa no esforço
    tauFecha: 3.0         // min · e demoram a fechar depois dele
  };

  function inicio(extra) {
    var S = {
      BV: K.BV0, TBW: K.TBW0, cat: 140 * K.TBW0, T: 37.0, PaCO2: 40, La: 1.0,
      Gm: K.GmRep, estomago: 0, naEst: 0, sangrou: 0, PAM: 93, ritmoSoma: 0, n: 0,
      // regulagens
      FC: 70, contr: 1.0, veno: 0, vaso: 0, pele: 0, suor: 0, FR: 12, VC: 0.5, ritmo: 1, modo: null
    };
    if (extra) for (var k in extra) S[k] = extra[k];
    return S;
  }

  function copia(S) { var o = {}; for (var k in S) o[k] = S[k]; return o; }

  /* Saturação da hemoglobina pela PO2 (Severinghaus, 1979). */
  function saturacao(po2) {
    if (po2 <= 0) return 0;
    return 1 / (1 + 23400 / (po2 * po2 * po2 + 150 * po2));
  }

  /* Um passo de dt minutos. amb = condições do cenário neste passo. Devolve as leituras do passo. */
  function passo(S, amb, dt) {
    if (amb.set) for (var q in amb.set) S[q] = amb.set[q];   // o que o organismo faz sozinho neste passo
    var modo = S.modo || amb.modo || "rep";       // rep (deitado) · exe (exercício) · cam (caminhando) · pe (parado em pé)
    var pedido = amb.modo || "rep";               // o que o cenário pede neste passo
    var exerc = modo === "exe";
    var demanda = amb.VO2 == null ? 0.25 : amb.VO2;
    var ritmo = exerc ? S.ritmo : 1;
    var VO2 = exerc ? 0.25 + (demanda - 0.25) * ritmo : (modo === "cam" ? 0.7 : 0.25);
    if (S.vo2 != null && VO2 < S.vo2) VO2 += (S.vo2 - VO2) * Math.exp(-dt / K.tauO2);   // o consumo de O2 desce aos poucos depois do esforço
    S.vo2 = VO2;
    var RQ = Math.min(1, 0.8 + 0.2 * Math.max(0, VO2 - 0.25) / 3);
    var VCO2 = VO2 * RQ;

    /* 1. Água, sal e sangue */
    var sangra = (amb.sangra || 0) * (S.PAM / 90) * dt;          // sangra mais quando a pressão é mais alta
    S.sangrou += sangra;
    var suorL = S.suor * dt / 60;
    var urina = 0.001 * dt;                                       // 1 mL/min: no esforço o rim segura água
    S.TBW -= suorL + urina; S.cat -= suorL * (amb.naSuor || K.naSuor) + urina * 80;
    var abs = Math.min(S.estomago, K.absorcao * dt);
    if (abs > 0) { var conc = S.naEst / S.estomago; S.estomago -= abs; S.naEst -= abs * conc; S.TBW += abs; S.cat += abs * conc; }
    S.BV = K.BV0 - S.sangrou + K.plasmaPorAgua * (S.TBW - K.TBW0);
    var Na = S.cat / S.TBW;
    var desid = (K.TBW0 - S.TBW) / K.massa * 100;

    /* 2. Coração e vasos */
    var pool = modo === "pe" ? 0.5 : (modo === "rep" ? 0 : (modo === "cam" ? 0.05 : 0.1));  // sangue parado nas pernas
    var bomba = exerc || modo === "cam" ? 0.3 : 0;          // bomba muscular
    var GmAlvo = K.GmRep + K.kM * Math.max(0, VO2 - 0.25);
    S.Gm += (1 - Math.exp(-dt / (GmAlvo > S.Gm ? K.tauAbre : K.tauFecha))) * (GmAlvo - S.Gm);
    if (amb.cardioAuto) { S.contr = 1 + 0.3 * Math.min(1, Math.max(0, VO2 - 0.25) / 1.5); S.vaso = VO2 > 0.8 ? 2 : (VO2 > 0.4 ? 1 : 0); }
    var fVisc = Math.pow(1 - 0.07 * S.vaso, 4);
    var Gpele = K.fluxoPele[S.pele] / 93;
    var Gt = K.Gvital + K.Gvisc * fVisc + S.Gm + Gpele;
    var pernas = S.modo === "rep" ? 0.4 : 0;                         // deitar com as pernas para cima devolve sangue ao tórax
    var Vs = S.BV - K.BVu + 0.2 * S.veno - pool - K.poolPele[S.pele] + bomba + pernas;
    var cheio = K.VSteto * S.contr * (1 - Math.exp(-Math.max(0, Vs) / 1.5));
    if (amb.cardioAuto) S.FC = Math.round(Math.max(50, Math.min(190, (92 + 4 * VO2) * Gt * 1000 / cheio)));  // coração no automático: segura a pressão
    var enche = 1 - 0.004 * Math.max(0, S.FC - 160);               // pouco tempo para encher em FC muito alta
    var VS = Math.max(0, cheio * enche);
    var DC = S.FC * VS / 1000;
    var PAM = DC / Gt;
    S.PAM = PAM;
    var fluxoMusc = PAM * S.Gm;
    var fluxoPele = PAM * Gpele;

    /* 3. Respiração e gases */
    var VD = 0.15 + (amb.VDx || 0);
    if (amb.respAuto) {                                            // respiração no automático: segura a PaCO2 em 40 mmHg
      S.VC = Math.min(2, 0.5 + 0.55 * Math.max(0, VO2 - 0.25));
      S.FR = 0.863 * VCO2 * 1000 / 40 / (S.VC - VD);
    }
    var VE = S.FR * S.VC;
    var VA = S.FR * Math.max(0, S.VC - VD);
    var alvoCO2 = VA > 0.05 ? 0.863 * VCO2 * 1000 / VA : 150;
    S.PaCO2 += (1 - Math.exp(-dt / K.tauCO2)) * (alvoCO2 - S.PaCO2);
    var PB = amb.PB || 760, FiO2 = amb.FiO2 || 0.21;
    var PAO2 = FiO2 * (PB - 47) - S.PaCO2 / 0.8;
    var PaO2 = Math.max(5, PAO2 - (3 + 5 * VO2));
    var Sa = saturacao(PaO2);
    var CaO2 = 1.34 * K.Hb * Sa * 10 + 0.03 * PaO2;                // mL de O2 por litro de sangue

    /* 4. Oxigênio no músculo e lactato */
    var pedeMusc = Math.max(0, VO2 - 0.2);
    var chega = fluxoMusc * CaO2 / 1000 * K.extracaoMax;
    var deficit = Math.max(0, pedeMusc - chega);
    var laAlvo = 1 + deficit * K.laPorDeficit / K.laLimpa;          // produção e retirada de lactato acontecem juntas
    S.La = laAlvo + (S.La - laAlvo) * Math.exp(-K.laLimpa * dt);
    var HCO3 = Math.max(4, 24 - (S.La - 1));
    var pH = 6.1 + Math.log(HCO3 / (0.0301 * S.PaCO2)) / Math.LN10;

    /* 5. Calor */
    var Tamb = amb.Tamb == null ? 22 : amb.Tamb;
    var Tpele = 27 + 0.25 * Tamb;
    var produz = VO2 * K.eqO2 * (exerc ? 0.8 : 1);
    var evap = Math.min(S.suor / 60 * K.calorSuor, amb.evapMax == null ? 60 : amb.evapMax);
    var seco = 1.0 * (Tpele - Tamb);
    var levaPele = fluxoPele * K.cSangue * Math.max(0, S.T - Tpele);
    var perde = Math.min(evap + seco, levaPele);
    S.T += (produz - perde) * dt / (K.cCorpo * K.massa);

    if (pedido === "exe") { S.ritmoSoma += exerc ? ritmo : 0; S.n += 1; }
    return {
      modo: modo, VO2: VO2, FC: S.FC, VS: VS, DC: DC, PAM: PAM, fluxoMusc: fluxoMusc, fluxoPele: fluxoPele,
      visc: fVisc, VE: VE, VA: VA, PaCO2: S.PaCO2, PaO2: PaO2, Sa: Sa * 100, pH: pH, La: S.La,
      T: S.T, BV: S.BV, sangrou: S.sangrou, Na: Na, desid: desid, estomago: S.estomago, suor: S.suor,
      ritmo: ritmo, ritmoMedio: S.n ? S.ritmoSoma / S.n : 1, deficit: deficit, produz: produz, perde: perde
    };
  }

  G.AV_FISIO = { K: K, inicio: inicio, copia: copia, passo: passo, saturacao: saturacao };
})(typeof window !== "undefined" ? window : globalThis);
