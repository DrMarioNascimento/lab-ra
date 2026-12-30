/* FisioBlocos · regras da partida. Coordenadas internas começam em zero. */
'use strict';
globalThis.FBEngine=(()=>{
const W=8,H=14,at=(x,y)=>x+W*y,idx=c=>at(c.x,c.y);
const empty=()=>Array(W*H).fill(null);
const shuffle=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a};
const basic=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
const key=s=>basic(s).replace(/[\s\-–—]/g,'');
function eligible(cards,osso=0){
 const list=[],seen=new Set;
 for(const a of cards){
  const term=a.term.trim(),w=key(term),clue=a.clue;
  if(!/^[A-Z]{3,11}$/.test(w)||(w.length>8&&a.unit!==osso)||!clue||/^(SGLT|DHPR|SERCA|ATP|TSH|ACH|DNA|PPM|RNA|ECG|ADP|NADH|GLUT|GTP)$/.test(w))continue;
  if((' '+basic(clue).replace(/[^A-Z]+/g,' ')+' ').includes(' '+basic(term).replace(/[^A-Z]+/g,' ')+' '))continue;
  if(seen.has(a.unit+'.'+w))continue;
  seen.add(a.unit+'.'+w);list.push({...a,id:String(a.id),word:w})
 }
 return list
}
function cycle(pool,units,previous=[],records={},r=Math.random){
 const list=[],used=new Set, buckets=units.map(u=>pool.filter(v=>v.unit===u));
 if(buckets.some(a=>!a.length))throw Error('Uma das unidades não tem termos compatíveis com o nível Fácil.');
 const pick=a=>a.map(t=>{const record=records[t.id]||{};return {t,s:r()*3+(record.seen?0:2)+(record.review?1:0)-(previous.includes(t.id)?4:0)}}).sort((a,b)=>b.s-a.s).map(v=>v.t);
 // Reserve uma vaga por unidade antes de preencher as demais.
 function reserve(groups){
  if(!groups.length)return true;
  for(const t of pick(groups[0])){
   if(used.has(t.word))continue;
   list.push(t);used.add(t.word);
   if(reserve(groups.slice(1)))return true;
   used.delete(t.word);list.pop()
  }return false;
 }
 if(!reserve(buckets.slice().sort((a,b)=>a.length-b.length)))throw Error('Faltam termos distintos para cobrir todas as unidades.');
 for(const t of pick(buckets.flat())){if(list.length>=6)break;if(!used.has(t.word)){list.push(t);used.add(t.word)}}
 const out=shuffle(list,r);
 if(out.length>1&&out[0].id===previous.at(-1))out.push(out.shift());
 if(out.length>2&&out.map(t=>t.id).join('|')===previous.join('|'))[out[0],out[1]]=[out[1],out[0]];
 return out
}
function cell(x,y,l,k){return {x,y,l,k}}
function legal(b,p){return p.every(c=>c.x>=0&&c.x<W&&c.y>=0&&c.y<H&&!b[idx(c)])}
const shift=(p,x,y)=>p.map(c=>({...c,x:c.x+x,y:c.y+y}));
function spin(p,dir=1){
 const o=p[0];return p.map(c=>({...c,x:o.x-dir*(c.y-o.y),y:o.y+dir*(c.x-o.x)}))
}
function move(b,p,a){
 if(a==='turn'){
  if(p.length===1)return p;
  const q=spin(p);
  for(const dx of [0,-1,1]){const t=dx?shift(q,dx,0):q;if(legal(b,t))return t}
  return p
 }
 const q=shift(p,(a==='right')-(a==='left'),+(a==='down'));
 return legal(b,q)?q:p
}
function drop(b,p){let d=0;while(p.every(c=>c.y+d+1<H&&!b[idx(c)+W*(d+1)]))d++;return shift(p,0,d)}
const stamp=p=>p.map(c=>idx(c)+':'+c.l).sort().join('|');
function put(b,p){
 if(!legal(b,p))throw Error('Posição inválida.');
 const a=b.slice();for(const c of p)a[idx(c)]={l:c.l,k:c.k};return a
}
function match(b,w){
 const cells=new Set;
 for(let i=0;i<b.length;i++)if(b[i]?.l===w[0])for(const d of [1,W]){
  if(d===1&&i%W+w.length>W||d===W&&i+(w.length-1)*W>=b.length)continue;
  let j=1;while(j<w.length&&b[i+j*d]?.l===w[j])j++;
  if(j===w.length)for(let k=0;k<j;k++)cells.add(i+k*d)
 }
 return [...cells]
}
function clear(b,hits){
 const erase=new Set(hits),out=empty(),falls=[];
 for(let x=0;x<W;x++){
  let end=H-1;
  for(let y=H-1;y>=0;y--){
   const i=at(x,y);if(!b[i]||erase.has(i))continue;
   const j=at(x,end--);out[j]=b[i];falls.push([i,j])
  }
 }
 return {out,falls}
}
// Certifica o encaixe desde a entrada usando exatamente os comandos do jogador.
function certify(b,goal,r){
 const oriented=stamp(goal);
 const twists=goal.length===1?[0]:r()<.64?shuffle([1,2,3],r).concat(0):[0,1,2,3];
 for(const turns of twists){
  let p=goal;for(let j=0;j<turns;j++)p=spin(p,-1);
  const start=shift(p,3-p[0].x,1-p[0].y);
  if(!legal(b,start))continue;
  const actions=Array(turns).fill('turn');
  p=start;
  for(let j=0;j<turns;j++)p=move(b,p,'turn');
  const dx=goal[0].x-p[0].x;
  if(Math.abs(dx)+turns>7)continue;
  for(let i=0;i<Math.abs(dx);i++){const a=dx<0?'left':'right';actions.push(a);p=move(b,p,a)}
  if(stamp(drop(b,p))!==oriented)continue;
  return {start,goal,actions}
 }
 return null
}
function windows(b,w,r){
 const out=[],n=w.length,vertical=r()<.19;
 for(const d of [1,W])for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++){
  if(d===1?x+n>W:y+n>H)continue;
  const path=[],blanks=[];let ok=true,base=0,run=0,blocked=0;
  for(let j=0;j<n;j++){
   const i=at(x,y)+d*j,c=b[i];
   if(c&&c.l!==w[j]){ok=false;break}
   path.push(i);
   if(!c){
    blanks.push(j);let above=i-W;while(above>=0&&!b[above])above-=W;
    if(above>=0){ok=false;break}
    if(i+W>=b.length||b[i+W]){base++;run=0}else run++;
    if(d===1&&run>2)blocked++;
   }
  }
  if(!ok||!blanks.length)continue;
  if(d===1&&(!base||blocked>3))continue;
  if(d===W&&path[n-1]+W<b.length&&!b[path[n-1]+W]&&!b[path[n-1]])continue;
  const score=(n-blanks.length)*120+(d===W?vertical:!vertical)*12+y*.18+r()*4;
  out.push({path,d,blanks,score})
 }
 return out.sort((a,b)=>b.score-a.score)
}
function buildRoute(board,w,win,canExtra,history,r){
 const {path,d,blanks}=win,V=d===W;
 const pending=V?blanks.slice().reverse():blanks.slice();
 let budget=54;
 function search(b,rest,extra,depth){
  if(!rest.length)return match(b,w).length?[]:null;
  if(--budget<0)return null;
  const j=rest[0],step=V?-1:1,choices=[];
  for(let len=1;len<=3;len++){
   if(rest[len-1]!==j+step*(len-1))continue;
   const group=rest.slice(0,len).map(k=>cell(path[k]%W,Math.floor(path[k]/W),w[k],Math.floor(5*r())));
   if(len===3)[group[0],group[1]]=[group[1],group[0]];
   const prefer=(kind,weight)=>weight+r()*2-(history.at(-1)===kind ? .75 : 0);
   choices.push({goal:group,len,kind:String(len),spare:0,s:prefer(String(len),len===1?-.1:len===2?1:.62)});
   if(len===2&&extra){
    const alphabet='AEIOULMRTSNC';const l=alphabet[Math.floor(r()*alphabet.length)];
    for(const side of (V?shuffle([1,-1],r):[-1])){
     const g=group.slice();if(V)g.reverse();else if(r()<.5)g.reverse();
     const ref=g[0],addon=cell(ref.x+(V?side:0),ref.y+(V?0:-1),l,(ref.k+2)%5);
     if(!legal(b,[addon])||path.includes(idx(addon)))continue;
     choices.push({goal:g.concat(addon),len,kind:'L',spare:1,s:prefer('L',.9)})
    }
   }
  }
  choices.sort((x,y)=>y.s-x.s);
  for(const opt of choices){
   const proof=certify(b,opt.goal,r);if(!proof)continue;
   let next=put(b,opt.goal),tail=search(next,rest.slice(opt.len),extra&&!opt.spare,depth+1);
   if(tail)return [{...proof,kind:opt.kind,spare:opt.spare},...tail]
  }return null
 }
 return search(board,pending,canExtra,0)
}
function plan(board,w,usedExtra=0,history=[],r=Math.random){
 if(board[at(3,1)]||board[at(3,0)])return {status:'top'};
 if(match(board,w).length)return {status:'present'};
 for(const win of windows(board,w,r)){
  const steps=buildRoute(board,w,win,usedExtra<1,history,r);
  if(steps?.length)return {status:'ok',path:win.path,dir:win.d===W?'V':'H',steps}
 }
 return {status:'stuck'}
}
function audit(b,w,route,spent=0){
 if(route.status!=='ok'||!route.steps?.length)return false;
 let board=b;
 for(let j=0;j<route.steps.length;j++){
  let {start,goal,actions,spare}=route.steps[j];let p=start;
  if(!legal(board,p)||p.length>3||!p.length||p[0].x!==3||p[0].y!==1)return false;
  for(const a of actions)p=move(board,p,a);
  const final=drop(board,p);
  if(stamp(final)!==stamp(goal))return false;
  const useful=goal.filter(c=>route.path.includes(idx(c))&&w[route.path.indexOf(idx(c))]===c.l).length;
  if(!useful||useful+spare!==goal.length||(spent+=spare)>1)return false;
  board=put(board,final);
  if(j<route.steps.length-1&&match(board,w).length)return false
 }
 return !!match(board,w).length
}
// Partidas livres. Só a peça é devolvida ao jogo. Não há roteiro a seguir
// nem uma posição reservada: a cada sorteio vale a pilha que o aluno criou.
function drawFree(b,w,history=[],r=Math.random){
 if(b.slice(0,W).some(Boolean)||b[at(3,1)])return {status:'top'};
 const n=w.length,options=[],roof=Array(W).fill(0);
 for(let x=0;x<W;x++)while(roof[x]<H&&!b[at(x,roof[x])])roof[x]++;
 const recent=history.slice(-4);
 const variety=Object.fromEntries(['1','2','3','L'].map(k=>[k,r()*2-(history.at(-1)===k ? .6 : 0)]));
 // Tente prolongar um fragmento do aluno por qualquer ponta. Na grade
 // vazia, o sufixo permite começar de baixo para cima ou da direita para a esquerda.
 function consider(x,y,d){
  const start=at(x,y),i=j=>start+j*d,emptySlot=j=>!b[i(j)];
  let matched=0,run=0,longest=0;
  for(let j=0;j<n;j++){
   const c=b[i(j)];
   if(c){
    if(c.l!==w[j])return;
    matched++;longest=Math.max(longest,++run)
   }else{
    if(roof[i(j)%W]<Math.floor(i(j)/W))return;
    run=0
   }
  }
  if(matched===n)return;
  for(let j=0;j<n;j++){
   if(!emptySlot(j))continue;
   let onBase=false;
   for(let len=1;len<=3&&len<n&&j+len<=n;len++){
    const last=j+len-1;
    if(!emptySlot(last))break;
    if(i(last)+W>=b.length||b[i(last)+W])onBase=true;
    if(!onBase)continue;
    const left=j>0&&!emptySlot(j-1),right=last+1<n&&!emptySlot(last+1);
    if(!matched&&last!==n-1)continue;
    if(matched&&!left&&!right)continue;
    const score=(matched+longest)*8+(matched+len===n?24:0)+(left&&right?4:0);
    const group=Array.from({length:len},(_,k)=>cell(i(j+k)%W,Math.floor(i(j+k)/W),w[j+k],Math.floor(5*r())));
    if(len===3)[group[0],group[1]]=[group[1],group[0]];
    function offer(goal,kind,weight){
     options.push({goal,kind,score:score+weight+variety[kind]+r()*.25})
    }
    offer(group,String(len),len===2 ? .45 : len===3 ? .2 : 0);
    // Uma letra isolada ainda admite dois eixos. Junto à parede, o
    // terceiro bloco do canto poderia inviabilizar um deles.
    if(len!==2||matched===1||recent.includes('L'))continue;
    // O terceiro bloco do canto pode sobrar, sem entregar a resposta.
    const alphabet=[...'AEIOULMRTSNC'].filter(l=>!w.includes(l));
    const spare=alphabet[Math.floor(r()*alphabet.length)]||'Z';
    const pair=r()<.5?group.slice().reverse():group.slice(),pivot=pair[0];
    const side=d===1?0:pivot.x===W-1?-1:1;
    if(!matched&&side===-1)continue;
    const extra=cell(pivot.x+side,pivot.y-(d===1?1:0),spare,(pivot.k+2)%5);
    if(extra.y>0&&legal(b,[extra]))offer(pair.concat(extra),'L',.16)
   }
  }
 }
 // Cada coluna pode sustentar uma resposta. Para as linhas, basta testar
 // alturas nas quais ao menos uma casa aceita uma letra por gravidade.
 for(let x=0;x<W;x++){
  for(let y=Math.max(1,roof[x]-n);y+n<=H;y++){
   if(y>=roof[x])break;
   consider(x,y,W)
  }
 }
 if(n<=W)for(const y of new Set(roof.map(top=>top-1))){
  if(y>=1)for(let x=0;x+n<=W;x++)consider(x,y,1)
 }
 options.sort((a,b)=>b.score-a.score);
 for(const {goal,kind} of options){
  const proof=certify(b,goal,r);
  if(proof)return {status:'ok',start:proof.start,kind}
 }
 // Mesmo num tabuleiro sem espaço para uma palavra inteira, a queda
 // continua. Só a chegada ao topo encerra a partida.
 return {status:'ok',start:[cell(3,1,w[Math.floor(r()*n)],Math.floor(5*r()))],kind:'1'}
}
return {W,H,at,idx,empty,shuffle,key,eligible,cycle,cell,legal,shift,move,drop,stamp,put,match,clear,plan,audit,drawFree}
})();
