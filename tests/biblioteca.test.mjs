import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=new URL('../',import.meta.url);
const page=readFileSync(new URL('bancadas.html',root),'utf8');
test('biblioteca apresenta três áreas e duas ilustrações sem links',()=>{
 assert.equal((page.match(/class="card"/g)||[]).length,3);
 for(const id of ['dragon','dragon-arena','fisiologia','etica','unidade-1','unidade-2','unidade-3','unidade-4','unidade-5','fisiologia-integrada','fisio-arena','rio-da-forca','var-coracao','mosaico-vila','limiar-etica'])assert.ok(page.includes(`id="${id}"`),id);
 assert.equal((page.match(/class="emblema"/g)||[]).length,2);
 const emblemas=page.slice(page.indexOf('<div class="emblemas"'),page.indexOf('<nav class="ir-para"'));
 assert.doesNotMatch(emblemas,/<a\b/);
 const osteon=page.split('id="osteon"')[1]?.split('class="item"')[0]||'';
 assert.equal((osteon.match(/<a [^>]*href=/g)||[]).length,1);
 assert.match(osteon,/href="construa-o-osso\/"/);
 assert.match(osteon,/Sala 🔒/);
 assert.match(osteon,/Construtor/);
 assert.match(osteon,/Arena/);
 assert.doesNotMatch(osteon,/treino solo|modo=/i);
 assert.ok(page.includes('id="loop"'));
 assert.ok(page.includes('id="deriva"'));
 assert.ok(page.includes('id="recuperacao-fisiologia"'));
 assert.ok(page.includes('href="recuperacao-fisiologia/"'));
 assert.ok(page.includes('href="recuperacao-fisiologia/#demonstracao"'));
 assert.ok(page.includes('href="deriva/"'));
 assert.ok(page.includes('href="mosaico-loop/"'));
 assert.doesNotMatch(page,/href="mosaico-(?:loop|vila)\/simulador\//);
 assert.ok(page.includes('id="sistemas-em-corrida"'));
 assert.match(page,/Capítulo 1: O malote murcho/);
 assert.match(page,/Prólogo: Agência 0688/);
 assert.match(page,/Aprender pesquisa fazendo pesquisa/);
 assert.match(page,/Fazendo, errando e criando/);
});
test('todos os acessos do catalogo existem localmente',()=>{
 for(const [,href] of page.matchAll(/href="([^"]+)"/g)){
  const url=new URL(href,root);if(url.protocol!=='file:')continue;if(!url.pathname.endsWith('.html')&&!url.pathname.endsWith('.css')&&!url.pathname.endsWith('.webp'))url.pathname=url.pathname.replace(/\/$/,'')+'/index.html';
  assert.ok(existsSync(fileURLToPath(url)),href);
 }
});
test('componentes copiados mantem os hashes registrados e adaptações documentadas',()=>{
 const hashes=JSON.parse(readFileSync(new URL('biblioteca/arquivos-originais.json',root),'utf8'));
 assert.ok(Object.keys(hashes).length>100);
 const divergencias=[];
 for(const [p,sha] of Object.entries(hashes)){
  if(!existsSync(new URL(p,root))){divergencias.push({arquivo:p,erro:"arquivo ausente"});continue;}
  let payload=readFileSync(new URL(p,root));
  if(/\.(?:js|mjs|cjs|html|css|md|json|txt|py|svg|vtt|rules|gitkeep)$/i.test(p)||!p.split(/[\\/]/).pop().includes('.'))payload=Buffer.from(payload.toString('utf8').replace(/\r\n/g,'\n'));
  const actual=createHash('sha256').update(payload).digest('hex');
  if(actual!==sha)divergencias.push({arquivo:p,esperado:sha,atual:actual});
 }
 assert.deepEqual(divergencias,[], 'todas as divergências de integridade');
});
test('Fisiologia retorna para biblioteca sem entrar em Tutor',()=>{
 const s=readFileSync(new URL('biblioteca/fisiologia/tutor-origem.js',root),'utf8');assert.match(s,/bancadas.html#fisiologia/);assert.doesNotMatch(s,/tutor-ef|tutor-fisio/);
});

test('atualizações de procedência correspondem ao manifesto e caminhos são únicos',()=>{
 const hashes=JSON.parse(readFileSync(new URL('biblioteca/arquivos-originais.json',root),'utf8'));
 const normalizados=new Map(Object.entries(hashes).map(([p,h])=>[p.replaceAll('\\','/'),h]));
 assert.equal(normalizados.size,Object.keys(hashes).length,'caminho duplicado com separadores diferentes');
 for(const sha of normalizados.values())assert.match(sha,/^[a-f0-9]{64}$/);
 const origens=JSON.parse(readFileSync(new URL('biblioteca/origens.json',root),'utf8'));
 /* um arquivo pode ser atualizado mais de uma vez: o manifesto confere com o registro mais recente,
    e cada registro novo parte do hash deixado pelo anterior */
 const ultimo=new Map();
 for(const registro of origens.atualizacoes){
  assert.match(registro.commit_fonte,/^[a-f0-9]{40}$/);assert.ok(registro.criterio);
  for(const arquivo of registro.arquivos){
   if(ultimo.has(arquivo.arquivo)&&arquivo.sha256_anterior)assert.equal(arquivo.sha256_anterior,ultimo.get(arquivo.arquivo),arquivo.arquivo+' (sequência)');
   ultimo.set(arquivo.arquivo,arquivo.sha256);
  }
 }
 for(const [arquivo,sha] of ultimo)assert.equal(normalizados.get(arquivo),sha,arquivo);
});

test('atividades com cópia no Prisma preservam o acesso do Lab RA',()=>{
 for (const [area,id,dir] of [
  ['unidade-1','ion-race'],['unidade-2','chaveamento-muscular'],
  ['unidade-3','osteon','construa-o-osso'],['unidade-4','var-coracao'],
  ['unidade-5','var-folego'],['fisiologia-integrada','tr-lab']
 ]) {
   const grupo=page.split('id="'+area+'"')[1].split('</details>')[0];
   const item=grupo.split('id="'+id+'"')[1]?.split('</div>')[0]||'';
   assert.ok(item.includes('href="'+(dir||id)+'/"'),id);
   assert.match(item,/class="s no-prisma"[^>]*>No Prisma</,id);
   assert.ok(item.includes(id==='tr-lab'?'Solo':'Sala 🔒'),id);
 }
});
