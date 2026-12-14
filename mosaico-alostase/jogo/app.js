// Mosaico Alostase · tela do modo Prognóstico.
import { ROTINAS } from './rotinas.js';
import { simularDia } from '../motor/motor.js';
import { relogio, ligarCeu } from './relogio.js';
import { novaPartida, pontuar, VARIAVEIS, TEMPOS, hhmm, momentoGlicemia, rotuloGlicemia } from './prognostico.js';
import { leitura, custoDoDia } from './rotina-montada.js';
import { $, fmt, esc, linhaDoTempo, listaDaRotina, grafico, cartaoCusto, CORV } from './ui.js';
import { telaEntradaDiag } from './diagnostico.js';
import { SEMANAS } from './semanas.js';
import { jogarSemana } from './prog-semana.js';
import { pressaoArterial } from '../motor/hemodinamica.js';
import { frequenciaNoEsforco, fcMax } from '../motor/treino.js';
import { balanco, tabela, focarTitulo, duasLeituras, virgula } from './fechamento.js';

const tela = $('#tela'), placar = $('#placar'), sub = $('#sub');
ligarCeu(tela);

// Guarda do duplo toque: o segundo toque de um duplo toque cairia no botão que surge, na tela seguinte, sob o dedo
// (Confirmar→Próxima, Próxima→Confirmar sem palpite, Ver a semana→abrir um dia). Um toque de navegação a menos
// de 400 ms do anterior é ignorado; quem lê e toca de novo leva mais que isso.
const NAV = '#ok,#prox,#vai,#ver,#ajusta,#semana,#ed-a,#ed-b,.lin-dia,#m-prog,#m-diag,#livre,[data-p],#de-novo,#repetir,#encerrar,#fechar-diag,#voltar-semana,#nova-diag,#modos,#sai';
let ultimoNav = -1e9, versaoTela = 0, versaoNav = -1;
new MutationObserver(() => {
  versaoTela++;
  const falta = 400 - (performance.now() - ultimoNav);
  if (falta > 0) { tela.classList.add('respiro'); setTimeout(() => tela.classList.remove('respiro'), falta); }   // o 2º toque do duplo toque cairia no controle da tela nova (até no controle deslizante, que muda no pressionar)
}).observe(tela, { childList: true });
/* Guarda do duplo toque: um toque que muda de tela e outro, menos de 0,4 s depois, que cairia no controle da tela nova (confirmar sem querer,
   mexer num horário) não são do jogador: o segundo é ignorado. Toques repetidos no mesmo controle de ajuste (+, −) continuam valendo. */
document.addEventListener('click', (e) => {
  const alvo = e.target.closest ? e.target : null; if (!alvo) return;
  const t = performance.now();
  if (alvo.closest(NAV)) {
    if (t - ultimoNav < 400) { e.stopImmediatePropagation(); e.preventDefault(); return; }
    ultimoNav = t; versaoNav = versaoTela; return;
  }
  if (t - ultimoNav < 400 && versaoTela !== versaoNav && tela.contains(alvo) && alvo.closest('button,[role=button],input,summary,a')) { e.stopImmediatePropagation(); e.preventDefault(); }
}, true);
const E = { tempo: 1, rotina: 'sorteio', escala: 'dia', semana: 'sorteio', partida: null, i: 0, respostas: [] };

// manual: abre na entrada, fica no "i"
const manual = $('#manual'), refs = $('#refs');
$('#abre-manual').onclick = () => { manual.showModal(); manual.scrollTop = 0; };
$('#fecha-manual').onclick = () => { manual.close(); try { localStorage.setItem('ma-manual', '1'); } catch (e) { /* sem armazenamento */ } };
$('#abre-refs').onclick = () => { manual.close(); refs.showModal(); refs.scrollTop = 0; };
$('#fecha-refs').onclick = () => refs.close();
let jaViu = false; try { jaViu = localStorage.getItem('ma-manual') === '1'; } catch (e) { /* segue */ }
if (!jaViu) { manual.showModal(); manual.scrollTop = 0; }

