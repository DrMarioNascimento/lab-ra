import * as M from './sinapse.m.js'
import {inicia,$} from './kit.js'
import {T,V,PI,P,J,esf,cx,cil,mat,cor,malha,tubo,afina,placa,luz,base,faiscas,lote} from './k3.js'
import {corredor} from './corredor.js'
import {floresta} from './floresta.js'
import a_redonda from './arvores/redonda.webp'
import a_copada from './arvores/copada.webp'
import a_ipe from './arvores/ipe.webp'
import a_dourada from './arvores/dourada.webp'
import a_macieira from './arvores/macieira.webp'
import a_cubos from './arvores/cubos.webp'
import {lim} from './comum.js'
import DADOS from './corredor.glb'
const VER='#ffb02e',INI='#38b6ff'
async function cena(cv,A){const k=base(cv,{sombra:true}),r=k.r;r.autoClear=false
 // ---- pista ----
 const pi=k.cena('#8fd0f5',.45),cp=new T.PerspectiveCamera(34,1.6,.1,80);luz(pi,{sombra:7,pos:[-3,7,5],sol:2.6});pi.fog=new T.Fog('#8fd0f5',16,40)
 const chao=malha(new T.PlaneGeometry(80,9).rotateX(-PI/2),cor('#d9603f',{roughness:.85}));chao.receiveShadow=true;chao.castShadow=false;pi.add(chao);const gr=malha(new T.PlaneGeometry(120,50).rotateX(-PI/2),cor('#58b04a',{roughness:.95}));gr.position.y=-.03;gr.castShadow=false;pi.add(gr)
 for(const z of[-3.6,-1.4,1.4,3.6]){const l=new T.Mesh(new T.PlaneGeometry(80,.09).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#fff'}));l.position.set(0,.012,z);pi.add(l)}
 const arq=lote(pi,J([P(cx(5.6,2.2,2.4,.2),'#e8edf7',0,1.1),P(cx(5.6,.3,2.6,.1),'#7a4fd0',0,2.35),...Array.from({length:14},(_,i)=>P(esf(.24,10,8),['#ffb02e','#ff5b6e','#38b6ff','#fff'][i%4],-2.4+(i%7)*.8,1.0+(i>6?.75:0),1.3))]),mat(),10,true),arv=floresta(pi,8,[a_redonda,a_copada,a_ipe,a_dourada,a_macieira,a_cubos])
 const cz=await corredor(DADOS);pi.add(cz.g)
 const barG=J([P(cx(.1,.95,.1),'#f4f6fb',0,.48,-.62),P(cx(.1,.95,.1),'#f4f6fb',0,.48,.62),P(cx(.12,.24,1.5),'#ffd23e',0,.9),P(cx(.13,.24,.3),'#22284f',0,.9,-.3),P(cx(.13,.24,.3),'#22284f',0,.9,.4),P(cx(.5,.07,.12),'#8c95b8',.1,.03,-.62),P(cx(.5,.07,.12),'#8c95b8',.1,.03,.62)]),altG=J([P(cil(.07,.08,2.75),'#f4f6fb',0,1.37,-.95),P(cil(.07,.08,2.75),'#f4f6fb',0,1.37,.95),P(cx(.2,.62,2.1),'#ff4b5c',0,2.42),P(cx(.22,.18,2.12),'#fff',0,2.42)]),mo=mat();let ob=[]
 const zona=new T.Mesh(new T.PlaneGeometry(1,2.5).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#19f07a',transparent:true,opacity:.7,depthWrite:false,toneMapped:false,fog:false}));zona.position.y=.045;zona.renderOrder=3;pi.add(zona);const lz=placa('PULE AQUI',{fundo:'#0d7a3c',w:300});lz.tam(.42);pi.add(lz);const nao=placa('NÃO PULE',{fundo:'#c21f35',w:300});nao.tam(.46);pi.add(nao)
 // ---- neurônio ----
 const ne=k.cena('#170f3d',.55),cn=new T.PerspectiveCamera(30,1,.1,60);luz(ne,{ceu:'#c9b8ff',chao:'#3a1a66',h:.9,sol:2.2,pos:[-3,5,7]});const lk=new T.PointLight('#ffd27a',0,9);lk.position.set(0,-1.5,2);ne.add(lk)
 const X=q=>(q.x-.5)*4.5,Y=q=>(.5-q.y)*5.2,SO=V(0,-1.75,0),mn=cor('#9b6bdc',{roughness:.35,emissive:'#5a2fa0',emissiveIntensity:.35}),corpo=malha(esf(.62,32,24),mn);corpo.position.copy(SO);corpo.scale.set(1.08,.95,.85);const nuc=malha(esf(.27),cor('#ff9fd0',{emissive:'#c2418a',emissiveIntensity:.5}));nuc.position.copy(SO).add(V(0,.05,.42));ne.add(corpo,nuc)
 const ax=afina([SO,V(0,-2.5,0),V(.05,-3.6,0)],.3,.17,mn);ne.add(ax);const cone=malha(new T.TorusGeometry(.24,.07,10,26).rotateX(PI/2),cor('#ffd23e',{emissive:'#ff9d00',emissiveIntensity:.7}));cone.position.set(0,-2.5,0);ne.add(cone)
 const fundo=lote(ne,esf(1,8,6),new T.MeshBasicMaterial({color:'#4b3790',transparent:true,opacity:.35}),40);fundo.ini();for(let i=0;i<40;i++)fundo.poe(V((Math.sin(i*91)*.5)*8,(Math.sin(i*37)*.5)*9,-3-Math.abs(Math.sin(i*7))*3),.05+Math.abs(Math.sin(i*13))*.16);fundo.fim()
 let gs=null,sin=[],S0=null
 function monta(s){S0=s;if(gs)ne.remove(gs);gs=new T.Group;ne.add(gs);sin=s.sin.map(q=>{const e=q.a>0,C=e?VER:INI,fim=V(X(q),Y(q)-.24,0),L=Math.hypot(fim.x-SO.x,fim.y-SO.y),mid=SO.clone().lerp(fim,.5).add(V(fim.x*.18+(e?0:-fim.x*.1),.1*L,Math.sin(q.i*3)*.3)),dm=mn.clone(),d=afina([SO.clone().add(V(fim.x*.12,.2,0)),mid,fim],.2,.085,dm);gs.add(d);for(let j=0;j<4;j++){const p=d.curva.getPointAt(.35+j*.15),l=j%2?1:-1;gs.add(afina([p,p.clone().add(V(l*.22,.16,.05)),p.clone().add(V(l*.34,.38,.12))],.055,.02,mn,8,6))}
   const b=new T.Group,bola=malha(esf(.31,26,20),new T.MeshPhysicalMaterial({color:C,roughness:.25,clearcoat:.8,emissive:C,emissiveIntensity:.25}));bola.scale.y=.86;b.add(bola);const a=afina([V(0,.1),V(Math.sign(X(q)||1)*.5,.7,-.3),V(Math.sign(X(q)||1)*(e?1.1:2),e?2.2:1,-.9)],.12,.09,cor(e?'#c9781a':'#1d6ea8'));b.add(a);const pl=placa(e?'+':'−',{fundo:null,w:64,tam:62});pl.tam(.46);pl.position.set(0,0,.5);b.add(pl)
   const vs=Array.from({length:s.F.ves},(_,i)=>{const v=malha(esf(.07,10,8),cor('#fffbe0',{emissive:'#fff2a8',emissiveIntensity:.8}));const an=(i-(s.F.ves-1)/2)*.62;v.position.set(Math.sin(an)*.44,.1+Math.cos(an)*.34,.22);b.add(v);return v});gs.add(b);return{q,d,dm,b,bola,vs,fim}})
  for(const o of ob)pi.remove(o.g);ob=s.obst.map(o=>{const g=new T.Group;g.add(malha(o.alta?altG:barG,mo));pi.add(g);return{o,g}})}
 const bolas=lote(ne,esf(1,12,9),new T.MeshBasicMaterial({color:'#fff'}),40),halo=lote(ne,esf(1,12,9),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.28,depthWrite:false}),40),fn=faiscas(ne,200),fp=faiscas(pi,90),tiros=lote(ne,new T.CapsuleGeometry(.045,.5,4,8),new T.MeshBasicMaterial({color:'#fff3a0'}),12);let tr=[],pas=[],flash=0,cho=0
 const oc=$('extra');oc.innerHTML='<div id="osc"><canvas></canvas></div>';const o2=oc.querySelector('canvas'),g=o2.getContext('2d')
 let bp={x:0,y:0,w:390,h:250},bn={x:0,y:310,w:390,h:350}
 k.aoTam=(w,h)=>{const a=Math.round(h*.38);bp={x:0,y:0,w,h:a+20};bn={x:0,y:a+60,w,h:h-a-60-46};cp.aspect=bp.w/bp.h;cp.updateProjectionMatrix();cn.aspect=bn.w/bn.h;const alt=5.15,z=Math.max(alt/2/Math.tan(cn.fov*PI/360),5.1/2/Math.tan(cn.fov*PI/360)/cn.aspect);cn.position.set(0,-.3,z);cn.lookAt(0,-.3,0);cn.updateProjectionMatrix();const d=devicePixelRatio||1;o2.width=o2.clientWidth*d;o2.height=o2.clientHeight*d}
 function osc(s){const w=o2.width,h=o2.height,d=w/o2.clientWidth;g.clearRect(0,0,w,h);const y=v=>Math.max(5*d,h-(v+84)/44*h),yL=y(-55);g.font=`700 ${12*d}px "Baloo 2",sans-serif`;g.strokeStyle='#ffd23e';g.setLineDash([6*d,5*d]);g.lineWidth=1.6*d;g.beginPath();g.moveTo(0,yL);g.lineTo(w,yL);g.stroke();g.setLineDash([]);g.fillStyle='#ffd23e';g.fillText('limiar −55 mV',8*d,yL-4*d);g.fillStyle='#a99be0';g.fillText('repouso −70 mV',8*d,y(-70)+14*d)
  const H=s.hist;if(H.length>1){g.lineWidth=2.6*d;g.lineJoin='round';g.strokeStyle='#5dffb0';g.beginPath();H.forEach(([v],i)=>{const x=w*.8-(H.length-1-i)*w*.8/170;i?g.lineTo(x,y(v)):g.moveTo(x,y(v))});g.stroke();const v=H.at(-1)[0];g.fillStyle='#fff';g.beginPath();g.arc(w*.8,y(v),4.5*d,0,7);g.fill()}
  g.textAlign='right';g.fillStyle='#fff';g.font=`800 ${17*d}px "Baloo 2",sans-serif`;g.fillText(Math.round(M.V(s))+' mV',w-8*d,h*.5+6*d);g.textAlign='left'}
 return{k,zera(){tr=[];pas=[];fn.zera();fp.zera()},
  alvo(s,x,y){let m=null,md=64;for(const n of sin){const[a,b]=k.tela(n.b.position,cn,bn),d=Math.hypot(a-x,b-y);if(d<md){md=d;m=n.q}}return m},ponto:(x,y)=>{const q=k.raio(x,y,cn,bn),t=-q.origin.z/q.direction.z;return q.at(t,V(0,0))},px:q=>k.tela(sin[q.i].b.position,cn,bn),pxP:()=>k.tela(V(.2,2.1,0),cp,bp),
  tiro(p,c){const l=p.x<0?-1:1;tr.push({a:V(l*2.2,-3.1,1.2),b:p.clone(),t:0});fn.solta(p,[c,'#fff'],{n:9,v:1.5,q:.045})},pa(){pas.push(0);flash=1},cho(){cho=.4;fp.solta(V(.2,1,0),['#ffd23e','#fff'],{n:16,v:3,q:.07,g:6})},festa(){fp.solta(V(.2,2,0),['#3dff8a','#ffd23e','#fff'],{n:14,v:3,q:.06,g:5})},
  desenha(s,dt,on){if(S0!==s)monta(s);const F=s.F;
   // pista
   const vx=F.vel*.5,corre=on&&s.est==='corre';const a=s.salto,y=a>=0?4*1.0*a*(1-a):0;cz.g.position.set(0,y*.98,0);cz.g.rotation.z=s.tombo>0?-Math.sin(Math.min(1,s.tombo)*PI)*.42:0;cz.anda(corre?dt:0,s.tombo>0?.7:1.25,a);cho=Math.max(0,cho-dt)
   const prox=s.obst[s.ob];for(const{o,g}of ob){const x=(o.t-s.t)*vx;g.position.x=x;g.visible=x>-6&&x<16;g.rotation.z=o.ok===false&&!o.alta?-1.35:0}
   zona.visible=lz.visible=!!prox&&!prox.alta;nao.visible=!!prox&&prox.alta;if(prox){if(prox.alta)nao.position.set((prox.t-s.t)*vx+.1,.35,1.7);else{const[t0,t1]=M.janela(prox),d=(t0+t1)/2-s.t,dentro=s.t>=t0&&s.t<=t1;zona.scale.x=(t1-t0)*vx;zona.position.x=d*vx+.1;zona.material.opacity=dentro?1:.72;lz.position.set(d*vx+.1,.35,1.7)}}
   const bs=(s.t*vx)%9;arq.ini();for(let i=0;i<7;i++)arq.poe(V(-14+i*9-bs,0,-7.6),1);arq.fim();arv.ini();const b2=(s.t*vx)%5;for(let i=0;i<9;i++){const n=Math.floor(s.t*vx/5)+i;arv.poe(n,-13+i*5-b2,0,-5.1,2.15+(n%4)*.12)};arv.fim();fp.anda(dt)
   const tr1=cho*.16;cp.position.set(2.55+(Math.random()-.5)*tr1,2.35,8.6);cp.lookAt(2.55,1.18,0)
   // neurônio
   const n01=lim(s.u/M.LIM,0,1);flash=Math.max(0,flash-dt*2.6);mn.emissive.set('#5a2fa0').lerp(new T.Color('#ff9d00'),n01*.75).lerp(new T.Color('#fff'),flash*.8);mn.emissiveIntensity=.35+n01*.7+flash*1.6;lk.intensity=n01*8+flash*40;corpo.scale.setScalar(1).multiply(V(1.08+flash*.12,.95+flash*.12,.85));cone.scale.setScalar(1+n01*.18+flash*.5)
   for(const n of sin){const[qx,qy]=M.onde(s,n.q);n.b.position.set((qx-.5)*4.5,(.5-qy)*5.2+.06,.05);const v=n.q.ves>0;n.bola.material.emissiveIntensity=v?.3+n.q.b*1.8:.02;n.bola.material.opacity=1;n.bola.scale.set(1+n.q.b*.3,.86+n.q.b*.3,1+n.q.b*.3);n.vs.forEach((e,i)=>e.visible=i<n.q.ves);n.dm.emissiveIntensity=mn.emissiveIntensity*.8}
   bolas.ini();halo.ini();for(const v of s.viaja){if(v.p<0)continue;const n=sin[v.i],p=n.d.curva.getPointAt(lim(1-v.p,0,1)),e=.115*(1.25-v.p*.45),c=v.ru?'#ff4b5c':v.a>0?'#ffd23e':'#6fd0ff';p.z+=.18;bolas.poe(p,e,null,v.ru?'#ffd0d0':'#fffbe0');halo.poe(p,e*2.1,null,c)}
   pas=pas.map(p=>p+dt*2.2).filter(p=>p<1);for(const p of pas){const q=ax.curva.getPointAt(p);q.z+=.2;bolas.poe(q,.2,null,'#fff');halo.poe(q,.42,null,'#5dffb0')}bolas.fim();halo.fim()
   tr=tr.filter(q=>(q.t+=dt*9)<1);tiros.ini();for(const q of tr){const p=q.a.clone().lerp(q.b,q.t),d=q.b.clone().sub(q.a);tiros.poe(p,1,[0,0,Math.atan2(d.y,d.x)-PI/2])}tiros.fim();fn.anda(dt)
   r.setScissorTest(false);r.setClearColor('#170f3d');r.clear();k.recorte(pi,cp,bp);k.recorte(ne,cn,bn);osc(s)}}}
inicia({id:'sinapse',nome:'Fogo cruzado',descreve:'Pista com corredor em cima e neurônio embaixo',M,cena,botao:'Assumir o comando',premio:s=>s.fase<3?'Você ganhou uma chance.':'Mais 40 pontos.',meta:'chegar ao fim da pista com pelo menos uma chance.',
 papel:'Nesta atividade você comanda o neurônio que faz o atleta saltar. Atire nas sinapses para passar do <b>limiar</b> na hora certa.',
 ajuda:f=>f===1?[[VER,'+','Sinapse que excita','Cada tiro aproxima do limiar'],['#22a35a','✓','Faixa verde na pista','É ali que o salto tem de sair'],['#7a4fd0','3','Um tiro só não basta','Atire rápido: os efeitos se somam']]:f===2?[[VER,'+','Cada sinapse tem um tiro','Junte sinapses diferentes'],['#b0186b','↕','Longe demora mais','Atire antes nas de cima'],['#22a35a','✓','Tudo tem de chegar junto','A soma vale no começo do axônio. Quatro sinapses juntas valem mais']]:[[INI,'−','Sinapse que inibe','Ela segura o disparo'],['#b0186b','↕','Um tiro por sinapse +','Atire antes na de cima, que demora mais'],['#c21f35','✕','Barra alta: não pule','Atire no − para segurar']],
 abre:{2:'Um tiro por sinapse: some as cinco',3:'Barra alta: use o − para segurar'},
 licao:[['Toque rápido, 3 vezes, na mesma sinapse +',s=>s.pas>0,1],['Agora salte na faixa verde',s=>s.ob>0]],
 hud:s=>{const o=s.obst[s.ob];return{vidas:[Math.max(0,s.vidas),5],faixa:o?(o.alta?['Barra alta','não pule'] :['Barreira','salte no verde']):['Chegada','continue!']}},
 toque(s,x,y,A){const q=A.cena.alvo(s,x,y);if(q){const e=q.a>0;A.cena.tiro(V((q.x-.5)*4.5,(.5-q.y)*5.2,.1),e?VER:INI);M.atira(s,q.i)}else if(y>A.cena.k.H*.5){A.cena.tiro(A.cena.ponto(x,y),'#8a7cc4')}},
 ev(n,v,s,A){const N=A.nota;if(n==='tiro')N(v.a>0?660:300,.07,'triangle',.07,v.a>0?900:200);if(n==='vazia'){N(120,.08,'square',.03);A.uma('vazia','Essa sinapse ficou sem vesículas: espere um pouco ou use outra')}
  if(n==='pa'){A.cena.pa();N(880,.09,'square',.06,1500)}if(n==='passou'){A.cena.festa();A.pop(v.vida?'Boa sequência: +1 chance':v.soma?'Tudo junto! +'+v.p:v.o.alta?'Segurou! +25':v.m>.55?'Na hora! +30':'Passou! +20',A.cena.pxP(),'#8dffb8');A.serie(1,99);N(700,.14,'triangle',.1,1000)}
  if(n==='bateu'){A.cena.cho();A.mau();A.serie(0);A.diz({cedo:'Disparou cedo demais: o salto acabou antes da barreira',tarde:s.fase===3?'Sem limiar: atire antes na de cima':'O limiar não foi atingido na faixa verde',alto:'Saltou na barra alta: faltou inibir'}[v.por],3)}if(n==='ruido'){N(240,.3,'sawtooth',.04,420);A.uma('ruido','Sinal vermelho a caminho: atire no − para segurar',3)}},
 fim(s,ok){const e=s.erros,m=Object.entries(e).sort((a,b)=>b[1]-a[1])[0];return{bom:'O atleta chegou!',ruim:'O atleta parou',dica:m[1]?{cedo:'O erro mais comum foi disparar <b>cedo</b>: guarde o último tiro para a faixa verde.',tarde:'O erro mais comum foi <b>não chegar ao limiar</b>: junte os tiros em menos tempo.',alto:'O erro mais comum foi <b>não inibir</b> antes da barra alta.'}[m[0]]:'Você passou por tudo sem errar.',real:'cada sinapse muda menos de 1 mV: são dezenas delas juntas, em milésimos de segundo. E o salto usa muitos neurônios, não um só.'}}})
