/**
 * Tela cheia no celular.
 * Adaptado de tela-cheia-movel.js da UTI fisiológica
 * (https://fisiologia.drmarionascimento.com.br/fisioterapia/uti-fisiologica.html).
 * Esse código já foi testado e funcionou em vários celulares:
 * no iPhone a API de tela cheia costuma falhar, e a vista expandida
 * dentro da página permanece.
 */

type DocFs = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type ElFs = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

export function bindTelaCheia(button: HTMLButtonElement) {
  const root = document.documentElement as ElFs;
  const doc = document as DocFs;
  let active = false;
  let sawNative = false;
  let scroll: [number, number] = [0, 0];
  const request = root.requestFullscreen?.bind(root) ?? root.webkitRequestFullscreen?.bind(root);
  const native = () => doc.fullscreenElement || doc.webkitFullscreenElement || null;

  function paint(on: boolean) {
    active = on;
    root.classList.toggle("fi-mf-active", on);
    button.classList.toggle("is-on", on);
    const label = on ? "Sair da tela cheia" : "Tela cheia";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-pressed", String(on));
  }

  async function leave() {
    paint(false);
    const exit = doc.exitFullscreen?.bind(doc) ?? doc.webkitExitFullscreen?.bind(doc);
    if (native() === root && exit) {
      try {
        await exit();
      } catch {
        /* a vista da página continua */
      }
    }
    requestAnimationFrame(() => window.scrollTo(scroll[0], scroll[1]));
  }

  async function enter() {
    scroll = [window.scrollX, window.scrollY];
    paint(true);
    window.scrollTo(0, 0);
    if (request && !native()) {
      try {
        await request();
      } catch {
        /* Preserve expanded view in the page. */
      }
    }
  }

  const onClick = () => {
    if (active) void leave();
    else void enter();
  };
  const sync = () => {
    if (native() === root) sawNative = true;
    else if (sawNative) {
      sawNative = false;
      paint(false);
    }
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && active && !native() && !event.defaultPrevented) {
      event.preventDefault();
      void leave();
    }
  };
  button.addEventListener("click", onClick);
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("webkitfullscreenchange", sync);
  document.addEventListener("keydown", onKey);
  paint(false);
  return () => {
    button.removeEventListener("click", onClick);
    document.removeEventListener("fullscreenchange", sync);
    document.removeEventListener("webkitfullscreenchange", sync);
    document.removeEventListener("keydown", onKey);
    if (active || native() === root) void leave();
  };
}
