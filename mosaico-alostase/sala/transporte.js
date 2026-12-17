// Sala ao vivo do Mosaico Alostase (cópia própria do transporte da Vila Ética), no mesmo desenho do Comitê de Ética: o "cérebro" do jogo roda no aparelho do professor;
// alunos e telão só leem o que ele publica e mandam pedidos. Usa o projeto Firebase do Comitê (as regras
// de salas/pub/pedidos/respostas/presenca já servem a qualquer jogo) e a lista de mestres dele.
// A chave abaixo é pública por desenho: a proteção vem do login e das regras do Firestore.
// Para testar sem rede: localStorage.setItem('SALA_FALSA', '1') troca o Firestore por um banco local entre abas.

import { FORMATO, JOGO, AVISO_VERSAO, visaoPublica, visaoIndividual, juntarVisoes } from './visoes.js?v=4';

const VERSAO_FIREBASE = '12.17.1';
const CONFIG = {
  apiKey: 'AIzaSyBRgILqLlVwm613G9F_3FhkvGN5QhhEvAw',
  authDomain: 'comite-etica-3cfdd.firebaseapp.com',
  projectId: 'comite-etica-3cfdd',
  storageBucket: 'comite-etica-3cfdd.firebasestorage.app',
  messagingSenderId: '648675086125',
  appId: '1:648675086125:web:406f431e2ee8d622c20da4'
};

export const normalizar = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
export const gerarCodigo = () => {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // sem 0/O/1/I, para ler no telão
  let s = ''; for (let i = 0; i < 5; i++) s += L[Math.floor(Math.random() * L.length)];
  return s;
};
const falsa = () => { try { return localStorage.getItem('SALA_FALSA') === '1'; } catch { return false; } };

let banco = null;

// ---------------------------------------------------------------- banco real (Firestore)
async function bancoReal() {
  const base = `https://www.gstatic.com/firebasejs/${VERSAO_FIREBASE}`;
  const [{ initializeApp }, fs, au] = await Promise.all([
    import(`${base}/firebase-app.js`), import(`${base}/firebase-firestore.js`), import(`${base}/firebase-auth.js`)
  ]);
  const app = initializeApp(CONFIG, 'sala-mosaico');
  // long polling: redes de universidade e alguns roteadores bloqueiam o canal padrão do Firestore
  const db = fs.initializeFirestore(app, { experimentalAutoDetectLongPolling: true, ignoreUndefinedProperties: true });
  const auth = au.getAuth(app);
  const ref = (caminho) => fs.doc(db, ...caminho.split('/'));
  const ehGoogle = (u) => !!(u && !u.isAnonymous && u.providerData.some((p) => p.providerId === 'google.com'));
  return {
    real: true,
    async identificar() {
      await auth.authStateReady();
      if (!auth.currentUser) await au.signInAnonymously(auth);
      return auth.currentUser.uid;
    },
    // abre a janela do Google direto no toque, sem await antes (o Safari do iPhone bloqueia a janela se houver)
    entrarGoogleNoToque() {
      if (ehGoogle(auth.currentUser)) return Promise.resolve({ uid: auth.currentUser.uid, email: auth.currentUser.email, nome: auth.currentUser.displayName });
      return au.signInWithPopup(auth, new au.GoogleAuthProvider()).then((r) => ({ uid: r.user.uid, email: r.user.email, nome: r.user.displayName }));
    },
    async usuario() { await auth.authStateReady(); const u = auth.currentUser; return ehGoogle(u) ? { uid: u.uid, email: u.email, nome: u.displayName } : null; },
    async sair() { await au.signOut(auth).catch(() => {}); },
    async ehMestre(email) {
      try {
        const s = await fs.getDoc(ref('config/mestres'));
        return (s.data()?.emails ?? []).map((e) => String(e).toLowerCase().trim()).includes(String(email || '').toLowerCase());
      } catch { return false; }
    },
    async ler(caminho) { const s = await fs.getDoc(ref(caminho)); return s.exists() ? s.data() : null; },
    async lote(itens) {
      const batch = fs.writeBatch(db);
      for (const [caminho, dados] of itens) batch.set(ref(caminho), dados);
      await batch.commit();
    },
    async gravar(caminho, dados) { await fs.setDoc(ref(caminho), dados); },
    async criar(caminho, dados) { await fs.setDoc(ref(caminho), dados); },
    async atualizar(caminho, dados) { await fs.updateDoc(ref(caminho), dados); },
    async apagar(caminho) { await fs.deleteDoc(ref(caminho)); },
    async adicionar(colecao, dados) { const r = await fs.addDoc(fs.collection(db, ...colecao.split('/')), dados); return r.id; },
    agora: () => fs.serverTimestamp(),
    ouvir(caminho, cb, erro) { return fs.onSnapshot(ref(caminho), (s) => cb(s.exists() ? s.data() : null), (e) => erro && erro(e)); },
    ouvirNovos(colecao, cb, erro) {
      return fs.onSnapshot(fs.collection(db, ...colecao.split('/')), (s) => s.docChanges().forEach((m) => { if (m.type === 'added') cb(m.doc.id, m.doc.data()); }), (e) => erro && erro(e));
    }
  };
}

