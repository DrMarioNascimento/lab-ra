// Mosaico Alostase na Escola: o adolescente, a aula de Educação Física e o treino (tela).
import { PA, PERSONAGENS, ROTINAS, TIPOS_AULA, HORARIOS_AULA, DIAS, planoPadrao, avaliar, inicioDoSono, treinosDaSemana } from '../motor/adolescente.js?v=1';

const $ = (s) => document.querySelector(s);
const f = (v, c = 1) => v.toFixed(c).replace('.', ',');
const hhmm = (h) => { const t = Math.round((((h % 24) + 24) % 24) * 60); return `${Math.floor(t / 60)}h${t % 60 ? String(t % 60).padStart(2, '0') : ''}`; };
const CHAVE = 'mosaico-alostase-escola-v1';
const ic = (n, t = 30) => `<img class="ic" src="icones/${n}.webp?v=1" width="${t}" height="${t}" alt="" decoding="async">`;
const ICO = Object.fromEntries(['f13', 'm13', 'f16', 'm16', 'aula', 'escolinha', 'competicao'].map((k) => [k, ic(k, 60)]));
const ICOP = (k) => ic(k, 22);
const COR = { sono: '#a78bfa', atividade: '#34d399', fortes: '#22d3ee', carga: '#fb923c', descanso: '#facc15', insulina: '#f472b6', cortisol: '#f59e0b', fc: '#fb7185' };
const ICOMETA = Object.fromEntries(['atividade', 'fortes', 'sono', 'carga', 'descanso'].map((k) => [k, ic(k, 26)]));

let S = { p: null, r: null, plano: planoPadrao(), aba: 'semana', inicio: null, manualVisto: false };
try { const g = JSON.parse(localStorage.getItem(CHAVE) || 'null'); if (g && g.plano) S = { ...S, ...g, plano: { ...planoPadrao(), ...g.plano } }; } catch (e) { /* sem armazenamento: segue na memória */ }
const guarda = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) { /* idem */ } };
const pers = () => PERSONAGENS.find((x) => x.id === S.p), rot = () => ROTINAS.find((x) => x.id === S.r);
const tela = $('#tela');

window.__escola = { estado: () => ({ ...S, a: S.p && S.r ? avaliar(pers(), rot(), S.plano) : null }) };

function escolha() {
  $('#faixa').hidden = true; $('#sub').textContent = 'Uma história na escola';
  tela.innerHTML = `
    <section class="card"><div class="rotulo">1 · Quem é</div>
      <div class="grade g2">${PERSONAGENS.map((p) => `<button class="btn sec perfil ${S.p === p.id ? 'on' : ''}" data-p="${p.id}" aria-pressed="${S.p === p.id}"><span class="emoji">${ICO[p.id]}</span><b>${p.nome}</b></button>`).join('')}</div>
      <p class="muted pq">Cada personagem usa a média da idade e do sexo.</p></section>
    <section class="card"><div class="rotulo">2 · Como é a semana</div>
      <div class="grade">${ROTINAS.map((r) => `<button class="btn sec perfil lado ${S.r === r.id ? 'on' : ''}" data-r="${r.id}" aria-pressed="${S.r === r.id}"><span class="emoji">${ICO[r.id]}</span><span><b>${r.nome}</b><small>${r.resumo}</small></span></button>`).join('')}</div>
      <p class="muted pq">Para todo mundo: escola de manhã, entrada às 7h30, e duas aulas de Educação Física de 50 minutos.</p></section>
    <button class="btn ok block" id="vai" ${S.p && S.r ? '' : 'disabled'}>Montar a semana</button>`;
  tela.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { S.p = b.dataset.p; escolha(); }; });
  tela.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { S.r = b.dataset.r; escolha(); }; });
  $('#vai').onclick = () => { S.plano = planoPadrao(); const a = avaliar(pers(), rot(), S.plano); S.inicio = { sono: a.sonoMedio, min: a.minTotal, ins: a.insulina, ok: a.metas.filter((m) => m.ok).length }; S.aba = 'semana'; guarda(); semana(); scrollTo(0, 0); };
}