function telaModos(aba = 'jogo') {
  placar.hidden = true; sub.textContent = 'Fisiologia da rotina';
  const abasHtml = `
    <div class="aviso-didatico" style="background:#1e3a5f;color:#e8f1fb;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;text-align:center">Simulador didático — não substitui avaliação ou diagnóstico clínico.</div>
    <nav class="abas" role="tablist">
      <button class="aba ${aba==='jogo'?'on':''}" data-aba="jogo" role="tab"><img src="jogo/icones/aba-jogo.jpg" alt=""><span>Jogo</span></button>
      <button class="aba ${aba==='coracao'?'on':''}" data-aba="coracao" role="tab"><img src="jogo/icones/aba-coracao.jpg" alt=""><span>Coração</span></button>
      <button class="aba ${aba==='bancadas'?'on':''}" data-aba="bancadas" role="tab"><img src="jogo/icones/aba-bancadas.jpg" alt=""><span>Bancadas</span></button>
      <button class="aba ${aba==='sala'?'on':''}" data-aba="sala" role="tab"><img src="jogo/icones/aba-sala.jpg" alt=""><span>Sala</span></button>
      <button class="aba ${aba==='mais'?'on':''}" data-aba="mais" role="tab"><img src="jogo/icones/aba-mais.jpg" alt=""><span>Mais</span></button>
    </nav>`;
  let conteudo = '';
  if (aba === 'jogo') {
    conteudo = `
    <section class="card modo"><div class="rotulo">Modo Prognóstico</div><h2>O jogo dá a rotina, você estima</h2>
      <p class="muted">A cada hora sorteada, diga onde estão o cortisol e a glicemia. Vale ponto.</p>
      <button class="btn ok block" id="m-prog">Jogar o Prognóstico</button>
      <button class="btn sec block" id="m-comparar" style="margin-top:8px">Comparar duas rotinas</button></section>
    <section class="card modo"><div class="rotulo">Modo Diagnóstico</div><h2>Você monta a rotina, o jogo mostra</h2>
      <p class="muted">Escolha sono, refeições, trabalho, treino e noite. Veja o esperado, hora a hora.</p>
      <button class="btn block" id="m-diag">Abrir o Diagnóstico</button></section>`;
  } else if (aba === 'coracao') {
    conteudo = `
    <section class="card"><div class="rotulo">Pressão arterial · 24 h</div>
      <h2>Normotenso saudável</h2>
      <p class="muted">Sono das 23 h às 7 h. Arraste para ver a pressão naquela hora.</p>
      <div class="numero"><b id="pa-sis">—</b><span>mmHg sistólica</span></div>
      <div class="numero" style="margin-top:4px"><b id="pa-dia">—</b><span>mmHg diastólica</span></div>
      <input type="range" id="pa-hora" min="0" max="23" step="1" value="10" aria-label="Hora do dia para a pressão arterial">
      <div class="limites"><span>0h</span><span>23h</span></div>
    </section>
    <section class="card"><div class="rotulo">Frequência no esforço</div>
      <h2>Adulto saudável · 21 anos</h2>
      <p class="muted">FCmáx de Tanaka. Escolha a intensidade.</p>
      <div class="grade c2" id="int-btns">
        <button class="btn sec" data-f="0.3">30%</button>
        <button class="btn sec" data-f="0.5">50%</button>
        <button class="btn sec" data-f="0.7">70%</button>
        <button class="btn sec" data-f="0.85">85%</button>
      </div>
      <div class="numero" style="margin-top:14px"><b id="fc-val">—</b><span>bpm</span></div>
      <p class="muted" id="fc-faixa"></p>
    </section>`;
  } else if (aba === 'bancadas') {
    conteudo = `
    <section class="card modo"><div class="rotulo">Bancada cardiovascular</div><h2>Frequência cardíaca e pressão em 24 horas</h2>
      <p class="muted">Compare duas rotinas e confira os cálculos em cada horário.</p>
      <a class="btn sec block" href="cardiovascular/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir a bancada cardiovascular</a></section>
    <section class="card modo"><div class="rotulo">Hidratação e circulação</div><h2>Como o calor altera a resposta ao exercício?</h2>
      <p class="muted">Acompanhe suor, volume plasmático, osmolalidade e suas relações com o coração.</p>
      <a class="btn sec block" href="hidratacao/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir hidratação e circulação</a></section>
    <section class="card modo"><div class="rotulo">Fisiologia renal</div><h2>Como o rim ajusta água e sódio?</h2>
      <p class="muted">Acompanhe pressão, vasopressina, renina, angiotensina II, aldosterona e o que muda na urina.</p>
      <a class="btn sec block" href="hidratacao/?rim=1" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir rim e pressão arterial</a></section>
    <section class="card modo"><div class="rotulo">Energia e substratos</div><h2>Glicogênio, glicose e esforço</h2>
      <p class="muted">Veja como o estoque de carboidrato e a intensidade mudam o uso de combustível.</p>
      <a class="btn sec block" href="energia/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir bancada de energia</a></section>`;
  } else if (aba === 'sala') {
    conteudo = `
    <section class="card modo"><div class="rotulo">Sala de aula</div><h2>Com telão e a turma nos celulares</h2>
      <p class="muted">O professor abre a sala; a turma estima no celular e o telão revela onde a turma acertou.</p>
      <a class="btn sec block" href="sala/index.html" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Entrar na sala de aula</a></section>
    <section class="card modo"><div class="rotulo">Modo professor</div><h2>Controle do telão</h2>
      <p class="muted">Abra a sala, lance a pergunta e acompanhe as respostas em tempo real.</p>
      <a class="btn sec block" href="professor/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir painel do professor</a></section>
    <section class="card modo"><div class="rotulo">Modo aluno</div><h2>Responder no celular</h2>
      <p class="muted">Entre com o código da sala e estime os valores na hora pedida.</p>
      <a class="btn sec block" href="aluno/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Entrar como aluno</a></section>`;
  } else {
    conteudo = `
    <section class="card modo"><div class="rotulo">Trajetórias fisiológicas</div><h2>O que a rotina muda ao longo do tempo?</h2>
      <p class="muted">Compare de 24 horas a 365 dias e abra a fisiologia de qualquer dia.</p>
      <a class="btn sec block" href="trajetoria/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir trajetórias fisiológicas</a></section>
    <section class="card modo"><div class="rotulo">Turno no calor</div><h2>O mesmo volume de água em horários diferentes</h2>
      <p class="muted">Compare calor, equilíbrio hídrico e circulação durante um turno diurno ou noturno.</p>
      <a class="btn sec block" href="turno-calor/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Comparar água nas pausas e ao fim</a></section>
    <section class="card modo"><div class="rotulo">Tabelas e conferências</div><h2>Referências fisiológicas</h2>
      <p class="muted">Consultas rápidas de valores, curvas e fontes usadas no motor.</p>
      <a class="btn sec block" href="conferencia/" style="text-align:center;text-decoration:none;display:block;padding-top:14px">Abrir tabelas fisiológicas</a></section>
    <section class="card modo"><div class="rotulo">Localização do dia</div><h2>Relógio e fase circadiana</h2>
      <p class="muted">A hora do dia define o ponto de partida de cortisol, glicemia, pressão e frequência. O relógio aparece em todas as leituras.</p>
      <button class="btn sec block" id="m-diag-loc">Ver no Diagnóstico</button></section>`;
  }
  tela.innerHTML = abasHtml + conteudo + '<p class="aviso">O organismo do jogo é um modelo médio de adulto saudável. Não é o seu corpo e não serve de diagnóstico clínico.</p><p class="assinatura" style="text-align:center;font-size:12px;color:var(--tx2);margin-top:6px">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p>';
  document.querySelectorAll('.aba').forEach(b => b.onclick = () => telaModos(b.dataset.aba));
  const mp = $('#m-prog'); if (mp) mp.onclick = () => { entrouNoJogo(); telaInicio(); };
  const md = $('#m-diag'); if (md) md.onclick = () => { entrouNoJogo(); sub.textContent = 'Modo Diagnóstico'; telaEntradaDiag(tela, telaModos); };
  const mdLoc = $('#m-diag-loc'); if (mdLoc) mdLoc.onclick = () => { entrouNoJogo(); sub.textContent = 'Modo Diagnóstico'; telaEntradaDiag(tela, telaModos); };
  if (aba === 'coracao') {
    const sono = [{ inicio: 23, fim: 7 }];
    const paHora = $('#pa-hora');
    const atualizaPA = () => {
      const h = +paHora.value;
      const pa = pressaoArterial(h, sono);
      $('#pa-sis').textContent = Math.round(pa.sis);
      $('#pa-dia').textContent = Math.round(pa.dia);
    };
    paHora.oninput = atualizaPA; atualizaPA();
    const atualizaFC = (f) => {
      const r = frequenciaNoEsforco({ idade: 21, grupo: 'ativo', fracReserva: f });
      $('#fc-val').textContent = r.valor;
      $('#fc-faixa').textContent = `Faixa ±1 DP: ${r.faixa[0]}–${r.faixa[1]} bpm · FCmáx ≈ ${r.fcMax}`;
    };
    document.querySelectorAll('#int-btns .btn').forEach(b => {
      b.onclick = () => { document.querySelectorAll('#int-btns .btn').forEach(x => x.classList.remove('on')); b.classList.add('on'); atualizaFC(+b.dataset.f); };
    });
    atualizaFC(0.5);
  }
  scrollTo(0, 0);
}