// ---------------------------------------------------------------- banco de teste (localStorage entre abas)
function bancoFalso() {
  const P = 'SF:';
  const ler = (k) => { try { return JSON.parse(localStorage.getItem(P + k)); } catch { return null; } };
  const gravarLocal = (k, v) => localStorage.setItem(P + k, JSON.stringify(v));
  const ouvintes = [];
  const quem = (() => { let u = sessionStorage.getItem('SF_UID'); if (!u) { u = 'u' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('SF_UID', u); } return u; })();
  setInterval(() => ouvintes.forEach((f) => f()), 120);
  return {
    real: false,
    async identificar() { return quem; },
    async entrarGoogleNoToque() { sessionStorage.setItem('SF_PROF', '1'); return { uid: quem, email: 'prof@teste', nome: 'Professor de teste' }; },
    async usuario() { return sessionStorage.getItem('SF_PROF') ? { uid: quem, email: 'prof@teste', nome: 'Professor de teste' } : null; },
    async sair() { sessionStorage.removeItem('SF_PROF'); },
    async ehMestre() { return true; },
    async ler(c) { return ler(c); },
    async lote(itens) { for (const [c, d] of itens) gravarLocal(c, d); },
    async gravar(c, d) { gravarLocal(c, d); },
    async criar(c, d) { gravarLocal(c, d); },
    async atualizar(c, d) { gravarLocal(c, { ...(ler(c) || {}), ...d }); },
    async apagar(c) { localStorage.removeItem(P + c); },
    async adicionar(col, d) { const id = Math.random().toString(36).slice(2, 12); gravarLocal(col + '/' + id, d); return id; },
    agora: () => Date.now(),
    ouvir(c, cb) { let ult; const f = () => { const t = localStorage.getItem(P + c); if (t !== ult) { ult = t; cb(t ? JSON.parse(t) : null); } }; ouvintes.push(f); f(); return () => { const i = ouvintes.indexOf(f); if (i >= 0) ouvintes.splice(i, 1); }; },
    ouvirNovos(col, cb) {
      const vistos = new Set();
      const f = () => { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(P + col + '/')) { const id = k.slice((P + col + '/').length); if (!vistos.has(id)) { vistos.add(id); cb(id, JSON.parse(localStorage.getItem(k))); } } } };
      ouvintes.push(f); f(); return () => { const i = ouvintes.indexOf(f); if (i >= 0) ouvintes.splice(i, 1); };
    }
  };
}

export async function conectar() {
  if (!banco) banco = falsa() ? bancoFalso() : await bancoReal();
  return banco;
}

// ---------------------------------------------------------------- professor (anfitrião)
const PUB_MIN_MS = 250;

const infoSala = (liberada) => JSON.stringify({ jogo: JOGO, formato: FORMATO, liberada });

export async function abrirSala(jogo, aoEntrar, aoAcao) {
  if (jogo !== JOGO) throw new Error('Jogo incompatível.');
  const b = await conectar(), uid = await b.identificar();
  let codigo = null;
  for (let i = 0; i < 8; i++) { const c = gerarCodigo(); if (!(await b.ler('salas/' + c))) { codigo = c; break; } }
  if (!codigo) throw new Error('Não consegui um código livre. Tente de novo.');
  await b.criar('salas/' + codigo, { dono: uid, jogo, info: infoSala(true), criadaEm: b.agora() });
  return ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, []);
}

