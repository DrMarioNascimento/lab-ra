import { criarColecoes } from './colecoes.js'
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
  const ehGoogle = (u) => !!(u && !u.isAnonymous && u.providerData.some((p) => p.providerId === 'google.com'));
  const limpeza = criarColecoes(fs, db, 'salas-alostase', d => d.jogo === JOGO)
  const ref = limpeza.ref
  return {
    real: true,
    acompanhar: limpeza.acompanhar,
    async identificar(codigo) {
      await auth.authStateReady();
      if (!auth.currentUser) await au.signInAnonymously(auth);
      await limpeza.preparar(codigo)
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
        const s = await fs.getDocFromServer(ref('config/mestres'));
        const autorizado = (s.data()?.emails ?? []).map((e) => String(e).toLowerCase().trim()).includes(String(email || '').toLowerCase())
        if (autorizado) await limpeza.executar(auth.currentUser?.uid)
        return autorizado;
      } catch { return false; }
    },
    ler: limpeza.ler,
    // Compara a sessão dentro da mesma transação que confirma os pedidos.
    confirmar(chave, validar, itens, retirar, acesso) {
      return fs.runTransaction(db, async tx => {
        validar((await tx.get(ref(chave))).data());
        for (const [c, d] of itens) tx.set(ref(c), d);
        for (const c of retirar) tx.delete(ref(c));
        const sala = chave.split('/').slice(0, 2).join('/');
        tx.update(ref(sala), { ...(acesso?.[1] ?? {}), atividadeEm: fs.serverTimestamp() });
      });
    },
    async fila(col) {
      const s = await fs.getDocsFromServer(limpeza.colecao(col));
      return s.docs.map(d => [d.id, d.data()]);
    },
    async gravar(caminho, dados) { await fs.setDoc(ref(caminho), dados); },
    async criar(caminho, dados) {
      await fs.runTransaction(db, async tx => {
        if ((await tx.get(ref(caminho))).exists()) throw new Error('Código ocupado. Tente de novo.');
        tx.set(ref(caminho), dados);
      });
    },
    async atualizar(caminho, dados) { await fs.updateDoc(ref(caminho), dados); },
    async apagar(caminho) { await fs.deleteDoc(ref(caminho)); },
    async adicionar(colecao, dados) { const r = await fs.addDoc(limpeza.colecao(colecao), dados); return r.id; },
    agora: () => fs.serverTimestamp(),
    ouvir(caminho, cb, erro) { return fs.onSnapshot(ref(caminho), (s) => cb(s.exists() ? s.data() : null), (e) => erro && erro(e)); },
    ouvirNovos(colecao, cb, erro) {
      // Descartar imagens de cache. Após uma retomada podem conter pedidos já encerrados.
      let inicial = true;
      return fs.onSnapshot(limpeza.colecao(colecao), { includeMetadataChanges: true }, (s) => {
        if (s.metadata.fromCache) return;
        if (inicial) s.docs.forEach(d => cb(d.id, d.data()));
        else s.docChanges().forEach(m => { if (m.type === 'added') cb(m.doc.id, m.doc.data()); });
        inicial = false;
      }, (e) => erro && erro(e));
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
    async confirmar(chave, validar, itens, retirar, acesso) {
      validar(ler(chave));
      for (const [c, d] of itens) gravarLocal(c, d);
      for (const c of retirar) localStorage.removeItem(P + c);
      if (acesso) gravarLocal(acesso[0], { ...ler(acesso[0]), ...acesso[1] });
    },
    async fila(col) {
      const prefixo = P + col + '/';
      return Object.keys(localStorage).filter(k => k.startsWith(prefixo))
        .map(k => [k.slice(prefixo.length), ler(k.slice(P.length))]);
    },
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
  await b.criar('salas/' + codigo, { dono: uid, jogo, info: infoSala(true), criadaEm: b.agora(), atividadeEm: b.agora() });
  return ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, []);
}

export async function retomarSala(codigo, aoEntrar, aoAcao) {
  if (!/^[A-Z0-9]{5}$/.test(codigo)) throw new Error('Código inválido.');
  const b = await conectar(), uid = await b.identificar();
  const s = await b.ler('salas/' + codigo);
  if (!s || s.limpandoEm || s.dono !== uid || s.jogo !== JOGO) throw new Error('Esta sala não é sua ou já não existe.');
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
  const sala = ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, mapa, memoria);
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
  return Object.assign(sala, { estado, liberada });
}

