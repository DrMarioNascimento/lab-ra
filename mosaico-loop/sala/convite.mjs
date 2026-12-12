// O convite só contém a URL de ingresso, nunca dados de conta ou controle do Curador.
function escaparAtributo(s) {
  return String(s).replace(/[&"<>]/g, (c) => ({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]));
}

export function conviteHtml(url, botao, campo) {
  return `<button class="${botao}" data-loop-copiar type="button">Copiar link do participante</button><p data-loop-copia-status role="status"></p><input class="${campo}" style="max-width:100%" data-loop-copia-link aria-label="Link do participante" readonly hidden value="${escaparAtributo(url)}">`;
}

export function ligarCopia(painel) {
  const botao = painel.querySelector('[data-loop-copiar]');
  const campo = painel.querySelector('[data-loop-copia-link]');
  const status = painel.querySelector('[data-loop-copia-status]');
  if (!botao || !campo || !status) return;
  botao.onclick = async () => {
    try {
      await navigator.clipboard.writeText(campo.value);
      campo.hidden = true;
      status.textContent = 'Link copiado.';
    } catch {
      campo.hidden = false;
      status.textContent = 'Selecione e copie o link abaixo.';
      campo.focus();
      campo.select();
    }
  };
}
