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
// Banco próprio (Integração): dicas com nível marcado, escritas para o jogo, sem senha e sem glossário.
const PROPRIO=Array.isArray(window.BANCO_CRUZADAS)?window.BANCO_CRUZADAS:null,NIVEL=new Map(),NOMENIVEL={compreender:'Compreender',aplicar:'Aplicar',analisar:'Analisar',avaliar:'Avaliar'};
const boundUnit=PROPRIO?6:1+SETUP.order.indexOf(topic);
if(PROPRIO){ROMANS[6]='';LABELS[6]='Integração';SETUP.counts[6]=PROPRIO.length}
const PORTAO=PROPRIO?1+SETUP.order.indexOf('respiratorio'):0; // unidade cuja senha abre a Integração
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
 const wrong=PROPRIO?'Confira o curso e a senha dos flashcards do sistema respiratório.':'Confira o curso e a senha da Unidade '+ROMANS[u]+'.';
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
/* FisioCross — construção de grades. Não armazena o banco nem toca na interface. */
(function () {
  'use strict';
  const ranges = [[6, 8], [9, 12], [13, 16]];
  const horizontal = 256, vertical = 512, both = horizontal | vertical;
  const rand = Math.random;
  const integer = Number.isInteger;
  const phrase = text => ' ' + String(text || '').normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim() + ' ';
  const legal = word => typeof word === 'string' && /^[A-Z0-9]{2,80}$/.test(word);

  function shuffled(array) {
    const out = array.slice();
    for (let n = out.length; n > 1; --n) {
      const j = Math.floor(rand() * n);
      [out[j], out[n - 1]] = [out[n - 1], out[j]];
    }
    return out;
  }

  function compatible(a, b) {
    return a.word !== b.word && (!a.clue || !b.clue || a.clue !== b.clue)
      && !(a.clue && a.clue.includes(b.term)) && !(b.clue && b.clue.includes(a.term));
  }

  // Em cada volta do sorteio, uma vaga por unidade. A primeira é sempre da atual.
  function choose(groups, current, demand, history, previous) {
    const others = [...groups.keys()].filter(u => u !== current);
    const turns = shuffled(others).sort((a,b) => (history[a] || 0) - (history[b] || 0));
    const available = [current, ...turns.slice(0, demand - 1)];
    const out = [];
    let order = available;
    while (out.length < demand) {
      const before = out.length;
      for (const u of order) {
        let best = null, max = -Infinity;
        for (const word of groups.get(u)) {
          const appeal = word.priority + rand() * 1.24 - (previous.has(word.id) ? .45 : 0)
            - Math.max(0, word.word.length - 13) * .017;
          if (appeal > max && out.every(other => compatible(word, other))) {
            best = word;
            max = appeal;
          }
        }
        if (best) out.push(best);
        if (out.length === demand) break;
      }
      if (out.length === before) break;
      order = shuffled(available).sort((a,b) => (history[a] || 0) - (history[b] || 0));
    }
    return out;
  }

  // Com um glossário pequeno, uma escolha gulosa pode descartar duas palavras
  // que caberiam juntas ao escolher uma terceira. Explore os dois lados de cada
  // incompatibilidade. Os índices usam uma máscara local de até 16 bits.
  function plansFor(items) {
    const result = [], visited = new Set();
    const incompatible = items.map((a,i) => items.reduce((m,b,j) =>
      j > i && !compatible(a,b) ? m | (1 << j) : m,0));
    function visit(mask) {
      if (visited.has(mask)) return;
      visited.add(mask);
      for (let i=0; i<items.length; i++) {
        if (!(mask & (1<<i))) continue;
        const others = mask & incompatible[i];
        if (others) {
          visit(mask & ~(1<<i));
          visit(mask & ~(others & -others));
          return;
        }
      }
      const plan = items.filter((_,i) => mask & (1<<i));
      if (plan.length >= 6) result.push(plan);
    }
    visit((1 << items.length) - 1);
    return result;
  }

  function choosePlan(plans, n, previous) {
    const ranked = plans[Math.floor(rand()*plans.length)].map(item => ({
      item, score:item.priority + rand()*1.22 - (previous.has(item.id) ? .45 : 0)
    })).sort((a,b)=>b.score-a.score).map(s=>s.item);
    const picked = ranked.slice(0,n);
    if (previous.size === n && picked.every(item => previous.has(item.id)) && ranked[n]) {
      picked[n-1] = ranked[n];
    }
    return picked;
  }

  // O tabuleiro temporário cresce a partir do centro. A máscara registra as direções
  // que já usam cada letra. Cada colocação pode ser desfeita ao voltar na busca.
  function layout(group, board, stride, attempt) {
    const origin = ((stride >> 1) * (stride + 1));
    const active = [];
    const placed = [];
    const byLetter = Array.from({length: 91}, () => []);
    const pos = (x,y) => origin + x + y * stride;
    const pad = (stride >> 1) - 2;
    let highest = null, budget = group.length + 9;
    const maxLen = Math.max(...group.map(w => w.word.length));
    const frontier = Math.min(pad, Math.max(maxLen + 5, Math.round(Math.sqrt(
      group.reduce((s,w) => s + w.word.length, 0)) * 2.35)) + Math.min(attempt, 8));

    function add(move) {
      const {item, x, y, mask} = move;
      const step = mask === horizontal ? 1 : stride;
      const offset = pos(x, y);
      move.mark = active.length;
      for (let i = 0; i < item.codes.length; ++i) {
        const addr = offset + step*i, code = item.codes[i];
        if (!board[addr]) {
          active.push(addr);
          byLetter[code].push(addr);
        }
        board[addr] |= code | mask;
      }
      placed.push(move);
      item.placed = true;
    }

    function undo() {
      const {item, x, y, mask, mark} = placed.pop();
      const offset = pos(x,y), step = mask === horizontal ? 1 : stride;
      while (active.length > mark) {
        const addr = active.pop();
        byLetter[board[addr] & 255].pop();
        board[addr] = 0;
      }
      for (let i = 0; i < item.codes.length; ++i) board[offset + step*i] &= ~mask;
      item.placed = false;
    }

    function search(left, top, right, bottom) {
      if (!highest || highest.length < placed.length) highest = placed.slice();
      if (placed.length === group.length) return true;
      if (--budget < 0) return false;
      let best, second, bestCost = Infinity, nextCost = Infinity;
      for (const item of group) {
        if (item.placed) continue;
        const codes = item.codes, length = codes.length;
        for (let i = 0; i < length; ++i) {
          const square = byLetter[codes[i]];
          anchor: for (let k = 0; k < square.length; ++k) {
            const at = square[k], used = board[at] & both;
            if (used === both) continue;
            const h = used === vertical, mask = h ? horizontal : vertical;
            const step = h ? 1 : stride, side = h ? stride : 1;
            const start = at - i * step;
            if (board[start-step] || board[start+length*step]) continue;
            const q = Math.floor(at / stride);
            const x = (at - q*stride) - (stride >> 1) - (h ? i : 0);
            const y = q - (stride >> 1) - (h ? 0 : i);
            const l = Math.min(left,x), t = Math.min(top,y);
            const r = Math.max(right,x + (h ? length : 1)), b = Math.max(bottom,y + (h ? 1 : length));
            const w = r-l, height = b-t;
            if (w > frontier || height > frontier) continue;
            let crosses = 0;
            for (let j = 0, addr = start; j < length; ++j, addr += step) {
              const cell = board[addr];
              if (cell) {
                // Uma colocação com múltiplos cruzamentos só é avaliada no primeiro.
                if (j < i || (cell & mask) || (cell & 255) !== codes[j]) continue anchor;
                ++crosses;
              } else if (board[addr-side] || board[addr+side]) continue anchor;
            }
            const cost = Math.sqrt(w * height) + .25 * (w + height) + .34 * Math.max(w,height)
              - .52 * length - 2.4 * (crosses - 1) + rand() * (attempt % 3 === 0 ? 1.8 : 4.1);
            if (cost < nextCost) {
              const move = {item, mask, x, y, l, t, r, b};
              if (cost < bestCost) {
                second = best; nextCost = bestCost;
                best = move; bestCost = cost;
              } else {
                second = move; nextCost = cost;
              }
            }
          }
        }
      }
      for (const move of [best, second]) {
        if (!move || budget < 0) break;
        add(move);
        const done = search(move.l, move.t, move.r, move.b);
        undo();
        if (done) return true;
      }
      return false;
    }

    const anchor = group.slice().sort((a,b) => b.codes.length-a.codes.length)[
      Math.floor(rand() * (attempt % 4 === 3 ? group.length : Math.min(3,group.length)))];
    add({item:anchor, mask:horizontal, x:0, y:0});
    search(0,0,anchor.codes.length,1);
    undo();
    return highest;
  }

  function finish(moves) {
    const left = Math.min(...moves.map(m => m.x)), top = Math.min(...moves.map(m => m.y));
    const right = Math.max(...moves.map(m => m.x + (m.mask === horizontal ? m.item.word.length : 1)));
    const bottom = Math.max(...moves.map(m => m.y + (m.mask === vertical ? m.item.word.length : 1)));
    const flip = right-left > bottom-top || (right-left === bottom-top && rand() < .5);
    const cols = flip ? bottom-top : right-left;
    const rows = flip ? right-left : bottom-top;
    const list = moves.map(m => ({
      id: m.item.id, row: flip ? m.x-left : m.y-top, col: flip ? m.y-top : m.x-left,
      dir: (m.mask === horizontal) !== flip ? 'H' : 'V', length:m.item.word.length
    })).sort((a,b) => a.row - b.row || a.col - b.col || (a.dir < b.dir ? -1 : 1));
    const shape = list.map(p => p.row + ',' + p.col + p.dir + p.length).join('/');
    const placements = list.map(({id,row,col,dir}) => ({id,row,col,dir}));
    return {placements, shape, rows, cols};
  }

  // Validação independente. Vizinhos contíguos devem pertencer a uma mesma
  // entrada, o que exclui emendas e segmentos acidentais dos dois sentidos.
  function validate(pool, result) {
    if (!Array.isArray(pool) || !result || !Array.isArray(result.placements)) return false;
    const {placements, rows, cols} = result;
    if (placements.length < 6 || placements.length > 16 || !integer(rows) || !integer(cols)
        || rows < 2 || cols < 2 || rows > 1280 || cols > 1280) return false;
    const defs = new Map(pool.map(p => [p.id,p.word])), cells = new Map(), words = new Set();
    let minR = rows, maxR = 0, minC = cols, maxC = 0;
    for (const p of placements) {
      if (!p || !integer(p.row) || !integer(p.col) || !['H','V'].includes(p.dir)) return false;
      const text = defs.get(p.id);
      if (!legal(text) || words.has(text)) return false;
      words.add(text);
      for (let i=0; i<text.length; ++i) {
        const r = p.row+(p.dir === 'V' ? i : 0), c = p.col+(p.dir === 'H' ? i : 0);
        if (r < 0 || c < 0 || r >= rows || c >= cols) return false;
        minR = Math.min(minR,r); minC = Math.min(minC,c);
        maxR = Math.max(maxR,r); maxC = Math.max(maxC,c);
        const addr = r * (cols+1) + c;
        const cell = cells.get(addr) || {char:text[i]};
        if (cell.char !== text[i] || cell[p.dir]) return false;
        cell[p.dir] = p;
        cells.set(addr,cell);
      }
    }
    if (minR || minC || maxR !== rows-1 || maxC !== cols-1) return false;
    const seen = new Set(), stack = [cells.keys().next().value];
    while (stack.length) {
      const addr = stack.pop();
      if (seen.has(addr)) continue;
      seen.add(addr);
      const cell = cells.get(addr);
      for (const step of [1, -1, cols+1, -cols-1]) {
        const adj = cells.get(addr+step);
        if (!adj) continue;
        const dir = Math.abs(step) === 1 ? 'H' : 'V';
        if (!cell[dir] || cell[dir] !== adj[dir]) return false;
        if (!seen.has(addr+step)) stack.push(addr+step);
      }
    }
    return seen.size === cells.size;
  }

  function generate(pool, options = {}) {
    const unit = Number(options.unit), cumulative = !!options.cumulative;
    const span = ranges[options.level ?? 0];
    if (!Array.isArray(pool) || !span || !integer(unit) || unit < 1 || unit > 11
        || (unit === 1 && cumulative)) return null;
    const history = options.unitHistory || {}, previous = new Set(options.previousIds || []);
    const groups = new Map(), unique = new Set(), ids = new Set();
    const highest = options.count ?? (span[0] + Math.floor(rand() * (span[1] - span[0] + 1)));
    if (!integer(highest) || highest < 6 || highest > 16) return null;
    let longest = 0;
    for (const entry of pool) {
      if (!entry || typeof entry.id !== 'string' || ids.has(entry.id) || !legal(entry.word)
          || !integer(entry.unit) || entry.unit < (cumulative ? 1 : unit) || entry.unit > unit) continue;
      ids.add(entry.id);
      const item = {
        id:entry.id, unit:entry.unit, word:entry.word, priority:Number(entry.priority) || 0,
        term:phrase((entry.term || entry.word).replace(/\s*\([^()]*\)\s*$/, '')),
        clue:entry.clue ? phrase(entry.clue) : '',
        codes: Array.from(entry.word,c=>c.charCodeAt(0))
      };
      unique.add(item.word);
      if (!groups.has(item.unit)) groups.set(item.unit,[]);
      groups.get(item.unit).push(item);
      longest = Math.max(longest,item.word.length);
    }
    if (groups.size !== (cumulative ? unit : 1) || unique.size < 6) return null;
    let n = Math.min(highest, unique.size), plans = null;
    if (!cumulative && groups.get(unit).length <= 16) {
      const all = plansFor(groups.get(unit));
      if (!all.length) return null;
      n = Math.min(n, Math.max(...all.map(p=>p.length)));
      plans = all.filter(plan=>plan.length>=n);
      if (previous.size === n) {
        const different = plans.filter(plan => plan.some(item=> !previous.has(item.id)));
        if (different.length) plans = different;
        // Uma única seleção máxima repetiria todos os conceitos. Nessa situação
        // o difícil alterna a seleção completa com outra de uma palavra a menos.
        else if (options.count == null && (n > span[0] || (options.level === 2 && n > 6))) {
          --n;
          plans = all.filter(plan=>plan.length>=n);
        }
      }
    }
    const required = Math.min(groups.size,n);
    const stride = Math.max(96,2 * (longest+18));
    const board = new Uint16Array(stride * stride);
    let best = null, maxScore = -Infinity;
    const rounds = n < 10 ? 11 : n < 13 ? 8 : 7;
    let ideal = false;
    for (let i=0; i < rounds || (i < 24 && !ideal); ++i) {
      const target = plans ? choosePlan(plans,n,previous) : choose(groups,unit,n,history,previous);
      if (target.length < 6) continue;
      const moves = layout(target, board, stride, i);
      if (moves.length < 6 || !moves.some(m => m.item.unit === unit)) continue;
      const result = finish(moves);
      const count = moves.length;
      const included = new Set(moves.map(m => m.item.unit));
      const sameIds = previous.size === count && moves.every(m => previous.has(m.item.id));
      const sameGrid = result.shape === options.previousShape;
      const complete = included.size === Math.min(count,required);
      const variety = !sameGrid && (!sameIds || plans || unique.size === count);
      if (complete && count === n && variety) ideal = true;
      const coverage = moves.reduce((s,m) => s + m.item.priority,0);
      const repeated = moves.reduce((s,m) => s + (previous.has(m.item.id) ? 1 : 0),0);
      const cost = Math.sqrt(result.rows * result.cols) + result.rows*.28 + result.cols*.38;
      const score = (complete ? 10000 : 0) + count*1000 + included.size*100
        - (sameGrid ? 300 : 0) - (sameIds ? 200 : 0) - cost + 3.3 * coverage - 1.5 * repeated;
      if (score > maxScore && validate(pool, result)) {
        best = result;
        maxScore = score;
      }
    }
    return best;
  }
  globalThis.CrossEngine = {generate, validate};
})();

