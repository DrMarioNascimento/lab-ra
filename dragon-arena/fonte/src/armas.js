// Armas do jogador: três fuzis de pulso em estilo tático e o pulsar estelar. Só muda a aparência: alcance, cargas e dano são iguais para todos.
// Todas apontam para -Z. Cada uma devolve { g, nucleo, cargas, boca } e a pose da visão em primeira pessoa (vm).
import * as THREE from 'three';

export const ARMAS = [
  { id: 'fuzil', nome: 'Fuzil de pulso', frase: 'Equilibrado, com mira de ponto.' },
  { id: 'compacta', nome: 'Compacta', frase: 'Curta, com abafador e mira holográfica.' },
  { id: 'carabina', nome: 'Carabina de precisão', frase: 'Cano longo e luneta.' },
  { id: 'estelar', nome: 'Pulsar estelar', frase: 'Fuzil de trilhos, com feixe de energia à vista.' },
];
// onde a arma fica na tela em primeira pessoa (posição, giro e escala)
export const POSE = { fuzil: [0.255, -0.225, -0.4, 0.17, 1], compacta: [0.25, -0.215, -0.37, 0.17, 1], carabina: [0.265, -0.245, -0.42, 0.17, 0.95], estelar: [0.255, -0.225, -0.4, 0.17, 1] };

