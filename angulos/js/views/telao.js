import { FASES, progresso, papelById, destinoRelato, estadoCanal, desfecho, placarClassificacao, acertoViagem, grupoDoPapel } from "../engine.js";
import { PARADAS } from "../content/roteiro.js";
import { PAPEIS, FOTOS, PESSOAS, ALTERNATIVAS, DIMENSOES, PAPEL_NA_SITUACAO, ABERTURA, CONCLUSAO, CARTAS, txt } from "../content/cena.js";

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const badge = (g, sz = "") => { const p = papelById(g.papel); return `<span class="badge" style="background:${p.cor};${sz}">${g.i + 1}</span>`; };

function topo(st, titulo) {
  const k = FASES.findIndex((f) => f.id === st.fase);
  const p = progresso(st);
  return `<div class="top"><div class="grow"><div class="fase">Ângulos · ${k + 1}. ${FASES[k].nome}</div><h1>${titulo}</h1></div>
    ${p && p.total ? `<div style="width:22cqw"><div class="row" style="justify-content:space-between"><span class="muted">${p.rot}</span><b class="mono">${p.feito}/${p.total}</b></div><div class="prog"><i style="width:${(100 * p.feito) / p.total}%"></i></div></div>` : ""}</div>`;
}

const grade = (gs, fn, cols = 4) => `<div class="grid" style="grid-template-columns:repeat(${Math.min(gs.length, cols)},1fr)">${gs.map(fn).join("")}</div>`;

const nomeGrupo = (g) => esc(papelById(g.papel).nome);
const botoesFoto = (ids) => [...new Set(ids)].map(id =>
  `<button type="button" class="btn sm sec" data-rever-foto="${esc(id)}">Foto ${esc(id)}</button>`).join("");

function rotas(st, gs) {
  return gs.map(origem => {
    const destino = st.grupos[destinoRelato(st, origem)];
    const n = origem.relato?.vimos.length;
    const resumo = n ? (n === 1 ? "1 frase" : n + " frases") : "Sem relato";
    const equipe = destino || origem;
    return `<div class="card row" style="padding:.7cqw 1cqw">
      ${badge(origem)}<b>${nomeGrupo(origem)}</b> →
      ${destino ? badge(destino) + nomeGrupo(destino) : "Debate com o professor"}
      <span class="grow"></span><span class="chip">${resumo}</span>
      <span style="color:var(--${equipe.ciente ? "ok" : "warn"})">${estadoCanal(st, equipe)}</span>
    </div>`;
  }).join("");
}