;
'use strict';
class Match {
  constructor(pool,layout,config,snapshot=null) {
    if(!CrossEngine.validate(pool,layout)) throw Error('Esta grade precisa ser montada novamente.');
    this.config={...config};this.layout=layout; this.cells=new Map(); this.review=new Set();
    this.shown=new Map();this.remaining=[5,3,1][config.level];
    let numbers=0;
    this.entries=layout.placements.map((p,index)=>{
      const item=pool.find(c=>c.id===p.id);
      const keys=Array.from(item.word,(letter,i)=>{
        const row=p.row+(p.dir==='V'?i:0),col=p.col+(p.dir==='H'?i:0);
        const k=row+','+col;
        if(!this.cells.has(k))this.cells.set(k,{row,col,answer:letter,v:'',given:false,hint:false,owners:[],num:0});
        const c=this.cells.get(k);c.owners.push(index);
        if(!i&&!c.num)c.num=++numbers;
        return k;
      });
      return {...item,...p,keys,num:this.cells.get(keys[0]).num};
    });
    if(snapshot){
      for(const [k,c] of this.cells) {
        const val=snapshot.values[k];
        c.given=val==='*'; c.hint=val==='+';
        if(c.hint)this.remaining--;
        c.v=c.given||c.hint?c.answer:/^[A-Z]$/.test(val)?val:'';
      }
      this.active=snapshot.active;this.cursor=snapshot.cursor;
      if(!this.entries[this.active]?.keys.includes(this.cursor)||this.remaining<0)throw Error('Não foi possível retomar a grade.');
      this.review=new Set(snapshot.review);this.shown=new Map(snapshot.shown);
    }else{
      const cells=[...this.cells.values()];
      let count=Math.round(cells.length*[.2,.1,0][config.level]);
      if(layout.fixed) {
        for(const key of layout.fixed){const c=this.cells.get(key);c.given=true;c.v=c.answer}
      }else {
        const rank=new Map(cells.map(c=>[c,Math.random()]));
        while(count>0){
          const portion=c=>Math.max(...c.owners.map(i=>{
            const ks=this.entries[i].keys;return ks.filter(k=>this.cells.get(k).given).length/ks.length;
          }));
          const open=cells.filter(c=>!c.given&&c.owners.every(i=>this.entries[i].keys.filter(k=>!this.cells.get(k).given).length>1));
          if(!open.length)break;
          let sel=open.reduce((a,b)=>portion(a)+rank.get(a)*.17<portion(b)+rank.get(b)*.17?a:b);
          sel.given=true;sel.v=sel.answer;count--;
        }
      }
      this.select(layout.fixed?3:0);
    }
  }
  get current(){return this.entries[this.active]}
  get filled(){return this.entries.filter((_,i)=>this.complete(i)).length}
  select(index){
    const entry=this.entries[index];if(!entry)return;
    this.active=index;this.cursor=entry.keys.find(k=>!this.cells.get(k).v)??entry.keys.find(k=>this.editable(k))??entry.keys[0];
  }
  touch(key){
    const c=this.cells.get(key);if(!c)return;
    const ids=c.owners;
    if(ids.length>1&&this.cursor===key)this.active=ids.find(i=>i!==this.active)??ids[0];
    else if(!ids.includes(this.active))this.active=ids[0];
    this.cursor=key;
  }
  editable(k){let c=this.cells.get(k);return c&&!c.given&&!c.hint}
  complete(i){return this.entries[i].keys.every(k=>this.cells.get(k).v)}
  correct(i){return this.entries[i].keys.every(k=>{const c=this.cells.get(k);return c.v===c.answer})}
  status(i){
    return this.config.level===2?'':this.shown.get(i)||'';
  }
  check(i){
    if(!this.complete(i))return '';
    const value=this.correct(i)?'ok':'bad';this.shown.set(i,value);
    if(value==='bad')this.review.add(i);
    return value;
  }
  verify(){return this.config.level===1?this.check(this.active):this.status(this.active)}
  changed(c){
    for(const i of c.owners){
      this.shown.delete(i);
      if(this.config.level===0)this.check(i);
    }
  }
  nextOpen(){
    let ks=this.current.keys,pos=ks.indexOf(this.cursor);
    return [...ks.slice(pos+1),...ks.slice(0,pos)].find(k=>!this.cells.get(k).v);
  }
  advance(){
    const k=this.nextOpen();if(k!=null)this.cursor=k;
  }
  put(ch){
    if(!/^[A-Z]$/.test(ch))return false;
    if(!this.editable(this.cursor)){let next=this.nextOpen();if(!next)return false;this.cursor=next}
    const c=this.cells.get(this.cursor);c.v=ch;this.changed(c);this.advance();return true;
  }
  erase(){
    let ks=this.current.keys,pos=ks.indexOf(this.cursor),key=this.cursor;
    if(!this.editable(key)||!this.cells.get(key).v){
      key=ks.slice(0,pos).reverse().find(k=>this.editable(k)&&this.cells.get(k).v);
    }
    if(!key)return false;
    this.cursor=key;const c=this.cells.get(key);c.v='';this.changed(c);return true;
  }
  reveal(){
    const c=this.cells.get(this.cursor);
    if(c.v||this.remaining<=0)return false;
    c.hint=true;c.v=c.answer;this.remaining--;this.changed(c);this.advance();return true;
  }
  snapshot(){
    const values={};for(const [k,c] of this.cells)values[k]=c.given?'*':c.hint?'+':c.v;
    return {config:this.config,layout:this.layout,active:this.active,cursor:this.cursor,values,review:[...this.review],shown:[...this.shown]};
  }
  results(){
    return this.entries.map((e,i)=>({...e,attempt:e.keys.map(k=>this.cells.get(k).v||'·').join(''),
      good:this.correct(i),helped:e.keys.some(k=>this.cells.get(k).hint),miss:this.review.has(i)}));
  }
}


