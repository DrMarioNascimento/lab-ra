'use strict';
(()=>{
'use strict';
const BASETEXT=t=>String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
function makePool(cards) {
  const result=[],omit=new Set(['GLUT4','RYR1','COATIVACAO Α-Γ','PH','ACH','ATP','DNA','TSH','PPM']);
  for(const card of cards){
    const raw=BASETEXT(card.term.replace(/\s*\([^()]*\)$/u,'')).trim();
    const word=raw.replace(/[\s\-–—]/g,'');
    if(omit.has(raw)||!/^[A-Z]{3,}$/.test(word))continue;
    const clean=BASETEXT(card.clue).replace(/[^A-Z]+/g,' ').trim();
    if((' '+clean+' ').includes(' '+raw.replace(/[^A-Z]+/g,' ').trim()+' '))continue;
    result.push({...card,word});
  }
  return result;
}


;
'use strict';
// Mesmo identificador de curso usado nas demais atividades individuais do LAB-RA.
const courses={bach:'Educação Física Bacharelado',lic:'Educação Física Licenciatura',fisio:'Fisioterapia'};
const coursePref='fisiologia-curso-v1';
function chosenCourse(){
 const param=new URLSearchParams(location.search).get('curso');
 if(Object.hasOwn(courses,param))return param;
 try {const prev=localStorage.getItem(coursePref);if(Object.hasOwn(courses,prev))return prev}catch{}
 return '';
}
const course=chosenCourse(),isFisio=course==='fisio';
const SETUP={"ef": {"salts": ["c14d5ba00d8113682cee47a70bf8275a", "fa6efb139d7edc491a2075e5df87490c", "d5052f6480447379d5261cc100b89374", "63dc851f731f24beed4c9023b5a5fdf8", "26f9476c2466764eaa6c64f6eeb99b79"], "url": "https://tutor-fisiologia-mcn-d37b5-default-rtdb.firebaseio.com/", "order": ["celular", "muscular", "osteoarticular", "cardiovascular", "respiratorio"], "semester": "ef2027_1", "path": "ef-flashcards/", "counts": [0, 75, 77, 14, 28, 14], "labels": ["", "Fisiologia celular", "Excitabilidade e contração muscular", "Sistema osteoarticular", "Sistema cardiovascular", "Sistema respiratório"]}, "fisio": {"salts": ["939385029f6815062eb45001384a9163", "2f98f381fa29f6191427536395bcfcdd", "4dc050244a19fb273aa23149173aaf6e", "0db39520f8781600164465bcb8b5db49", "20bc12cfd7d2ef8edcea9fd65fd986dd"], "order": ["celular", "muscular", "cardiovascular", "respiratorio", "osteoarticular"], "semester": "fisio2027_1", "path": "fisioterapia/flashcards/", "counts": [0, 75, 77, 28, 14, 14], "labels": ["", "Fisiologia celular", "Excitabilidade e contração muscular", "Sistema cardiovascular", "Sistema respiratório", "Sistema osteoarticular"]}}[isFisio?'fisio':'ef'];
const semesters=SETUP.semester;
const ROMANS=['','I','II','III','IV','V'];
const LABELS=SETUP.labels;
const topic=document.documentElement.dataset.tema;
const boundUnit=1+SETUP.order.indexOf(topic);
const utf8=s=>new TextEncoder().encode(s);
const bytes=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const code=u=>'u'+String(u).padStart(2,'0');
const portal='https://fisiologia.drmarionascimento.com.br/';
function fromDeck(html,u){
 const start=html.indexOf('const PACK='),stop=html.indexOf(';const UNITS=',start);
 if(start<0||stop<0)throw Error('Não foi possível ler este glossário.');
 const pack=JSON.parse(html.slice(start+11,stop));
 const cards=pack.cards.filter(c=>!c.r&&c.book?.page);
 if(pack.id!==u||cards.length!==SETUP.counts[u])throw Error('O glossário da unidade foi atualizado. Avise o professor.');
 return makePool(cards.map(c=>({id:u+'.'+c.i,term:c.t,clue:c.m,unit:u,priority:0.6})));
}
async function loadDeck(u,pass){
 if(!Number.isInteger(u)||u<1||u>boundUnit)throw Error('Unidade não disponível.');
 if(!course||!pass?.trim())throw Error('Informe a senha dos flashcards.');
 if(!crypto.subtle||typeof DecompressionStream==='undefined')throw Error('Use um navegador atualizado com acesso por HTTPS.');
 const path=semesters+'/'+code(u);
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),35000);
 const opts={signal:ctrl.signal,mode:'cors',credentials:'omit',referrerPolicy:'no-referrer'};
 const wrong='Confira o curso e a senha da Unidade '+ROMANS[u]+'.';
 try{
  const clean=pass.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const digest=await crypto.subtle.digest('SHA-256',utf8(clean));
  const params={name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes(SETUP.salts[u-1])};
  const raw=await crypto.subtle.importKey('raw',digest,'PBKDF2',false,[isFisio?'deriveKey':'deriveBits']);
  let key;
  if(isFisio){
   key=await crypto.subtle.deriveKey(params,raw,{name:'AES-GCM',length:256},false,['decrypt']);
  }else{
   const id=hex(await crypto.subtle.deriveBits(params,raw,256));
   const res=await fetch(SETUP.url+path+'_'+id+'.json',{...opts,cache:'no-store',redirect:'error'});
   if([401,403].includes(res.status))throw Error(wrong);
   if(!res.ok)throw Error('Não foi possível validar o acesso. Tente novamente.');
   const value=await res.json();
   if(typeof value!=='string'||!/^[0-9a-f]{64}$/.test(value))throw Error(wrong);
   key=await crypto.subtle.importKey('raw',bytes(value),'AES-GCM',false,['decrypt']);
  }
  const res=await fetch(portal+SETUP.path+code(u)+'.bin',opts);
  if(!res.ok)throw Error('Os flashcards estão indisponíveis. Tente novamente.');
  const data=new Uint8Array(await res.arrayBuffer());
  const gz=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12),additionalData:utf8(path)},key,data.subarray(12));
  const html=await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  return fromDeck(html,u);
 }catch(e){
  if(e.name==='AbortError'||e instanceof TypeError)throw Error('Confira sua conexão e tente novamente.');
  if(e.name==='OperationError')throw Error(wrong);
  if(e.name==='SyntaxError')throw Error('O glossário não está disponível. Tente novamente.');
  throw e
 }finally{clearTimeout(timeout)}
}

