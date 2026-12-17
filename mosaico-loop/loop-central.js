/* Loop · A Máquina (camada central). Dados em loop-central-dados.js (LC_DADOS).
   O defeito (uma de 5 causas) e os números do conserto são sorteados pela semente da partida. Tudo roda no aparelho de cada pessoa:
   a dupla coopera falando (palavra da dupla que gira a cada 30 s; código da chave; janela do raio).
   Estado em state.lc (por noite). Ver docs/LOOP-CENTRAL.md. */
const LC = LC_DADOS;
const LC_PID = Object.fromEntries(LC.pistas.map(p => [p.id, p]));
const LC_AT = Object.fromEntries(LC.atividades_coop.map(a => [a.id, a]));
const LC_NOME = {A_calibrar:'Falta ajustar', B_potencia:'Falta força', C_ancora:'Peça errada na base', D_fusivel:'Alguém desligou de propósito', E_dois:'Dois defeitos juntos'};
// Ícones: miniatura 3D da peça quando existe objeto da história ('img:PEÇA'); senão, ícone 3D próprio do Loop em museu/icones/ui ('img:ui/nome'). Não há mais emoji provisório (docs/ICONES-A-GERAR.md).
const LC_BASE = new URL('.', (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) || location.href);
const lcIc = n => new URL('museu/icones/' + n + '.webp', LC_BASE).href;
const lcFicha = (x, cls) => '<span class="ic3d' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (String(x).startsWith('img:') ? '<img src="' + lcIc(x.slice(4)) + '" alt="" loading="lazy">' : x) + '</span>';
const lcFichaSala = (id, cls) => lcFicha('img:' + ((typeof sala === 'function' && sala(id) && sala(id).peca) || 'ui/caderno'), cls);
const LC_ICONE = {A_calibrar:'img:ui/falta-ajustar', B_potencia:'img:Q01', C_ancora:'img:V11', D_fusivel:'img:M03', E_dois:'img:ui/dois-defeitos'};
const lcEtqClasse = e => /^SINAL/i.test(e || '') ? 'sinal' : /^LEITURA COMPLETA/i.test(e || '') ? 'completa' : /^LEITURA/i.test(e || '') ? 'normal' : /^MANUAL/i.test(e || '') ? 'manual' : 'outra';
const lcEtqIcone = e => '<img class="lc-etq-ic" src="' + lcIc(/^MANUAL/i.test(e) ? 'ui/manual' : /^SINAL/i.test(e) ? 'ui/sinal' : /^LEITURA COMPLETA/i.test(e) ? 'T01' : 'ui/leitura-normal') + '" alt="">';
const LC_CAUSAS = ['A_calibrar','B_potencia','C_ancora','D_fusivel','E_dois'];
// Valores do conserto sorteados pela semente (nada para decorar entre partidas). Os textos trazem marcadores {dia}, {hora}, {reg}...
let LC_VC = null;
function lcVals(){
 const chave = state.caseIndex + ':' + semente(); if (LC_VC && LC_VC.k === chave) return LC_VC;
 const h = k => hashTxt('v' + k + ':' + chave), mm = x => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
 const dia = 9 + Math.floor(h('d') * 17), off = [-10, -5, 0, 5, 10][Math.floor(h('h') * 5)], R = 70 + off;
 const ordem = ['1-2-3','1-3-2','2-1-3','2-3-1','3-1-2','3-2-1'][Math.floor(h('o') * 6)], cp = [[1,2,3],[2,3,1],[3,1,2]][Math.floor(h('c') * 3)], reg = 105 + Math.floor(h('r') * 890);
 return LC_VC = {k:chave, off, dia, dia_a:dia - 4, dia_b:dia - 2, hora:mm(R), hora3:mm(R + 3), j0:mm(R - 6), j1:mm(R + 10), reg, reg_inv:String(reg).split('').reverse().join(''), ordem, ordem_txt:ordem.split('-').join(', depois '), ch:cp[0], ch_b:cp[1], ch_c:cp[2]};
}
const lcTok = t => String(t).replace(/\{(dia_a|dia_b|dia|hora3|hora|j0|j1|reg_inv|reg|ordem_txt|ordem|ch_b|ch_c|ch)\}/g, (m, k) => lcVals()[k]);
const lcValor = k => { const v = lcVals(); return ({dia_da_troca:v.dia, hora_do_apagao:v.hora, tombo:v.reg, ordem_circuito:v.ordem, chave_do_raio:v.ch})[k] ?? LC.valores[k]; };
const lcT = p => { const t = p.segundo_min || 0; return (t >= 60 && t <= 100) ? t + lcVals().off : t; };
window.lcTok = lcTok;
const LC_JANELA = {get 0(){ return 64 + lcVals().off; }, get 1(){ return 80 + lcVals().off; }};
const lcCausa = () => LC.causas_jogaveis[Math.floor(hashTxt('lc' + state.caseIndex + ':' + semente()) * LC.causas_jogaveis.length)];
function lcS(){
 if (!state.lc || state.lc.ci !== state.caseIndex) state.lc = {ci:state.caseIndex, anexos:{}, diag:null, conserto:null, ensaio:[], meio:{}, revelado:null, chao:{}, eco:null, mao:null, chaoUsado:false, recebeu:{}, debitos:{}, feitas:{}};
 state.lc.meio ||= {};
 return state.lc;
}
const lcAlvos = () => { const a = LC.conserto_por_causa[lcCausa()] || []; return Array.isArray(a) ? a : [a]; };
const lcMeioPendente = A => { const al = lcAlvos(), s = lcS(); return al.length > 1 && al.includes(A.id) && !al.filter(o => o !== A.id).every(o => s.meio[o] && s.meio[o] < state.loop); };   // um conserto por volta, com ou sem dupla
const lcVmin = A => (lcAlvos().length > 1 && lcAlvos().includes(A.id)) ? LC.regras.E_volta_min_meio : A.volta_min;
const lcFmt = k => LC.formato_valores[k] || {};
function lcNorm(k, v){
 v = String(v).trim().toLowerCase(); const t = lcFmt(k).tipo, dig = v.replace(/\D/g, '');
 if (t === 'hora') { v = v.replace(/[hm.,;-]/g, ':').replace(/[s:]+$/, ''); if (v.includes(':')) { const [a, b] = v.split(':'); return [String(Number(a) * 60 + Number(b || 0))]; } return dig ? [String(Number(dig))] : []; }
 if (t === 'numero') return dig ? [String(Number(dig))] : [];
 if (t === 'sequencia') return dig ? [dig.split('').join('-')] : [];
 return [v];
}
function lcConfere(A, vals){
 const erradas = A.valores_pedidos.filter((k, i) => { const esp = lcNorm(k, lcValor(k)), got = lcNorm(k, vals[i] ?? ''); return !esp.some(x => got.includes(x)); });
 return {certos:A.valores_pedidos.length - erradas.length, tot:A.valores_pedidos.length, erradas};
}
// Valores errados: a máquina só diz quantos estão certos, nunca qual está errado. O formato de cada valor aparece dentro do campo.
const lcMsgErro = (A, r, custo) => 'A MÁQUINA NÃO REAGE: ' + (r.tot === 1 ? 'o valor não confere. ' : r.certos + ' de ' + r.tot + (r.certos === 1 ? ' certo. ' : ' certos. ')) + (state.loop <= 4 ? 'Era ensaio: você só gastou a energia.' : 'Você gastou ' + custo + ' de energia.');
const lcAtiva = x => !x.soNaCausa || x.soNaCausa.includes(lcCausa());
const lcId = id => 'lc-' + id;
const lcTem = id => (state.clues || []).some(c => c.id === lcId(id));
const LC_PROVAS_NOITE = ['prova_falsa','trajeto','cracha'];
const lcTemGrupo = g => (LC.grupos_fonte[g]?.fontes || []).some(lcTem) ||
 (LC_PROVAS_NOITE.includes(g) && !!window.Otto?.prova?.(g));
