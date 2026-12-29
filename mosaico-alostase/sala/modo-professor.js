// Professor: o "cérebro" da partida roda neste aparelho. Entra com Google (lista de mestres), abre a sala, publica o estado
// para o telão e para os celulares e processa as respostas da turma. Mesmo desenho do Comitê de Ética.
import { JOGO } from './visoes.js?v=4';
import { estadoInicial, reduzir } from './engine.js?v=4';
import { renderProfessor, acaoProfessor, esc } from './views.js?v=4';
import { montar } from './ui.js';
import { conectar, abrirSala, retomarSala } from './transporte.js?v=5';

const CHAVE = 'alostase-prof-sala';
const app = document.getElementById('app');
let st = estadoInicial(), sala = null, liberada = true;
const subs = new Set(); let agendado = false;
let fechando = false;
function dispatch(a) {
  if (!sala?.ativa) return;
  if (a.t === 'revelar') {
    if (fechando || st.fase !== 'pergunta') return;
    fechando = true;
    const atual = sala, fase = st.qi, rodada = st.rodada;
    atual.conferirFila().then(() => {
      if (atual === sala && atual.ativa && st.qi === fase && st.rodada === rodada) {
        aplicar(a);
        return atual.gravar();
      }
    }).catch(() => {
      if (atual === sala && atual.ativa) {
        const aviso = document.getElementById('estado-sala');
        aviso.hidden = false;
        aviso.textContent = 'Não foi possível confirmar a apuração. Confira a conexão antes de avançar.';
      }
    }).finally(() => { fechando = false; });
    return;
  }
  if (fechando && a.t !== 'responder' && a.t !== 'entrar') return;
  return aplicar(a);
}
function aplicar(a) {
  const novo = reduzir(st, a); if (novo === st) return false; st = novo;
  sala.publicar(st);
  if (!agendado) { agendado = true; requestAnimationFrame(() => { agendado = false; subs.forEach((f) => f()); }); }
  return true;
}
const topo = () => `<div class="ent-topo"><span class="selo">MA</span><div><div class="ent-kicker">Sala de jogo · professor</div><div class="ent-titulo">Mosaico Alostase</div></div></div>`;
const cadeado = `<svg class="cadeado" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><path d="M10 16v-4a8 8 0 0 1 16 0v4" fill="none" stroke="#ddd6fe" stroke-width="3.5" stroke-linecap="round"/><rect x="6" y="15" width="24" height="17" rx="4" fill="#a78bfa"/><rect x="6" y="15" width="24" height="17" rx="4" fill="none" stroke="#4c1d95" stroke-width="1.5"/><circle cx="18" cy="23" r="2.6" fill="#4c1d95"/></svg>`;

async function telaLogin(msg) {
  app.innerHTML = topo() + `<div class="ent-wrap"><div class="ent-card escuro" style="max-width:460px;margin:0 auto;width:100%"><p class="ent-rot">Conduzir</p><h2>Entrar como professor</h2>
    <p class="ent-aviso">Entre com a conta Google que está na lista de professores autorizados. A turma entra pelo código ou pelo QR, sem cadastro.</p>
    <button class="btn professor block" id="google"><span class="entrada-prof">${cadeado}Entrar com Google</span><small>Só o Professor tem a chave</small></button>
    <p class="ent-erro" id="erro" role="alert">${esc(msg || '')}</p><a class="ent-link" href="../sala/index.html">Voltar</a></div></div>`;
  const b = await conectar();
  document.getElementById('google').onclick = () => {
    // sem await antes do signInWithPopup: o Safari do iPhone bloqueia a janela do Google se houver
    b.entrarGoogleNoToque().then(async (u) => {
      if (!(await b.ehMestre(u.email))) { await b.sair(); telaLogin('Esta conta não está na lista de professores autorizados.'); return; }
      escolherSala();
    }).catch((e) => { document.getElementById('erro').textContent = e && e.code === 'auth/popup-closed-by-user' ? 'A janela do Google foi fechada.' : 'Não consegui entrar. Tente de novo.'; });
  };
}

function aoEntrar(nome, uid, atual) {
  if (atual) return nome === st.alunos[atual]?.nome
    ? { ok: true, id: atual }
    : { ok: false, erro: 'Este navegador já entrou na sala. Use o nome de entrada ou outro aparelho.' };
  if (st.fase !== 'entrada') return { ok: false, erro: 'A rodada já começou. Fale com o professor.' };
  if (!liberada) return { ok: false, erro: 'A entrada ainda não foi liberada pelo professor.' };
  if (!nome) return { ok: false, erro: 'Digite seu nome.' };
  const id = `a${Math.max(0, ...st.ordem.map((x) => +x.slice(1))) + 1}`;
  dispatch({ t: 'entrar', id, nome });
  return { ok: true, id };
}
const aoAcao = (a, idJogo) => { if (a.t === 'responder') return dispatch({ t: 'responder', id: idJogo, valor: a.valor, rodada: a.rodada, qi: a.qi }); };

function codigoGuardado() {
  try { return sessionStorage.getItem(CHAVE) || localStorage.getItem(CHAVE); } catch { return null; }
}