;
/* FisioBusca · geração local e reconstrução da grade a partir dos IDs e da semente. */
(function () {
  'use strict';
  const limits = [[6,8,11,14],[8,10,13,16],[10,12,15,18]];
  const dirs = [[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]];
  const legal = w => typeof w === 'string' && /^[A-Z]{3,80}$/.test(w);
  const int = Number.isInteger;
  const rand = () => Math.random();
  function shuffle(items) {
    const a = items.slice();
    for (let i=a.length-1; i>0; --i) {
      const j=Math.floor(rand()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function phrase(s) {
    return ' '+s.normalize('NFKD').toUpperCase().replace(/[\u0300-\u036f]/g,'')
      .replace(/[^A-Z0-9]+/g,' ').trim()+' ';
  }
  function compatible(a,b) {
    return !a.word.includes(b.word) && !b.word.includes(a.word)
      && !a.word.includes(b.reverse) && !b.word.includes(a.reverse)
      && (!a.clue || a.clue!==b.clue) && !a.clue.includes(b.term) && !b.clue.includes(a.term);
  }

  // Calcula os conjuntos máximos possíveis nos bancos pequenos, evitando que
  // uma incompatibilidade entre pistas diminua o número de conceitos à toa.
  function combinations(items) {
    const out=[], seen=new Set();
    const conflicts=items.map((a,i)=>items.reduce((m,b,j)=>i<j&&!compatible(a,b)?m|(1<<j):m,0));
    function visit(mask) {
      if (seen.has(mask)) return;
      seen.add(mask);
      for (let i=0;i<items.length;i++) {
        const rest=mask&conflicts[i];
        if ((mask&(1<<i)) && rest) {
          visit(mask&~(1<<i));
          visit(mask&~(rest&-rest));
          return;
        }
      }
      const set=items.filter((_,i)=>mask&(1<<i));
      if (set.length>=6) out.push(set);
    }
    visit((1<<items.length)-1);
    return out;
  }
  function choose(groups,opts,level,n) {
    const previous=new Set(opts.previousIds || []), history=opts.unitHistory || {};
    const [,,cols,rows]=limits[level];
    const includeLong=rand()<.10;
    // Palavras curtas ajudam a manter a grade legível. Ao praticar os termos
    // curtos, os mais longos ainda inéditos ganham prioridade na próxima vez.
    function rank(w) {
      return w.priority*1.6 + rand()*1.6 - (previous.has(w.id) ? .6 : 0)
        - (includeLong ? 0 : Math.min(1.1,Math.max(0,w.word.length-rows)*.17+Math.max(0,w.word.length-cols)*.035));
    }
    if (groups.size===1 && groups.get(opts.unit).length<=16) {
      let plans=combinations(groups.get(opts.unit));
      if (!plans.length) return null;
      n=Math.min(n,Math.max(...plans.map(p=>p.length)));
      const usable=plans.filter(p=>p.length>=n && (previous.size!==n || p.some(w=>!previous.has(w.id))));
      if (usable.length) plans=usable;
      else {
        if (opts.count==null && n>6) --n;
        plans=plans.filter(p=>p.length>=n);
      }
      const weights=new Map(groups.get(opts.unit).map(w=>[w,rank(w)]));
      let best=null,score=-Infinity;
      for (const group of plans) {
        const ordered=group.slice().sort((a,b)=>weights.get(b)-weights.get(a));
        const selected=ordered.slice(0,n);
        if (n===previous.size && selected.every(w=>previous.has(w.id)) && ordered[n]) selected[n-1]=ordered[n];
        const s=selected.reduce((t,w)=>t+weights.get(w),0)+rand()*.35;
        if (s>score) {best=selected; score=s;}
      }
      return best;
    }
    let best=null, bestScore=-Infinity;
    const order=us=>shuffle(us).sort((a,b)=>(history[a]||0)-(history[b]||0));
    for (let attempt=0;attempt<8;attempt++) {
      const earlier=order([...groups.keys()].filter(i=>i!==opts.unit));
      const units=[opts.unit,...earlier.slice(0,n-1)];
      const selected=[];
      let turn=units;
      while (selected.length<n) {
        const before=selected.length;
        for (const unit of turn) {
          let winner=null, val=-Infinity;
          for (const candidate of groups.get(unit)) {
            const score=rank(candidate);
            if (score>val && selected.every(w=>compatible(w,candidate))) {winner=candidate; val=score;}
          }
          if (winner) selected.push(winner);
          if (selected.length===n) break;
        }
        if (before===selected.length) break;
        turn=order(units);
      }
      const total=new Set(selected.map(w=>w.unit)).size;
      const same=previous.size===selected.length && selected.every(w=>previous.has(w.id));
      const score=total*100+selected.length-(same?1:0);
      if (score>bestScore) {best=selected; bestScore=score;}
      if (total===units.length && selected.length===n && !same) break;
    }
    return best && best.length>=6 ? best : null;
  }

  function place(words,level,failure) {
    const [,,width,height]=limits[level], order=shuffle(words).sort((a,b)=>b.word.length-a.word.length);
    const short=order[order.length-1].word.length;
    // Reserva ao menos uma faixa transversal mesmo com termos muito longos.
    let cols=Math.max(width,short);
    if (failure>6 && level>0) cols=Math.max(cols,order[order.length-2].word.length);
    while (order.filter(w=>w.word.length>cols).length+short>cols) ++cols;
    if (failure>4) cols+=Math.min(3,Math.floor((failure-3)/2));
    const rows=Math.max(height,cols+3,order[0].word.length)+Math.min(5,Math.floor(failure/3));
    const grid=Array(rows*cols).fill(''),axes=new Uint8Array(grid.length);
    const usage=[0,0,0,0], placed=[];
    const verticals=order.filter(w=>w.word.length>cols);
    const others=order.slice(verticals.length);
    // As palavras que só cabem na vertical ficam nas faixas laterais.
    let left=0,right=cols-1;
    for (const w of verticals) {
      const col=rand()<.5 ? left++ : right--;
      const dr=level===2 && rand()<.5 ? -1:1;
      const row=Math.floor(rand()*(rows-w.word.length+1))+(dr===-1?w.word.length-1:0);
      commit(w,row,col,dr,0,1);
    }
    function commit(w,row,col,dr,dc,axis) {
      for (let i=0,at=row*cols+col;i<w.word.length;i++,at+=dr*cols+dc) {
        grid[at]=w.word[i];axes[at]|=1<<axis;
      }
      usage[axis]++;
      placed.push({id:w.id,row,col,dr,dc});
    }
    // Primeiro encaixa a diagonal ou horizontal obrigatória. Nos bancos de
    // termos extensos, reserva a menor palavra para ocupar a faixa central.
    const span=right-left+1;
    const first=others.findIndex(w=>w.word.length<=span);
    if (first<0) return null;
    others.unshift(others.splice(first,1)[0]);
    for (let j=0;j<others.length;j++) {
      const w=others[j], len=w.word.length;
      let best=null, bestScore=-Infinity;
      const axesAllowed=level===0 ? [0,1] : [0,1,2,3];
      const force=j===0 ? (level===0 ? [0] : [2,3]) : null;
      for (const axis of force || shuffle(axesAllowed)) {
        const reverse=level===2 && (j===0 || rand()<.44);
        const [dr,dc]=dirs[axis+(reverse?4:0)];
        const y0=dr<0?len-1:0, y1=dr>0?rows-len:rows-1;
        const x0=dc<0?len-1:0, x1=dc>0?cols-len:cols-1;
        const step=dr*cols+dc;
        const boost=(!usage[axis] ? .52 : 0) - usage[axis]*.085;
        for (let row=y0;row<=y1;row++) {
          outer: for (let col=x0;col<=x1;col++) {
            let matches=0;
            for (let i=0,at=row*cols+col;i<len;i++,at+=step) {
              const mask=axes[at];
              if (!mask) continue;
              if (grid[at]!==w.word[i] || (mask&(1<<axis)) || (mask&(mask-1))) continue outer;
              ++matches;
            }
            if (matches>Math.floor(len/2)) continue;
            const score=rand()+boost+.045*matches;
            if (score>bestScore) {bestScore=score;best={row,col,dr,dc,axis};}
          }
        }
      }
      if (!best) return null;
      commit(w,best.row,best.col,best.dr,best.dc,best.axis);
    }
    if (!usage[0] || !usage[1]) return null;
    const placements=shuffle(placed);
    const lens=new Map(words.map(w=>[w.id,w.word.length]));
    const shape=rows+'x'+cols+'/'+placed.map(p=>[p.row,p.col,p.dr,p.dc,lens.get(p.id)].join(',')).sort().join('/');
    return {rows,cols,placements,seed:Math.floor(rand()*4294967296),shape};
  }

  // Reconstitui as letras de distração com a mesma semente após recarregar.
  // Cada termo deve ocorrer só no segmento da solução, inclusive ao contrário.
  function rebuild(pool,layout) {
    if (!Array.isArray(pool) || !layout) return null;
    const {rows,cols,placements,seed}=layout;
    if (!int(rows)||!int(cols)||rows<14||cols<11||rows<=cols||rows>100||!int(seed)||seed<0||seed>=4294967296
      || !Array.isArray(placements)||placements.length<6||placements.length>12) return null;
    const index=new Map(pool.filter(Boolean).map(w=>[w.id,w.word]));
    const board=Array(rows*cols).fill(''), masks=new Uint8Array(board.length);
    const terms=[];
    for (const p of placements) {
      if (!p) return null;
      const {id,row,col,dr,dc}=p,word=index.get(id);
      if (!legal(word) || !int(row)||!int(col) || !int(dr) || !int(dc) || Math.max(Math.abs(dr),Math.abs(dc))!==1
        || terms.some(t=>t.word===word)) return null;
      const start=row*cols+col, step=dr*cols+dc, axis=1<<(dr===0?0:dc===0?1:dr===dc?2:3);
      for (let i=0,at=start;i<word.length;i++,at+=step) {
        const r=row+i*dr,c=col+i*dc;
        if (r<0||c<0||r>=rows||c>=cols || (masks[at]&axis) || (board[at]&&board[at]!==word[i])) return null;
        masks[at]|=axis;
        board[at]=word[i];
      }
      terms.push({word,start,step});
    }
    let state=seed;
    function next(n) {
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      return Math.floor(state*n/4294967296);
    }
    const alphabet='ABCDEFEGHIJLMNLOROPQRSTUVXZACDEIMNAORSTUEIAO';
    for (let at=0;at<board.length;at++) if (!masks[at]) board[at]=alphabet[next(alphabet.length)];
    for (let sweep=0;sweep<10;sweep++) {
      let changed=false;
      for (const {word,start,step} of terms) {
        const size=word.length-1;
        for (let pos=0;pos<board.length;pos++) {
          if (board[pos]!==word[0]) continue;
          const row=Math.floor(pos/cols), col=pos%cols;
          direction: for (let k=0;k<8;k++) {
            const dr=dirs[k][0],dc=dirs[k][1],d=dr*cols+dc;
            if (row+dr*size<0 || row+dr*size>=rows || col+dc*size<0 || col+dc*size>=cols) continue;
            if ((pos===start&&d===step)||(pos===start+size*step&&d===-step)) continue;
            for (let z=1;z<=size;z++) if (board[pos+z*d]!==word[z]) continue direction;
            let found=-1;
            for (let z=0;z<=size;z++) if (!masks[pos+z*d]) {found=pos+z*d;break;}
            if (found===-1) return null;
            const old=board[found];
            do {board[found]=alphabet[next(alphabet.length)];} while (board[found]===old);
            changed=true;
            if (found===pos) break;
          }
        }
      }
      if (!changed) return board;
    }
    return null;
  }
  function letters(pool,layout) {
    const result=rebuild(pool,layout);
    if (!result) throw Error('Não foi possível reconstituir esta grade.');
    return result;
  }
  const validate=(pool,layout)=>!!rebuild(pool,layout);
  function generate(pool,opts={}) {
    const unit=opts.unit, level=opts.level??0, minUnit=opts.cumulative?1:unit;
    if (!Array.isArray(pool)||!int(level)||!limits[level]||!int(unit)||unit<1||unit>11||(unit===1&&opts.cumulative)) return null;
    const [min,max]=limits[level], n=opts.count??(min+Math.floor(rand()*(max-min+1)));
    if (!int(n)||n<6||n>12) return null;
    const groups=new Map(),ids=new Set();
    for (const e of pool) {
      if (!e||!int(e.unit)||e.unit<minUnit||e.unit>unit||!legal(e.word)||typeof e.id!=='string'||ids.has(e.id)) continue;
      if (!groups.has(e.unit)) groups.set(e.unit,[]);
      ids.add(e.id);
      groups.get(e.unit).push({id:e.id,unit:e.unit,word:e.word,reverse:e.word.split('').reverse().join(''),
        priority:Number(e.priority)||0,term:phrase((e.term||e.word).replace(/\s*\([^()]*\)\s*$/, '')),
        clue:e.clue?phrase(e.clue):''});
    }
    if (groups.size!==unit-minUnit+1||ids.size<6) return null;
    for (let trial=0;trial<5;trial++) {
      const words=choose(groups,opts,level,n);
      if (!words) return null;
      for (let failure=0;failure<12;failure++) {
        const result=place(words,level,failure);
        if (result&&result.shape!==opts.previousShape&&validate(words,result)) return result;
      }
    }
    return null;
  }
  globalThis.HuntEngine={generate,validate,letters};
})();

;
'use strict';
class Match {
 constructor(pool,layout,config,saved){
   if(!layout||!HuntEngine.validate(pool,layout))throw Error('Grade incompatível.');
   this.layout=layout;this.config={...config};this.letters=HuntEngine.letters(pool,layout);
   this.entries=layout.placements.map((pos,i)=>{
     const e=pool.find(item=>item.id===pos.id);
     return {...e,...pos,num:i+1,keys:Array.from(e.word,(_,n)=>(pos.row+pos.dr*n)*layout.cols+pos.col+pos.dc*n)};
   });
   const valid=i=>Number.isInteger(i)&&!!this.entries[i];
   this.active=valid(saved?.active)?saved.active:0;
   this.found=new Set((saved?.found||[]).filter(valid));this.helped=new Set((saved?.helped||[]).filter(valid));
   this.budget=[3,2,1][config.level];if(this.remaining<0)throw Error('Saldo inválido.');
 }
 get remaining(){return this.budget-this.helped.size}
 get current(){return this.entries[this.active]}
 get complete(){return this.found.size===this.entries.length}
 get next(){return this.entries.map((e,i)=>(i+this.active+1)%this.entries.length).find(i=>!this.found.has(i))}
 snapshot(){return {config:this.config,layout:this.layout,active:this.active,found:[...this.found],helped:[...this.helped]}}
 hint(){
   if(this.found.has(this.active)||(!this.helped.has(this.active)&&!this.remaining))return false;
   this.helped.add(this.active);return true;
 }
 select(i){if(Number.isInteger(i)&&this.entries[i])this.active=i}
 hit(k){
   const list=[...this.found].filter(i=>this.entries[i].keys.includes(k));
   if(!list.length)return false;
   this.select(list[(list.indexOf(this.active)+1)%list.length]);return true;
 }
 line(a,b){
   const n=this.layout.cols;
   if(!Number.isInteger(a)||!Number.isInteger(b)||!this.letters[a]||!this.letters[b])return [];
   const dy=Math.floor(b/n)-Math.floor(a/n),dx=b%n-a%n;
   if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return [];
   const step=Math.sign(dy)*n+Math.sign(dx);
   return Array.from({length:Math.max(Math.abs(dx),Math.abs(dy))+1},(_,i)=>a+i*step);
 }
 mark(a,b){
   const path=this.line(a,b);
   if(path.length<2)return 'invalid';
   const i=this.entries.findIndex(e=>(e.keys[0]===a&&e.keys.at(-1)===b)||(e.keys[0]===b&&e.keys.at(-1)===a));
   if(i<0)return 'miss';
   this.select(i);if(this.found.has(i))return 'again';
   this.found.add(i);return 'found';
 }
 results(){return this.entries.map((e,i)=>({...e,good:this.found.has(i),helped:this.helped.has(i)}))}
}


;
'use strict';
const shapes={
 next:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6M10 7v6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><path d="M17.5 14v7M14 17.5h7"/>',
 help:'<circle cx="12" cy="12" r="9.3"/><path d="M9 9a3 3 0 1 1 4 2.8c-.8.4-1 1-1 2M12 17h.01"/>',
 full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
 fit:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 bulb:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4M12 17v-5m-2-2 2 2 2-2"/>',
 flag:'<path d="M5 22V3c4-4 9 4 15 0v11c-6 4-11-4-15 0"/>',
 check:'<path d="m4 12 5 5L20 6"/>',back:'<path d="M21 5H9l-7 7 7 7h12Z M12 9l6 6m0-6-6 6"/>',
 keyboard:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 open:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0m-4 8v2"/>',
 H:'<rect x="2" y="9" width="20" height="6" rx="2"/><path d="M9 9v6m6-6v6"/>',
 V:'<rect x="9" y="2" width="6" height="20" rx="2"/><path d="M9 9h6m-6 6h6"/>',
};
function icon(name){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+shapes[name]+'</svg>';}
for(const e of document.querySelectorAll('[data-icon]'))e.innerHTML=icon(e.dataset.icon);

;
'use strict';
const $=id=>document.getElementById(id);
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LEVELS=['Fácil','Médio','Difícil'],ranges=[[6,8],[8,10],[10,12]];

const cache=new Map();
let game,zoom=false,ended=false,noticeTimeout,tiles=[],cards=[],closing=null;
const SLOT='fisiobusca.v1.'+semesters+'.'+course+'.';
const read=(id,def=null)=>{try{return JSON.parse(localStorage.getItem(SLOT+id))??def}catch{return def}};
let persistent=true;
function save(k,obj){try{if(obj==null)localStorage.removeItem(SLOT+k);else localStorage.setItem(SLOT+k,JSON.stringify(obj))}catch{persistent=false}}
const matchKey=boundUnit?'match.u'+boundUnit:'match';
function stash(){if(game&&!ended)save(matchKey,game.snapshot())}
const scope=c=>(c.cumulative?'group':'unit')+c.unit;
const subtitle=c=>c.cumulative?'Desafio Cumulativo':'Unidade Atual · '+ROMANS[c.unit];
const theme=c=>c.cumulative?'Unidades I a '+ROMANS[c.unit]:LABELS[c.unit];
function announce(s){$('live').textContent=s}
function notice(s){
 clearTimeout(noticeTimeout);$('floating').textContent=s;$('floating').hidden=false;
 noticeTimeout=setTimeout(()=>$('floating').hidden=true,2400);
}
function dialog(title,body,back=null){
 cancelSelection();
 closing=back;
 $('inside').innerHTML='<div class="row"><h2 id="mtitle">'+E(title)+'</h2><button class="icon" id="x" aria-label="Fechar">'+icon('close')+'</button></div>'+body;
 $('x').onclick=dismiss;
 if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0;
}
function dismiss(){const cb=closing;closing=null;if(cb)cb();else $('modal').close()}
$('modal').oncancel=e=>{e.preventDefault();dismiss()};
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))dismiss()});
function shut(){closing=null;$('modal').close()}
function on(id,fn){if($(id))$(id).onclick=fn}
const hues=['#5ae8c8','#ffd273','#b2acff','#8bd6ff','#ffaca9','#adde82','#78e4ed','#ffc397','#d8adf9','#8cd6ac','#ffaaca','#b7defa'];
let answerIndex=null,anchor=null,tip=null,gesture=null,metrics=null,cursor=0;
const plate=$('plate'),board=$('board');
function startMatch(next){
 game=next;ended=false;zoom=false;cursor=0;anchor=null;tip=null;gesture=null;metrics=null;
 shut();$('splash').hidden=true;$('game').hidden=false;$('floating').hidden=true;
 const c=game.config;
 $('unitTitle').textContent=subtitle(c)+' · '+LEVELS[c.level];
 $('theme').textContent=theme(c);
 $('numbers').replaceChildren();$('clues').replaceChildren();$('letters').replaceChildren();
 board.scrollTo(0,0);
 const frag=document.createDocumentFragment();
 tiles=game.letters.map((letter,k)=>{
   const b=document.createElement('button');b.type='button';b.className='tile';b.textContent=letter;b.dataset.k=k;b.tabIndex=k===cursor?0:-1;
   b.setAttribute('aria-label','Linha '+(Math.floor(k/game.layout.cols)+1)+', coluna '+(k%game.layout.cols+1)+', '+letter);
   b.onclick=event=>{if(event.detail===0)tap(k)};
   frag.append(b);return b;
 });
 $('letters').append(frag);
 cards=game.entries.map((entry,i)=>{
   const jump=document.createElement('button');
   jump.className='jump';jump.textContent=i+1;jump.onclick=()=>selectClue(i);
   $('numbers').append(jump);
   const card=document.createElement('button');
   card.type='button';card.className='clue';card.onclick=()=>selectClue(i,true);
   $('clues').append(card);return card
 });
 $('clues').scrollTop=0;$('numbers').scrollLeft=0;
 resize();sync();requestAnimationFrame(()=>{resize();showClue()});
}
function selectClue(i,expand=false){
 const same=game.active===i;cancelSelection();game.select(i);sync();
 announce('Pista '+(i+1)+'. '+game.current.clue);
 if(same&&expand)clueList();
}
function renderClue(i){
 const e=game.entries[i],yes=game.found.has(i),show=game.config.level!==2||yes,helped=game.helped.has(i);
 let top=(yes?'✓ '+E(e.term):'Pista '+e.num)+(game.config.cumulative?' · '+ROMANS[e.unit]:'');
 const hint=helped&&!yes?'Inicial marcada':yes?(helped?'Com dica':'Encontrada'):show?e.word.length+' letras':'';
 return '<span class="clueinfo"><b>'+top+'</b><small>'+hint+'</small></span><span class="definition">'+E(e.clue)+'</span>';
}
function clueList(){
 if(!game||ended)return;
 dialog('Pistas','<div id="listPanel"></div>');
 game.entries.forEach((e,i)=>{
  const b=document.createElement('button');b.className='clue';b.innerHTML=renderClue(i);
  b.setAttribute('aria-pressed',String(i===game.active));b.classList.toggle('solved',game.found.has(i));
  b.onclick=()=>{shut();selectClue(i)};
  $('listPanel').append(b);
 });
 const act=$('listPanel').children[game.active];
 $('modal').scrollTop=Math.max(0,act.getBoundingClientRect().top-$('modal').getBoundingClientRect().top-80)
}
on('allClues',clueList);
function showClue(){
 const strip=$('numbers'),item=strip.children[game.active],p=strip.getBoundingClientRect(),r=item.getBoundingClientRect();
 if(r.left<p.left||r.right>p.right)strip.scrollLeft+=(r.left+r.right-p.left-p.right)/2;
 const card=cards[game.active],list=$('clues'),a=card.getBoundingClientRect(),b=list.getBoundingClientRect();
 if(a.height>0&&(a.top<b.top-1||a.bottom>b.bottom+1))list.scrollTop+=a.top-b.top;
}
function sync(){
 if(!game||ended)return;
 const done=game.found.has(game.active);
 $('answered').textContent=game.found.size+' / '+game.entries.length;
 $('answered').setAttribute('aria-label',game.found.size+' de '+game.entries.length+' palavras encontradas');
 $('summary').style.setProperty('--pct',100*game.found.size/game.entries.length+'%');
 cards.forEach((b,i)=>{
   const selected=i===game.active,known=game.found.has(i),btn=$('numbers').children[i];
   b.innerHTML=renderClue(i);b.classList.toggle('solved',known);b.setAttribute('aria-pressed',String(selected));
   btn.classList.toggle('done',known);btn.setAttribute('aria-pressed',String(selected));
   btn.setAttribute('aria-label','Pista '+(i+1)+(known?', encontrada':''));
 });
 const repeat=game.helped.has(game.active);
 $('hinttext').textContent=done?'Próxima pista':repeat?'Ver inicial':'Dica';
 $('hint').firstElementChild.innerHTML=icon(done?'next':'bulb');
 $('hint').disabled=done?game.complete:!repeat&&!game.remaining;
 $('hint').hidden=game.complete;
 $('remaining').hidden=done||repeat;
 $('remaining').textContent=game.remaining;
 $('hint').title=done?'Ir à próxima pista em aberto':'Mostrar a primeira letra na grade';
 $('finishtext').textContent=game.complete?'Ver resultado':'Finalizar';
 showClue();draw();stash()
}
function resize(){
 if(!game||(ended&&answerIndex===null)||!board.clientWidth||!board.clientHeight)return;
 const {cols,rows}=game.layout;
 const minSide=zoom?Math.max(37,Math.min(board.clientWidth/cols,board.clientHeight/rows)*1.27):17;
 let w=Math.max(minSide,board.clientWidth/cols),h=Math.max(minSide,board.clientHeight/rows);
 let width=Math.round(w*cols),height=Math.round(h*rows);
 const overflow=width>board.clientWidth+1||height>board.clientHeight+1;
 board.classList.toggle('pan',overflow);
 metrics={w:width/cols,h:height/rows,width,height,overflow};
 plate.style.width=width+'px';plate.style.height=height+'px';
 plate.style.setProperty('--cols',cols);plate.style.setProperty('--rows',rows);
 plate.style.setProperty('--type',Math.min(34,Math.max(13,Math.min(w,h)*(Math.min(w,h)<26?.69:.63)))+'px');
 $('zoom').innerHTML=icon(zoom?'fit':'zoom');
 $('zoom').title=zoom?'Ajustar à tela':'Ampliar letras';$('zoom').setAttribute('aria-label',$('zoom').title);
 draw();showClue();
}
const ro=new ResizeObserver(()=>{if(game&&(!ended||answerIndex!==null)){gesture=null;resize()}});
ro.observe(board);ro.observe($('clues'));
on('zoom',()=>{
 zoom=!zoom;resize();
 if(zoom&&answerIndex===null)notice('Arraste a grade. Toque nas duas pontas da palavra.');
 if(answerIndex!=null){bring(game.entries[answerIndex].keys[0]);return}
 if(anchor!==null)bring(anchor);else if(game.helped.has(game.active))bring(game.current.keys[0]);
});
function coords(k){return [(k%game.layout.cols+.5)*metrics.w,(Math.floor(k/game.layout.cols)+.5)*metrics.h]}
function bring(k){
 const [x,y]=coords(k);
 board.scrollLeft=x-board.clientWidth/2;board.scrollTop=y-board.clientHeight/2;
}
function draw(){
 if(!metrics||!game||(ended&&answerIndex===null))return;
 const size=Math.min(metrics.w,metrics.h);
 const paint=$('paint');
 let svg='';
 const path=(a,b,color,sw,alpha=1)=>{
  const [x,y]=coords(a),[x2,y2]=coords(b);
  svg+='<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round" opacity="'+alpha+'"/>';
 };
 const current=answerIndex??game.active;
 const shown=answerIndex===null?[...game.found]:game.entries.map((_,i)=>i);
 shown.sort((a,b)=>Number(a===current)-Number(b===current));
 for(const i of shown){
  const ks=game.entries[i].keys;
  if(i===current)path(ks[0],ks.at(-1),'#163b59',size*.98);
  path(ks[0],ks.at(-1),hues[i],size*.83,i===current?1:.78);
 }
 if(answerIndex===null&&!game.found.has(game.active)&&game.helped.has(game.active)){
   const [x,y]=coords(game.current.keys[0]);
   svg+='<circle cx="'+x+'" cy="'+y+'" r="'+size*.435+'" fill="#ffd47b" stroke="#b86c0a" stroke-width="2"/>';
 }
 if(anchor!=null){
   const to=tip==null?anchor:tip;
   path(anchor,to,'#db8c14',size*.93);path(anchor,to,'#ffda70',size*.81);
 }
 paint.innerHTML=svg;
}
function cancelSelection(){anchor=null;tip=null;gesture=null;draw()}
function settle(a,b){
 const result=game.mark(a,b);
 anchor=null;tip=null;gesture=null;
 if(result==='invalid')notice('Marque uma linha reta entre as duas letras.');
 else if(result==='miss')notice('Essa sequência não corresponde às pistas.');
 else {
   clearTimeout(noticeTimeout);$('floating').hidden=true;
   const text=game.complete?'Todas as palavras encontradas!':'Pista '+(game.active+1)+' · '+game.current.term;
   announce(text);if(game.complete)notice(text);
 }
 sync();
}
function tap(k){
 if(!game||ended||k<0)return;
 if(anchor===k){cancelSelection();return}
 if(anchor!==null){settle(anchor,k);return}
 if(game.hit(k)){
   sync();announce(game.current.term+'. '+game.current.clue);
   const shared=game.entries.some((e,i)=>!game.found.has(i)&&(e.keys[0]===k||e.keys.at(-1)===k));
   if(!shared)return;
 }
 anchor=k;tip=k;draw();announce('Letra '+game.letters[k]+'. Toque na outra ponta.');
}
function at(x,y){
 const p=plate.getBoundingClientRect();
 let c=Math.floor((x-p.left)/metrics.w),r=Math.floor((y-p.top)/metrics.h);
 if(c<0||r<0||c>=game.layout.cols||r>=game.layout.rows)return -1;
 return r*game.layout.cols+c;
}
function snap(a,b){
 const {cols,rows}=game.layout;
 const x=a%cols,y=Math.floor(a/cols),dx=b%cols-x,dy=Math.floor(b/cols)-y,n=Math.max(Math.abs(dx),Math.abs(dy));
 const diagonal=Math.min(Math.abs(dx),Math.abs(dy))>=n*.5;
 const sx=diagonal||Math.abs(dx)>Math.abs(dy)?Math.sign(dx):0,sy=diagonal||Math.abs(dy)>Math.abs(dx)?Math.sign(dy):0;
 const limit=Math.min(n,sx>0?cols-1-x:sx<0?x:n,sy>0?rows-1-y:sy<0?y:n);
 return a+limit*(sy*cols+sx)
}
plate.addEventListener('pointerdown',ev=>{
 if(ended||!game||ev.button!==0||!ev.isPrimary||!metrics)return;
 const k=at(ev.clientX,ev.clientY);if(k<0)return;
 gesture={k,id:ev.pointerId,x:ev.clientX,y:ev.clientY,drag:false};
 if(ev.pointerType==='mouse')ev.preventDefault();
 plate.setPointerCapture(ev.pointerId);
});
plate.addEventListener('pointermove',ev=>{
 const g=gesture;if(!g||g.id!==ev.pointerId)return;
 const k=at(ev.clientX,ev.clientY);
 if(k<0)return;
 if(!g.drag&&k!==g.k&&Math.hypot(ev.clientX-g.x,ev.clientY-g.y)>5){g.drag=true;anchor=g.k}
 if(g.drag){const next=snap(g.k,k);if(next!==tip){tip=next;draw()}}
});
plate.addEventListener('pointerup',ev=>{
 const g=gesture;if(!g||g.id!==ev.pointerId)return;
 gesture=null;
 const k=at(ev.clientX,ev.clientY);
 if(g.drag){
  const end=k<0?tip:snap(g.k,k);
  if(end!=null&&end!==g.k)settle(g.k,end);else cancelSelection();
 }else if(k===g.k||Math.hypot(ev.clientX-g.x,ev.clientY-g.y)<7)tap(g.k);
 else if(k>=0)settle(g.k,snap(g.k,k));
});
plate.addEventListener('pointercancel',()=>{if(gesture?.drag)cancelSelection();else gesture=null});
plate.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
 if(!game||ended||$('modal').open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){cancelSelection();return}
 if(!e.target.classList.contains('tile'))return;
 const cols=game.layout.cols,d={ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1}[e.key];
 if(!d)return;
 e.preventDefault();
 const k=cursor+d;if(!tiles[k]||Math.abs(k%cols-cursor%cols)>1)return;
 tiles[cursor].tabIndex=-1;cursor=k;tiles[k].tabIndex=0;tiles[k].focus()
});
on('hint',()=>{
 if(game.found.has(game.active)){if(game.next!=null)selectClue(game.next);return}
 if(!game.hint())return;
 cancelSelection();sync();const k=game.current.keys[0];bring(k);
 announce('A primeira letra é '+game.letters[k]+', linha '+(1+Math.floor(k/game.layout.cols))+', coluna '+(1+k%game.layout.cols)+'.');
});
function updateFull(){
 const f=document.body.classList.contains('focus');
 $('full').innerHTML=icon(f?'fit':'full');$('full').title=f?'Sair da tela cheia':'Tela cheia';$('full').setAttribute('aria-label',$('full').title);
}
on('full',async()=>{
 const d=document,el=d.documentElement,open=!d.body.classList.contains('focus');
 d.body.classList.toggle('focus',open);updateFull();
 try{
   if(!open&&(d.fullscreenElement||d.webkitFullscreenElement))await(d.exitFullscreen||d.webkitExitFullscreen).call(d);
   else if(open&&(el.requestFullscreen||el.webkitRequestFullscreen))await(el.requestFullscreen||el.webkitRequestFullscreen).call(el);
 }catch{}
 resize()
});
function fullChanged(){document.body.classList.toggle('focus',!!(document.fullscreenElement||document.webkitFullscreenElement));updateFull()}
document.addEventListener('fullscreenchange',fullChanged);document.addEventListener('webkitfullscreenchange',fullChanged);
on('help',()=>{
 dialog('Como jogar','<p><b>Leia a definição.</b> Procure o termo correspondente sem espaços, hífens ou acentos. Toque no número para mudar de pista ou no botão de lista para ler todas.</p><p><b>Marque as duas pontas.</b> Arraste o dedo de uma ponta à outra ou toque nas duas letras. Para cancelar, toque de novo na primeira letra. As palavras podem ser encontradas em qualquer ordem.</p><p><b>Fácil</b> · para a direita e para baixo. <br><b>Médio</b> · também nas diagonais descendentes. <br><b>Difícil</b> · nos oito sentidos, sem mostrar o tamanho.</p><p><b>Dica</b> destaca a primeira letra. Toque em uma palavra encontrada para rever sua definição. A lupa aumenta as letras. Com a grade ampliada, arraste para deslocar e toque nas pontas para marcar.</p><p>Em <b>Nova partida</b>, escolha a unidade e a dificuldade. O acesso é o mesmo dos flashcards.</p><button class="primary" id="got">Entendi</button>');
 on('got',dismiss)
});


