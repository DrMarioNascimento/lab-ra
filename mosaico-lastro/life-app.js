import { thinking } from "./life-thinking.js";
import { focusFor } from "./life-reasoning.js";
import {
  VERSION,
  PROFILES,
  METRICS,
  FIELDS,
  SECTORS,
  RESPONSES,
  SOURCES,
  teams,
  EVENTS,
  SECTOR_LINKS,
  REVISION_REASONS,
  GOAL,
} from "./life-content.js";
import {
  initial,
  defaultPlan,
  validatePlan,
  hours,
  eventFor,
  advance,
  summary,
  benchmark,
  exportSave,
  restoreSave,
  replay,
  workday,
  stepDay,
} from "./life-engine.js";
import {
  closingReason,
  closingResult,
  closingEvidence,
  coordination,
  contributions,
  strategyName,
} from "./life-closing.js";
const $ = (s) => document.querySelector(s),
  KEY = "lastro-life-03",
  DRAFT = KEY + "-draft";
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const num = (v, d = 1) =>
  Number(v).toLocaleString("pt-BR", {
    maximumFractionDigits: d,
    minimumFractionDigits: 0,
  });
const signed = (v, digits = 1) => {
  const shown = Number(v.toFixed(digits));
  return (shown > 0 ? "+" : "") + num(shown || 0, digits);
};
const metricLabel = (k) =>
  k === "achievement"
    ? "Compromissos realizados (%)"
    : METRICS.find((m) => m[0] === k)?.[1] || k;
const fieldValue = (f, v) =>
  f.options
    ? f.options.find((o) => o[0] === v)?.[1] ?? String(v)
    : num(v) + " " + f.unit;
const linkedKeys = (sectors) => [
  ...new Set(sectors.flatMap((x) => SECTOR_LINKS[x] || [])),
];
const stepLength = () => Math.min(run.config.step, run.config.days - run.day);
function project(p, r = response) {
  validatePlan(p);
  return advance(
    { ...run, config: { ...run.config, mode: "solo" } },
    p,
    r,
    stepLength(),
  );
}
// Uma mudança no setor S desfaz apenas a confirmação de quem cuida de S e a da integração (que confere o conjunto).
function invalidate(sector) {
  const ps = panels();
  approvals = approvals.filter((id) => {
    const t = ps.find((x) => x.id === id);
    return t && !t.sectors.includes(sector) && !t.sectors.includes("fisiologia");
  });
  projection = null;
}
let run = null,
  plan = defaultPlan(),
  response = "maintain",
  approvals = [],
  revisions = [],
  projection = null,
  active = 0,
  screen = "home",
  feedbackStart = 0,
  mode = location.pathname.endsWith("/teams.html") ? "teams" : "solo",
  pendingImport = null,
  storageOK = true;
let settings = {
  days: 84,
  profile: "escritorio",
  mode,
  teamCount: 5,
  students: 35,
  step: 7,
  seed: 31,
  rotation: 0,
};
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    run = restoreSave(raw);
    plan = { ...run.plan };
    settings = { ...run.config };
    const d = JSON.parse(localStorage.getItem(DRAFT) || "null");
    if (d && d.day === run.day) {
      const valid = FIELDS.every((f) =>
        f.options
          ? f.options.some((o) => o[0] === d.plan?.[f.key])
          : Number.isFinite(d.plan?.[f.key]) &&
            d.plan[f.key] >= f.min &&
            d.plan[f.key] <= f.max,
      );
      if (valid) plan = { ...d.plan };
      if (RESPONSES.some((r) => r.id === d.response)) response = d.response;
      active = Number.isInteger(d.active)
        ? Math.max(0, Math.min(d.active, 5))
        : 0;
      // Confirmações, pedidos de revisão e projeção da etapa em preparo sobrevivem a recarregar a página.
      if (valid && Array.isArray(d.approvals))
        approvals = d.approvals.filter((x) => Number.isInteger(x));
      if (Array.isArray(d.revisions)) revisions = d.revisions.slice(0, 30);
      if (valid && d.projection && typeof d.projection === "object")
        projection = d.projection;
    }
  }
} catch {
  storageOK = false;
}
function groups() {
  return teams(
    run?.config.teamCount || settings.teamCount,
    run?.config.students || settings.students,
    run?.config.rotation || 0,
  );
}
function panels() {
  return run?.config.mode === "teams"
    ? groups()
    : Object.keys(SECTORS).map((s, i) => ({
        id: i,
        sectors: [s],
        name: SECTORS[s].name,
        team: 1,
        size: 1,
      }));
}
function persist() {
  try {
    if (run) localStorage.setItem(KEY, exportSave(run));
    localStorage.setItem(
      DRAFT,
      JSON.stringify({
        day: run?.day,
        plan,
        response,
        active,
        approvals,
        revisions,
        projection,
      }),
    );
    storageOK = true;
  } catch {
    storageOK = false;
    toast(
      "O navegador não salvou automaticamente. Use Salvar campanha para baixar o arquivo.",
    );
  }
}
function toast(t) {
  $("#toast").textContent = t;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 4200);
}
function modal(title, html) {
  $("#modal-content").innerHTML =
    '<h2 id="dialog-title">' + esc(title) + "</h2>" + html;
  if (!$("#modal").open) $("#modal").showModal();
}
function go(next) {
  screen = next;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  // O foco vai ao título da nova tela (teclado e leitores de tela), sem rolar.
  const t = $("#main h1, #main h2");
  if (t) {
    if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1");
    t.focus({ preventScroll: true });
  } else $("#main").focus({ preventScroll: true });
}
const button = (action, label, kind = "secondary", disabled = false) =>
  '<button class="' +
  kind +
  '" data-action="' +
  action +
  '" ' +
  (disabled ? "disabled" : "") +
  ">" +
  label +
  "</button>";
const options = (values, selected) =>
  values
    .map(
      ([v, label]) =>
        '<option value="' +
        esc(v) +
        '" ' +
        (v === selected ? "selected" : "") +
        ">" +
        esc(label) +
        "</option>",
    )
    .join("");
const lesson = thinking({ esc, num, fieldValue, modal, options });