// O professor pode abrir também um relato composto só de fatos. O título do
// acordeão evita pistas sobre a foto antes da escolha do docente.
function conferirRelatos(st, gs) {
  const enviados = gs.filter(g => g.relato).length;
  const lista = gs.map(origem => {
    const destino = st.grupos[destinoRelato(st, origem)];
    const r = origem.relato;
    const equipe = destino || origem;
    const decisao = equipe.h2;
    const acoes = (decisao?.acoes || []).map(id =>
      esc(txt(ALTERNATIVAS[equipe.papel].find(x => x.id === id)?.t, st.pers)));
    const itens = (r?.vimos || []).map(k => {
      const [id, i] = k.split(":");
      return { id, frase: FOTOS[id].frases[i] };
    });
    const n = itens.filter(x => x.frase.tag !== "fato").length;
    const sinal = !r ? "Sem relato" : n ? n + (n === 1 ? " alerta" : " alertas") : "Só fatos";
    return `<details style="border-top:1px solid #476382;padding:.7em 0">
      <summary style="cursor:pointer;line-height:1.55"><b>${origem.i + 1} · ${nomeGrupo(origem)}</b>
        → ${destino ? (destino.i + 1) + " · " + nomeGrupo(destino) : "Professor"}
        <span style="color:var(--${!r || n ? "warn" : "ok"})"> · ${sinal}</span></summary>
      <div style="margin:.6em 0 0 .6em;line-height:1.5">
        ${itens.length ? `<div class="row" style="margin-bottom:.9em">${botoesFoto(itens.map(item => item.id))}</div>` : ""}
        ${itens.map(({id, frase}) => `<p><b>${esc(id)} · ${frase.tag === "fato" ? "Fato" :
          `<span class="pill-bad">${frase.tag === "interp" ? "Interpretação" : "Incerteza"} relatada como fato</span>`}</b><br>${esc(frase.t)}</p>`).join("")}
        ${r?.naoSabemos ? `<p><b>Dúvida da origem</b><br>${esc(r.naoSabemos)}</p>` : ""}
        ${r?.preocupa ? `<p><b>Preocupação</b><br>${esc(r.preocupa)}</p>` : ""}
        <p class="muted">${estadoCanal(st, equipe)}</p>
        ${equipe.lacuna ? `<p><b>Pergunta sem relato</b><br>${esc(equipe.lacuna)}</p>` : ""}
        ${equipe.perguntaAnterior ? `<p><b>Pergunta antes do envio tardio</b><br>${esc(equipe.perguntaAnterior)}</p>` : ""}
        <p><b>${destino ? "Decisão da equipe destinatária" : "Decisão do grupo"}</b><br>${acoes.join("<br>") || "Pendente"}</p>
        ${decisao?.porque ? `<p class="muted">${esc(decisao.porque)}</p>` : ""}
        ${r && destino && decisao ? "<p>O relato influenciou a escolha? Que outra informação pesou?</p>" : ""}
      </div>
    </details>`;
  }).join("");
  return `<section class="card" aria-label="Relatos para conferir" style="flex:none">
    <h3>Relatos para conferir · ${enviados}/${gs.length}</h3>
    <p class="muted">Abra uma rota para rever as fotos, a dúvida e a decisão.</p>${lista}
  </section>`;
}

function projecao(gs) {
  const n = gs.filter(g => g.h2).length;
  if (n === gs.length) return "";
  return `<div role="status" style="color:var(--warn);font-weight:700">Projeção parcial · ${n}/${gs.length} decisões.
    As equipes pendentes não entram no cálculo.</div>`;
}