function telaInicio() {
  placar.hidden = true; sub.textContent = 'Modo Prognóstico';
  tela.innerHTML = `
    <section class="card"><h2>Quanto tempo você tem?</h2>
      <p class="muted">O tempo define quantas estimativas o jogo pede.</p>
      <div class="grade c4" id="tempos">${TEMPOS.map((t, k) => `<button class="btn sec ${k === E.tempo ? 'on' : ''}" data-k="${k}" aria-pressed="${k === E.tempo}">${t.min} min</button>`).join('')}</div>
    </section>
    <section class="card"><h2>Um dia ou a semana?</h2>
      <div class="grade c2" id="escala" style="margin-top:10px"><button class="btn sec ${E.escala === 'dia' ? 'on' : ''}" data-e="dia" aria-pressed="${E.escala === 'dia'}">Um dia</button><button class="btn sec ${E.escala === 'semana' ? 'on' : ''}" data-e="semana" aria-pressed="${E.escala === 'semana'}">Semana 1</button></div>
    </section>
    ${E.escala === 'dia' ? `<section class="card"><h2>Qual rotina?</h2>
      <div class="grade" id="rotinas" style="margin-top:10px">
        <button class="btn sec ${E.rotina === 'sorteio' ? 'on' : ''}" data-r="sorteio">Sortear uma rotina</button>
        ${ROTINAS.map((r) => `<button class="btn sec ${E.rotina === r.id ? 'on' : ''}" data-r="${r.id}">${esc(r.nome)}</button>`).join('')}
      </div>
    </section>` : `<section class="card"><h2>Qual semana?</h2>
      <div class="grade" id="rotinas" style="margin-top:10px">
        <button class="btn sec ${E.semana === 'sorteio' ? 'on' : ''}" data-w="sorteio">Sortear uma semana</button>
        ${SEMANAS.map((r) => `<button class="btn sec ${E.semana === r.id ? 'on' : ''}" data-w="${r.id}">${esc(r.nome)}</button>`).join('')}
      </div>
    </section>`}
    <button class="btn ok block" id="vai">${E.escala === 'dia' ? 'Ver a rotina' : 'Ver a semana'}</button>
    <button class="link" id="modos">Trocar de modo</button>`;
  $('#modos').onclick = telaModos;
  $('#tempos').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { E.tempo = +b.dataset.k; telaInicio(); } };
  $('#escala').onclick = (e) => { const b = e.target.closest('[data-e]'); if (b) { E.escala = b.dataset.e; telaInicio(); } };
  $('#rotinas').onclick = (e) => { const b = e.target.closest('[data-r],[data-w]'); if (!b) return; if (b.dataset.r) E.rotina = b.dataset.r; else E.semana = b.dataset.w; const y = scrollY; telaInicio(); scrollTo(0, y); };
  $('#vai').onclick = () => {
    const semente = (Date.now() % 100000) + 1;
    if (E.escala === 'semana') { const w = E.semana === 'sorteio' ? SEMANAS[semente % SEMANAS.length] : SEMANAS.find((x) => x.id === E.semana); jogarSemana({ tela, placar, voltar: telaInicio }, w, TEMPOS[E.tempo].perguntas, semente); return; }
    const r = E.rotina === 'sorteio' ? ROTINAS[semente % ROTINAS.length] : ROTINAS.find((x) => x.id === E.rotina);
    E.partida = novaPartida(r, TEMPOS[E.tempo].perguntas, semente); E.i = 0; E.respostas = [];
    telaRotina();
  };
  scrollTo(0, 0);
}

