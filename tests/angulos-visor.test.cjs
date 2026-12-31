// Teste do visor e de sua integração com o telão. Sem WebGL ou pacotes externos.
// As texturas sintéticas localizam trocas de fonte. A conferência visual usa as imagens reais.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "../angulos/360", file), "utf8");
const html = read("index.html");
const data = vm.runInNewContext(read("cenas.js") + "\nCENAS_360");
const viewer = [...html.matchAll(/<script>([\s\S]+?)<\/script>/g)].find(m => m[1].includes("CENAS_360"))[1];
const tick = () => new Promise(resolve => setImmediate(resolve));

function open(search) {
  const el = () => ({
    dataset: {}, style: {}, classList: { add() {} }, value: "",
    setAttribute(k, v) { this[k] = v }, replaceChildren(...children) { this.children = children },
    showModal() { this.open = true }, close() { this.open = false }
  });
  const nodes = Object.fromEntries([...html.matchAll(/id="at-([^"]+)"/g)].map(m => [m[1], el()]));
  const modes = [...html.matchAll(/data-view="(.)"/g)].map(m => ({ ...el(), dataset: { view: m[1] } }));
  const root = { querySelector: k => nodes[k.slice(4)], querySelectorAll: () => modes };
  const canvas = nodes.image;
  let frame;
  const pixels = (width, height) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) });
  Object.assign(canvas, {
    clientWidth: 90, clientHeight: 60, setPointerCapture() {},
    getContext: () => ({ clearRect() {}, createImageData: pixels, putImageData(image) { frame = image } })
  });
  class Image {
    set src(url) {
      assert.ok(url?.startsWith("data:image/"), "Imagem ausente");
      this.naturalWidth = 90; this.naturalHeight = 60;
      this.brightness = url === data.acad.f.Mb ? 210 : 35;
      this.onload()
    }
  }
  const document = {
    getElementById: () => root, body: el(),
    createElement(tag) {
      if (tag !== "canvas") return el();
      const buf = pixels(90, 60);
      return { getContext: () => ({ drawImage(im) { buf.data.fill(im.brightness) }, getImageData: () => buf }) }
    }
  };
  const messages = [], parent = { postMessage(msg) { messages.push(msg) } };
  const window = { parent, addEventListener(name, fn) { this[name] = fn } };
  const location = { search, origin: "https://lab.example" };
  vm.runInNewContext(viewer, { CENAS_360:data, URLSearchParams, location, window, document, Image,
    devicePixelRatio: 1, requestAnimationFrame: setImmediate, cancelAnimationFrame: clearImmediate });
  return {
    nodes, modes, messages,
    send: (posto, origin = location.origin) => window.message({ data:{ tipo:"angulos:posto", posto }, source:parent, origin }),
    center: () => frame.data[4 * (30 * 90 + 45)]
  };
}

for (const scene of ["acad", "esc"]) {
  test(scene + " · telão mostra o mesmo registro e só muda de posto com escolha explícita", async () => {
    const { nodes, modes, messages, send } = open("?sala=1&cenario=" + scene + "&posto=A3");
    const g = data[scene];
    assert.equal(nodes.station.children.length, 16);
    assert.equal(modes[1].hidden, true);
    assert.equal(nodes.a.alt, "Posto A3");
    for (const k of Object.keys(g.t)) {
      send(k);
      assert.equal(nodes.a.src, g.f[g.a[k] || k]);
    }
    send("F2"); send("C", "https://outro.example");
    assert.equal(messages.length, 1);
    assert.equal(nodes.station.value, "F2");
    modes[2].onclick();
    assert.ok(nodes.route.open);
    assert.equal(nodes.station.value, "F2");
    const balc = nodes.destinations.children.find(b => b.textContent === "Posto R1");
    assert.ok(balc, "R1 precisa ter uma panorâmica da mesma revisão da foto");
    balc.onclick(); await tick();
    assert.equal(nodes.station.value, "R1");
    assert.equal(messages.at(-1).posto, "R1");
    assert.equal(nodes.image.hidden, false);
    modes[0].onclick();
    assert.equal(nodes.station.value, "F2");
    send("C"); await tick();
    assert.equal(nodes.station.value, "C");
    assert.equal(nodes.image.hidden, false);
  });
}

test("Escola · planilha, patrocínio e corredor usam a revisão escolar correta", async () => {
  const { nodes, modes } = open("?cenario=esc");
  await tick();
  assert.equal(nodes.place.value, "esc");
  const panorama = nodes.station.children.map(o => o.value);
  for (const k of ["V1","V2","H","M","R1","A3","E2","C"]) assert.ok(panorama.includes(k));
  for (const k of ["T2","R2"]) assert.ok(!panorama.includes(k));
  modes[0].onclick();
  for (const k of ["T2","R2","V1","V2"]) {
    nodes.station.value = k;
    nodes.station.onchange();
    assert.ok(nodes.a.src === data.esc.f[k+"b"], "Registro atual de "+k);
    modes[1].onclick();
    assert.ok(nodes.a.src === data.esc.f[k], "Registro anterior de "+k);
    assert.ok(nodes.b.src === data.esc.f[k+"b"], "Comparação de "+k);
    modes[0].onclick();
  }
});

test("O detalhe do envelope permanece no centro ao cruzar o antigo limite de nitidez", async () => {
  const { nodes, center } = open("?cenario=acad");
  nodes.station.value = "M"; nodes.station.onchange(); await tick();
  const cv = nodes.image;
  for (const dx of [20, 21, 22, 23]) {
    nodes.home.onclick();
    cv.onpointerdown({ isPrimary:true, pointerId:1, clientX:0, clientY:0 });
    cv.onpointermove({ pointerId:1, clientX:dx / 4, clientY:0 });
    cv.onpointerup({ pointerId:1 });
    assert.equal(center(), 210);
  }
});
