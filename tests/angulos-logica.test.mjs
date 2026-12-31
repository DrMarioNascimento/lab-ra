import test from "node:test";
import assert from "node:assert/strict";

for (const curso of ["angulos", "angulos-licenciatura"]) {
  const base = new URL("../" + curso + "/js/", import.meta.url);
  const motor = await import(new URL("engine.js", base));
  const { estadoInicial, reduzir, destinoRelato, relatosPara, progresso, desfecho } = motor;
  const { FOTOS, ALTERNATIVAS } = await import(new URL("content/cena.js", base));
  const { PARADAS } = await import(new URL("content/roteiro.js", base));
  const { renderTelao } = await import(new URL("views/telao.js", base));
  const cartas = PARADAS.slice(0, 2).map((pa) => pa.cartas[0]);

  function turma(n = 35, seed = 35) {
    let s = estadoInicial();
    for (let i = 0; i < n; i++) s = reduzir(s, { t: "entrar", id: "u" + i, nome: "Aluno " + i });
    return reduzir(s, { t: "sortear", seed });
  }

  function posto() {
    let s = turma();
    for (let i = 0; i < 2; i++) s = reduzir(s, { t: "fase", dir: 1 });
    for (const id of s.ordem) s.resp[id].viagem.mochila = [...cartas];
    for (let i = 0; i < 2; i++) s = reduzir(s, { t: "fase", dir: 1 });
    return s;
  }

  const resposta = (fids) => ({
    observacao: "Vejo uma forma clara. Não identifico o conteúdo.",
    porque: "Quero conferir o contexto antes de julgar.",
    papel: "pode_proteger", acao: "r_nada", cartas,
    prev: { kaua: "piora", bia: "igual", lara: "igual" },
    classif: Object.fromEntries(fids.flatMap((fid) => FOTOS[fid].frases.map((f, i) => [fid + ":" + i, f.tag]))),
  });

  test(curso + " · sorteio reproduzível, nomes das fotos e cobertura", () => {
    const t = turma();
    assert.deepEqual(t.grupos, turma().grupos);
    assert.notDeepEqual(t.grupos, turma(35, 36).grupos);
    assert.equal(t.pers.n.kaua, "Kauã");
    assert.equal(t.pers.n.colega, "Gui");
    if (curso === "angulos") assert.equal(t.pers.n.bia, "Bia");
    assert.equal(new Set(Object.values(t.grupos).flatMap((g) => Object.values(g.fotoDe))).size, 16);
    assert.ok(Object.values(t.grupos).every((g) => g.membros.length === 5));
    const confronto = reduzir({ ...t, fase: "laboratorio" }, { t: "fase", dir: 1 });
    assert.equal(confronto.foco, "A3");
    assert.equal(reduzir({ ...turma(14), fase: "laboratorio" }, { t: "fase", dir: 1 }).foco, "R1");
  });

  test(curso + " · as posições não entregam a classificação nem as sete paradas", () => {
    let acertos = 0, total = 0;
    const s = turma();
    for (const id of s.ordem) {
      const distribuicao = [0, 0, 0];
      for (const pa of PARADAS) {
        const indices = motor.opcoesDaParada(s, id, pa);
        assert.deepEqual([...indices].sort(), [0, 1, 2]);
        distribuicao[indices.indexOf(pa.pergunta.certa)]++;
      }
      assert.deepEqual(distribuicao.sort(), [2, 2, 3]);
      for (const fid of Object.keys(FOTOS)) {
        const itens = motor.frasesDaFoto(s, id, fid);
        assert.deepEqual(itens, motor.frasesDaFoto({ ...s, v: 999 }, id, fid));
        const atalho = {};
        for (const [i, { k, fr }] of itens.entries()) {
          assert.equal(fr, FOTOS[fid].frases[Number(k.split(":")[1])]);
          atalho[k] = i === 0 ? "fato" : i === itens.length - 1 ? "incerto" : "interp";
        }
        const placar = motor.placarClassificacao(atalho);
        acertos += placar.ok;
        total += placar.tot;
      }
    }
    assert.ok(acertos / total < 0.45);
    const erro = motor.placarClassificacao({ "R1:6": "fato" });
    assert.equal(erro.interpComoFato, 0);
    assert.equal(erro.incertoComoFato, 1);
    assert.equal(FOTOS.T2.frases[1].t.includes("18% para 9%"), true);
    assert.ok(!PARADAS.some((pa) => /envelope|vendendo/i.test(pa.pergunta.q)));
  });

  test(curso + " · cinco respostas antes da síntese, preservando a divergência", () => {
    let s = posto();
    const g = s.grupos.g0;
    const h1 = {
      t: "h1", id: g.lider, dados: resposta(["R1", "R2"]),
      relato: { vimos: ["R1:0"], naoSabemos: "Qual o conteúdo do envelope?" },
    };
    const ordem = [g.lider, ...g.membros.filter((id) => id !== g.lider)];
    for (const [i, id] of ordem.entries()) {
      const dados = resposta([g.fotoDe[id]]);
      if (i > 0 && g.fotoDe[id] === g.fotoDe[g.lider]) dados.classif[g.fotoDe[id] + ":0"] = "incerto";
      s = reduzir(s, { t: "postoInd", id, dados });
      if (i < 4) {
        assert.equal(motor.podeReunir(s, s.grupos.g0), false);
        assert.equal(reduzir(s, h1).grupos.g0.h1, null);
      }
    }
    assert.equal(motor.podeReunir(s, s.grupos.g0), true);
    assert.equal(motor.consensos(s, s.grupos.g0)[g.fotoDe[g.lider] + ":0"], undefined);
    assert.equal(reduzir(s, { ...h1, relato: { vimos: ["T1:0"], naoSabemos: "Dúvida" } }).grupos.g0.h1, null);
    s = reduzir(s, h1);
    assert.deepEqual(s.grupos.g0.h1, h1.dados);
    assert.equal(progresso(s).ind, 5);
  });

  test(curso + " · ausência exige liberação explícita e não conta como envio individual", () => {
    let s = posto();
    const g = s.grupos.g0;
    const id = g.membros.find((m) => m !== g.lider);
    const dados = resposta([g.fotoDe[id]]);
    s = reduzir(s, { t: "postoInd", id, dados: { ...dados, observacao: "" } });
    assert.equal(progresso(s).ind, 0);
    s = reduzir(s, { t: "postoInd", id, dados });
    s = reduzir(s, { t: "liberarGrupo", g: g.id });
    assert.equal(s.grupos.g0.lider, id);
    assert.equal(s.grupos.g0.dispensados.length, 4);
    assert.equal(motor.podeReunir(s, s.grupos.g0), true);
    assert.equal(progresso(s).ind, 1);
  });

  test(curso + " · rotas para turmas de 3 a 40 e pergunta sem relato", () => {
    for (let n = 3; n <= 40; n++) {
      const s = turma(n);
      const gs = Object.values(s.grupos);
      for (const g of gs) g.relato = { vimos: ["R1:1"] };
      for (const g of gs) {
        assert.notEqual(destinoRelato(s, g), g.id);
        assert.equal(relatosPara(s, g).length, gs.length === 1 ? 0 : 1);
      }
    }
    let s = posto();
    s.fase = "canais";
    const id = s.grupos.g0.lider;
    s = reduzir(s, { t: "ciente", id });
    assert.equal(progresso(s).feito, 0);
    s = reduzir(s, { t: "ciente", id, lacuna: "Quem confirma a informação?" });
    assert.equal(progresso(s).feito, 1);
  });

  test(curso + " · relato completo no telão, mudança calculada e ações compatíveis", () => {
    let s = posto();
    s.fase = "laboratorio";
    for (const g of Object.values(s.grupos)) {
      const itens = motor.fotosDoGrupo(g).flatMap((f) => motor.frasesDaFoto(s, g.lider, f));
      g.relato = { vimos: itens.filter(({ fr }) => fr.tag !== "fato").slice(0, 3).map(({ k }) => k) };
    }
    const id = s.grupos.g0.lider;
    s.grupos.g0.h1 = resposta(["R1", "R2"]);
    const decisao = (acoes) => ({ t: "h2", id, dados: { acoes, cartas, porque: "Revimos a hipótese.", decisao: "mantem" } });
    assert.equal(reduzir(s, decisao(["r_nada", "r_mae"])).grupos.g0.h2, null);
    assert.equal(reduzir(s, decisao(["g_apurar"])).grupos.g0.h2, null);
    assert.equal(motor.acoesCompativeis("gestao", ["g_apurar", "g_demitir"]), false);
    assert.equal(motor.acoesCompativeis("rt", ["v_apurar", "v_denunciar"]), false);
    assert.equal(reduzir(s, decisao(["r_mae"])).grupos.g0.h2, null);
    s = reduzir({ ...s, fase: "canais" }, { t: "ciente", id });
    s = reduzir(s, { t: "fase", dir: 1 });
    s = reduzir(s, decisao(["r_mae"]));
    assert.equal(s.grupos.g0.h2.decisao, "abandona");
    s = reduzir(s, { t: "fase", dir: 1 });
    const elos = motor.corrente(s);
    assert.equal(elos.length, 21);
    assert.equal((renderTelao(s).match(/relatada como fato/g) || []).length, elos.length);
  });

  test(curso + " · 32.000 combinações de uma ação por grupo, sem fabricar provas", () => {
    const papeis = Object.keys(ALTERNATIVAS);
    const grupos = {};
    let total = 0, demissoes = 0;
    function percorrer(i) {
      if (i < papeis.length) {
        const papel = papeis[i];
        for (const a of ALTERNATIVAS[papel]) {
          grupos[papel] = { papel, h2: { acoes: [a.id] } };
          percorrer(i + 1);
        }
        return;
      }
      total++;
      const resultado = desfecho({ grupos });
      const ids = Object.values(grupos).map((g) => g.h2.acoes[0]);
      if (ids.includes("g_demitir")) {
        demissoes++;
        assert.equal(resultado.processo.estado, "mal");
        assert.match(resultado.processo.texto, /sem ouvir/);
      }
      if (!ids.includes("g_apurar") && !ids.includes("v_apurar")) {
        assert.notEqual(resultado.venda.estado, "bem");
        assert.notEqual(resultado.processo.estado, "bem");
      }
      assert.ok(Object.values(resultado).every((r) => !!r.texto));
      assert.doesNotMatch(resultado.venda.texto, /confirmou a venda|foi comunicado|foram comunicados/);
    }
    percorrer(0);
    assert.equal(total, 32000);
    assert.equal(demissoes, 6400);
  });
}