function tatica(cor, tipo) {
  const g = new THREE.Group(); const M = (o) => new THREE.MeshStandardMaterial(o);
  const preto = M({ color: 0x2c313b, metalness: 0.5, roughness: 0.48 }), aco = M({ color: 0x8a93a3, metalness: 0.85, roughness: 0.32 }), polim = M({ color: tipo === 'carabina' ? 0x6b7353 : (tipo === 'compacta' ? 0x3f4a63 : 0x8b7b5e), metalness: 0.15, roughness: 0.72 }), borr = M({ color: 0x15171c, metalness: 0.05, roughness: 0.92 });
  const luz = M({ color: cor, emissive: cor, emissiveIntensity: 1.1, roughness: 0.35 }), faixa = M({ color: cor, emissive: cor, emissiveIntensity: 0.45, roughness: 0.5, metalness: 0.3 }), vidro = M({ color: 0x9fd8ff, emissive: 0x2a6cff, emissiveIntensity: 0.5, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.55 });
  const cx = (w, h, d, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.x = rx; g.add(o); return o; };
  const cl = (r1, r2, len, m, x, y, z, seg = 14) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, len, seg), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); g.add(o); return o; };
  const D = { fuzil: { rec: 0.22, guarda: 0.19, cano: 0.1 }, compacta: { rec: 0.19, guarda: 0.1, cano: 0.02 }, carabina: { rec: 0.23, guarda: 0.25, cano: 0.14 } }[tipo];
  // caixa da culatra, em duas alturas, com chanfro de cima e janela de ejeção
  cx(0.046, 0.05, D.rec, preto, 0, 0.012, 0); cx(0.042, 0.03, D.rec * 0.9, polim, 0, -0.024, 0.005); cx(0.036, 0.012, D.rec, preto, 0, 0.042, 0); cx(0.002, 0.018, 0.05, aco, 0.0235, 0.016, -0.03);
  // trilho de cima, com dentes
  const zt = -D.rec / 2 - D.guarda * 0.55, lt = D.rec + D.guarda * 0.9; cx(0.022, 0.008, lt, aco, 0, 0.052, D.rec / 2 - lt / 2); for (let i = 0; i < Math.floor(lt / 0.022); i++) cx(0.026, 0.006, 0.009, borr, 0, 0.058, D.rec / 2 - 0.012 - i * 0.022);
  // guarda-mão com frestas e faixa na cor da equipe
  const zg = -D.rec / 2 - D.guarda / 2; cx(0.044, 0.046, D.guarda, polim, 0, 0.012, zg); cx(0.04, 0.016, D.guarda * 0.96, preto, 0, -0.018, zg);
  for (const s of [-1, 1]) { for (let i = 0; i < Math.max(2, Math.round(D.guarda / 0.045)); i++) cx(0.002, 0.012, 0.026, borr, s * 0.0225, 0.016, -D.rec / 2 - 0.028 - i * 0.042); cx(0.002, 0.005, D.guarda * 0.9, faixa, s * 0.0228, -0.004, zg); }
  // cano e boca
  const zc = -D.rec / 2 - D.guarda; cl(0.0095, 0.0095, D.cano + 0.02, aco, 0, 0.014, zc - D.cano / 2 + 0.01);
  let zb;
  if (tipo === 'compacta') { cl(0.021, 0.021, 0.12, preto, 0, 0.014, zc - 0.055, 18); for (let i = 0; i < 4; i++) cl(0.0222, 0.0222, 0.006, aco, 0, 0.014, zc - 0.015 - i * 0.027, 18); zb = zc - 0.115; }
  else { cl(0.015, 0.013, 0.05, preto, 0, 0.014, zc - D.cano - 0.02, 12); for (const s of [-1, 1]) cx(0.004, 0.008, 0.03, borr, s * 0.014, 0.014, zc - D.cano - 0.02); zb = zc - D.cano - 0.045; }
  const boca = cl(0.012, 0.012, 0.004, aco, 0, 0.014, zb); const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), luz); nucleo.position.set(0, 0.014, zb + 0.004); g.add(nucleo);
  // peça inclinada: um grupo que gira em volta do ponto onde encaixa na arma
  const peca = (x, y, z, rx) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.x = rx; g.add(q); return q; };
  const em = (q, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); q.add(o); return o; };
  const zGat = D.rec / 2 - 0.1; // onde fica o gatilho
  // célula de energia (carregador): encaixa por baixo, logo à frente do gatilho, com a ponta levemente para a frente
  { const mh = tipo === 'compacta' ? 0.125 : 0.1; const q = peca(0, -0.038, zGat - 0.07, 0.13); em(q, 0.03, mh, 0.048, preto, 0, -mh / 2, 0); em(q, 0.032, mh * 0.6, 0.006, luz, 0, -mh * 0.5, -0.0245); em(q, 0.034, 0.012, 0.054, aco, 0, -mh - 0.004, 0); cx(0.036, 0.014, 0.06, polim, 0, -0.04, zGat - 0.07); }
  // guarda-mato e gatilho
  cx(0.006, 0.005, 0.07, preto, 0, -0.072, zGat); cx(0.006, 0.034, 0.005, preto, 0, -0.056, zGat - 0.035); cx(0.005, 0.022, 0.006, aco, 0, -0.05, zGat + 0.008, 0.25);
  // punho: atrás do gatilho, inclinado para trás, com base
  { const q = peca(0, -0.036, zGat + 0.055, -0.3); em(q, 0.03, 0.09, 0.04, borr, 0, -0.045, 0); em(q, 0.032, 0.008, 0.044, preto, 0, -0.092, 0); }
  // coronha
  if (tipo === 'compacta') { for (const s2 of [-1, 1]) cx(0.01, 0.01, 0.14, aco, s2 * 0.016, 0.018, D.rec / 2 + 0.07); cx(0.05, 0.075, 0.016, borr, 0, 0.002, D.rec / 2 + 0.145); cx(0.04, 0.03, 0.02, preto, 0, 0.014, D.rec / 2 + 0.01); }
  else { cl(0.013, 0.013, 0.07, aco, 0, 0.016, D.rec / 2 + 0.035, 12); cx(0.036, 0.05, 0.12, polim, 0, 0.012, D.rec / 2 + 0.125); cx(0.032, 0.035, 0.075, polim, 0, -0.026, D.rec / 2 + 0.148); cx(0.04, 0.09, 0.016, borr, 0, -0.004, D.rec / 2 + 0.192); if (tipo === 'carabina') cx(0.028, 0.012, 0.09, preto, 0, 0.042, D.rec / 2 + 0.12); }
  // empunhadura da frente
  if (tipo === 'fuzil') { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.07, 10), borr); e.position.set(0, -0.06, zg - 0.02); e.rotation.x = 0.12; g.add(e); }
  if (tipo === 'carabina') for (const s of [-1, 1]) cx(0.005, 0.005, 0.13, aco, s * 0.014, -0.03, zg - 0.03); // bipé recolhido
  // mira
  if (tipo === 'fuzil') { cx(0.02, 0.012, 0.04, preto, 0, 0.066, -0.02); const aro = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.004, 8, 20), preto); aro.position.set(0, 0.09, -0.02); g.add(aro); const p = new THREE.Mesh(new THREE.SphereGeometry(0.0028, 8, 6), luz); p.position.set(0, 0.09, -0.02); g.add(p); cx(0.004, 0.02, 0.004, preto, 0, 0.066, zc + 0.02); }
  if (tipo === 'compacta') { cx(0.03, 0.006, 0.045, preto, 0, 0.064, -0.02); for (const s of [-1, 1]) cx(0.003, 0.034, 0.04, preto, s * 0.0145, 0.082, -0.02); cx(0.032, 0.004, 0.04, preto, 0, 0.1, -0.02); cx(0.024, 0.028, 0.002, vidro, 0, 0.083, -0.03); const p = new THREE.Mesh(new THREE.SphereGeometry(0.0026, 8, 6), luz); p.position.set(0, 0.083, -0.029); g.add(p); }
  if (tipo === 'carabina') { cl(0.016, 0.016, 0.16, preto, 0, 0.088, -0.04, 16); cl(0.022, 0.018, 0.05, preto, 0, 0.088, -0.14, 16); cl(0.019, 0.016, 0.035, preto, 0, 0.088, 0.055, 16); cl(0.0195, 0.0195, 0.003, vidro, 0, 0.088, -0.166, 16); cl(0.0165, 0.0165, 0.003, vidro, 0, 0.088, 0.074, 16); for (const z of [-0.085, 0.01]) cx(0.014, 0.024, 0.014, aco, 0, 0.066, z); cl(0.007, 0.007, 0.016, aco, 0, 0.108, -0.04, 8).rotation.x = 0; }
  // três luzes de carga, no alto da culatra, viradas para o jogador
  const cargas = []; for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.005, 0.02), luz.clone()); c.position.set(-0.0145, 0.05, D.rec / 2 - 0.02 - i * 0.028); c.rotation.z = 0.5; g.add(c); cargas.push(c); }
  return { g, nucleo, cargas, boca, zb };
}