export async function retomarSala(codigo, aoEntrar, aoAcao) {
  if (!/^[A-Z0-9]{5}$/.test(codigo)) throw new Error('Código inválido.');
  const b = await conectar(), uid = await b.identificar();
  const s = await b.ler('salas/' + codigo);
  if (!s || s.dono !== uid || s.jogo !== JOGO) throw new Error('Esta sala não é sua ou já não existe.');
  const info = JSON.parse(s.info || '{}'), liberada = info.liberada !== false;
  const memoria = await b.ler(`salas/${codigo}/kv/alostase`);
  let estado, mapa;
  if (memoria?.j) {
    ({ estado, mapa } = JSON.parse(memoria.j));
  } else if (info.formato !== FORMATO) {
    // Na versão antiga só o navegador do professor tinha os vínculos de acesso.
    estado = JSON.parse(localStorage.getItem('alostase-prof-sala:' + codigo) || 'null');
    mapa = JSON.parse(localStorage.getItem('SALA-MAPA-' + codigo) || '[]');
    if (estado) estado.rodada = 1;
  }
  if (!estado || estado.codigo !== codigo || !Array.isArray(mapa) || mapa.length !== estado.ordem.length ||
      new Set(mapa.map(([u]) => u)).size !== mapa.length || new Set(mapa.map(([, i]) => i)).size !== mapa.length ||
      mapa.some(([u, i]) => !u || !Object.hasOwn(estado.alunos, i))) {
    throw new Error('Não encontrei o registro completo. Retome no aparelho original do professor ou abra uma sala nova.');
  }
  const sala = ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, mapa);
  try {
    await sala.iniciar(estado);
    if (info.formato !== FORMATO) {
      await sala.entradaLiberada(liberada);
      try {
        localStorage.removeItem('alostase-prof-sala:' + codigo);
        localStorage.removeItem('SALA-MAPA-' + codigo);
        localStorage.removeItem('alostase-prof-sala:lib:' + codigo);
      } catch {}
    }
  } catch (e) { sala.parar(); throw e; }
  return { ...sala, estado, liberada };
}

function ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, vinculos) {
  const mapa = new Map(vinculos);
  const prefixo = `salas/${codigo}`;
  let ultimo = new Map(), ultimoEm = 0, timer = 0, pendente = null, ouvindo = null, fechada = false;
  let enviando = Promise.resolve(), avisar = () => {}, recente = null;
  async function receber(id, p) {
    if (fechada || !p?.uid) return;
    try {
      const j = JSON.parse(p.j || '{}');
      // O UID vem do pedido autenticado. O aparelho não escolhe a ficha.
      const aluno = mapa.get(p.uid);
      if (p.tipo === 'entrar') {
        const r = j.formato !== FORMATO ? { erro: 'Recarregue o jogo para usar a versão atual.' } :
          aoEntrar(String(j.nome || '').trim().slice(0, 24), p.uid, aluno);
        if (r?.ok) mapa.set(p.uid, r.id);
        await b.gravar(`${prefixo}/respostas/${id}`, {
          uid: p.uid, ok: !!r?.ok, erro: r?.erro || '', j: JSON.stringify(r?.ok ? { id: r.id } : {})
        });
      } else if (aluno && p.tipo === 'aluno' && j.formato === FORMATO) {
        const a = j.a;
        if (a?.t === 'responder' && Number.isInteger(a.rodada) && Number.isInteger(a.qi) && Number.isFinite(a.valor)) {
          aoAcao({ t: 'responder', rodada: a.rodada, qi: a.qi, valor: a.valor }, aluno);
        }
      }
    } catch { avisar('Um pedido não pôde ser processado. Peça para a pessoa reenviar.'); }
    finally { b.apagar(`${prefixo}/pedidos/${id}`).catch(() => {}); }
  }

  // O mesmo lote troca a visão pública, salva a memória do professor e sincroniza apenas
  // as visões pessoais alteradas. A memória /kv é legível exclusivamente pelo dono da sala.
  async function sincronizar(st) {
    const itens = [], prox = new Map();
    const incluir = (sufixo, corpo, uidAluno) => {
      const j = JSON.stringify(corpo);
      prox.set(sufixo, j);
      if (ultimo.get(sufixo) !== j) itens.push([`${prefixo}/${sufixo}`, { j, em: b.agora(), ...(uidAluno ? { uid: uidAluno } : {}) }]);
    };
    incluir('pub/estado', visaoPublica(st));
    const ativos = [...mapa].filter(([, i]) => Object.hasOwn(st.alunos, i));
    incluir('kv/alostase', { estado: st, mapa: ativos });
    for (const [u, i] of ativos) {
      const vista = visaoIndividual(st, i);
      if (vista) incluir('visoes/alostase-' + u, vista, u);
    }
    if (itens.length) await b.lote(itens);
    ultimo = prox;
    avisar('');
  }
  function agendar() {
    if (timer || fechada) return;
    const atraso = Math.max(0, PUB_MIN_MS - (Date.now() - ultimoEm));
    timer = setTimeout(() => gravar().catch(() => {}), atraso);
  }
  function gravar() {
    clearTimeout(timer); timer = 0;
    if (!pendente) return enviando;
    const st = pendente;
    pendente = null; ultimoEm = Date.now();
    enviando = enviando.catch(() => {}).then(() => sincronizar(st)).catch((e) => {
      avisar('A atualização da sala falhou. Verifique a conexão antes de avançar.');
      if (recente === st && !pendente && !fechada) {
        pendente = st; clearTimeout(timer);
        timer = setTimeout(() => { timer = 0; agendar(); }, 3000);
      }
      throw e;
    });
    return enviando;
  }
  function parar() { fechada = true; ouvindo?.(); clearTimeout(timer); timer = 0; }
  return {
    codigo, uid, parar,
    avisos(fn) { avisar = fn; },
    async iniciar(st) { await sincronizar(st); },
    publicar(estado) {
      if (fechada) return;
      recente = pendente = estado;
      if (!ouvindo) {
        ouvindo = () => {};
        ouvindo = b.ouvirNovos(`${prefixo}/pedidos`, receber, () => avisar('A sala perdeu a conexão. Retome a sala.'));
      }
      agendar();
    },
    entradaLiberada(sim) { return b.atualizar(prefixo, { info: infoSala(sim) }); },
    ouvirTelao(cb) { return b.ouvir(`${prefixo}/presenca/telao`, cb); },
    async encerrar() { parar(); await gravar(); }
  };
}

