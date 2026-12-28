/* Dedução Fisiológica · desenho da membrana (SVG).
   Uma cena = dois lados, a bicamada, uma proteína (ou vesícula) e as partículas.
   Cada partícula tem sempre a mesma cor (window.ESPECIES). */
(function () {
  const W = 320, H = 196, MT = 74, MB = 122;
  const X = { bi: 56, bi2: 92, prot: 151, prot2: 171, vaz: 262 };
  const semMov = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function particula(e, x, y, extra) {
    const [rot, cor] = window.ESPECIES[e];
    const r = e === "LDL" ? 13 : 10;
    let forma;
    if (e === "Gli") {
      const p = [];
      for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; p.push((x + 11 * Math.cos(a)).toFixed(1) + "," + (y + 11 * Math.sin(a)).toFixed(1)); }
      forma = `<polygon points="${p.join(" ")}" fill="${cor}" stroke="#0006" stroke-width="1"/>`;
    } else {
      forma = `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" stroke="#0006" stroke-width="1"/>`;
    }
    const brilho = `<ellipse cx="${x - 3}" cy="${y - 4}" rx="4" ry="2.4" fill="#fff" opacity=".45"/>`;
    const txt = `<text x="${x}" y="${y + 3}" text-anchor="middle" font-size="${rot.length > 3 ? 6.6 : 7.6}" font-weight="800" fill="#10131f">${rot}</text>`;
    return `<g>${forma}${brilho}${txt}${extra || ""}</g>`;
  }

  function vagas(lado, n, cfg) {
    // posições fixas, espalhadas, sem cobrir a faixa da proteína quando há fluxo por ela
    const ys = lado === "f" ? [35, 57] : [141, 164];
    const xs = [22, 50, 78, 106, 222, 248, 274, 300];
    const todas = [];
    xs.forEach((x, i) => ys.forEach((y, j) => todas.push([x, y + ((i + j) % 2 ? 2 : -2)])));
    // ordem fixa embaralhada (sempre igual: nada "pula" entre renders)
    const ordem = [5, 10, 0, 15, 8, 3, 13, 6, 11, 1, 14, 4, 9, 2, 12, 7];
    const out = [];
    for (let k = 0; k < ordem.length && out.length < n; k++) {
      const p = todas[ordem[k]];
      if (lado === "d" && cfg.glut && p[0] > 200 && p[0] < 260) continue; // espaço da vesícula com GLUT4
      out.push(p);
    }
    return out;
  }

  function lipidios(cfg) {
    let s = "";
    const temProt = cfg.prot && cfg.prot.t;
    for (let x = 6; x <= 314; x += 11) {
      if (temProt && x > 128 && x < 192) continue;
      if (cfg.vaz && x > 248 && x < 276) continue;
      s += `<line x1="${x}" y1="${MT + 8}" x2="${x}" y2="${MT + 22}" stroke="#e9c46a" stroke-width="2.2" stroke-linecap="round"/>` +
        `<line x1="${x}" y1="${MB - 8}" x2="${x}" y2="${MB - 22}" stroke="#e9c46a" stroke-width="2.2" stroke-linecap="round"/>` +
        `<circle cx="${x}" cy="${MT + 5}" r="4.6" fill="#f4a261" stroke="#0005" stroke-width=".8"/>` +
        `<circle cx="${x}" cy="${MB - 5}" r="4.6" fill="#f4a261" stroke="#0005" stroke-width=".8"/>`;
    }
    return s;
  }

  function proteina(cfg) {
    const p = cfg.prot; if (!p || !p.t) return "";
    const off = !!p.off;
    const c1 = off ? "#8b93a7" : "#c4b5fd", c2 = off ? "#5c6478" : "#7c5cff", luz = off ? "#aab1c2" : "#ede9fe";
    let s = "";
    const xis = off ? `<g><circle cx="186" cy="${MT - 2}" r="9" fill="#ef4444" stroke="#fff" stroke-width="1.5"/><path d="M182 ${MT - 6}l8 8m0-8l-8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>` : "";
    if (p.t === "canal") {
      s = `<rect x="136" y="${MT - 8}" width="17" height="64" rx="7" fill="${c1}" stroke="${c2}" stroke-width="2"/>` +
        `<rect x="167" y="${MT - 8}" width="17" height="64" rx="7" fill="${c1}" stroke="${c2}" stroke-width="2"/>` +
        `<rect x="139" y="${MT - 4}" width="4" height="56" rx="2" fill="${luz}" opacity=".7"/>` +
        (off ? `<rect x="151" y="${MT + 14}" width="18" height="20" rx="4" fill="${c2}"/>` : "");
    } else if (p.t === "carreador") {
      s = `<path d="M134 ${MT - 8}h52v10c0 14-14 16-14 22s14 8 14 22v10h-52v-10c0-14 14-16 14-22s-14-8-14-22z" fill="${c1}" stroke="${c2}" stroke-width="2" stroke-linejoin="round"/>` +
        `<path d="M139 ${MT - 3}v6c0 9 9 13 11 17" stroke="${luz}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
    } else if (p.t === "bomba") {
      s = `<rect x="133" y="${MT - 9}" width="54" height="66" rx="12" fill="${c1}" stroke="${c2}" stroke-width="2"/>` +
        `<rect x="137" y="${MT - 4}" width="5" height="56" rx="2.5" fill="${luz}" opacity=".7"/>` +
        `<rect x="146" y="${MT - 2}" width="10" height="52" rx="5" fill="${c2}" opacity=".35"/><rect x="165" y="${MT - 2}" width="10" height="52" rx="5" fill="${c2}" opacity=".35"/>` +
        `<g><circle cx="194" cy="${MB + 6}" r="11" fill="${off ? "#6b7280" : "#ec4899"}" stroke="#fff" stroke-width="1.5"/><text x="194" y="${MB + 9}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">ATP</text></g>`;
    } else if (p.t === "simporte" || p.t === "antiporte") {
      s = `<rect x="131" y="${MT - 9}" width="58" height="66" rx="12" fill="${c1}" stroke="${c2}" stroke-width="2"/>` +
        `<rect x="135" y="${MT - 4}" width="5" height="56" rx="2.5" fill="${luz}" opacity=".7"/>` +
        `<rect x="145" y="${MT - 2}" width="12" height="52" rx="6" fill="${c2}" opacity=".35"/><rect x="165" y="${MT - 2}" width="12" height="52" rx="6" fill="${c2}" opacity=".35"/>`;
    } else if (p.t === "vesicula") {
      const esp = cfg.ves, cor = "#f4a261";
      if (p.modo === "endo") {
        // receptores na superfície e bolsa se formando para dentro
        s = `<path d="M128 ${MT + 4}q0 60 32 60q32 0 32-60" fill="#1b2347" stroke="${cor}" stroke-width="7" stroke-linecap="round"/>` +
          [144, 160, 176].map(x => `<path d="M${x} ${MT + 22}v-12m-5-7l5 7l5-7" stroke="#7c5cff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("") +
          particula(esp, 160, MT + 40);
      } else {
        // vesícula encostada, abrindo para fora
        s = `<path d="M130 ${MT + 2}q0 62 30 62q30 0 30-62" fill="#1b2347" stroke="${cor}" stroke-width="7" stroke-linecap="round"/>` +
          particula(esp, 150, MT + 38) + particula(esp, 171, MT + 30) +
          `<g><circle cx="198" cy="${MB + 10}" r="11" fill="#ec4899" stroke="#fff" stroke-width="1.5"/><text x="198" y="${MB + 13}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#fff">ATP</text></g>`;
      }
    }
    return s + xis;
  }

  function glutVesicula() {
    // vesícula com GLUT4 a caminho da membrana
    return `<g><circle cx="226" cy="164" r="17" fill="#1b2347" stroke="#f4a261" stroke-width="5"/>` +
      `<rect x="218" y="156" width="16" height="16" rx="5" fill="#c4b5fd" stroke="#7c5cff" stroke-width="1.6"/>` +
      `<path d="M212 148q-14-14-24-22" stroke="#fff" stroke-width="2.2" fill="none" stroke-dasharray="4 4" stroke-linecap="round"/>` +
      `<path d="M190 132l-4-8 9 2z" fill="#fff"/></g>`;
  }

  function vazamento() {
    return `<rect x="252" y="${MT - 4}" width="7" height="56" rx="3.5" fill="#a5b4fc" stroke="#6366f1" stroke-width="1.4"/>` +
      `<rect x="265" y="${MT - 4}" width="7" height="56" rx="3.5" fill="#a5b4fc" stroke="#6366f1" stroke-width="1.4"/>`;
  }

  function fluxo(f, i) {
    const x = X[f.v || "bi"];
    const y0 = f.d === "in" ? 40 : 158, dy = f.d === "in" ? 118 : -118;
    const seta = `<path d="M${x + 15} ${f.d === "in" ? MT - 6 : MB + 6}v${f.d === "in" ? 46 : -46}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>` +
      `<path d="M${x + 15} ${f.d === "in" ? MB + 2 : MT - 2}l-5 ${f.d === "in" ? -8 : 8}h10z" fill="#fff" opacity=".85"/>`;
    if (semMov()) return seta + particula(f.e, x, f.d === "in" ? MB + 20 : MT - 20);
    const dur = 2.6 + (i % 3) * 0.35, ini = (i * 0.7).toFixed(1);
    return `<g opacity="0">${particula(f.e, x, y0)}` +
      `<animateTransform attributeName="transform" type="translate" from="0 0" to="0 ${dy}" dur="${dur}s" begin="${ini}s" repeatCount="indefinite"/>` +
      `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="${dur}s" begin="${ini}s" repeatCount="indefinite"/></g>`;
  }

  function barrado(b, i) {
    const x = X[b.v || "bi2"];
    const y0 = b.d === "in" ? 36 : 160, dy = b.d === "in" ? 24 : -24;
    const ym = b.d === "in" ? MT - 4 : MB + 4;
    const marca = `<g><circle cx="${x + 15}" cy="${ym}" r="8" fill="#ef4444" stroke="#fff" stroke-width="1.4"/><path d="M${x + 11.5} ${ym - 3.5}l7 7m0-7l-7 7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>`;
    if (semMov()) return marca + particula(b.e, x, y0 + dy);
    return marca + `<g>${particula(b.e, x, y0)}` +
      `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="1.5s" begin="${(i * 0.4).toFixed(1)}s" repeatCount="indefinite"/></g>`;
  }

  window.desenhaCena = function (cfg) {
    let s = `<svg class="cena" viewBox="0 0 ${W} ${H}" role="img" aria-label="Desenho da membrana: ${cfg.fora} em cima, ${cfg.dentro} embaixo">` +
      `<defs><linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24306b"/><stop offset="1" stop-color="#1b2552"/></linearGradient>` +
      `<linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f58"/><stop offset="1" stop-color="#1c1440"/></linearGradient></defs>` +
      `<rect width="${W}" height="${MT + 4}" fill="url(#gf)"/><rect y="${MB - 4}" width="${W}" height="${H - MB + 4}" fill="url(#gd)"/>` +
      `<rect y="${MT}" width="${W}" height="${MB - MT}" fill="#3b2a12" opacity=".55"/>`;
    s += lipidios(cfg);
    if (cfg.vaz) s += vazamento();
    s += proteina(cfg);
    if (cfg.glut) s += glutVesicula();
    const lado = (obj, l) => {
      let lista = [];
      Object.keys(obj || {}).forEach(e => { for (let i = 0; i < obj[e]; i++) lista.push(e); });
      // intercalar espécies
      const mix = []; let k = 0;
      const porE = Object.keys(obj || {}).map(e => lista.filter(x => x === e));
      while (mix.length < lista.length) { porE.forEach(a => { if (a[k] !== undefined) mix.push(a[k]); }); k++; }
      const pos = vagas(l, mix.length, cfg);
      return mix.map((e, i) => pos[i] ? particula(e, pos[i][0], pos[i][1]) : "").join("");
    };
    s += lado(cfg.pf, "f") + lado(cfg.pd, "d");
    (cfg.fl || []).forEach((f, i) => { s += fluxo(f, i); });
    (cfg.bar || []).forEach((b, i) => { s += barrado(b, i); });
    s += `<g font-weight="800" font-size="10"><rect x="4" y="3" width="${cfg.fora.length * 5.6 + 12}" height="16" rx="8" fill="#0009"/><text x="10" y="14.5" fill="#fff">${cfg.fora}</text>` +
      `<rect x="4" y="${H - 19}" width="${cfg.dentro.length * 5.6 + 12}" height="16" rx="8" fill="#0009"/><text x="10" y="${H - 7.5}" fill="#fff">${cfg.dentro}</text></g>`;
    return s + "</svg>";
  };

  window.legendaCena = function (cfg) {
    const usados = new Set();
    [cfg.pf, cfg.pd].forEach(o => Object.keys(o || {}).forEach(e => usados.add(e)));
    (cfg.fl || []).concat(cfg.bar || []).forEach(f => usados.add(f.e));
    if (cfg.ves) usados.add(cfg.ves);
    let h = [...usados].map(e => `<span class="leg"><i style="background:${window.ESPECIES[e][1]}"></i>${window.ESPECIES[e][2]}</span>`).join("");
    if (cfg.prot && cfg.prot.r) h += `<span class="leg prot"><i></i>${cfg.prot.r}</span>`;
    if (cfg.glut) h += `<span class="leg"><i style="background:#f4a261"></i>vesícula com GLUT4</span>`;
    if (cfg.vaz) h += `<span class="leg"><i style="background:#a5b4fc"></i>canais de vazamento</span>`;
    return `<div class="legenda">${h}</div>`;
  };
})();
