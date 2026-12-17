/* Relógio narrativo e finais compartilhados entre o jogo e o telão. */
const LOOP_FINAIS = {
  Ouro: 'A máquina para e a verdade fica. Pela primeira vez o relógio marca 5:01. “Achei o Otto. Ele está respirando.” Lá fora, uma sirene. Na Sala das coleções, o Otto abre os olhos.',
  Desligar: 'O relógio passa de 5:00 e continua. “Achei o Otto. Ele está respirando.” A sirene do resgate chamado para Otto se aproxima. Vocês devolveram a manhã ao museu. Ninguém viu o que vocês viram.',
  Revelar: 'As 3 provas apareceram neste telão. Às 5:00 o museu esquece de novo. Os cadernos, não. A máquina ainda gira.',
  Parcial: 'O museu reinicia mais uma vez. Na Galeria, a cópia continua na base, cheirando a verniz. O caso fica aberto, e os cadernos de vocês são a peça principal.',
  'Mínimo': 'O museu esquece de novo. O raio cai, a luz volta, o homem de paletó desce a escada. Os cadernos não esquecem. Já é um começo.'
};
// Nome do desfecho na tela (o identificador interno não muda).
// Frases que só aparecem quando alguém tem a fonte no caderno (igual a regras.final_frases nos dados):
// a sirene, se alguém contou do Otto à Dra. Sato pelo interfone; o Otto acordando, se alguém viu o Otto.
const LOOP_FINAL_COND = [[' A sirene do resgate chamado para Otto se aproxima.', 'loopSato'], [' Lá fora, uma sirene.', 'loopSato'], [' Na Sala das coleções, o Otto abre os olhos.', 'loopTeo']];
function loopFinalTexto(final, respostas) {
  const tem = k => (respostas || []).some(r => r && r[k]);
  return LOOP_FINAL_COND.reduce((t, [frase, k]) => tem(k) ? t : t.split(frase).join(''), LOOP_FINAIS[final] || '');
}
const LOOP_FINAL_NOME = { Ouro: 'Ouro', Desligar: 'A noite andou', Revelar: 'A verdade apareceu', Parcial: 'Caso aberto', 'Mínimo': 'O museu esqueceu' };
const LOOP_CONVERSA = 'Consertar a noite ou contar a verdade: dava para fazer as duas coisas? Se só desse uma, qual vocês escolhiam, e quem pagava por ela?';


function loopHora(duracao, restante) {   // o relógio do mundo é um só: o minuto da volta, de 0:00 a 5:00
  const decorrido = Math.max(0, Math.min(300, Math.floor((duracao - restante) * 300 / duracao)));
  return Math.floor(decorrido / 60) + ':' + String(decorrido % 60).padStart(2, '0');
}

function loopFinalTurma(respostas) {
  const conhecidos = respostas.map(r => r?.loopFinal).filter(f => Object.hasOwn(LOOP_FINAIS, f));
  if (!conhecidos.length) return null;
  const desligou = conhecidos.some(f => f === 'Ouro' || f === 'Desligar');
  const revelou = conhecidos.some(f => f === 'Ouro' || f === 'Revelar');
  const final = desligou && revelou ? 'Ouro' : desligou ? 'Desligar' : revelou ? 'Revelar'
    : conhecidos.includes('Parcial') ? 'Parcial' : 'Mínimo';
  return { final, registrados: conhecidos.length };
}

