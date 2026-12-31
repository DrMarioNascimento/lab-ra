import test from "node:test";
import assert from "node:assert/strict";
import { carregarRegistros } from "../angulos/js/registros.js";

for (const [curso, cenario] of [["angulos", "acad"], ["angulos-licenciatura", "esc"]]) {
  const base = new URL("../" + curso + "/js/", import.meta.url);
  const m = await import(new URL("engine.js", base));
  const { renderAluno, novoLocal, acaoAluno } = await import(new URL("views/aluno.js", base));
  const { montar } = await import(new URL("ui.js", base));
  const { FOTOS } = await import(new URL("content/cena.js", base));
  const { PARADAS } = await import(new URL("content/roteiro.js", base));
  const cartas = PARADAS.slice(0,2).map(p => p.cartas[0]);

  // O teste de imagens já valida os arquivos. Aqui só precisamos dos pontos
  // e de URLs distintas para verificar as etapas e as opções do formulário.
  async function preparar(t) {
    const anterior = globalThis.Image;
    t.after(() => { if (anterior) globalThis.Image = anterior; else delete globalThis.Image; });
    globalThis.Image = class { async decode() { this.naturalWidth = 600; this.naturalHeight = 400; } };
    const f = Object.fromEntries(Object.keys(FOTOS).map(k => [k, "data:image/webp;base64,AA=="]));
    return carregarRegistros(cenario, Object.keys(f), null, { [cenario]: { f, a: {} } });
  }

  function turma() {
    let st = m.estadoInicial();
    for (let i=1; i<=35; i++) st = m.reduzir(st,{ t:"entrar", id:"a"+i, nome:"Aluno "+i });
    st = m.reduzir(st,{ t:"sortear", seed:42 });
    for (let i=0; i<4; i++) st = m.reduzir(st,{ t:"fase", dir:1 });
    for (const id of st.ordem) st.resp[id].viagem.mochila = [...cartas];
    return st;
  }
  const classificacoes = (fid, escolha = x => x) => Object.fromEntries(
    FOTOS[fid].frases.map((fr,i) => [fid + ":" + i, escolha(fr.tag, i)]));
  const individual = fid => ({
    observacao:"Há uma placa perto do balcão.", acao:"r_mae", papel:"pode_proteger", cartas,
    porque:"Precisamos verificar os dados.", classif:classificacoes(fid),
    prev: { kaua:"incerto", bia:"incerto", lara:"incerto" }
  });

  test(curso+" · as 16 fotos explicam cada erro sem elogiar zero ou acerto parcial", () => {
    const st = turma(), loc = novoLocal();
    for (const fid of Object.keys(FOTOS)) {
      const g = Object.values(st.grupos).find(g => Object.values(g.fotoDe).includes(fid));
      const id = g.membros.find(m => g.fotoDe[m] === fid);
      for (const fase of ["confronto", "linhas"]) {
        st.fase = fase;
        st.resp[id].posto = null;
        assert.match(renderAluno(st,id,loc),/Nenhuma classificação/);
        const n = FOTOS[fid].frases.length;
        for (const erros of [n, 1, 0]) {
          const classif = classificacoes(fid, (tag,i) => i >= erros ? tag : tag === "interp" ? "incerto" : "interp");
          st.resp[id].posto = { classif };
          const html = renderAluno(st, id, loc);
          assert.ok(html.includes("Acertou "+(n-erros)+" de "+n));
          assert.equal(html.includes("Você distinguiu"), erros===0);
          assert.equal((html.match(/O gabarito indica/g)||[]).length, erros);
          assert.equal((html.match(/Você marcou/g)||[]).length, erros);
          for (const { motivo } of FOTOS[fid].frases.slice(0, erros)) {
            const explicacao = motivo.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
            assert.ok(html.includes(explicacao), fid);
          }
        }
      }
    }
  });

  test(curso+" · o registro sem pistas aceita uma marcação opcional e mantém a incerteza", async t => {
    const fotos = await preparar(t);
    let st = turma();
    const g = st.grupos.g0, id = g.lider, loc = novoLocal();
    const acao = (a, dataset={}) => acaoAluno(a,{dataset},{st,id,loc,dispatch: d => {st=m.reduzir(st,d)}});
    const tela = () => renderAluno(st,id,loc);
    assert.equal((tela().match(/data-a="regiao"/g)||[]).length,9);
    for (const s of ["....", "123456", "xx xx x", "vejo algo"]) {
      loc.ind.observacao = s;
      acao("observar");
      assert.match(tela(),/data-a="observar" disabled/);
      assert.doesNotMatch(tela(),/data-a="setk"|class="hot |gabarito/);
    }
    acao("regiao",{val:"0"});
    assert.match(tela(),/Alto à esquerda/);
    loc.ind.observacao = "Há um objeto no centro.";
    acao("observar");
    assert.doesNotMatch(tela(),/data-a="regiao"|O gabarito indica/);
    assert.equal((tela().match(/data-val="incerto"[^>]*>Faltam dados/g)||[]).length,3);
    // Verificar também o desenho de um ponto com botão deslocado.
    const ponto = Object.values(fotos.R1.pontos)[0];
    const idR1 = g.membros.find(i => g.fotoDe[i]==="R1");
    ponto.bx = 0.17; ponto.by = 0.23;
    const r1 = renderAluno(st,idR1,{ ...novoLocal(), observou:true });
    assert.match(r1,/class="ligacoes"/);
    assert.match(r1,/left:17%;top:23%/);
    Object.assign(loc.ind, individual(g.fotoDe[id]));
    acao("postoInd");
    assert.equal(st.resp[id].posto.regiao,0);
    assert.equal(st.resp[id].posto.prev.kaua,"incerto");
  });

  test(curso+" · pontos com alternativas por pessoa nas 16 fotos", async t => {
    const fotos = await preparar(t);
    const st = turma();
    for (const [fid, f] of Object.entries(fotos)) {
      const g = Object.values(st.grupos).find(g => Object.values(g.fotoDe).includes(fid));
      const id = g.membros.find(m => g.fotoDe[m] === fid);
      const html = renderAluno(st,id,{...novoLocal(),observou:true});
      for (const [pessoa,ponto] of Object.entries(f.pontos)) {
        for (const campo of ["vejo","vulner"]) assert.ok(html.includes(`data-path="ind.${campo}" data-val="${pessoa}"`));
        if (ponto.bx != null || ponto.by != null) assert.ok(html.includes('class="ligacoes"'));
      }
    }
    assert.ok(fotos.A1.pontos.supino);
    assert.ok(fotos.F2.pontos.turma && fotos.F2.pontos.lara);
  });

  test(curso+" · o líder não decide pelo grupo ao preencher a própria ficha", async t => {
    await preparar(t);
    let st=turma();
    const g=st.grupos.g0, id=g.lider, loc=novoLocal();
    for (const i of g.membros) {
      const dados=individual(g.fotoDe[i]);
      if (i===id) dados.acao="r_nada";
      st=m.reduzir(st,{t:"postoInd",id:i,dados});
    }
    const html=renderAluno(st,id,loc);
    assert.match(html,/Respostas individuais \(5\/5\)/);
    assert.equal(loc.gf.acao,undefined);
    assert.equal(loc.gf.papel,undefined);
    assert.deepEqual(loc.gf.prev,{});
    assert.deepEqual(loc.gf.classif,m.consensos(st,st.grupos.g0));
    Object.assign(loc.gf,{porque:"A turma debateu os riscos.",cartas,papel:"pode_proteger",prev:individual("R1").prev,
      relato:{vimos:["R1:0"],naoSabemos:"Precisamos de confirmação."}});
    assert.match(renderAluno(st,id,loc),/data-a="h1" disabled/);
    acaoAluno("set",{dataset:{path:"gf.acao",val:"r_mae"}},{st,id,loc});
    assert.doesNotMatch(renderAluno(st,id,loc),/data-a="h1" disabled/);
    acaoAluno("h1",{},{st,id,loc,dispatch: d=>{st=m.reduzir(st,d)}});
    assert.equal(st.grupos.g0.h1.acao,"r_mae");
    assert.equal(st.resp[id].posto.acao,"r_nada");
  });

  test(curso+" · relato tardio exige nova leitura e permite revisar o rascunho anterior", () => {
    const st=turma(), g=st.grupos.g0, id=g.lider, loc=novoLocal();
    g.releitura=true;
    g.perguntaAnterior="Quem viu o fato?";
    g.h2Anterior={acoes:["r_mae"],cartas:[...cartas],porque:"Será preciso confirmar o relato."};
    st.fase="canais";
    assert.match(renderAluno(st,id,loc),/Chegou um novo relato/);
    assert.match(renderAluno(st,id,loc),/Quem viu o fato/);
    st.fase="laboratorio";
    assert.match(renderAluno(st,id,loc),/data-a="h2" disabled/);
    assert.deepEqual(loc.lab.acoes,["r_mae"]);
    assert.equal(loc.h2.porque,g.h2Anterior.porque);
    g.releitura=false;g.ciente=true;
    assert.doesNotMatch(renderAluno(st,id,loc),/data-a="h2" disabled/);
    acaoAluno("labToggle",{dataset:{val:"r_mae"}},{st,id,loc});
    assert.deepEqual(g.h2Anterior.acoes,["r_mae"]);
  });

  test(curso+" · o bilhete de saída não perde o final do texto ao digitar ou colar", () => {
    let st=turma();
    const id=st.ordem[0],loc=novoLocal();
    st.fase="integracao";
    const enviar=()=>acaoAluno("saida",{},{st,id,loc,dispatch:d=>{st=m.reduzir(st,d)}});
    loc.saida="A".repeat(297);
    assert.match(renderAluno(st,id,loc),/maxlength="280"/);
    assert.match(renderAluno(st,id,loc),/data-a="saida" disabled/);
    enviar();
    assert.equal(st.resp[id].saida,"");
    const eventos={},aviso={};
    montar({ addEventListener(k,fn){eventos[k]=fn;} });
    let impedido=false;
    eventos.paste({preventDefault(){impedido=true;},clipboardData:{getData:()=>loc.saida},
      target:{tagName:"TEXTAREA",value:"",maxLength:280,selectionEnd:0,selectionStart:0,closest:()=>({querySelector:()=>aviso})}});
    assert.ok(impedido);
    assert.match(aviso.textContent,/297.*280/);
    loc.saida="B".repeat(280);
    assert.match(renderAluno(st,id,loc),/280 de 280 caracteres/);
    enviar();
    assert.equal(st.resp[id].saida,loc.saida);
  });
}