function telaRotina() {
  const p = E.partida, r = p.rotina;
  tela.innerHTML = `
    <section class="card"><div class="rotulo">Rotina de hoje</div><h2>${esc(r.nome)}</h2>
      <div style="margin-top:10px">${linhaDoTempo(r)}</div>${listaDaRotina(r)}
    </section>
    <section class="card"><div class="rotulo">Ao acordar, às ${hhmm(p.ancora.hora)}</div>
      <div class="ancoras">
        <div class="valor cort"><b>${fmt(p.ancora.cortisol, 1)}</b><span>Cortisol, µg/dL</span></div>
        <div class="valor glic"><b>${fmt(p.ancora.glicemia, 0)}</b><span>${rotuloGlicemia(r, p.ancora.hora)}, mg/dL</span></div>
      </div>
      <p class="muted nota">Este é o ponto de partida. Serão ${p.perguntas.length} estimativas ao longo do dia.</p>
    </section>
    <button class="btn ok block" id="vai">Começar</button>
    <button class="link" id="volta">Trocar de rotina</button>`;
  $('#vai').onclick = telaPergunta; $('#volta').onclick = telaInicio; scrollTo(0, 0);
}

const somaPontos = () => E.respostas.reduce((t, x) => t + x.pontos, 0);
function atualizaPlacar() { placar.hidden = false; placar.textContent = `${Math.min(E.i + 1, E.partida.perguntas.length)}/${E.partida.perguntas.length} · ${somaPontos()} pts`; }