const seg = (k, lista, rot) => `<div class="seg" role="group" aria-label="${rot}">${lista.map((o) => `<button class="btn sec sm ${String(S.plano[k]) === String(o.id) ? 'on' : ''}" data-k="${k}" data-v="${o.id}" aria-pressed="${String(S.plano[k]) === String(o.id)}">${o.nome}</button>`).join('')}</div>`;
const chave = (k, rot) => `<button class="btn sec sm chave ${S.plano[k] ? 'on' : ''}" data-c="${k}" aria-pressed="${!!S.plano[k]}">${S.plano[k] ? 'Sim' : 'Não'}</button>`;
const passo = (k, rot) => `<div class="lin"><span>${rot}</span><span class="passo"><button class="btn sec sm" data-h="${k}" data-d="-1" aria-label="${rot}: 30 minutos antes">−</button><b class="mono fixo">${hhmm(S.plano[k])}</b><button class="btn sec sm" data-h="${k}" data-d="1" aria-label="${rot}: 30 minutos depois">+</button></span></div>`;
const LIM = { deitarSemana: [21, 25], deitarFim: [21, 26], acordarFim: [7, 11] };

function faixa(a) {
  const el = $('#faixa'); el.hidden = false;
  el.style.top = `${document.querySelector('.topo').offsetHeight}px`;
  el.innerHTML = `<div class="chips">${a.metas.map((m) => `<span class="chip ${m.ok ? 'ok' : ''}" style="--v:${COR[m.id]}" title="${m.nome}"><i>${ICOMETA[m.id]}</i>${m.ok ? '✓' : '✗'}</span>`).join('')}</div>
    <div class="abas3" role="tablist">${[['semana', ic('semana', 24), 'Semana'], ['escolhas', ic('escolhas', 24), 'Escolhas'], ['corpo', ic('corpo', 24), 'Corpo']].map(([id, i, n]) => `<button class="aba ${S.aba === id ? 'on' : ''}" role="tab" aria-selected="${S.aba === id}" data-aba="${id}"><span class="emoji">${i}</span>${n}</button>`).join('')}</div>`;
  el.querySelectorAll('[data-aba]').forEach((b) => { b.onclick = () => { S.aba = b.dataset.aba; guarda(); semana(); scrollTo(0, 0); }; });
}

function barrasSono(a) {
  const W = 320, H = 130, x0 = 26, larg = (W - x0 - 6) / 7, y = (h) => 108 - (h / 12) * 96;
  return `<svg viewBox="0 0 ${W} ${H}" class="graf-sono" role="img" aria-label="Horas de sono em cada noite">
    ${[0, 4, 8, 12].map((h) => `<line x1="${x0}" x2="${W - 4}" y1="${y(h)}" y2="${y(h)}" stroke="rgba(255,255,255,.1)"/><text x="${x0 - 5}" y="${y(h) + 4}" text-anchor="end" class="eixo">${h}</text>`).join('')}
    <rect x="${x0}" y="${y(10)}" width="${W - x0 - 4}" height="${y(8) - y(10)}" fill="rgba(52,211,153,.14)"/>
    ${a.sonoPorDia.map((h, d) => `<rect x="${x0 + d * larg + 5}" y="${y(Math.min(h, 12))}" width="${larg - 10}" height="${108 - y(Math.min(h, 12))}" rx="5" fill="${h >= 8 ? COR.sono : '#fb7185'}"/><text x="${x0 + d * larg + larg / 2}" y="${y(Math.min(h, 12)) - 4}" text-anchor="middle" class="val">${f(h, h % 1 ? 1 : 0)}</text><text x="${x0 + d * larg + larg / 2}" y="124" text-anchor="middle" class="eixo">${DIAS[d]}</text>`).join('')}
  </svg><p class="muted pq">Cada barra é a noite que termina naquele dia. Faixa verde: 8 a 10 horas.</p>`;
}

