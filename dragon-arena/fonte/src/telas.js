// Telas fora da partida: início, preparo, manual, ajustes e resultado.
import { EQUIPES, CONFRONTOS, NIVEIS, PERFIS } from './config.js';

const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const IC = {
  rescue: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.4-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v5M9.5 11.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  zero: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 13V8M9 2h6M12 2v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  dom: '<svg viewBox="0 0 24 24"><path d="M5 21V4M5 5h12l-3 4 3 4H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
};
const MODOS = {
  resgate: { nome: 'RESCUE', sub: 'Operação Resgate', frase: 'Leve três pessoas até a saída. Na volta, impeça que saiam.', tempo: '2 rodadas de 3 min', cls: 'r', ic: IC.rescue },
  zero: { nome: 'ZERO', sub: 'Contagem regressiva', frase: 'Esconda o núcleo e saia a tempo. Na volta, ache e desligue.', tempo: '2 rodadas de 2 min', cls: 'z', ic: IC.zero },
  dominio: { nome: 'DOMINATION', sub: 'Setores', frase: 'Conquiste a casa cômodo por cômodo e mantenha a equipe de pé.', tempo: '1 partida de 3 min', cls: 'd', ic: IC.dom },
};
export { MODOS };
const BT_TELA = '<button class="b3 mini escuro" data-a="tela" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>';
const ASSINA = '© Studio Dragon Games · Criação e Desenvolvimento · Prof. Mário César Nascimento, PhD';