// Fita do tempo: fatos da noite que a turma pode descobrir (o telão junta o que cada pessoa achou).
// Na ordem em que aconteceu. ic = miniatura 3D da sala ou do objeto onde o fato se deu (museu/icones).
const LOOP_LINHA = [
  {id:'troca', hora:'Dias antes', ic:'V13', txt:'A peça principal sai para "limpeza" e volta no mesmo dia'},
  {id:'motivo', hora:'Dias antes', ic:'P01_B', txt:'Se a peça sumir, o seguro paga o patrocinador'},
  {id:'copia', hora:'Hoje', ic:'GAL_B_testa', txt:'A peça da Galeria é cópia: verniz novo, peso e escrita errados'},
  {id:'entrada', hora:'Hoje', ic:'DESC_B', txt:'O homem do patrocínio assina o livro à tarde e volta à noite pela porta de serviço'},
  {id:'teo', hora:'Antes de 0:00', ic:'D10', txt:'Otto confronta quem trocou a máscara e é empurrado na Sala das coleções'},
  {id:'raio', hora:'Apagão', ic:'Q01', txt:'O raio atinge o Pátio e a luz apaga'},
  {id:'passagem', hora:'4:00', ic:'S01_B', txt:'Alguém de paletó volta e vai para o Subsolo'},
  {id:'cracha', hora:'4:00', ic:'L08', txt:'É Lenz quem usa o crachá do Braga'},
  {id:'engano', hora:'4:10', ic:'T01', txt:'Ele quer apagar cinco minutos. Aos 5:00, a Câmara repete a cena de 0:00'}
];
function loopFitaHtml(listas, total, nomes, defeitos, base) {   // nomes (opcional): quem trouxe cada lista, na mesma ordem; defeitos: o defeito anexado por cada pessoa; base: endereço da pasta museu/icones/
  const cont = id => listas.filter(l => Array.isArray(l) && l.includes(id)).length;
  // "Quem trouxe" cabe numa linha: o primeiro nome de até 2 pessoas e "+N" (com dois primeiros nomes iguais, entra a inicial do sobrenome)
  const curto = (n, outros) => { const p = String(n).trim().split(/\s+/); if (p[1] && /^\d+$/.test(p[1])) return p[0] + ' ' + p[1];   // "Participante 2" fica inteiro
   return outros.some(o => o !== n && String(o).trim().split(/\s+/)[0] === p[0]) && p[1] ? p[0] + ' ' + p[1][0] + '.' : p[0]; };
  const lista = q => q.length ? q.slice(0, 2).map(n => curto(n, q.slice(0, 2))).join(', ') + (q.length > 2 ? ' +' + (q.length - 2) : '') : '';
  const quem = id => Array.isArray(nomes) ? lista(listas.map((l, i) => Array.isArray(l) && l.includes(id) ? nomes[i] : '').filter(Boolean)) : '';
  const h = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const img = n => '<img src="' + (base || 'museu/icones/') + n + '.webp" alt="">';
  const vago = '<img class="tl-vago" src="' + (base || 'museu/icones/') + 'ui/fato-falta.webp" alt="">';   // fato que ninguém achou: moldura vazia (ícone próprio do Loop)
  const achados = LOOP_LINHA.filter(f => cont(f.id) > 0).length;
  const ds = (Array.isArray(defeitos) ? defeitos : []).map((d, i) => d ? [d, Array.isArray(nomes) ? nomes[i] : ''] : null).filter(Boolean);
  const linha = (ok, ic, hora, txt, q, n) => '<li class="' + (ok ? 'achou' : 'falta') + '"><span class="ic">' + (ok ? img(ic) : vago) + '</span><b>' + hora + '</b><span class="tx">' + (ok ? txt : 'Ninguém achou ainda') + '</span>' + (ok && n ? '<i>' + (q ? '<small>' + h(q) + '</small>' : '<span>' + n + (n === 1 ? ' pessoa' : ' pessoas') + '</span>') + '</i>' : '') + '</li>';
  // os fatos achados ganham a página; os que ninguém achou viram uma ficha só
  const tot = LOOP_LINHA.length + 1, ach = achados + (ds.length ? 1 : 0), escuro = tot - ach;
  return '<div class="tl-fita" style="--linhas:' + (ach + (escuro ? 1 : 0)) + '"><p class="tl-volta"><span>A NOITE RECONSTRUÍDA · ' + ach + ' DE ' + tot + ' FATOS</span>' + (Array.isArray(nomes) && ach ? '<span class="tl-quem">QUEM TROUXE</span>' : '') + '</p><ol>' +
    LOOP_LINHA.map(f => { const n = cont(f.id); return n > 0 ? linha(true, f.ic, f.hora, f.txt, quem(f.id), n) : ''; }).join('') +
    (ds.length ? linha(true, 'M03', '5:00', 'Por que a máquina travou: ' + h(ds[0][0]), lista(ds.map(d => d[1]).filter(Boolean)), ds.length) : '') +
    (escuro ? '<li class="falta"><span class="ic">' + vago + '</span><b>' + escuro + '</b><span class="tx">' + (escuro === 1 ? 'fato ficou no escuro' : 'fatos ficaram no escuro') + '</span></li>' : '') + '</ol></div>';
}