function abaSemana(a) {
  const treinos = treinosDaSemana(rot(), S.plano), tipo = TIPOS_AULA.find((x) => x.id === S.plano.aulaTipo);
  const dia = (d) => {
    const t = treinos.filter((x) => x.dia === d), aula = d < 5 && S.plano.aulaDias.includes(d);
    return `<div class="dia-l"><b>${DIAS[d]}</b><span class="marcas">${d < 5 ? `<i title="Escola">${ic('aula', 26)}</i>` : ''}${aula ? `<i class="m-aula" title="Aula de Educação Física">${ic('aulaef', 26)}</i>` : ''}${t.map((x) => `<i class="m-tre" title="${x.nome}">${ic(x.nome === 'Jogo' ? 'competicao' : 'escolinha', 26)}</i>`).join('')}${S.plano.livreMin ? `<i title="Tempo livre ativo">${ic('livre', 26)}</i>` : ''}</span><span class="mono h-sono" style="color:${a.sonoPorDia[d] >= 8 ? COR.sono : '#fda4af'}">${f(a.sonoPorDia[d], 1)} h</span></div>`;
  };
  const pc = Math.min(100, (a.minTotal / PA.atividade.metaMinSemana.valor) * 100);
  return `
    <section class="card"><div class="rotulo comic">${ICOP(S.p)} ${pers().nome} · ${rot().nome}</div>
      <div class="sem-l">${DIAS.map((_, d) => dia(d)).join('')}</div>
      <p class="muted pq leg">${ic('aula', 18)} escola · ${ic('aulaef', 18)} aula de Educação Física · ${ic('escolinha', 18)} treino · ${ic('competicao', 18)} jogo · ${ic('livre', 18)} tempo livre ativo · à direita, o sono da noite anterior</p></section>
    <section class="card"><div class="rotulo">Metas da semana</div><div class="metas5">${a.metas.map((m) => `<div class="m5 ${m.ok ? 'ok' : ''}" style="--v:${COR[m.id]}"><span class="emoji">${ICOMETA[m.id]}</span><span class="n">${m.nome}</span><b class="mono">${m.valor}</b><span class="st">${m.ok ? '✓' : '✗'}</span></div>`).join('')}</div>
      <div class="barra-at" aria-hidden="true"><i style="width:${pc}%"></i></div>
      <p class="muted pq">Atividade moderada a forte: aula ${Math.round(a.minAula)} min (${tipo.nome.toLowerCase()}) · treino ${Math.round(a.minTreino)} min · tempo livre ${Math.round(a.minLivre)} min.</p></section>
    <section class="card"><div class="rotulo">Sono, noite a noite</div>${barrasSono(a)}</section>
    <button class="btn ${a.cumpriu ? 'ok' : 'sec'} block" id="fecha">${a.cumpriu ? 'Fechar a semana' : 'Ver o balanço mesmo assim'}</button>
    <button class="link" id="troca">Trocar personagem ou rotina</button>`;
}