function telaPergunta() {
  const p = E.partida, q = p.perguntas[E.i], v = VARIAVEIS[q.variavel];
  const ant = E.respostas.filter((x) => x.variavel === q.variavel).slice(-1)[0];
  const ref = ant ? { hora: ant.hora, valor: ant.valor } : { hora: p.ancora.hora, valor: p.ancora[q.variavel] };
  atualizaPlacar();
  tela.innerHTML = `
    ${relogio(q.hora)}
    <section class="card">${linhaDoTempo(p.rotina, q.hora)}</section>
    <section class="card pergunta">
      <div class="rotulo">Estimativa ${E.i + 1} de ${p.perguntas.length}</div>
      <h2>Às ${hhmm(q.hora)}, quanto está <span class="cor-${q.variavel}">${v.nome === 'Cortisol' ? 'o cortisol' : (momentoGlicemia(p.rotina, q.hora) === 'entre refeições' ? 'a glicemia' : `a glicemia ${momentoGlicemia(p.rotina, q.hora)}`)}</span>?</h2>
      <p class="muted nota">Último valor conhecido: <b class="mono">${fmt(ref.valor, v.casas)} ${v.unidade}</b> às ${hhmm(ref.hora)}.</p>
      <div class="numero"><b id="num" class="cor-${q.variavel}">${fmt(ref.valor, v.casas)}</b><span>${v.unidade}</span></div>
      <input type="range" id="sl" min="${v.min}" max="${v.max}" step="${v.passo}" value="${ref.valor}" aria-label="${v.nome} em ${v.unidade}">
      <div class="limites"><span>${v.min}</span><span>${v.max}</span></div>
      <div class="ajuste"><button class="btn sec sm" id="menos">− ${fmt(v.passo, v.casas)}</button><button class="btn sec sm" id="mais">+ ${fmt(v.passo, v.casas)}</button></div>
      <button class="btn ok block" id="ok">Confirmar</button>
    </section>
    <details class="card"><summary class="rotulo" style="cursor:pointer;margin:0">Rever a rotina</summary>${listaDaRotina(p.rotina)}</details>
    <button class="link" id="encerrar">Encerrar aqui e ver o balanço</button>`;
  $('#encerrar').onclick = () => telaFim(true);
  const sl = $('#sl'), num = $('#num');
  const mostra = () => { num.textContent = fmt(+sl.value, v.casas); };
  sl.oninput = mostra;
  $('#menos').onclick = () => { sl.value = +sl.value - v.passo; mostra(); };
  $('#mais').onclick = () => { sl.value = +sl.value + v.passo; mostra(); };
  $('#ok').onclick = () => { const palpite = +sl.value; E.respostas.push({ ...q, palpite, pontos: pontuar(palpite, q.faixa) }); telaRevelacao(); };
  scrollTo(0, 0);
}