const lcSeg = () => state.phase === 'playing' ? (state.duration - (state.endAt - (window.coop?.now() ?? Date.now())) / 1000) * 300 / state.duration : 0;
// ---- glossário na palavra: uma letrinha "?" ao lado do termo difícil abre e fecha a explicação ali mesmo (mesmo jeito do "i" das regras)
const LC_GLOS = [
  ['roleta de entradas?', 'A roleta da entrada, a que gira quando você passa.'],
 ['disjuntor(?:es)?', 'A chave do quadro de luz que desarma quando algo dá errado.'],
 ['fusíve(?:l|is)(?:-mestre)?', 'Peça pequena que queima para proteger a energia.'],
 ['patrocin(?:ador(?:es)?|io)', 'Quem paga as despesas do museu e aparece com o nome numa exposição.'],
 ['restauro', 'Consertar uma obra antiga.'],
 ['dossiê', 'A página da Máquina onde você prova o defeito com pistas, uma leitura completa ou o laudo da investigação.'],
 ['eco', 'O som que volta. Aqui, a gravação que a máquina guarda.'],
 ['sinais?', 'Pista que mostra o que está errado na máquina.'],
 ['leituras? norma(?:l|is)', 'Pista que mostra uma parte da máquina que está bem. Ela afasta outro defeito.', 1],
 ['etiquetas?', 'O tipo da pista. Duas pistas com a mesma etiqueta valem um sinal só.', 1],
 ['ensaio', 'Treino do conserto. A pane dupla já exige uma intervenção na terceira ou quarta volta.', 1]
].map(([re, txt, jogo]) => ({re: new RegExp('(?<![\\p{L}])(' + re + ')(?![\\p{L}])', 'iu'), txt, jogo: !!jogo}));   // jogo: palavra de regra; no caderno ela é palavra da história e fica sem "?"
const LC_GLOS_LISTA = [['Peça principal','A máscara de pedra de uns 300 anos, a peça mais importante da Galeria. Na testa, ela tem uma frase numa escrita antiga.'],['Inscrição','Frase escrita na própria peça, com símbolos. Para ler a da máscara, use a tábua do livro de registro.'],['Registro','Número que identifica a peça, tipo o RG dela (ex.: 050).'],['Luz da peça','A luz do painel que acende amarela quando a Câmara está presa a uma peça e a peça da base não é a registrada.'],['Ponto de ligação','Onde o fio se encaixa, tipo uma tomada.'],['Roleta de entrada','A roleta da entrada, a que gira quando você passa.'],['Ajustar','Acertar os números da máquina, como acertar um relógio.'],['Disjuntor','A chave do quadro de luz que desarma quando algo dá errado.'],['Fusível','Peça pequena que queima para proteger a energia.'],['Base da peça','O suporte onde a peça fica apoiada. "Embaixo da base" de uma peça é o fundo dela, onde fica o número gravado.'],['Patrocinador','Quem paga as despesas do museu e aparece com o nome numa exposição.'],['Restauro','Consertar uma obra antiga.'],['Dossiê','A página da Máquina onde você prova o defeito com 3 pistas do seu caderno.'],['Eco','O som que volta. Aqui, a gravação que a máquina guarda.'],['Sinal','Pista que mostra o que está errado na máquina.'],['Leitura normal','Pista que mostra uma parte da máquina que está bem. Ela afasta outro defeito.'],['Etiqueta','O tipo da pista. Duas pistas com a mesma etiqueta valem um sinal só.'],['Ensaio','Treino do conserto. A pane dupla já exige uma intervenção na terceira ou quarta volta.']];
function lcGlos(html, soMundo){
 const usados = new Set();
 return String(html).replace(/(<[^>]*>)|([^<]+)/g, (m, tag, texto) => {
  if (tag || !texto) return m;
  for (const g of LC_GLOS) { if (usados.has(g.txt) || (soMundo && g.jogo)) continue; const r = texto.match(g.re); if (!r) continue;
   usados.add(g.txt); texto = texto.replace(g.re, '$1<button type="button" class="lc-gi" aria-label="O que é ' + r[1].toLowerCase() + '?" aria-expanded="false">?</button><span class="lc-gx" hidden>' + g.txt + '</span>'); }
  return texto; });
}
window.lcGlos = lcGlos;
// Conferir a forma usa apenas as etiquetas visíveis, sem testar contra a causa sorteada.
function lcForma(ids, causa){
 const itens = ids.map(id => LC_PID[id]);
 if (new Set(ids).size !== ids.length || itens.some(p => !p || !lcTem(p.id) || !lcAtiva(p))) return 'Use pistas diferentes do seu caderno.';
 if (itens.some(p => p.diagnosticoCompleto)) return ids.length === 1 ? '' : 'Desmarque as demais pistas. A leitura completa já vale sozinha.';
 const sinais = itens.filter(p => lcEtqClasse(p.etiqueta) === 'sinal').map(p => p.grupoFonte);
 const normais = itens.filter(p => lcEtqClasse(p.etiqueta) === 'normal').length;
 if (sinais.length + normais < ids.length) return 'Deixe apenas pistas com etiqueta de sinal ou de leitura normal.';
 if (normais > 1) return 'Você tem ' + normais + ' leituras normais. Mantenha só uma e procure dois sinais diferentes.';
 if (sinais.length > 2) return 'Mantenha só dois sinais e procure uma leitura que afaste outra hipótese.';
 if (sinais.length === 2 && sinais[0] === sinais[1]) return 'Duas observações do mesmo sinal contam uma vez. Troque uma delas por um sinal diferente.';
 if (sinais.length === 2 && causa === 'E_dois' && LC.diagnostico_por_causa.E_dois.lados.some(l => !l.some(g => sinais.includes(g)))) return 'Para sustentar dois defeitos, compare um sinal dos números ou relógios com um sinal da carga ou da luz.';
 if (sinais.length < 2 || !normais) return 'Falta ' + [sinais.length < 2 ? (sinais.length ? 'outro sinal de tipo diferente' : 'reunir dois sinais diferentes') : '', !normais ? 'uma leitura normal' : ''].filter(Boolean).join(' e ') + '.';
 return '';
}
function lcPreConf(){
 const el = document.getElementById('lcPre'); if (!el) return;
 const ids = [...document.querySelectorAll('input[name=lcprova]:checked')].map(i => i.value);
 const causa = document.querySelector('input[name=lccausa]:checked')?.value;
 el.textContent = lcForma(ids, causa) || (causa ? 'Provas no formato certo. A hipótese será testada ao anexar.' : 'Provas no formato certo. Escolha uma hipótese.');
}
document.addEventListener('change', e => { if (['lcprova','lccausa'].includes(e.target?.name)) lcPreConf(); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.lc-gi'); if (!b) return; e.preventDefault(); e.stopPropagation(); const x = b.nextElementSibling; if (!x) return; x.hidden = !x.hidden; b.setAttribute('aria-expanded', String(!x.hidden)); b.textContent = x.hidden ? '?' : '×'; });
// ---- armadilha do pêndulo: adianta o relógio de TODO mundo (cada aparelho aplica uma vez; o aviso viaja pelo campo do próprio jogador na sala do Mestre)
function lcAcelerar(id, seg){
 const s = lcS(); s.alarmes ||= {}; if (s.alarmes[id]) return false; s.alarmes[id] = state.loop;
 if (state.phase === 'playing' && Number.isFinite(state.endAt)) { state.endAt -= seg * 1000 * (state.duration / 300); state.remaining = Math.max(0, (state.endAt - (window.coop?.now() ?? Date.now())) / 1000); }
 save(); return true;
}
function lcOuvirAlarmes(){
 const D = window.DragonSala; if (!D || D._lcOuve) return; D._lcOuve = true;
 D.aoMudar((sala, jogs) => { for (const j of (jogs || [])) if (j && j.alarmeId && j.alarmeVolta === state.loop && lcAcelerar(j.alarmeId, j.alarmeSeg || 40)) { toast('ALARME! Alguém puxou o pêndulo: o relógio do museu deu um salto de ' + (j.alarmeSeg || 40) + ' s.'); if (typeof renderClues === 'function') renderClues(); } });
}
setTimeout(lcOuvirAlarmes, 1500); setInterval(lcOuvirAlarmes, 4000);
function lcArmadilha(p){
 const seg = (p.armadilha && p.armadilha.seg) || 40, id = 'arm' + state.loop + ':' + p.id;
 lcAcelerar(id, seg); lcOuvirAlarmes();
 try { window.DragonSala?.atualizarEu({alarmeVolta:state.loop, alarmeSeg:seg, alarmeId:id}); } catch (e) {}
 toast('ALARME! Você puxou a corda: o relógio de TODO mundo deu um salto de ' + seg + ' s.');
}
const lcNomeSala = id => sala(id)?.name || id;
const TIPO_LC = {comum:'Registro', clima:'Observação', coop:'Relato', falsa_honesta:'Observação', objeto:'Observação'};
function lcPodeVer(p){
 const q = p.quemPodeVer || 'todos';
 if (q.startsWith('portador_grupo_')) return q.slice(15).split('|').some(lcTemGrupo);
 if (q.startsWith('portador_')) return lcTem(q.slice(9));
 return true;
}
function lcChaoOk(p){
 const c = p.condicao && p.condicao.chao; if (!c) return true;
 const o = lcS().chao[c.sala]; return !!o && o.objeto === c.objeto && o.volta < state.loop;
}
function lcTexto(p){
 let t = p.texto;
 if (p.textoPorSintoma) {   // a resposta fica em até 60 palavras: só o sinal mais recente do caderno, ou o trecho do par quando os dois lados já estão anotados
  const gs = Object.keys(p.textoPorSintoma).filter(lcTemGrupo), pp = p.textoPorPar, parOk = !!pp && pp.grupos.every(lado => lado.some(lcTemGrupo));
  const ult = [...(state.clues || [])].reverse().map(c => LC_PID[String(c.id).slice(3)]?.grupoFonte).find(g => gs.includes(g));
  t = [t, parOk ? pp.texto : p.textoPorSintoma[ult]].filter(Boolean).join(' ');
 }
 if (p.textoPorCausa && p.textoPorCausa[lcCausa()]) t += ' ' + p.textoPorCausa[lcCausa()];
 return lcTok(t);
}
// A lista de cada sala segue a primeira vez que cada rótulo aparece nos dados: a ordem é a mesma nas 5 causas (ordem diferente denunciava o defeito).
const LC_ORD = {}; LC.pistas.forEach((p, i) => { const k = p.sala + '|' + p.previa; if (!(k in LC_ORD)) LC_ORD[k] = i; });
const lcOrd = p => LC_ORD[p.sala + '|' + p.previa];
function pistasCentral(base){
 for (const p of [...LC.pistas].sort((a, b) => lcOrd(a) - lcOrd(b))) {
  if (!lcAtiva(p) || (p.daAtividade && !(p.condicao && p.condicao.chao))) continue;
  (base[p.sala] ||= []).push({id:lcId(p.id), name:lcTok(p.previa || 'Examinar'), text:lcTexto(p), time:lcT(p), desde:p.volta_min, vmax:p.volta_max,
   tipo:p.tipoTela || TIPO_LC[p.tipo] || 'Registro', custo0:(p.custo === 0), custo:p.custo, lcp:p.id, etq:p.etiqueta || '',
   enigma:p.enigma && Object.fromEntries(Object.entries(p.enigma).map(([k, v]) => [k, lcTok(v)]))});
 }
 return base;
}
function lcVisivel(q){ const p = LC_PID[q.lcp]; return !p || (lcPodeVer(p) && lcChaoOk(p)); }
// salas das pistas pedidas que existem na noite, sempre na mesma ordem (a frase da tranca é igual nas 5 causas)
const lcSalasDe = ids => { const s = [...new Set(ids.filter(i => lcAtiva(LC_PID[i])).map(i => LC_PID[i].sala))].sort((a, b) => LC.salas.indexOf(a) - LC.salas.indexOf(b)).map(lcNomeSala); return s.length > 3 ? s.slice(0, 3).concat('outras salas') : s; };   // no máximo 3 nomes: a dica aponta, não lista o museu
function lcBloqueio(q){
 const p = LC_PID[q.lcp]; if (!p) return '';
 if (p.excl && lcTem(p.excl) && !/individual/.test(location.pathname)) return 'Você já viu a outra metade desta pista. Peça à outra pessoa que veja esta e descreva em voz alta.';
 const pd = p.precisaDe || {}, falta = (pd.todas || []).find(i => !lcTem(i));
 if (falta && p.porque) return p.porque + ' (em ' + lcNomeSala(LC_PID[falta].sala) + ')';
 if (falta) return 'Falta um objeto ou um código, em ' + lcNomeSala(LC_PID[falta].sala) + '.';
 if ((pd.umaDe || []).length && !pd.umaDe.some(lcTem) && p.porque) return p.porque + ' (veja em ' + lcSalasDe(pd.umaDe).join(' ou ') + ')';
 if ((pd.umaDe || []).length && !pd.umaDe.some(lcTem)) return 'Falta um objeto ou um código, em ' + lcSalasDe(pd.umaDe).join(' ou ') + '.';
 return '';
}
function lcTextoClue(q){ const p = LC_PID[q.lcp]; return p ? lcTexto(p) : q.text; }
function lcAposColetar(q){
 lcMissaoChecar();
 const p = LC_PID[q.lcp]; if (!p) return;
 if (p.tipo === 'objeto' && p.objeto) lcS().mao = {obj:p.objeto, volta:state.loop};
 if (p.armadilha) lcArmadilha(p);
}
function lcDarPista(pid, tipo){
 const p = LC_PID[pid]; if (!p || lcTem(pid)) return false;
 state.clues.push({id:lcId(pid), room:lcNomeSala(p.sala), name:lcTok(p.previa || pid), text:lcTexto(p), tipo:tipo || 'Relato', loop:state.loop, etq:p.etiqueta || ''});
 { const nb = typeof document !== 'undefined' && document.getElementById('lcBarN'); if (nb) nb.textContent = state.clues.length + Object.keys(state.lc?.otto?.vistos||{}).length; }
 return true;
}
const lcCargas = () => cargasRestantes();
function lcGastar(n){
 if (lcCargas() < n) {
  const t = 'Faltam ' + (n - lcCargas()) + ' de energia. Custo total de ' + n + '.';
  if (document.getElementById('lcDialog')?.open) lcMsg(t); else toast(t);
  return false;
 }
 state.cargas = cargasRestantes() - n; return true;
}
// ---- diagnóstico (anexar): 2 sinais de tipos diferentes + 1 que descarta outra causa
function lcValidaAnexo(causa, ids){
 const lados = (LC.diagnostico_por_causa[causa] || {}).lados, sinais = {}, desc = [], linhas = []; let completo = false;
 for (const i of ids) {
  const x = LC_PID[i], g = x.grupoFonte, ap = x.revela.aponta.includes(causa), rot = '"' + (x.previa || i) + '"', de = x.revela.descarta.filter(c => LC_CAUSAS.includes(c) && c !== causa);
  if (x.diagnosticoCompleto && ap) { completo = true; linhas.push(rot + ': leitura completa. Vale sozinha.'); }
  else if (x.diagnosticoCompleto) linhas.push(rot + ': leitura completa, mas de outro defeito.');
  else if (x.tipo === 'falsa_honesta') linhas.push(rot + ': tem explicação inocente. Não conta.');
  else if (ap && g && sinais[g]) linhas.push(rot + ': sinal repetido.');
  else if (ap && g) { sinais[g] = i; linhas.push(rot + ': contou, sinal.'); }
  else if (de.length) { desc.push(i); linhas.push(rot + ': contou, leitura normal.'); }
  else if ((g || '').startsWith('sint_')) linhas.push(rot + ': sinal de outro defeito.');
  else if ((g || '').startsWith('desc_')) linhas.push(rot + ': leitura que não ajuda aqui.');
  else linhas.push(rot + ': não é sinal nem leitura.');
 }
 if (completo) return {ok:true, msg:'', linhas};
 let ns = Math.min(Object.keys(sinais).length, 2); const nd = Math.min(desc.length, 1);
 if (lados) ns = lados.filter(l => l.some(g => sinais[g])).length;
 const placar = ns + ' de 2 sinais e ' + nd + ' de 1 leitura normal.';
 if (ns < 2) return {ok:false, msg:'Você tem ' + ns + (ns === 1 ? ' sinal' : ' sinais') + '; precisa de 2 diferentes.' + (nd ? '' : ' Falta também 1 leitura normal.'), linhas};
 if (!nd) return {ok:false, msg:'Os 2 sinais contaram. Falta 1 leitura normal.', linhas};
 return {ok:true, msg:placar, linhas};
}
function lcAnexar(causa, ids, laudo = false){
 const s = lcS();
 if (s.diag) return 'O dossiê já tem diagnóstico.';
 if (!LC_CAUSAS.includes(causa)) return 'Escolha o defeito.';
 if (state.loop < 2) return 'A página de diagnóstico abre na volta 2. Por enquanto, compare as pistas.';
 const limite = state.loop < 5 ? 'Você pode testar outra hipótese na próxima volta.' : 'Era a última tentativa de diagnóstico. Ainda é possível investigar a noite na aba Revelar.';
 if (s.anexos[state.loop]) return limite;
 if (laudo && !window.Otto?.laudo?.()) return 'Conclua o laudo na Mesa da noite antes de anexar.';
 const erro = laudo ? '' : lcForma(ids, causa);
 if (erro) return erro + ' Sua tentativa foi preservada.';
 const v = laudo ? {ok:true} : lcValidaAnexo(causa, ids);
 s.anexos[state.loop] = causa;
 if (!v.ok || causa !== lcCausa()) {
  const detalhe = !v.ok ? v.msg + '\n' + v.linhas.join('\n') :
   lcCausa() === 'E_dois' && ['A_calibrar','B_potencia'].includes(causa) ? 'Um aviso apagou, mas o outro continuou aceso. Sua hipótese explica só parte da pane.' :
   lcCausa()==='D_fusivel' && causa==='E_dois' ? 'Na pane dupla o ponteiro estaria embaixo. Confira a etiqueta e procure sinais de que alguém mexeu no F2.' :
   'O comportamento do painel contradiz sua hipótese. Compare o ponteiro com as janelas e a luz da base.';
  s.ultimaRecusa = detalhe;
  save(); return detalhe + '\n' + limite;
 }
 s.diag = {volta:state.loop, via:laudo ? 'laudo' : ids.length === 1 ? 'painel' : 'trio', pistas:laudo ? [] : ids.slice()};
 save();
 return 'Diagnóstico confirmado. ' + LC_NOME[causa] + '. ' + (state.room === 'prototipo' ? 'No interfone, Sato sussurra “Ela escutou você”. ' : 'A Câmara dá um estalo lá embaixo. ') + 'Veja o preparo em Atividades.';
}
function lcFaltas(A){
 const e = A.entrada, f = [];
 if ((e.estado || []).includes('diagnostico_anexado') && !lcS().diag) f.push('o diagnóstico anexado (aba Dossiê)');
 for (const g of e.grupos || []) if (!lcTemGrupo(g)) f.push(LC.grupos_fonte[g].rotulo);
 for (const i of e.pistas || []) if (!lcTem(i)) f.push('"' + (LC_PID[i].previa || i) + '"');
 return f;
}
const lcAcesa = A => lcAtiva(A) && state.loop >= lcVmin(A) && !lcFaltas(A).length;
// ---- palavra da dupla (gira a cada 30 s: as duas pessoas precisam estar jogando ao mesmo tempo)
const LC_PAL = ['LUZ','RAIO','MOLA','VIDRO','SINO','FARO','PONTE','CHAVE','NUVEM','PRATA','BRASA','TRILHO','LACRE','ONDA','FERRO','TINTA'];
const lcPal = (aid, papel, slot) => LC_PAL[Math.floor(hashTxt('pal' + aid + papel + state.loop + ':' + slot + ':' + semente()) * LC_PAL.length)];
const lcSlot = () => Math.floor(lcSeg() / 30);
function lcPalOk(aid, papelOutro, txt){
 const t = normResp(txt); if (!t) return false;
 return [lcSlot(), lcSlot() - 1].some(sl => normResp(lcPal(aid, papelOutro, sl)) === t);
}
function lcProduzir(A, tipo){
 const novas = [];
 for (const pid of A.produz || []) { const p = LC_PID[pid]; if (p && lcAtiva(p) && lcDarPista(pid, tipo || 'Relato')) novas.push(p); }
 return novas;
}
const LC_ENSAIO = {
 A_calibrar:'O que ainda pode falhar: os 3 valores (dia, hora, registro) precisam estar certos no seu caderno na hora de valer.',
 B_potencia:'O que ainda pode falhar: a força só entra na hora do raio ({j0} a {j1} da volta). Chegue à alavanca antes da hora.',
 C_ancora:'O que ainda pode falhar: a peça verdadeira precisa estar no apoio, e sem dupla, ela só chega se for deixada no chão numa volta anterior.',
 D_fusivel:'O que ainda pode falhar: a ordem dos 3 pontos. Na volta 5 não dá para trocar a ordem depois de confirmar.',
 E_dois:'O que ainda pode falhar: um dos defeitos reagiu e o outro não. São dois consertos, um por volta.'
};
const lcAvisoEnsaio = () => LC_ENSAIO[lcCausa()] || '';
function lcFimAtividade(A, modo){
 const s = lcS(); s.feitas[A.id] = (s.feitas[A.id] || 0) + 1;
 if (A.conserto) {
  if (lcMeioPendente(A)) {
   s.meio[A.id] = state.loop;
   if (A.produto_meio) lcDarPista(A.produto_meio);
   const outro = LC_AT[lcAlvos().find(id => id !== A.id)];
   return 'Meio conserto gravado. A Câmara guardou este ajuste. ' + (state.loop < 5 ? 'Na volta 5, faça apenas “' + outro.nome + '”.' : 'A noite terminou sem tempo para a outra metade.');
  }
  if (state.loop <= 4) { s.ensaio.push(A.id); if (A.produto_ensaio) lcDarPista(A.produto_ensaio); return 'ENSAIO (' + modo + '): A MÁQUINA REAGE. Não valeu ainda: repita na volta 5. ' + lcAvisoEnsaio() + ''; }
  s.conserto = 5; if (A.produto_final) lcDarPista(A.produto_final); return 'CONSERTO FEITO (' + modo + '). Você aciona “Loop Reset” ao concluir o conserto. A noite vai passar das 5:00.';
 }
 const n = lcProduzir(A);
 return 'ATIVIDADE FEITA: ' + A.nome + '.' + (n.length ? ' Novas pistas no caderno: ' + n.map(p => p.previa).join(', ') + '.' : '') + (A.entrega_diagnostico && !s.diag ? ' A leitura completa vale sozinha no Dossiê. Quem escolhe o defeito é você.' : '');
}
function lcFinal(){
 const s = lcS(), certa = !!s.diag, des = certa && s.conserto === 5, rev = !!(s.revelado && s.revelado.ok);
 const provas = ['prova_falsa','trajeto','cracha'].filter(lcTemGrupo);
 if (des && rev) return 'Ouro'; if (des) return 'Desligar'; if (rev) return 'Revelar';
 if (certa || provas.length >= 2) return 'Parcial'; return 'Mínimo';
}
// Frases do final que dependem do caderno (regras.final_frases): a sirene só toca para quem contou do Otto pelo interfone; o Otto só aparece para quem viu o Otto.
const lcFinalFrases = t => ((LC.regras.final_frases || {}).frases || []).reduce((x, fr) => fr.precisaUmaDe.some(lcTem) ? x : x.split(fr.frase).join(''), t);
const lcFinalTxt = n => { const f = LC.finais.find(x => x.nome.toLowerCase() === n.toLowerCase() || x.nome === n.replace('í', 'i')) || {}; return lcFinalFrases((f.texto_por_causa && f.texto_por_causa[lcCausa()]) || f.texto || ''); };
window.lcFinalFontes = () => ({sato:lcTem('sato_teo'), teo:lcTem('teo_1')});   // vai junto do desfecho para o telão e para o resultado da sala
const LC_PV_IC = {prova_falsa:'img:GAL_B_testa', trajeto:'img:S01_B', cracha:'img:L08'};   // revisão 17: a cópia aparece pela testa (a inscrição se vê na miniatura); Central e Recepção com as peças novas
// três fichas do desfecho (as mesmas do telão): defeito, máquina, noite. Miniatura grande e selo: verde-água quando feito, "ficou aberto" quando não.
function lcFichasFinal() {
 const s = lcS(), F = (ic, t, ok, sim, nao) => '<div class="lc-fim ' + (ok ? 'ok' : 'aberto') + '">' + lcFicha(ic, 'g') + '<b>' + t + '</b><i>' + (ok ? sim : nao) + '</i></div>';
 return '<div class="lc-fins">' + F(LC_ICONE[lcCausa()] && s.diag ? LC_ICONE[lcCausa()] : 'img:ui/alvo', 'Achar o defeito', !!s.diag, '✓ feito', 'ficou aberto') +
  F('img:T01', 'Consertar a Máquina', s.conserto === 5, '✓ feito', Object.keys(s.meio).length ? 'pela metade' : 'ficou travada') +
  F('img:P01_B', 'Revelar a noite', !!(s.revelado && s.revelado.ok), '✓ feito', s.revelado ? 'o nome não fechou' : 'ficou aberta') + '</div>';
}
function lcResumoFinal() {
 const s = lcS(), final = lcFinal();
 const provas = '<div class="lc-fim-provas">' + ['prova_falsa','trajeto','cracha'].map(g => '<span class="' + (lcTemGrupo(g) ? 'ok' : 'falta') + '">' + lcFicha(LC_PV_IC[g], 'sm').replace(' loading="lazy"', '') + esc(LC.grupos_fonte[g].rotulo.charAt(0).toUpperCase() + LC.grupos_fonte[g].rotulo.slice(1)) + '</span>').join('') + '</div>';
 return '<div class="result-card loop-ending"><p class="kicker">DESFECHO DA MÁQUINA</p><h3>' + esc(LOOP_FINAL_NOME[final] || final) + '</h3>' + lcFichasFinal() + '<p>' +
  esc(lcFinalTxt(final) || loopFinalTexto(final, [{loopSato:lcTem('sato_teo'), loopTeo:lcTem('teo_1')}])) + '</p><p class="kicker">AS 3 PROVAS NO SEU CADERNO</p>' + provas + lcFatosFinal() + '</div>';
}
// fatos da noite que vieram do caderno desta pessoa (os mesmos da fita do telão, com a mesma miniatura), em fichas curtas
const LC_FATO_CURTO = {troca:'A troca da peça', motivo:'O dinheiro do seguro', copia:'A cópia na Galeria', entrada:'A volta pela porta de serviço', teo:'O empurrão no Otto', raio:'O raio e o apagão', passagem:'A descida ao Subsolo', cracha:'A mão no crachá', engano:'O engano com a Câmara'};
function lcFatosFinal() {
 const L = typeof LOOP_LINHA !== 'undefined' ? LOOP_LINHA : Object.keys(LC_FATO_CURTO).map(id => ({id, ic:'ui/caderno'})), meus = new Set(window.lcFatos ? window.lcFatos() : []), ach = L.filter(f => meus.has(f.id));
 const ficha = (ic, t, cls) => '<li class="' + cls + '">' + lcFicha('img:' + ic).replace(' loading="lazy"', '') + '<span>' + esc(t) + '</span></li>';
 return '<p class="kicker">O QUE O SEU CADERNO TROUXE · ' + ach.length + ' DE ' + L.length + ' FATOS</p><ul class="lc-fim-fatos">' +
  (ach.length ? ach.map(f => ficha(f.ic, LC_FATO_CURTO[f.id] || f.txt, 'ok')).join('') : ficha('ui/fato-falta', 'Nenhum fato da noite saiu do seu caderno desta vez.', 'falta vazio')) + '</ul>';
}
function lcPodeEncaminharPeca() {
 const s = lcS();
 return state.phase === 'playing' && state.room === LC_PID.c_peca.sala && lcSeg() < 300 &&
  s.mao?.volta === state.loop && s.mao.obj === LC_AT.coop_ancora.solo.objeto && !s.chaoUsado && state.loop < 5;
}
function lcEncaminharPeca() {
 if (!lcPodeEncaminharPeca() || !lcGastar(1)) return;
 const abrigo = LC_AT.coop_ancora.solo.sala, s = lcS();
 s.chao[abrigo] = {objeto:s.mao.obj, volta:state.loop};
 s.chaoUsado = true;
 s.mao = null;
 save();
 renderClues();
 toast('Você desceu com a peça e deixou ao lado do apoio. Na próxima volta ela está lá.');
}
function lcRenderEncaminhamento(panel) {
 const abrigo = LC_AT.coop_ancora.solo.sala, s = lcS();
 const guardada = s.chao[abrigo]?.objeto === LC_AT.coop_ancora.solo.objeto;
 const pode = lcPodeEncaminharPeca();
 let box = panel.querySelector('.lc-encaminhamento');
 if (!pode && !(guardada && (state.room === abrigo || state.room === LC_PID.c_peca.sala))) {
  box?.remove();
  return;
 }
 const texto = pode ? 'Desça com a peça verdadeira e deixe ao lado do apoio, no Subsolo. O chão guarda.'
  : 'A peça verdadeira está no chão do Subsolo, ao lado do apoio, desde a volta ' + s.chao[abrigo].volta + '.';
 const conteudo = '<p>' + esc(texto) + '</p>' + (pode
  ? '<button type="button" class="btn secondary" data-encaminhar-peca>Descer com a peça e deixar no chão · 1 de energia</button>' : '');
 if (!box) {
  box = document.createElement('div');
  box.className = 'lc-encaminhamento note';
  panel.querySelector('.lista-pistas').before(box);
 }
 if (box.dataset.render === conteudo) return;
 box.dataset.render = conteudo;
 box.innerHTML = conteudo;
 const botao = box.querySelector('[data-encaminhar-peca]');
 if (botao) botao.onclick = lcEncaminharPeca;
}
function lcReservaDaSala() {
 if (state.caseRules !== 2 || state.loop !== 5 || !lcS().diag || lcS().conserto === 5) return '';
 const atividade = lcAlvos().map(id => LC_AT[id]).find(a => a.salas.includes(state.room) && !(lcS().meio[a.id] && lcMeioPendente(a)));
 if (!atividade) return '';
 const solo = atividade.solo, custoSolo = solo?.sala === state.room ? solo.custo + Number(solo.tipo === 'chao' && !lcS().chao[state.room])
  : solo?.sala_executar === state.room ? solo.custo_executar + Number(!lcS().eco) : null;
 return 'Reserve ' + (atividade.custo_por_pessoa || 1) + ' de energia se for operar em dupla' +
  (custoSolo ? ' ou ' + custoSolo + ' sem dupla' : '') + '.';
}
// A referência é a mesma em toda noite. Não destaca a hipótese sorteada.
const LC_REFERENCIA = '<details class="lc-dic"><summary>Manual de bolso · comparar sintomas</summary>' +
 '<p><b>Ajuste.</b> As janelas piscam, embora o ponteiro esteja firme no alto. Compare com os relógios.</p>' +
 '<p><b>Força.</b> O ponteiro fica embaixo e a luz enfraquece. Confira se os números estão estáveis.</p>' +
 '<p><b>Base.</b> A carga cai aos poucos. A luz da peça muda de cor. Confira a base da Galeria.</p>' +
 '<p><b>Interrupção.</b> A luz cai mesmo com força na entrada. Procure sinais de intervenção nos fusíveis e na etiqueta do ponteiro.</p>' +
 '<p><b>Pane dupla.</b> O ponteiro está embaixo e as janelas piscam. Antes de decidir, confira a base ou os fusíveis.</p></details>';
const lcObsPainel = () => LC_AT.coop_painel_manual.telaPapel.A.itens[lcCausa()].join(' · ');
function lcOrientacao(A){
 const s = lcS(), S = A.solo;
 const grupos = [...new Set([...(A.entrada.grupos || []), ...(S?.no_proprio_caderno || [])])];
 const itens = grupos.map(g => {
  const fonte = LC.grupos_fonte[g], tem = fonte.fontes.find(lcTem);
  const p = tem ? LC_PID[tem] : fonte.fontes.map(id => LC_PID[id]).filter(p => p && !p.daAtividade && !p.condicao?.chao && lcAtiva(p) && p.volta_max >= state.loop)
   .sort((x,y) => (x.custo - y.custo) || (lcT(x) - lcT(y)))[0];
  const pista = p ? lcNomeSala(p.sala) + ' · ' + p.previa : '';
  const detalhe = tem ? '' : !p ? '' : ' · ' + (p.custo ? p.custo + ' de energia' : 'grátis') + (lcT(p) ? ' após ' + lcMM(lcT(p)) : '');
  const rota = !tem && p && s.diag && A.conserto && !s.meio[A.id] && !s.conserto && window.Otto && ['playing','choose'].includes(state.phase)
   ? '<button type="button" class="lc-btn" data-ot="local/' + p.id + '">' + (state.room===p.sala?'Examinar na sala':'Ir para '+esc(lcNomeSala(p.sala))) + '</button>' : '';
  return '<li class="' + (tem ? 'lc-ok' : 'lc-dica') + '">' + (tem ? '✓ ' : '') + esc(fonte.rotulo) + '<br><small>' + esc(pista + detalhe) + '</small>' + rota + '</li>';
 }).join('');
 let texto = '';
 if (A.entrega_diagnostico) texto = 'Leia o manual, observe o painel no Subsolo e confronte os registros no Ateliê. Sem dupla, cada etapa depois do manual custa 1 de energia.';
 else if (S.tipo === 'eco') texto = 'No Subsolo entre {j0} e {j1} de tempo decorrido. ' + (s.eco && s.eco.volta < state.loop ? 'Eco pronto. Reserve 2 de energia.' : 'Reserve 3 de energia com Sato.' + (state.loop < 5 ? ' Ou grave um eco no Pátio por 2 de energia na volta 3 ou 4 e use-o na quinta por 2.' : ''));
 else if (S.tipo === 'chao') texto = s.chao[S.sala]?.objeto === S.objeto ? 'Peça guardada na volta ' + s.chao[S.sala].volta + '. Use a peça do chão no Subsolo na volta 5 por 2 de energia.' :
  'Na Sala das coleções, abra a caixa. ' + (state.loop < 5 && !s.chaoUsado ? 'Deixe a peça junto ao apoio até a volta 4. Reserve 2 de energia na quinta. ' : '') + 'Com a peça na mão e Sato na linha, o conserto no Subsolo custa 3.';
 else texto = 'No Subsolo, reserve ' + S.custo + ' de energia para agir só. Com Sato, por ' + (S.custo + 1) + ', uma anotação pode faltar. Leve todos os objetos e informe os valores.';
 return '<p class="lc-dica">' + texto + '</p><details class="lc-dic"' + (grupos.some(g => !lcTemGrupo(g)) ? ' open' : '') + '><summary>Preparo individual · ' + grupos.filter(lcTemGrupo).length + ' de ' + grupos.length + '</summary><ul>' + itens + '</ul></details>';
}
function lcTravaReparo(A){
 const s = lcS();
 if (!A.conserto) return '';
 if (s.conserto === 5) return 'A máquina já está inteira.';
 if (s.meio[A.id] && lcMeioPendente(A)) return 'Metade gravada na volta ' + s.meio[A.id] + '. Faça a outra intervenção na quinta.';
 if (lcMeioPendente(A)) {
  if (state.loop === 5) return 'Eram necessárias duas voltas para o conserto. Ainda pode apresentar a investigação na aba Revelar.';
  if (Object.values(s.meio).includes(state.loop)) return 'A Câmara já guardou uma intervenção nesta volta. Reserve esta para a quinta.';
 }
 return '';
}
function lcPlano(){
 const s = lcS(), duplo = lcAlvos().length > 1;
 if (s.conserto === 5) return '<p class="lc-ok">Máquina consertada. Confira a aba Revelar antes do fim da noite.</p>';
 const plano = duplo ? Object.keys(s.meio).length ? 'Uma metade gravada. Na quinta, faça somente a outra.' :
  (state.loop < 5 ? 'Faça uma intervenção na volta 3 ou 4 e a outra na quinta. Se deixar o raio para o fim, chegue cedo ao Subsolo.' : 'O conserto exigia duas voltas. A investigação ainda pode ser revelada.') :
  state.loop < 5 ? 'Prepare as peças agora. Ensaiar é opcional e gasta energia. O conserto vale na quinta volta.' : 'O conserto vale agora. Confira o preparo antes de gastar energia.';
 return '<p class="lc-ok"><b>' + LC_NOME[lcCausa()] + '</b> · ' + plano + '</p>';
}
function lcPainelHtml(aba){
 const s = lcS(), causa = lcCausa();
 const abas = [['dossie','Dossiê'],['atividades','Atividades'],['revelar','Revelar'],['trocar','Passar pista']];
 const passo = (ic, txt) => '<div class="lc-passo">' + lcFicha(ic, 'sm') + '<span>' + txt + '</span></div>';
 let h = '<div class="lc-abas">' + abas.map(([k, n]) => '<button type="button" class="lc-aba' + (k === aba ? ' on' : '') + '" data-lcaba="' + k + '">' + n + '</button>').join('') + '</div>';
 h += '<div class="lc-estado" role="status"><span><b>Volta</b>' + state.loop + ' de 5</span><span' + (s.diag ? ' class="ok"' : '') + '><b>Defeito</b>' + (s.diag ? 'achado' : 'você ainda não sabe') + '</span><span' + (s.conserto === 5 ? ' class="ok"' : '') + '><b>Máquina</b>' + (s.conserto === 5 ? 'consertada' : Object.keys(s.meio).length ? 'pela metade' : s.ensaio.length ? 'ensaiada' : 'travada') + '</span><span><b>Energia</b>' + '<em class="lc-en-n">' + lcCargas() + '<img class="lc-en-ic" src="' + lcIc('ui/energia') + '" alt=""></em></span></div>';
 const meus = (state.clues || []).filter(c => c.id.startsWith('lc-'));
 if (aba === 'dossie') {
  h += lcMissaoHtml();
  if (s.diag) h += lcPlano() + '<button type="button" class="lc-btn" data-lcaba="atividades">Ver o preparo do conserto</button>';
  else {
   const laudo = !!window.Otto?.laudo?.(), pode = state.loop >= 2 && !s.anexos[state.loop];
   const validas = meus.filter(c => LC_PID[c.id.slice(3)] && ['sinal','normal','completa'].includes(lcEtqClasse(c.etq))).sort((a,b) => Number(!!LC_PID[b.id.slice(3)]?.diagnosticoCompleto) - Number(!!LC_PID[a.id.slice(3)]?.diagnosticoCompleto));
   const sinais = new Set(validas.filter(c => lcEtqClasse(c.etq) === 'sinal').map(c => LC_PID[c.id.slice(3)].grupoFonte));
   const normal = validas.some(c => lcEtqClasse(c.etq) === 'normal');
   const completa = validas.find(c => lcEtqClasse(c.etq) === 'completa');
   h += '<h4>Por que a máquina travou?</h4><p class="lc-dica">' + (pode ? 'Escolha uma hipótese e uma forma de comprová-la. Uma tentativa nesta volta.' : state.loop < 2 ? 'Compare as pistas agora. Anexe a partir da segunda volta.' : state.loop < 5 ? 'Tentativa usada. Investigue e teste de novo na próxima volta.' : 'Tentativa usada. Confira a aba Revelar.') + '</p>';
   if (s.ultimaRecusa) h += '<details class="lc-dic"><summary>O que contradisse sua última hipótese?</summary><p>' + esc(s.ultimaRecusa) + '</p></details>';
   if (laudo) h += '<p class="lc-ok"><b>Laudo da Mesa da noite</b><br>' + esc(window.Otto.resumoLaudo()) + '</p>';
   if (completa) h += '<p class="lc-ok">' + esc(completa.text) + '</p>';
   else if (s.painelVisto) h += '<p class="lc-dica"><b>Painel anotado</b> · ' + esc(lcObsPainel()) + '. Confira no Ateliê em Atividades.</p>';
   h += LC_REFERENCIA;
   h += '<div class="lc-causas">' + LC_CAUSAS.map(c => '<label class="lc-causa"><input type="radio" name="lccausa" value="' + c + '">' + lcFicha(LC_ICONE[c]) + '<span>' + LC_NOME[c] + '</span></label>').join('') + '</div>';
   if (laudo && pode) h += '<button type="button" id="lcLaudo" class="lc-btn">Anexar com o laudo · sem trio</button>';
   if (laudo) h += '<details class="lc-dic"><summary>Outra forma de comprovar · pistas do caderno</summary>';
   if (!completa) h += '<div class="lc-passos">' + passo('img:ui/sinal', Math.min(sinais.size, 2) + ' de 2 tipos de sinal') + passo('img:ui/leitura-normal', normal ? '✓ Leitura normal' : 'Falta leitura normal') + passo('img:ui/alvo', '1 hipótese') + '</div>';
   if (!completa) h += '<p class="lc-dica">Marque dois sinais de tipos diferentes e uma leitura normal que descarte outra explicação. Uma leitura completa vale sozinha.</p>';
   if (!completa && !laudo) h += '<p class="lc-dica">Também pode reunir um laudo na Mesa da noite ou comparar o painel do Subsolo com o manual do Ateliê.</p><button type="button" class="lc-btn" data-lcaba="atividades">Ver como ler o painel</button>';

   h += '<div class="lc-provas">' + (validas.length ? validas.map(c => '<label class="lc-prova ' + lcEtqClasse(c.etq) + '"><input type="checkbox" name="lcprova" value="' + c.id.slice(3) + '"><span class="tx"><b>' + esc(c.name) + '</b><small>' + esc(c.room) + '</small></span>' + (c.etq ? '<span class="chip">' + lcEtqIcone(c.etq) + ' ' + esc(c.etq.split(' · ')[1] || c.etq) + '</span>' : '') + '</label>').join('') : '<p class="muted">Nenhum sinal ou leitura anotado ainda.</p>') + '</div>';
   h += '<p class="lc-pre" id="lcPre">' + (completa ? 'Marque a leitura completa sozinha ou selecione um trio.' : 'Escolha dois tipos de sinal e uma leitura normal.') + '</p>' + (pode ? '<button type="button" class="lc-btn" id="lcAnexar">Anexar pistas selecionadas</button>' : '');
   if (laudo) h += '</details>';
  }
  h += '<details class="lc-dic"><summary>Dicionário das palavras</summary>' + LC_GLOS_LISTA.map(([n, t]) => '<p><b>' + n + '</b> · ' + esc(t) + '</p>').join('') + '</details>';
  h += '<p class="lc-msg" id="lcMsg" role="status"></p>';
 } else if (aba === 'atividades') {
  h += '<p class="lc-msg" id="lcMsg" role="status"></p>';
  if (s.diag) h += lcPlano();
  else h += '<p class="lc-dica">Compare o painel com a legenda do Ateliê. Os consertos aparecem quando a hipótese é confirmada no Dossiê.</p>';
  const prioridade = A => (s.diag ? A.conserto : A.entrega_diagnostico) ? 0 : 1;
  for (const A of [...LC.atividades_coop].sort((a,b) => prioridade(a) - prioridade(b))) {
   if (!lcAtiva(A)) continue;
   if (A.conserto && !s.diag) continue;   // o conserto da noite não aparece antes do diagnóstico (seria o defeito de graça)
   const f = lcFaltas(A), cedo = state.loop < lcVmin(A), trava = lcTravaReparo(A), S = A.solo;
   const sato = S?.tipo === 'individual' && s.diag && state.room === S.sala && f.length === 1 && !(S.objetos || []).some(g => !lcTemGrupo(g));
   const aberta = (!f.length || sato) && !cedo && !trava;
   const noLugar = A.salas.includes(state.room), abertoCartao = lcCartao[A.id] != null ? lcCartao[A.id] : (!prioridade(A) || aberta && noLugar);
   h += '<details class="lc-ativ' + (aberta ? ' on' : '') + '" data-lcativ="' + A.id + '"' + (abertoCartao ? ' open' : '') + '><summary><h4><i class="lc-luz" aria-hidden="true"></i>' + esc(A.nome) + '</h4><div class="lc-salas">' + A.salas.map(id => '<span>' + lcFichaSala(id) + '<small>' + esc(LC_CURTO[id] || lcNomeSala(id)) + '</small></span>').join('<i class="lc-seta" aria-hidden="true">⇄</i>') + '</div></summary>';
   if ((!trava || (s.diag && state.loop < 5 && !s.meio[A.id])) && (A.conserto || A.entrega_diagnostico)) h += lcOrientacao(A);
   if (trava) h += '<p class="lc-dica">' + esc(trava) + '</p>';
   else if (!aberta) { const pr = [LC_PID[state.loop >= 5 ? A.produto_final : A.produto_ensaio], ...(A.produz || []).map(i => LC_PID[i])].find(p => p && lcAtiva(p) && p.porque);   // a frase do mundo que explica por que ainda não dá
    h += (pr ? '<p class="lc-dica">' + esc(pr.porque) + '</p>' : '') + '<p class="muted">' + (cedo ? 'Abre na volta ' + lcVmin(A) + '.' : 'Falta: ' + f.map(esc).join(' · ') + '.') + '</p>'; }
   else h += lcAtivHtml(A);
   h += '</details>';
  }
 } else if (aba === 'revelar') {
  h += '<h4>Revelar o que aconteceu</h4><div class="lc-passos">' + passo('img:P01_B', 'Na Recepção, na última volta') + passo('img:ui/caderno', '3 provas no seu caderno') + passo('img:ui/uma-tentativa', 'Uma tentativa na noite inteira') + '</div><p class="lc-dica">Reúna as três provas nas salas ou na Mesa da noite. Quem apresentar precisa identificar o responsável.</p>';
  const PV_IC = LC_PV_IC;
  if (window.Otto && !s.revelado) {
   const pronta = window.Otto.reconstruido();
   h += '<p class="' + (pronta ? 'lc-ok' : 'lc-dica') + '">' + (pronta ? '✓ Queda e retorno reconstruídos.' : 'Para revelar o que aconteceu, reconstrua também a queda e o retorno na Mesa da noite.') + '</p><button type="button" id="otRecon" class="lc-btn" onclick="window.Otto.abrir(\'recon\')">Abrir a Mesa da noite</button>';
  }
  const pv = ['prova_falsa','trajeto','cracha'];
  h += '<ul class="lc-lista lc-p3">' + pv.map(g => { const tem = lcTemGrupo(g); return '<li class="' + (tem ? 'ok' : 'falta') + '">' + lcFicha(PV_IC[g]) + '<div><b>' + esc(LC.grupos_fonte[g].rotulo) + '</b><small>' + (tem ? 'Está no seu caderno.' : LC_ONDE[g]) + '</small></div><i class="lc-selo">' + (tem ? '✓ tem' : 'falta') + '</i></li>'; }).join('') + '</ul>';
  h += s.revelado ? '<p class="lc-ok">' + (s.revelado.ok ? 'Três provas, três perguntas respondidas: o que foi feito, por onde passou, de quem era a mão. O nome fechou.' : 'Você já usou a tentativa: o nome não fechou.') + '</p>' : state.loop !== 5 ? '<p class="muted">O telão da Recepção só aceita o Revelar na última volta.</p>'
   : state.room !== 'recepcao' ? '<p class="lc-dica">Vá à Recepção para apresentar sua conclusão.</p>'
   : '<input id="lcNome" placeholder="Diga o nome" autocomplete="off"><button type="button" class="lc-btn" id="lcRevelar">Revelar agora</button>';
  h += '<p class="lc-ok">Se a noite acabasse agora: <b>' + (LOOP_FINAL_NOME[lcFinal()] || lcFinal()) + '</b>.</p><p class="lc-msg" id="lcMsg" role="status"></p>';
 } else {
  h += '<div class="lc-passos">' + passo('img:ui/caderno', 'Quem passa mostra o código') + passo('img:ui/participar', 'Quem recebe digita') + passo('img:ui/dupla', 'Conte com as suas palavras') + '</div><p class="lc-dica">Só na pausa entre as voltas. Não gasta energia. Até 3 pistas por pausa.</p>';
  if (state.loop >= 5) h += '<p class="muted">As trocas encerraram na última pausa.</p>'; else if (state.phase === 'playing') h += '<p class="muted">Espere a pausa entre as voltas.</p>';
  else {
   h += '<h4>Passar uma pista</h4><select id="lcPassar">' + meus.filter(c => LC_PID[c.id.slice(3)] && !LC_PID[c.id.slice(3)].daAtividade).map(c => '<option value="' + c.id.slice(3) + '">' + esc(c.name) + '</option>').join('') + '</select><button type="button" class="lc-btn" id="lcCod">Gerar código</button><p class="lc-cod" id="lcCodTxt"></p>';
   h += '<h4>Receber uma pista</h4><input id="lcCodIn" placeholder="Código de 4 letras" maxlength="4" autocomplete="off"><button type="button" class="lc-btn" id="lcReceber">Receber</button>';
  }
  h += '<p class="lc-msg" id="lcMsg" role="status"></p>';
 }
 return h;
}
const LC_CURTO = {prototipo:'Subsolo', atelie:'Ateliê', galeria:'Galeria', fotografia:'Fotografia', recepcao:'Recepção', seguranca:'Central', patio:'Pátio', corredor:'Área de descanso', manutencao:'Oficina técnica', limpeza:'Base da limpeza', eletrica:'Oficina elétrica', deposito:'Coleções', conservacao:'Conservação', sons:'Sons', relogios:'Relógios'};
const LC_IR = {prototipo:'ao Subsolo', atelie:'ao Ateliê', galeria:'à Galeria', fotografia:'à Sala da fotografia', recepcao:'à Recepção', seguranca:'à Central', patio:'ao Pátio', corredor:'à Área de descanso', manutencao:'à Oficina técnica', limpeza:'à Base da limpeza', eletrica:'à Oficina elétrica', deposito:'à Sala das coleções'};
const lcCartao = {};   // cartões de atividade que a pessoa abriu ou fechou (a tela redesenha a cada 2 s)
const LC_OBJ = {luva_isolante:'a luva isolante', luva:'a luva de borracha', peca_verdadeira:'a peça verdadeira'};
const LC_ATE = {patio:'o Pátio', prototipo:'o Subsolo'};
function lcAtivHtml(A){
 const room = state.room, s = lcS(), papel = room === A.salas[0] ? 'A' : room === A.salas[1] ? 'B' : null;
 let h = '';
 const individual = !window.coop && (A.conserto || A.entrega_diagnostico);
 if (A.acao_de_chao) {
  if (state.loop >= 5) return '<p class="muted">Não há outra volta para recuperar este objeto.</p>';
  const ac = A.acao_de_chao, mao = s.mao && s.mao.volta === state.loop ? s.mao.obj : null;
  h += '<p>' + esc(A.papelA) + '</p><p>' + esc(A.papelB) + '</p>';
  if (mao === ac.objeto && room === ac.sala_destino && !s.chaoUsado) h += '<button type="button" class="lc-btn" data-lcagir="deixar:' + A.id + '">Deixar ' + esc(LC_OBJ[mao] || 'um objeto') + ' no chão aqui</button>';
  else if (mao === ac.objeto && !s.chaoUsado) h += '<p class="muted">Você está com ' + esc(LC_OBJ[mao] || 'um objeto') + '. Leve até ' + esc(LC_ATE[ac.sala_destino] || lcNomeSala(ac.sala_destino)) + '.</p>';
  return h;
 }
 if (!papel) {
  if (individual) return '<p class="muted">' + (A.entrega_diagnostico ? (s.painelVisto ? 'Volte ao Ateliê com a anotação.' : 'Vá ao Subsolo para anotar o painel.') : 'Para executar o conserto, vá ao Subsolo.') + '</p>';
  h += '<p class="muted">Vá ' + A.salas.map(id => LC_IR[id] || 'a ' + lcNomeSala(id)).map(esc).join(' ou ') + ' para fazer a sua parte.</p>';
  if (A.papelCentral && !individual) h += '<p class="lc-solo"><b>Central:</b> ' + esc(A.papelCentral) + '</p>';
  if (A.saida_solo && !A.entrega_diagnostico && !(state.loop === 5 && A.conserto)) h += '<p class="lc-solo"><b>Sem dupla:</b> ' + esc(A.saida_solo) + '</p>';
  return h;
 }
 if (individual && A.entrega_diagnostico && s.feitas[A.id]) return '<button type="button" class="lc-btn" data-lcaba="dossie">Ver leitura completa no Dossiê</button>';
 if (individual && A.entrega_diagnostico && papel === 'B' && !s.painelVisto) return '<p class="lc-dica">Primeiro, observe o painel no Subsolo. Depois, volte aqui para interpretar os três indicadores.</p>';
 if (!individual) h += '<p class="lc-papel"><b>Sua parte:</b> ' + esc(papel === 'A' ? A.papelA : A.papelB) + '</p>';
 if (!individual && A.dicaTela && A.dicaTela[papel]) h += '<p class="lc-dica">' + esc(A.dicaTela[papel]) + '</p>';
 if (A.id === 'coop_raio') return h + lcRaioHtml(A, papel);
 const slot = lcSlot(), vals = A.valores_pedidos && room === 'prototipo';
 const tp = A.telaPapel && A.telaPapel[papel];   // o que só esta pessoa vê: a outra precisa ouvir
 const pago = !(A.entrega_diagnostico && papel === 'A') || s.painelVisto === state.loop || (individual && !!s.painelVisto);   // o painel da noite só aparece depois de pagar a energia de olhar
 if (tp && !pago) h += '<button type="button" class="lc-btn" data-lcagir="verpainel:' + A.id + '">Olhar o painel (1 de energia)</button>';
 if (tp && pago) { const it = Array.isArray(tp.itens) ? tp.itens : (tp.itens[lcCausa()] || []); h += '<div class="lc-ve"><b>' + esc(tp.titulo) + '</b><ul>' + it.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>'; }
 if (A.perguntaB && papel === 'B') h += '<div class="lc-vals">' + A.perguntaB.rotulos.map((r, i) => '<label class="lc-val"><span>' + esc(r) + '</span><select data-lcleg="' + i + '" aria-label="' + esc(r) + '"><option value="">como está?</option>' + A.perguntaB.opcoes[i].map((o, k) => '<option value="' + k + '">' + esc(o) + '</option>').join('') + '</select></label>').join('') + '</div>';
 if (A.entrega_diagnostico && papel === 'B' && s.painelVisto) h += s.feitas[A.id] ? '<p class="lc-ok">Leitura completa anotada no Dossiê.</p>' : '<button type="button" class="lc-btn" data-lcagir="comparar:' + A.id + '">Comparar sem dupla · 1 de energia</button><details class="lc-dic"><summary>Consultar a anotação do painel</summary><p>' + esc(lcObsPainel()) + '</p></details>';
 if (!individual) {
 if (A.segurar === papel) h += '<button type="button" class="lc-btn lc-segurar" id="lcSegurar" data-lcsegpal="' + A.id + ':' + papel + '">Segurar a chave geral</button><p class="lc-cod" id="lcChaveCod"></p>';
 else h += '<p class="lc-pal">Palavra para dizer em voz alta: <b>' + lcPal(A.id, papel, slot) + '</b> <small>(muda a cada 30 s)</small></p>';
 h += '<input data-lcpal="' + A.id + '" placeholder="Palavra que a outra pessoa disse" autocomplete="off">';
 }
 if (vals) {
  h += '<p class="lc-dica">' + esc(A.formato || '') + '</p><div class="lc-vals">' + A.valores_pedidos.map((k, i) => '<label class="lc-val"><span>' + esc(lcFmt(k).rotulo || k) + '</span><input data-lcval="' + i + '" placeholder="ex.: ' + esc(lcFmt(k).exemplo || '') + '" aria-label="' + esc(lcFmt(k).rotulo || k) + '"></label>').join('') + '</div>';
 }
 const semCusto = (A.valores_pedidos && !vals) || (A.entrega_diagnostico && papel === 'A');
 if (!individual && !(A.entrega_diagnostico && papel === 'A' && !pago)) h += '<button type="button" class="lc-btn" data-lcagir="dupla:' + A.id + ':' + papel + '">' + (A.valores_pedidos && !vals ? 'Confirmar a minha parte' : semCusto ? 'Fazer em dupla' : 'Fazer em dupla (1 de energia)') + '</button>';
 const S = A.solo, h0 = h; h = '';
 if (S && S.tipo === 'individual' && vals) h += '<div class="lc-solo"><b>Sem dupla</b> (' + S.custo + ' de energia): tudo precisa estar no seu caderno.<button type="button" class="lc-btn" data-lcagir="solo:' + A.id + ':A">Fazer sem dupla</button><button type="button" class="lc-btn lc-sato" data-lcagir="solosato:' + A.id + '">Com a Dra. Sato na linha (' + (S.custo + 1) + ' de energia)</button><small>Você conta de cabeça uma informação que viu e não anotou. Desta vez, ela confia. Objeto não vale: precisa estar com você.</small></div>';
 else if (S && S.tipo === 'chao') {
  const mao = s.mao && s.mao.volta === state.loop ? s.mao.obj : null;
  h += '<div class="lc-solo"><b>Sem dupla</b> · Use a peça guardada ou traga a peça nesta volta e peça ajuda a Sato.';
  if (room === LC_PID.c_peca.sala && lcTem('c_peca') && mao !== S.objeto && !s.chao[S.sala]) h += '<button type="button" class="lc-btn" data-lcagir="retomar:' + A.id + '">Retomar a peça na caixa</button>';
  if (mao === S.objeto && room === S.sala && !s.chaoUsado && state.loop < 5) h += '<button type="button" class="lc-btn" data-lcagir="deixarpeca:' + A.id + '">Deixar a peça no chão aqui</button>';
  if (mao === S.objeto && room === LC_PID.c_peca.sala && !s.chaoUsado && state.loop < 5) h += '<p>Você está com a peça. Volte à tela da sala e toque em “Descer com a peça e deixar no chão”.</p>';
  if (vals && s.chao[S.sala]?.objeto === S.objeto && s.chao[S.sala].volta < state.loop) h += '<button type="button" class="lc-btn" data-lcagir="solochao:' + A.id + '">Agir usando a peça do chão (' + S.custo + ' de energia)</button>';
  if (vals && mao === S.objeto) h += '<button type="button" class="lc-btn lc-sato" data-lcagir="solosato:' + A.id + '">Numa volta só, com a Dra. Sato na linha (' + (S.custo + 1) + ' de energia)</button><small>Com a peça verdadeira na mão: ela dita pelo interfone e você prende a trava com o seu cinto.</small>';
  h += '</div>';
 } else if (A.saida_solo && !individual && !(state.loop === 5 && A.conserto) && !A.entrega_diagnostico) h += '<p class="lc-solo"><b>Sem dupla:</b> ' + esc(A.saida_solo) + '</p>';
 h = h0 + lcSemDupla(A, h);
 if (A.papelCentral && !individual) h += '<p class="lc-solo"><b>Central:</b> ' + esc(A.papelCentral) + '</p>';
 return h;
}
// o caminho sem dupla fica recolhido dentro do cartão (menos texto de uma vez); no jogo sem turma ele já vem aberto
function lcSemDupla(A, miolo){
 if (!miolo) return '';
 if (!window.coop && (A.entrega_diagnostico || A.conserto)) return miolo;
 const k = A.id + ':solo', aberto = lcCartao[k] != null ? lcCartao[k] : !window.coop;
 return '<details class="lc-dic lc-semdupla" data-lcativ="' + k + '"' + (aberto ? ' open' : '') + '><summary>Sem dupla?</summary>' + miolo + '</details>';
}
const lcCodChave = () => String(100 + Math.floor(hashTxt('chave' + state.loop + ':' + Math.floor(lcSeg() / 10) + ':' + semente()) * 900));
function lcRaioHtml(A, papel){
 const S = A.solo, s = lcS();
 let h = '<p class="lc-ok" data-lcrelogio></p>';
 if (papel === 'B') {
  if (window.coop) h += '<p>Segure o botão: enquanto estiver segurando, aparece o código da chave. Diga o código à outra pessoa.</p><button type="button" class="lc-btn lc-segurar" id="lcSegurar">Segurar a chave {ch}</button><p class="lc-cod" id="lcChaveCod"></p>';
  if (s.eco) h += '<p class="lc-ok">Eco guardado na volta ' + s.eco.volta + '.</p>';
  if (state.loop === 5 && !window.coop) h += '<p class="lc-dica">Vá ao Subsolo e use a alavanca na janela do raio.</p>';
  if (state.loop < 5 && !s.eco) h += lcSemDupla(A, '<div class="lc-solo"><b>Sem dupla (eco):</b> aqui no Pátio, dentro da janela do raio (' + lcMM(LC_JANELA[0]) + ' a ' + lcMM(LC_JANELA[1]) + '), grave o gesto (2 de energia, volta 3 em diante).<button type="button" class="lc-btn" data-lcagir="eco:' + A.id + '">Gravar o eco</button></div>' +
   '<p class="lc-dica">' + esc(LC_PID.eco_chave.porque || '') + '</p>');
 } else {
  if (window.coop) h += '<p>Com o código que a outra pessoa disser, baixe a alavanca <b>dentro da janela do raio</b> (' + lcMM(LC_JANELA[0]) + ' a ' + lcMM(LC_JANELA[1]) + '). Cedo ou tarde demais, a máquina não reage.</p><input id="lcCodChaveIn" placeholder="Código de 3 números" inputmode="numeric" maxlength="3" autocomplete="off"><button type="button" class="lc-btn" data-lcagir="raio:' + A.id + '">Baixar a alavanca (1 de energia)</button>';
  h += lcSemDupla(A, '<div class="lc-solo">' + (s.eco && s.eco.volta < state.loop ? '<b>Sem dupla (eco):</b> numa volta anterior você gravou a chave no Pátio. Agora baixe a alavanca na janela (2 de energia).<button type="button" class="lc-btn" data-lcagir="ecoalavanca:' + A.id + '">Baixar usando o eco</button>' : '') + '<button type="button" class="lc-btn lc-sato" data-lcagir="raiosato:' + A.id + '">Sem eco, com a Dra. Sato na linha (' + (A.solo.custo_executar + 1) + ' de energia)</button><small>Antes de descer, você prende a chave {ch} com a luva, do jeito que ela ensina. De fora, ela vê o céu e conta o raio pelo interfone.</small></div>');
 }
 return h;
}
const lcMM = t => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
let lcUlt = null;   // última mensagem da janela: volta depois de cada redesenho, até a pessoa trocar de aba, fechar a janela ou a volta mudar
function lcMsg(t){ t = lcTok(t); lcUlt = {aba:lcAba, volta:state.loop, t}; const m = document.getElementById('lcMsg'); if (m) { m.textContent = t; m.scrollIntoView?.({block:'nearest'}); } toast(t.length > 120 ? t.slice(0, 117) + '…' : t); }
function lcAgir(cmd){
 if (typeof andando === 'function' && andando()) return lcMsg('Você ainda está chegando na sala.');
 const [tipo, aid, papel0] = cmd.split(':'), A = LC_AT[aid], s = lcS(), dlg = document.getElementById('lcDialog');
 if (!A || state.phase !== 'playing' || lcSeg() >= 300) return lcMsg('Só durante uma volta.');
 if (tipo === 'retomar' && aid === 'coop_ancora' && state.room === LC_PID.c_peca.sala && lcTem('c_peca') && !s.chao[A.solo.sala]) {
  s.mao = {obj:A.solo.objeto, volta:state.loop}; save(); return lcMsg('Peça na mão. Leve-a ao Subsolo nesta volta.');
 }
 if (A.conserto) {
  if (!s.diag || !lcAlvos().includes(aid)) return lcMsg('Confira o diagnóstico no Dossiê.');
  const trava = lcTravaReparo(A); if (trava && tipo !== 'eco') return lcMsg(trava);
  if ((tipo !== 'solosato' || A.solo.tipo !== 'individual') && lcFaltas(A).length) return lcMsg('Confira o preparo no cartão desta atividade.');
  if (tipo !== 'dupla' && tipo !== 'eco' && state.room !== 'prototipo') return lcMsg('Vá ao Subsolo.');
 }
 if ((tipo === 'deixarpeca' || tipo === 'deixar' || tipo === 'eco') && state.loop >= 5) return lcMsg('Não há outra volta para recuperar esse preparo.');
 if (tipo === 'dupla' && LC_MGA[aid] && !(state.resolvidos && state.resolvidos['at:' + aid + ':' + state.loop])) return lcBancadaAtiv(aid, cmd);
 const lerVals = () => [...dlg.querySelectorAll('[data-lcativ="' + aid + '"] [data-lcval]')].map(i => i.value);
 if (A.valores_pedidos && state.room === 'prototipo' && ['solo','solosato','solochao','dupla'].includes(tipo) && A.valores_pedidos.some((k,i) => !lerVals()[i]?.trim())) return lcMsg('Preencha todos os valores. Nenhuma energia foi gasta.');
 if (tipo === 'deixarpeca') {
  const S = A.solo, m = s.mao && s.mao.volta === state.loop ? s.mao : null;
  if (!S || !m || m.obj !== S.objeto) return lcMsg('Você precisa estar com a peça verdadeira na mão.');
  if (state.room !== S.sala) return lcMsg('Leve a peça até ' + lcNomeSala(S.sala) + '.');
  if (s.chaoUsado) return lcMsg('Você já deixou um objeto no chão nesta noite.');
  s.chao[S.sala] = {objeto:m.obj, volta:state.loop}; s.chaoUsado = true; s.mao = null; save();
  return lcMsg('A peça ficou no chão, ao lado do apoio. O chão guarda: na próxima volta ela está aqui.');
 }
 if (tipo === 'deixar') {
  const mao = s.mao && s.mao.volta === state.loop ? s.mao : null, sala = A.acao_de_chao.sala_destino;
  if (!mao || mao.obj !== A.acao_de_chao.objeto || s.chaoUsado) return lcMsg('Você não tem objeto para deixar (ou já usou o seu único objeto de chão).');
  if (state.room !== sala) return lcMsg('Leve até ' + (LC_ATE[sala] || lcNomeSala(sala)) + '.');
  s.chao[sala] = {objeto:mao.obj, volta:state.loop}; s.chaoUsado = true; s.mao = null; save();
  return lcMsg('Você deixou o objeto no chão. O chão guarda: na próxima volta, qualquer pessoa acha aqui.');
 }
 if (tipo !== 'eco' && state.loop < lcVmin(A)) return lcMsg('Só a partir da volta ' + lcVmin(A) + '.');
 if (tipo === 'verpainel') {
  if (!A.entrega_diagnostico || state.room !== 'prototipo' || lcFaltas(A).length || s.painelVisto === state.loop || !lcGastar(A.custo_por_pessoa || 1)) return;
  s.painelVisto = state.loop;
  if (!lcTem('obs_painel')) state.clues.push({id:'lc-obs_painel', name:'Anotação do painel', text:lcObsPainel(), room:lcNomeSala('prototipo'), tipo:'Observação', loop:state.loop, etq:''});
  save(); renderJournal(); return lcMsg('Os três indicadores ficaram no caderno. Compare com a legenda do Ateliê em Atividades.');
 }
 if (tipo === 'comparar') {
  if (!A.entrega_diagnostico || state.room !== 'atelie' || !s.painelVisto || lcFaltas(A).length || s.feitas[aid]) return;
  const lidos = [...dlg.querySelectorAll('[data-lcleg]')].map(x => x.value), esperado = A.perguntaB.certo[lcCausa()];
  if (esperado.some((v,i) => !lidos[i])) return lcMsg('Preencha os três indicadores antes de comparar.');
  if (esperado.some((v,i) => v !== Number(lidos[i]))) return lcMsg('Há uma diferença com a sua anotação do painel. Releia antes de gastar energia.');
  if (!lcGastar(1)) return;
  const msg = lcFimAtividade(A, 'comparação individual'); save(); renderJournal(); return lcMsg(msg);
 }
 if (tipo === 'dupla') {
  const outro = papel0 === 'A' ? 'B' : 'A', inp = dlg.querySelector('[data-lcpal="' + aid + '"]');
  if (!lcPalOk(aid, outro, inp?.value)) return lcMsg('A palavra não confere. Escute a outra pessoa: ela precisa estar na outra sala agora.');
  if (A.perguntaB && papel0 === 'B') { const m = [...dlg.querySelectorAll('[data-lcleg]')].map(x => x.value), c = A.perguntaB.certo[lcCausa()] || []; if (m.some(v => v === '')) return lcMsg('Marque como está cada parte, do jeito que a outra pessoa descreveu.'); if (m.some((v, i) => Number(v) !== c[i])) return lcMsg('Não bate com o painel. Peça para descrever de novo, uma parte por vez.'); }
  const ladoVals = A.valores_pedidos && state.room === 'prototipo';
  if (A.valores_pedidos && !ladoVals) { return lcMsg('Sua parte está feita. Quem está no Subsolo gira, liga ou digita, e confere os valores com você.'); }
  const jaPagou = A.entrega_diagnostico && papel0 === 'A' && s.painelVisto === state.loop;   // quem já pagou para olhar o painel não paga de novo ao fazer em dupla
  if (A.entrega_diagnostico && papel0 === 'A' && !jaPagou) return lcMsg('Olhe o painel primeiro.');
  if (!jaPagou && !lcGastar(A.custo_por_pessoa || 1)) return;
  if (ladoVals) { const r = lcConfere(A, lerVals()); if (r.certos !== r.tot) { save(); return lcMsg(lcMsgErro(A, r, A.custo_por_pessoa || 1)); } }
  const r = lcFimAtividade(A, 'em dupla'); save(); renderClues?.(); renderJournal?.(); return lcMsg(r);
 }
 if (tipo === 'solosato') {
  const S = A.solo; if (!S) return;
  if (S.tipo === 'individual') {
   const fg = S.no_proprio_caderno.filter(g => !lcTemGrupo(g)), falta = fg.map(g => LC.grupos_fonte[g].rotulo), obj = fg.filter(g => (S.objetos || []).includes(g)).map(g => LC.grupos_fonte[g].rotulo);
   if (obj.length) return lcMsg('Pelo interfone não passa objeto. Falta com você: ' + obj.join(' · ') + '.');
   if (falta.length > 1) return lcMsg('A Dra. Sato confia em UMA informação que você viu e não anotou. Ainda faltam: ' + falta.join(' · ') + '.');
  } else if (!(s.mao && s.mao.volta === state.loop && s.mao.obj === S.objeto)) return lcMsg('Você precisa estar com a peça verdadeira na mão, nesta volta.');
  if (!lcGastar(S.custo + 1)) return;
  const r = lcConfere(A, lerVals());
  if (r.certos !== r.tot) { save(); return lcMsg(lcMsgErro(A, r, S.custo + 1)); }
  const m = lcFimAtividade(A, 'sem dupla, com a Dra. Sato na linha'); save(); return lcMsg((S.tipo === 'individual' ? 'Pelo interfone, a Dra. Sato escuta e demora: "Desta vez eu confio. ' + (A.id === 'coop_circuito' ? 'Liga' : 'Gira') + '." ' : 'A Dra. Sato dita pelo interfone: "Cinto na trava. Puxa. Agora a peça." ') + m);
 }
 if (tipo === 'solo' || tipo === 'solochao') {
  const S = A.solo; if (!S) return;
  if (tipo === 'solochao') {
   const o = s.chao[S.sala]; if (!(o && o.objeto === S.objeto && o.volta < state.loop)) return lcMsg('Sem dupla, a peça precisa ter ficado no chão do Subsolo numa volta anterior. Traga a peça e deixe ao lado do apoio.');
  } else {
   const falta = S.no_proprio_caderno.filter(g => !lcTemGrupo(g)).map(g => LC.grupos_fonte[g].rotulo);
   if (falta.length) return lcMsg('Sem dupla, tudo precisa estar no SEU caderno. Falta: ' + falta.join(' · ') + '.');
  }
  if (!lcGastar(S.custo)) return;
  const r = lcConfere(A, lerVals());
  if (r.certos !== r.tot) { save(); return lcMsg(lcMsgErro(A, r, S.custo)); }
  const m = lcFimAtividade(A, 'sem dupla'); save(); return lcMsg(m);
 }
 const seg = lcSeg(), na = seg >= LC_JANELA[0] && seg <= LC_JANELA[1];
 if (tipo === 'eco') {
  if (state.room !== A.solo.sala_gravar || s.eco) return lcMsg('O eco é gravado uma vez no Pátio.');
  if (state.loop < A.solo.volta_min_gravar) return lcMsg('O eco grava a partir da volta ' + A.solo.volta_min_gravar + '.');
  if (!na) return lcMsg('Fora da janela do raio (' + lcMM(LC_JANELA[0]) + ' a ' + lcMM(LC_JANELA[1]) + '). Agora são ' + lcMM(Math.floor(seg)) + '.');
  if (!lcGastar(A.solo.custo_gravar)) return;
  s.eco = {volta:state.loop}; lcDarPista(A.solo.produto_eco); save(); return lcMsg('ECO GRAVADO. Em outra volta, baixe a alavanca no Subsolo.');
 }
 if (tipo === 'raiosato') {
  if (!na) return lcMsg('Fora da janela do raio. Agora são ' + lcMM(Math.floor(seg)) + '.');
  if (!lcGastar(A.solo.custo_executar + 1)) return;
  const r = lcFimAtividade(A, 'sem dupla, com a Dra. Sato na linha'); save(); return lcMsg('A Dra. Sato conta o raio pelo interfone: "Agora." Você baixa a alavanca. ' + r);
 }
 if (tipo === 'ecoalavanca') {
  if (!s.eco || s.eco.volta >= state.loop) return lcMsg('Falta o eco: numa volta anterior, grave a chave no Pátio.');
  if (!na) return lcMsg('Fora da janela do raio. Agora são ' + lcMM(Math.floor(seg)) + '.');
  if (!lcGastar(A.solo.custo_executar)) return;
  const r = lcFimAtividade(A, 'sem dupla, com o eco'); save(); return lcMsg(r);
 }
 if (tipo === 'raio') {
  const cod = (document.getElementById('lcCodChaveIn')?.value || '').trim();
  if (!na) return lcMsg('Fora da janela do raio (' + lcMM(LC_JANELA[0]) + ' a ' + lcMM(LC_JANELA[1]) + '). Agora são ' + lcMM(Math.floor(seg)) + '.');
  const ok = [0, 1, 2].some(d => { const t = Math.floor(seg / 10) - d; return String(100 + Math.floor(hashTxt('chave' + state.loop + ':' + t + ':' + semente()) * 900)) === cod; });
  if (!ok) return lcMsg('O código da chave não confere. A outra pessoa precisa estar segurando a chave {ch} no Pátio e dizer o número que aparece.');
  if (!lcGastar(A.custo_por_pessoa || 1)) return;
  const r = lcFimAtividade(A, 'em dupla'); save(); return lcMsg(r);
 }
}
const LC_ONDE = {prova_falsa:'olhe a peça da Galeria de perto, com alguma coisa para comparar', trajeto:'veja a câmera da Central, a porta de serviço e o chão da Área de descanso', cracha:'descubra quem usou o crachá que abre a porta de serviço'};
function lcRevelar(){
 const s = lcS(), nome = (document.getElementById('lcNome')?.value || '').trim();
 if (s.revelado) return lcMsg('Você já usou a tentativa.');
 if (typeof andando === 'function' && andando()) return lcMsg('Espere chegar à Recepção.');
 if (state.phase !== 'playing' || lcSeg() >= 300) return lcMsg('O telão da Recepção só aceita o Revelar durante uma volta.');
 if (state.loop !== 5) return lcMsg('O telão da Recepção só aceita o Revelar na última volta.');
 if (state.room !== 'recepcao') return lcMsg('Para Revelar, vá à Recepção.');
 const falta = ['prova_falsa','trajeto','cracha'].filter(g => !lcTemGrupo(g));
 if (falta.length) return lcMsg('Faltam no SEU caderno: ' + falta.map(g => LC.grupos_fonte[g].rotulo).join(' · ') + '. Verifique as salas ou a Mesa da noite.');
 if (window.Otto && !window.Otto.reconstruido()) return lcMsg('Reconstrua a queda e o retorno na Mesa da noite. Sua tentativa foi preservada.');
 if (!nome) return lcMsg('Diga o nome.');
 const ok = normResp(LC.culpado.split(' ')[0]) === normResp(nome.split(' ')[0]);
 s.revelado = {ok, nome}; save();
 lcMsg(ok ? 'Três provas, três perguntas respondidas: o que foi feito, por onde passou, de quem era a mão. O nome fecha.' : 'O nome não fecha com as três provas.');
}
const lcCodPista = pid => Array.from({length:4}, (_, i) => 'ABCDEFGHJKLMNPRSTUVXZ'[Math.floor(hashTxt('cp' + pid + i + semente()) * 21)]).join('');
function lcReceber(cod){
 const s = lcS(), c = normResp(cod);
 if ((s.recebeu[state.loop] || 0) >= 3) return lcMsg('Só 3 pistas por pausa.');
 const p = LC.pistas.find(x => lcAtiva(x) && !x.daAtividade && lcCodPista(x.id) === c);
 if (!p) return lcMsg('Código inválido.');
 if (lcTem(p.id)) return lcMsg('Você já tem essa pista.');
 s.recebeu[state.loop] = (s.recebeu[state.loop] || 0) + 1;
 state.clues.push({id:lcId(p.id), room:lcNomeSala(p.sala), name:lcTok(p.previa || p.id), text:lcTexto(p), tipo:'Relato', loop:state.loop, recebida:true, etq:p.etiqueta || ''}); save();
 lcMsg('Recebida: ' + (p.previa || p.id) + '. (Troca de pista não gasta energia.)');
 return true;
}
let lcAba = 'dossie', lcTimer = 0, lcSeguro = false;
function lcAbrir(aba){
 if (aba && aba !== lcAba) lcUlt = null;
 lcAba = aba || lcAba;
 let d = document.getElementById('lcDialog');
 if (!d) {
  d = document.createElement('dialog'); d.id = 'lcDialog'; d.className = 'lc-dialog'; document.body.appendChild(d);
  d.addEventListener('click', e => {
   const t = e.target.closest('button,input'); if (!t) return;
   if (t.dataset.lcaba) { lcAbrir(t.dataset.lcaba); return; }
   if (t.id === 'lcFechar') { d.close(); return; }
   if (t.dataset.lcagir) { lcAgir(t.dataset.lcagir); lcDesenhar(true); return; }
   if (t.id === 'lcAnexar' || t.id === 'lcLaudo') {
    const causa = d.querySelector('[name=lccausa]:checked')?.value, ids = [...d.querySelectorAll('[name=lcprova]:checked')].map(i => i.value);
    if (!causa) return lcMsg('Escolha o defeito.');
    const m = lcAnexar(causa, ids, t.id === 'lcLaudo'); lcDesenhar(true); lcMsg(m); return;
   }
   if (t.id === 'lcRevelar') { lcRevelar(); lcDesenhar(true); return; }
   if (t.id === 'lcCod') { const id = d.querySelector('#lcPassar')?.value; if (id) { d.querySelector('#lcCodTxt').textContent = 'Código: ' + lcCodPista(id); lcUlt = null; lcReporMsg(d); } return; }
   if (t.id === 'lcReceber') { const ci = d.querySelector('#lcCodIn'); if (lcReceber(ci.value)) ci.value = ''; lcDesenhar(true); return; }
  });
  const hold = (on) => { lcSeguro = on; const c = document.getElementById('lcChaveCod'), b = document.getElementById('lcSegurar'), sp = b && b.dataset.lcsegpal; if (c) c.textContent = !on ? '' : sp ? 'Palavra para dizer em voz alta: ' + lcPal(sp.split(':')[0], sp.split(':')[1], lcSlot()) : 'Código da chave: ' + lcCodChave(); };
  for (const ev of ['pointerdown','pointerup','pointerleave','pointercancel']) d.addEventListener(ev, e => { if (e.target.id === 'lcSegurar') hold(ev === 'pointerdown'); });
  d.addEventListener('close', () => { lcSeguro = false; lcUlt = null; clearInterval(lcTimer); });
  d.addEventListener('toggle', e => { const t = e.target; if (t && t.dataset && t.dataset.lcativ) lcCartao[t.dataset.lcativ] = t.open; }, true);
 }
 lcDesenhar(true);
 if (!d.open) d.showModal();
 clearInterval(lcTimer);
 let t = 0; lcRelogio(d);
 lcTimer = setInterval(() => { if (++t % 8 === 0) lcDesenhar(false); lcRelogio(d); }, 250);
}
function lcRelogio(d){
 const r = d.querySelector('[data-lcrelogio]'); if (!r) return;
 const seg = lcSeg(), a = LC_JANELA[0], b = LC_JANELA[1];
 r.textContent = state.phase !== 'playing' ? 'Relógio parado.' : 'Decorridos ' + lcMM(Math.max(0, Math.floor(seg))) + ' · ' +
  (seg < a ? 'janela em ' + Math.ceil(a - seg) + ' s' : seg <= b ? 'agora! Restam ' + Math.ceil(b - seg) + ' s' : 'janela encerrada nesta volta.');
}
// Redesenho da janela (a cada 2 s e depois de cada ação). Não depende de foco: no iPhone, tocar numa caixa de marcar não dá foco a ela.
// 1) se o conteúdo não mudou, não mexe em nada (toque, rolagem, marcas e campos ficam como estão);
// 2) se mudou, na mesma aba, repõe o defeito e as pistas marcadas, o que foi digitado, as explicações abertas, a rolagem e a última mensagem.
const lcChaveCampo = i => (i.closest('[data-lcativ]')?.dataset.lcativ || '') + '|' + (i.id || (i.dataset.lcval != null ? 'v' + i.dataset.lcval : i.dataset.lcleg != null ? 'l' + i.dataset.lcleg : i.dataset.lcpal != null ? 'p' : ''));
function lcReporMsg(d){
 if (lcUlt && (lcUlt.aba !== lcAba || lcUlt.volta !== state.loop)) lcUlt = null;
 const m = d.querySelector('#lcMsg'), t = lcUlt ? lcUlt.t : ''; if (m && m.textContent !== t) m.textContent = t;
}
function lcDesenhar(forcar){
 const d = document.getElementById('lcDialog'); if (!d || !d.open && !forcar) return;
 if (!forcar && lcSeguro) return;
 // não redesenha enquanto a pessoa digita (campo de texto ou lista com o teclado aberto)
 const ae = document.activeElement;
 if (!forcar && ae && d.contains(ae) && /INPUT|SELECT/.test(ae.tagName) && !/radio|checkbox/.test(ae.type || '')) return;
 const html = lcTok(lcPainelHtml(lcAba)), mesma = d._aba === lcAba;
 if (mesma && d._html === html && d.querySelector('#lcMsg')) { lcReporMsg(d); return; }
 const campos = mesma ? [...d.querySelectorAll('input:not([type=radio]):not([type=checkbox]),select')].map(i => [lcChaveCampo(i), i.value]) : [];
 const causa = mesma ? d.querySelector('[name=lccausa]:checked')?.value : null, provas = mesma ? [...d.querySelectorAll('[name=lcprova]:checked')].map(i => i.value) : [];
 const abertos = mesma ? [...d.querySelectorAll('details.lc-dic:not([data-lcativ])')].map(x => x.open) : [], rol = d.scrollTop;
 d.innerHTML = '<button type="button" id="lcFechar" class="lc-x" aria-label="Fechar">✕</button><h3 class="lc-tit">' + lcFicha('img:T01') + 'A Máquina</h3>' + html;
 d._html = html; d._aba = lcAba;
 d.querySelectorAll('input:not([type=radio]):not([type=checkbox]),select').forEach(i => { const g = campos.find(x => x[0] === lcChaveCampo(i)); if (g && g[1] !== '' && (!i.options || [...i.options].some(o => o.value === g[1]))) i.value = g[1]; });
 if (causa) d.querySelectorAll('[name=lccausa]').forEach(r => { if (r.value === causa) r.checked = true; });
 if (provas.length) d.querySelectorAll('[name=lcprova]').forEach(x => { if (provas.includes(x.value)) x.checked = true; });
 if (causa || provas.length) lcPreConf();
 d.querySelectorAll('details.lc-dic:not([data-lcativ])').forEach((x, n) => { if (abertos[n]) x.open = true; });
 d.scrollTop = mesma ? rol : 0;
 lcReporMsg(d); lcRelogio(d);
}
function lcBotao(){
 if (document.getElementById('lcBarra')) return;
 const n = document.createElement('nav'); n.id = 'lcBarra'; n.className = 'lc-barra'; n.setAttribute('aria-label', 'Atalhos da partida');
 n.innerHTML = '<button type="button" id="lcBtnMapa">' + lcFicha('img:ui/mapa', 'sm') + '<span>Mapa</span></button>' +
  '<button type="button" id="lcBtnMaq" class="pri">' + lcFicha('img:T01', 'sm') + '<span>Máquina</span></button>' +
  '<button type="button" id="lcBtnCad">' + lcFicha('img:ui/caderno', 'sm') + '<span>Caderno <b id="lcBarN">' + ((typeof state !== 'undefined' && state && state.clues || []).length) + '</b></span></button>';
 document.body.appendChild(n);
 n.querySelector('#lcBtnMaq').onclick = () => lcAbrir();
 n.querySelector('#lcBtnCad').onclick = () => { renderJournal(); popup('journalDialog'); };
 n.querySelector('#lcBtnMapa').onclick = () => {
  const g = document.getElementById('roomGrid'), b = document.getElementById('roomMapButton');
  if (state.phase === 'between') { toast('O mapa abre quando a próxima volta começar.'); return; }
  if (b && !b.classList.contains('hidden')) b.click();
  if (g && !g.classList.contains('hidden')) g.scrollIntoView({block:'start', behavior:'instant'});
 };
 lcAtualizarBotao();
}
function lcAtualizarBotao(){
 const barra = document.getElementById('lcBarra');
 const some = typeof state === 'undefined' || !state || !['choose','playing','between'].includes(state.phase);
 if (barra) barra.hidden = some;
 if (document.body) document.body.classList.toggle('com-barra', !!barra && !some);
}
if (typeof document !== 'undefined') { const i = setInterval(() => { if (document.body) { lcBotao(); clearInterval(i); } }, 300); }
// ---- Escrita antiga da máscara (revisão 10): escrita inventada, própria do Loop. Os símbolos são conteúdo de pista (não ícone de interface).
// O sprite (museu/icones/ui/glifos.svg) vai embutido no body: <use> apontando para arquivo externo falha no Safari e em file://.
const LC_GLIFOS = [['ver','ver'],['dizer','dizer'],['rosto','rosto'],['pedra','pedra'],['casa','casa'],['guardar','guardar'],['tempo','tempo'],['ir','ir'],['voltar','voltar'],['dia','dia'],['noite','noite'],['vida','vida']];
const LC_INSC = {copia:['rosto','pedra','ver','noite','guardar-esp','tempo'], verdadeira:['rosto','pedra','ver','noite','guardar','tempo']};
let lcGlifosPedido = false;
function lcGlifosSprite(){
 if (lcGlifosPedido || typeof document === 'undefined' || !document.body) return; lcGlifosPedido = true;
 if (!document.getElementById('bancadaCss')) { const l = document.createElement('link'); l.id = 'bancadaCss'; l.rel = 'stylesheet'; l.href = new URL('bancada.css?v=8', LC_BASE).href; document.head.appendChild(l); }
 fetch(new URL('museu/icones/ui/glifos.svg?v=1', LC_BASE).href).then(r => r.ok ? r.text() : '').then(t => { if (!t || document.getElementById('lcGlifos')) return; const d = document.createElement('div'); d.id = 'lcGlifos'; d.hidden = true; d.setAttribute('aria-hidden', 'true'); d.innerHTML = t; document.body.prepend(d); }).catch(() => { lcGlifosPedido = false; });
}
if (typeof document !== 'undefined') { const i = setInterval(() => { if (document.body) { lcGlifosSprite(); clearInterval(i); } }, 300); }
const lcGl = id => '<svg class="glifo" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><use href="#g-' + id + '"/></svg>';
// bloco desenhado embaixo do texto da pista (o texto continua inteiro: leitor de tela e simulador de texto leem só ele)
function lcGlifosHtml(cid){
 const p = typeof LC_PID !== 'undefined' && LC_PID[String(cid).replace(/^lc-/, '')]; if (!p || !p.glifos) return '';
 lcGlifosSprite();
 if (p.glifos === 'tabua') return '<div class="lc-gl tabua" aria-hidden="true">' + LC_GLIFOS.map(([g, w]) => '<span class="t">' + lcGl(g) + '<small>' + w + '</small></span>').join('') + '</div>';
 const ins = LC_INSC[p.glifos]; if (!ins) return '';
 return '<div class="lc-gl faixa-pedra" aria-hidden="true">' + ins.map(lcGl).join('') + '</div>';
}
if (typeof window !== 'undefined') window.lcGlifosHtml = lcGlifosHtml;
// ---- Bancada de investigação: minigames (vindos da Reserva) que abrem ao coletar certas pistas
const LC_MG = {
 tombo_2:{ativ:'livro', resp:0, img:['N18'], nome:'Ler a foto antiga do catálogo', texto:'A foto antiga mostra a peça escura, fosca. Ela foi tirada de baixo. O que aparece gravado na base?', opcoes:['Um número de três algarismos','O nome de quem doou','O ano em que a peça chegou','A marca de quem restaurou'],
  dicas:['Foto de catálogo serve para identificar a peça.','O que identifica uma peça não muda quando ela troca de sala.']},
 falsa_1:{ativ:'marca', resp:4, nome:'Olhar a peça com luz de lado', texto:'Mude o ângulo da luz e veja o que a peça mostra de verdade.',
  antes:{se:['par_foto'], ativ:'livro', resp:0, img:['GAL_B','N18'], nome:'Antes de acender a luz', texto:'Se esta peça for a mesma da foto grande do catálogo, o que a luz de lado tem de mostrar nela?', opcoes:['Arranhada, beiradas roídas','Lisinha, beiradas retas','Arranhada, beiradas retas','Lisinha, beiradas roídas'],
   dicas:['No caderno, procure a pista “Foto grande do catálogo”.','Confira uma coisa de cada vez: primeiro a superfície, depois as beiradas.']},
  luz:{achou:'O verniz cobre tudo por igual, até o grão. Nenhuma borda gasta, nenhum risco de uso.', falta:'ainda não apareceu nada', botao:'Anotar o que apareceu', img:'GAL_B_mascara'},
  dicas:['Luz de frente esconde. Luz de lado mostra a superfície.','Quase no fim do curso da luz, a superfície aparece inteira.']},
 traj_1:{ativ:'livro', resp:0, img:['S01_B'], nome:'Olhar a fita da porta de serviço', texto:'A fita mostra a porta de serviço às 4:00. Alguém de paletó encosta um crachá no leitor. No tapete, embaixo da pessoa, aparecem gotas. Pelo que você sabe da noite, ela está entrando ou saindo?', opcoes:['Entrando: vem da rua','Saindo: vai para a rua','Só passando, sem abrir a porta'],
  dicas:['Repare no que pinga no tapete.','Lá fora chove desde ontem.']},
 insc_copia:{ativ:'glifos', resp:0, nome:'Ler a inscrição da máscara', texto:'Confira cada símbolo da máscara com a tábua do livro de registro. Um deles não bate. Qual?', insc:['rosto','pedra','ver','noite','guardar-esp','tempo'], opcoes:['5','4','3','2'],
  dicas:['Ponha a tábua ao lado e confira símbolo por símbolo, da esquerda para a direita.','Não olhe só o desenho: olhe para que lado ele abre.']},
 c_peca:{ativ:'livro', resp:0, img:['D10'], nome:'Abrir uma caixa da estante', texto:'Na estante, quatro caixas iguais, cada uma com a sua etiqueta. Pelo que o seu caderno diz da caixa do patrocínio, qual você abre?', opcoes:['BANNERS – NÃO ABRIR','MOLDURAS – FRÁGIL','LÂMPADAS – NÃO EMPILHAR','CATÁLOGOS – NÃO MOLHAR'],
  dicas:['No caderno, procure o que se diz de uma caixa do patrocínio.','A caixa certa entrou leve e agora pesa demais para o que a etiqueta diz.']}
};
// A ordem das opções (e a posição certa da luz) muda com a semente: nada para decorar entre partidas.
function lcMgSorteado(id, mg){
 const g0 = rngMuseu(Math.floor(hashTxt('mg' + id + ':' + state.caseIndex + ':' + semente()) * 4294967295) >>> 0)();   // mistura a mais: sementes vizinhas não caem na mesma posição
 // Revisão 17: a posição certa da luz é só de lado (2, 4 ou 5; a 3 é a do meio, de frente, e a 1 é a de partida), para a dica "Luz de frente esconde" nunca contradizer a tela.
 if (mg.luz) { const certo = [2, 4, 5][Math.floor(g0 * 3)]; return Object.assign({}, mg, {resp:certo, luz:Object.assign({}, mg.luz, {certo}), dicas:['Luz de frente esconde. Luz de lado mostra a superfície.','Vá devagar, uma posição por vez: numa delas a superfície aparece inteira.']}); }
 if (!Array.isArray(mg.opcoes) || typeof mg.resp !== 'number') return mg;
 const n = mg.opcoes.length, g = Math.floor(g0 * n);
 return Object.assign({}, mg, {opcoes:mg.opcoes.slice(g).concat(mg.opcoes.slice(0, g)), resp:(mg.resp - g + n) % n});
}
const lcMgFoto = (d, mg) => { try { d.tabIndex = -1; d.style.outline = 'none'; d.focus({preventScroll:true}); } catch (e) {}   // nenhuma resposta abre com cara de escolhida (o foco fica na janela)
 if (!mg.img || !mg.img.length) return; const f = document.createElement('div'); f.className = 'mg-foto'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = mg.img.map(n => '<span class="ic3d"><img src="' + lcIc(n) + '" alt=""></span>').join(''); const h = d.querySelector('h2'); if (h) h.before(f); };
const LC_MG_ERRO = {antes:'Ainda não. Releia no caderno a foto grande do catálogo.', outro:'Ainda não fechou. Olhe de novo o que está na tela e no seu caderno.', dupla:'Ainda não fechou. Releia as pistas do caderno e converse com a sua dupla.'};
function lcBancada(q){
 const mg1 = LC_MG[q.lcp], pre = mg1 && mg1.antes && (!mg1.antes.se || mg1.antes.se.some(lcTem)) && !(state.resolvidos && state.resolvidos[q.id + ':antes']);   // pergunta de história antes do controle: a pessoa deduz, o controle só confirma
 const mg0 = pre ? mg1.antes : mg1, mg = mg0 && lcMgSorteado(q.lcp + (pre ? ':antes' : ''), mg0);
 if (!mg || (state.resolvidos && state.resolvidos[q.id])) return false;
 Promise.all([import('./reserva/banco.mjs'), import('./reserva/minigames.mjs?v=9')]).then(([B, M]) => {
  if (!document.getElementById('bancadaCss')) { const l = document.createElement('link'); l.id = 'bancadaCss'; l.rel = 'stylesheet'; l.href = new URL('bancada.css?v=8', LC_BASE).href; document.head.appendChild(l); }
  let d = document.getElementById('lcBancada');
  if (!d) { d = document.createElement('dialog'); d.id = 'lcBancada'; d.className = 'lc-banc'; document.body.appendChild(d); }
  const montaA = mg => Object.assign({}, B.atividades[mg.ativ], {nome:mg.nome, texto:mg.texto, reserva:[LC_MG_ERRO.antes, LC_MG_ERRO.outro]}, mg.opcoes ? {opcoes:mg.opcoes} : {}, mg.itens ? {itens:mg.itens, clipes:mg.clipes} : {}, mg.luz ? {luz:Object.assign({}, mg.luz, mg.luz.img ? {img:lcIc(mg.luz.img)} : {})} : {}, mg.insc ? {insc:mg.insc, tabua:LC_GLIFOS} : {}, mg.dicas ? {dicas:mg.dicas} : {});
  const A = montaA(mg);
  // Revisão 17: "Antes de acender a luz" e a luz de lado usam a mesma janela, uma depois da outra. A primeira já abre com a altura da segunda
  // (medida numa cópia escondida), para a janela não crescer nem pular na troca.
  d.style.minHeight = '';
  if (mg1.antes && mg1.luz) {
   if (pre) try { const t = document.createElement('dialog'); t.className = 'lc-banc mede'; t.style.visibility = 'hidden'; document.body.appendChild(t);
    M.abrirMinigame(t, montaA(lcMgSorteado(q.lcp, mg1)), lcCausa().slice(0,1), async () => ''); d._altLuz = Math.ceil(t.getBoundingClientRect().height); t.close(); t.remove(); } catch (e) {}
   if (d._altLuz) d.style.minHeight = d._altLuz + 'px';
  }
  const aoAbrir = () => lcMgFoto(d, mg);
  M.abrirMinigame(d, A, lcCausa().slice(0,1), async v => {
   if (String(v) !== String(mg.resp)) return pre ? LC_MG_ERRO.antes : LC_MG_ERRO.outro;
   if (pre) { (state.resolvidos ||= {})[q.id + ':antes'] = true; save(); setTimeout(() => lcBancada(q), 60); return ''; }
   (state.resolvidos ||= {})[q.id] = true; save();
   setTimeout(() => collect(q.id), 0);
   return '';
  });
  aoAbrir();
 }).catch(() => { (state.resolvidos ||= {})[q.id] = true; save(); collect(q.id); });
 return true;
}
// minigame antes de atividades em dupla de investigação (comparar provas)
const LC_MGA = {
 coop_original_copia:{ativ:'comparar', resp:0, img:['GAL_B','N18'], nome:'Comparar a peça da Galeria com a foto', texto:'Uma pessoa descreve a peça, a outra olha a foto do catálogo. O que não bate?', opcoes:['As bordas da foto estão gastas e as da Galeria estão intactas','A peça está mais suja que na foto','A base é mais alta'],
  dicas:['Descreva a peça em voz alta, da esquerda para a direita.','Compare o desgaste nas bordas da peça da foto e da peça da Galeria.']},
 coop_acusacao_defesa:{ativ:'livro', resp:0, img:['S01_B','L08'], nome:'Pôr a escala e o bilhete lado a lado', texto:'O bilhete não tem assinatura. O que, na escala, foi escrito pela mesma mão?', opcoes:['O visto do patrocínio, no pé da folha','O nome BRAGA, na linha da porta de serviço','A linha "liberado até o fim do turno"','Nada: a escala é toda impressa'],
  dicas:['Quem está com o bilhete diz como é a letra. Quem está com a escala procura igual.','A letra do bilhete deita para a direita.']},
 coop_entrou_nao_saiu:{ativ:'livro', resp:2, img:['P01_B','S01_B'], nome:'Cruzar as duas listas', texto:'Três pessoas assinaram a entrada. Qual delas a roleta da saída não registrou?', opcoes:['O entregador de flores','A fotógrafa','Quem assinou pelo patrocínio'],
  dicas:['Leia o livro de visitas em voz alta, nome por nome.','Quem está na Central confere cada nome na roleta da saída.']}
};
function lcBancadaAtiv(aid, cmd){
 const mg = lcMgSorteado(aid, LC_MGA[aid]);
 Promise.all([import('./reserva/banco.mjs'), import('./reserva/minigames.mjs?v=9')]).then(([B, M]) => {
  if (!document.getElementById('bancadaCss')) { const l = document.createElement('link'); l.id = 'bancadaCss'; l.rel = 'stylesheet'; l.href = new URL('bancada.css?v=8', LC_BASE).href; document.head.appendChild(l); }
  let d = document.getElementById('lcBancada');
  if (!d) { d = document.createElement('dialog'); d.id = 'lcBancada'; d.className = 'lc-banc'; document.body.appendChild(d); }
  const A = Object.assign({}, B.atividades[mg.ativ], {nome:mg.nome, texto:mg.texto, opcoes:mg.opcoes, reserva:[LC_MG_ERRO.dupla]}, mg.dicas ? {dicas:mg.dicas} : {});
  M.abrirMinigame(d, A, lcCausa().slice(0,1), async v => {
   if (String(v) !== String(mg.resp)) return LC_MG_ERRO.dupla;
   (state.resolvidos ||= {})['at:' + aid + ':' + state.loop] = true; save();
   setTimeout(() => lcAgir(cmd), 0);
   return '';
  });
  lcMgFoto(d, mg);
 }).catch(() => { (state.resolvidos ||= {})['at:' + aid + ':' + state.loop] = true; lcAgir(cmd); });
}
// fatos da noite que este caderno comprova (o telão monta a fita do tempo com o que a turma toda achou)
const LC_FATO_PISTA = {troca:['data_1','data_2','data_3'], motivo:['motivo_1','lenz_mot_2','lenz_mot_3','v5_lenz'], copia:['falsa_2','falsa_3','coop_copia_ok','foto_solo','c_peca','insc_copia'], entrada:['lenz_op_1','cracha_4','cofre_ronda','assim_par'], teo:['empurra_1','empurra_2','lenz_3'], raio:['raio_1','raio_2'], passagem:['traj_1','traj_2','traj_3'], cracha:['cracha_3','lenz_2','coop_veredito'], engano:['rev_3']};
window.lcFatos = () => [...new Set([...Object.keys(LC_FATO_PISTA).filter(k => LC_FATO_PISTA[k].some(p => LC_PID[p] && lcTem(p))), ...(window.Otto?.fatos?.() || [])])];
window.lcDefeito = () => lcS().diag ? LC_NOME[lcCausa()] : '';   // décima linha da fita: o defeito da noite, de quem anexou o diagnóstico
// Missão secreta: cada pessoa recebe um objetivo particular. Cumprir rende +1 de energia na volta seguinte.
const LC_MISSOES = [
 {t:'Descubra o que o Braga está escondendo.', ok:() => lcTem('cracha_3') || lcTem('v4_braga') || lcTem('cofre_ronda')},
 {t:'Descubra o que aconteceu com o Otto.', ok:() => lcTem('lenz_3') || (lcTem('empurra_1') && lcTem('empurra_2'))},
 {t:'Descubra quem ganha dinheiro se a peça sumir.', ok:() => lcTemGrupo('motivo_lenz')},
 {t:'Descubra por que a tinta da Ivone não faz dela culpada.', ok:() => lcTem('ivone_red') && (lcTem('ivone_1x') || lcTem('dis_cafeira'))},
 {t:'Descubra o que o Aurélio sabia e não disse.', ok:() => lcTem('aurelio_2')},
 {t:'Descubra para onde vão as pegadas.', ok:() => ['coop_pegadas','pegadas_solo','lenz_3'].some(lcTem)},
 {t:'Descubra o que tem na caixa que pesa demais.', ok:() => lcTem('c_peca')},
 {t:'Descubra o que o Nico está guardando.', ok:() => lcTem('nico_1')}
];
function lcMissao(){ const s = lcS(); if (s.missao == null) s.missao = Math.floor(Math.random() * LC_MISSOES.length); return LC_MISSOES[s.missao % LC_MISSOES.length]; }
function lcMissaoChecar(){
 const s = lcS(), m = lcMissao();
 if (s.missaoOk || !m.ok()) return;
 s.missaoOk = state.loop;
 if (state.loop < 5) { s.debitos[state.loop + 1] = (s.debitos[state.loop + 1] || 0) - 1; toast('Missão secreta cumprida! Você ganha +1 de energia na próxima volta.'); }
 else toast('Missão secreta cumprida!');
 save();
}
function lcMissaoHtml(){
 const s = lcS(), m = lcMissao(); lcMissaoChecar();
 return '<section class="lc-missao' + (s.missaoOk ? ' ok' : '') + '"><h4>' + lcFicha('img:ui/missao', 'sm') + 'Sua missão secreta</h4><p>' + esc(m.t) + '</p><small>Só você sabe. ' + (window.coop && state.loop < 5 ? 'Na pausa, conte para a turma. Pode blefar. ' : '') + (s.missaoOk ? 'Você cumpriu na volta ' + s.missaoOk + '.' + (window.coop ? ' A turma vê o seu nome no telão, no fim.' : '') : state.loop < 5 ? 'Se você cumprir, ganha +1 de energia na próxima volta.' : 'Última chance para cumprir a missão.') + '</small></section>';
}
// Papéis da última volta: na pausa da volta 4, em sala, cada pessoa toca num papel. A tela da volta 5 mostra a dica do papel e o telão mostra nome e papel. Não muda regra.
const LC_PAPEL_IC = {A:'T01', B:'M03', Central:'S01_B', PortaVoz:'P01_B', Guardiao:'ui/caderno'};
function lcPapeisHtml(){
 const s = lcS(), P5 = LC.papeis_volta5;
 return '<div class="lc-papeis"><p class="lc-papeis-t">Qual é o seu papel na última volta?</p>' + P5.papeis.map(p => '<button type="button" class="lc-papel-b' + (s.papel5 === p.id ? ' on' : '') + '" data-lcpapel="' + p.id + '" aria-pressed="' + (s.papel5 === p.id) + '">' + lcFicha('img:' + LC_PAPEL_IC[p.id], 'sm') + '<span>' + esc(p.nome) + '</span></button>').join('') + (s.papel5 ? '<p class="lc-papeis-d">' + esc(lcTok(P5.dica_de_tela[s.papel5])) + '</p>' : '') + '</div>';
}
const lcPapelNome = id => (LC.papeis_volta5.papeis.find(p => p.id === id) || {}).nome || '';
const lcPapelDica = () => { const s = lcS(); return s.papel5 ? lcTok(LC.papeis_volta5.dica_de_tela[s.papel5]) : ''; };
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lcpapel]'); if (!b) return; const s = lcS(); s.papel5 = b.dataset.lcpapel; save(); try { window.coop && window.coop.papel && window.coop.papel(lcPapelNome(s.papel5)); } catch (err) {} const h = b.closest('.lc-papeis'); if (h) h.outerHTML = lcPapeisHtml(); });
