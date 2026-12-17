// O palpite numérico vai para a sala. Hipótese e reflexão vivem apenas na tela do aluno.
import { VARIAVEIS, hhmm, explicar, cortisolForaDoJogo } from '../jogo/prognostico.js';
import { listaDaRotina } from '../jogo/ui.js';
import { partidaDe, perguntaAtual } from './engine.js?v=4';

const HIPOTESES = {
  glicemia: ['Absorção após a refeição', 'Retorno em direção ao valor de base', 'Manutenção entre refeições'],
  cortisol: ['Fase de subida do ritmo diário', 'Fase de queda do ritmo diário', 'Resposta ao exercício recente'],
};
const alternativas = (q) => [...HIPOTESES[q.variavel], 'Ainda estou em dúvida'];
export const motivo = (q, k) => alternativas(q)[k] || '';
export function campoMotivo(q, k) {
  return `<label class="campo fundamento">O que orienta sua previsão?
    <select data-a="fundamento" required><option value="">Escolha uma hipótese</option>${alternativas(q).map((op, i) =>
      `<option value="${i}" ${k === i ? 'selected' : ''}>${op}</option>`).join('')}</select></label>
    <p class="muted privado">Só o valor vai para a sala. Sua hipótese fica nesta tela.</p>`;
}

const direcoes = ['Menor', 'Igual', 'Maior'];
const fmt = (v, def) => v.toFixed(def.casas).replace('.', ',') + ' ' + def.unidade;

// A única condição que muda é o horário da leitura. Nunca repetir uma questão da partida.
// O contraste respeita a precisão exibida, a vigília e os limites de modelagem da rotina.
export function contraste(st, id) {
  const p = partidaDe(st);
  const tentativas = p.perguntas.map((q, i) => ({ q, i, v: st.resp[i]?.[id] }));
  const erro = ({ v, q }) => v == null ? -1 : Math.abs(v - q.valor) / (q.faixa[1] - q.faixa[0]);
  tentativas.sort((a, b) => erro(b) - erro(a));
  for (const { q, i, v } of tentativas) {
    const def = VARIAVEIS[q.variavel];
    const validos = p.dia.porHora.filter((r) => !r.dormindo && r.hora !== p.ancora.hora &&
      !p.perguntas.some((x) => x.variavel === q.variavel && x.hora === r.hora) &&
      !(q.variavel === 'cortisol' && cortisolForaDoJogo(p.rotina, r.hora)));
    const ordem = (r) => (24 + r.hora - p.ancora.hora) % 24;
    validos.sort((a, b) => Math.abs(ordem(a) - ordem(q)) - Math.abs(ordem(b) - ordem(q)));
    const outro = validos.find((x) => fmt(x[q.variavel], def) !== fmt(q.valor, def)) || validos[0];
    if (!outro) continue;
    const novo = outro[q.variavel];
    const resposta = 1 + Math.sign(Number(novo.toFixed(def.casas)) - Number(q.valor.toFixed(def.casas)));
    return { i, v, q, def, hora: outro.hora, novo, resposta, mecanismo: explicar(p.rotina, outro.hora, q.variavel).slice(0, 2).join(' ') };
  }
  return null;
}

export function desafio(st, id, loc) {
  const c = contraste(st, id);
  if (!c) return '';
  const { q, v, def, hora, novo, resposta, mecanismo } = c;
  const feito = direcoes[loc.direcao] != null;
  const opcao = (r, i) => `<button class="btn sec" data-a="contraste" data-v="${i}">${r}</button>`;
  return `<section class="card transferencia">
    ${loc.simulado ? '<p>Na sala, a reflexão fica na tela individual.</p>' : `<details><summary>Reflexão pessoal opcional</summary>
      <p>Às ${hhmm(q.hora)}, ${v == null ? 'você não enviou uma estimativa' : `você previu ${fmt(v, def)}`}. O modelo indicou ${fmt(q.valor, def)}.</p>
      <label class="campo">O que você faria agora?
        <select data-revisao>
          <option value="">Escolha se quiser registrar aqui</option>
          ${v == null ? '<option>Formular uma hipótese</option>' : '<option>Manter minha hipótese</option><option>Rever minha hipótese</option>'}
          <option>Buscar outra evidência</option>
        </select>
      </label>
      <label class="campo">Que dado apoia sua decisão? Explique como um evento da rotina altera ${q.variavel === 'glicemia' ? 'a glicemia' : 'o cortisol'} nesse horário.
        <textarea rows="3" maxlength="700" autocomplete="off" spellcheck="false" data-nota></textarea>
      </label>
      <p class="muted">Seu rascunho fica só nesta tela e é descartado ao sair dela.</p>
    </details>`}
    <h3>E se mudar apenas o horário?</h3>
    <p>Às ${hhmm(q.hora)}, o modelo indicou ${fmt(q.valor, def)} de ${def.nome.toLowerCase()}. Na mesma rotina, como seria o valor às ${hhmm(hora)}?</p>
    <details><summary>Consultar horários da rotina</summary>${listaDaRotina(partidaDe(st).rotina)}</details>
    ${feito ? `<div role="status" tabindex="-1" data-retorno><p>Sua previsão foi “${direcoes[loc.direcao]}”. O valor às ${hhmm(hora)} foi <b>${fmt(novo, def)}</b>, ${direcoes[resposta].toLowerCase()} ao comparar as duas leituras na precisão exibida.</p>
      <p>${mecanismo} Que dado apoia sua explicação? O que você manteria ou mudaria nela?</p></div>` :
      `<p class="muted">Preveja antes de comparar. Que mecanismo explica sua escolha?</p>
      <div class="row">${direcoes.map(opcao).join('')}</div>`}
    </section>`;
}

// Um novo ciclo deve começar sem arrastar hipótese, palpite ou resultado anterior.
export function novaRodada(loc, st) {
  if (loc.rodada !== st.rodada) {
    Object.assign(loc, { rodada: st.rodada, valor: {}, motivos: {}, enviados: {}, direcao: null });
  }
}

export function prepararEnvio(raiz, st, loc) {
  const campo = raiz.querySelector('[data-a="fundamento"]'), q = perguntaAtual(st);
  if (!q || st.fase !== 'pergunta' || !campo) return null;
  if (campo.value === '') { campo.reportValidity(); campo.focus(); return null; }
  const v = Number(raiz.querySelector('#sl').value);
  if (!Number.isFinite(v)) return null;
  loc.enviados[st.qi] = { motivo: Number(campo.value), valor: v };
  return { t: 'responder', rodada: st.rodada, qi: st.qi, valor: v };
}

export function acaoPessoal(a, el, loc, st, m, root) {
  if (a === 'fundamento') { loc.motivos[st.qi] = el.value === '' ? null : Number(el.value); return true; }
  if (a !== 'contraste') return false;
  if (st.fase !== 'fim' || loc.direcao != null) return true;
  const nota = root.querySelector('[data-nota]');
  const texto = nota?.value, aberto = nota?.closest('details').open, escolha = root.querySelector('[data-revisao]')?.value;
  loc.direcao = Number(el.dataset.v);
  m.draw(true);
  const campo = root.querySelector('[data-nota]');
  if (campo && nota) {
    campo.value = texto;
    campo.closest('details').open = aberto;
    root.querySelector('[data-revisao]').value = escolha;
  }
  root.querySelector('[data-retorno]')?.focus();
  return true;
}
