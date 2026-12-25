// Armas do jogador: três fuzis de pulso em estilo tático e o lançador dragão. Só muda a aparência: alcance, cargas e dano são iguais para todos.
// Todas apontam para -Z. Cada uma devolve { g, nucleo, cargas, boca } e a pose da visão em primeira pessoa (vm).
import * as THREE from 'three';

export const ARMAS = [
  { id: 'fuzil', nome: 'Fuzil de pulso', frase: 'Equilibrado, com mira de ponto.' },
  { id: 'compacta', nome: 'Compacta', frase: 'Curta, com abafador e mira holográfica.' },
  { id: 'carabina', nome: 'Carabina de precisão', frase: 'Cano longo e luneta.' },
  { id: 'dragao', nome: 'Lançador dragão', frase: 'Clássico da casa, com núcleo à vista.' },
];
// onde a arma fica na tela em primeira pessoa (posição, giro e escala)
export const POSE = { fuzil: [0.255, -0.225, -0.4, 0.17, 1], compacta: [0.25, -0.215, -0.37, 0.17, 1], carabina: [0.265, -0.245, -0.42, 0.17, 0.95], dragao: [0.25, -0.2, -0.4, 0.24, 1] };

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
  // célula de energia (carregador): caixa inclinada com janela acesa
  const mz = tipo === 'compacta' ? 0.02 : -0.03, mh = tipo === 'compacta' ? 0.13 : 0.1; cx(0.03, mh, 0.05, preto, 0, -0.045 - mh / 2, mz, tipo === 'compacta' ? 0 : -0.16); cx(0.032, mh * 0.55, 0.012, luz, 0, -0.045 - mh / 2, mz - 0.022, tipo === 'compacta' ? 0 : -0.16); cx(0.034, 0.012, 0.054, aco, 0, -0.045 - mh, mz + (tipo === 'compacta' ? 0 : 0.016), tipo === 'compacta' ? 0 : -0.16);
  // punho, gatilho e guarda-mato
  cx(0.03, 0.085, 0.04, borr, 0, -0.078, D.rec / 2 - 0.035, 0.32); cx(0.006, 0.006, 0.07, preto, 0, -0.05, D.rec / 2 - 0.085); cx(0.006, 0.022, 0.006, aco, 0, -0.04, D.rec / 2 - 0.07);
  // coronha
  if (tipo === 'compacta') { cx(0.012, 0.012, 0.13, aco, 0.016, 0.02, D.rec / 2 + 0.065); cx(0.012, 0.012, 0.13, aco, -0.016, 0.02, D.rec / 2 + 0.065); cx(0.05, 0.07, 0.016, borr, 0, 0.005, D.rec / 2 + 0.135); }
  else { cx(0.036, 0.05, 0.17, polim, 0, 0.004, D.rec / 2 + 0.085); cx(0.03, 0.03, 0.11, preto, 0, -0.03, D.rec / 2 + 0.11, 0.2); cx(0.04, 0.085, 0.016, borr, 0, -0.008, D.rec / 2 + 0.175); if (tipo === 'carabina') cx(0.03, 0.014, 0.1, polim, 0, 0.036, D.rec / 2 + 0.08); }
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

export function criaArma(tipo, cor, dragao) {
  if (tipo === 'dragao' || !POSE[tipo]) return dragao(cor);
  return tatica(cor, tipo);
}

// retratos de perfil (para o jogador escolher) e na pose de jogo; fundo transparente
export function retratos(cor, dragao, w = 360, h = 150) {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(w, h, false); r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  const sai = {}; for (const a of ARMAS) for (const modo of ['perfil', 'jogo']) {
    const cena = new THREE.Scene(); cena.add(new THREE.HemisphereLight(0xffffff, 0x556688, 2.2)); const d = new THREE.DirectionalLight(0xffffff, 3); d.position.set(modo === 'perfil' ? -2 : 1, 2.5, 1.5); cena.add(d); const d2 = new THREE.DirectionalLight(0xbfd4ff, 1.2); d2.position.set(-1, 0.5, -2); cena.add(d2);
    const arma = criaArma(a.id, cor, dragao); cena.add(arma.g); const cx = new THREE.Box3().setFromObject(arma.g), c = cx.getCenter(new THREE.Vector3()), t = cx.getSize(new THREE.Vector3());
    let cam;
    if (modo === 'perfil') { const lar = Math.max(t.z * 1.08, t.y * 1.08 * w / h); cam = new THREE.OrthographicCamera(-lar / 2, lar / 2, lar * h / w / 2, -lar * h / w / 2, 0.01, 5); cam.position.set(c.x - 2, c.y, c.z); cam.lookAt(c); }
    else { cam = new THREE.PerspectiveCamera(72, w / h, 0.02, 5); const p = POSE[a.id]; arma.g.position.set(p[0], p[1], p[2]); arma.g.rotation.y = p[3]; }
    r.render(cena, cam); sai[a.id + ':' + modo] = r.domElement.toDataURL('image/png');
  }
  r.dispose(); return sai;
}
