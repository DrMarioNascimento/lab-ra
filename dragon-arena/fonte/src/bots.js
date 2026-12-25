// Personagens virtuais. Personalidade orienta a escolha; nível orienta a execução (reação e erro de mira).
// Enxergam só o que está à vista, usam o mesmo movimento, alcance e recarga de qualquer participante.
import * as THREE from 'three';
import { C, NIVEIS } from './config.js';

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const ang = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export class Cerebro {
  constructor(m, c) { this.m = m; this.c = c; this.nav = m.world.nav; this.visitou = new Set(); this.reinicia(); }
  reinicia() { this.meta = null; this.cam = null; this.ic = 0; this.tDec = 0; this.tPerc = 0; this.ini = null; this.tReage = 0; this.ey = 0; this.ep = 0; this.ordem = null; this.tPreso = 0; this.ultAndou = this.c.andou; this.tCam = 0; this.lado = this.m.rand() < 0.5 ? 1 : -1; this.tLado = 0; this.quedasRec = []; this.tSair = null; this.espalha = this.m.rand(); this.tMira = 0; this.avanca = false; this.tHesita = 0; }
  nivel() { return this.c.sim || NIVEIS[this.c.nivel]; }
  recebeOrdem(de, ordem, pos) {
    const c = this.c; if (c.estado !== 'ativo') return;
    let resp = 'Entendido'; if (c.carrega) resp = 'Estou transportando'; else if (c.inter && c.inter.t > 0.2) resp = 'Preciso terminar aqui primeiro';
    else this.ordem = { tipo: ordem, de: de.id, pos: pos.clone(), ate: this.m.t + 14 };
    this.m.emite({ t: 'resposta', id: c.id, texto: resp, ordem }); this.tDec = 0;
  }
  // ---------- percepção: só o que está visível no cone, ou quem acabou de me acertar
  percebe() {
    const m = this.m, c = this.c; if (m.o.modo === 'treino') { this.ini = null; return; } // alvo de treino só anda
    const olho = m.olho(c, _a); const frente = m.direcao(c.yaw, 0, _b); let melhor = null, bd = 1e9;
    for (const e of m.ch) {
      if (e.time === c.time || e.estado !== 'ativo') continue; const d = d2(c.pos, e.pos); if (d > 26) continue;
      _c.set(e.pos.x - c.pos.x, 0, e.pos.z - c.pos.z).normalize(); const noCone = _c.dot(frente) > 0.42 || d < 4.5 || (c.ultPor === e.id && m.t - c.ultDano < 1.5);
      if (!noCone) continue; if (!m.world.ve(olho, m.peito(e, _c))) continue;
      if (d < bd) { bd = d; melhor = e; }
    }
    if (melhor !== this.ini) { this.ini = melhor; if (melhor) { this.tReage = this.nivel().reacao * (0.85 + m.rand() * 0.3); this.sorteiaErro(); } }
    if (melhor) this.visto = { pos: melhor.pos.clone(), t: m.t, id: melhor.id };
  }
  sorteiaErro() { const e = this.nivel().erro * Math.PI / 180; this.ey = (this.m.rand() * 2 - 1) * e; this.ep = (this.m.rand() * 2 - 1) * e * 0.5; }

  vaiPara(no, extra = {}) { if (no < 0) return; if (!this.meta || this.meta.no !== no) { this.meta = Object.assign({ no }, extra); this.cam = null; } else Object.assign(this.meta, extra); }
  noDe(p) { return this.nav.nearest(p.x, p.y, p.z, 4); }
  dist(no) { return this.c.no >= 0 && no >= 0 ? this.m.mapa.distancia(this.c.no, no) : 1e9; }
  aleatorioPerto(no, raio) { // um nó qualquer a até "raio" metros de caminhada
    const f = this.m.mapa.campo(no); const nav = this.nav; let escolhido = no;
    for (let k = 0; k < 14; k++) { const j = Math.floor(this.m.rand() * nav.n); if (f[j] < raio && Math.abs(nav.y(j) - nav.y(no)) < 1.2) { escolhido = j; break; } }
    return escolhido;
  }

  pensa(dt) {
    const m = this.m, c = this.c, cmd = c.cmd; cmd.tiro = false; cmd.interagir = false;
    if (c.estado !== 'ativo') { cmd.mx = cmd.mz = 0; this.ini = null; if (this.eraAtivo) { this.eraAtivo = false; this.quedasRec.push(m.t); this.meta = null; this.cam = null; } return; }
    if (!this.eraAtivo) { this.eraAtivo = true; this.voltou = m.t; this.meta = null; this.cam = null; this.tDec = 0; c.no = this.noDe(c.pos); cmd.yaw = c.yaw; cmd.pitch = 0; }
    if (m.fase === 'jogo' || m.fase === 'preparo') { this.tPerc -= dt; if (this.tPerc <= 0) { this.tPerc = 0.1; c.no = this.noDe(c.pos); this.percebe(); } }
    if (c.parado) { cmd.mx = cmd.mz = 0; return; }
    const sim = c.sim;
    if (sim && sim.estrategia === 'parado') { cmd.mx = cmd.mz = 0; return; }
    if (sim && this.tHesita > 0) { this.tHesita -= dt; cmd.mx = cmd.mz = 0; this.mira(dt); return; }
    this.tDec -= dt; if (this.tDec <= 0) { this.tDec = 0.45 + m.rand() * 0.2; if (sim && m.rand() < (sim.hesita || 0)) this.tHesita = 0.7 + m.rand() * 0.8; this.decide(); }
    this.anda(dt); this.mira(dt);
  }

  // ---------- decisão por missão
  decide() {
    const m = this.m, c = this.c; if (this.ordem && m.t > this.ordem.ate) this.ordem = null;
    if (m.o.modo === 'treino') { if (!this.meta || this.chegou()) this.vaiPara(this.aleatorioPerto(this.casa ?? (this.casa = this.noDe(c.pos)), 5)); return; }
    if (this.ordem && !c.carrega) {
      const o = this.ordem, h = m.ch[o.de];
      if (o.tipo === 'aguarde') { this.meta = { no: c.no, parado: true }; return; }
      if (o.tipo === 'acompanhe' || o.tipo === 'reagrupar' || o.tipo === 'ajuda' || o.tipo === 'proteja') { if (h.estado === 'ativo' || h.estado === 'caido') { const alvo = this.noDe(h.pos); if (d2(c.pos, h.pos) > (o.tipo === 'proteja' ? 3.5 : 2.2)) this.vaiPara(alvo, { ordem: true }); else this.meta = { no: c.no, parado: true }; if (h.estado === 'caido' && d2(c.pos, h.pos) < 1.4) this.meta.inter = true; return; } }
      if (o.tipo === 'investigue') { const alvo = this.noDe(o.pos); if (this.dist(alvo) > 1.5) { this.vaiPara(alvo, { ordem: true }); return; } this.ordem = null; }
    }
    if (c.sim && c.sim.estrategia === 'cacador') { // só caça: vai atrás de quem viu por último ou ronda a casa, sem ligar para a missão
      if (this.visto && m.t - this.visto.t < 6) this.vaiPara(this.noDe(this.visto.pos), { caca: true }); else if (!this.meta || this.chegou(1)) { const S = m.mapa.setores; const s2 = S[Math.floor(m.rand() * S.length)]; this.vaiPara(s2.nos[Math.floor(m.rand() * s2.nos.length)], { caca: true }); } return; }
    if (m.o.modo === 'dominio') this.decideDominio(); else if (m.o.modo === 'zero') this.decideZero(); else this.decideResgate();
  }
  chegou(r = 0.7) { return !this.meta || (this.c.no >= 0 && this.dist(this.meta.no) < r); }

  decideDominio() {
    const m = this.m, c = this.c, md = m.modo, S = m.mapa.setores; const p = c.perfil;
    this.quedasRec = this.quedasRec.filter((t) => m.t - t < 60);
    const companhia = p === 'ousado' && this.quedasRec.length >= 3 && m.t - this.voltou < 15; // gatilho do GDD
    const atras = md.projetado(c.time) < md.projetado(1 - c.time) && md.resta < 30;
    const atual = this.meta && this.meta.setor;
    // fica no setor enquanto estiver conquistando ou disputando
    if (atual != null && atual >= 0) { const s = md.s[atual]; const meu = s.dono === c.time; if ((!meu || s.n[1 - c.time] > 0) && c.setor === atual) { if (this.chegou(0.8) || !this.cam) this.vaiPara(S[atual].nos[Math.floor(m.rand() * S[atual].nos.length)], { setor: atual }); return; } }
    let lista = [];
    S.forEach((s, i) => {
      const e = md.s[i]; const ini = e.n[1 - c.time], ali = e.n[c.time] - (c.setor === i ? 1 : 0); const dist = this.dist(s.centro);
      let f = e.dono === c.time ? (ini > 0 ? 1.1 : 0.04) : (e.dono < 0 ? 1.0 : 1.15);
      let v = s.peso * f / (dist + 7);
      const indo = m.cerebros.filter((b) => b && b !== this && b.c.time === c.time && b.c.estado === 'ativo' && b.meta && b.meta.setor === i).length;
      if (p === 'ousado' && (ini > 0 || e.dono === 1 - c.time)) v *= 1.4;
      if (p === 'cauteloso') v *= ini > ali + 1 ? 0.5 : (e.dono < 0 ? 1.25 : 1);
      if (p === 'cooperativo') v *= (ali > 0 || indo > 0) ? 1.5 : 1; else v *= indo > 0 ? 0.7 : 1; // espalha, salvo o cooperativo
      if (p === 'competitivo') v *= atras ? (e.dono === 1 - c.time ? 1.8 : 1) : (ini > 0 ? 1.6 : 1);
      if (p === 'estrategista') { v *= Math.sqrt(s.peso / 10); if (dist / C.SPEED + 5 > md.resta) v *= 0.2; }
      if (p === 'explorador' && !this.visitou.has(i)) v *= 1.35;
      if (p === 'protetor' && (ali > 0 || indo > 0)) v *= 1.8;
      if (companhia && (ali > 0 || indo > 0)) v *= 2;
      lista.push([v, i]);
    });
    lista.sort((a, b) => b[0] - a[0]);
    let esc = lista[0][1]; if (p === 'imprevisivel' && lista.length > 2 && lista[1][0] > lista[0][0] * 0.6) esc = lista[Math.floor(m.rand() * 2)][1];
    this.visitou.add(esc); const nos = S[esc].nos; this.vaiPara(nos[Math.floor(m.rand() * nos.length)], { setor: esc });
  }

  decideZero() {
    const m = this.m, c = this.c, z = m.modo, A = z.ativa(), nav = this.nav; const p = c.perfil;
    const portalPerto = () => { let b = null, bd = 1e9; for (const q of m.mapa.portais) { const d = this.dist(q.no); if (d < bd) { bd = d; b = q; } } return [b, bd]; };
    if (c.time === A) {
      if (m.fase === 'preparo') {
        // vai até uma base permitida; se ninguém ativar a tempo, este personagem ativa
        if (this.baseEsc === undefined || !z.bases.includes(this.baseEsc)) { const ord = z.bases.slice().sort((a, b) => this.dist(m.mapa.zero[a].no) - this.dist(m.mapa.zero[b].no)); const cabe = ord.filter((b) => this.dist(m.mapa.zero[b].no) / C.SPEED < 15); const op = cabe.length ? cabe : ord.slice(0, 1); this.baseEsc = op[Math.min(op.length - 1, Math.floor(this.espalha * Math.min(3, op.length)))]; }
        const b = m.mapa.zero[this.baseEsc]; const humanoNoTime = m.humano && m.humano.time === A && m.humano.estado === 'ativo';
        const primeiro = !m.cerebros.some((o) => o && o !== this && o.c.time === A && o.c.estado === 'ativo' && o.c.id < c.id);
        if (this.dist(b.no) > 0.9) this.vaiPara(b.no, {}); else { this.meta = { no: c.no, parado: true }; if ((!humanoNoTime && primeiro) || z.prep < 9 || !c.bot) this.meta.inter = true; }
        if (!humanoNoTime && !primeiro) { const lider = m.cerebros.find((o) => o && o.c.time === A && o.c.estado === 'ativo'); if (lider && lider.baseEsc !== undefined) this.baseEsc = lider.baseEsc; }
        return;
      }
      // depois de ativar: defender e decidir quando sair
      const [pt, dp] = portalPerto(); const margem = { cauteloso: 22, ousado: 7, estrategista: 12, imprevisivel: 7 + this.espalha * 14 }[p] ?? 13;
      const precisa = dp / C.SPEED * 1.3 + margem + C.ZERO_EVAC;
      const ninguemSaiu = !m.time(A).some((x) => x.estado === 'salvo'); const urgente = z.relogio <= precisa || (ninguemSaiu && c.hp <= 50 && z.relogio <= precisa + 20);
      if (urgente && pt) { if (dp > 1.0) this.vaiPara(pt.no, { sair: true }); else this.meta = { no: c.no, parado: true, inter: true, sair: true }; return; }
      const nuc = m.mapa.zero[z.nucleo]; if (!this.meta || this.meta.sair || this.chegou(0.8) && m.rand() < 0.25 || this.meta.guarda !== z.nucleo) this.vaiPara(this.aleatorioPerto(nuc.no, p === 'explorador' ? 9 : 5.5), { guarda: z.nucleo });
      return;
    }
    // equipe de desativação
    if (m.fase !== 'jogo') return;
    if (z.achado) {
      const nuc = m.mapa.zero[z.nucleo]; const humanoPerto = m.humano && m.humano.time === c.time && m.humano.estado === 'ativo' && d2(m.humano.pos, nuc.pos) < 6;
      const maisPerto = !m.cerebros.some((o) => o && o !== this && o.c.time === c.time && o.c.estado === 'ativo' && o.dist(nuc.no) < this.dist(nuc.no) - 0.5);
      if (z.painel && z.painel.por === c.id) { this.meta = { no: c.no, parado: true, inter: true, painel: true }; return; }
      // cerco: espera perto, fora da sala, e entra junto na hora certa (cada perfil tem a sua pressa)
      const dn = this.dist(nuc.no); const vivos = m.ativos(c.time).length; const junto = m.ativos(c.time).some((x) => x !== c && d2(x.pos, c.pos) < 7);
      const hora = { ousado: 95, competitivo: 75, imprevisivel: 45 + this.espalha * 40, cauteloso: 48, estrategista: 52 }[p] ?? 62;
      const humanoEntrou = m.humano && m.humano.time === c.time && m.humano.estado === 'ativo' && d2(m.humano.pos, nuc.pos) < 8;
      const avancando = m.cerebros.some((o) => o && o !== this && o.c.time === c.time && o.c.estado === 'ativo' && o.avanca);
      this.avanca = humanoEntrou || avancando || vivos === 1 && z.relogio < 60 || z.relogio <= hora && (junto || vivos === 1) || z.relogio <= 30 || this.avanca && z.relogio <= hora + 5;
      if (!this.avanca) { if (dn < 9 || dn > 14 || !this.meta || !this.meta.cerco) { const alvo = this.aleatorioPerto(nuc.no, 13); if (this.m.mapa.distancia(alvo, nuc.no) > 9) this.vaiPara(alvo, { cerco: true }); else if (dn >= 9) this.meta = { no: c.no, parado: true, cerco: true }; } else if (this.chegou(0.8)) this.meta = { no: c.no, parado: true, cerco: true, guarda: -1 }; return; }
      if (!z.painel && (maisPerto || !c.bot) && (!humanoPerto || !c.bot)) { if (dn > 0.8) this.vaiPara(nuc.no, { painel: true }); else this.meta = { no: c.no, parado: true, inter: true, painel: true }; return; }
      if (!this.meta || this.meta.guarda !== z.nucleo || this.chegou(0.8) && m.rand() < 0.2) this.vaiPara(this.aleatorioPerto(nuc.no, 4.5), { guarda: z.nucleo });
      return;
    }
    // procurar: bases ainda não conferidas, espalhando a equipe
    const falta = z.bases.filter((b) => !z.vistas.has(b)); if (!falta.length) return;
    if (this.meta && this.meta.busca !== undefined && falta.includes(this.meta.busca)) return;
    let esc = falta[0], bv = 1e9; for (const b of falta) { const indo = m.cerebros.filter((o) => o && o !== this && o.c.time === c.time && o.c.estado === 'ativo' && o.meta && o.meta.busca === b).length; let v = this.dist(m.mapa.zero[b].no) + indo * 14; if (p === 'explorador') v -= 6 * (indo === 0); if (p === 'imprevisivel') v += m.rand() * 10; if (v < bv) { bv = v; esc = b; } }
    this.vaiPara(m.mapa.zero[esc].no, { busca: esc });
  }

  decideResgate() {
    const m = this.m, c = this.c, r = m.modo, R = r.resgate(); const p = c.perfil;
    // aliado incapacitado perto: ajudar
    const caido = m.time(c.time).find((x) => x.estado === 'caido' && !x.revivido && d2(c.pos, x.pos) < (p === 'cooperativo' || p === 'protetor' ? 18 : 9)); if (caido && !c.carrega) { if (d2(c.pos, caido.pos) > 1.2) this.vaiPara(this.noDe(caido.pos), { ajuda: true }); else this.meta = { no: c.no, parado: true, inter: true }; return; }
    const P = r.portal();
    if (c.time === R) {
      if (c.carrega) { if (this.dist(P.no) > 1.4) this.vaiPara(P.no, { extrai: true }); else this.meta = { no: c.no, parado: true, extrai: true }; return; }
      // quem está conduzindo ganha escolta
      const cond = m.ativos(R).find((x) => x.carrega && x !== c);
      const escoltas = cond ? m.cerebros.filter((o) => o && o !== this && o.c.time === R && o.c.estado === 'ativo' && o.meta && o.meta.escolta).length : 0;
      if (cond && (escoltas === 0 || p === 'protetor' || p === 'cooperativo')) { if (d2(c.pos, cond.pos) > 2.6) this.vaiPara(this.noDe(cond.pos), { escolta: true }); else this.meta = { no: c.no, parado: true, escolta: true }; return; }
      const lug = m.mapa.vitimas; if (!this.vistos) this.vistos = new Set();
      lug.forEach((l, i) => { if (d2(c.pos, l.pos) < 4 && Math.abs(c.pos.y - l.pos.y) < 1.5) for (const o of m.cerebros) if (o && o.c.time === R) (o.vistos || (o.vistos = new Set())).add(i); });
      // a equipe anda junta: o primeiro ativo escolhe o destino e os outros vão com ele
      const lider = m.cerebros.find((o) => o && o.c.time === R && o.c.estado === 'ativo' && !o.c.carrega);
      if (lider && lider !== this && lider.meta && (lider.meta.vit !== undefined || lider.meta.busca !== undefined) && p !== 'explorador' && p !== 'imprevisivel') {
        const alvo = lider.meta.vit !== undefined ? this.noDe(r.v[lider.meta.vit].pos) : lug[lider.meta.busca].no;
        if (this.dist(alvo) > 2.2) this.vaiPara(alvo, { junto: true }); else { const v = r.v.find((x) => x.estado === 'espera' && d2(x.pos, c.pos) < 1.4 && !(lider.meta.vit === x.id)); this.meta = { no: c.no, parado: true, inter: !!v, junto: true }; }
        return;
      }
      let esc = null, bd = 1e9;
      for (const v of r.v) { if (v.estado !== 'espera' || !v.vista) continue; const n = this.noDe(v.pos); const d = this.dist(n); if (d < bd) { bd = d; esc = v; } }
      if (esc) { const n = this.noDe(esc.pos); if (bd > 1.0) this.vaiPara(n, { vit: esc.id }); else this.meta = { no: c.no, parado: true, inter: true, vit: esc.id }; return; }
      if (r.v.some((v) => v.estado === 'espera' && !v.vista)) {
        if (this.meta && this.meta.busca !== undefined && !this.vistos.has(this.meta.busca)) return;
        let e2 = -1, bv = 1e9; lug.forEach((l, i) => { if (this.vistos.has(i)) return; let v = this.dist(l.no); if (p === 'imprevisivel') v += m.rand() * 8; if (v < bv) { bv = v; e2 = i; } });
        if (e2 >= 0) { this.vaiPara(lug[e2].no, { busca: e2 }); return; }
        this.vistos.clear();
      }
      if (cond) { if (d2(c.pos, cond.pos) > 3) this.vaiPara(this.noDe(cond.pos), { escolta: true }); else this.meta = { no: c.no, parado: true, escolta: true }; return; }
      if (!this.meta || this.chegou()) this.vaiPara(this.aleatorioPerto(P.no, 8), {});
      return;
    }
    // contenção: ronda os lugares onde ainda há gente e fecha as saídas da casa; não acampa no portal
    const restam = r.v.filter((v) => v.estado !== 'extraida');
    if (this.visto && m.t - this.visto.t < 4 && (p === 'ousado' || p === 'competitivo')) { this.vaiPara(this.noDe(this.visto.pos), { caca: true }); return; }
    const levando = m.ativos(R).find((x) => x.carrega); if (levando && this.visto && this.visto.id === levando.id && m.t - this.visto.t < 6) { this.vaiPara(this.noDe(this.visto.pos), { caca: true }); return; }
    if (this.meta && this.meta.ronda !== undefined && !this.chegou(1.2)) return;
    if (!restam.length) { if (!this.meta || this.chegou()) this.vaiPara(this.aleatorioPerto(this.noDe(c.pos), 10), {}); return; }
    const v = restam[(c.vaga + Math.floor(m.t / 25)) % restam.length]; const n = this.noDe(v.estado === 'espera' ? v.pos : m.mapa.vitimas[r.locais[v.id]].pos); this.vaiPara(this.aleatorioPerto(n, p === 'cauteloso' || p === 'protetor' ? 4 : 8), { ronda: v.id });
  }

  // ---------- andar pelo caminho
  anda(dt) {
    const m = this.m, c = this.c, cmd = c.cmd, nav = this.nav; cmd.mx = 0; cmd.mz = 0;
    const meta = this.meta; if (meta && meta.inter) cmd.interagir = true;
    const e = this.ini; const dist = e ? d2(c.pos, e.pos) : 1e9; const podeAtirar = !(c.carrega && c.carrega.tipo === 'transporte');
    this.tLado -= dt; if (this.tLado <= 0) { this.tLado = 0.6 + m.rand() * 0.9; this.lado = -this.lado; }
    let alvoNo = meta && !meta.parado ? meta.no : -1;
    // combate muda o movimento: quem pode atirar se posiciona; quem transporta segue em frente
    let lateral = 0, frenteIni = 0;
    if (e && podeAtirar && !(meta && (meta.inter || meta.extrai || meta.sair || meta.painel))) {
      const p = c.perfil; const agress = p === 'ousado' || p === 'competitivo';
      if (dist > C.RANGE - 0.8) { // fora do alcance: quem é agressivo (ou está quase lá) se aproxima; os outros seguem o objetivo
        const guardando = meta && meta.guarda !== undefined; if (!guardando && (agress || dist < C.RANGE + 3 || !meta || meta.parado)) alvoNo = this.noDe(e.pos);
      } else { lateral = this.lado; if (dist < 3) frenteIni = -0.6; else if (p === 'cauteloso' && c.hp <= 50) frenteIni = -0.8; else if (agress && dist > 5) frenteIni = 0.5; alvoNo = -2; }
    }
    if (alvoNo === -2) { // movimento de combate relativo ao inimigo
      const dx = (e.pos.x - c.pos.x) / (dist || 1), dz = (e.pos.z - c.pos.z) / (dist || 1); cmd.mx = dx * frenteIni + -dz * lateral * 0.8; cmd.mz = dz * frenteIni + dx * lateral * 0.8;
      if (m.t - c.ultDano < 0.25 && c.tEsquiva <= 0 && m.rand() < [0.15, 0.25, 0.4, 0.55, 0.7][c.nivel] * 0.3) cmd.esquiva = true;
      this.tPreso = 0; if (this.pPreso) this.pPreso.copy(c.pos); return;
    }
    if (alvoNo < 0) { this.tPreso = 0; if (this.pPreso) this.pPreso.copy(c.pos); return; }
    this.tCam -= dt;
    if (!this.cam || this.camAlvo !== alvoNo || this.tCam <= 0) { const de = c.no >= 0 ? c.no : this.noDe(c.pos); this.cam = nav.path(de, alvoNo); this.camAlvo = alvoNo; this.ic = 0; this.tCam = 2.5 + m.rand(); if (!this.cam) { this.meta = null; return; } }
    const cam = this.cam; while (this.ic < cam.length - 1 && Math.hypot(nav.x(cam[this.ic]) - c.pos.x, nav.z(cam[this.ic]) - c.pos.z) < 0.45) this.ic++;
    // olha alguns nós à frente quando o caminho até lá está livre
    let k = Math.min(cam.length - 1, this.ic + 4);
    for (; k > this.ic; k--) { const n = cam[k]; if (Math.abs(nav.y(n) - c.pos.y) > 0.5) continue; _a.set(c.pos.x, c.pos.y + 0.75, c.pos.z); _b.set(nav.x(n), nav.y(n) + 0.75, nav.z(n)); if (m.world.livre(_a, _b)) { _a.y += 0.6; _b.y += 0.6; if (m.world.livre(_a, _b)) break; } }
    const n = cam[k]; const tx = nav.x(n) - c.pos.x, tz = nav.z(n) - c.pos.z, td = Math.hypot(tx, tz);
    if (td > 0.12) { cmd.mx = tx / td; cmd.mz = tz / td; this.rumo = Math.atan2(-tx, -tz); }
    if (this.ic >= cam.length - 1 && td < 0.3) { cmd.mx = cmd.mz = 0; }
    // saiu do caminho na altura (caiu de um degrau, subiu numa rampa)? recalcula a partir de onde está
    if (Math.abs(nav.y(cam[this.ic]) - c.pos.y) > 0.75 && c.chao) { this.cam = null; }
    // travou? mede o deslocamento real; refaz o caminho e, se insistir, volta para o nó do caminho
    if (cmd.mx || cmd.mz) { this.tPreso += dt; if (!this.pPreso) this.pPreso = c.pos.clone(); if (this.tPreso > 1.1) { if (this.pPreso.distanceTo(c.pos) < 0.45) { this.presoN = (this.presoN || 0) + 1; this.cam = null; this.lado = -this.lado; if (this.presoN >= 2) { const q = cam[Math.min(cam.length - 1, this.ic + 1)]; nav.pos(q, c.pos); c.chao = true; c.vy = 0; c.no = q; this.presoN = 0; m.presos = (m.presos || 0) + 1; (m.presoLog || (m.presoLog = [])).push([+this.pPreso.x.toFixed(1), +this.pPreso.y.toFixed(1), +this.pPreso.z.toFixed(1), +nav.x(q).toFixed(1), +nav.y(q).toFixed(1), +nav.z(q).toFixed(1)]); } } else this.presoN = 0; this.tPreso = 0; this.pPreso.copy(c.pos); } } else { this.tPreso = 0; if (this.pPreso) this.pPreso.copy(c.pos); }
    if (m.t - c.ultDano < 0.25 && c.tEsquiva <= 0 && (cmd.mx || cmd.mz) && m.rand() < 0.08) cmd.esquiva = true;
  }

  // ---------- mirar e atirar
  mira(dt) {
    const m = this.m, c = this.c, cmd = c.cmd; const e = this.ini; let ty = this.rumo ?? c.yaw, tp = 0;
    if (e) {
      const o = m.olho(c, _a), p = m.peito(e, _b); const dx = p.x - o.x, dy = p.y - o.y, dz = p.z - o.z, dh = Math.hypot(dx, dz);
      ty = Math.atan2(-dx, -dz) + this.ey; tp = Math.atan2(dy, dh) + this.ep;
      this.tReage -= dt;
    } else if (this.visto && m.t - this.visto.t < 2.5 && !(c.cmd.mx || c.cmd.mz)) { ty = Math.atan2(-(this.visto.pos.x - c.pos.x), -(this.visto.pos.z - c.pos.z)); }
    else if (this.meta && this.meta.parado && this.meta.guarda !== undefined) { this.tMira -= dt; if (this.tMira <= 0) { this.tMira = 1.5 + m.rand() * 2; this.varre = c.yaw + (m.rand() * 2 - 1) * 1.8; } ty = this.varre ?? c.yaw; }
    const giro = (e ? 7 : 4.5) * dt * ((c.sim && c.sim.giro) || 1); const dyaw = ang(ty - cmd.yaw); cmd.yaw += Math.max(-giro, Math.min(giro, dyaw)); cmd.pitch += Math.max(-giro, Math.min(giro, tp - cmd.pitch));
    if (e && this.tReage <= 0 && !(c.carrega && c.carrega.tipo === 'transporte') && !(c.inter && c.inter.aberto)) {
      const dist = d2(c.pos, e.pos);
      if (dist <= C.RANGE - 0.4 && Math.abs(dyaw) < 0.05 && c.cargas > 0 && c.tTiro <= 0 && m.world.livre(m.olho(c, _a), m.peito(e, _b))) { cmd.tiro = true; this.sorteiaErro(); }
    }
  }
}