;
'use strict';
const shapes={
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
const LEVELS=['Fácil','Médio','Difícil'],ranges=[[6,8],[9,12],[13,16]];
const vertical=e=>e.dir==='V'?'Vertical':'Horizontal';
const cache=new Map();
if(PROPRIO){cache.set(6,makePool(PROPRIO.map((c,i)=>{NIVEL.set('6.'+i,c.n);return {id:'6.'+i,term:c.t,clue:c.d,unit:6,priority:0.6}})))}
let game,zoom=0,ended=false,noticeTimeout,tiles=new Map(),cards=[],closing=null;
const SLOT='fisiocross.v1.'+semesters+'.'+course+'.';
const read=(id,def=null)=>{try{return JSON.parse(localStorage.getItem(SLOT+id))??def}catch{return def}};
let persistent=true;
function save(k,obj){try{if(obj==null)localStorage.removeItem(SLOT+k);else localStorage.setItem(SLOT+k,JSON.stringify(obj))}catch{persistent=false}}
const matchKey=boundUnit?'match.u'+boundUnit:'match';
function stash(){if(game&&!ended)save(matchKey,game.snapshot())}
const scope=c=>(c.cumulative?'group':'unit')+c.unit;
const subtitle=c=>PROPRIO?'Coração e pulmão juntos':c.cumulative?'Desafio Cumulativo':'Unidade Atual · '+ROMANS[c.unit];
const theme=c=>c.cumulative?'Unidades I a '+ROMANS[c.unit]:LABELS[c.unit];
function announce(s){$('live').textContent=s}
function notice(s){
 clearTimeout(noticeTimeout);$('floating').textContent=s;$('floating').hidden=false;
 noticeTimeout=setTimeout(()=>$('floating').hidden=true,2400);
}
function dialog(title,body,back=null){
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
function keysState(hide){
 $('game').classList.toggle('hideKeys',hide);
 $('toggleText').textContent=hide?'Mostrar teclado':'Ocultar teclado';
 $('toggleKeys').setAttribute('aria-expanded',String(!hide));
 $('toggleKeys').title=$('toggleText').textContent;
 $('toggleKeys').setAttribute('aria-label',$('toggleText').textContent);
}
on('toggleKeys',()=>{keysState(!$('game').classList.contains('hideKeys'));requestAnimationFrame(()=>sync(true,true))});
function startMatch(match) {
 game=match; ended=false;zoom=0;shut();$('splash').hidden=true;$('game').hidden=false;
 $('floating').hidden=true;
 keysState(false);
 const c=game.config;
 $('unitTitle').textContent=subtitle(c);$('theme').textContent=theme(c);
 $('level').textContent=LEVELS[c.level];$('verify').hidden=c.level!==1;
 $('numbers').replaceChildren();
 $('tiles').replaceChildren();$('clues').replaceChildren();
 tiles.clear();cards=[];
 const frag=document.createDocumentFragment();
 for(const [k,c] of game.cells){
   const b=document.createElement('button');b.type='button';b.className='cell'+(c.num?' numbered':'');
   b.dataset.cell=k;b.style.gridArea=(c.row+1)+' / '+(c.col+1);
   b.innerHTML=(c.num?'<span class="number">'+c.num+'</span>':'')+'<span class="value"></span>';
   b.onclick=()=>{game.touch(k);sync(true,false);announce(currentLabel())};
   frag.append(b);tiles.set(k,b);
 }
 $('tiles').append(frag);
 for(const [i,e] of game.entries.entries()){
   const b=document.createElement('button');b.type='button';b.className='clue';b.dataset.index=i;
   b.innerHTML='<span class="id">'+e.num+'</span><span><span class="clueinfo">'+icon(e.dir)+vertical(e)+' · '+e.keys.length+' letras'+(c.cumulative?' · '+ROMANS[e.unit]:'')+(NIVEL.has(e.id)?' · <b class="nv nv-'+NIVEL.get(e.id)+'">'+NOMENIVEL[NIVEL.get(e.id)]+'</b>':'')+'<em></em></span><span class="definition">'+E(e.clue)+'</span></span>';
   b.onclick=()=>{game.select(i);sync(true,true);announce(currentLabel())};
   $('clues').append(b);cards.push(b);
   const jump=document.createElement('button');
   jump.className='jump';
   jump.textContent=e.num;
   if(game.entries.some((other,j)=>i!==j&&other.num===e.num))jump.textContent+=e.dir==='V'?'↓':'→';
   jump.setAttribute('aria-label','Ir à pista '+e.num+' '+vertical(e));
   jump.onclick=b.onclick;
   $('numbers').append(jump);
 }
 $('clues').scrollTop=0;
 sizeBoard();sync(true,true);requestAnimationFrame(()=>{sizeBoard();revealCurrent(true);showClue()});stash();
}
on('allClues',()=>{
 if(!game||ended)return;
 dialog('Pistas','<div id="listPanel"></div>');
 cards.forEach((b,i)=>{
   const item=b.cloneNode(true);
   item.onclick=()=>{shut();b.onclick()};
   $('listPanel').append(item)
 });
 const current=$('listPanel').children[game.active];
 if(current.getBoundingClientRect().bottom>$('modal').getBoundingClientRect().bottom-12)
  $('modal').scrollTop+=current.getBoundingClientRect().top-$('modal').getBoundingClientRect().top-65;
});
function currentLabel(){let e=game.current;return 'Pista '+e.num+', '+vertical(e)+', '+e.word.length+' letras. '+e.clue}
function sizeBoard(){
 if(!game||!$('board').clientWidth)return;
 const area=$('board');
 const inset=getComputedStyle($('mat'));
 const fit=Math.floor(Math.min((area.clientWidth-parseFloat(inset.paddingLeft)-parseFloat(inset.paddingRight)-1)/game.layout.cols,(area.clientHeight-parseFloat(inset.paddingTop)-parseFloat(inset.paddingBottom)-1)/game.layout.rows));
 const small=document.documentElement.clientWidth<=730;
 const step=zoom===-1?Math.max(16,Math.min(72,fit)):zoom||Math.min(70,Math.max(fit>=26?26:small?31:33,fit));
 const grid=$('tiles');grid.style.setProperty('--step',step+'px');
 grid.style.gridTemplateColumns='repeat('+game.layout.cols+',var(--step))';
 grid.style.gridTemplateRows='repeat('+game.layout.rows+',var(--step))';
 grid.classList.toggle('small',step<42);grid.classList.toggle('mini',step<26);
 $('plus').disabled=step>=70;$('minus').disabled=step<=22;
}
function revealCurrent(center){
 const board=$('board'),cell=tiles.get(game.cursor);if(!cell)return;
 const t=cell.getBoundingClientRect(),p=board.getBoundingClientRect();
 const points=game.current.keys.map(k=>tiles.get(k).getBoundingClientRect());
 const a=points[0],b=points.at(-1);
 function offset(x1,x2,view1,view2,c1,c2){
   if(center&&x2-x1<view2-view1-14)return (x1+x2-view1-view2)/2;
   if(center||c1<view1+5||c2>view2-5)return (c1+c2-view1-view2)/2;
   return 0;
 }
 board.scrollLeft+=offset(a.left,b.right,p.left,p.right,t.left,t.right);
 board.scrollTop+=offset(a.top,b.bottom,p.top,p.bottom,t.top,t.bottom);
}
function showClue(){
 const list=$('clues'),b=cards[game.active];if(!b)return;
 const strip=$('numbers'),item=strip.children[game.active];
 const nr=item.getBoundingClientRect(),sr=strip.getBoundingClientRect();
 if(nr.left<sr.left||nr.right>sr.right)strip.scrollLeft+=(nr.left+nr.right-sr.left-sr.right)/2;
 const a=b.getBoundingClientRect(),p=list.getBoundingClientRect();
 if(a.top<p.top-1||a.bottom>p.bottom+1)list.scrollTop+=a.top-p.top-1;
}
function sync(focusClue=false,center=false){
 if(!game||ended)return;
 for(const [k,c] of game.cells){
   const el=tiles.get(k),light=c.owners.includes(game.active),here=k===game.cursor;
   el.classList.toggle('lit',light);el.classList.toggle('here',here);el.classList.toggle('given',c.given);el.classList.toggle('hinted',c.hint);
   el.querySelector('.value').textContent=c.v;
   el.setAttribute('aria-pressed',String(light));el.tabIndex=here?0:-1;
   const own=c.owners.map(i=>game.entries[i].num+' '+vertical(game.entries[i])).join(' e ');
   el.setAttribute('aria-label','Linha '+(c.row+1)+', coluna '+(c.col+1)+', '+(c.v||'vazia')+(c.given||c.hint?', fixa':'')+'. Pista '+own);
 }
 cards.forEach((b,i)=>{
   const status=game.status(i);
   b.setAttribute('aria-pressed',String(game.active===i));
   const jump=$('numbers').children[i];
   jump.setAttribute('aria-pressed',String(game.active===i));
   jump.classList.toggle('done',game.complete(i));
   const em=b.querySelector('em');em.className=status;
   em.textContent=status==='ok'?'✓ Certa':status==='bad'?'! Rever':game.complete(i)?'Preenchida':'';
 });
 $('remaining').textContent=game.remaining;
 $('hint').disabled=!game.remaining;
 $('hint').setAttribute('aria-label','Revelar letra. Restam '+game.remaining+' dicas.');
 $('answered').textContent=game.filled+' de '+game.entries.length+' preenchidas';
 $('meter').firstElementChild.style.width=100*game.filled/game.entries.length+'%';
 if(focusClue)showClue();revealCurrent(center);stash();
}
const ro=new ResizeObserver(()=>{if(game&&!ended){sizeBoard();revealCurrent(true);showClue()}});
ro.observe($('board'));ro.observe($('clues'));
function resizeBy(n){
 const old=parseInt($('tiles').style.getPropertyValue('--step'));
 zoom=n?Math.max(22,Math.min(70,old+n)):-1;sizeBoard();revealCurrent(true)
}
on('fit',()=>resizeBy(0));on('plus',()=>resizeBy(6));on('minus',()=>resizeBy(-6));
function inputKey(ch){
 if(!game||ended||$('modal').open)return;
 if(ch==='Backspace'||ch==='Delete')game.erase();
 else if(ch==='Enter'){game.select((game.active+1)%game.entries.length)}
 else if(!game.put(ch)){notice('Selecione uma casa editável.');return}
 sync(true,false);
 if(game.complete(game.active)&&game.status(game.active))announce(game.status(game.active)==='ok'?'Palavra correta':'Confira a palavra');
}
for(const row of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM<']){
 const line=document.createElement('div');line.className='keyrow';
 for(const c of row){
  const b=document.createElement('button');b.className='key';
  b.dataset.key=c==='<'?'Backspace':c;
  if(c==='<'){b.innerHTML=icon('back');b.setAttribute('aria-label','Apagar letra')}else b.textContent=c;
  b.onclick=()=>inputKey(b.dataset.key);line.append(b)
 }
 $('keyboard').append(line)
}
document.addEventListener('keydown',e=>{
 if(!game||ended||e.ctrlKey||e.altKey||e.metaKey||$('modal').open)return;
 if(e.key==='Enter'&&e.target.closest('button'))return;
 if(e.key.startsWith('Arrow')){
  const d={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];if(!d)return;
  const c=game.cells.get(game.cursor),k=(c.row+d[0])+','+(c.col+d[1]);
  if(game.cells.has(k)){game.touch(k);sync(true,false);tiles.get(k).focus({preventScroll:true})}
  e.preventDefault();return;
 }
 const k=e.key.length===1?BASETEXT(e.key):e.key;
 if(/^[A-Z]$/.test(k)||['Backspace','Delete','Enter'].includes(k)){e.preventDefault();inputKey(k)}
});
on('hint',()=>{
 if(!game.reveal()){notice('Toque em uma casa vazia para revelar a letra.');return}
 sync(true,false);announce('Letra revelada. Restam '+game.remaining+' dicas.');
});
on('verify',()=>{const s=game.verify();sync(true,false);notice(s==='ok'?'Palavra correta.':s==='bad'?'Confira a palavra.':'Preencha a palavra antes de conferir.')});
function updateFull(){
 const f=!!(document.fullscreenElement||document.webkitFullscreenElement||document.body.classList.contains('focus'));
 $('full').innerHTML=icon(f?'fit':'full');$('full').title=f?'Sair da tela cheia':'Tela cheia';$('full').setAttribute('aria-label',$('full').title);
}
on('full',async()=>{
 const d=document,el=d.documentElement;
 try{
   if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);
   else if(d.body.classList.contains('focus'))d.body.classList.remove('focus');
   else if(el.requestFullscreen||el.webkitRequestFullscreen)await(el.requestFullscreen||el.webkitRequestFullscreen).call(el);
   else d.body.classList.add('focus');
 }catch{d.body.classList.toggle('focus')}
 updateFull()
});
document.addEventListener('fullscreenchange',updateFull);document.addEventListener('webkitfullscreenchange',updateFull);
on('help',()=>dialog('Como jogar','<p><b>Toque em uma pista ou em seu número.</b> A palavra inteira acende na grade e o quadrinho amarelo recebe a próxima letra.</p><p><b>Toque em uma casa.</b> A pista aparece em destaque. No cruzamento, toque de novo na mesma casa para trocar entre horizontal e vertical.</p><p>Digite sem espaços, hífens ou acentos. As letras com um ponto ficam fixas. Para mudar uma letra sua, toque nela e escreva por cima.</p><p>Arraste a grade ampliada. Use + e − para mudar o tamanho ou os quatro cantos da grade para ajustá-la. O botão de teclado abre espaço para a leitura. Toque na lista ao lado dos números para ver todas as pistas.</p><p><b>Nova partida</b> abre as opções de partida. Use a senha dos flashcards para abrir cada unidade.</p><button class="primary" id="got">Entendi</button>')||on('got',dismiss));
window.addEventListener('pagehide',stash);

;
const unitLimit={celular:16,muscular:16,osteoarticular:13,cardiovascular:16,respiratorio:11,integracao:16};
const summaryKey=()=>'records.course';
const savedKey=()=>matchKey;
function group(c){return Array.from({length:c.cumulative?c.unit:1},(_,i)=>c.cumulative?i+1:c.unit)}
function recall(c){return read(summaryKey(c),{terms:{},history:{},recent:{}})}
function coverage(c){
 const r=recall(c);
 return group(c).map(u=>{
  const n=Object.keys(r.terms).filter(k=>k.startsWith(u+'.')).length;const max=SETUP.counts[u], eligible=cache.get(u).length;
  return '<div class="row"><span>'+(PROPRIO?'':ROMANS[u]+' · ')+E(LABELS[u])+'</span><b style="white-space:nowrap">'+n+' / '+max+'</b></div>'+(eligible<max?'<p class="tiny">'+eligible+' conceitos disponíveis na grade. Os demais aguardam revisão da grafia.</p>':'');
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
 if(!c||!Number.isInteger(c.unit)||!LABELS[c.unit]||!Number.isInteger(c.level)||!LEVELS[c.level]||(boundUnit&&boundUnit!==c.unit)||((c.unit===1||PROPRIO)&&c.cumulative))return null;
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
 if(c.unit===1||PROPRIO)c.cumulative=false;
 const saved=availableMatch(),limit=c.cumulative?16:unitLimit[topic];
 const n=c.level,r=ranges[n],count=limit<=r[0]?'Até '+limit:r[0]+' a '+Math.min(limit,r[1]);
 const range=PROPRIO?'Dicas de compreender, aplicar, analisar e avaliar, com o cardiovascular e o respiratório juntos.':c.cumulative?'Todas as unidades de I a '+ROMANS[c.unit]+', sem pular etapas.':'Somente o glossário da Unidade '+ROMANS[c.unit]+'.';
 const levels=['20% das letras dadas · 5 dicas · Correção imediata','10% das letras dadas · 3 dicas · Correção opcional','Sem letras dadas · 1 dica · Correção ao finalizar'];
 const text=(c.unit>1&&!PROPRIO?'<div class="pair"><button class="opt" id="single" aria-pressed="'+!c.cumulative+'">Unidade Atual</button><button class="opt" id="cumul" aria-pressed="'+c.cumulative+'">Desafio Cumulativo</button></div>':'<div class="label">'+(PROPRIO?'Integração':'Unidade Atual')+'</div>')+'<p class="tiny">'+range+'</p>';
 dialog('Nova partida',
 '<div class="course-title"><img src="../motor/icone.webp" alt="" width="62" height="62"><div><span class="series">Jogos de Aprendizagem em Fisiologia</span><h3>'+E(document.title.split(' | ')[0])+'</h3></div></div>'+
 '<div class="field"><label for="courseSelect">Curso · '+(PROPRIO?'':'Unidade ')+ROMANS[boundUnit]+(PROPRIO?'Integração':'')+'</label><select id="courseSelect">'+Object.entries(courses).map(([id,name])=>'<option value="'+id+'" '+(course===id?'selected':'')+'>'+name+'</option>').join('')+'</select></div>'+
 (saved?'<button class="secondary" id="resume">Continuar · '+E(theme(saved.config))+'</button>':'')+
 '<div class="field">'+text+'</div><div class="field"><span class="label">Dificuldade</span><div class="pair">'+LEVELS.map((t,i)=>'<button class="opt diff" data-l="'+i+'" aria-pressed="'+(i===n)+'">'+t+'</button>').join('')+'</div></div>'+
 '<div class="panel"><b>'+count+' palavras</b><span>'+levels[n]+'</span>'+(n===2&&limit<=13?'<span class="tiny accent">A quantidade varia conforme os conceitos disponíveis.</span>':'')+'</div>'+
 '<button class="primary" id="play">'+icon((PROPRIO?cache.has(PORTAO):group(c).every(u=>cache.has(u)))?'open':'lock')+'Jogar</button>'+
 (PROPRIO?'<p class="tiny">Use a senha dos flashcards do sistema respiratório.</p>':'<p class="tiny">No LAB-RA, use a mesma senha dos flashcards da unidade.'+(c.cumulative?' O cumulativo também pede as senhas das unidades anteriores.':'')+'</p>')+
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
 const queue=(PROPRIO?[PORTAO]:[c.unit,...group(c).filter(u=>u!==c.unit)]).filter(u=>!cache.has(u));
 const back=()=>{unlocking++;settings({...c})};
 const proceed=async()=>{
   if(id!==unlocking)return;
   if(!queue.length){
     if(snapshot)return restore(c,snapshot);
     return newRound(c);
   }
   const u=queue[0];
   dialog(PROPRIO?'Integração':'Unidade '+ROMANS[u],
    '<p><b>'+E(PROPRIO?'Coração e pulmão juntos':LABELS[u])+'</b></p><p>'+(PROPRIO?'Digite a senha dos flashcards do sistema respiratório. É a mesma que abre a Integração.':u===c.unit?'Digite a mesma senha que abre os flashcards desta unidade.':'O Desafio Cumulativo inclui esta unidade anterior. Digite a senha correspondente para prosseguir.')+'</p>'+
    '<form id="pwdForm"><div class="field"><label for="pw">Senha dos flashcards</label><input required type="password" autocomplete="off" autocapitalize="off" spellcheck="false" id="pw"></div><p class="tiny" role="alert" id="err"></p><button class="primary" type="submit" id="pwdGo">Abrir unidade</button></form>'+
    '<p class="tiny">Conexão necessária. As unidades abertas ficam disponíveis enquanto esta página estiver em uso.</p>'+
    (u!==c.unit&&!PROPRIO?'<button class="secondary" id="justOne">Jogar apenas a Unidade '+ROMANS[c.unit]+'</button>':''),back);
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
 const layout=CrossEngine.generate(pool,{...c,unitHistory:rec.history,previousIds:previous.ids,previousShape:previous.shape});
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
  (small?'<p>Esta grade tem '+count+' palavras compatíveis. As dicas e a correção seguem as regras do nível.</p>':'')+
  (saved?'<p>O progresso da partida em andamento será substituído. As revisões já concluídas permanecem salvas.</p>':'')+
  '<div class="pair"><button class="secondary" id="cancel">Cancelar</button><button class="primary" id="confirm">Começar</button></div>',ret);
 on('confirm',apply);on('cancel',ret)
}
function exitTutor(){stash();if(parent!==window)parent.postMessage('ef:voltar','*')}
function deliver(){
 if(ended)return;
 const rec=recall(game.config),rows=game.results();
 for(const row of rows){
   const prev=rec.terms[row.id];rec.terms[row.id]={seen:(prev?.seen||0)+1,review:!row.good||row.helped||row.miss};
 }
 for(const u of new Set(rows.map(r=>r.unit)))rec.history[u]=(rec.history[u]||0)+1;
 save(summaryKey(game.config),rec);save(savedKey(game.config),null);
 ended=true;results(game);
}
function results(g){
 const rows=g.results(),ok=rows.filter(r=>r.good),help=ok.filter(r=>r.helped).length;
 dialog('Resultado',
 '<div class="panel"><div class="score">'+ok.length+' de '+rows.length+'</div><b>Palavras corretas</b><p>'+ (ok.length-help)+' sem dica · '+help+' com dica · '+(rows.length-ok.length)+' para rever</p></div>'+
 '<div class="field"><span class="label">'+(PROPRIO?'Conceitos praticados':'Conceitos praticados no glossário')+'</span>'+coverage(g.config)+'</div>'+
 (!persistent?'<p class="tiny">Neste navegador o progresso fica disponível só nesta sessão.</p>':'')+
 '<button class="primary" id="review">Rever respostas</button><button class="secondary" id="again">Nova partida</button>'+
 (parent!==window?'<button class="opt" id="tutor">Voltar ao Tutor</button>':''),()=>{shut();$('game').hidden=true;$('splash').hidden=false});
 on('again',home);on('tutor',exitTutor);
 on('review',()=>{
  dialog('Suas respostas',rows.map(r=>'<div class="result '+(r.good?'good':'')+'"><strong>'+r.num+' · '+vertical(r)+' · '+(r.good?(r.helped?'Acertou com dica':'Acertou'):'Para rever')+'</strong><h3>'+E(r.term)+'</h3><p>'+E(r.clue)+'</p><span class="tiny" style="overflow-wrap:anywhere">Sua resposta · '+E(r.attempt)+'</span></div>').join('')+'<button id="summary" class="primary">Resultado</button>',()=>results(g));
  on('summary',()=>results(g))
 });
}
on('finish',()=>{
 const left=[...game.cells.values()].filter(c=>!c.v).length;
 dialog('Finalizar partida?','<p>'+(left?(left===1?'Ainda falta uma letra.':'Ainda faltam '+left+' letras.')+' Você pode continuar ou entregar agora.':'Todas as palavras estão preenchidas. Confira o resultado quando quiser.')+'</p><div class="pair"><button class="secondary" id="cont">Continuar</button><button id="submit" class="primary">Ver resultado</button></div>');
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