function escolherSala(msg = '') {
  const codigo = codigoGuardado();
  app.innerHTML = topo() + `<main class="ent-wrap"><div class="ent-card escuro">
    <p class="ent-rot">Conduzir</p><h2>Preparar a sala</h2>
    <p class="ent-aviso">Só depois de abrir a sala serão gerados o código e o QR para a turma.</p>
    <button class="btn professor block" id="criar-sala" type="button">Abrir sala</button>
    ${codigo ? `<button class="btn contorno block" id="retomar-sala" type="button">Retomar a sala ${esc(codigo)}</button>` : ''}
    <p class="ent-erro" role="alert">${esc(msg)}</p>
    <a class="ent-link" href="../sala/index.html">Voltar à entrada</a></div></main>`;
  document.getElementById('criar-sala').onclick = () => abrir(null);
  const retomar = document.getElementById('retomar-sala');
  if (retomar) retomar.onclick = () => abrir(codigo);
}

async function abrir(codigo) {
  app.innerHTML = topo() + '<div class="ent-wrap"><p class="ent-aviso" role="status">' + (codigo ? 'Retomando' : 'Abrindo') + ' a sala…</p></div>';
  try {
    st = estadoInicial(); liberada = true;
    const s = codigo ? await retomarSala(codigo, aoEntrar, aoAcao) : await abrirSala(JOGO, aoEntrar, aoAcao);
    sala = s;
    if (codigo) { st = s.estado; liberada = s.liberada; }
    else { st.codigo = s.codigo; await sala.iniciar(st); }
    try { localStorage.setItem(CHAVE, s.codigo); sessionStorage.setItem(CHAVE, s.codigo); } catch { /* armazenamento indisponível */ }
    painel();
  } catch (e) { escolherSala(e.message || 'Não consegui abrir a sala. Tente de novo.'); }
}

async function copiar(valor, aviso) {
  try {
    await navigator.clipboard.writeText(valor);
    aviso.textContent = 'Copiado.';
  } catch {
    aviso.textContent = 'Não foi possível copiar automaticamente. Selecione e copie o texto abaixo.';
    const campo = document.getElementById('copia-manual');
    campo.hidden = false; campo.value = valor; campo.focus(); campo.select();
  }
}

function painel() {
  const link = new URL('../aluno/index.html?sala=' + sala.codigo, location.href).href, telaoLink = new URL('../telao/index.html?sala=' + sala.codigo, location.href).href;
  let qr = ''; try { qr = window.MosaicoQR ? window.MosaicoQR.svg(link, { rotulo: 'Código QR para entrar na sala ' + sala.codigo }) : ''; } catch {}
  app.innerHTML = topo() + `<div class="ent-wrap"><div class="ent-card escuro"><div class="pro-faixa"><div class="pro-qr">${qr}</div>
      <div><p class="ent-rot">Código da sala</p><div class="pro-cod mono">${sala.codigo}</div><p class="ent-aviso">A turma entra por este código ou pelo QR, sem cadastro.</p></div></div>
      <div class="row">
      <button class="btn sm sec" id="copiar-codigo" type="button">Copiar código</button><button class="btn sm sec" id="copiar-link" type="button">Copiar link da turma</button>
      <a class="btn contorno" href="${telaoLink}" target="_blank" rel="noopener">Abrir telão</a>
      <button class="btn sm sec" id="lib" type="button" aria-pressed="${liberada}">${liberada ? 'Entrada liberada' : 'Entrada fechada'}</button><button class="btn sm sec" id="nova">Nova sala</button><button class="btn sm sec" id="sair">Sair</button></div><p class="faint" id="copia-aviso" role="status"></p><input id="copia-manual" type="text" aria-label="Código ou link da turma para copiar" readonly hidden></div>
    <p id="estado-sala" role="alert" hidden></p><div id="prof" class="card"></div></div>`;
  const chave = () => [st.fase, st.qi, st.rotinaId, st.n, st.semente, st.ordem.length, Object.keys(st.resp[st.qi] || {}).length].join('|');
  const prof = montar(document.getElementById('prof'), () => renderProfessor(st), (a, el) => acaoProfessor(a, el, dispatch, st), chave);
  subs.add(() => prof.draw()); prof.draw(true);
  const status = document.getElementById('estado-sala');
  sala.avisos((msg) => { status.hidden = !msg; status.textContent = msg; if (!sala.ativa) document.getElementById('prof').inert = true; });
  sala.publicar(st);
  const lib = document.getElementById('lib');
  const aviso = document.getElementById('copia-aviso');
  document.getElementById('copiar-codigo').onclick = () => copiar(sala.codigo, aviso);
  document.getElementById('copiar-link').onclick = () => copiar(link, aviso);
  lib.onclick = async () => {
    lib.disabled = true;
    try { await sala.entradaLiberada(!liberada); }
    catch { aviso.textContent = 'Falha ao atualizar o acesso. Tente novamente.'; return; }
    finally { lib.disabled = false; }
    liberada = !liberada; lib.textContent = liberada ? 'Entrada liberada' : 'Entrada fechada';
    lib.setAttribute('aria-pressed', String(liberada)); lib.className = 'btn sm ' + (liberada ? 'sec' : 'warn');
  };
  const sair = async () => {
    subs.clear(); delete window.__sala;
    try { await sala.encerrar(); } catch { alert('A última atualização pode não ter sido salva.'); }
  };
  document.getElementById('nova').onclick = async () => {
    if (!confirm('Sair deste painel para preparar uma nova sala?')) return;
    await sair(); escolherSala();
  };
  document.getElementById('sair').onclick = async () => { await sair(); const b = await conectar(); await b.sair(); location.href = '../sala/index.html'; };
  window.__sala = { get st() { return st; }, dispatch, codigo: sala.codigo };
}

(async () => {
  const b = await conectar(), u = await b.usuario();
  if (u && (await b.ehMestre(u.email))) escolherSala(); else telaLogin();
})();
