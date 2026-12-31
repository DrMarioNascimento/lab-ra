import test from "node:test";
import assert from "node:assert/strict";

for (const curso of ["angulos", "angulos-licenciatura"]) {
  const origem = new URL("../" + curso + "/js/", import.meta.url);
  const carregar = nome => import(new URL(nome + ".js", origem));
  const { estadoInicial, reduzir, progresso, destinoRelato, respostaCompleta,
    desfecho, observacaoValida, LIMITE_SAIDA, FASES, relatosPara } = await carregar("engine");
  const { passoBot, NOMES } = await carregar("bots");
  const { renderTelao } = await carregar("views/telao");
  const { renderProfessor, acaoProfessor } = await carregar("views/professor");
  const { ALTERNATIVAS, FOTOS, CARTAS } = await carregar("content/cena");
  const cartas = Object.keys(CARTAS).slice(0, 2);
  function turma() {
    let s = estadoInicial();
    for (let i = 0; i < 35; i++) s = reduzir(s, { t: "entrar", id: "a" + i, nome: "Aluno " + i });
    s = reduzir(s, { t: "sortear", seed: 35 });
    for (let i = 0; i < 4; i++) s = fase(s);
    for (const id of s.ordem) s.resp[id].viagem.mochila = [...cartas];
    return s;
  }
  function fase(s, dir=1) { return reduzir(s, { t: "fase", dir }); }
  function resposta(fotos) {
    return {
      observacao: "Vejo apenas o balcão.", papel: "pode_proteger",
      acao: "r_mae", porque: "É preciso ouvir as pessoas.", cartas,
      prev: { kaua: "incerto", bia: "incerto", lara: "incerto" },
      classif: Object.fromEntries(fotos.flatMap(id => FOTOS[id].frases.map((f, i) => [id + ":" + i, f.tag]))),
    };
  }
  function enviarSala(s) {
    const g = s.grupos.g0;
    for (const id of g.membros) {
      s = reduzir(s, { t: "postoInd", id, dados: resposta([g.fotoDe[id]]) });
    }
    const fato = FOTOS.R1.frases.findIndex(f => f.tag === "fato");
    return reduzir(s, {
      t: "h1", id: g.lider, dados: resposta(["R1","R2"]),
      relato: { vimos: ["R1:" + fato], naoSabemos: "Quem estava presente?", preocupa: "<pessoa> do balcão" },
    });
  }
  const decidir = (s, g) => reduzir(s, {
    t: "h2", id: g.lider, dados: {
      acoes: [ALTERNATIVAS[g.papel][0].id], cartas, porque: "Vamos verificar o contexto.",
    },
  });

  test(curso + " · dados insuficientes, observação inicial e bilhete sem cortes", () => {
    assert.ok(!observacaoValida("...."));
    assert.ok(!observacaoValida("a b c"));
    assert.ok(observacaoValida("Há uma mão."));
    const s = turma(), g = s.grupos.g0;
    const r = resposta([g.fotoDe[g.lider]]);
    assert.ok(respostaCompleta(r, [g.fotoDe[g.lider]], 0, cartas));
    assert.ok(!respostaCompleta({ ...r, prev: {} }, [g.fotoDe[g.lider]], 0, cartas));
    assert.equal(reduzir(s, { t: "postoInd", id:g.lider, dados:{ ...r, observacao:"...." } }).resp[g.lider].posto, null);
    s.fase = "integracao";
    const saida = texto => reduzir(s, { t: "saida", id:g.lider, texto }).resp[g.lider].saida;
    assert.equal(saida("...."), "");
    assert.equal(saida("a".repeat(297)), "");
    const texto = "Preservo a dúvida.".padEnd(LIMITE_SAIDA, "!");
    assert.equal(saida(texto), texto);
  });

  test(curso + " · só as ações finais confirmadas afetam a projeção", () => {
    let s = turma(); s.fase = "laboratorio";
    const gestao = Object.values(s.grupos).find(g => g.papel === "gestao");
    gestao.h1 = { acao: "g_demitir", porque: "Texto da proposta inicial." };
    for (const g of Object.values(s.grupos)) {
      if (g === gestao) continue;
      g.h2 = { acoes: [ALTERNATIVAS[g.papel][0].id], decisao: "nova" };
    }
    assert.deepEqual(desfecho(s), desfecho({ grupos: Object.values(s.grupos).filter(g => g !== gestao) }));
    assert.doesNotMatch(desfecho(s).processo.texto, /desligamento/);
    const anterior = globalThis.window;
    try {
      let aviso;
      globalThis.window = { confirm: msg => { aviso = msg; return false; } };
      const ir = () => acaoProfessor("fase", {dataset:{ val:"1" }}, a => s=reduzir(s,a), s);
      ir();
      assert.equal(s.fase, "laboratorio");
      assert.match(aviso, /projeção será parcial/);
      globalThis.window.confirm = () => true;
      ir();
    } finally { if (anterior) globalThis.window = anterior; else delete globalThis.window; }
    for (const nome of ["confronto", "linhas", "integracao"]) {
      assert.equal(s.fase, nome);
      s.spot = gestao.id;
      const html = renderTelao(s);
      assert.match(html, /Projeção parcial · 6\/7/);
      assert.doesNotMatch(html, /decidiu pelo desligamento|Texto da proposta inicial/);
      assert.match(renderProfessor(s), /Sem decisão final/);
      s = fase(s);
    }
    for (const g of Object.values(s.grupos)) g.h2 = null;
    assert.match(renderTelao({ ...s, fase:"linhas" }), /Nenhuma decisão final/);
  });

  test(curso + " · sigilo não comprova coleta da embalagem", () => {
    const g = (papel,id) => ({ papel, h2:{ acoes:[id] } });
    const r = desfecho({ grupos: [g("rt","v_sigilo"),g("alunos","a_grupo")] });
    assert.match(r.joaquim.texto, /sigilo/);
    assert.doesNotMatch(r.joaquim.texto, /recolhida|retirada|coletada/);
  });

  test(curso + " · novo relato exige nova leitura e nova decisão sem apagar os rascunhos", () => {
    let s = fase(turma());
    const destino = destinoRelato(s, s.grupos.g0);
    for (const g of Object.values(s.grupos)) s = reduzir(s, { t:"ciente", id:g.lider, lacuna:"Qual é a outra fonte?" });
    assert.equal(progresso(s).feito, 7);
    assert.match(renderProfessor(s), /Pergunta registrada/);
    s = fase(s);
    for (const g of Object.values(s.grupos)) s = decidir(s, g);
    assert.equal(progresso(s).feito, 7);
    const antigas = s.grupos;
    s = enviarSala(fase(fase(s,-1),-1));
    for (const id of ["g0",destino]) {
      assert.equal(s.grupos[id].h2, null);
      assert.deepEqual(s.grupos[id].h2Anterior, antigas[id].h2);
    }
    s = fase(s);
    assert.equal(progresso(s).feito, 6);
    assert.match(renderProfessor(s), /Nova leitura pendente/);
    assert.match(renderTelao(s), /Nova leitura pendente/);
    assert.equal(s.grupos[destino].perguntaAnterior, "Qual é a outra fonte?");
    assert.equal(decidir(fase(s),s.grupos[destino]).grupos[destino].h2, null);
    s = reduzir(s, { t:"ciente", id:s.grupos[destino].lider });
    assert.equal(progresso(s).feito, 7);
    assert.match(renderProfessor(s), /Leitura confirmada/);
    s = fase(s);
    assert.equal(progresso(s).feito, 5);
    for (const id of ["g0",destino]) s = decidir(s,s.grupos[id]);
    assert.equal(progresso(s).feito, 7);
    assert.notEqual(s.grupos.g0.h2.decisao, "nova");
    const html = renderTelao(fase(s));
    assert.match(html, /Relatos para conferir · 1\/7/);
    assert.match(html, /data-rever-foto="R1"/);
    assert.match(html, /Quem estava presente\?/);
    assert.match(html, /&lt;pessoa&gt; do balcão/);
    assert.match(html, /Vamos verificar o contexto/);
    assert.ok(html.includes(FOTOS.R1.frases.find(f => f.tag === "fato").t));
  });

  test(curso + " · dispensas do Posto permanecem separadas dos bilhetes", () => {
    let s = turma();
    const g = s.grupos.g0;
    for (const id of g.membros.slice(0,2)) s=reduzir(s,{t:"postoInd",id,dados:resposta([g.fotoDe[id]])});
    s=reduzir(s,{t:"liberarGrupo",g:g.id});
    s.fase="integracao";
    for (const id of s.ordem.filter(id=> !g.membros.slice(2).includes(id))) {
      s=reduzir(s,{t:"saida",id,texto:"Eu reveria a justificativa."});
    }
    const p=progresso(s);
    assert.equal(p.feito,32);
    assert.equal(p.semBilhete.length,0);
    assert.equal(p.semBilheteDispensados.length,3);
    assert.match(renderProfessor(s),/Bilhetes pendentes com dispensa no Posto · 3/);
    assert.match(renderTelao(s),/Dispensas no Posto · 3/);
  });

  test(curso + " · onze fases com todos os tamanhos de turma de 3 a 40", t => {
    // As escolhas dos pilotos permanecem reproduzíveis entre execuções.
    let seed = 42;
    t.mock.method(Math, "random", () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296));
    for (let n = 3; n <= 40; n++) {
      let s = estadoInicial();
      const loc = {};
      const enviar = a => { s = reduzir(s, a); };
      assert.equal(s.fase, "entrada");
      for (let i = 0; i < n; i++) {
        const id = "u" + i;
        loc[id] = { parada:0, ind:{}, lab:{ acoes:[] }, h2:{} };
        enviar({ t:"entrar", id, nome:NOMES[i] });
      }
      assert.equal(progresso(s).feito, n);
      enviar({ t:"sortear", seed:n });
      for (const fase of FASES.slice(1)) {
        assert.equal(s.fase, fase.id);
        for (let rodada = 0; rodada < 500; rodada++) {
          const p = progresso(s);
          if (!p || p.feito === p.total) break;
          for (const id of s.ordem) passoBot(s, id, loc[id], enviar);
        }
        const p = progresso(s);
        if (p) assert.equal(p.feito, p.total, n + " participantes em " + fase.id);
        if (s.fase === "posto") assert.equal(p.ind, n);
        if (s.fase === "canais") {
          const gs = Object.values(s.grupos);
          for (const g of gs) {
            assert.equal(relatosPara(s,g).length, gs.length === 1 ? 0 : 1);
            assert.equal(!!g.lacuna, gs.length === 1);
          }
        }
        const tela = renderTelao(s) + renderProfessor(s);
        assert.doesNotMatch(tela, /NaN|undefined|Projeção parcial/);
        if (s.fase !== "integracao") enviar({ t:"fase", dir:1 });
      }
      assert.equal(progresso(s).feito, n);
    }
  });
}
