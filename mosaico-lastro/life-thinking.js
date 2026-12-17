// As escolhas de raciocínio vivem só nesta aba. Nunca fazem parte de run, do
// rascunho em localStorage ou dos arquivos de campanha, relatório e planilha.
import { FIELDS } from "./life-content.js";
import { strategyName } from "./life-closing.js";
import { choicesFor, focusFor, alternativeFor, rerunStage, observe } from "./life-reasoning.js";

export function thinking({ esc, num, fieldValue, modal, options }) {
  const directions = [[-1, "Diminui"], [0, "Fica igual"], [1, "Aumenta"]];
  const revisions = ["Mantenho", "Revejo", "Faltam dados"];
  const label = d => directions.find(([k]) => k === d)[1].toLowerCase();
  const field = key => FIELDS.find(f => f.key === key);
  const name = key => key === "strategy" ? "Estratégia" : field(key).label;
  const amount = (key, value) => key === "strategy" ? strategyName(value) : fieldValue(field(key), value);
  const directionButtons = (action, labels = directions) =>
    '<div class="think-directions">' + labels.map(([k, text]) =>
      `<button type="button" class="secondary" data-think="${action}" data-value="${k}">${text}</button>`).join("") + "</div>";
  const scratch = group => group
    ? '<p class="micro">Cada participante formula sua explicação em silêncio ou no papel. Depois, registrem apenas a escolha do setor na tela coletiva.</p>'
    : '<details class="think-note"><summary>Rascunho pessoal opcional</summary><label>Explique a ligação entre a decisão e o sinal.<textarea rows="2" maxlength="500" autocomplete="off" spellcheck="false"></textarea></label><p class="micro">Visível nesta tela. O texto é descartado ao sair deste quadro e fica fora dos arquivos.</p></details>';
  const entries = [];
  let pending = null, selected = null;
  const clear = () => { entries.length = 0; pending = null; selected = null; };
  const current = (run, panel) => entries.find(x => x.index === run.turns.length && (panel == null || x.id === panel.id));

  function prompt(run, plan, response, panel, action, button) {
    const group = run.config.mode === "teams";
    const forecast = ["forecast", "sector-forecast", "compare-plans"].includes(action);
    if (!forecast && action !== (group ? "approve" : "advance")) return false;
    const existing = current(run, group || forecast ? panel : null);
    const keys = choicesFor(panel, plan, run.plan, !group && !forecast);
    const changed = keys.some(k => k === "strategy" ? response !== run.turns.at(-1)?.response : plan[k] !== run.plan[k]);
    // Uma decisão nova ou a primeira etapa precisa de previsão. Repetir o plano continua rápido.
    if (existing || (!forecast && run.day && !changed)) return false;
    pending = { index: run.turns.length, id: panel.id, group, panel: panel.name, keys, plan: { ...plan }, response, button };
    const values = keys.map(k => [k, name(k) + " · " + amount(k, k === "strategy" ? response : plan[k])]);
    const day = Math.min(run.day + run.config.step, run.config.days);
    modal(group ? "Hipótese do setor" : "Sua previsão fisiológica",
      `<div class="think-input"><div class="eyebrow">${esc(panel.name)} · dia ${run.day} → ${day}</div>
      <label>Decisão a acompanhar<select id="think-key">${options(values, keys[0])}</select></label>
      <div id="think-case"></div>
      <p class="micro">Que mecanismo liga essa decisão ao indicador? Explique com suas palavras antes de escolher.</p>
      ${scratch(group)}
      <p class="micro">A previsão fica nesta aba até a recarga. Sem nota. Ao escolher a direção, você vai ${forecast ? "ver a projeção" : group ? "confirmar o setor" : "executar a etapa"}.</p>
      ${directionButtons("predict")}<p role="status" class="think-alert"></p></div>`);
    setQuestion(run);
    document.querySelector("#think-key").focus({ preventScroll: true });
    return true;
  }
  function setQuestion(run) {
    const key = document.querySelector("#think-key").value;
    const f = focusFor(key);
    document.querySelector("#think-case").innerHTML =
      `<p class="micro">${esc(name(key))} · <b>${esc(amount(key, key === "strategy" ? pending.response : pending.plan[key]))}</b></p>
      <h3>${esc(f.label)} · agora ${num(run.state[f.metric], 3)}</h3>
      <p class="micro">${esc(f.unit)}. Até o fim da etapa, em que direção esse valor vai mudar?</p>
      <label>Que dado você usaria para explicar a mudança?
      <select id="think-clue" required><option value="">Escolha uma pista</option>${options(f.clues.map(c => [c.id, c.name]), "")}</select></label>`;
    const area = document.querySelector(".think-input textarea");
    if (area) area.value = "";
    document.querySelector(".think-alert").textContent = "";
  }

  function view(run, final = false) {
    const recorded = entries.filter(x => x.index < run.turns.length && (final || x.index === run.turns.length - 1));
    if (!recorded.length) return "";
    const choice = recorded.includes(selected) ? selected : recorded.at(-1);
    const rangeOptions = recorded.map(c => {
      const t = run.turns[c.index];
      return [entries.indexOf(c), `Dias ${t.start}–${t.end} · ${c.panel} · ${name(c.key)}`];
    });
    const headline = recorded.length > 1
      ? `<label>Decisão para rever<select id="think-entry">${options(rangeOptions, entries.indexOf(choice))}</select></label>`
      : `<p class="micro">${esc(rangeOptions[0][1])}</p>`;
    return `<article class="card think-result no-print section-space" data-final="${final ? 1 : 0}">
      <div class="eyebrow">Raciocínio fisiológico · ${recorded.filter(c => c.transfer != null).length} de ${recorded.length} comparações exploradas</div>
      <h3>Da previsão ao resultado</h3>${headline}<div class="think-body" aria-live="polite">${details(run, choice)}</div>
      <p class="micro">Reflexão individual e opcional, sem nota. Concluir a campanha independe desta comparação. A recarga apaga as hipóteses.</p></article>`;
  }
  function details(run, c) {
    const t = run.turns[c.index], obs = observe(run, c.index, c);
    const applied = amount(c.key, obs.applied);
    const previous = amount(c.key, c.key === "strategy" ? c.response : c.plan[c.key]);
    const values = obs.values.map(x => [x.day, "Dia " + x.day + " · " +
      (obs.unitClue === "binary" ? x.value ? "com proteção" : "sem proteção" : num(x.value, 3) + " " + obs.unitClue)]);
    const change = alternativeFor(run, c.index, c.key);
    const compare = `${name(change.key)} · ${amount(change.key, change.original)} → ${amount(change.key, change.value)}`;
    const estimate = c.group ? "Previsão do setor" : "Sua previsão";
    const review = c.review == null
      ? `<label>Qual registro de “${esc(obs.title)}” ajuda a interpretar o resultado?
          <select class="think-day"><option value="">Escolha um registro</option>${options(values, "")}</select></label>
         <p>O que esse dado permite explicar? O que ainda falta verificar? Justifique sua decisão.</p>
         ${scratch(c.group)}
         ${directionButtons("review", revisions.map((r, i) => [i, r]))}`
      : `<p><b>${revisions[c.review]}.</b> ${esc(obs.title)} · ${esc(values.find(([d]) => d === c.day)[1])}</p>
         <p class="micro">${esc(obs.explanation)} Um registro isolado pode ser insuficiente para explicar o resultado.</p>
         <h3>Se uma decisão mudasse…</h3><p>${esc(compare)}.</p>
         <p>Com os mesmos eventos, como ficaria o valor de <b>${esc(obs.label.toLowerCase())}</b> no dia ${t.end} em relação aos ${num(obs.end, 3)} observados? Explique o mecanismo antes de conferir.</p>
         ${c.transfer == null ? directionButtons("try") :
           `<p class="think-highlight">Previsão alternativa · ${label(c.transfer)}. No modelo, ${label(Math.sign(c.result - obs.end))} (${num(obs.end, 3)} → ${num(c.result, 3)}).</p>
            <p>Qual elo do mecanismo explica a diferença ou a estabilidade? Em outra rotina, o que faria sua previsão mudar?</p>
            <p class="micro">Comparação realizada. A simulação refez apenas essa escolha e recalculou as consequências. Sua campanha foi preservada.</p>`}`;
    return `<div data-record="${entries.indexOf(c)}"><p>${esc(name(c.key))} · ${esc(previous)}. ${estimate} · ${esc(obs.label.toLowerCase())} ${label(c.direction)}.</p>
      ${obs.same ? "" : `<p class="caution">O plano mudou depois da previsão. A decisão aplicada foi “${esc(applied)}”. Compare as condições antes de concluir.</p>`}
      <p class="think-highlight">${esc(obs.label)} · dia ${t.start - 1} → dia ${t.end}<br><b>${num(obs.start, 3)} → ${num(obs.end, 3)}</b> (${label(obs.direction)})</p>
      <p class="micro">${esc(obs.unit)}. ${obs.same ? obs.direction === c.direction ? "A direção coincide com a previsão. O mecanismo também se sustenta?" : "A direção difere da previsão. Qual condição você reavaliaria?" : ""}</p>
      ${review}<p role="status" class="think-alert"></p></div>`;
  }

  function change(run, el) {
    if (el.id === "think-key" && pending) setQuestion(run);
    if (el.id === "think-entry") {
      selected = entries[Number(el.value)];
      el.closest(".think-result").querySelector(".think-body").innerHTML = details(run, selected);
    }
  }
  function click(run, el) {
    const { think, value } = el.dataset;
    if (think === "predict" && pending) {
      const clue = document.querySelector("#think-clue");
      if (!clue.value) {
        document.querySelector(".think-alert").textContent = "Escolha uma pista para apoiar a previsão.";
        clue.focus();
        return;
      }
      const { button, keys, ...item } = pending;
      entries.push({ ...item, key: document.querySelector("#think-key").value, clue: clue.value, direction: Number(value) });
      pending = null;
      document.querySelector("#modal").close();
      document.querySelector("#modal-content").replaceChildren();
      button.click();
      return;
    }
    const card = el.closest(".think-result");
    if (!card) return;
    const item = entries[Number(card.querySelector("[data-record]").dataset.record)];
    selected = item;
    if (think === "review") {
      const day = card.querySelector(".think-day");
      if (!day.value) {
        card.querySelector(".think-alert").textContent = "Escolha um registro do Diário para justificar a revisão.";
        day.focus();
        return;
      }
      item.review = Number(value);
      item.day = Number(day.value);
    } else if (think === "try") {
      const next = rerunStage(run, alternativeFor(run, item.index, item.key));
      item.result = next.state[focusFor(item.key).metric];
      item.transfer = Number(value);
    } else return;
    const parent = card.parentNode;
    card.outerHTML = view(run, card.dataset.final === "1");
    const target = parent.querySelector(".think-result");
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest" });
  }
  // Não reexibir rascunhos ao voltar pelo histórico do navegador.
  window.addEventListener("pagehide", () => {
    document.querySelectorAll(".think-note textarea").forEach(area => { area.value = ""; });
  });
  document.querySelector("#modal").addEventListener("close", () => {
    if (!document.querySelector("#modal").open && pending) {
      pending = null;
      document.querySelector("#modal-content").replaceChildren();
    }
  });
  return { clear, prompt, change, click, view, current };
}