function home() {
  return (
    '<div class="aviso-didatico" style="background:#1e3a5f;color:#e8f1fb;padding:8px 12px;border-radius:8px;font-size:13px;margin:8px 12px;text-align:center">Simulador didático longitudinal — não substitui avaliação ou diagnóstico clínico.</div><nav class="abas" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 12px;background:#0a182b"><button class="aba on" data-action="setup-solo" style="min-height:44px;padding:8px;border-radius:10px;background:#1d4ed8;color:#fff;border:0;font-weight:700">Jogo</button><button class="aba" data-action="setup-teams" style="min-height:44px;padding:8px;border-radius:10px;background:#10223b;color:#a9bfd6;border:0;font-weight:700">Setores</button><button class="aba" data-action="help" style="min-height:44px;padding:8px;border-radius:10px;background:#10223b;color:#a9bfd6;border:0;font-weight:700">Sobre</button></nav><section class="hero"><div><div class="eyebrow">Mosaico Homeodinâmico · longitudinal</div><h1>A vida acontece.<br>O corpo <em>registra.</em></h1><p class="intro">Nesta atividade você vive o papel de quem monta a rotina de uma pessoa e acompanha o corpo dela. Trabalhar. Dormir. Cuidar. Treinar. Cada dia muda as condições do próximo. Construa uma rotina e acompanhe o que ela deixa no organismo ao longo do tempo.</p><div class="button-row">' +
    button("setup-solo", "Jogar sozinho", "primary") +
    button("setup-teams", "Jogar por setores (sala)") +
    "</div>" +
    (run
      ? button(
          "resume",
          "Retomar · dia " + run.day + " de " + run.config.days,
          "text-button",
        )
      : "") +
    '<div class="hero-meta"><span>28 a 365 dias</span><span>Individual ou 4–6 equipes em tela compartilhada</span></div><p class="ponte" style="font-size:13px;color:#a9bfd6;margin-top:8px">Par agudo: <a href="../mosaico-alostase/" style="color:#93c5fd">Mosaico Alostase (transversal)</a></p></div><div class="hero-calendar" aria-label="Campanhas de até 365 dias"><div class="inner"><small>UM ANO DE ESCOLHAS</small><strong>365</strong><small>DIAS · UM MESMO ORGANISMO</small></div><span class="calendar-tag">Desgaste</span><span class="calendar-tag">Recuperação</span><span class="calendar-tag">Adaptação</span><span class="calendar-tag">Vida cotidiana</span></div></section><section class="hero-lower"><article><b>01 / O dia tem 24 horas.</b><p>As escolhas de todos os setores precisam caber na mesma rotina.</p></article><article><b>02 / O estado tem uma história.</b><p>23 indicadores e processos, com ritmos de mudança distintos.</p></article><article><b>03 / Modo setores.</b><p>4 a 6 equipes cuidam do mesmo personagem em uma tela compartilhada (atividade de sala).</p></article></section><p class="assinatura" style="text-align:center;font-size:12px;color:#a9bfd6;margin:12px">© Prof. Mário César Nascimento, PhD · Fisiologia Interativa</p>'
  );
}
function setup() {
  return (
    '<section class="setup"><div class="eyebrow">Uma vida, muitas escolhas</div><div class="setup-title"><h1 style="font-size:56px">Prepare a campanha.</h1><p>O organismo é fictício. O histórico será construído pelas decisões.</p></div><div class="button-row quick-start">' +
    button("begin", "Começar já com estas escolhas", "primary") +
    '</div><p class="micro">As opções abaixo já vêm marcadas. Mude só se quiser outra duração ou outro cenário.</p><div class="grid2"><div class="card"><div class="field-row"><label>Modo<select id="setup-mode">' +
    options(
      [
        ["solo", "Individual"],
        ["teams", "Grupos por setor"],
      ],
      mode,
    ) +
    '</select></label><label>Duração simulada<select id="setup-days">' +
    options(
      [
        [28, "28 dias · introdução"],
        [84, "84 dias · trimestre"],
        [180, "180 dias · semestre"],
        [365, "365 dias · um ano"],
      ],
      settings.days,
    ) +
    '</select></label></div><label>Cenário de vida<select id="setup-profile">' +
    options(
      Object.entries(PROFILES).map(([id, p]) => [id, p.name]),
      settings.profile,
    ) +
    '</select></label><div class="field-row"><label>Velocidade (dias por decisão)<select id="setup-step">' +
    options(
      [
        [1, "1 dia · detalhado (lento)"],
        [3, "3 dias · intermediário"],
        [7, "7 dias · longitudinal (rápido)"],
      ],
      settings.step,
    ) +
    '</select></label><label>Semente do cenário<input id="setup-seed" type="number" min="0" max="9999" value="' +
    settings.seed +
    '"></label></div><p class="micro">A mesma semente e o mesmo cenário produzem os mesmos acontecimentos externos. Os resultados dependem das escolhas.</p><p class="micro">Velocidade: quantos dias o modelo avança a cada decisão. 1 = mais lento e detalhado; 7 = mais rápido (longitudinal). O cálculo continua diário.</p></div><div class="card"><h3 id="mode-title">' +
    (mode === "teams"
      ? "Cada grupo cuida de um setor."
      : "Você administra todos os setores.") +
    '</h3><div id="group-setup" ' +
    (mode === "solo" ? "hidden" : "") +
    '><div class="field-row"><label>Equipes<select id="setup-count">' +
    options(
      [
        [4, "4 equipes"],
        [5, "5 equipes"],
        [6, "6 equipes"],
      ],
      settings.teamCount,
    ) +
    '</select></label><label>Participantes<input type="number" min="6" max="400" id="setup-students" value="' +
    settings.students +
    '"></label></div><div id="team-preview">' +
    teamPreview() +
    '</div></div><div class="mode-note" id="mode-note">' +
    modeNote() +
    '</div><p class="micro section-space">O tempo do jogador é livre. O custo fisiológico depende do tempo das atividades simuladas, não da velocidade dos cliques.</p><p class="micro">A cada etapa é possível salvar e continuar em outra aula.</p></div></div><div class="button-row">' +
    button("begin", "Iniciar campanha", "primary") +
    button("import", "Importar campanha salva") +
    '</div><p id="setup-error" class="error" role="alert"></p><p class="micro">Modelo didático experimental: parâmetros explícitos, não ajustados a dados individuais e sem previsão clínica.</p></section>'
  );
}
function modeNote() {
  return mode === "teams"
    ? "Condução presencial em uma tela compartilhada. Passe o controle: cada grupo assume seu painel, confirma e entrega para o próximo. Todos confirmam antes da execução. Não há sincronização entre celulares."
    : "Um jogador acessa todos os painéis, ajusta a rotina e decide quando avançar.";
}
function teamPreview() {
  return teams(settings.teamCount, settings.students, settings.rotation)
    .map(
      (t) =>
        '<p class="micro"><b>Grupo ' +
        t.team +
        " · " +
        t.size +
        " pessoas</b><br>" +
        esc(t.name) +
        "</p>",
    )
    .join("");
}
function metricCard(label, value, detail) {
  return (
    '<div class="stat"><label>' +
    esc(label) +
    "</label><b>" +
    value +
    "</b><small>" +
    esc(detail) +
    "</small></div>"
  );
}
function stats() {
  const m = summary(run);
  return (
    '<div class="grid4">' +
    metricCard(
      "Disponibilidade",
      num(run.state.readiness),
      "índice funcional / 100",
    ) +
    metricCard(
      "Desgaste acumulado",
      num(run.state.wear),
      "índice didático / 100",
    ) +
    metricCard(
      "Atenção",
      num(run.state.attention),
      "desempenho simulado / 100",
    ) +
    metricCard(
      "Compromissos realizados",
      num(m.achievement) + "%",
      "em relação à demanda acumulada",
    ) +
    "</div>"
  );
}
function top() {
  return (
    '<div class="campaign-top"><div><div class="eyebrow">' +
    esc(PROFILES[run.config.profile].name) +
    "</div><h1>Dia " +
    run.day +
    ' <span class="subtle">de ' +
    run.config.days +
    '</span></h1><p class="micro">' +
    (run.config.mode === "solo"
      ? "Individual"
      : run.config.teamCount +
        " equipes · " +
        run.config.students +
        " participantes") +
    " · próxima decisão: " +
    Math.min(run.config.step, run.config.days - run.day) +
    ' dias</p></div><div class="buttons">' +
    button("save", "Salvar campanha", "secondary mini") +
    button("history", "Trajetória", "secondary mini") +
    button("report", "Ver balanço", "secondary mini") +
    '</div></div><div class="progress-track" aria-label="Progresso da campanha"><span style="width:' +
    (run.day / run.config.days) * 100 +
    '%"></span></div>' +
    stats() +
    (!storageOK
      ? '<p class="caution">Salvamento automático indisponível. Baixe a campanha antes de sair.</p>'
      : "")
  );
}
function fieldsHTML(sectors) {
  return FIELDS.filter((f) => sectors.includes(f.sector))
    .map(
      (f) =>
        '<div class="field"><label for="f-' +
        f.key +
        '">' +
        esc(f.label) +
        (f.options
          ? ""
          : '<span class="value" id="v-' +
            f.key +
            '">' +
            num(plan[f.key]) +
            " " +
            f.unit +
            "</span>") +
        "</label>" +
        (f.options
          ? '<select id="f-' +
            f.key +
            '" data-field="' +
            f.key +
            '">' +
            options(f.options, plan[f.key]) +
            "</select>"
          : '<input id="f-' +
            f.key +
            '" type="range" data-field="' +
            f.key +
            '" min="' +
            f.min +
            '" max="' +
            f.max +
            '" step="' +
            f.step +
            '" value="' +
            plan[f.key] +
            '">') +
        "</div>",
    )
    .join("");
}
// v0.5 — consequência da estratégia por contexto: projeta a etapa com cada estratégia e separa
// os dias de atividade dos dias de folga, para mostrar que o custo muda conforme o contexto (MDA).
const CTX_KEYS = [
  ["sleepQuality", "continuidade do sono"],
  ["sleepDebt", "sono pendente"],
  ["arousal", "ativação"],
  ["backlog", "pendências"],
];
function strategyContextHTML() {
  if (!run || run.ended) return "";
  const integration = panels().find(t => t.sectors.includes("fisiologia"));
  if (!lesson.current(run, integration))
    return '<div class="strategy-context">' + button("compare-plans", "Prever e comparar estratégias", "secondary mini") + "</div>";
  const n = stepLength();
  const solo = { ...run, config: { ...run.config, mode: "solo" } };
  const runs = {};
  for (const r of RESPONSES) {
    let x = solo;
    try {
      for (let i = 0; i < n; i++) x = stepDay(x, plan, r.id);
    } catch {
      return "";
    }
    runs[r.id] = x;
  }
  const days = runs.maintain.history.slice(run.day);
  const kinds = [
    ["atividade", (h) => workday(h.day, run.config.profile) && h.effective.work > 0],
    ["folga", (h) => !workday(h.day, run.config.profile) || h.plan.work === 0],
  ];
  const rows = [];
  for (const [kind, test] of kinds) {
    const idx = days.map((h, i) => (test(h) ? i : -1)).filter((i) => i >= 0);
    if (!idx.length) continue;
    const cells = RESPONSES.map((r) => {
      const hs = runs[r.id].history.slice(run.day);
      const parts = CTX_KEYS.map(([k, label]) => {
        const avg = idx.reduce((t, i) => t + hs[i].state[k], 0) / idx.length;
        return label + " " + num(avg);
      });
      return (
        "<td" + (r.id === response ? ' class="chosen"' : "") + ">" + parts.join("<br>") + "</td>"
      );
    }).join("");
    rows.push(
      "<tr><th scope=\"row\">" +
        (kind === "atividade" ? "Dias de atividade" : "Dias de folga ou sem trabalho") +
        " (" + idx.length + ")</th>" +
        cells +
        "</tr>",
    );
  }
  const ach = RESPONSES.map(
    (r) => "<td" + (r.id === response ? ' class="chosen"' : "") + ">" + num(summary(runs[r.id]).achievement) + "%</td>",
  ).join("");
  const attention = RESPONSES.map(
    (r) => "<td" + (r.id === response ? ' class="chosen"' : "") + ">" + num(runs[r.id].state.attention, 3) + "</td>",
  ).join("");
  return (
    '<details class="section-space strategy-context"><summary>Consequência de cada estratégia nesta etapa, por contexto</summary>' +
    '<div class="table-scroll"><table><thead><tr><th>Contexto</th>' +
    RESPONSES.map((r) => "<th>" + esc(r.name) + (r.id === response ? " (escolhida)" : "") + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows.join("") +
    '<tr><th scope="row">Desempenho de atenção ao fim da etapa</th>' + attention + "</tr>" +
    '<tr><th scope="row">Compromissos ao fim da etapa</th>' + ach + "</tr></tbody></table></div>" +
    '<p class="micro">Projeção com o plano atual, se a mesma estratégia valer para toda a etapa. Médias dos dias de cada contexto. Nos dias de atividade, negociar reduz pressão e produção; na folga, negociar adianta pendências e mantém ativação, e recuperar protege o sono.</p></details>'
  );
}

function budgetHTML() {
  const h = hours(plan);
  return (
    '<div class="budget-line ' +
    (h > 24 ? "over" : "") +
    '"><div><span>Agenda máxima de um dia de trabalho e exercício</span><small class="micro" style="display:block">Inclui 1h30 para alimentação e cuidados cotidianos. Dias sem trabalho ou treino liberam tempo.</small></div><b>' +
    num(h, 2) +
    " / 24 h</b></div>"
  );
}
function campaign() {
  const ps = panels();
  active = Math.min(active, ps.length - 1);
  const a = ps[active],
    isIntegration = a.sectors.includes("fisiologia"),
    group = run.config.mode === "teams";
  const tabs = ps
    .map(
      (t, i) =>
        '<button class="sector-tab ' +
        (approvals.includes(t.id) ? "approved" : "") +
        '" role="tab" aria-selected="' +
        (i === active) +
        '" data-tab="' +
        i +
        '"><b>' +
        esc(t.name) +
        '</b><span class="tab-sub">' +
        (group
          ? "Grupo " + t.team + " · " + t.size + " pessoas"
          : "Painel " + (i + 1)) +
        (approvals.includes(t.id) ? " · confirmado" : "") +
        "</span></button>",
    )
    .join("");
  const e = eventFor(run.day + 1, run.config.seed),
    others = ps.filter((t) => !t.sectors.includes("fisiologia"));
  const strategyButtons = RESPONSES.map(
    (r) =>
      '<button class="response ' +
      (response === r.id ? "selected" : "") +
      '" data-response="' +
      r.id +
      '" aria-pressed="' +
      (response === r.id) +
      '">' +
      esc(r.name) +
      "<small>" +
      esc(r.text) +
      "</small></button>",
  ).join("");
  const integration =
    '<p class="subtle">Informação assimétrica: cada setor vê bem o seu painel e um resumo dos demais. Confira as escolhas antes de executar.</p><div class="section-space">' +
    chart() +
    '</div><div class="button-row">' +
    button("instruments", "Ver os 23 indicadores", "secondary mini") +
    button("forecast", "Projetar esta etapa", "secondary mini") +
    "</div>" +
    (projection && lesson.current(run, a)
      ? '<p class="micro">Projeção registrada para esta etapa: disponibilidade ' +
        num(run.state.readiness) +
        " → " +
        num(projection.values.readiness) +
        ", desgaste " +
        num(run.state.wear) +
        " → " +
        num(projection.values.wear) +
        ".</p>"
      : "") +
    (group
      ? '<h3 class="section-space">Estratégia da etapa</h3><p class="micro">Decisão da integração. Vale para todos os dias desta etapa.</p><div class="responses section-space">' +
        strategyButtons +
        "</div>" +
        strategyContextHTML() +
        '<div class="section-space"><h3>Pedir revisão a um setor</h3><p class="micro">Desfaz a confirmação do setor escolhido e registra o motivo no histórico da etapa. Passe o controle ao grupo.</p><div class="field-row"><label>Setor<select id="rev-panel">' +
        options(
          others.map((t) => [t.id, t.name]),
          others[0]?.id,
        ) +
        '</select></label><label>Motivo<select id="rev-reason">' +
        options(
          REVISION_REASONS.map((r, i) => [i, r]),
          0,
        ) +
        "</select></label></div>" +
        button("request-revision", "Pedir revisão", "secondary") +
        (revisions.length
          ? '<ul class="events-list">' +
            revisions
              .map(
                (r) =>
                  "<li><b>Revisão pedida · " +
                  esc(r.name) +
                  "</b><br>" +
                  esc(r.reason) +
                  "</li>",
              )
              .join("") +
            "</ul>"
          : "") +
        "</div>"
      : "") +
    '<div class="checklist section-space">' +
    ps
      .map(
        (t) =>
          '<span class="' +
          (approvals.includes(t.id) ? "done" : "") +
          '">' +
          (group ? "G" + t.team + " · " : "") +
          esc(t.name.split(" + ")[0]) +
          "</span>",
      )
      .join("") +
    '</div><p class="micro section-space">Projeção e resultados são do modelo. Os efeitos não são medidas do corpo do jogador.</p>';
  return (
    top() +
    '<div class="working"><section><div class="sector-tabs" role="tablist" aria-label="Setores">' +
    tabs +
    '</div><div class="box"><div class="sector-heading"><div><span class="step-label">' +
    (group ? "Grupo " + a.team : "Seu painel") +
    "</span><h2>" +
    esc(a.name) +
    "</h2></div>" +
    (group
      ? '<span class="state-badge">' + a.size + " participantes</span>"
      : "") +
    "</div>" +
    (isIntegration
      ? integration
      : (a.sectors.includes("rotina")
          ? '<p class="micro rotina-folga">Nos dias de folga, as horas de trabalho e estudo não são executadas, mas a carga planejada para os dias de atividade invade a folga como preocupação com o trabalho e reduz a continuidade do sono. Planejar menos carga, ou usar a autonomia para reorganizar e negociar, protege o sono da folga.</p>'
          : "") +
        '<div class="sector-fields">' +
        fieldsHTML(a.sectors) +
        '</div><div class="button-row">' +
        button(
          "sector-forecast",
          "Prever o efeito deste setor",
          "secondary mini",
        ) +
        "</div>") +
    '<div id="budget">' +
    budgetHTML() +
    '</div><div class="confirm-line">' +
    (group
      ? button(
          "approve",
          approvals.includes(a.id)
            ? "Setor confirmado"
            : "Confirmar este setor",
          "secondary",
          isIntegration && !others.every((t) => approvals.includes(t.id)),
        )
      : "") +

    button(
      "advance",
      "Viver os próximos " +
        Math.min(run.config.step, run.config.days - run.day) +
        " dias",
      "primary",
      hours(plan) > 24 || (group && approvals.length !== ps.length),
    ) +
    '</div><p class="status-message" id="status">' +
    (group
      ? "Uma mudança em um setor pede nova confirmação desse setor e da integração."
      : "A rotina é calculada dia a dia, incluindo os intervalos entre decisões.") +
    '</p></div></section><aside><article class="card event"><div class="eyebrow">Primeiro dia da etapa · ' +
    e.family +
    "</div><h3>" +
    esc(e.title) +
    "</h3><p>" +
    esc(e.body) +
    '</p><label>Estratégia durante esta etapa</label>' +
    (group
      ? '<p class="state-badge section-space">Definida pela integração: ' +
        esc(RESPONSES.find((r) => r.id === response)?.name) +
        "</p>"
      : '<div class="responses section-space">' + strategyButtons + "</div>" + strategyContextHTML()) +
    '<details><summary>Acontecimentos dos próximos dias</summary><ul class="events-list">' +
    Array.from(
      { length: Math.min(run.config.step, run.config.days - run.day) },
      (_, i) => {
        const d = run.day + i + 1,
          ev = eventFor(d, run.config.seed);
        return (
          "<li><b>Dia " +
          d +
          " · " +
          esc(ev.title) +
          "</b><br>" +
          esc(ev.body) +
          "</li>"
        );
      },
    ).join("") +
    '</ul></details></article><div class="caution">Uma pausa pode mudar a ativação. Ela não repõe água, combustível ou sono automaticamente.</div><details class="section-space"><summary>Como o calendário organiza a rotina</summary><p class="micro">Trabalho: cinco dias a cada sete, exceto turnos (quatro dias a cada seis). O exercício é distribuído pela semana. A folga absorve atrasos; se faltar tempo, o modelo reduz primeiro lazer, convívio, prática de regulação, exercício e por último trabalho. Cada corte aparece no registro. O sono planejado é preservado na agenda, mas pode sofrer interrupções.</p></details></aside></div>'
  );
}
function chart(other = null) {
  const hist = [{ day: 0, state: run.baseline }, ...run.history],
    maxDay = Math.max(1, run.day),
    W = 680,
    H = 190,
    pad = 30;
  const series = [
    ["wear", "Desgaste", "#ee9d76"],
    ["readiness", "Disponibilidade", "#8fbcae"],
    ["fitness", "Capacidade aeróbia", "#b8b6e5"],
  ];
  const line = (rows, key) =>
    rows
      .map(
        (x) =>
          (pad + (x.day / maxDay) * (W - pad * 2)).toFixed(2) +
          "," +
          (H - pad - (x.state[key] / 100) * (H - pad * 2)).toFixed(2),
      )
      .join(" ");
  return (
    '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' +
    W +
    " " +
    H +
    '" role="img" aria-label="Trajetória simulada de desgaste, disponibilidade e capacidade aeróbia">' +
    [0, 50, 100]
      .map(
        (v) =>
          '<line x1="' +
          pad +
          '" y1="' +
          (H - pad - (v / 100) * (H - pad * 2)) +
          '" x2="' +
          (W - pad) +
          '" y2="' +
          (H - pad - (v / 100) * (H - pad * 2)) +
          '" stroke="#46584a" stroke-width=".7"/><text x="2" y="' +
          (H - pad - (v / 100) * (H - pad * 2) + 4) +
          '" fill="#adbcaf" font-size="10">' +
          v +
          "</text>",
      )
      .join("") +
    series
      .map(
        ([k, label, color]) =>
          '<polyline points="' +
          line(hist, k) +
          '" fill="none" stroke="' +
          color +
          '" stroke-width="2.2"/>',
      )
      .join("") +
    (other
      ? '<polyline points="' +
        line([{ day: 0, state: other.baseline }, ...other.history], "wear") +
        '" fill="none" stroke="#f2e3b4" stroke-width="2" stroke-dasharray="5 4"/>'
      : "") +
    '<text x="' +
    pad +
    '" y="' +
    (H - 4) +
    '" fill="#adbcaf" font-size="10">Dia 0</text><text x="' +
    W / 2 +
    '" y="' +
    (H - 4) +
    '" fill="#adbcaf" font-size="10" text-anchor="middle">dia da campanha</text><text x="' +
    pad +
    '" y="12" fill="#adbcaf" font-size="10">índice do modelo (0–100)</text><text x="' +
    (W - pad - 45) +
    '" y="' +
    (H - 4) +
    '" fill="#adbcaf" font-size="10">Dia ' +
    run.day +
    '</text></svg><div class="chart-legend">' +
    series
      .map(
        ([, label, color]) =>
          '<span style="--series:' +
          color +
          '">' +
          label +
          (other ? " (executado)" : "") +
          "</span>",
      )
      .join("") +
    (other
      ? '<span class="dashed" style="--series:#f2e3b4">Desgaste: simulado na alternativa (tracejado)</span>'
      : "") +
    "</div></div>"
  );
}
function instruments() {
  return (
    '<p class="micro">Todos os valores são índices do modelo, sem equivalência clínica. “Mais” nem sempre é melhor; consulte o significado de cada dimensão.</p><div class="model-grid">' +
    METRICS.map(
      ([k, label, domain, min, max, direction, desc]) =>
        '<article class="model-metric"><label>' +
        label +
        "</label><b>" +
        num(run.state[k]) +
        '</b><span class="micro"> · ' +
        signed(run.state[k] - run.baseline[k]) +
        ' desde o início</span><div class="meter"><span style="width:' +
        Math.max(0, Math.min(100, ((run.state[k] - min) / (max - min)) * 100)) +
        '%"></span></div><p>' +
        esc(desc) +
        '</p><small class="micro">' +
        direction +
        "</small></article>",
    ).join("") +
    "</div>"
  );
}
function deltas(from) {
  const before = from === 0 ? run.baseline : run.history[from - 1].state;
  return [
    "sleepDebt",
    "physical",
    "mental",
    "wear",
    "fitness",
    "strength",
    "regulation",
    "heatAdapt",
  ]
    .map(
      (k) =>
        '<div class="delta-row"><span>' +
        METRICS.find((m) => m[0] === k)[1] +
        "</span><b>" +
        signed(run.state[k] - before[k]) +
        "</b></div>",
    )
    .join("");
}
function dailyTable(start = 0) {
  return (
    '<div class="table-scroll"><table><thead><tr><th>Dia</th><th>Acontecimento</th><th>Realização / demanda</th><th>Disponibilidade</th><th>Desgaste</th><th>Capacidade aeróbia</th><th>Agenda</th></tr></thead><tbody>' +
    run.history
      .slice(start)
      .map(
        (h) =>
          "<tr><td>" +
          h.day +
          "</td><td>" +
          esc(EVENTS[h.event].title) +
          "</td><td>" +
          num(h.output) +
          " / " +
          num(h.target) +
          "</td><td>" +
          num(h.state.readiness) +
          (h.limited ? " · atividade limitada" : "") +
          "</td><td>" +
          num(h.state.wear) +
          "</td><td>" +
          num(h.state.fitness) +
          "</td><td>" +
          (h.cuts.length
            ? h.cuts
                .map(
                  (c) =>
                    esc(FIELDS.find((f) => f.key === c.key)?.label || c.key) +
                    " −" +
                    num(c.hours, 2) +
                    "h",
                )
                .join("; ")
            : num(h.rest, 2) + "h de folga") +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table></div>"
  );
}
// Devolutiva individual: para cada painel, o que mudou nas decisões e como responderam os indicadores ligados a ele.
function sectorFeedback() {
  const t = run.turns[run.turns.length - 1];
  if (!t) return "";
  const i = run.turns.length - 1,
    prevPlan = i > 0 ? run.turns[i - 1].plan : initial(run.config).plan,
    before = t.start === 1 ? run.baseline : run.history[t.start - 2].state,
    after = run.state;
  const rows = (keys) =>
    keys
      .map(
        (k) =>
          '<div class="delta-row"><span>' +
          esc(metricLabel(k)) +
          "</span><b>" +
          num(before[k]) +
          " → " +
          num(after[k]) +
          " (" +
          signed(after[k] - before[k]) +
          ")</b></div>",
      )
      .join("");
  const cards = panels().map((p) => {
    if (p.sectors.includes("fisiologia")) {
      // v0.5: compara com as duas estratégias não escolhidas e mostra também os indicadores de contexto
      // (continuidade do sono, ativação, pendências), que são onde a estratégia age na folga.
      const others2 = RESPONSES.filter((r) => r.id !== t.response).map((r) => {
        try {
          return { r, other: replay(run, { turn: i, response: r.id }) };
        } catch {
          return { r, other: null };
        }
      });
      const ctxLine = ({ r, other }) =>
        other
          ? '<p class="micro">Mesma etapa com “' +
            esc(r.name) +
            "”: disponibilidade " +
            num(other.state.readiness) +
            " (agora " +
            num(after.readiness) +
            "), desgaste " +
            num(other.state.wear) +
            " (agora " +
            num(after.wear) +
            "), compromissos " +
            num(summary(other).achievement) +
            "% (agora " +
            num(summary(run).achievement) +
            "%); continuidade do sono " +
            num(other.state.sleepQuality) +
            " (agora " +
            num(after.sleepQuality) +
            "), ativação " +
            num(other.state.arousal) +
            " (agora " +
            num(after.arousal) +
            "), pendências " +
            num(other.state.backlog) +
            " (agora " +
            num(after.backlog) +
            ").</p>"
          : "";
      const stageDays = run.history.filter((h) => h.day >= t.start && h.day <= t.end);
      const offDays = stageDays.filter((h) => !workday(h.day, run.config.profile) || h.plan.work === 0).length;
      const ctxNote =
        '<p class="micro">Contexto da etapa: ' +
        (stageDays.length - offDays) +
        " dia(s) de atividade e " +
        offDays +
        " dia(s) de folga ou sem trabalho planejado.</p>";
      const pr = t.meta?.projection,
        revs = t.meta?.revisions || [];
      return (
        '<article class="card sector-feedback"><div class="eyebrow">' +
        esc(p.name) +
        "</div><h3>Estratégia: " +
        esc(RESPONSES.find((r) => r.id === t.response)?.name) +
        "</h3>" +
        ctxNote +
        others2.map(ctxLine).join("") +
        (pr
          ? '<p class="micro">Projeção aprovada × observado: disponibilidade ' +
            num(pr.values.readiness) +
            " × " +
            num(after.readiness) +
            ", desgaste " +
            num(pr.values.wear) +
            " × " +
            num(after.wear) +
            ", atenção " +
            num(pr.values.attention) +
            " × " +
            num(after.attention) +
            "." +
            (Math.abs(pr.values.readiness - after.readiness) > 0.5
              ? " O plano mudou depois da projeção."
              : " O resultado confirmou a projeção.") +
            "</p>"
          : '<p class="micro">Nenhuma projeção foi registrada antes de executar esta etapa.</p>') +
        (revs.length
          ? '<p class="micro">Revisões pedidas: ' +
            revs.map((r) => esc(r.name) + " (" + esc(r.reason) + ")").join("; ") +
            ".</p>"
          : "") +
        rows(SECTOR_LINKS.fisiologia) +
        "</article>"
      );
    }
    const fs = FIELDS.filter((f) => p.sectors.includes(f.sector)),
      changed = fs.filter((f) => t.plan[f.key] !== prevPlan[f.key]);
    return (
      '<article class="card sector-feedback"><div class="eyebrow">' +
      esc(p.name) +
      "</div><h3>" +
      (changed.length
        ? "Suas mudanças nesta etapa"
        : "Plano mantido da etapa anterior") +
      '</h3><p class="micro">' +
      (changed.length
        ? changed
            .map(
              (f) =>
                esc(f.label) +
                ": " +
                esc(fieldValue(f, prevPlan[f.key])) +
                " → " +
                esc(fieldValue(f, t.plan[f.key])),
            )
            .join("; ")
        : "Nenhuma decisão deste setor mudou; os indicadores mostram o efeito da continuidade.") +
      "</p>" +
      rows(linkedKeys(p.sectors)) +
      "</article>"
    );
  });
  return (
    '<section class="section-space"><h3>O que cada setor decidiu e o que respondeu</h3><p class="micro">Indicadores ligados a cada painel pelas equações do modelo, do início ao fim desta etapa.</p><div class="sector-grid section-space">' +
    cards.join("") +
    "</div></section>"
  );
}
function decisionLog() {
  if (!run.turns.length) return "";
  return (
    '<details class="section-space"><summary>Registro de decisões por etapa</summary><div class="table-scroll"><table><thead><tr><th>Dias</th><th>Estratégia</th><th>Revisões pedidas</th><th>Disponibilidade projetada × observada</th></tr></thead><tbody>' +
    run.turns
      .map(
        (t) =>
          "<tr><td>" +
          t.start +
          "–" +
          t.end +
          "</td><td>" +
          esc(RESPONSES.find((r) => r.id === t.response)?.name) +
          "</td><td>" +
          ((t.meta?.revisions || [])
            .map((r) => esc(r.name) + " · " + esc(r.reason))
            .join("<br>") || "—") +
          "</td><td>" +
          (t.meta?.projection
            ? num(t.meta.projection.values.readiness) +
              " × " +
              num(run.history[t.end - 1].state.readiness)
            : "sem projeção") +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table></div></details>"
  );
}
function feedback() {
  const dias = feedbackStart + 1 + " a " + run.day;
  const ponte =
    '<p class="micro" style="margin-top:8px">Ponte transversal (Alostase): <a href="../mosaico-alostase/" style="color:#93c5fd">Mosaico Alostase</a> explora ritmos ao longo do dia e da semana em outro modelo. Compare os mecanismos e respeite as unidades de cada jogo. Aqui o tempo acumula.</p>';
  return (
    top() +
    '<section class="section-space"><div class="eyebrow">O intervalo deixou sinais</div><h2>Dias ' +
    dias +
    '</h2><p class="subtle">Cada etapa deixa créditos (recuperação, adaptação) e débitos (desgaste, dívida de sono). Unidades diferentes — não some tudo em uma nota.</p><div class="grid2 section-space"><article class="card"><h3>Créditos e débitos do período</h3><p class="micro">Variações em unidades distintas. Elas não são somadas em uma moeda universal.</p>' +
    deltas(feedbackStart) +
    ponte +
    '</article><article class="card"><h3>A trajetória continua</h3><div class="section-space">' +
    chart() +
    '</div><p class="micro section-space">O desgaste muda mais lentamente do que as respostas diárias. Os ganhos de adaptação são específicos e dependem da recuperação.</p></article></div><details class="section-space"><summary>Ver cada dia e ajustes da agenda</summary>' +
    dailyTable(feedbackStart) +
    "</details>" +
    lesson.view(run) +
    sectorFeedback() +
    '<div class="button-row">' +
    button(
      run.ended ? "report" : "continue",
      run.ended ? "Abrir resultado final" : "Planejar a próxima etapa",
      "primary",
    ) +
    button("save", "Salvar e continuar depois") +
    "</div></section>"
  );
}
// Fechamento (guia de finalização v1.1): A resultado imediato · B evidências da sessão · C reflexão e próxima ação · D extensões.
function closingHTML(includeThinking) {
  const reason = closingReason(run),
    res = closingResult(run),
    ev = closingEvidence(run),
    group = run.config.mode === "teams",
    unit = (k) => k === "water" ? "desvio da faixa, −4 a 4" : k === "sleepDebt" ? "índice do modelo, 0 a 32, sem equivalência direta em horas" : "índice do modelo, 0 a 100";
  const reasonText =
    reason.kind === "concluida"
      ? "Campanha concluída: o horizonte de " +
        reason.days +
        " dias foi atingido no dia " +
        reason.day +
        ", depois de " +
        reason.turns +
        " etapa(s) de decisão."
      : reason.kind === "parcial"
        ? "Balanço parcial: a campanha está pausada no dia " +
          reason.day +
          " de " +
          reason.days +
          ", depois de " +
          reason.turns +
          " etapa(s). Nada foi perdido; é possível continuar."
        : "A campanha ainda não começou: nenhuma etapa foi executada.";
  const resultText =
    "Compromissos realizados: " +
    num(res.achievement) +
    "% (" +
    num(res.output) +
    " de " +
    num(res.target) +
    " pontos de demanda acumulada; meta: pelo menos 85%) · Dias com atividade limitada: " +
    res.limited +
    " de " +
    res.days +
    " (meta: menos de " +
    num(res.limitedMax) +
    ").";
  const evidence = ev.length
    ? ev
        .map(
          (e) =>
            '<article class="card closing-evidence"><h3>' +
            esc(e.label) +
            '</h3><p class="closing-reading"><b>Dia 0: ' +
            num(e.from) +
            " → dia " +
            e.toDay +
            ": " +
            num(e.to) +
            "</b> (" +
            signed(e.delta) +
            '; <span class="micro">' +
            unit(e.key) +
            '</span>)</p><dl class="closing-fields"><dt>Ação executada</dt><dd>' +
            (e.actions.length
              ? e.actions
                  .map(
                    (a) =>
                      esc(a.label) +
                      ": " +
                      a.changes
                        .map(
                          (c) =>
                            esc(fieldValue(a.field, c.from)) +
                            " → " +
                            esc(fieldValue(a.field, c.to)) +
                            " (dia " +
                            c.day +
                            ")",
                        )
                        .join("; "),
                  )
                  .join("<br>")
              : "Nenhuma decisão ligada a este indicador mudou em relação ao plano inicial do cenário.") +
            (e.hotDays
              ? "<br>Contexto registrado (não é decisão): " +
                e.hotDays.n +
                " de " +
                e.hotDays.of +
                " dias acima de 24 °C no cenário."
              : "") +
            "</dd><dt>Resultado observado</dt><dd>" +
            esc(e.label) +
            " passou de " +
            num(e.from) +
            " para " +
            num(e.to) +
            " no modelo. O registro mostra a sequência, não prova a causa.</dd><dt>Interpretação possível</dt><dd><b>Estrutura:</b> " +
            esc(e.mechanism.estrutura) +
            "<br><b>Mecanismo:</b> " +
            esc(e.mechanism.mecanismo) +
            "<br><b>Significado para a prática:</b> " +
            esc(e.mechanism.pratica) +
            "</dd></dl></article>",
        )
        .join("")
    : '<p class="micro">Nenhum indicador com mecanismo descrito mudou pelo menos 2% da sua faixa' +
      (run.day ? "" : " (nenhuma etapa executada)") +
      ". Os valores completos estão em Todos os indicadores.</p>";
  const first = ev[0];
  const question = first
    ? "Entre o dia 0 e o dia " +
      first.toDay +
      ", " +
      esc(first.label.toLowerCase()) +
      " foi de " +
      num(first.from) +
      " para " +
      num(first.to) +
      ". Que decisões ou acontecimentos do Diário ajudam a explicar essa mudança, e qual registro sustenta sua explicação? Numa rotina semelhante, o que você verificaria antes de mudá-la?"
    : "Que decisão você mudaria primeiro numa nova campanha, e qual indicador acompanharia para saber se funcionou?";
  let coop = "";
  if (group) {
    const co = coordination(run),
      eps = co.filter((t) => t.revisions.length);
    coop =
      '<section class="card section-space"><h3>Meta comum e coordenação</h3><p class="micro">Todos os grupos cuidaram do mesmo organismo e da mesma meta. Cada etapa só foi executada com a confirmação de todos os setores (' +
      co.filter((t) => t.confirmedAll).length +
      " de " +
      co.length +
      " etapas). Não há ranking de atividade.</p>" +
      (eps.length
        ? '<ul class="events-list">' +
          eps
            .map(
              (t) =>
                "<li><b>Dias " +
                t.start +
                "–" +
                t.end +
                "</b> · Pedido: a integração pediu revisão a " +
                t.revisions
                  .map((r) => esc(r.name) + " (" + esc(r.reason) + ")")
                  .join("; ") +
                ". Resposta: o setor revisou e confirmou de novo. Efeito registrado: disponibilidade " +
                (t.projected === null
                  ? "sem projeção registrada"
                  : "projetada " + num(t.projected)) +
                " × observada " +
                num(t.observed) +
                ".</li>",
            )
            .join("") +
          "</ul>"
        : '<p class="micro">Nenhum pedido de revisão foi registrado nesta campanha.</p>') +
      '<details><summary>O que cada setor aplicou</summary><div class="sector-grid section-space">' +
      contributions(run)
        .map(
          (p) =>
            '<article class="card sector-feedback"><div class="eyebrow">' +
            esc(p.name) +
            '</div><p class="micro">' +
            (p.applied.length
              ? p.applied
                  .map(
                    (a) =>
                      esc(a.label) +
                      ": " +
                      esc(fieldValue(a.field, a.start)) +
                      " → " +
                      esc(fieldValue(a.field, a.final)),
                  )
                  .join("; ")
              : p.sectors.includes("fisiologia")
                ? "Estratégias: " +
                  co
                    .map((t) => esc(strategyName(t.response)))
                    .join(" · ")
                : "Manteve o plano inicial do cenário.") +
            "</p>" +
            p.linked
              .slice(0, 3)
              .map(
                (l) =>
                  '<div class="delta-row"><span>' +
                  esc(l.label) +
                  "</span><b>" +
                  num(l.from) +
                  " → " +
                  num(l.to) +
                  "</b></div>",
              )
              .join("") +
            "</article>",
        )
        .join("") +
      "</div></details></section>";
  }
  return (
    '<section class="closing"><div class="grid2 section-space"><article class="card"><h3>Meta</h3><p>' +
    esc(GOAL.text) +
    '</p></article><article class="card"><h3>Resultado</h3><p>' +
    resultText +
    '</p><p class="micro"><b>Encerramento registrado:</b> ' +
    reasonText +
    '</p></article></div>' +
    (includeThinking ? lesson.view(run, true) : "") +
    '<h2 class="section-space">O que os dados mostram</h2><p class="micro">Até três mudanças de pelo menos 2% da faixa de cada indicador com mecanismo descrito. Adaptações e efeitos acumulados têm prioridade. Dentro de cada conjunto, aparecem as maiores variações proporcionais.</p><div class="sector-grid section-space">' +
    evidence +
    '</div><article class="card section-space closing-question"><h3>Para pensar</h3><p>' +
    question +
    '</p><p class="micro">Os registros estão no Diário (histórico diário e registro de decisões, abaixo). Reflexão pessoal e opcional. Use uma decisão fisiológica sua e um dado do Diário. Você pode guardar sua resposta para si.</p></article>' +
    coop +
    "</section>"
  );
}
function alternativeOptions(i) {
  const available = RESPONSES.filter(r => r.id !== run.turns[i].response);
  return options(available.map(r => [r.id, r.name]), available.find(r => r.id === "recover")?.id || available[0].id);
}
function report(includeThinking = true) {
  const m = summary(run);
  return (
    '<section><div class="eyebrow">Balanço da atividade · ' +
    (run.ended ? "Campanha concluída" : "Balanço parcial") +
    " · " +
    run.day +
    ' dias · longitudinal</div><h1 class="report-title" tabindex="-1">' +
    m.outcome +
    '</h1><p class="subtle section-space">' +
    esc(PROFILES[run.config.profile].name) +
    " · " +
    (run.config.mode === "solo"
      ? "individual"
      : run.config.teamCount + " grupos por setores") +
    " · semente " +
    run.config.seed +
    '</p><p class="micro">Simulador didático. Todos os valores são do modelo, não medidas do corpo de alguém nem diagnóstico. Par agudo: <a href="../mosaico-alostase/" style="color:#93c5fd">Mosaico Alostase</a>.</p>' +
    closingHTML(includeThinking) +
    '<div class="button-row no-print section-space">' +
    (!run.ended ? button("continue", "Continuar campanha", "primary") : "") +
    button("repeat", "Repetir o mesmo cenário", run.ended ? "primary" : "secondary") +
    button("diary", "Ver Diário") +
    '<a class="text-button" href="../bancadas.html#lastro">Sair para o Lab-RA</a></div><div class="section-space">' +
    stats() +
    '</div><div class="grid2 section-space"><article class="card"><h3>O mesmo desafio, outro estado</h3><p class="micro">Teste funcional calculado pelo modelo, sem esforço real do jogador.</p><div class="grid3 section-space">' +
    metricCard("Início (dia 0)", num(benchmark(run.baseline)), "índice padronizado") +
    metricCard("Agora (dia " + run.day + ")", num(m.benchmark), "mesmo cálculo") +
    metricCard("Mudança", signed(m.gain), "na capacidade disponível") +
    '</div><p class="micro section-space">' +
    m.limited +
    " de " +
    run.day +
    " dias com limitação funcional de tarefa. " +
    m.points +
    ' pontos de realização, sem conversão em saúde ou nota acadêmica.</p></article><article class="card"><h3>O percurso do organismo</h3><div class="section-space">' +
    chart() +
    '</div><p class="micro">Valores diários de cada linha no Histórico diário completo.</p></article></div><div class="report-controls no-print">' +
    button("save", "Salvar campanha") +
    button("csv", "Exportar dados CSV") +
    button("html", "Baixar relatório") +
    button("print", "Imprimir") +
    button("instruments", "Todos os indicadores") +
    "</div>" +
    decisionLog() +
    '<details class="section-space" id="diary"><summary>Histórico diário completo</summary>' +
    dailyTable() +
    '</details><section class="card section-space no-print"><h3>E se uma estratégia tivesse sido diferente?</h3><p class="micro">Hipótese do modelo, não previsão de comportamento: muda só a estratégia da etapa escolhida. Ficam fixos o cenário, a semente, os acontecimentos externos, os planos de todos os setores e as estratégias das outras etapas; as consequências são recalculadas pelo mesmo motor.</p>' +
    (run.turns.length
      ? '<div class="field-row"><label>Etapa<select id="cf-turn">' +
        run.turns
          .map(
            (t, i) =>
              '<option value="' +
              i +
              '">Dias ' +
              t.start +
              "–" +
              t.end +
              " · " +
              RESPONSES.find((r) => r.id === t.response).name +
              "</option>",
          )
          .join("") +
        '</select></label><label>Estratégia alternativa<select id="cf-response">' +
        alternativeOptions(0) +
        "</select></label></div>" +
        button("counterfactual", "Comparar trajetórias") +
        '<div id="cf-result"></div>'
      : '<p class="micro">Execute uma etapa para comparar.</p>') +
    '</section><div class="caution">Estes resultados descrevem este modelo e esta campanha. Os coeficientes são experimentais; não há limiar universal de tolerância nem previsão de doença.</div><div class="button-row no-print">' +
    button("setup-solo", "Nova campanha individual") +
    button("setup-teams", "Nova campanha por setores") +
    button("proposal", "Consultar proposta completa", "text-button") +
    "</div></section>"
  );
}
function render() {
  $("#main").innerHTML = (
    { home, setup, campaign, feedback, report }[screen] || home
  )();
}
function markChanged(sector) {
  invalidate(sector);
  persist();
  if (!run) return;
  const ps = panels(),
    teamsMode = run.config.mode === "teams";
  $("#budget") && ($("#budget").innerHTML = budgetHTML());
  const ctx = $(".strategy-context");
  if (ctx) ctx.outerHTML = strategyContextHTML();
  const b = $('[data-action="advance"]');
  if (b)
    b.disabled =
      hours(plan) > 24 || (teamsMode && approvals.length !== ps.length);
  document.querySelectorAll(".sector-tab").forEach((t) => {
    const p = ps[Number(t.dataset.tab)],
      ok = p && approvals.includes(p.id);
    t.classList.toggle("approved", !!ok);
    const sub = t.querySelector(".tab-sub");
    if (sub)
      sub.textContent =
        sub.textContent.replace(" · confirmado", "") +
        (ok ? " · confirmado" : "");
  });
  const s = $("#status");
  if (s)
    s.textContent = teamsMode
      ? "Plano alterado em " +
        (SECTORS[sector]?.name || "um setor") +
        ": esse setor e a integração precisam confirmar novamente."
      : "Plano atualizado.";
  const ap = $('[data-action="approve"]');
  if (ap)
    ap.textContent = approvals.includes(ps[active]?.id)
      ? "Setor confirmado"
      : "Confirmar este setor";
}
function storeProjection(next = project(plan)) {
  projection = {
    day: run.day,
    response,
    values: Object.fromEntries(
      ["readiness", "wear", "attention", "fitness", "sleepDebt", "physical"].map(
        (k) => [k, next.state[k]],
      ),
    ),
    achievement: summary(next).achievement,
  };
  return projection;
}
function download(name, body, type) {
  const u = URL.createObjectURL(new Blob([body], { type }));
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}
function reportFile() {
  return (
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mosaico Homeodinâmico · Relatório</title><style>body{font:15px/1.6 Arial;color:#21362a;max-width:1100px;margin:30px auto;padding:20px}h1,h2{font-family:Georgia}table{width:100%;border-collapse:collapse;font-size:12px}td,th{padding:9px;text-align:left;border-bottom:1px solid #ccc}.no-print,button,details{display:none}.grid4,.grid3,.grid2{display:flex;gap:20px;flex-wrap:wrap}.stat,.card{border:1px solid #ccc;padding:18px;margin:15px 0;flex:1}.stat b{display:block;font-size:28px}.stat small,.stat label{display:block}.chart{width:100%;min-width:250px;background:#17251e}.chart-legend{display:none}.caution{border-left:3px solid #b47650;padding:15px}.micro{font-size:12px}</style>' +
    report(false) +
    "<h2>Registro diário</h2>" +
    dailyTable() +
    "<p>© Prof. Mário César Nascimento, PhD · Fisiologia Interativa · Mosaico Homeodinâmico " +
    VERSION +
    " · modelo didático experimental.</p></html>"
  );
}
document.addEventListener("input", (e) => {
  const key = e.target.dataset.field;
  if (!key) return;
  const f = FIELDS.find((x) => x.key === key);
  plan[key] =
    f.options && typeof f.options[0][0] === "string"
      ? e.target.value
      : Number(e.target.value);
  const v = $("#v-" + key);
  if (v) v.textContent = num(plan[key]) + " " + f.unit;
  markChanged(f.sector);
});
document.addEventListener("change", (e) => {
  const id = e.target.id;
  lesson.change(run, e.target);
  if (id === "cf-turn" || id === "cf-response") {
    $("#cf-result").replaceChildren();
    if (id === "cf-turn") $("#cf-response").innerHTML = alternativeOptions(Number(e.target.value));
  }
  if (id === "setup-mode") {
    mode = e.target.value;
    settings.mode = mode;
    $("#group-setup").hidden = mode === "solo";
    $("#mode-title").textContent =
      mode === "teams"
        ? "Cada grupo cuida de um setor."
        : "Você administra todos os setores.";
    $("#mode-note").textContent = modeNote();
  }
  if (id === "setup-count" || id === "setup-students") {
    settings.teamCount = Number($("#setup-count").value);
    settings.students = Number($("#setup-students").value);
    $("#team-preview").innerHTML = teamPreview();
  }
  if (id === "import-file") {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 2000000) {
      toast("Arquivo maior que o limite de 2 MB.");
      return;
    }
    f.text()
      .then((text) => {
        pendingImport = restoreSave(text);
        modal(
          "Abrir campanha importada?",
          "<p>Campanha de " +
            pendingImport.config.days +
            " dias. Progresso: dia " +
            pendingImport.day +
            ". O progresso atual será substituído neste navegador; salve-o antes se desejar mantê-lo.</p>" +
            button("confirm-import", "Abrir campanha", "primary") +
            " " +
            button("close", "Cancelar"),
        );
      })
      .catch((err) => toast(err.message));
    e.target.value = "";
  }
});
document.addEventListener("click", (e) => {
  const el = e.target.closest("button");
  if (!el || el.disabled) return;
  if (el.dataset.think) return lesson.click(run, el);
  if (el.dataset.tab !== undefined) {
    active = Number(el.dataset.tab);
    persist();
    render();
    return;
  }
  if (el.dataset.response) {
    response = el.dataset.response;
    markChanged("fisiologia");
    render();
    return;
  }
  const a = el.dataset.action;
  try {
    if (["approve", "advance", "forecast", "sector-forecast", "compare-plans"].includes(a)) {
      validatePlan(plan);
      const ps = panels();
      let p = a === "compare-plans" ? ps.find(t => t.sectors.includes("fisiologia")) : ps[active];
      if (a === "advance" && run.config.mode === "solo") {
        // Ao mudar de aba, mantenha o foco em uma decisão que efetivamente mudou.
        const altered = FIELDS.filter(f => plan[f.key] !== run.plan[f.key]);
        if (altered.length && !altered.some(f => p.sectors.includes(f.sector)))
          p = ps.find(t => t.sectors.includes(altered[0].sector));
        if (!altered.length && response !== (run.turns.at(-1)?.response || "maintain"))
          p = ps.find(t => t.sectors.includes("fisiologia"));
      }
      if (lesson.prompt(run, plan, response, p, a, el)) return;
      if (a === "compare-plans") {
        const ctx = $(".strategy-context");
        if (ctx) ctx.outerHTML = strategyContextHTML();
        const table = $("details.strategy-context");
        if (table) { table.open = true; table.querySelector("summary").focus(); }
        return;
      }
    }
    if (a === "home") go("home");
    if (a === "setup-solo" || a === "setup-teams") {
      mode = a === "setup-teams" ? "teams" : "solo";
      go("setup");
    }
    if (a === "resume") {
      if (!run) return;
      go(run.ended ? "report" : "campaign");
    }
    if (a === "begin") {
      settings = {
        days: Number($("#setup-days").value),
        profile: $("#setup-profile").value,
        mode,
        teamCount: Number($("#setup-count").value),
        students: Number($("#setup-students").value),
        step: Number($("#setup-step").value),
        seed: Number($("#setup-seed").value),
        rotation: 0,
      };
      const candidate = initial(settings);
      if (run) {
        pendingImport = candidate;
        modal(
          "Começar uma nova campanha?",
          "<p>O progresso atual deste navegador será substituído. Você pode baixá-lo antes.</p>" +
            button("save", "Salvar campanha atual") +
            " " +
            button("confirm-new", "Começar nova campanha", "primary") +
            " " +
            button("close", "Cancelar"),
        );
      } else {
        lesson.clear();
        run = candidate;
        plan = { ...run.plan };
        response = "maintain";
        approvals = [];
        revisions = [];
        projection = null;
        active = 0;
        persist();
        go("campaign");
      }
    }
    if (a === "confirm-new" || a === "confirm-import") {
      lesson.clear();
      run = pendingImport;
      pendingImport = null;
      plan = { ...run.plan };
      response = "maintain";
      approvals = [];
      revisions = [];
      projection = null;
      active = 0;
      settings = { ...run.config };
      $("#modal").close();
      persist();
      go(run.ended ? "report" : "campaign");
    }
    if (a === "approve") {
      validatePlan(plan);
      const ps = panels(),
        p = ps[active];
      if (
        p.sectors.includes("fisiologia") &&
        !ps
          .filter((t) => !t.sectors.includes("fisiologia"))
          .every((t) => approvals.includes(t.id))
      )
        throw Error(
          "A integração ocorre depois da confirmação dos outros setores.",
        );
      if (!approvals.includes(p.id)) approvals.push(p.id);
      if (p.sectors.includes("fisiologia") && !projection && lesson.current(run, p)) storeProjection();
      active = Math.min(active + 1, ps.length - 1);
      persist();
      render();
    }
    if (a === "request-revision") {
      const ps = panels(),
        id = Number($("#rev-panel").value),
        t = ps.find((x) => x.id === id && !x.sectors.includes("fisiologia"));
      if (!t) throw Error("Escolha o setor que deve revisar.");
      const reason =
        REVISION_REASONS[Number($("#rev-reason").value)] ||
        REVISION_REASONS[REVISION_REASONS.length - 1];
      approvals = approvals.filter(
        (x) =>
          x !== id &&
          !ps.find((q) => q.id === x)?.sectors.includes("fisiologia"),
      );
      revisions.push({ panel: id, name: t.name, reason, day: run.day });
      projection = null;
      active = ps.indexOf(t);
      persist();
      render();
      toast("Revisão pedida a " + t.name + ": " + reason + ".");
    }
    if (a === "advance") {
      validatePlan(plan);
      feedbackStart = run.day;
      const meta = {
        strategyBy: run.config.mode === "teams" ? "integracao" : "jogador",
        revisions,
        projection,
      };
      run = advance(run, plan, response, run.config.step, approvals, meta);
      approvals = [];
      revisions = [];
      projection = null;
      persist();
      // A última etapa também mostra a devolutiva por setor; o balanço final abre a partir dela.
      go("feedback");
    }
    if (a === "continue") {
      active = 0;
      go(run.ended ? "report" : "campaign");
    }
    if (a === "report") go("report");
    if (a === "diary") {
      const d = $("#diary");
      if (d) {
        d.open = true;
        d.scrollIntoView({ block: "start" });
        d.querySelector("summary")?.focus();
      }
    }
    if (a === "repeat" && run) {
      // Mesmo cenário, duração, ritmo, semente e grupos; recomeça do dia 0.
      pendingImport = initial({ ...run.config });
      modal(
        "Repetir o mesmo cenário?",
        "<p>Começa de novo no dia 0 com o mesmo cenário, a mesma semente (os mesmos acontecimentos) e a mesma configuração. O progresso atual deste navegador será substituído; salve-o antes se quiser comparar.</p>" +
          button("save", "Salvar campanha atual") +
          " " +
          button("confirm-new", "Repetir o cenário", "primary") +
          " " +
          button("close", "Cancelar"),
      );
    }
    if (a === "close") $("#modal").close();
    if (a === "save" && run) {
      download(
        "Mosaico_Homeodinamico_Campanha_Dia_" + run.day + ".json",
        exportSave(run),
        "application/json",
      );
      toast("Arquivo de campanha preparado.");
    }
    if (a === "import") $("#import-file").click();
    if (a === "history")
      modal("Uma história, dia após dia", chart() + dailyTable());
    if (a === "instruments") modal("Os saldos do organismo", instruments());
    if (a === "sector-forecast") {
      const p = panels()[active],
        predicted = lesson.current(run, p),
        focus = predicted && focusFor(predicted.key).metric,
        keys = [...new Set([focus, ...linkedKeys(p.sectors)].filter(Boolean))],
        fs = FIELDS.filter((f) => p.sectors.includes(f.sector)),
        changed = fs.filter((f) => plan[f.key] !== run.plan[f.key]),
        next = project(plan);
      let without = null;
      if (changed.length) {
        const q = { ...plan };
        changed.forEach((f) => (q[f.key] = run.plan[f.key]));
        try {
          without = project(q);
        } catch {
          without = null;
        }
      }
      modal(
        "Previsão do setor · " + p.name,
        '<p class="micro">Cálculo do próprio modelo para os próximos ' +
          stepLength() +
          " dias, com o plano de todos os setores como está agora. A campanha não avançou.</p>" +
          '<p class="micro">' +
          (changed.length
            ? "Mudanças deste setor em relação à etapa anterior: " +
              changed
                .map(
                  (f) =>
                    esc(f.label) +
                    " " +
                    esc(fieldValue(f, run.plan[f.key])) +
                    " → " +
                    esc(fieldValue(f, plan[f.key])),
                )
                .join("; ")
            : "Este setor ainda não mudou nada em relação à etapa anterior.") +
          '</p><div class="table-scroll"><table><thead><tr><th>Indicador ligado ao setor</th><th>Agora</th><th>Fim da etapa (plano atual)</th>' +
          (without ? "<th>Sem as mudanças deste setor</th>" : "") +
          "</tr></thead><tbody>" +
          keys
            .map(
              (k) =>
                "<tr><td>" +
                esc(metricLabel(k)) +
                "</td><td>" +
                num(run.state[k], 3) +
                "</td><td><b>" +
                num(next.state[k], 3) +
                "</b> (" +
                signed(next.state[k] - run.state[k], 3) +
                ")</td>" +
                (without ? "<td>" + num(without.state[k], 3) + "</td>" : "") +
                "</tr>",
            )
            .join("") +
          "</tbody></table></div>",
      );
    }
    if (a === "forecast") {
      const next = project(plan);
      const choice = lesson.current(run, panels()[active]);
      const focus = choice && focusFor(choice.key).metric;
      storeProjection(next);
      modal(
        "Projeção desta etapa",
        '<p class="micro">Cálculo do próprio modelo, não uma previsão clínica. A campanha ainda não avançou.</p>' +
          [...new Set([focus, "readiness", "wear", "attention", "fitness", "sleepDebt", "physical"].filter(Boolean))]
            .map(
              (k) =>
                '<div class="delta-row"><span>' +
                METRICS.find((m) => m[0] === k)[1] +
                "</span><b>" +
                num(run.state[k], 3) +
                " → " +
                num(next.state[k], 3) +
                "</b></div>",
            )
            .join("") +
          '<p class="micro">Compromissos acumulados: ' +
          num(summary(next).achievement) +
          "%. A projeção usa os acontecimentos apresentados para a etapa e fica registrada para comparar com o resultado.</p>",
      );
      persist();
    }
    if (a === "counterfactual") {
      const i = Number($("#cf-turn").value),
        r = $("#cf-response").value;
      const next = replay(run, { turn: i, response: r }),
        m = summary(next),
        old = summary(run);
      $("#cf-result").innerHTML =
        '<div class="section-space">' +
        chart(next) +
        '</div><div class="grid3 section-space">' +
        metricCard(
          "Desgaste",
          num(m.wear),
          signed(m.wear - old.wear) + " em relação à partida",
        ) +
        metricCard(
          "Compromissos",
          num(m.achievement) + "%",
          signed(m.achievement - old.achievement) + " pontos percentuais",
        ) +
        metricCard(
          "Desafio funcional",
          num(m.benchmark),
          signed(m.benchmark - old.benchmark) + " no índice",
        ) +
        '</div><p class="micro">Alteração nos dias ' +
        run.turns[i].start +
        "–" +
        run.turns[i].end +
        ". As regras da agenda continuam valendo; cortes de atividades são recalculados quando necessário.</p>";
    }
    if (a === "csv") {
      const keys = METRICS.map((m) => m[0]);
      const rows = [
        ["dia", "evento", "realizacao", "demanda", "limitacao", ...keys].join(
          ";",
        ),
        ...run.history.map((h) =>
          [
            h.day,
            EVENTS[h.event].title,
            h.output,
            h.target,
            h.limited ? 1 : 0,
            ...keys.map((k) => h.state[k]),
          ]
            .map((v) => '"' + String(v).replaceAll('"', '""') + '"')
            .join(";"),
        ),
      ];
      download(
        "Mosaico_Homeodinamico_Dados_" + run.day + "_dias.csv",
        "\uFEFF" + rows.join("\r\n"),
        "text/csv;charset=utf-8",
      );
    }
    if (a === "html")
      download(
        "Mosaico_Homeodinamico_Relatorio_" + run.day + "_dias.html",
        reportFile(),
        "text/html;charset=utf-8",
      );
    if (a === "print") window.print();
    if (a === "proposal") window.open("proposta.html", "_blank", "noopener");
    if (a === "model")
      modal(
        "Um modelo que pode ser investigado",
        '<p>23 indicadores, 23 entradas de rotina, 40 acontecimentos e cinco cenários. O cálculo ocorre diariamente, mesmo quando você avança uma semana.</p><p>Os coeficientes são hipóteses didáticas. Não estimam cortisol, doença, lesão, expectativa de vida ou limites seguros de uma pessoa real. Adaptação, fadiga e recuperação têm ritmos diferentes. Trabalho e meditação não são classificados como ruins ou bons por princípio.</p><p>A cafeína é uma exposição abstrata; no fim do dia, reduz a continuidade do sono. Beber acima das perdas não acumula crédito: o excesso é eliminado, exceto em exercício prolongado, quando pode se acumular (risco de hiponatremia). Ruído sem proteção fragmenta o sono e aumenta a ativação. Meditação não quita déficits de sono ou combustível. Perfis representam condições de vida fictícias, não grupos clínicos.</p><p>O modelo começa com condições padronizadas; mudanças em meses são extrapolações experimentais, não previsões validadas.</p><h3>Referências conceituais</h3><ul class="muted-list">' +
          SOURCES.map(
            ([name, url, detail]) =>
              '<li><a target="_blank" rel="noreferrer" href="' +
              url +
              '">' +
              esc(name) +
              "</a> — " +
              esc(detail) +
              "</li>",
          ).join("") +
          '</ul><p><a href="life-engine.js" target="_blank">Abrir equações e coeficientes</a> · <a href="proposta.html" target="_blank">Proposta e limites</a></p>',
      );
    if (a === "help")
      modal(
        "Como atravessar a campanha",
        "<p><b>1.</b> Escolha o cenário, a duração e o ritmo de avanço.</p><p><b>2.</b> Ajuste as atividades nos painéis. A agenda máxima deve caber em 24 horas.</p><p><b>3.</b> Em <b>Prever o efeito deste setor</b>, escolha uma decisão, uma pista e a direção esperada antes de ver a projeção. A primeira etapa e novas escolhas também pedem uma previsão. Repetir o plano permite avançar diretamente. Escolha uma estratégia para a etapa; ela vale durante o intervalo selecionado.</p><p><b>4.</b> No modo por grupos, cada setor confirma sua parte. Fisiologia e integração projeta a etapa, escolhe a estratégia, pode <b>pedir revisão</b> a um setor (com motivo registrado) e confirma por último. Uma mudança em um setor pede nova confirmação desse setor e da integração.</p><p><b>5.</b> Depois de cada etapa, a devolutiva mostra, para cada setor, o que ele mudou e como os indicadores ligados a ele responderam; para a integração, a projeção aprovada diante do observado e o efeito da estratégia.</p><p><b>6.</b> Avance, acompanhe os saldos e reorganize a rotina. Ao fim do horizonte, a campanha se encerra automaticamente.</p><p><b>Grupos:</b> uma tela compartilhada, com passagem de controle presencial. Os setores não são contas protegidas nem salas em celulares separados.</p><p><b>Continuidade:</b> salvar campanha baixa um arquivo; importar permite continuar em outro dispositivo com acesso à página. O arquivo guarda decisões, e o motor reconstrói a trajetória.</p><p>Cada pessoa primeiro explica para si o mecanismo esperado. Após a etapa, compare sua hipótese com o registro do dia e teste outra escolha. As previsões ficam apenas nesta aba e são apagadas ao recarregar ou substituir a campanha. Nenhum texto pessoal é obrigatório.</p>",
      );
  } catch (err) {
    const target = $("#setup-error") || $("#status");
    if (target) {
      target.textContent = err.message;
      target.classList.add("error");
    } else toast(err.message);
  }
});
render();