function ligarAnfitriao(b, codigo, uid, aoEntrar, aoAcao, vinculos, memoria) {
  const mapa = new Map(vinculos), prefixo = `salas/${codigo}`, chave = prefixo + '/kv/alostase';
  const sessao = crypto.randomUUID();
  const revisoes = new Map(memoria?.j ? JSON.parse(memoria.j).revisoes || [] : []);
  const fila = new Map(), vistos = new Set();
  let ultimo = new Map(), ultimoEm = 0, timer = 0, recente, ouvindo, fechada = false;
  let enviando = Promise.resolve(), avisar = () => {}, versao = 0, salva = -1;
  const pararPulso = b.acompanhar?.(codigo, uid);
  function parar() { pararPulso?.(); fechada = true; ouvindo?.(); clearTimeout(timer); timer = 0; }
  function validar(atual) {
    if (atual?.sessao !== sessao) throw new Error('sessao-substituida');
  }
  function falhou(e) {
    if (e.message === 'sessao-substituida') {
      parar();
      avisar('Outra janela retomou a sala. Este painel está inativo.');
    } else if (!fechada) {
      avisar('Gravação pendente. Confira a conexão antes de avançar.');
      agendar(3000);
    }
    throw e;
  }
  function receber(id, p) {
    if (fechada || vistos.has(id) || fila.has(id)) return;
    fila.set(id, p);
    agendar();
  }

  // Um lote conserva os mesmos recibos e revisões mesmo se a conexão cair.
  // Alterações durante a gravação ficam para o próximo lote.
  const processados = new Map();
  function processar(id, p) {
    let j = {};
    try { j = JSON.parse(p?.j || '{}') || {}; } catch {}
    const aluno = mapa.get(p?.uid);
    let r = { erro: 'Pedido inválido ou fora da etapa.' };
    if (p?.uid && p.tipo === 'entrar') {
      r = j.formato !== FORMATO ? { erro: 'Recarregue o jogo para usar a versão atual.' } :
        aoEntrar(String(j.nome || '').trim().slice(0, 24), p.uid, aluno);
      if (r.ok) mapa.set(p.uid, r.id);
    } else if (aluno && p.tipo === 'aluno' && j.formato === FORMATO) {
      const a = j.a;
      if (a?.t === 'responder' && Number.isInteger(a.rodada) && Number.isInteger(a.qi) && Number.isFinite(a.valor)) {
        const anterior = revisoes.get(aluno);
        const rev = Number.isSafeInteger(a.revisao) && a.revisao > 0 ? a.revisao : 0;
        // Clientes antigos, sem revisão, não podem sobrescrever uma correção numerada.
        if (anterior?.rodada === a.rodada && anterior.qi === a.qi && anterior.rev && rev <= anterior.rev) {
          r = { erro: 'Já há uma revisão mais recente.' };
        } else if (aoAcao({ t: 'responder', rodada: a.rodada, qi: a.qi, valor: a.valor }, aluno)) {
          revisoes.set(aluno, { rodada: a.rodada, qi: a.qi, rev });
          r = { ok: true };
        }
      }
    }
    processados.set(id, { uid: p.uid, ok: !!r.ok, erro: r.erro || '', j: JSON.stringify(r.id ? { id: r.id } : {}) });
  }

  async function sincronizar(inicial = false) {
    if (!inicial) {
      for (const [id,p] of fila) {
        if (processados.size >= 100) break;
        if (!processados.has(id)) processar(id,p);
      }
    }
    if (!inicial && !processados.size && salva === versao) return;
    const st = recente, v = versao, itens = [], prox = new Map(), retirar = [];
    const incluir = (sufixo, corpo, uidAluno) => {
      const j = JSON.stringify(corpo);
      prox.set(sufixo, j);
      if (ultimo.get(sufixo) !== j) itens.push([`${prefixo}/${sufixo}`, { j, em: b.agora(),
        ...(uidAluno ? { uid: uidAluno } : {}), ...(sufixo === 'kv/alostase' ? { sessao } : {}) }]);
    };
    incluir('pub/estado', visaoPublica(st));
    const ativos = [...mapa].filter(([, i]) => Object.hasOwn(st.alunos, i));
    incluir('kv/alostase', { estado: st, mapa: ativos, revisoes: [...revisoes] });
    for (const [u, i] of ativos) {
      const vista = visaoIndividual(st, i);
      if (vista) incluir('visoes/alostase-' + u, vista, u);
    }
    for (const [id, r] of processados) {
      itens.push([prefixo + '/respostas/' + id, r]);
      retirar.push(prefixo + '/pedidos/' + id);
    }
    if (itens.length) await b.confirmar(chave, inicial ? atual => {
      // O estado pode ter mudado entre a leitura e a tomada do painel.
      if (atual?.j !== memoria?.j || atual?.sessao !== memoria?.sessao)
        throw new Error('A sala mudou. Tente retomá-la novamente.');
    } : validar, itens, retirar);
    for (const id of processados.keys()) { fila.delete(id); vistos.add(id); }
    processados.clear();
    ultimo = prox; salva = v;
    avisar('');
    if (fila.size || salva !== versao) agendar();
  }
  function agendar(espera) {
    if (timer || fechada) return;
    timer = setTimeout(() => gravar().catch(() => {}), espera ?? Math.max(0, PUB_MIN_MS - (Date.now() - ultimoEm)));
  }
  function gravar() {
    clearTimeout(timer); timer = 0; ultimoEm = Date.now();
    enviando = enviando.catch(() => {}).then(() => {
      if (fechada) throw new Error('Painel inativo.');
      return sincronizar();
    }).catch(falhou);
    return enviando;
  }
  return {
    codigo, uid, parar, gravar,
    get ativa() { return !fechada; },
    avisos(fn) { avisar = fn; },
    async iniciar(st) { recente = st; await sincronizar(true); },
    publicar(estado) {
      if (fechada) return;
      recente = estado; versao++;
      if (!ouvindo) {
        ouvindo = () => {};
        ouvindo = b.ouvirNovos(prefixo + '/pedidos', receber, () => avisar('A sala perdeu a conexão. Retome a sala.'));
      }
      agendar();
    },
    async conferirFila() {
      const pedidos = await b.fila(prefixo + '/pedidos');
      for (const [id,p] of pedidos) receber(id,p);
      do { await gravar(); } while (fila.size);
    },
    entradaLiberada(sim) {
      if (fechada) return Promise.reject(new Error('Painel inativo.'));
      return b.confirmar(chave, validar, [], [], [prefixo, { info: infoSala(sim) }]).catch(falhou);
    },
    ouvirTelao(cb) { return b.ouvir(`${prefixo}/presenca/telao`, cb); },
    async encerrar() { ouvindo?.(); try { do { await gravar(); } while (fila.size); } finally { parar(); } }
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
  const b = await conectar(); await b.identificar(codigo);
  return b.ouvir(`salas/${codigo}/pub/estado`, (d) => {
    if (!d?.j) return;
    let sala;
    try { sala = JSON.parse(d.j); } catch { erro?.(new Error(AVISO_VERSAO)); return; }
    if (sala?.formato !== FORMATO || sala.alunos || sala.resp || sala.ordem) { erro?.(new Error(AVISO_VERSAO)); return; }
    cb(sala);
  }, erro);
}

export async function ouvirAluno(codigo, id, cb, erro) {
  const b = await conectar(), uid = await b.identificar(codigo);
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
  const b = await conectar(); await b.identificar(codigo);
  const f = () => b.gravar(`salas/${codigo}/presenca/telao`, { em: b.agora() }).catch(() => {});
  f(); return setInterval(f, 10000);
}

export async function entrarNaSala(codigo, nome) {
  const b = await conectar(); const uid = await b.identificar(codigo);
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

const revisoesLocais = new Map();
export async function enviarAcao(codigo, a) {
  const b = await conectar(); const uid = await b.identificar(codigo);
  const chave = `alostase-revisao:${codigo}:${uid}`;
  let revisao = (revisoesLocais.get(chave) || 0) + 1;
  try {
    const anterior = Number(localStorage.getItem(chave));
    if (Number.isSafeInteger(anterior)) revisao = Math.max(revisao, anterior + 1);
    localStorage.setItem(chave, String(revisao));
  } catch {}
  revisoesLocais.set(chave, revisao);
  await b.adicionar(`salas/${codigo}/pedidos`, { uid, tipo: 'aluno', j: JSON.stringify({ formato: FORMATO, a: { t: 'responder', revisao, rodada: a.rodada, qi: a.qi, valor: a.valor } }), em: b.agora() });
}

export { conectar as banco };