function abaEscolhas(a) {
  const ini = inicioDoSono(S.plano.deitarSemana, S.plano.telaNaCama), comp = S.r === 'competicao';
  return `
    <section class="card" style="--v:${COR.atividade}"><div class="rotulo comic">${ic('aulaef', 22)} Aula de Educação Física · você decide</div>
      <div class="lin col"><span>Dias (duas aulas)</span><div class="seg" role="group" aria-label="Dias da aula">${[0, 1, 2, 3, 4].map((d) => `<button class="btn sec sm ${S.plano.aulaDias.includes(d) ? 'on' : ''}" data-dia="${d}" aria-pressed="${S.plano.aulaDias.includes(d)}">${DIAS[d]}</button>`).join('')}</div></div>
      <div class="lin col"><span>Horário</span>${seg('aulaHora', HORARIOS_AULA, 'Horário da aula')}</div>
      <div class="lin col"><span>Como é a aula</span>${seg('aulaTipo', TIPOS_AULA, 'Tipo de aula')}</div>
      <div class="lin"><span>Pausa para água</span>${chave('pausaAgua')}</div></section>
    <section class="card" style="--v:${COR.sono}"><div class="rotulo comic">${ic('sono', 22)} Sono · combinado com a família</div>
      ${passo('deitarSemana', 'Deitar em dia de aula')}
      <div class="lin"><span>Tela na cama</span>${chave('telaNaCama')}</div>
      <p class="muted pq fixo2">Em dia de aula o sono começa perto de <b class="mono">${hhmm(ini)}</b> e o despertador toca às 6h30.</p>
      ${passo('deitarFim', 'Deitar no fim de semana')}${passo('acordarFim', 'Acordar no fim de semana')}</section>
    <section class="card" style="--v:${COR.fortes}"><div class="rotulo comic">${ic('livre', 22)} Tempo livre ativo · por dia</div>
      ${seg('livreMin', [0, 15, 30, 45, 60].map((m) => ({ id: m, nome: m ? `${m}` : 'Nada' })), 'Minutos por dia')}
      <div class="lin"><span>De suar e ofegar</span>${chave('livreForte')}</div>
      <p class="muted pq">Recreio, ir a pé ou de bicicleta, brincar na rua, dançar.</p></section>
    ${comp ? `<section class="card" style="--v:${COR.carga}"><div class="rotulo comic">${ic('competicao', 22)} Semana de competição</div><div class="lin"><span>Dois treinos com 1 hora a mais</span>${chave('semanaCompeticao')}</div></section>` : ''}`;
}

