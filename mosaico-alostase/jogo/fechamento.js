// Mosaico Alostase · fechamento das atividades (guia de finalização v1.1): "Balanço da atividade".
// Estrutura: meta, resultado e motivo do encerramento; evidências da sessão (duas leituras comparáveis, com unidade e momento);
// ação executada × resultado observado × interpretação do modelo; uma pergunta que exige citar um registro; detalhes em tabela.
// Função pura (só devolve HTML), para o jogo solo, a sala (celular, telão, painel) e os testes.
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const virgula = (v, casas = 1) => (Number.isFinite(+v) ? (+v).toFixed(casas).replace('.', ',') : '—');

/** Tabela de detalhes com legenda; linhas: matriz de textos já formatados (serão escapados). */
export function tabela(legenda, cab, linhas) {
  return `<table class="tbl"><caption>${esc(legenda)}</caption><thead><tr>${cab.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${linhas.map((l) => `<tr>${l.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;
}

/**
 * o = { titulo?, meta, resultado, encerramento, dados: [texto], acao, observado, interpretacao, pergunta, detalhes?: html }
 * "dados" só recebe valores do registro da sessão; ausência vira "sem dado", nunca zero.
 */
export function balanco(o) {
  return `<section class="card balanco" aria-labelledby="balanco-t">
    <h2 id="balanco-t" tabindex="-1">${esc(o.titulo || 'Balanço da atividade')}</h2>
    <p><b>Meta:</b> ${esc(o.meta)}</p>
    <p><b>Resultado:</b> ${esc(o.resultado)}</p>
    <p><b>Encerramento registrado:</b> ${esc(o.encerramento)}</p>
    <h3>O que os dados mostram</h3>
    <ul class="porque">${(o.dados || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
    <dl class="tri"><dt>Ação executada</dt><dd>${esc(o.acao)}</dd><dt>Resultado observado</dt><dd>${esc(o.observado)}</dd><dt>Interpretação do modelo</dt><dd>${esc(o.interpretacao)}</dd></dl>
    <h3>Para pensar</h3>
    <p class="pensar">${esc(o.pergunta)}</p>
    ${o.detalhes ? `<details class="detalhes"><summary>Ver detalhes</summary>${o.detalhes}</details>` : ''}
  </section>`;
}

/** Leva o foco ao título quando a tela muda (teclado e leitor de tela). */
export function focarTitulo(raiz = document) { const t = raiz.querySelector('#balanco-t'); if (t) t.focus({ preventScroll: true }); }

/** Rodapé de saídas: repetir, outra opção e sair. */
export function saidas(lista) { return lista.map(([id, rot, cls]) => `<button class="${cls || 'btn ok block'}" id="${id}">${esc(rot)}</button>`).join(''); }

/** Leituras do Prognóstico: primeiro e último valor esperado de uma mesma variável (duas leituras comparáveis). */
export function duasLeituras(respostas, variavel, hhmm) {
  const r = respostas.filter((x) => x.variavel === variavel && !x.auto);
  if (r.length < 2) return null;
  const a = r[0], b = r[r.length - 1];
  return { a, b, texto: (def) => `${def.nome}: esperado ${virgula(a.valor, def.casas)} → ${virgula(b.valor, def.casas)} ${def.unidade} (${hhmm(a.hora)} → ${hhmm(b.hora)}); seu palpite ${virgula(a.palpite, def.casas)} → ${virgula(b.palpite, def.casas)}.` };
}
