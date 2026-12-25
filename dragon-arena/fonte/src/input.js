// Controles: toque (dois polegares) e teclado + mouse. Um dedo por comando.
export class Controles {
  constructor(camada, ajustes) {
    this.el = camada; this.a = ajustes; this.mx = 0; this.mz = 0; this.yaw = 0; this.pitch = 0; this.tiro = false; this.esquiva = false; this.interagir = false; this.mapa = false;
    this.teclas = new Set(); this.ativo = false; this.toque = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window; this.dedos = new Map(); this.joy = null; this.aoSinal = () => { }; this.aoPausa = () => { }; this.aoTela = () => { }; this.aoAjustes = () => { }; this.giro = 0;
    this.joyEl = document.getElementById('joy'); this.joyP = document.getElementById('joy-p');
    const opt = { passive: false };
    camada.addEventListener('pointerdown', (e) => this.baixo(e), opt); addEventListener('pointermove', (e) => this.move(e), opt); addEventListener('pointerup', (e) => this.cima(e), opt); addEventListener('pointercancel', (e) => this.cima(e), opt);
    addEventListener('keydown', (e) => this.tecla(e, true)); addEventListener('keyup', (e) => this.tecla(e, false));
    addEventListener('blur', () => this.solta()); document.addEventListener('visibilitychange', () => { if (document.hidden) { this.solta(); this.aoPausa(true); } });
    addEventListener('orientationchange', () => this.solta());
    document.addEventListener('pointerlockchange', () => { this.travado = document.pointerLockElement === camada; if (!this.travado) this.tiro = false; });
    addEventListener('mousemove', (e) => { if (this.travado && this.ativo) this.olha(e.movementX, e.movementY, 0.0023); });
    camada.addEventListener('contextmenu', (e) => e.preventDefault());
    for (const b of document.querySelectorAll('[data-btn]')) this.botao(b);
  }
  // perda de foco, rotação da tela e toque interrompido nunca disparam nem confirmam nada
  solta() { this.teclas.clear(); this.dedos.clear(); this.joy = null; this.jx = this.jy = 0; this.mx = this.mz = 0; this.tiro = false; this.interagir = false; this.mapa = false; this.repousa(); for (const b of document.querySelectorAll('[data-btn].on')) b.classList.remove('on'); }
  // o controle de movimento fica sempre à vista, no canto de baixo; ao tocar, ele vai para baixo do dedo
  repousa() { const j = this.joyEl; j.hidden = !this.toque; const x = this.a.canhoto ? innerWidth - 104 : 104; j.style.left = `calc(${x}px + env(safe-area-inset-${this.a.canhoto ? 'right' : 'left'}, 0px) * ${this.a.canhoto ? -1 : 1})`; j.style.top = (innerHeight - 96) + 'px'; this.joyP.style.transform = 'translate(-50%,-50%)'; j.classList.remove('on'); }
  olha(dx, dy, k) { const s = k * (this.a.sens || 1); this.yaw -= dx * s; this.pitch = Math.max(-1.25, Math.min(1.25, this.pitch - dy * s)); }
  botao(b) {
    const nome = b.dataset.btn; const opt = { passive: false };
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (!this.ativo && !['pausa', 'tela', 'ajustes'].includes(nome)) return; b.classList.add('on'); b.setPointerCapture && b.setPointerCapture(e.pointerId);
      this.dedos.set(e.pointerId, { tipo: 'btn', nome, x: e.clientX, y: e.clientY });
      if (nome === 'tiro') this.tiro = true; if (nome === 'esquiva') this.esquiva = true; if (nome === 'interagir') this.interagir = true; if (nome === 'mapa') this.mapa = true; if (nome === 'sinal') this.aoSinal(); if (nome === 'pausa') this.aoPausa(); if (nome === 'tela') this.aoTela(); if (nome === 'ajustes') this.aoAjustes(); if (nome === 'virar') this.giro = Math.PI; }, opt);
  }
  baixo(e) {
    if (!this.ativo) return; e.preventDefault();
    if (e.pointerType === 'mouse') { if (!this.travado) { this.el.requestPointerLock && this.el.requestPointerLock(); return; } if (e.button === 0) this.tiro = true; return; }
    const esq = (e.clientX < innerWidth * 0.45) !== !!this.a.canhoto;
    if (esq && !this.joy) { this.joy = { id: e.pointerId, x: e.clientX, y: e.clientY }; this.dedos.set(e.pointerId, { tipo: 'joy' }); this.joyEl.hidden = false; this.joyEl.classList.add('on'); this.joyEl.style.left = e.clientX + 'px'; this.joyEl.style.top = e.clientY + 'px'; this.joyP.style.transform = 'translate(-50%,-50%)'; }
    else this.dedos.set(e.pointerId, { tipo: 'olhar', x: e.clientX, y: e.clientY });
  }
  move(e) {
    const d = this.dedos.get(e.pointerId); if (!d) return; if (this.ativo) e.preventDefault();
    if (d.tipo === 'joy') { const R = 56; let dx = e.clientX - this.joy.x, dy = e.clientY - this.joy.y; const l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; } this.jx = dx / R; this.jy = dy / R; this.joyP.style.transform = `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`; }
    else if (d.tipo === 'olhar' || (d.tipo === 'btn' && d.nome === 'tiro')) { this.olha(e.clientX - d.x, e.clientY - d.y, 0.0058); d.x = e.clientX; d.y = e.clientY; }
  }
  cima(e) {
    if (e.pointerType === 'mouse' && e.button === 0) this.tiro = false;
    const d = this.dedos.get(e.pointerId); if (!d) return; this.dedos.delete(e.pointerId);
    if (d.tipo === 'joy') { this.joy = null; this.jx = this.jy = 0; this.repousa(); }
    if (d.tipo === 'btn') { const b = document.querySelector(`[data-btn="${d.nome}"]`); b && b.classList.remove('on'); if (d.nome === 'tiro') this.tiro = false; if (d.nome === 'interagir') this.interagir = false; if (d.nome === 'mapa') this.mapa = false; }
  }
  tecla(e, baixo) {
    const k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) && this.ativo) e.preventDefault();
    if (baixo) { if (e.repeat) return; this.teclas.add(k); if (k === 'p' || k === 'escape') this.aoPausa(); if (k === 'f') this.aoTela(); if (!this.ativo) return; if (k === ' ') this.esquiva = true; if (k === 'q') this.aoSinal(); } else this.teclas.delete(k);
  }
  // aplica no comando do personagem (movimento no espaço do mundo, a partir do olhar)
  aplica(cmd) {
    const t = this.teclas; let fx = (this.jx || 0), fz = (this.jy || 0);
    // modo "girar": o controle esquerdo anda para a frente e para trás e vira para os lados (quem nunca jogou tiro no celular se acha melhor assim)
    if (this.a.modo !== 'lado' && (fx || fz)) { const zm = 0.2; const ax = Math.abs(fx); const g = ax > zm ? Math.sign(fx) * Math.pow((ax - zm) / (1 - zm), 1.35) : 0; this.yaw -= g * 2.7 * (this.a.sens || 1) / 30; fz = Math.abs(fz) > 0.16 ? fz : 0; fx = 0; }
    if (this.giro > 0) { const d = Math.min(this.giro, Math.PI / 7); this.yaw += d; this.giro -= d; } // meia-volta em 7 passos
    if (t.has('w') || t.has('arrowup')) fz -= 1; if (t.has('s') || t.has('arrowdown')) fz += 1; if (t.has('a') || t.has('arrowleft')) fx -= 1; if (t.has('d') || t.has('arrowright')) fx += 1;
    const l = Math.hypot(fx, fz); if (l > 1) { fx /= l; fz /= l; }
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw); cmd.mx = fx * c + fz * s; cmd.mz = -fx * s + fz * c;
    cmd.yaw = this.yaw; cmd.pitch = this.pitch; cmd.tiro = this.tiro; if (this.esquiva) { cmd.esquiva = true; this.esquiva = false; }
    cmd.interagir = this.interagir || t.has('r'); this.mostraMapa = this.mapa || t.has('e');
  }
}