function abaCorpo(a) {
  const p = pers(), ins = PA.insulina, fmtOR = (o) => f(o.valor, 2);
  const cart = (cor, ico, valor, un, nome, txt) => `<div class="met" style="--v:${cor}"><span class="emoji">${ico}</span><div><b class="mono">${valor}<small>${un}</small></b><span class="n">${nome}</span><p>${txt}</p></div></div>`;
  const avisos = [];
  if (a.avisoLesao?.nivel === 2) avisos.push(`A carga subiu e o sono ficou abaixo de 8 horas na mesma semana. Em atletas adolescentes, essa combinação dobrou o risco de lesão (razão de risco ${fmtOR(PA.lesao.cargaSobeSonoCai)}; von Rosen, 2017).`);
  else if (a.avisoLesao) avisos.push(`Quem treina e dorme menos de 8 horas tem chance de lesão cerca de 1,6 vez maior (razão de chances ${fmtOR(PA.lesao.sonoCurto)}; Gao, 2019).`);
  if (a.horasTreino > p.idade) avisos.push(`São ${f(a.horasTreino, 1)} horas de esporte organizado na semana, mais do que a idade (${p.idade}). Acima dessa linha aparece mais lesão por excesso (Jayanthi, 2015).`);
  if (a.aumento > PA.carga.aumentoMax.valor) avisos.push(`A carga subiu ${Math.round(a.aumento * 100)}% de uma semana para a outra. O teto recomendado é 10% a 20% (Brenner e Watson, 2024).`);
  if (a.diasDescanso < 1) avisos.push('Não sobrou nenhum dia sem treino. O recomendado é pelo menos um por semana (Brenner e Watson, 2024).');
  if (!S.plano.pausaAgua) avisos.push('Sem pausa para água na aula. Num estudo com jovens atletas, 76% já chegaram ao treino com pouca água no corpo (Arnaoutis, 2015).');
  return `
    <section class="card"><div class="rotulo comic">${ICOP(S.p)} ${p.nome}</div><p class="muted pq">${p.momento}</p>
      <div class="mets">
      ${cart(COR.sono, ic('sono', 34), f(a.sonoMedio, 1), ' h', 'Sono médio', `Dos 13 aos 18 anos, o corpo pede de 8 a 10 horas. Na puberdade o relógio atrasa e o sono só chega perto das 23h. Dívida no domingo: ${f(a.dividaFinal, 1)} h.`)}
      ${cart(COR.atividade, ic('atividade', 34), Math.round(a.minTotal), ' min', 'Atividade moderada a forte', 'A meta é uma média de 60 minutos por dia, 420 na semana, com atividade forte em pelo menos 3 dias.')}
      ${cart(COR.carga, ic('carga', 34), f(a.horasTreino, 1), ' h', 'Esporte organizado', `Linha de alerta: mais horas por semana do que a idade (${p.idade}). A aula de Educação Física não entra nesta conta.`)}
      ${cart(COR.insulina, ic('insulina', 34), a.insulina, '', 'Sensibilidade à insulina', `100 é o valor de antes da puberdade. No meio da puberdade ela cai cerca de 30% e depois volta. Para ${p.nome.toLowerCase()}, o ponto de partida é ${a.baseIns}${a.insulina < a.baseIns ? '; o sono curto tirou mais um degrau' : ''}.`)}
      ${cart(COR.cortisol, ic('cortisol', 34), f(a.cortisolPico, 1), ' µg/dL', 'Cortisol da manhã', p.idade < 16 ? 'Aos 13 anos fica um pouco abaixo do adulto. A curva do dia é a mesma: alto ao acordar, baixo à noite.' : 'Aos 16 anos já está no patamar do adulto. A curva do dia é a mesma: alto ao acordar, baixo à noite.')}
      ${cart(COR.fc, ic('fc', 34), a.fcMaxima, ' bpm', 'Frequência máxima estimada', `Conta: 208 − 0,7 × idade. Em jovens, a medida real costuma ficar a uns ${PA.fc.erroTipico.valor} batimentos dessa conta.`)}
      </div></section>
    <section class="card ${avisos.length ? 'destaque' : ''}"><div class="rotulo comic">${ic('aviso', 22)} Avisos</div>${avisos.length ? `<ul class="porque">${avisos.map((x) => `<li>${x}</li>`).join('')}</ul>` : '<p class="muted">Nenhum aviso nesta semana.</p>'}</section>
    <section class="card"><div class="rotulo">Como interpretar</div><ul class="porque">
      <li><b style="color:${COR.sono}">Sono:</b> com entrada às 7h30, a noite de dia de aula dificilmente passa de 7 horas e meia. O fim de semana e a tela fora da cama é que mudam a média.</li>
      <li><b style="color:${COR.atividade}">Atividade:</b> numa aula comum, cerca de 40% do tempo é de atividade moderada a forte. Duas aulas dão por volta de 40 minutos dos 420 da semana.</li>
      <li><b style="color:${COR.carga}">Treino:</b> mais treino não é sempre melhor. Horas, dias de folga e sono andam juntos.</li>
      <li><b style="color:${COR.insulina}">Insulina:</b> a queda na puberdade é esperada e passa. A glicemia continua normal porque o pâncreas produz mais insulina.</li></ul></section>`;
}

function semana() {
  const a = avaliar(pers(), rot(), S.plano);
  $('#sub').textContent = `${pers().nome} · ${rot().nome}`;
  faixa(a);
  tela.innerHTML = S.aba === 'escolhas' ? abaEscolhas(a) : S.aba === 'corpo' ? abaCorpo(a) : abaSemana(a);
  const refaz = () => { guarda(); const y = scrollY; semana(); scrollTo(0, y); };
  tela.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => { const v = b.dataset.v; S.plano[b.dataset.k] = isNaN(+v) ? v : +v; refaz(); }; });
  tela.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { S.plano[b.dataset.c] = !S.plano[b.dataset.c]; refaz(); }; });
  tela.querySelectorAll('[data-dia]').forEach((b) => { b.onclick = () => { const d = +b.dataset.dia, l = S.plano.aulaDias; if (l.includes(d)) return; l.shift(); l.push(d); l.sort(); refaz(); }; });
  tela.querySelectorAll('[data-h]').forEach((b) => { b.onclick = () => { const k = b.dataset.h, [mi, ma] = LIM[k]; let v = S.plano[k]; if (k !== 'acordarFim' && v < 12) v += 24; v = Math.max(mi, Math.min(ma, v + 0.5 * +b.dataset.d)); S.plano[k] = v % 24; refaz(); }; });
  if ($('#fecha')) $('#fecha').onclick = () => { balanco(a); scrollTo(0, 0); };
  if ($('#troca')) $('#troca').onclick = () => { escolha(); scrollTo(0, 0); };
}