// ---------------------------------------------------------------- telão e aluno
export async function lerSala(codigo) {
  const b = await conectar(); await b.identificar();
  const s = await b.ler('salas/' + codigo);
  if (!s || s.jogo !== JOGO) return null;
  let info = {}; try { info = JSON.parse(s.info || '{}'); } catch {}
  return { jogo: JOGO, liberada: info.liberada !== false, compativel: info.formato === FORMATO };
}

export async function ouvirEstado(codigo, cb, erro) {
  const b = await conectar(); await b.identificar();
  return b.ouvir(`salas/${codigo}/pub/estado`, (d) => {
    if (!d?.j) return;
    let sala;
    try { sala = JSON.parse(d.j); } catch { erro?.(new Error(AVISO_VERSAO)); return; }
    if (sala?.formato !== FORMATO || sala.alunos || sala.resp || sala.ordem) { erro?.(new Error(AVISO_VERSAO)); return; }
    cb(sala);
  }, erro);
}

export async function ouvirAluno(codigo, id, cb, erro) {
  const b = await conectar(), uid = await b.identificar();
  let sala, eu;
  const juntar = () => {
    if (!sala || !eu) return;
    const meu = juntarVisoes(sala, eu, id);
    if (meu) cb(meu);
  };
  const offEu = b.ouvir(`salas/${codigo}/visoes/alostase-${uid}`, (d) => {
    if (!d) return;
    try { eu = d.uid === uid && JSON.parse(d.j); } catch { eu = null; }
    if (!eu || eu.id !== id || eu.formato !== FORMATO) { erro?.(new Error('Entre novamente na sala.')); return; }
    juntar();
  }, erro);
  const offTurma = await ouvirEstado(codigo, (v) => { sala = v; juntar(); }, erro);
  return () => { offEu?.(); offTurma?.(); };
}

export async function marcarPresencaTelao(codigo) {
  const b = await conectar(); await b.identificar();
  const f = () => b.gravar(`salas/${codigo}/presenca/telao`, { em: b.agora() }).catch(() => {});
  f(); return setInterval(f, 10000);
}

export async function entrarNaSala(codigo, nome) {
  const b = await conectar(); const uid = await b.identificar();
  const info = await lerSala(codigo);
  if (!info) throw new Error('Sala não encontrada. Confira o código.');
  if (!info.compativel) throw new Error(AVISO_VERSAO);
  const id = await b.adicionar(`salas/${codigo}/pedidos`, { uid, tipo: 'entrar', j: JSON.stringify({ nome, formato: FORMATO }), em: b.agora() });
  return new Promise((resolve, reject) => {
    const fim = Date.now() + 25000;
    let acabou = false, off = null, t = 0;
    const encerra = () => { acabou = true; clearInterval(t); if (off) { off(); off = null; } };
    off = b.ouvir(`salas/${codigo}/respostas/${id}`, (r) => {
      if (!r || r.uid !== uid || acabou) { return; }
      encerra();
      if (!r.ok) reject(new Error(r.erro || 'Não foi possível entrar.')); else resolve(JSON.parse(r.j).id);
    }, () => { if (!acabou) { encerra(); reject(new Error('Sem conexão. Tente de novo.')); } });
    if (acabou && off) { off(); off = null; }      // a resposta já estava lá quando o ouvinte foi ligado
    t = setInterval(() => { if (!acabou && Date.now() > fim) { encerra(); reject(new Error('O professor não respondeu ainda (a tela dele pode estar fechada). Tente de novo.')); } }, 1000);
    if (acabou) clearInterval(t);
  });
}

export async function enviarAcao(codigo, a) {
  const b = await conectar(); const uid = await b.identificar();
  await b.adicionar(`salas/${codigo}/pedidos`, { uid, tipo: 'aluno', j: JSON.stringify({ formato: FORMATO, a: { t: 'responder', rodada: a.rodada, qi: a.qi, valor: a.valor } }), em: b.agora() });
}

export { conectar as banco };