// "pulsar estelar": fuzil de trilhos de energia. Casco branco de linhas retas, dois trilhos na frente com o feixe aceso entre eles,
// coronha vazada, mira holográfica e três células de carga em cima. O perfil é desenhado de lado e ganha espessura.
function estelar(cor) {
  const g = new THREE.Group(); const M = (o) => new THREE.MeshStandardMaterial(o);
  const casco = M({ color: 0xe9edf4, metalness: 0.45, roughness: 0.28 }), grafite = M({ color: 0x1f2533, metalness: 0.7, roughness: 0.38 }), cromo = M({ color: 0x9fb0c8, metalness: 0.95, roughness: 0.18 });
  const luz = M({ color: cor, emissive: cor, emissiveIntensity: 1.3, roughness: 0.3 }), brasa = M({ color: cor, emissive: cor, emissiveIntensity: 0.6, roughness: 0.4 }), holo = M({ color: 0x9fe8ff, emissive: 0x3aa0ff, emissiveIntensity: 0.7, transparent: true, opacity: 0.45, roughness: 0.1, side: THREE.DoubleSide });
  const Z0 = 0.08; // o perfil usa u = para a frente e v = altura; u = 0 fica um pouco atrás do meio da arma
  const perfil = (pts, larg, mat, furo) => { const f = new THREE.Shape(); pts.forEach(([u, v], i) => (i ? f.lineTo(u, v) : f.moveTo(u, v))); f.closePath(); if (furo) { const h = new THREE.Path(); furo.forEach(([u, v], i) => (i ? h.lineTo(u, v) : h.moveTo(u, v))); h.closePath(); f.holes.push(h); }
    const b = 0.003; const m = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: larg - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2 }), mat); m.rotation.y = Math.PI / 2; m.position.set(-larg / 2 + b, 0, Z0); g.add(m); return m; };
  const cx = (w, h, d, m, x, v, u, rx = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, v, Z0 - u); o.rotation.x = rx; g.add(o); return o; };
  // casco de cima: da coronha vazada até a ponta do trilho superior
  perfil([[-0.23, 0.036], [-0.02, 0.046], [0.1, 0.04], [0.2, 0.026], [0.33, 0.014], [0.33, 0.006], [0.13, 0.006], [0.105, -0.008], [0.0, -0.014], [-0.07, -0.014], [-0.11, -0.036], [-0.215, -0.046], [-0.235, -0.046], [-0.235, 0.036]], 0.042, casco, [[-0.205, -0.03], [-0.125, -0.02], [-0.1, 0.012], [-0.205, 0.016]]);
  // corpo de baixo em grafite: trilho inferior, caixa do gatilho e punho
  perfil([[0.105, -0.014], [0.33, -0.014], [0.33, -0.022], [0.24, -0.04], [0.09, -0.046], [0.03, -0.04], [0.0, -0.02]], 0.036, grafite);
  perfil([[0.02, -0.014], [-0.075, -0.014], [-0.105, -0.104], [-0.072, -0.11], [-0.04, -0.045], [0.01, -0.04]], 0.03, grafite);
  perfil([[0.03, -0.04], [0.03, -0.066], [-0.045, -0.066], [-0.045, -0.06], [0.022, -0.06], [0.022, -0.04]], 0.008, cromo); // guarda-mato
  cx(0.005, 0.018, 0.005, cromo, 0, -0.05, -0.012, -0.25); // gatilho
  // feixe aceso entre os dois trilhos e três espaçadores de cromo
  cx(0.008, 0.008, 0.2, luz, 0, -0.004, 0.225); for (const u of [0.15, 0.21, 0.27]) cx(0.03, 0.022, 0.006, cromo, 0, -0.004, u);
  const boca = cx(0.02, 0.03, 0.004, cromo, 0, -0.004, 0.331); const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 10), luz); nucleo.position.set(0, -0.004, Z0 - 0.337); g.add(nucleo);
  // friso de luz nos dois lados do casco e entradas de ar escuras
  for (const s of [-1, 1]) { const f = cx(0.002, 0.005, 0.2, brasa, s * 0.0215, 0.022, 0.05); f.rotation.x = -0.035; for (const u of [0.1, 0.125, 0.15]) cx(0.002, 0.014, 0.012, grafite, s * 0.0215, 0.006, u, 0.5); cx(0.002, 0.012, 0.05, grafite, s * 0.0215, -0.03, -0.17); }
  // célula de energia: cápsula acesa embaixo, à frente do gatilho
  { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.045, 6, 14), luz); c.rotation.x = Math.PI / 2; c.position.set(0, -0.052, Z0 - 0.075); g.add(c); for (const u of [0.047, 0.103]) cx(0.03, 0.028, 0.008, cromo, 0, -0.05, u); }
  // dorso: espinha de grafite com três células de carga na descida da frente, onde o jogador enxerga
  const topo = (u) => (u > 0.1 ? 0.04 - 0.14 * (u - 0.1) : 0.046 - 0.05 * (0.1 - u) * 0.6);
  { const e = cx(0.012, 0.004, 0.1, grafite, 0, topo(0.15) + 0.0005, 0.15); e.rotation.x = -0.139; const e2 = cx(0.012, 0.004, 0.1, grafite, 0, 0.0445, -0.02); e2.rotation.x = 0.03; }
  const cargas = []; for (let i = 0; i < 3; i++) { const u = 0.118 + i * 0.032; const c = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.005, 0.02), luz.clone()); c.position.set(0, topo(u) + 0.0025, Z0 - u); c.rotation.x = -0.139; g.add(c); cargas.push(c); }
  for (const s of [-1, 1]) { const f = cx(0.003, 0.003, 0.12, brasa, s * 0.012, topo(0.26) + 0.001, 0.265); f.rotation.x = -0.1; }
  // mira holográfica: moldura baixa com a lâmina azul
  cx(0.03, 0.006, 0.04, grafite, 0, 0.047, 0.07); for (const s of [-1, 1]) cx(0.003, 0.026, 0.03, grafite, s * 0.0135, 0.062, 0.07); cx(0.03, 0.003, 0.03, grafite, 0, 0.076, 0.07); { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.022), holo); l.position.set(0, 0.062, Z0 - 0.07); g.add(l); const p = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 8, 6), luz); p.position.set(0, 0.062, Z0 - 0.0705); g.add(p); }
  // soleira da coronha
  cx(0.036, 0.086, 0.008, grafite, 0, -0.005, -0.24);
  return { g, nucleo, cargas, boca, estelar: true };
}