export function renderTelao(st) {
  const gs = Object.values(st.grupos);
  const P = st.pers;
  let body = "";
  switch (st.fase) {
    case "entrada":
      body = topo(st, "Ângulos: deliberação ética") + `<div class="grid" style="grid-template-columns:1fr 1fr;flex:1"><div class="card col" style="justify-content:center"><div class="fase">Simulação local</div><div style="font-size:3.25cqw;font-weight:800">Ensaio da aula</div><p class="big muted">Ajuste a turma e sorteie os papéis no painel do professor. Os participantes desta tela são simulados.</p></div>
        <div class="card"><h3>${st.ordem.length} na sala</h3><div class="row" style="margin-top:1cqw;gap:.6cqw">${st.ordem.map((id) => `<span class="chip">${esc(st.alunos[id].nome)}</span>`).join("")}</div></div></div>`;
      break;
    case "grupos":
      body = topo(st, "Encontre o seu papel") + grade(gs, (g) => `<div class="card"><div class="row">${badge(g)}<b>${esc(papelById(g.papel).nome)}</b></div><p class="muted">${g.membros.map((m) => esc(st.alunos[m].nome)).join(", ")}</p><span class="chip">${Object.keys(g.achou).length}/${g.membros.length} acharam</span></div>`);
      break;
    case "lider":
      body = topo(st, "Cada papel escolhe seu líder") + `<p class="big muted">Votação (ninguém vota em si) ou sorteio pelo sistema: o grupo decide. Só o líder envia as respostas do grupo.</p>` +
        grade(gs, (g) => `<div class="card"><div class="row">${badge(g)}<b>${esc(papelById(g.papel).nome)}</b></div><p class="big">${g.lider ? `Líder: <b>${esc(st.alunos[g.lider].nome)}</b>` : g.metodo === "votar" ? `Votando… ${Object.keys(g.votos).length}/${g.membros.length}` : `Decidindo o método… ${Object.keys(g.metodoVotos).length}/${g.membros.length}`}</p></div>`);
      break;
    case "viagem": {
      const stats = PARADAS.map((pa) => { let tot = 0, ok = 0; for (const id of st.ordem) { const r = st.resp[id].viagem.r[pa.id]; if (r != null) { tot++; if (r === pa.pergunta.certa) ok++; } } return { pa, tot, ok }; });
      const cartas = {}; st.ordem.forEach((id) => st.resp[id].viagem.mochila.forEach((k) => (cartas[k] = (cartas[k] || 0) + 1)));
      body = topo(st, "Viagem pelo roteiro de deliberação") + `<div class="grid" style="grid-template-columns:2fr 1fr;flex:1"><div class="grid" style="grid-template-columns:repeat(2,1fr)">${stats.map(({ pa, tot, ok }) => `<div class="card"><b>${pa.titulo}</b><div class="row" style="justify-content:space-between;margin-top:.4cqw"><span class="muted">${tot} responderam</span><b class="mono">${tot ? Math.round((100 * ok) / tot) : 0}%</b></div><div class="prog"><i style="width:${tot ? (100 * ok) / tot : 0}%"></i></div></div>`).join("")}</div>
        <div class="card"><h3>🎒 Cartas mais levadas</h3>${Object.entries(cartas).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => `<div class="row" style="justify-content:space-between;margin-top:.4cqw"><span>${esc(CARTAS[k].nome)}</span><b class="mono">${n}</b></div>`).join("") || `<p class="muted">—</p>`}</div></div>`;
      break;
    }
    case "cena":
      body = topo(st, "Academia, 19h") + `<div class="card"><p class="big">${esc(ABERTURA)}</p></div>` +
        grade(gs, (g) => { const p = papelById(g.papel); return `<div class="card"><div class="row">${badge(g)}<b>${esc(p.nome)}</b></div><p class="muted">${esc(p.abertura)}</p></div>`; });
      break;
    case "posto":
      body = topo(st, "Cada papel vê só a sua parte") + grade(gs, (g) => `<div class="card"><div class="row">${badge(g)}<b>${esc(papelById(g.papel).nome)}</b></div><p class="big">${g.h1 ? "✓ grupo enviou" : "…"}</p><span class="chip">${g.membros.filter((m) => st.resp[m].posto).length}/${g.membros.length} individuais</span></div>`) +
        `<p class="big muted" style="text-align:center">Primeiro cada um responde sozinho, com a sua foto. Depois o grupo vê todas as fotos do papel, e o líder envia a deliberação e um relato para outro papel.</p>`;
      break;
    case "canais":
      body = topo(st, "Canais: quem contou o quê para quem") + `<p class="big muted">Compare o relato com o que a equipe viu. Quem não recebeu mensagem registra uma pergunta para outra fonte.</p>` +
        `<div class="col" style="overflow:auto;gap:.6cqw">${rotas(st, gs)}</div>`;
      break;
    case "laboratorio":
      body = topo(st, "Laboratório de decisões") + grade(gs, (g) => `<div class="card"><div class="row">${badge(g)}<b>${esc(papelById(g.papel).nome)}</b></div><p class="big">${g.h2 ? "✓ decidiu" : "testando…"}</p></div>`) +
        `<p class="big muted" style="text-align:center">Cada papel testa as suas ações e vê o que muda em duas semanas. Algumas coisas só se resolvem se outro papel agir.</p>`;
      break;
    case "confronto": {
      body = topo(st, "Confronto dos relatos") + projecao(gs) + `<div class="grid" style="grid-template-columns:1.55fr 1fr;flex:1;min-height:0">
        <div id="slot3d" class="card" style="padding:0;overflow:hidden;position:relative;min-height:0" aria-label="Comparar o registro do posto e explorar a cena"></div>
        <div class="col" style="min-height:0;overflow:auto;font-size:clamp(12px,1.24cqw,22px)">
          <details class="card" style="flex:none">
            <summary style="cursor:pointer;font-weight:700">Personagens da cena</summary>
            <div style="line-height:1.5;margin-top:.5em">${Object.values(PESSOAS).map(v =>
              `<div><b>${esc(txt(v.nome, P))}</b> <span class="muted">· ${esc(v.desc.toLowerCase())}</span></div>`).join("")}</div>
          </details>
          <details class="card" style="flex:none">
            <summary style="cursor:pointer;font-weight:700">Fato, interpretação e incerteza</summary>
            ${gs.map(g => {
              const pl = placarClassificacao(g.h1?.classif);
              const outros = pl.tot - pl.ok - pl.interpComoFato - pl.incertoComoFato;
              return `<div class="row" style="margin-top:.65em">${badge(g,"width:1.9cqw;height:1.9cqw")}
                <span class="grow">${nomeGrupo(g)}</span><b class="mono">${pl.tot ? pl.ok+"/"+pl.tot : "Sem síntese"}</b>
                ${pl.interpComoFato ? `<span class="pill-bad">${pl.interpComoFato} interp. como fato</span>` : ""}
                ${pl.incertoComoFato ? `<span class="pill-bad">${pl.incertoComoFato} dúvida como fato</span>` : ""}
                ${outros ? `<span class="pill-bad">Outras trocas · ${outros}</span>` : ""}</div>`;
            }).join("")}
          </details>
          ${conferirRelatos(st, gs)}
        </div></div>`;
      break;
    }
    case "linhas": {
      const res = desfecho(st);
      const g = st.grupos[st.spot] || gs[0];
      if (!gs.some(x => x.h2)) {
        body = topo(st, "Duas semanas depois") + projecao(gs) +
          '<p class="card big">Nenhuma decisão final foi enviada. Retome o Laboratório para projetar as consequências.</p>';
        break;
      }
      body = topo(st, "Duas semanas depois · projeção") + projecao(gs) + `<div class="grid" style="grid-template-columns:1.4fr 1fr;flex:1;min-height:0">
        <div class="grid" style="grid-template-columns:1fr 1fr;align-content:start;overflow:auto;min-height:0">${Object.entries(DIMENSOES).map(([k, d]) => `<div class="card" style="border-left:.5cqw solid ${res[k].estado === "bem" ? "var(--ok)" : res[k].estado === "mal" ? "var(--bad)" : "var(--warn)"};border-radius:0 1.2cqw 1.2cqw 0"><b>${esc(txt(d.nome, P))}</b><p style="margin:.4cqw 0 0;font-size:1.15cqw">${esc(txt(res[k].texto, P))}</p></div>`).join("")}</div>
        ${g ? `<div class="card col" style="overflow:auto;min-height:0"><div class="row">${gs.map((x) => `<span style="${x.id === g.id ? "outline:.25cqw solid #fff;border-radius:1cqw" : "opacity:.45"}">${badge(x)}</span>`).join("")}</div>
          <h2>${esc(papelById(g.papel).nome)}</h2>
          <div><span class="fase">No posto</span><p class="big" style="margin:.2cqw 0">${esc(txt(ALTERNATIVAS[g.papel].find((a) => a.id === g.h1?.acao)?.t || "—", P))}</p></div>
          <div><span class="fase">Depois do laboratório · ${g.h2 ? { mantem: "manteve", ajusta: "ajustou", abandona: "trocou", nova: "nova escolha" }[g.h2.decisao] : "—"}</span>${(g.h2?.acoes || []).map((id) => `<p class="big" style="margin:.2cqw 0">${esc(txt(ALTERNATIVAS[g.papel].find((a) => a.id === id)?.t, P))}</p>`).join("") || "<p>Decisão pendente · fora da projeção.</p>"}</div>
          <p class="muted">${esc(g.h2?.porque || "")}</p>
          <div class="row">${(g.h2?.cartas || []).map((k) => `<span class="chip law">${esc(CARTAS[k]?.nome)}</span>`).join("")}</div>
          <div><span class="fase">Previsão do grupo se nada fosse feito</span><p style="margin:.2cqw 0">${[["kaua", "jovem"], ["bia", "mulher de rosa"], ["lara", "estagiária"]].map(([k, n]) => `${n}: <b>${g.h1?.prev?.[k] === "incerto" ? "faltam dados" : esc(g.h1?.prev?.[k] || "—")}</b>`).join(" · ")}</p></div></div>` : ""}</div>`;
      break;
    }
    case "integracao": {
      const rows = PAPEIS.filter((p) => grupoDoPapel(st, p.id)).map((p) => {
        const g = grupoDoPapel(st, p.id);
        const pl = placarClassificacao(g.h1?.classif);
        return `<tr><td>${badge(g, "width:2cqw;height:2cqw")}</td><td><b>${esc(p.nome)}</b></td><td>${g.h1?.papel ? PAPEL_NA_SITUACAO[g.h1.papel].replace("Meu papel ", "") : "—"}</td><td>${p.gabarito.map((k) => PAPEL_NA_SITUACAO[k].replace("Meu papel ", "")).join(" / ")}</td><td class="n">${pl.tot ? pl.ok + "/" + pl.tot : "—"}</td><td>${g.h2 ? { mantem: "manteve", ajusta: "ajustou", abandona: "trocou", nova: "nova escolha" }[g.h2.decisao] : "—"}</td></tr>`;
      }).join("");
      const vi = st.ordem.map((id) => acertoViagem(st.resp[id]));
      const tot = vi.reduce((a, b) => a + b.tot, 0), ok = vi.reduce((a, b) => a + b.ok, 0);
      const res = desfecho(st);
      const bem = Object.values(res).filter((x) => x.estado === "bem").length;
      const p = progresso(st);
      const situacoes = gs.some(g => g.h2)
        ? `${bem} de ${Object.keys(res).length} situações indicadas como protegidas no modelo`
        : "Sem decisões para projetar";
      body = topo(st, "A soma dos papéis") + projecao(gs) + `<div class="card"><p class="big">${esc(CONCLUSAO)}</p></div><div class="card"><table class="vals" style="font-size:1.15cqw"><tr><th></th><th>Papel</th><th>Como o grupo se viu</th><th>Possibilidades para debate</th><th>Classificação</th><th>Laboratório</th></tr>${rows}</table></div>
        <div class="grid" style="grid-template-columns:repeat(3,1fr)"><div class="card"><h3>Viagem</h3><p class="big">${tot ? Math.round((100 * ok) / tot) : 0}% de acertos</p></div><div class="card"><h3>Duas semanas depois</h3><p class="big">${situacoes}</p><p class="muted">É uma projeção para discussão, não uma garantia sobre o caso real.</p></div><div class="card"><h3>Bilhete de saída</h3>
        ${p.dispensados.length ? `<p>Dispensas no Posto · ${p.dispensados.length}<br>Sem bilhete nesse grupo · ${p.semBilheteDispensados.length}<br>Outros pendentes · ${p.semBilhete.length}</p>` : ""}
        <p class="muted">Que observação você manteria ou mudaria? Por quê?</p></div></div>`;
      break;
    }
    default: body = topo(st, "");
  }
  return `<div class="tin">${body}</div>`;
}

export const nomesReais = (P) => Object.fromEntries(Object.entries(PESSOAS).map(([k, v]) => [k, txt(v.nome, P)]));
