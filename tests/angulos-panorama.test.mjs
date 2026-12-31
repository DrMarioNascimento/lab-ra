import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read = file => readFileSync(new URL('../angulos/360/'+file, import.meta.url), 'utf8');
const html = read('index.html');
const data = runInNewContext(read('cenas.js')+'; CENAS_360');
const viewer = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const settle = () => new Promise(resolve => setImmediate(resolve));

test('Os giros da lixeira e do vestiário têm fundos escolares próprios e preservam as câmeras', () => {
  for (const key of ['V1b','V2b','R1b']) {
    const a = data.acad.p[key], e = data.esc.p[key];
    assert.deepEqual(a.slice(0,3), e.slice(0,3));
    assert.ok(e[3] !== a[3], key+' não pode mostrar as placas da Academia na Escola');
    for (const scene of [a,e]) {
      const webp = Buffer.from(scene[3].split(',')[1], 'base64');
      assert.equal(webp.toString('ascii',8,16), 'WEBPVP8 ');
      assert.equal(webp.readUInt32LE(4)+8,webp.length);
      const width = webp.readUInt16LE(26)&16383, height = webp.readUInt16LE(28)&16383;
      assert.equal(width,2*height);
      if (key==='R1b') assert.ok(width>=3000,'Resolução do balcão em visão ampla');
    }
  }
});

// Um gradiente que identifica cada direção permite comparar o quadro inteiro
// depois de trocar o cenário, o modo e o zoom, sem depender de WebGL.
function open() {
  const el = () => ({
    dataset:{},style:{},value:'',
    setAttribute(key,value){ this[key]=value },
    replaceChildren(...items){this.children=items},
    showModal(){this.open=true},close(){this.open=false}
  });
  const ui = Object.fromEntries([...html.matchAll(/id="at-([^"]+)"/g)].map(m=>[m[1],el()]));
  const modes = [...html.matchAll(/data-view="(.)"/g)].map(m=>({...el(),dataset:{view:m[1]}}));
  const root = {querySelector:k=>ui[k.slice(4)],querySelectorAll:()=>modes};
  const frame = (width, height) => ({width,height,data:new Uint8ClampedArray(width*height*4)});
  let rendered;
  Object.assign(ui.image,{clientWidth:72,clientHeight:48,setPointerCapture(){},
    getContext:()=>({clearRect(){},createImageData:frame,putImageData(im){rendered=Buffer.from(im.data)}})});
  const document = {getElementById:()=>root,createElement:tag=>{
    if(tag!=='canvas')return el();
    const im = frame(96,48);
    return {getContext:()=>({
      drawImage(){
        for(let i=0;i<96*48;i++){im.data[4*i]=i%96; im.data[4*i+1]=Math.floor(i/96)}
      },getImageData:()=>im
    })};
  }};
  class Image {
    naturalWidth=96; naturalHeight=48;
    set src(url){assert.ok(url.startsWith('data:image/webp')); this.onload()}
  }
  runInNewContext(viewer,{CENAS_360:data,document,Image,location:{search:''},URLSearchParams,
    window:{addEventListener(){}},devicePixelRatio:1,requestAnimationFrame:setImmediate,
    cancelAnimationFrame:clearImmediate});
  const select = (key,value)=>{ui[key].value=value;ui[key].onchange()};
  return {ui,select,frame:()=>rendered,mode:key=>modes.find(b=>b.dataset.view===key).onclick()};
}

test('T2 e R2 mantêm a foto correspondente ao mudar a panorâmica da Academia para a Escola',async()=>{
  for(const id of ['T2','R2']){
    const {ui,select,mode} = open();
    select('station',id);await settle();
    select('place','esc');await settle();
    assert.equal(ui.station.value,id);
    assert.ok(ui.a.src===data.esc.f[id+'b']);
    assert.equal(ui.image.hidden,true);
    assert.match(ui.hint.textContent,/não tem giro/);
    mode('p');
    assert.ok(ui.route.open);
    ui.cancel.onclick();
    assert.equal(ui.station.value,id);
  }
});

test('Halteres e envelope retomam a câmera e o zoom depois de 16 fotos e de Comparar',async()=>{
  for(const id of ['H','M']){
    const {ui,select,mode,frame} = open();
    select('station',id);await settle();
    const original=frame();
    ui.wide.onclick();
    ui.image.onpointerdown({pointerId:1,clientX:42,clientY:29});
    ui.image.onpointermove({pointerId:1,clientX:18,clientY:32});
    ui.image.onpointerup({pointerId:1});
    const moved=frame();
    assert.ok(!moved.equals(original));
    mode('f');
    assert.equal(ui.station.value,'R1');
    mode('p');await settle();
    assert.equal(ui.station.value,id);
    assert.equal(ui.wide['aria-pressed'],'true');
    assert.ok(moved.equals(frame()),'O enquadramento foi perdido ao voltar da foto');
    mode('t');mode('f');mode('t');
    assert.equal(ui.station.value,id);
    mode('p');await settle();
    assert.ok(moved.equals(frame()),'O enquadramento foi perdido ao voltar de Comparar');
    ui.home.onclick();
    assert.ok(original.equals(frame()));
  }
});

test('Cada cenário lembra sua própria direção, mesmo alternando cenários rapidamente',async()=>{
  const {ui,select,frame}=open();await settle();
  ui.r.onclick();ui.wide.onclick();
  const acad=frame();
  select('place','esc');await settle();ui.l.onclick();
  const esc=frame();
  assert.ok(!acad.equals(esc));
  select('place','acad');await settle();
  assert.ok(acad.equals(frame()));
  for(const key of ['esc','acad','esc']) select('place',key);
  await settle();
  assert.ok(esc.equals(frame()));
});