function balanco(a) {
  $('#faixa').hidden = true;
  const i = S.inicio || { sono: a.sonoMedio, min: a.minTotal, ins: a.insulina, ok: 0 }, n = a.metas.filter((m) => m.ok).length;
  const lin = (cor, nome, de, para) => `<tr><td><b style="color:${cor}">${nome}</b></td><td class="mono">${de}</td><td class="mono">${para}</td></tr>`;
  tela.innerHTML = `
    <section class="card ${a.cumpriu ? 'venceu' : ''}"><div class="rotulo">Balanço da semana</div>
      <h2>${a.cumpriu ? 'Semana fechada: as cinco metas foram cumpridas.' : `${n} de 5 metas cumpridas.`}</h2>
      <div class="metas5">${a.metas.map((m) => `<div class="m5 ${m.ok ? 'ok' : ''}" style="--v:${COR[m.id]}"><span class="emoji">${ICOMETA[m.id]}</span><span class="n">${m.nome}</span><b class="mono">${m.valor}</b><span class="st">${m.ok ? '✓' : '✗'}</span></div>`).join('')}</div></section>
    <section class="card"><div class="rotulo">Do começo ao fim</div><table class="tbl cmp"><thead><tr><th></th><th>Começo</th><th>Agora</th></tr></thead><tbody>
      ${lin(COR.sono, 'Sono médio', `${f(i.sono, 1)} h`, `${f(a.sonoMedio, 1)} h`)}${lin(COR.atividade, 'Atividade', `${Math.round(i.min)} min`, `${Math.round(a.minTotal)} min`)}${lin(COR.insulina, 'Sensibilidade à insulina', i.ins, a.insulina)}${lin('#e8f1fb', 'Metas', `${i.ok} de 5`, `${n} de 5`)}</tbody></table></section>
    <section class="card"><div class="rotulo">Agora é com você</div><p>Com o que você viu aqui, o que dá para mudar na sua aula, e o que depende da escola ou da família?</p>
      <details class="nota-pessoal"><summary>Anotar minha resposta (fica só neste aparelho)</summary><textarea id="nota" rows="5" style="width:100%;font:inherit;border-radius:10px;padding:10px;background:#07111f;color:#e8f1fb;border:1px solid #34647e">${(S.nota || '').replace(/</g, '&lt;')}</textarea></details></section>
    <button class="btn sec block" id="volta">Voltar para a semana</button>
    <button class="btn block" id="outro">Montar a semana de outro personagem</button>`;
  $('#nota').oninput = (e) => { S.nota = e.target.value; guarda(); };
  $('#volta').onclick = () => { semana(); scrollTo(0, 0); };
  $('#outro').onclick = () => { escolha(); scrollTo(0, 0); };
}

const manual = $('#manual'), refs = $('#refs');
$('#abre-manual').onclick = () => manual.showModal();
$('#fecha-manual').onclick = () => { manual.close(); S.manualVisto = true; guarda(); };
$('#abre-refs').onclick = () => { manual.close(); refs.showModal(); };
$('#fecha-refs').onclick = () => refs.close();

if (S.p && S.r && S.inicio) semana(); else escolha();
if (!S.manualVisto) manual.showModal();
