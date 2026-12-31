// Inclui o visor na suíte do repositório, que descobre apenas *.test.mjs.
import './angulos-visor.test.cjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { carregarRegistros, fotosDaCena } from '../angulos/js/registros.js';

const banco = runInNewContext(readFileSync(new URL('../angulos/360/cenas.js',import.meta.url),'utf8')+';CENAS_360');
// Os registros do pacote são WebP VP8. Verificar o cabeçalho real do blob no Node.
// A versão publicada usa Image.decode() no navegador para decodificar o arquivo inteiro.
class WebP {
  async decode() {
    const b = Buffer.from(await (await fetch(this.src)).arrayBuffer());
    assert.equal(b.toString('ascii', 8, 16), 'WEBPVP8 ');
    assert.equal(b.readUInt32LE(4)+8,b.length);
    this.naturalWidth = b.readUInt16LE(26) & 16383;
    this.naturalHeight = b.readUInt16LE(28) & 16383;
  }
}
for (const [curso,c] of [['angulos','acad'],['angulos-licenciatura','esc']]) {
  const root = new URL('../'+curso+'/js/',import.meta.url);
  const { FOTOS } = await import(new URL('content/cena.js',root));
  const { reduzir, estadoInicial, progresso } = await import(new URL('engine.js',root));
  const { passoBot,NOMES } = await import(new URL('bots.js',root));
  const { renderAluno,novoLocal } = await import(new URL('views/aluno.js',root));
  const { renderTelao } = await import(new URL('views/telao.js',root));
  await import(new URL('../../angulos/js/sala-local.js',root));
  test(curso+' · conferir os mesmos 16 arquivos do visor antes de aceitar o ensaio',async t=>{
    globalThis.Image=WebP;
    t.after(()=>{delete globalThis.Image});
    const fotos=await carregarRegistros(c,Object.keys(FOTOS),null,banco);
    assert.equal(Object.keys(fotos).length,16);
    for (const [id,f] of Object.entries(fotos)) {
      const b=Buffer.from(await (await fetch(f.url)).arrayBuffer());
      assert.equal(b.toString('base64'),banco[c].f[banco[c].a[id]||id].split(',')[1]);
      assert.deepEqual(Object.keys(f.pontos),FOTOS[id].pessoas);
      assert.ok(Object.values(f.pontos).every(({x,y})=>x>0&&x<1&&y>0&&y<1));
    }
    const ruim=structuredClone(banco);
    delete ruim[c].f[ruim[c].a.T2];
    await assert.rejects(carregarRegistros(c,Object.keys(FOTOS),null,ruim),/T2/);
    assert.equal(fotosDaCena(),fotos);
    const locais={}; let st=estadoInicial();
    const enviar=a=>{st=reduzir(st,a)};
    for(let i=0;i<35;i++){
      const id='a'+i;locais[id]=novoLocal();
      enviar({t:'entrar',id,nome:NOMES[i]});
    }
    enviar({t:'sortear',seed:35});
    for (let fase=1;fase<=10;fase++) {
      if(st.fase==='posto'){
        for(const id of st.ordem){
          const html=renderAluno(st,id,locais[id]);
          const alvo=st.grupos[st.alunos[id].grupo].fotoDe[id];
          assert.ok(html.includes(fotos[alvo].url));
          assert.equal(html.match(/<img /g).length,1);
          assert.doesNotMatch(html,/data-a="setk"|class="hot |data-a="h1"/);
        }
      }
      if(st.fase==='confronto'){
        assert.equal(st.foco,'A3');
        assert.match(renderTelao(st),/id="slot3d"/);
      }
      for(let r=0;r<500;r++) {
        const p=progresso(st);if(!p||p.feito===p.total)break;
        for (const id of st.ordem)passoBot(st,id,locais[id],enviar);
      }
      const p=progresso(st);if(p)assert.equal(p.feito,p.total,st.fase);
      if(fase<10)enviar({t:'fase',dir:1});
    }
  });
}
