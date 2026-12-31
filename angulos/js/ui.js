// A digitação não deve recriar o campo ativo, perder o teclado ou interromper
// a composição de caracteres. Só os contadores e o envio dependem do texto.
function atualizarCampo(root, html, campo) {
  const copia = document.createElement("template");
  copia.innerHTML = html;
  const proxima = copia.content;
  const etapa = root.querySelector("[data-etapa]")?.dataset.etapa;
  if (!etapa || etapa !== proxima.querySelector("[data-etapa]")?.dataset.etapa) return false;
  const seletor = `textarea[data-key="${CSS.escape(campo.dataset.key)}"]`;
  if (!proxima.querySelector(seletor)) return false;
  const envio = '[data-a="observar"],[data-a="postoInd"],[data-a="h1"],[data-a="ciente"],[data-a="h2"],[data-a="saida"]';
  const botoes = root.querySelectorAll(envio);
  const novos = proxima.querySelectorAll(envio);
  if (botoes.length !== novos.length) return false;
  botoes.forEach((b, i) => { b.disabled = novos[i].disabled; });
  const pendencias = root.querySelector("[data-pendencias]");
  const novas = proxima.querySelector("[data-pendencias]");
  if (pendencias && novas) {
    pendencias.textContent = novas.textContent;
    pendencias.hidden = novas.hidden;
  }
  const contador = campo.closest(".campo")?.querySelector("[data-contador]");
  if (contador) contador.textContent = campo.value.length + " de " + campo.maxLength + " caracteres";
  return true;
}

export function montar(root, render, onAction, onInput) {
  let last = "";
  function draw(force = false, campo = null) {
    const html = render();
    if (!force && html === last) return;
    if (campo?.tagName === "TEXTAREA" && campo.dataset.key && atualizarCampo(root, html, campo)) {
      last = html;
      return;
    }
    const ae = document.activeElement;
    const ativo = ae && root.contains(ae);
    const key = ativo ? ae.dataset.key : null;
    const indice = ativo && ae.tagName === "BUTTON" ? [...root.querySelectorAll("button")].indexOf(ae) : -1;
    const sel = key && "selectionStart" in ae ? [ae.selectionStart, ae.selectionEnd] : null;
    const etapa = root.querySelector("[data-etapa]")?.dataset.etapa;
    const scroll = root.scrollTop;
    const checks = [...root.querySelectorAll('input[data-preserve-checked]:checked')].map((el) => el.dataset.key).filter(Boolean);
    root.innerHTML = html;
    last = html;
    // Um formulário longo pode acabar no meio da etapa seguinte.
    if (etapa !== root.querySelector("[data-etapa]")?.dataset.etapa) {
      root.scrollTop = 0;
      return;
    }
    for (const k of checks) {
      const input = root.querySelector(`input[data-preserve-checked][data-key="${CSS.escape(k)}"]`);
      if (input) input.checked = true;
    }
    root.scrollTop = scroll;
    if (key) {
      const el = root.querySelector(`[data-key="${CSS.escape(key)}"]`);
      if (el) { el.focus({ preventScroll: true }); if (sel && el.setSelectionRange) try { el.setSelectionRange(...sel); } catch {} }
    } else if (indice >= 0) {
      const el = root.querySelectorAll("button")[indice];
      if (el && el.dataset.a === ae.dataset.a && el.dataset.val === ae.dataset.val) el.focus({preventScroll:true});
    }
  }
  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-a]");
    if (!el || !root.contains(el) || el.disabled) return;
    if (onAction(el.dataset.a, el)) draw();
  });
  root.addEventListener("paste", (e) => {
    const el = e.target;
    if (el.tagName !== "TEXTAREA" || el.maxLength < 0 || !e.clipboardData) return;
    const texto = e.clipboardData.getData("text/plain").replace(/\r\n?/g, "\n");
    const total = el.value.length + texto.length - (el.selectionEnd - el.selectionStart);
    if (total <= el.maxLength) return;
    e.preventDefault();
    const aviso = el.closest(".campo")?.querySelector("[data-contador]");
    if (aviso) aviso.textContent = `Texto não colado. O total seria de ${total} caracteres. O limite é ${el.maxLength}.`;
  });
  root.addEventListener("input", (e) => {
    const el = e.target.closest("[data-in]");
    if (!el || !root.contains(el)) return;
    let v = el.value;
    if (el.type === "number" || el.type === "range") v = v === "" ? undefined : Number(v);
    onInput(el.dataset.in, v);
    draw(false, el);
  });
  return { draw };
}

export function setPath(obj, path, v) {
  const ks = path.split(".");
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) o = o[ks[i]] ??= {};
  o[ks.at(-1)] = v;
}
