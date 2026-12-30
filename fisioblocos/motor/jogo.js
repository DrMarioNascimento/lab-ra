'use strict';
(()=>{
const E=FBEngine, $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s));
const safe=s=>String(s??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const icons={
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',turn:'<path d="M21 4v6h-6M21 10a9 9 0 1 0-2.3 8.4"/><circle cx="12" cy="12" r="1"/>',
 drop:'<path d="m5 3 7 6 7-6m-14 7 7 6 7-6M4 21h16"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',play:'<path fill="currentColor" d="M6 4v16l13-8z"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',fit:'<path d="M9 3v6H3m12-6v6h6m0 6h-6v6m-6 0v-6H3"/>',
 help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.25c-1.1.8-2 1.1-2 2.5M12 17h.02"/>',
 bulb:'<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zM9 20h6M11 23h2"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 x:'<path d="M5 5l14 14M19 5 5 19"/>',read:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M8 12h8"/>',
 retry:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2.3 8.4"/>'
};
const icon=s=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[s]+'</svg>';
const btn=(id,text,style='primary')=>'<button id="'+id+'" class="'+style+'">'+text+'</button>';
const on=(id,fn)=>{if($(id))$(id).onclick=fn};
$$('#emblem i.t').forEach(t=>t.innerHTML='<b>'+t.textContent+'</b>');
$$('[data-ico]').forEach(b=>b.innerHTML=icon(b.dataset.ico));
$$('[data-act]').forEach(b=>b.innerHTML=icon(b.dataset.act)+b.textContent);
const roman=['','I','II','III','IV','V'],names={ef:['','Celular','Muscular','Osteoarticular','Cardiovascular','Respiratório'],fisio:['','Celular','Muscular','Cardiovascular','Respiratório','Osteoarticular']};
const bank=c=>c.course==='fisio'?'fisio':'ef';
const courseLabel={bach:'EF · Bacharelado',lic:'EF · Licenciatura',fisio:'Fisioterapia'};
const units=c=>c.cumul?Array.from({length:c.unit},(_,i)=>i+1):[c.unit];
const topic=(cfg,u=cfg.unit)=>names[bank(cfg)][u];
const levels={treino:'Treino',lento:'Muito Fácil',facil:'Fácil'};
const modeIds={treino:'training',lento:'slow',facil:'easy'};
const info={
 treino:'A faixa e a sombra mostram onde encaixar. Pratique o giro com ajuda.',
 lento:'Cada peça espera no alto. Toque em Iniciar queda para soltá-la. O encaixe é livre.',
 facil:'As peças caem sozinhas. Forme a resposta antes que a pilha chegue ao topo.'
};
const configValid=c=>c&&Object.hasOwn(levels,c.level)&&Object.hasOwn(courseLabel,c.course)&&Number.isInteger(c.unit)&&c.unit>0&&c.unit<=5&&typeof c.cumul==='boolean'&&(!c.cumul||c.unit>1);
const prefix='fisioblocos.2027_1.livre.2.';
const ram=new Map(),unlocked=new Map();
let persistent=true;
function read(k,fallback=null){if(ram.has(k))return ram.get(k);try{return JSON.parse(localStorage.getItem(prefix+k)||'null')??fallback}catch{return fallback}}
function save(k,v){ram.set(k,v);try{if(v==null)localStorage.removeItem(prefix+k);else localStorage.setItem(prefix+k,JSON.stringify(v))}catch{persistent=false}}
const scope=c=>c.course+'.'+c.unit+'.'+(c.cumul?'todos':'atual')+'.'+c.level;
const profile=c=>c.course;
const recKey=c=>'pratica.'+profile(c),slot=c=>'partida.'+scope(c);
const getPool=c=>E.eligible(units(c).flatMap(u=>unlocked.get(bank(c)+u)||[]),bank(c)==='ef'?3:5);
// A página fixa o tema. A sequência de temas é específica de cada curso.
const tema=document.documentElement.dataset.tema;
const ordem={
 ef:['celular','muscular','osteoarticular','cardiovascular','respiratorio'],
 fisio:['celular','muscular','cardiovascular','respiratorio','osteoarticular']
};
const origem=new URLSearchParams(location.search).get('curso');
const cursos=Object.hasOwn(courseLabel,origem)?[origem]:origem==='ef'?['bach','lic']:['bach','lic','fisio'];
let anterior;
try{anterior=localStorage.getItem('fisiologia-curso-v1')}catch{}
const cursoInicial=cursos.includes(anterior)?anterior:cursos[0];
const unidade=course=>ordem[bank({course})].indexOf(tema)+1;
let cfg={course:cursoInicial,unit:unidade(cursoInicial),cumul:false,level:'facil'};
const selection=()=>({...cfg});
for(const k of cursos)$('course').add(new Option(courseLabel[k],k));
$('course').hidden=cursos.length===1;
$('courseName').hidden=cursos.length!==1;
const guided=()=>game?.cfg.level==='treino';
const waiting=()=>stage==='ready'&&game?.cfg.level==='lento';
function permitted(c){
 return configValid(c)&&c.course===cfg.course&&c.unit===unidade(c.course)&&c.level===cfg.level&&c.cumul===cfg.cumul
}
let lesson=null,lessonCol=5,game=null,route=null,pool=[],stage='menu',step=null,phaseBeforePause='',goBack=null,token=0,clock=null,lock=false,renewed=false,counter=0;
const active=()=>pool.find(c=>c.id===game.ids[game.pos]);
const prefers=matchMedia('(prefers-reduced-motion: reduce)');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,prefers.matches?0:ms));
function persist(){
 if(!game||game.finished||game.training||stage==='placing'||!game.ids.length)return;
 // Nenhuma definição, senha, chave ou solução completa faz parte da gravação.
 save(slot(game.cfg),JSON.parse(JSON.stringify(game)))
}
function panel(title,content,back=null){
 goBack=back;
 $('inside').innerHTML='<div class="dlghead"><h2 id="dlgtitle">'+safe(title)+'</h2>'+(back?'<button class="icon" id="close" aria-label="Fechar">'+icon('x')+'</button>':'')+'</div>'+content;
 if(back)on('close',back);
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;
}
function shut(){goBack=null;$('modal').close()}
$('modal').oncancel=e=>{e.preventDefault();if(goBack)goBack()};
function lobby(){
 $('reward').hidden=true;lesson=null;token++;freeze();shut();stage='menu';game=null;step=route=null;pool=[];setFocus(false);
 $('shell').classList.remove('game');$('lobby').hidden=false;$('playfield').hidden=true;$('pause').hidden=true;
 $('course').value=cfg.course;menu()
}
function menu(){
 if(cfg.unit===1)cfg.cumul=false;
 const c=selection(),chosen=units(c),one=c.unit===1;
 $('courseName').textContent=courseLabel[c.course];
 $('entryName').textContent='Unidade '+roman[c.unit]+' · '+topic(c);
 $('modes').hidden=one;
 $('cumul').setAttribute('aria-pressed',c.cumul);$('single').setAttribute('aria-pressed',!c.cumul);
 $('coverage').hidden=!c.cumul;
 $('coverage').innerHTML=chosen.map(u=>'<span>'+roman[u]+'</span>').join('<i>+</i>');
 const available=chosen.every(u=>unlocked.has(bank(c)+u));
 $('scope').textContent=(c.cumul?'Unidades I a '+roman[c.unit]:'Somente a Unidade '+roman[c.unit])+(available?' · Acesso liberado':c.cumul?' · Senha de cada unidade':' · Senha dos flashcards');
 for(const [level,id] of Object.entries(modeIds))$(id).setAttribute('aria-pressed',level===c.level);
 $('explain').textContent=info[c.level];
 const saved=read(slot(c));
 $('play').innerHTML=icon(available?'play':'lock')+(saved?'Nova partida':c.level==='treino'?'Iniciar treino':'Jogar');
 $('resume').hidden=!saved;$('resume').innerHTML=icon('play')+'Retomar partida'+(saved?' · '+Number(saved.score)+' pts':'');
}
// Uma entrada direta permite escolher o curso, nunca um número de unidade.
function escolherCurso(course){
 if(stage!=='menu'||!cursos.includes(course))return;
 cfg={...cfg,course,unit:unidade(course),cumul:false};
 try{localStorage.setItem('fisiologia-curso-v1',course)}catch{}
 $('course').value=course;
 shut();menu()
}
$('course').onchange=e=>escolherCurso(e.target.value);
on('single',()=>{cfg.cumul=false;menu()});on('cumul',()=>{cfg.cumul=true;menu()});
for(const [level,id] of Object.entries(modeIds))on(id,()=>{cfg.level=level;menu()});
on('play',()=>launch(selection()));on('resume',()=>launch(selection(),true));
function launch(c,resume=false,confirmed=false){
 if(!permitted(c))return lobby();
 const old=read(slot(c)),back=()=>{token++;lobby()};
 if(!resume&&old&&!confirmed){
  panel('Começar de novo?','<p>Uma nova partida substitui o progresso salvo nesta modalidade.</p>'+btn('again','Nova partida')+btn('cont','Retomar partida','soft'),back);
  on('again',()=>launch(c,false,true));on('cont',()=>launch(c,true));return
 }
 const id=++token;
 function unlock(){
  if(token!==id)return;
  const u=[c.unit,...units(c).filter(v=>v!==c.unit)].find(v=>!unlocked.has(bank(c)+v));
  if(!u)return start(c,resume?old:null);
  const previous=u!==c.unit;
  panel('Unidade '+roman[u]+' · '+topic(c,u),
    '<p>'+courseLabel[c.course]+'</p><p class="small">'+(previous?'O cumulativo inclui esta unidade anterior. ':'')+'Use a senha dos flashcards desta unidade. Maiúsculas e acentos são opcionais.</p>'+
    '<form id="enter"><div class="row"><label for="pass">Senha dos flashcards</label><input id="pass" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required></div><div role="alert" id="error"></div>'+btn('submit','Abrir unidade')+'</form>'+
    (previous?btn('only','Jogar só a Unidade '+roman[c.unit],'soft'):'')+
    '<p class="small">'+'É preciso estar conectado. '+'As unidades abertas ficam disponíveis nesta aba. A senha não é salva.</p>',back);
  $('enter').onsubmit=async e=>{
    e.preventDefault();const input=$('pass'),button=$('submit'),err=$('error');let pass=input.value;
    if(!pass.trim())return;
    input.value='';input.disabled=button.disabled=true;err.textContent='';button.textContent='Conferindo…';
    try{
     const result=await FBDeck.load(bank(c),u,pass);
     if(id!==token||!button.isConnected)return;
     unlocked.set(bank(c)+u,result);unlock()
    }catch(ex){if(id!==token||!button.isConnected)return;input.disabled=button.disabled=false;button.textContent='Abrir unidade';err.textContent=ex.message;input.focus()}
    finally{pass=''}
  };
  on('only',()=>{cfg.cumul=false;launch({...c,cumul:false})});
 }
 unlock()
}
function start(c,saved){
 $('reward').hidden=true;$('shell').classList.toggle('guided',c.level==='treino');
 pool=getPool(c);
 const missing=units(c).find(u=>!pool.some(t=>t.unit===u));
 if(missing){panel('Glossário indisponível','<p>Faltam termos compatíveis na Unidade '+roman[missing]+'.</p>'+btn('menu','Voltar'),lobby);on('menu',lobby);return}
 shut();$('lobby').hidden=true;$('shell').classList.add('game');$('playfield').hidden=false;$('pause').hidden=false;resize();
 if(saved){
  try{
   if(!permitted(saved.cfg)||scope(saved.cfg)!==scope(c))throw Error();
   game=JSON.parse(JSON.stringify(saved));game.cfg=c;
   if(!game.ids.every(id=>pool.some(t=>t.id===id))||game.board.length!==112||!units(c).every(u=>pool.some(t=>t.unit===u&&game.ids.includes(t.id))))throw Error();
   if(game.pos===game.ids.length)return results(true);
   if(!active())throw Error();
   if(game.current&&(!E.legal(game.board,game.current)||(guided()&&!game.path)))throw Error();
   if(game.current){
    route=guided()?{path:game.path,dir:game.dir,steps:[]}:null;step=null;
    renewed=!!game.renewed;return ready('Retomar')
   }
   return newWord(!game.path?.length)
  }catch{
   panel('Partida incompatível','<p>Vamos montar outra sequência com as definições atuais.</p>'+btn('reset','Nova partida'),lobby);
   on('reset',()=>start(c));return
  }
 }
 game={cfg:c,board:E.empty(),score:0,hints:5,round:0,history:[],ids:[],pos:0,shapes:[],current:null,finished:false};
 lesson=null;
 if(guided()&&!read('tutorial.'+profile(c))){
  const pick=pool.filter(t=>t.unit===c.unit&&t.word.length>=4&&t.word.length<=8);
  lesson=pick.find(t=>t.word.length===6)||pick[0];
  if(lesson)return tutorial()
 }
 newCycle()
}
function tutorial(){
 game.training=true;game.current=null;stage='intro';shut();
 const w=lesson.word,start=Math.floor((8-w.length)/2);
 lessonCol=start+w.length-2;
 game.board=E.empty();[...w.slice(0,-2)].forEach((l,i)=>game.board[104+start+i]={l,k:[0,4,1,3,2,4][i]});
 const extra=[...'OESLB'].find(l=>!w.slice(-2).includes(l));
 game.current=[E.cell(3,1,w.at(-2),1),E.cell(2,1,extra,4),E.cell(3,0,w.at(-1),2)];
 game.path=[...w].map((_,i)=>104+start+i);game.dir='H';game.revealed=[0];game.helped=false;game.spare=1;
 game.goal=E.drop(game.board,E.shift(E.move(game.board,game.current,'turn'),lessonCol-3,0));
 stage='guide';redraw();$('ready').hidden=true;guideMessage()
}
function doneTutorial(){
 save('tutorial.'+profile(game.cfg),true);game.training=false;game.board=E.empty();game.current=null;newCycle()
}
function newCycle(){
 shut();const c=game.cfg,prev=read('ultimos.'+scope(c),[]);
 const excluded=pool.filter(t=>!E.match(game.board,t.word).length);
 const set=units(c).every(u=>excluded.some(t=>t.unit===u))?excluded:pool;
 const pick=E.cycle(set,units(c),prev,read(recKey(c),{}));
 if(!game.round&&pick.length>1&&pick[0].id===lesson?.id)pick.push(pick.shift());
 lesson=null;game.ids=pick.map(p=>p.id);game.round++;game.pos=0;save('ultimos.'+scope(c),game.ids);newWord()
}
function newWord(reset=true){
 shut();freeze();stage='new';
 if(reset){game.usedExtra=0;game.helped=false;game.revealed=guided()?[0]:[];game.assisted=false;game.misses=0}
 route=null;game.current=null;game.goal=null;
 nextPiece(true)
}
function nextPiece(first=false){
 const w=active().word;
 if(!guided()){
  // A partida livre não possui casas alvo, caminho sugerido ou posição de chegada.
  const draw=E.drawFree(game.board,w,game.shapes);
  if(draw.status==='top'){game.current=null;return finish(true)}
  Object.assign(game,{current:draw.start,kind:draw.kind,goal:null,path:null,dir:null,renewed:false,spare:0});
  renewed=false;
  if(document.hidden||game.cfg.level==='lento')return ready(document.hidden?'Retomar':'Iniciar queda');
  stage='fall';redraw();persist();schedule();return
 }
 if(!route?.steps?.length)route=E.plan(game.board,w,game.usedExtra,game.shapes);
 if(route.status==='top'){game.current=null;return finish(true)}
 if(route.status==='stuck'||route.status==='present'){
   stage='blocked';game.current=null;persist();stack();drawHeader();
   panel('Vamos abrir espaço?','<p>Não há um encaixe livre confirmado para esta pista. Você pode recomeçá-la com a grade vazia e manter os pontos e as dicas.</p>'+btn('redo','Repetir a pista')+btn('end','Encerrar partida','soft'));
   on('redo',()=>{game.board=E.empty();game.assisted=true;game.usedExtra=0;newWord(false)});on('end',()=>finish(false));return
 }
 step=route.steps[0];
 Object.assign(game,{current:step.start,goal:step.goal,path:route.path,dir:route.dir,spare:step.spare,kind:step.kind,renewed:false});
 renewed=false;stage='new';persist();
 if(first||document.hidden)return ready(first?'Começar':'Retomar');
 stage='fall';redraw();schedule()
}
function ready(text){
 stage='ready';redraw();$('ready').hidden=false;$('go').innerHTML=icon('play')+text;persist();
 requestAnimationFrame(()=>{if(guided()&&stage==='ready'&&$('definition').scrollHeight>$('definition').clientHeight+3)readClue()})
}
on('go',begin);
function begin(){
 if(stage!=='ready')return;
 shut();stage='fall';$('ready').hidden=true;updateControls();message();persist();schedule()
}
function currentTerm(){return game.training?lesson:active()}
function pos(el,id){el.style.setProperty('--x',id%8*100+'%');el.style.setProperty('--y',Math.floor(id/8)*100+'%')}
function piece(c,position,pivot=false){
 const el=document.createElement('div');el.className='cell'+(pivot?' pivot':'');pos(el,position);
 const face=document.createElement('i');face.className='t c'+c.k;face.textContent=c.l;el.append(face);return el
}
function stack(){
 $('stack').replaceChildren();game.board.forEach((c,i)=>{if(c){const el=piece(c,i);el.dataset.i=i;$('stack').append(el)}})
}
function slots(){
 const w=currentTerm().word;
 $('letters').innerHTML=[...w].map((l,j)=>{
  const ok=guided()&&game.board[game.path[j]]?.l===l;
  return '<i class="'+(ok?'match':game.revealed.includes(j)?'reveal':'')+'">'+(ok||game.revealed.includes(j)?l:'')+'</i>'
 }).join('');
 $('letters').setAttribute('aria-label',w.length+' letras. '+game.revealed.map(j=>(j+1)+'ª letra '+w[j]).join('. '));
 $('lane').replaceChildren();
 if(!guided())return;
 for(const [j,i] of game.path.entries()){
  if(game.board[i])continue;
  const el=document.createElement('div');el.className='cell slot'+(!j?' first':'')+(game.helped&&game.goal.some(c=>E.idx(c)===i)?' goal':'');
  el.innerHTML='<i></i>';pos(el,i);$('lane').append(el)
 }
}
function drawHeader(){
 const t=currentTerm(),training=game.training;
 $('stage').textContent=training?'Jogada guiada':levels[game.cfg.level]+(game.cfg.cumul?' · I a '+roman[game.cfg.unit]:' · '+roman[t.unit]);
 $('points').textContent=training?'Treino':game.score+' pts';
 $('total').textContent=training?'1 peça':'Pista '+(game.pos+1)+'/'+game.ids.length;
 $('topic').textContent=training?topic(game.cfg,t.unit):roman[t.unit]+' · '+topic(game.cfg,t.unit);
 $('size').innerHTML=t.word.length+' letras '+icon('read');
 $('definition').textContent=t.clue;
 $('prompt').setAttribute('aria-label',t.clue+' Ler a pista inteira e pausar.');
 $('hint').innerHTML=training?'Pular treino':icon('bulb')+'Dica · '+game.hints;
}
function redraw(){
 $('burst').replaceChildren();$('ready').hidden=true;
 $('field').style.removeProperty('--speed');drawHeader();stack();slots();drawPiece(true);updateControls();message()
}
function drawPiece(newPiece=false){
 const p=game.current;
 if(newPiece)$('moving').replaceChildren(...p.map((c,i)=>piece(c,E.idx(c),i===0&&p.length>1)));
 else p.forEach((c,i)=>pos($('moving').children[i],E.idx(c)));
 $('shadows').replaceChildren();
 if(guided())E.drop(game.board,p).forEach(c=>{
  const i=E.idx(c);if(p.some(q=>E.idx(q)===i))return;
  const el=piece(c,i);
  if(game.path.includes(i)&&currentTerm().word[game.path.indexOf(i)]===c.l)el.classList.add('fit');
  $('shadows').append(el)
 });
 $('field').setAttribute('aria-label','Grade 8 por 14. '+p.map(c=>c.l+' na coluna '+(c.x+1)+' e linha '+(c.y+1)).join('. ')+'.')
}
function updateControls(){
 const available=stage==='guide'||stage==='fall';
 for(const b of $$('#controls button'))b.disabled=!(available||(waiting()&&['left','turn','right'].includes(b.dataset.act)))||(b.dataset.act==='turn'&&game.current?.length<2);
 $('hint').disabled=game.training?!available:(!['ready','fall'].includes(stage)||!game.hints);
 $('pause').disabled=$('fp').disabled=!['ready','fall','guide'].includes(stage);
 $('prompt').disabled=$('pause').disabled;
}
function tell(msg){$('msg').innerHTML=msg}
function guideMessage(){
 const [o,a,b]=game.current;
 if(a.x===o.x&&a.y===o.y-1&&b.x===o.x+1){
  const dx=lessonCol-o.x;
  tell(dx?'<b>'+Math.abs(dx)+' '+(Math.abs(dx)===1?'toque':'toques')+' à '+(dx>0?'direita':'esquerda')+'.</b> Alinhe '+o.l+' e '+b.l+' com a base.':'<b>Toque em Encaixar.</b> Complete '+safe(lesson.word)+'.')
 }else tell('<b>Toque em Girar.</b> Deixe '+b.l+' à direita de '+o.l+'.')
}
function message(){
 if(game.training)return guideMessage();
 if(!guided()){
  const height=game.board.findIndex(Boolean),high=height>=0&&height<32;
  tell(high?'<b>Pilha alta!</b> Cuidado com o topo.':'<b>Encaixe livre</b> · Segure Acelerar para descer.');return
 }
 const v=game.dir==='V',key=v?'Vertical ↓':'Horizontal →';
 const help=game.helped?'Veja o contorno dourado.':v?'Monte de baixo para cima.':'Complete a faixa iluminada.';
 tell('<b>'+key+'</b> · '+(stage==='ready'?'Leia antes de começar.':help))
}
function hint(){
 if(game.training)return doneTutorial();
 if(!game.hints||!['fall','ready'].includes(stage))return;
 const w=active().word;
 const hidden=j=>!game.revealed.includes(j)&&(!guided()||game.board[game.path[j]]?.l!==w[j]);
 let options=[...w].map((_,j)=>j).filter(hidden);
 if(!options.length){tell('As letras restantes já estão indicadas.');return}
 const prev=stage;freeze();stage='dialog';
 const j=guided()?(options.find(n=>game.goal.some(c=>E.idx(c)===game.path[n]))??options[0]):options[0];
 game.hints--;game.helped=true;game.revealed.push(j);slots();drawHeader();persist();
 const back=()=>resume(prev);
 const text=guided()?'<p>Na faixa iluminada, conte '+(game.dir==='V'?'de cima para baixo.':'da esquerda para a direita.')+'</p>':'';
 panel(guided()?'Dica de encaixe':'Dica da palavra','<div class="detail"><span class="answer">'+(j+1)+'ª letra · '+w[j]+'</span>'+text+'</div><p>A pista vale 70 pontos com ajuda. Você ainda tem '+game.hints+' '+(game.hints===1?'dica':'dicas')+'.</p>'+btn('ok','Continuar'),back);
 on('ok',back)
}
on('hint',hint);
function stopTimer(){clearTimeout(clock);clock=null}
function freeze(){counter++;stopTimer();stopHold()}
function schedule(){
 if(stage!=='fall')return;
 stopTimer();
 lock=E.move(game.board,game.current,'down')===game.current;
 const id=++counter;
 clock=setTimeout(()=>{if(id!==counter||stage!=='fall')return;if(lock)place();else action('down')},lock?600:1500)
}
function action(a){
 if($('modal').open)return;
 if(waiting()&&['left','right','turn'].includes(a)){
  game.current=E.move(game.board,game.current,a);drawPiece();persist();return
 }
 if(!['fall','guide'].includes(stage))return;
 if(a==='drop')return place();
 const p=E.move(game.board,game.current,a);
 if(p===game.current){
  if(a!=='down'&&!(a==='turn'&&p.length===1))tell('<b>Sem espaço.</b> Tente mover ou girar a peça.');
  return
 }
 game.current=p;drawPiece();
 if(game.training)return guideMessage();
 const grounded=E.move(game.board,p,'down')===p;
 if(a==='down'||lock!==grounded)schedule();
 else if(lock&&!renewed){renewed=true;game.renewed=true;schedule()}
 message();persist()
}
function sparks(hits){
 if(prefers.matches)return;
 for(const id of hits)for(let i=0;i<5;i++){
  const el=document.createElement('i');
  el.style.cssText='left:'+((id%8+.5)*12.5)+'%;top:'+((Math.floor(id/8)+.5)*100/14)+'%;--u:'+(Math.random()*26-13)+'cqw;--v:'+(-5-Math.random()*22)+'cqw;background:'+['#63f6d5','#ffd16b','#afbdff'][i%3];
  $('burst').append(el)
 }
}
async function place(){
 if(stage!=='fall'&&stage!=='guide')return;
 freeze();stage='placing';updateControls();const session=game;
 const p=E.drop(game.board,game.current);game.current=p;
 $('field').style.setProperty('--speed','175ms');drawPiece();
 await wait(185);if(game!==session)return;
 game.board=E.put(game.board,p);
 $('moving').replaceChildren();$('shadows').replaceChildren();stack();
 const answer=currentTerm(),hits=E.match(game.board,answer.word);
 if(game.training&&!hits.length){
  panel('Experimente de novo','<p>Gire a peça uma vez. Alinhe as duas letras finais com a faixa e toque em Encaixar.</p>'+btn('redo','Tentar de novo')+btn('skip','Pular treino','soft'));
  on('redo',tutorial);on('skip',doneTutorial);return
 }
 if(hits.length){
  tell('<b>'+safe(answer.term)+'</b> · Palavra completa!');
  $('lane').replaceChildren();$('letters').innerHTML=[...answer.word].map(l=>'<i class="match">'+l+'</i>').join('');
  for(const tile of $('stack').children)if(hits.includes(+tile.dataset.i))tile.classList.add('clearing');
  sparks(hits);await wait(560);if(game!==session)return;
  const compact=E.clear(game.board,hits);
  const map=new Map(compact.falls);
  for(const tile of [...$('stack').children]){const i=map.get(+tile.dataset.i);if(i==null)tile.remove();else pos(tile,i)}
  game.board=compact.out;await wait(210);if(game!==session)return;
  if(game.training){
   panel('Você formou '+lesson.word,'<p>As letras da resposta saíram e o bloco restante caiu para a base. Na partida, cada definição é uma nova palavra. As cores servem para acompanhar o movimento.</p>'+btn('ok','Iniciar partida'));on('ok',doneTutorial);return
  }
  score(answer);return
 }
 game.shapes.push(game.kind);game.shapes=game.shapes.slice(-4);
 if(!guided()){
  game.current=null;
  if(game.board.slice(0,E.W).some(Boolean))return finish(true);
  return nextPiece()
 }
 const exact=E.stamp(p)===E.stamp(game.goal);
 game.usedExtra+=game.spare||0;game.current=null;
 if(exact&&route.steps?.length)route.steps.shift();
 else {game.misses++;route=null}
 nextPiece()
}
function score(t){
 const points=game.helped?70:100;
 game.score+=points;game.history.push({id:t.id,points,helped:game.helped,assisted:game.assisted,round:game.round});
 const rec=read(recKey(game.cfg),{});rec[t.id]={seen:(rec[t.id]?.seen||0)+1,review:game.helped||game.assisted};save(recKey(game.cfg),rec);
 game.pos++;game.current=null;game.goal=null;game.path=[];game.usedExtra=0;game.assisted=false;game.helped=false;game.revealed=[0];stage='won';persist();
 const last=game.pos===game.ids.length;
 if(!guided()){
  if(game.board.slice(0,E.W).some(Boolean))return finish(true);
  const notice=$('reward');
  notice.textContent=t.term+'  +'+points;notice.hidden=false;
  const session=game;stage='celebrate';
  setTimeout(()=>{
   if(session!==game||stage!=='celebrate')return;
   notice.hidden=true;
   if(last)newCycle();else newWord()
  },prefers.matches?20:880);
  return
 }
 const proceed=()=>last?results(true):newWord();
 panel('+'+points+' pontos','<div class="detail"><div class="answer">'+safe(t.term)+'</div><p>'+safe(t.clue)+'</p></div><p class="small">'+game.score+' pontos na partida · '+game.pos+' de '+game.ids.length+' termos neste ciclo</p>'+btn('next',last?'Ver resumo do ciclo':'Próxima pista')+btn('menu','Salvar e sair','soft'));
 on('next',proceed);on('menu',lobby)
}
function finish(top=false){
 freeze();game.finished=true;save(slot(game.cfg),null);results(false,top)
}
function results(cycleOver,top=false){
 stage='result';$('ready').hidden=true;$('reward').hidden=true;
 const all=game.history.filter(t=>!cycleOver||t.round===game.round),assisted=all.filter(t=>t.helped||t.assisted).length,remaining=game.ids.slice(game.pos);
 function summary(id,value){
  const t=pool.find(q=>q.id===id);if(!t)return '';
  return '<details><summary>'+safe(t.term)+'<span>'+value+'</span></summary><p>'+safe(t.clue)+'</p></details>'
 }
 const partial=remaining.map(id=>summary(id,'Pendente')).join('');
 panel(top?'Fim de partida · Pilha no topo':cycleOver?'Ciclo '+game.round+' concluído':'Fim da partida',
 '<div class="scoreline">'+game.score+' pontos</div><p>'+ (all.length-assisted)+' sem ajuda · '+assisted+' com ajuda'+(remaining.length?' · '+remaining.length+' pendentes':'')+'</p><p class="small">Toque nos termos para rever as definições.</p><div>'+all.map(item=>summary(item.id,(item.helped||item.assisted?'Com ajuda · ':'')+item.points+' pts')).join('')+partial+'</div>'+
 (cycleOver?btn('more','Continuar · '+game.hints+' dicas')+btn('end','Encerrar partida','soft'):btn('restart','Jogar novamente')+btn('home','Voltar ao início','soft')));
 on('more',newCycle);on('end',()=>finish(false));on('home',lobby);on('restart',()=>start({...game.cfg}))
}
function resume(prev){
 shut();stage=prev;updateControls();message();
 if(stage==='fall')schedule()
}
function readClue(){
 if(!['ready','fall','guide'].includes(stage))return;
 const prev=stage;freeze();stage='dialog';
 const t=currentTerm(),back=()=>resume(prev);
 panel(t.word.length+' letras'+(guided()?' · '+(game.dir==='V'?'Vertical':'Horizontal'):''),
 '<div class="detail"><p>'+safe(t.clue)+'</p>'+(guided()?'<b>Começa com '+t.word[0]+'.</b>':'')+'</div><p class="small">A peça fica parada durante a leitura.</p>'+btn('ok',prev==='ready'&&guided()?'Começar':'Continuar'),back);
 on('ok',()=>{back();if(prev==='ready'&&guided())begin()})
}
on('prompt',readClue);
function instructions(){
 if(!['menu','guide','ready','fall','dialog'].includes(stage))return;
 const back=stage==='menu'?shut:stage==='dialog'?()=>pause(phaseBeforePause):(()=>{const from=stage;freeze();stage='dialog';return ()=>resume(from)})();
 const rules=game?[game.cfg.level]:['treino','lento','facil'];
 panel('Como jogar',rules.map(k=>'<div class="detail"><b>'+levels[k]+'</b><p>'+info[k]+'</p></div>').join('')+
 '<p>Descubra o termo pela definição. Forme a resposta da esquerda para a direita ou de cima para baixo, sem acentos, espaços ou hífens.</p>'+
 '<p>Girar mantém as letras em pé. Segure Acelerar para ganhar velocidade. Encaixar fixa a peça imediatamente.</p>'+
 '<p>Somente a palavra da pista desaparece. As sobras ficam na pilha. Quando os blocos chegam ao topo ou fecham a entrada, a partida termina.</p>'+
 '<p>Toque na definição para ler com a queda pausada. Cada palavra vale 100 pontos ou 70 com dica. Você tem cinco dicas por partida.</p>'+
 '<p class="small">Unidade Atual usa o glossário aberto. O Desafio Cumulativo inclui também todas as unidades anteriores. Use as setas, espaço para soltar ou encaixar e P para pausar.</p>'+btn('ok','Entendi'),back);on('ok',back)
}
on('about',instructions);
function pause(prev=stage){
 if(!['guide','ready','fall'].includes(prev))return;
 phaseBeforePause=prev;freeze();persist();stage='dialog';
 const back=()=>resume(prev);
 panel('Partida pausada','<p>'+(game.training?'Jogada guiada':courseLabel[game.cfg.course]+' · '+levels[game.cfg.level]+' · '+(game.cfg.cumul?'Desafio Cumulativo · I a '+roman[game.cfg.unit]:'Unidade Atual · '+roman[game.cfg.unit]))+'</p>'+
 '<p class="small">'+(game.training?'Complete a palavra ou pule o treino.':game.score+' pontos · Ciclo '+game.round+' · '+game.hints+' dicas disponíveis')+'</p>'+
 btn('ok',icon('play')+'Continuar')+btn('info','Como jogar','soft')+
 (game.training?btn('redo','Reiniciar treino','soft'):btn('end','Encerrar e revisar','soft'))+
 btn('leave',game.training?'Voltar ao início':persistent?'Salvar e sair':'Guardar nesta aba e sair','soft'),back);
 on('ok',back);on('info',instructions);on('redo',tutorial);on('leave',lobby);on('end',()=>finish(false))
}
on('pause',()=>pause());
function resize(){
 const host=matchMedia('(min-aspect-ratio:1/1), (min-width:810px) and (min-aspect-ratio:4/5)').matches?$('arena'):$('playfield');
 if(focusBox.parentNode!==host)host.append(focusBox);

}
const focusBox=document.createElement('div');focusBox.id='exitfocus';focusBox.hidden=true;
focusBox.innerHTML='<button class="icon" id="fit" aria-label="Sair da tela cheia">'+icon('fit')+'</button><button class="icon" id="fp" aria-label="Pausar partida">'+icon('pause')+'</button>';
$('arena').append(focusBox);
function setFocus(flag){
 document.body.classList.toggle('focus',flag);focusBox.hidden=!flag;resize();requestAnimationFrame(resize)
}
async function full(){
 const open=document.body.classList.contains('focus')||document.fullscreenElement||document.webkitFullscreenElement;
 if(open){
  setFocus(false);try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}
 }else{
  if(game)setFocus(true);
  const root=document.documentElement;
  try{await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)}
  catch{if(!game){panel('Tela cheia','<p>Durante a partida, toque nos quatro cantos para ampliar a grade e recolher o cabeçalho.</p>'+btn('ok','Entendi'),shut);on('ok',shut)}}
 }
}
on('fit',full);on('fp',()=>pause());on('fullscreen',full);
function changeFull(){
 const yes=!!(document.fullscreenElement||document.webkitFullscreenElement);
 if(!yes)setFocus(false);
 $('fullscreen').innerHTML=icon(yes?'fit':'full');
 $('fullscreen').setAttribute('aria-label',yes?'Sair da tela cheia':'Tela cheia');resize()
}
document.addEventListener('fullscreenchange',changeFull);document.addEventListener('webkitfullscreenchange',changeFull);
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
new ResizeObserver(resize).observe($('playfield'));
let hold=0,repeat=0,held=null;
function stopHold(){clearTimeout(hold);clearInterval(repeat);held=null}
for(const b of $$('#controls button')){
 const a=b.dataset.act;
 b.addEventListener('pointerdown',e=>{
  if(e.button!==0||b.disabled)return;
  e.preventDefault();stopHold();held=e.pointerId;
  try{b.setPointerCapture(e.pointerId)}catch{}
  action(a);
  if(held!==null&&['left','right','down'].includes(a))hold=setTimeout(()=>{repeat=setInterval(()=>action(a),a==='down'?83:133)},260)
 });
 for(const event of ['lostpointercapture','pointerup','pointercancel'])b.addEventListener(event,e=>{if(e.pointerId===held)stopHold()});
 b.onclick=e=>{if(!e.detail)action(a)};
 b.oncontextmenu=e=>e.preventDefault()
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!game||e.target.tagName==='INPUT')return;
 const k=e.key.toLowerCase();
 if($('modal').open){if(k==='p'&&!e.repeat&&$('leave')&&goBack){e.preventDefault();goBack()}return}
 if(k==='p'||k==='escape'){e.preventDefault();if(!e.repeat)pause();return}
 const a=({arrowleft:'left',arrowright:'right',arrowup:'turn',arrowdown:'down',' ':'drop'})[k];
 if(!a)return;e.preventDefault();if(e.repeat&&['drop','turn'].includes(a))return;
 if(stage==='ready'&&k===' ')begin();else action(a)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',()=>{if(game&&!['placing','result'].includes(stage))persist()});
window.addEventListener('blur',()=>{stopHold();if(stage==='fall')pause()});
lobby();
if(cursos.length===3&&!cursos.includes(anterior)){
 panel('Escolha seu curso',cursos.map(k=>btn('curso-'+k,courseLabel[k],'soft')).join(''));
 cursos.forEach(k=>on('curso-'+k,()=>escolherCurso(k)))
}
})();