export function criaArma(tipo, cor) { return tipo === 'estelar' ? estelar(cor) : tatica(cor, ['fuzil', 'compacta', 'carabina'].includes(tipo) ? tipo : 'fuzil'); }

// retratos de perfil (para o jogador escolher) e na pose de jogo; fundo transparente
export function retratos(cor, w = 360, h = 150) {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(w, h, false); r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  const sai = {}; for (const a of ARMAS) for (const modo of ['perfil', 'jogo']) {
    const cena = new THREE.Scene(); cena.add(new THREE.HemisphereLight(0xffffff, 0x556688, 2.2)); const d = new THREE.DirectionalLight(0xffffff, 3); d.position.set(modo === 'perfil' ? -2 : 1, 2.5, 1.5); cena.add(d); const d2 = new THREE.DirectionalLight(0xbfd4ff, 1.2); d2.position.set(-1, 0.5, -2); cena.add(d2);
    const arma = criaArma(a.id, cor); cena.add(arma.g); const cx = new THREE.Box3().setFromObject(arma.g), c = cx.getCenter(new THREE.Vector3()), t = cx.getSize(new THREE.Vector3());
    let cam;
    if (modo === 'perfil') { const lar = Math.max(t.z * 1.08, t.y * 1.08 * w / h); cam = new THREE.OrthographicCamera(-lar / 2, lar / 2, lar * h / w / 2, -lar * h / w / 2, 0.01, 5); cam.position.set(c.x - 2, c.y, c.z); cam.lookAt(c); }
    else { cam = new THREE.PerspectiveCamera(72, w / h, 0.02, 5); const p = POSE[a.id]; arma.g.position.set(p[0], p[1], p[2]); arma.g.rotation.y = p[3]; }
    r.render(cena, cam); sai[a.id + ':' + modo] = r.domElement.toDataURL('image/png');
  }
  r.dispose(); return sai;
}