function telaRevelacao() {
  const p = E.partida, x = E.respostas[E.i], v = VARIAVEIS[x.variavel];
  const pos = (val) => Math.max(0, Math.min(100, ((val - v.min) / (v.max - v.min)) * 100));
  const cls = x.pontos === 100 ? 'cheio' : x.pontos > 0 ? 'meio' : 'zero';
  const frase = x.pontos === 100 ? 'Dentro da faixa.' : x.pontos > 0 ? (x.palpite < x.valor ? 'Um pouco abaixo da faixa.' : 'Um pouco acima da faixa.') : (x.palpite < x.valor ? 'Bem abaixo do esperado.' : 'Bem acima do esperado.');
  const ultima = E.i === p.perguntas.length - 1;
  atualizaPlacar();
  tela.innerHTML = `
    <section class="card">
      <div class="rotulo">${x.variavel === 'glicemia' ? rotuloGlicemia(p.rotina, x.hora) : v.nome} às ${hhmm(x.hora)}</div>
      <div class="resultado"><h2>${frase}</h2><span class="pontos ${cls}">+${x.pontos}</span></div>
      <div class="regua" role="img" aria-label="Esperado ${fmt(x.valor, v.casas)}, faixa de ${fmt(x.faixa[0], v.casas)} a ${fmt(x.faixa[1], v.casas)}, seu palpite ${fmt(x.palpite, v.casas)} ${v.unidade}">
        <span class="trilho"></span>
        <span class="faixa" style="left:${pos(x.faixa[0])}%;width:${pos(x.faixa[1]) - pos(x.faixa[0])}%"></span>
        <span class="m esp" style="left:${pos(x.valor)}%"><i>esperado ${fmt(x.valor, v.casas)}</i></span>
        <span class="m pal" style="left:${pos(x.palpite)}%"><i>você ${fmt(x.palpite, v.casas)}</i></span>
      </div>
      <p class="muted nota">Faixa aceita: <b class="mono">${fmt(x.faixa[0], v.casas)} a ${fmt(x.faixa[1], v.casas)} ${v.unidade}</b>, a variação entre pessoas saudáveis.</p>
      <div class="rotulo" style="margin-top:12px">Por quê</div>
      <ul class="porque">${x.raciocinio.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <button class="btn ok block" id="prox">${ultima ? 'Ver o dia inteiro' : 'Próxima'}</button>
    </section>`;
  $('#prox').onclick = () => { E.i++; ultima ? telaFim() : telaPergunta(); };
  scrollTo(0, 0);
}