;
const unitLimit={celular:12,muscular:12,osteoarticular:12,cardiovascular:12,respiratorio:11};
const summaryKey=()=>'records.course';
const savedKey=()=>matchKey;
function group(c){return Array.from({length:c.cumulative?c.unit:1},(_,i)=>c.cumulative?i+1:c.unit)}
function recall(c){return read(summaryKey(c),{terms:{},history:{},recent:{}})}
function coverage(c){
 const r=recall(c);
 return group(c).map(u=>{
  const n=Object.keys(r.terms).filter(k=>k.startsWith(u+'.')).length;const max=SETUP.counts[u], eligible=cache.get(u).length;
  return '<div class="row"><span>'+ROMANS[u]+' · '+E(LABELS[u])+'</span><b style="white-space:nowrap">'+n+' / '+max+'</b></div>'+(eligible<max?'<p class="tiny">'+eligible+' conceitos disponíveis na grade. Os demais aguardam revisão da grafia.</p>':'');
 }).join('');
}
function material(c){
 const units=group(c);
 if(!units.every(u=>cache.has(u)))throw Error('É preciso abrir as unidades desta partida.');
 const r=recall(c);
 return units.flatMap(u=>cache.get(u)).map(e=>{
   const t=r.terms[e.id];return {...e,priority:!t?.seen?1:t.review ? 0.88 : 0.06};
 });
}
function availableMatch(){
 const s=read(matchKey),c=s?.config;
 if(!c||!Number.isInteger(c.unit)||!LABELS[c.unit]||!Number.isInteger(c.level)||!LEVELS[c.level]||(boundUnit&&boundUnit!==c.unit)||(c.unit===1&&c.cumulative))return null;
 return s
}
function home(){
 if(!course)return;
 const saved=availableMatch();
 const config=saved?.config||game?.config||{unit:boundUnit||1,level:0,cumulative:false};
 const c={unit:config.unit,level:config.level,cumulative:config.cumulative};
 settings(c)
}
function settings(c) {
 c.unit=boundUnit;
 if(c.unit===1)c.cumulative=false;
 const saved=availableMatch(),limit=c.cumulative?12:unitLimit[topic];
 const n=c.level,r=ranges[n],count=limit<=r[0]?'Até '+limit:r[0]+' a '+Math.min(limit,r[1]);
 const range=c.cumulative?'Todas as unidades de I a '+ROMANS[c.unit]+', sem pular etapas.':'Somente o glossário da Unidade '+ROMANS[c.unit]+'.';
 const levels=['→ ↓  Horizontal e vertical · 3 dicas','→ ↓ ↘ ↙  Inclui diagonais · 2 dicas','Oito sentidos · Sem contagem de letras · 1 dica'];
 const text=(c.unit>1?'<div class="pair"><button class="opt" id="single" aria-pressed="'+!c.cumulative+'">Unidade Atual</button><button class="opt" id="cumul" aria-pressed="'+c.cumulative+'">Desafio Cumulativo</button></div>':'<div class="label">Unidade Atual</div>')+'<p class="tiny">'+range+'</p>';
 dialog('Nova partida',
 '<div class="course-title"><img src="../motor/icone.webp" alt="" width="62" height="62"><div><span class="series">Jogos de Aprendizagem em Fisiologia</span><h3>'+E(document.title.split(' | ')[0])+'</h3></div></div>'+
 '<div class="field"><label for="courseSelect">Curso · Unidade '+ROMANS[boundUnit]+'</label><select id="courseSelect">'+Object.entries(courses).map(([id,name])=>'<option value="'+id+'" '+(course===id?'selected':'')+'>'+name+'</option>').join('')+'</select></div>'+
 (saved?'<button class="secondary" id="resume">Continuar · '+E(theme(saved.config))+'</button>':'')+
 '<div class="field">'+text+'</div><div class="field"><span class="label">Dificuldade</span><div class="pair">'+LEVELS.map((t,i)=>'<button class="opt diff" data-l="'+i+'" aria-pressed="'+(i===n)+'">'+t+'</button>').join('')+'</div></div>'+
 '<div class="panel"><b>'+count+' palavras</b><span>'+levels[n]+'</span>'+(n===2&&limit<=10?'<span class="tiny accent">A quantidade varia conforme os conceitos disponíveis.</span>':'')+'</div>'+
 '<button class="primary" id="play">'+icon(group(c).every(u=>cache.has(u))?'open':'lock')+'Jogar</button>'+
 '<p class="tiny">No LAB-RA, use a mesma senha dos flashcards da unidade.'+(c.cumulative?' O cumulativo também pede as senhas das unidades anteriores.':'')+'</p>'+
 '<small class="lab-sign">© Prof. Mário César Nascimento, PhD · Lab-RA</small>'+
 (window.parent!==window?'<button class="opt" id="tutor">Voltar ao Tutor</button>':''),
 ended?()=>results(game):null);
 $('courseSelect').onchange=e=>chooseCourse(e.target.value);on('tutor',exitTutor);
 on('single',()=>settings({...c,cumulative:false}));on('cumul',()=>settings({...c,cumulative:true}));
 for(const b of document.querySelectorAll('.diff'))b.onclick=()=>settings({...c,level:+b.dataset.l});
 on('play',()=>unlock(c));on('resume',()=>unlock(saved.config,saved));
}
let unlocking=0;
async function unlock(c,snapshot=null){
 const id=++unlocking;
 const queue=[c.unit,...group(c).filter(u=>u!==c.unit)].filter(u=>!cache.has(u));
 const back=()=>{unlocking++;settings({...c})};
 const proceed=async()=>{
   if(id!==unlocking)return;
   if(!queue.length){
     if(snapshot)return restore(c,snapshot);
     return newRound(c);
   }
   const u=queue[0];
   dialog('Unidade '+ROMANS[u],
    '<p><b>'+E(LABELS[u])+'</b></p><p>'+(u===c.unit?'Digite a mesma senha que abre os flashcards desta unidade.':'O Desafio Cumulativo inclui esta unidade anterior. Digite a senha correspondente para prosseguir.')+'</p>'+
    '<form id="pwdForm"><div class="field"><label for="pw">Senha dos flashcards</label><input required type="password" autocomplete="off" autocapitalize="off" spellcheck="false" id="pw"></div><p class="tiny" role="alert" id="err"></p><button class="primary" type="submit" id="pwdGo">Abrir unidade</button></form>'+
    '<p class="tiny">Conexão necessária. As unidades abertas ficam disponíveis enquanto esta página estiver em uso.</p>'+
    (u!==c.unit?'<button class="secondary" id="justOne">Jogar apenas a Unidade '+ROMANS[c.unit]+'</button>':''),back);
   async function submit(pass){
    const button=$('pwdGo'),input=$('pw'),err=$('err');input.value='';button.disabled=true;input.disabled=true;err.textContent='';button.textContent='Abrindo…';
    try{
      const deck=await loadDeck(u,pass);
      if(id!==unlocking||!button.isConnected)return;
      cache.set(u,deck);queue.shift();return proceed();
    }catch(e){
      if(!button.isConnected)return;
      button.disabled=false;input.disabled=false;button.textContent='Abrir unidade';err.textContent=e.message;
      input.focus();
    }
   }
   $('pwdForm').onsubmit=ev=>{ev.preventDefault();if($('pw').value.trim())submit($('pw').value)};
   on('justOne',()=>{unlocking++;newRound({...c,cumulative:false})});

 };
 return proceed();
}
function restore(c,s){
 try{startMatch(new Match(material(c),s.layout,c,s))}
 catch{dialog('Partida incompatível','<p>O banco mudou desde o último acesso. Escolha outra partida.</p><button class="primary" id="reset">Escolher partida</button>',home);on('reset',()=>{save(savedKey(c),null);home()})}
}
function newRound(c){
 const pool=material(c),rec=recall(c),previous=rec.recent[scope(c)]||{};
 const layout=HuntEngine.generate(pool,{...c,unitHistory:rec.history,previousIds:previous.ids,previousShape:previous.shape});
 const ret=()=>settings({...c});
 if(!layout){dialog('Não foi possível montar a grade','<p>Escolha outro nível ou outra unidade disponível.</p><button id="ret" class="primary">Escolher outra partida</button>',ret);on('ret',ret);return}
 const apply=()=>{
   const next=new Match(pool,layout,c);
   rec.recent[scope(c)]={ids:layout.placements.map(p=>p.id),shape:layout.shape};
   save(summaryKey(c),rec);startMatch(next);
 };
 const count=layout.placements.length,small=count<ranges[c.level][0],saved=read(savedKey(c));
 if(!small&&!saved)return apply();
 dialog('Começar nova partida?', '<p><b>'+E(theme(c))+' · '+LEVELS[c.level]+'</b></p>'+
  (small?'<p>Esta grade tem '+count+' palavras compatíveis. Os sentidos e as dicas seguem as regras do nível.</p>':'')+
  (saved?'<p>O progresso da partida em andamento será substituído. As revisões já concluídas permanecem salvas.</p>':'')+
  '<div class="pair"><button class="secondary" id="cancel">Cancelar</button><button class="primary" id="confirm">Começar</button></div>',ret);
 on('confirm',apply);on('cancel',ret)
}
function exitTutor(){stash();if(parent!==window)parent.postMessage('ef:voltar','*')}
function deliver(){
 if(ended)return;
 const rec=recall(game.config),rows=game.results();
 for(const row of rows){
   const prev=rec.terms[row.id];rec.terms[row.id]={seen:(prev?.seen||0)+1,review:!row.good||row.helped};
 }
 for(const u of new Set(rows.map(r=>r.unit)))rec.history[u]=(rec.history[u]||0)+1;
 save(summaryKey(game.config),rec);save(savedKey(game.config),null);
 ended=true;results(game);
}
function results(g){
 const rows=g.results(),ok=rows.filter(r=>r.good),help=ok.filter(r=>r.helped).length;
 dialog('Resultado',
 '<div class="panel"><div class="score">'+ok.length+' de '+rows.length+'</div><b>Palavras encontradas</b><p>'+ (ok.length-help)+' sem dica · '+help+' com dica · '+(rows.length-ok.length)+' para rever</p></div>'+
 '<div class="field"><span class="label">Conceitos praticados no glossário</span>'+coverage(g.config)+'</div>'+
 (!persistent?'<p class="tiny">Neste navegador o progresso fica disponível só nesta sessão.</p>':'')+
 '<button class="primary" id="review">Rever palavras</button><button class="secondary" id="again">Nova partida</button>'+
 (parent!==window?'<button class="opt" id="tutor">Voltar ao Tutor</button>':''),()=>{shut();$('game').hidden=true;$('splash').hidden=false});
 on('again',home);on('tutor',exitTutor);
 on('review',()=>{
  dialog('Rever palavras',rows.map(r=>'<div class="result '+(r.good?'good':'')+'"><strong>'+r.num+' · '+(r.good?(r.helped?'Encontrada com dica':'Encontrada'):'Para rever')+(g.config.cumulative?' · '+ROMANS[r.unit]:'')+'</strong><h3>'+E(r.term)+'</h3><p>'+E(r.clue)+'</p><span class="tiny">Linha '+(r.row+1)+' · Coluna '+(r.col+1)+' · '+arrow(r)+'</span></div>').join('')+'<button id="backgrid" class="secondary">Ver grade resolvida</button><button id="reviewBack" class="primary">Resultado</button>',()=>results(g));
  on('backgrid',solution);
  on('reviewBack',()=>results(g))
 });
}
function arrow(r){return ['↖','↑','↗','←','','→','↙','↓','↘'][4+r.dr*3+r.dc]}
function solution(){
 shut();cancelSelection();document.body.classList.add('answerKey');
 $('game').hidden=false;$('splash').hidden=true;
 $('keyPanel').hidden=false;$('solutions').replaceChildren();answerIndex=game.active;
 const pick=i=>{
  answerIndex=i;
  [...$('solutions').children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  draw();bring(game.entries[i].keys[0]);
 };
 game.entries.forEach((e,i)=>{
   const b=document.createElement('button');b.className='solution';b.style.setProperty('--hue',hues[i]);
   b.innerHTML='<span class="swatch">'+e.num+'</span><span>'+E(e.term)+'</span><span class="arrow">'+arrow(e)+'</span>';
   b.onclick=()=>pick(i);$('solutions').append(b);
 });
 zoom=false;resize();pick(answerIndex);
 $('keyReturn').onclick=()=>{
   answerIndex=null;document.body.classList.remove('answerKey');$('keyPanel').hidden=true;results(game);
 };
}
on('finish',()=>{
 const left=game.entries.length-game.found.size;
 if(!left)return deliver();
 dialog('Finalizar partida?','<p>'+(left===1?'Falta uma palavra.':'Faltam '+left+' palavras.')+' Você pode continuar procurando ou ver o resultado agora.</p><div class="pair"><button class="secondary" id="cont">Continuar</button><button id="submit" class="primary">Ver resultado</button></div>');
 on('cont',dismiss);on('submit',deliver);
});

function chooseCourse(id){
 if(!Object.hasOwn(courses,id))return;
 stash();
 try{localStorage.setItem(coursePref,id)}catch{}
 const url=new URL(location.href);url.searchParams.set('curso',id);location.replace(url.href);
}
function boot(){
 $('game').hidden=true;
 $('splash').hidden=false;
 $('launch').hidden=!course;
 $('pick').hidden=!!course;
 $('newgame').hidden=!course;
 on('newgame',home);on('launch',home);
 for(const button of document.querySelectorAll('[data-c]'))button.onclick=()=>chooseCourse(button.dataset.c);
 if(course&&boundUnit)home();
}
boot();

})();
