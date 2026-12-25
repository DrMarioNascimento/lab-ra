// Bateria do motor para a ficha F: jogadores simulados no lugar da pessoa, dez sessões por perfil.
// Tudo aqui é suposição sobre como alguém joga; não substitui partidas com pessoas.
import fs from 'node:fs'; import { World } from '../src/world.js'; import { Mapa, Partida } from '../src/sim.js'; import casa from '../src/maps/casa.js';
const ab = (f) => { const b = fs.readFileSync('../' + f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const world = new World({ col: ab(casa.arquivos.col.split('?')[0]), los: ab(casa.arquivos.los.split('?')[0]), nav: ab(casa.arquivos.nav.split('?')[0]) }); const mapa = new Mapa(world, casa);
export const PILOTOS = {
  iniciante: { reacao: 1.1, erro: 13, giro: 0.5, hesita: 0.28, nivelEq: 0, painel: [12, 0.35] },
  mediano: { reacao: 0.6, erro: 7, giro: 0.8, hesita: 0.1, nivelEq: 2, painel: [8, 0.2] },
  experiente: { reacao: 0.34, erro: 3.5, giro: 1, hesita: 0.02, nivelEq: 4, painel: [5.5, 0.08] },
  lento: { reacao: 1.4, erro: 9, giro: 0.4, hesita: 0.4, nivelEq: 0, painel: [14, 0.25], perfil: 'cauteloso' },
  apressado: { reacao: 0.45, erro: 12, giro: 1, hesita: 0, nivelEq: 1, painel: [6, 0.45], perfil: 'ousado' },
  cauteloso: { reacao: 0.7, erro: 6, giro: 0.8, hesita: 0.1, nivelEq: 2, painel: [9, 0.1], perfil: 'cauteloso' },
};
export function joga(o) {
  const m = new Partida(world, mapa, Object.assign({ humano: true, lado: o.seed % 2, equipes: [['fogo', 'gelo'], ['gelo', 'agua'], ['agua', 'fogo']][o.seed % 3] }, o));
  const h = m.humano; let passos = 0, semAcao = 0, jogo = 0, parado = 0; const ev = {};
  while (m.fase !== 'fim' && passos++ < 30 * 900) { m.passo(); for (const e of m.ev) ev[e.t] = (ev[e.t] || 0) + 1; m.ev.length = 0; if (m.fase === 'jogo' || m.fase === 'preparo') { jogo++; if (h.estado !== 'ativo' || h.parado) semAcao++; if (h.estado === 'ativo' && h.parado) parado++; } }
  const w = m.vencedor(); return { venceu: w === h.time ? 1 : (w < 0 ? 0.5 : 0), placar: m.placar.slice(), meu: h.time, semAcao: semAcao / jogo, parado: parado / jogo, dur: m.t, st: h.st, hist: m.historico, ev, presos: m.presos || 0, m };
}
if (process.argv[1].endsWith('ficha.mjs')) {
  const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))); const N = +(args.n || 10); const base = +(args.base || 31000);
  const modos = (args.modo || 'dominio,zero,resgate').split(','); const perfis = (args.perfis || 'iniciante,mediano,experiente').split(','); const niveis = (args.niveis || '0,2,4').split(',').map(Number); const estr = args.estrategia;
  for (const modo of modos) { console.log('== ' + modo + (estr ? ' · estratégia ' + estr : ''));
    for (const pf of perfis) { const linha = [];
      for (const nv of niveis) { let v = 0, sa = 0, q = 0, ob = 0, pr = 0, ac = 0, ti = 0; for (let k = 0; k < N; k++) { const r = joga({ modo, nivel: nv, seed: base + k * 97 + nv * 13, piloto: Object.assign({}, PILOTOS[pf], estr ? { estrategia: estr } : {}) }); v += r.venceu; sa += r.semAcao; q += r.st.quedas; ob += r.st.objetivo + r.st.ajuda; pr += r.presos; ac += r.st.acertos; ti += r.st.tiros; }
        linha.push(`nível ${nv}: vence ${(v / N * 100).toFixed(0)}% · sem ação ${(sa / N * 100).toFixed(0)}% · quedas ${(q / N).toFixed(1)} · missão ${(ob / N).toFixed(1)} · mira ${ti ? (ac / ti * 100).toFixed(0) : 0}%`); }
      console.log(pf.padEnd(11), linha.join(' | ')); } }
}