export class Telas {
  constructor(J) { this.J = J; this.raiz = document.getElementById('telas'); }
  mostra(html, vidro = false) { this.raiz.innerHTML = ''; const t = el(`<div class="tela${vidro ? ' vidro' : ''}">${html}</div>`); this.raiz.appendChild(t); this.raiz.classList.add('on'); t.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { this.J.som.liga(); this.J.som.toca('toque'); if (b.dataset.a === 'tela') this.J.telaCheia(); } }); return t; }
  fecha() { this.raiz.classList.remove('on'); this.raiz.innerHTML = ''; }
  aviso(txt) { const a = el(`<div style="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:70;background:rgba(6,12,28,.94);border:2px solid var(--ouro);padding:9px 14px;border-radius:14px;font-weight:800;font-size:13.5px;max-width:86vw;text-align:center">${txt}</div>`); document.body.appendChild(a); setTimeout(() => a.remove(), 4200); }
  carregando(p, txt) { if (!this.car) { this.car = this.mostra(`<div style="height:100%;display:grid;place-items:center;text-align:center"><div style="width:min(440px,84vw)"><div class="tit" style="font-size:clamp(30px,9vh,56px);color:var(--ouro);text-shadow:0 3px 0 #5a3a08">DRAGON ARENA</div><p class="nota" id="car-t"></p><div class="barra"><i id="car-b"></i></div></div></div>`); } const b = document.getElementById('car-b'); if (b) { b.style.width = Math.round(p * 100) + '%'; document.getElementById('car-t').textContent = txt; } }
  erro(txt) { this.car = null; const t = this.mostra(`<div style="height:100%;display:grid;place-items:center;text-align:center"><div><p style="max-width:70vw">${txt}</p><button class="b3">Tentar de novo</button></div></div>`); t.querySelector('button').onclick = () => location.reload(); }
  par() { return CONFRONTOS[this.J.confronto].map((id) => EQUIPES[id]); }

  // ---------- início: sempre com o nome das duas equipes
  inicio() {
    this.car = null; const [a, b] = this.par(); const J = this.J;
    const t = this.mostra(`
      <div class="topo"><div class="tit">DRAGON ARENA<small>Um jogo de equipes. Três maneiras de vencer.</small></div>
        <button class="b3 mini escuro" data-a="manual" aria-label="Como jogar"><b style="font-family:Cinzel;font-size:20px">i</b></button>
        <button class="b3 mini escuro" data-a="ajustes" aria-label="Ajustes"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
        <button class="b3 mini escuro" data-a="tela" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>
      <div class="duelo"><figure><img src="assets/equipes/${a.id}-anim.webp" alt=""><figcaption style="color:${a.cor}">${a.nome}</figcaption></figure><div class="x">×</div><figure><img src="assets/equipes/${b.id}-anim.webp" alt=""><figcaption style="color:${b.cor}">${b.nome}</figcaption></figure></div>
      <div class="modos">${Object.entries(MODOS).map(([id, m]) => { const q = (J.guarda.le('vitorias', {})[id]) || {}; return `<button class="modo ${m.cls}" data-modo="${id}">${m.ic}<b>${m.nome}</b><span>${m.frase}</span><i>${m.tempo}</i><em class="estrelas" aria-label="Níveis já vencidos: ${NIVEIS.filter((n, i) => q[i]).length} de 5">${NIVEIS.map((n, i) => `<u class="${q[i] ? 'on' : ''}">★</u>`).join('')}</em></button>`; }).join('')}</div>
      ${(() => { const u = J.guarda.le('ultimo', null); return u ? `<div class="ultimo"><b>Sua última partida</b> · ${u.modo} no nível ${u.nivel} · ${u.a} ${u.pa.toLocaleString('pt-BR')} × ${u.pb.toLocaleString('pt-BR')} ${u.b} · ${u.venceu > 0 ? 'sua equipe venceu' : (u.venceu < 0 ? 'sua equipe perdeu' : 'empate')} · você: ${u.mira === null ? 'sem tiros' : 'mira ' + u.mira + '%'}, derrubou ${u.elim}, caiu ${u.quedas}, missão ${u.missao}</div>` : ''; })()}
      <div class="linha"><button class="b3 escuro" data-a="treino">Treino de 60 s · andar, mirar e atirar</button><span class="nota" style="margin-left:auto;text-align:right">Cenário: A Casa da Costa · teste ${J.VERSAO}<br>${ASSINA}</span></div>`);
    t.onclick = (e) => { const b2 = e.target.closest('button'); if (!b2) return; if (b2.dataset.modo) this.preparo(b2.dataset.modo); const a2 = b2.dataset.a; if (a2 === 'manual') this.manual(false); if (a2 === 'ajustes') this.ajustes(() => this.inicio()); if (a2 === 'treino') J.comeca({ modo: 'treino', nivel: 0, lado: J.escolha.lado || 0, treino: true }); };
  }

  // ---------- preparo: equipe, formato, cenário e nível
  preparo(modo) {
    const J = this.J; const [a, b] = this.par(); const M = MODOS[modo]; let lado = J.escolha.lado || 0, nivel = J.escolha.nivel ?? 2; let perfis = J.sorteiaPerfis();
    const desenha = () => {
      const eq = [a, b]; const meus = perfis.slice(0, 2).map((p) => PERFIS.find((x) => x.id === p));
      const t = this.mostra(`
        <div class="topo"><button class="b3 mini escuro" data-a="volta" aria-label="Voltar">‹</button><div class="tit">${M.nome}<small>${M.sub} · ${M.tempo}</small></div>${BT_TELA}<button class="b3" data-a="vai" style="font-size:18px;padding:12px 26px">Começar</button></div>
        <div class="grade2">
          <div class="cx"><h3>Sua equipe nesta partida</h3><div class="lados">${eq.map((e, i) => `<button class="b3 ${i === lado ? 'sel' : 'escuro'}" data-lado="${i}"><img src="assets/equipes/${e.id}-p.webp" alt=""><span>${e.nome}</span></button>`).join('')}</div>
            <p class="nota" style="margin:8px 0 0">Você joga com <b>${meus[0].nome}</b> e <b>${meus[1].nome}</b>. ${meus[0].dica} ${meus[1].dica}</p></div>
          <div class="cx"><h3>Nível dos personagens virtuais</h3><div class="chips">${NIVEIS.map((n, i) => `<button class="b3 ${i === nivel ? '' : 'escuro'}" data-nivel="${i}">${n.nome}${((J.guarda.le('vitorias', {})[modo]) || {})[i] ? ' <span class="est1">★</span>' : ''}</button>`).join('')}</div>
            <p class="nota" style="margin:8px 0 0">Todo mundo tem a mesma vida, velocidade e arma. O nível muda só a rapidez da reação e a pontaria. No Aprendiz e no Iniciante, os adversários demoram mais para reagir a você.</p></div>
          <div class="cx"><h3>Formato</h3><div class="chips"><button class="b3">Solo</button><button class="b3 escuro trava" disabled>Cooperativo</button><button class="b3 escuro trava" disabled>Competitivo</button><button class="b3 escuro trava" disabled>Sala</button></div><p class="nota" style="margin:8px 0 0">Você, dois aliados virtuais e três adversários virtuais.</p></div>
          <div class="cx"><h3>Cenário</h3><div class="chips"><button class="b3">A Casa da Costa</button><button class="b3 escuro trava" disabled>Agência 0688</button><button class="b3 escuro trava" disabled>VestChip</button><button class="b3 escuro trava" disabled>Museu Mosaico</button></div></div>
        </div>`);
      t.onclick = (e) => { const b2 = e.target.closest('button'); if (!b2 || b2.disabled) return; if (b2.dataset.lado !== undefined) { lado = +b2.dataset.lado; desenha(); } if (b2.dataset.nivel !== undefined) { nivel = +b2.dataset.nivel; desenha(); } if (b2.dataset.a === 'volta') this.inicio(); if (b2.dataset.a === 'vai') { J.escolha.lado = lado; J.escolha.nivel = nivel; J.comeca({ modo, nivel, lado, perfis }); } };
    };
    desenha();
  }

  manual(primeira) {
    const J = this.J; const tq = J.toque;
    const t = this.mostra(`
      <div class="topo"><div class="tit">Como jogar<small>Dragon Arena · três contra três</small></div>${BT_TELA}<button class="b3" data-a="ok" style="font-size:18px;padding:12px 26px">Entendi</button></div>
      <div class="grade2 manual">
        <div class="cx"><p class="gancho">A casa inteira é o seu esconderijo.</p><p>Nesta partida você joga em uma equipe de três, em primeira pessoa. Parede, porta, móvel e canto de quarto servem para você se esconder e surpreender.</p>
          <ul><li><b>Andar e virar:</b> ${tq ? 'polegar esquerdo no controle redondo. Para a frente anda, para os lados vira, para trás dá ré' : 'W A S D ou setas'}.</li><li><b>Mirar:</b> ${tq ? 'arraste o polegar direito em qualquer lugar da metade direita' : 'clique na tela e mova o mouse'}.</li><li><b>Atirar:</b> ${tq ? 'botão vermelho (dá para mirar arrastando em cima dele)' : 'botão esquerdo do mouse'}.</li><li><b>Esquiva:</b> ${tq ? 'botão Esquiva' : 'Espaço'}. Volta a cada 4 s.</li><li><b>Interagir:</b> ${tq ? 'segure o botão' : 'segure R'} perto do que brilha.</li><li><b>Mapa:</b> ${tq ? 'segure o botão' : 'segure E'}. <b>Sinal:</b> ${tq ? 'botão Sinal' : 'Q'} para pedir algo aos aliados.</li>${tq ? '<li><b>Meia-volta:</b> vira de costas de uma vez. <b>Engrenagem:</b> muda tamanho e transparência dos botões no meio da partida.</li>' : ''}</ul></div>
        <div class="cx"><p>O lançador tem <b>3 cargas</b>, alcança <b>8 passos</b> e cada acerto tira 25 de 100. As cargas voltam sozinhas.</p>
          <p><b style="color:#7dffa8">RESCUE</b> · leve as três pessoas até a extração. Depois os papéis trocam.</p>
          <p><b style="color:#ff8a78">ZERO</b> · sua equipe esconde o núcleo e precisa sair antes do zero. Depois é a sua vez de achar e desligar.</p>
          <p><b style="color:#8fb6ff">DOMINATION</b> · fique dentro de um setor para pintar com a cor da sua equipe. Quem cai menos ganha um bônus.</p>
          <p><b style="color:var(--ouro)">Caiu?</b> Em Rescue e Zero você tem uma vida por rodada. Fora dela, você vira o comando: acompanha um aliado e dá as ordens.</p>
          <p class="nota">Derrubar adversário não dá ponto. O que vale é a missão.</p><p class="nota">${ASSINA}</p></div>
      </div>`);
    t.onclick = (e) => { const b2 = e.target.closest('button'); if (b2 && b2.dataset.a === 'ok') { J.guarda.grava('manualVisto', true); if (J.partida) { this.fecha(); J.hud.pausa(true); } else this.inicio(); } };
  }

  ajustes(volta) {
    const J = this.J, a = J.ajustes; const linha = (id, nome, min, max, passo, v, fmt) => `<label class="ajuste"><span>${nome}</span><input type="range" data-k="${id}" min="${min}" max="${max}" step="${passo}" value="${v}"><b data-v="${id}">${fmt(v)}</b></label>`;
    const fm = { sens: (v) => (+v).toFixed(1) + '×', bs: (v) => Math.round(v * 100) + '%', bo: (v) => Math.round((1 - v) * 100) + '%', volume: (v) => Math.round(v * 100) + '%' };
    const desenha = () => {
      const t = this.mostra(`
        <div class="topo"><button class="b3 mini escuro" data-a="volta" aria-label="Voltar">‹</button><div class="tit">Ajustes<small>Tudo fica guardado neste aparelho</small></div>${BT_TELA}<button class="b3 escuro" data-a="padrao">Restaurar</button></div>
        <div class="grade2"><div class="cx"><h3>Controles</h3>${linha('sens', 'Sensibilidade da mira', 0.5, 2, 0.1, a.sens, fm.sens)}${linha('bs', 'Tamanho dos botões', 0.6, 1.5, 0.05, a.bs, fm.bs)}${linha('bo', 'Transparência dos botões', 0.15, 1, 0.05, a.bo, fm.bo)}
          <p class="nota" style="margin:8px 0 4px"><b>Controle esquerdo</b></p><div class="chips"><button class="b3 ${a.modo !== 'lado' ? '' : 'escuro'}" data-m="girar">Anda e vira</button><button class="b3 ${a.modo === 'lado' ? '' : 'escuro'}" data-m="lado">Anda de lado</button></div>
          <p class="nota" style="margin:4px 0 0">${a.modo !== 'lado' ? 'Para a frente anda, para os lados vira, para trás dá ré.' : 'Padrão dos jogos de tiro: o esquerdo só anda e o direito vira.'} Arrastar na metade direita da tela sempre vira e mira.</p>
          <div class="chips" style="margin-top:8px"><button class="b3 ${a.canhoto ? '' : 'escuro'}" data-t="canhoto">Espelhar para canhoto</button><button class="b3 ${a.assist ? '' : 'escuro'}" data-t="assist">Ajuda de mira (até 4°)</button></div></div>
        <div class="cx"><h3>Imagem e som</h3><div class="chips">${[['baixa', 'Leve'], ['media', 'Equilibrada'], ['alta', 'Detalhada']].map(([k, n]) => `<button class="b3 ${a.qualidade === k ? '' : 'escuro'}" data-q="${k}">${n}</button>`).join('')}</div>${linha('volume', 'Volume', 0, 1, 0.05, a.volume, fm.volume)}
          <div class="chips" style="margin-top:8px"><button class="b3 ${a.vibra ? '' : 'escuro'}" data-t="vibra">Vibração</button></div><p class="nota" style="margin:8px 0 0">A ajuda de mira só puxa para quem já está visível bem na sua frente. Nunca mostra quem está escondido.</p></div></div>`);
      t.oninput = (e) => { const k = e.target.dataset.k; if (!k) return; a[k] = +e.target.value; t.querySelector(`[data-v="${k}"]`).textContent = fm[k](a[k]); this.aplica(); };
      t.onclick = (e) => { const b2 = e.target.closest('button'); if (!b2) return; if (b2.dataset.m) { a.modo = b2.dataset.m; this.aplica(); desenha(); } if (b2.dataset.t) { a[b2.dataset.t] = !a[b2.dataset.t]; this.aplica(); desenha(); } if (b2.dataset.q) { a.qualidade = b2.dataset.q; J.cena.qualidade = a.qualidade; J.cena.redimensiona(); this.aplica(); desenha(); } if (b2.dataset.a === 'padrao') { Object.assign(a, { modo: 'girar', sens: 1, bs: 1, bo: 0.9, canhoto: false, assist: J.toque, qualidade: 'media', volume: 0.8, vibra: true }); J.cena.qualidade = 'media'; J.cena.redimensiona(); this.aplica(); desenha(); } if (b2.dataset.a === 'volta') volta(); };
    };
    desenha();
  }
  aplica() { const a = this.J.ajustes; document.documentElement.style.setProperty('--bs', a.bs); document.documentElement.style.setProperty('--bo', a.bo); document.body.classList.toggle('canhoto', !!a.canhoto); this.J.guarda.grava('ajustes', a); if (this.J.partida) this.J.partida.o.assist = a.assist; }

  // ---------- resultado: mostra a conta do placar
  resultado(m) {
    const J = this.J; const h = m.humano; const eq = m.equipes; const v = m.vencedor(); const meu = h.time; const f = (n) => Math.round(n).toLocaleString('pt-BR');
    const titulo = m.o.modo === 'treino' ? 'Treino concluído' : (v < 0 ? 'Empate' : (v === meu ? 'Vitória da ' + eq[v].nome : 'Vitória da ' + eq[v].nome));
    let conta = '';
    if (m.o.modo === 'dominio') { const d = m.historico[0].detalhe; conta = `<table class="res"><tr><th>Equipe</th><th>Domínio médio</th><th>Base</th><th>Quedas</th><th>Fator</th><th>Final</th></tr>${[0, 1].map((t) => `<tr><td style="color:${eq[t].cor}"><b>${eq[t].curto}</b></td><td>${d.dominioMedio[t]}%</td><td>${f(d.bruto[t])}</td><td>${d.mortes[t]}</td><td>× ${d.fator[t].toFixed(2).replace('.', ',')}</td><td><b>${f(m.placar[t])}</b></td></tr>`).join('')}</table><p class="nota">Base = um ponto por ponto percentual de área dominada, a cada segundo. O fator premia a equipe que caiu menos (até 15%).${d.prorrogou ? ' Houve prorrogação de 30 s.' : ''} A liderança mudou ${d.trocas} ${d.trocas === 1 ? 'vez' : 'vezes'}.</p>`; }
    else if (m.o.modo === 'zero') { conta = `<table class="res"><tr><th>Rodada</th><th>O que aconteceu</th><th>${eq[0].curto}</th><th>${eq[1].curto}</th></tr>${m.historico.map((r, i) => `<tr><td>${i + 1} · ativou: <b style="color:${eq[r.detalhe.ativa].cor}">${eq[r.detalhe.ativa].curto}</b></td><td>${r.motivo}${r.detalhe.vencedor >= 0 ? ` · 100 × ${String(r.detalhe.fator).replace('.', ',')} (${r.detalhe.sobreviventes} de pé)` : ''}</td><td>${f(r.pontos[0])}</td><td>${f(r.pontos[1])}</td></tr>`).join('')}<tr><td colspan="2"><b>Soma das duas rodadas</b></td><td><b>${f(m.placar[0])}</b></td><td><b>${f(m.placar[1])}</b></td></tr></table><p class="nota">Quem cumpre a missão ganha 100 × o fator de sobreviventes: 1 de pé vale ×1, 2 valem ×1,5 e 3 valem ×2.</p>`; }
    else if (m.o.modo === 'resgate') { conta = `<table class="res"><tr><th>Rodada</th><th>Fim</th><th>Extraídas</th><th>${eq[0].curto}</th><th>${eq[1].curto}</th></tr>${m.historico.map((r, i) => `<tr><td>${i + 1} · resgate: <b style="color:${eq[r.detalhe.resgate].cor}">${eq[r.detalhe.resgate].curto}</b></td><td>${r.motivo}</td><td>${r.detalhe.extraidas} de 3</td><td>${f(r.pontos[0])}</td><td>${f(r.pontos[1])}</td></tr>`).join('')}<tr><td colspan="3"><b>Soma das duas rodadas</b></td><td><b>${f(m.placar[0])}</b></td><td><b>${f(m.placar[1])}</b></td></tr></table><p class="nota">Resgate: 50 por pessoa extraída. Contenção: 50 por pessoa que ficou. Os dois multiplicam pelo fator de quem terminou de pé (×1, ×1,5 ou ×2).</p>`; }
    else { const d = m.historico[0].detalhe; conta = `<p>Você acertou <b>${d.acertos}</b> de <b>${d.tiros}</b> pulsos e derrubou <b>${d.quedas}</b> alvos.</p>`; }
    const linhas = m.ch.filter((c) => m.o.modo !== 'treino' || !c.bot).map((c) => `<tr><td style="color:${eq[c.time].cor}"><b>${c.nome}</b>${c.bot ? ` <span class="nota">${PERFIS.find((p) => p.id === c.perfil).nome}</span>` : ''}</td><td>${c.st.tiros ? Math.round(c.st.acertos * 100 / c.st.tiros) + '%' : '—'}</td><td>${c.st.elim}</td><td>${c.st.quedas}</td><td>${c.st.objetivo + c.st.ajuda}</td></tr>`).join('');
    if (m.o.modo !== 'treino' && v === meu) { const q = J.guarda.le('vitorias', {}); (q[m.o.modo] = q[m.o.modo] || {})[m.o.nivel] = (q[m.o.modo][m.o.nivel] || 0) + 1; J.guarda.grava('vitorias', q); }
    if (m.o.modo !== 'treino') J.guarda.grava('ultimo', { modo: MODOS[m.o.modo].nome, a: eq[0].nome, b: eq[1].nome, pa: Math.round(m.placar[0]), pb: Math.round(m.placar[1]), nivel: NIVEIS[m.o.nivel].nome, mira: h.st.tiros ? Math.round(h.st.acertos * 100 / h.st.tiros) : null, elim: h.st.elim, quedas: h.st.quedas, missao: h.st.objetivo + h.st.ajuda, venceu: v < 0 ? 0 : (v === meu ? 1 : -1) });
    const estrelaNova = m.o.modo !== 'treino' && v === meu && ((J.guarda.le('vitorias', {})[m.o.modo]) || {})[m.o.nivel] === 1;
    const t = this.mostra(`
      <div class="faixa" style="border:2px solid ${v >= 0 ? eq[v].cor : '#fff'}">${v >= 0 ? `<img src="assets/equipes/${eq[v].id}-p.webp" alt="">` : ''}<div><b>${titulo}</b><div class="nota">${m.o.modo === 'treino' ? 'Agora escolha uma missão.' : `${eq[0].nome} ${f(m.placar[0])} × ${f(m.placar[1])} ${eq[1].nome}`}${estrelaNova ? ` · <b style="color:var(--ouro)">★ Primeira vitória em ${MODOS[m.o.modo].nome} no nível ${NIVEIS[m.o.nivel].nome}</b>` : ''}</div></div>
        <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">${m.o.modo !== 'treino' ? '<button class="b3" data-a="rev">Revanche</button><button class="b3 escuro" data-a="sort">Sortear perfis</button>' : ''}<button class="b3 azul" data-a="prox">${m.o.modo === 'treino' ? 'Escolher missão' : 'Próximo confronto'}</button>${BT_TELA}</div></div>
      <div class="grade2"><div class="cx"><h3>${m.o.modo === 'treino' ? 'Seu treino' : 'A conta do placar'}</h3>${conta}</div>${m.o.modo === 'treino' ? '<div class="cx"><h3>Antes da primeira missão</h3><p class="nota" style="font-size:14px">A mira fica vermelha quando o alvo está no alcance de 8 passos. São 3 cargas: atire, mude de lugar e espere voltar. Parede e móvel protegem você do pulso.</p></div>' : `<div class="cx"><h3>Quem fez o quê</h3><table class="res"><tr><th>Participante</th><th>Mira</th><th>Derrubou</th><th>Caiu</th><th>Missão</th></tr>${linhas}</table><p class="nota">O perfil dos adversários só aparece aqui, depois da partida.</p></div>`}</div>`, true);
    t.onclick = (e) => { const b2 = e.target.closest('button'); if (!b2) return; const o = J.opcoes; if (b2.dataset.a === 'rev') J.comeca(o); if (b2.dataset.a === 'sort') J.comeca(Object.assign({}, o, { perfis: J.sorteiaPerfis() })); if (b2.dataset.a === 'prox') { if (m.o.modo !== 'treino') J.proximoConfronto(); J.sai(); } };
  }
}