function telaFim(retirada = false) {
  const p = E.partida, R = E.respostas, k = R.length, N = p.perguntas.length, total = somaPontos(), maximo = k * 100, naFaixa = R.filter((x) => x.pontos === 100).length;
  const notas = leitura(p.rotina, p.dia);
  if (p.rotina.jornadas.some((j) => j.tipo === 'prova')) notas.push('Em volta da prova o jogo não pediu o cortisol: avaliação diante de outras pessoas costuma elevá-lo, com pico de 20 a 40 minutos depois do início, mas o tamanho varia muito de pessoa para pessoa.');
  placar.hidden = true;
  const nomeQ = (x) => (x.variavel === 'glicemia' ? rotuloGlicemia(p.rotina, x.hora) : VARIAVEIS[x.variavel].nome);
  const lc = duasLeituras(R, 'cortisol', hhmm), lg = duasLeituras(R, 'glicemia', hhmm);
  const dados = [lc ? lc.texto(VARIAVEIS.cortisol) : 'Cortisol: menos de duas estimativas respondidas, sem duas leituras para comparar.', lg ? lg.texto(VARIAVEIS.glicemia) : 'Glicemia: menos de duas estimativas respondidas, sem duas leituras para comparar.'];
  const dist = (x) => Math.abs(x.palpite - x.valor) / Math.max(1e-9, x.faixa[1] - x.faixa[0]);
  const maior = k ? R.reduce((m, x) => (dist(x) > dist(m) ? x : m), R[0]) : null;
  if (maior) dados.push(maior.pontos === 100 && dist(maior) <= 0.5 ? 'Todas as estimativas ficaram perto do centro da faixa do esperado.' : `Maior distância ao esperado: ${nomeQ(maior)} às ${hhmm(maior.hora)}, você ${virgula(maior.palpite, VARIAVEIS[maior.variavel].casas)} e esperado ${virgula(maior.valor, VARIAVEIS[maior.variavel].casas)} ${VARIAVEIS[maior.variavel].unidade} (faixa ${virgula(maior.faixa[0], VARIAVEIS[maior.variavel].casas)} a ${virgula(maior.faixa[1], VARIAVEIS[maior.variavel].casas)}).`);
  dados.push(`Base da conta: ${k} de ${N} estimativas respondidas.`);
  const par = lc || lg, vp = par ? VARIAVEIS[par.a.variavel] : null;
  const pergunta = par
    ? `O que mudou no ${vp.nome.toLowerCase()} entre ${hhmm(par.a.hora)} e ${hhmm(par.b.hora)} (${virgula(par.a.valor, vp.casas)} → ${virgula(par.b.valor, vp.casas)} ${vp.unidade})? Qual registro desta tela sustenta a sua explicação, que mecanismo fisiológico produz essa mudança e o que ela significaria na prática, por exemplo para escolher o horário de uma coleta ou de um treino?`
    : 'Você respondeu poucas estimativas para comparar duas leituras. Qual estimativa repetiria numa próxima rodada, que registro desta tela a motivaria e que mecanismo fisiológico você quer testar?';
  const linhas = R.map((x, i) => [`${i + 1}`, `${nomeQ(x)} às ${hhmm(x.hora)}`, virgula(x.palpite, VARIAVEIS[x.variavel].casas), virgula(x.valor, VARIAVEIS[x.variavel].casas), `${virgula(x.faixa[0], VARIAVEIS[x.variavel].casas)} a ${virgula(x.faixa[1], VARIAVEIS[x.variavel].casas)}`, `${x.pontos}`]);
  const detalhes = (k ? `<div class="tbl-rolagem">${tabela('Suas estimativas e o esperado pelo modelo (valores nas unidades de cada variável)', ['#', 'Quando', 'Você', 'Esperado', 'Faixa', 'Pontos'], linhas)}</div>` : '<p>Nenhuma estimativa respondida: não há registro para mostrar.</p>') + (k < N ? `<p class="muted">Sem dado (não respondidas, não valem zero): ${N - k} de ${N}.</p>` : '');
  tela.innerHTML = `
    <section class="card total"><div class="rotulo">${retirada && k < N ? 'Encerrado antes do fim' : 'Fim do dia'}</div><b>${total}</b><span class="muted">de ${maximo} pontos · ${naFaixa} de ${k} dentro da faixa</span></section>
    ${balanco({
      meta: `Estimar o cortisol e a glicemia ao longo de «${p.rotina.nome}» (${N} estimativas) e compará-los com o que o modelo espera.`,
      resultado: k ? `${total} de ${maximo} pontos nas ${k} estimativas respondidas; ${naFaixa} de ${k} dentro da faixa.` : 'Nenhuma estimativa respondida: não há pontos nem comparação.',
      encerramento: retirada && k < N ? `Retirada escolhida por você após ${k} de ${N} estimativas. As ${N - k} restantes não entram na conta e não valem zero.` : `Concluída: as ${N} estimativas foram respondidas.`,
      dados,
      acao: k ? `Você respondeu ${k} estimativas (${R.filter((x) => x.variavel === 'cortisol').length} de cortisol e ${R.filter((x) => x.variavel === 'glicemia').length} de glicemia).` : 'Nenhuma estimativa foi respondida.',
      observado: k ? `${naFaixa} dentro da faixa, ${R.filter((x) => x.pontos > 0 && x.pontos < 100).length} parcialmente e ${R.filter((x) => x.pontos === 0).length} sem pontos.` : 'Sem registro para observar.',
      interpretacao: `${notas.slice(0, 2).join(' ') || 'O modelo não traz leitura para este recorte.'} É a leitura de um modelo médio de adulto saudável, não do seu corpo.`,
      pergunta, detalhes })}
    ${(() => { const c = custoDoDia(p.rotina, p.dia); return cartaoCusto('O que este dia custa', c.numeros, c.frase); })()}
    ${['cortisol', 'glicemia'].map((v) => `<section class="card"><h3 class="cor-${v}">${v === 'glicemia' ? 'Glicemia de jejum e pós-prandial' : VARIAVEIS[v].nome} (${VARIAVEIS[v].unidade})</h3>${grafico(p.dia, v, { palpites: R.filter((x) => x.variavel === v) })}
      <div class="legenda"><span><i style="background:${CORV[v]}"></i>Esperado (modelo)</span><span><i style="background:#fff;height:8px;width:8px;border-radius:50%"></i>Seus palpites</span></div></section>`).join('')}
    ${notas.length ? `<section class="card"><div class="rotulo">O que este dia mostra</div><ul class="porque">${notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul></section>` : ''}
    <p class="aviso">Modelo médio de adulto saudável. Não é o seu corpo e não serve de diagnóstico.</p>
    <button class="btn ok block" id="repetir">Repetir esta rotina</button>
    <button class="btn sec block" id="de-novo">Jogar outra rotina</button>
    <button class="link" id="modos">Trocar de modo</button>`;
  $('#repetir').onclick = () => { E.partida = novaPartida(p.rotina, N, (Date.now() % 100000) + 1); E.i = 0; E.respostas = []; telaRotina(); };
  $('#de-novo').onclick = telaInicio; $('#modos').onclick = telaModos; scrollTo(0, 0); focarTitulo(tela);
}

/* Foco do teclado: a tela é redesenhada a cada toque; sem isto o foco cai no <body> e quem usa o teclado recomeça a tabular do topo.
   Se o mesmo controle existe depois do redesenho, o foco volta para ele; se a tela mudou, o foco vai ao título da tela nova. */
{
  let chave = null;
  const chaveDe = (el) => { if (!el || !tela.contains(el) || el === tela) return null; if (el.id) return '#' + el.id; for (const a of ['data-h', 'data-l', 'data-s', 'data-troca', 'data-dia', 'data-p', 'data-r', 'data-w', 'data-k', 'data-e']) if (el.hasAttribute?.(a)) return `[${a}="${el.getAttribute(a)}"]` + (a === 'data-h' ? `[data-d="${el.dataset.d}"]` : a === 'data-s' ? `[data-v="${el.dataset.v}"]` : ''); return null; };
  tela.addEventListener('focusin', (e) => { chave = chaveDe(e.target); });
  let marcado = false, interagiu = false;
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { interagiu = true; }, true);
  new MutationObserver(() => {
    if (marcado) return; marcado = true;
    queueMicrotask(() => {
      marcado = false; if (!interagiu) return;                                  // na abertura da página o foco fica onde o navegador o pôs
      const ativo = document.activeElement;
      if (ativo && ativo !== document.body && tela.contains(ativo)) return;     // o foco já está numa tela viva
      if (ativo && ativo !== document.body && !tela.contains(ativo)) return;    // foco fora da tela (manual, abas): não mexer
      let alvo = null;
      if (chave) { try { alvo = tela.querySelector(chave); } catch { alvo = null; } }
      if (!alvo) { alvo = tela.querySelector('#balanco-t, h1, h2, h3, .rotulo') || tela; if (alvo && !alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1'); chave = null; }
      alvo?.focus({ preventScroll: true });
    });
  }).observe(tela, { childList: true });
}

/* Botão voltar do navegador: dentro de um jogo solo leva à tela de modos (e não sai do site, o que apagaria a partida sem aviso). */
function entrouNoJogo() { if (!history.state?.jogo) history.pushState({ jogo: 1 }, ''); }
addEventListener('popstate', () => { if (!history.state?.jogo) telaModos(); });
if (history.state?.jogo) history.replaceState(null, '');
telaModos();

document.addEventListener('click', (ev) => {
  if (ev.target.id === 'm-comparar') {
    const r1 = ROTINAS[0], r2 = ROTINAS[1];
    const d1 = simularDia(r1), d2 = simularDia(r2);
    const c1 = d1.pontos.find(p => Math.abs(p.hora-7)<0.1)?.cortisol?.toFixed(1) || '-';
    const c2 = d2.pontos.find(p => Math.abs(p.hora-7)<0.1)?.cortisol?.toFixed(1) || '-';
    const g1 = Math.max(...d1.pontos.map(p=>p.glicemia)).toFixed(0);
    const g2 = Math.max(...d2.pontos.map(p=>p.glicemia)).toFixed(0);
    const html = `<section class="card"><h2>Comparação lado a lado</h2>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px">
        <div><b>${r1.nome}</b><br>Cortisol 7h: ${c1}<br>Glicemia pico: ${g1}</div>
        <div><b>${r2.nome}</b><br>Cortisol 7h: ${c2}<br>Glicemia pico: ${g2}</div>
      </div>
      <button class="btn sec" id="fecha-comp" style="margin-top:10px">Fechar</button></section>`;
    const el = document.createElement('div');
    el.innerHTML = html;
    el.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.6);display:grid;place-items:center;z-index:20;padding:12px';
    document.body.appendChild(el);
    el.querySelector('#fecha-comp').onclick = () => el.remove();
  }
});
