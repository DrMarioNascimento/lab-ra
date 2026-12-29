function geoCtx(pace=ex.geo?.pace){
 const j=derivaRota.plan(stops.length), km=ex.geo?.m??0;
 const c=lerCamelo(ex.camelo,ex), tired=ex.gente.reduce((a,p)=>a+(1-p.energia/30),0)/ex.gente.length;
 return {j,km,chosen:derivaRota.pace(pace),effective:derivaRota.effective(pace,{terrain:route,load:Math.max(0,c.carga-c.limite),tired})};
}
const kmFmt=m=>nfmt(m/1000,m%1000===0?0:1);
function mudarRitmo(v){
 if(!ex.geo||!acaoComando()||!['partida','transito'].includes(phase))return;
 ex.geo.pace=derivaRota.pace(ex.geo.pace+v*.5);
 prep.ritmo=ex.geo.pace<=4?'com-pausas':'constante';
 if(mode==='Solo'&&phase==='transito')logDecisaoBalanco('Ajustou o ritmo para '+nfmt(ex.geo.pace,1)+' km/h');
 render();
}
function seletorRitmo(){
 if(!ex.geo)return '';
 const {chosen,effective}=geoCtx(), halted=!!geoPernoitePendente();
 return '<section class="card geo-pace" aria-label="Ritmo da caravana"><div class="eyebrow">Ritmo escolhido</div><div class="geo-pace-buttons"><button type="button" aria-label="Diminuir ritmo" onclick="mudarRitmo(-1)" '+(chosen<=derivaRota.min?'disabled':'')+'>−</button><strong>'+nfmt(chosen,1)+' <small>km/h</small></strong><button type="button" aria-label="Aumentar ritmo" onclick="mudarRitmo(1)" '+(chosen>=derivaRota.max?'disabled':'')+'>+</button></div><p>Ritmo da caravana: <b>'+(halted?'0':nfmt(effective,1))+' km/h</b> <small>· '+(halted?'parada para pernoite':'estimado neste terreno')+'</small></p></section>';
}
function geoPainel(){
 if(!ex.geo||phase==='entrada')return '';
 const {j,km}=geoCtx(),at=j.marks.findIndex(m=>m>km);
 const nextRest=j.rest.find(m=>m>km&&!ex.geo.rest.includes(m));
 const checkpoint=at===-1?null:Math.min(j.marks[at],nextRest??j.total);
 const day=derivaRota.day(ex.min), clock=horaJornada();
 const target=geoPernoitePendente()?'Pernoite neste ponto':checkpoint===null?'Chegada':kmFmt(checkpoint-km)+' km até '+(j.marks.includes(checkpoint)?title(stops[j.marks.indexOf(checkpoint)]):'o acampamento');
 const markers=[...new Set([...j.marks,...j.rest])].filter(m=>m>0&&m<j.total).map(m=>'<i style="left:'+m/1000+'%" class="'+(j.marks.includes(m)?'oasis-mark':'camp-mark')+'"></i>').join('');
 return '<section class="geo-gps" aria-label="Progresso da travessia"><div class="geo-line"><span>Dia '+day+' · '+clock+'</span><strong>'+kmFmt(km)+' <small>/ 100 km</small></strong></div><div class="geo-bar" role="progressbar" aria-label="Distância percorrida" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(km/1000*10)/10+'"><span style="width:'+km/1000+'%"></span>'+markers+'</div><p>'+target+'</p></section>';
}
function geoMapa(){
 const j=derivaRota.plan(stops.length);
 return '<ol class="geo-legs">'+j.legs.map((d,i)=>{
  const middle=j.rest.find(x=>x>j.marks[i]&&x<j.marks[i+1]);
  return '<li><div><b>'+title(stops[i])+'</b><span> → '+title(stops[i+1])+'</span></div><strong>'+kmFmt(d)+' km</strong>'+(middle?'<small>Acampamento no km '+kmFmt(middle)+' do percurso.</small>':'')+'</li>';
 }).join('')+'</ol><p class="quiet">Distâncias didáticas · mapa sem escala. A rota alternativa de cada trecho chega ao mesmo ponto.</p>';
}
function geoPernoitePendente(){
 if(!ex.geo)return 0;
 return derivaRota.plan(stops.length).rest.find(m=>m===ex.geo.m&&!ex.geo.rest.includes(m))||0;
}
function dormirNaRota(){
 const checkpoint=geoPernoitePendente();
 if(!checkpoint||!acaoComando()||temOrdens())return;
 const before=ex.min, wake=derivaRota.nextDay(before), hours=(wake-before)/60;
 ex.geo.rest.push(checkpoint);ex.min=wake;if(ex.geo.balanco)ex.geo.balanco.pernoite+=wake-before;
 const descanso=Math.min(1,hours/8), fogoFrio=ex.parada?.fogo&&route!=='mata'&&hours>=2;
 for(const p of ex.gente){
  p.energia=clamp(p.energia+(7+(fogoFrio?1:0))*descanso,0,30);
  p.calor=clamp(p.calor-10*descanso,0,40);
  p.agua=clamp(p.agua-.24*hours);
  p.comida=clamp(p.comida-.33*hours);
  p.acao='repouso';p.suor=0;p.evaporado=0;
 }
 ex.camelo.calor=clamp(ex.camelo.calor-12*descanso,0,35);
 ex.camelo.desgaste=clamp(ex.camelo.desgaste-9*descanso);
 ex.camelo.agua=clamp(ex.camelo.agua-.18*hours);
 registrarLeituraBalanco('Pernoite');
 anotarSolo('Pernoite no km '+kmFmt(checkpoint)+'. Foram '+(wake-before)+' min sem avançar. Água e ração dos estoques não foram repostas.'+(fogoFrio?' A fogueira reduziu o custo da noite fria neste cenário.':''));
 if(phase==='transito')pMedida=medidas().concat(lerCamelo(ex.camelo,ex));
 render();
}
function geoDormirControle(){
 if(!geoPernoitePendente())return '';
 return (phase==='transito'&&mode==='Solo'?painelOrdens():'')+'<section class="card geo-camp"><h3>'+((phase==='transito')?'Acampamento na estrada':'Pernoite no oásis')+'</h3><p>Escolha quanto tempo gastar nas tarefas antes de dormir. O pernoite recupera parte da capacidade de esforço, mas não repõe água, ração ou distância.</p>'+(temOrdens()?'<button disabled class="full">Conclua ou cancele as tarefas antes de pernoitar</button>':b('Pernoitar até 07h30','dormirNaRota()','gold full'))+'</section>';
}
function geoProximaMarcha(km){
 const trecho=derivaRota.next(km,stops.length,stop,CAMINHOS[route].tempo);
 if(!trecho)return null;
 const d=trecho.to-trecho.from;
 return {...trecho,to:trecho.from+Math.ceil(d/Math.ceil(d/8000))};
}
function geoAcoesMarcha(){
 const {km}=geoCtx(),next=geoProximaMarcha(km);
 const label=next?'Marchar '+kmFmt(next.to-next.from)+' km':'Avançar';
 return '<section class="card monitor"><h3>Decisão da equipe</h3>'+
  (decisaoPendente?'<button disabled>Resolva a decisão acima</button>':b(label,'step()','gold full'))+
  escolha('Local da pausa','uiAbrigo=this.value;render()',[['aberto','No local'],...(soma(ex).lona?[['montada','Montar lona']]:[])],uiAbrigo)+
  '<div class="point-count">'+[1,2,3].map(n=>b('Pausar '+n*30+' min','rest('+n+')')).join('')+'</div><small>O relógio avança durante a pausa. A distância fica parada.</small></section>';
}
