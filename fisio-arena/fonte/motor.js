// Fisio Arena · Defesa Imune (GDD 1.1). Arena 24 x 14 unidades, passo fixo de 1/30 s, mesma sequência = mesmo resultado
export const DT=1/30,LX=24,LY=14,V0=4,ALC0=4,RN=.55,RB=.42,RF=.42,CARGAS=3,REC=1.5,CAP0=.4,ESP=18,RESP=2,ESQ=4,DUR=150,META_H=60,META_C=20,TOTAL=24
const F=(x1,y1,x2,y2)=>({x1,y1,x2,y2})
// curva suave por pontos: caminhos e vasos usam a mesma conta
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
export const curva=(p,n=8)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],d=p[i+2]||c;for(let k=0;k<n;k++)o.push([cr(a[0],b[0],c[0],d[0],k/n),cr(a[1],b[1],c[1],d[1],k/n)])}o.push(p.at(-1));return o}
// cada fase: vasos que barram (a arteríola, v vênula, l linfático), caminhos (par: setor A; ímpar: setor B; 0, 1, 4, 5 longos, das feridas da esquerda; 2 e 3 curtos) e entradas [segundo, caminhos]
const fase=o=>{o.via=o.via.map(p=>curva(p));o.fib=o.vas.flatMap((v,n)=>{const c=curva(v.p,4);v.c=c;return c.slice(1).map((q,i)=>({...F(...c[i],...q),n}))});return o}
export const MAPAS=[fase({n:'Treino',vb:1.2,v:3.2,alc:4,cap:.6,vas:[{t:'v',p:[[14.5,5],[14.7,7],[14.5,9]]}],via:[[[7.5,1.4],[12,2.6],[24,3]],[[12,10.4],[17,9.6],[24,7.4]]],on:[]}),
 fase({n:'Fagocitose',tot:16,meta:11,dur:120,vb:1.98,v:2.9,alc:4,cap:0.74,vas:[{t:'a',p:[[4.5,4.2],[7,3.9],[9.5,4.4]]},{t:'v',p:[[14.5,4.9],[17,5.2],[19.5,4.8]]},{t:'l',p:[[5.5,8.4],[8.2,8.8],[10.8,8.2]]}],
  via:[[[1,2.2],[9,2.2],[24,3]],[[1,6.1],[11,6.2],[15,7.3],[24,7.2]],[[14,.9],[15.6,2.6],[24,3]],[[13.4,10.7],[16.5,9.2],[24,7.2]],[[5.2,.9],[7,2.2],[24,3]],[[5.2,.9],[8,2.3],[11.2,3.4],[12.4,5.6],[15.5,7.2],[24,7.2]]],on:[[1,[0]],[8,[1]],[15,[4]],[22,[1]],[29,[0]],[36,[5]],[41,[3]],[50,[1]],[57,[4]],[63,[2]],[67,[0]],[74,[5]],[80,[3]],[87,[0]],[94,[1]],[103,[2]]]}),
 fase({n:'Anticorpos',kap:3,vb:1.96,v:2.7,alc:3.8,cap:0.64,ini:[12,6],vas:[{t:'a',p:[[3.5,4.4],[6,4.6],[8,4.3]]},{t:'l',p:[[3.6,8.8],[5.6,9.5],[7.4,10.7]]},{t:'v',p:[[11.8,7.9],[13.5,8.2],[15.2,8]]},{t:'a',p:[[12.6,4.3],[15,4.2],[17.5,4.8],[20,5]]}],
  via:[[[1,2],[6,2.6],[12,2.3],[24,2.8]],[[1.2,6.4],[6,6.6],[10,9.4],[14,9.8],[18,7.7],[24,7.2]],[[16,.9],[17.4,2.4],[24,2.8]],[[14.6,10.8],[17,9.6],[20,7.9],[24,7.2]],[[7.5,.9],[9.5,2.2],[24,2.8]],[[7.5,.9],[9.4,3],[10.4,5.5],[14,6.6],[19,7.3],[24,7.2]]],on:[[1,[0]],[1,[0]],[9.4,[2]],[11.3,[1]],[12.5,[5]],[27.8,[4]],[28.7,[3]],[31.4,[3]],[45.7,[4]],[46.8,[3]],[57.9,[1]],[58.1,[2]],[60.8,[3]],[62.6,[2]],[66.8,[5]],[79.6,[2]],[81.4,[1]],[96.8,[2]],[102.7,[2]],[108.1,[3]],[108.2,[5]],[121.6,[1]],[130.8,[2]],[136,[5]]]}),
 fase({n:'Inflamação',kap:5,uso:6,pare:.6,vb:1.88,v:3.03,alc:3.6,cap:0.56,ini:[12.5,7],vas:[{t:'a',p:[[2.8,4.2],[4,4.4],[5.1,4.3]]},{t:'l',p:[[3.2,8.7],[5.2,9.5],[7.2,10.8]]},{t:'v',p:[[10.6,3.4],[12.4,3.4]]},{t:'a',p:[[14.6,5.3],[17,4.8],[20,5.2]]},{t:'l',p:[[8.6,10.9],[10.8,10.6]]}],
  via:[[[1,2.4],[5,2.2],[8.5,3.8],[11,5.2],[14.5,3.5],[18,2.5],[24,3]],[[1.2,6.2],[5,6.4],[8,8.6],[12,8.9],[16,7],[20,8],[24,7.2]],[[14.5,.9],[16.5,2.2],[24,3]],[[13,10.8],[15.5,10],[20,8.2],[24,7.2]],[[6.2,.9],[9,1.8],[18,2.4],[24,3]],[[6.2,.9],[7,3.6],[9,6],[12.5,7],[16,7],[24,7.2]]],on:[[1,[0]],[1,[1]],[16.7,[3]],[17.7,[5]],[27.8,[4]],[31.2,[3]],[43.6,[1]],[45.5,[2]],[53.3,[5]],[54.6,[1]],[68,[0]],[68.9,[3]],[80,[2]],[86,[0]],[94.8,[0]],[95.8,[3]],[99.9,[5]],[108.2,[1]],[109.7,[2]],[121.4,[4]],[125.6,[4]],[135,[4]],[136,[3]],[137.6,[5]]]})]
export const comp=p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L}
export function em(p,d){for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=l)return[p[i-1][0]+(p[i][0]-p[i-1][0])*d/l,p[i-1][1]+(p[i][1]-p[i-1][1])*d/l,Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])];d-=l}const a=p.at(-1);return[...a,0]}
// troca = 1 espelha as faixas (partida nova); repetir mantém
export const entradas=(M,troca=0)=>M.on.flatMap(([t,L])=>L.map(v=>({t,v:troca?v^1:v}))).sort((a,b)=>a.t-b.t)
export function novo(mapa=1,troca=0){const M=MAPAS[mapa];return{M,mapa,troca,t:0,q:0,est:'corre',tot:M.tot||TOTAL,dur:M.dur||DUR,meta:M.meta||META_C,uso:M.uso||0,op:-9,col:0,x:(M.ini||[12])[0],y:(M.ini||[0,7])[1],dx:1,dy:0,mx:0,my:0,vida:100,hom:100,carga:CARGAS,rec:0,esp:0,esq:0,des:0,prot:0,fora:0,C:0,P:0,D:0,erros:0,seco:0,tiros:0,passo:[0,0],ent:entradas(M,troca).map((e,i)=>({...e,k:M.kap&&i%M.kap===M.kap-1?1:0})),ie:0,bac:[],id:0,cap:null,fila:[],ev:[],sinal:null,dif:0,quedas:[]}}
const dSeg=(px,py,f)=>{const vx=f.x2-f.x1,vy=f.y2-f.y1,u=Math.max(0,Math.min(1,((px-f.x1)*vx+(py-f.y1)*vy)/(vx*vx+vy*vy)));return[Math.hypot(px-f.x1-vx*u,py-f.y1-vy*u),f.x1+vx*u,f.y1+vy*u]}
export const venula=s=>Math.min(...s.M.fib.filter(f=>s.M.vas[f.n].t==='v').map(f=>dSeg(s.x,s.y,f)[0]))
// a mesma conta desenha a mira e resolve o tiro. Devolve o primeiro contato
export function raio(s,ang,alc=s.M.alc||ALC0){const c=Math.cos(ang),n=Math.sin(ang),lim=alc;let d=lim,tipo='vazio',alvo=null;
 for(let k=0;k<=lim+1e-6;k+=.05){const x=s.x+c*k,y=s.y+n*k;if(x>=LX-.35){return{d:k,tipo:'tecido',x,y}}if(x<0||y<0||y>LY)return{d:k,tipo:'vazio',x,y};for(const f of s.M.fib)if(dSeg(x,y,f)[0]<RF+.06)return{d:k,tipo:'fibra',x,y};
  for(const b of s.bac)if(!b.res&&Math.hypot(b.x-x,b.y-y)<RB+.12)return{d:k,tipo:'bacteria',alvo:b,x,y}}
 return{d,tipo,alvo,x:s.x+c*lim,y:s.y+n*lim}}
export const livre=(s,b,alc=s.M.alc||ALC0)=>{const r=raio(s,Math.atan2(b.y-s.y,b.x-s.x),alc);return r.alvo===b}
const age=s=>s.est==='corre'&&!s.cap&&s.fora<=0,gasta=s=>s.M.uso&&s.uso<=0
export const lisa=b=>b.k&&!b.marc // cápsula sem anticorpo: o braço escorrega
export function mover(s,x,y){const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}s.mx=x;s.my=y;if(l>.15){s.dx=x/Math.max(l>1?1:l,.001);s.dy=y/Math.max(l>1?1:l,.001)}}
export function atira(s,ang,folga=0){if(!age(s))return false;if(gasta(s)){s.ev.push(['cansada']);return false}if(s.carga<1){s.seco++;s.ev.push(['seco']);return false}s.carga--;s.tiros++;const r=raio(s,ang,(s.M.alc||ALC0)+folga);s.dif=ang;s.ev.push(['tiro',{ang,r}]);if(r.tipo==='bacteria'&&lisa(r.alvo)){s.erros++;s.ev.push(['escorrega',r.alvo])}else if(r.tipo==='bacteria'){r.alvo.res=1;s.cap={b:r.alvo,t:0,x0:s.x,y0:s.y}}else if(r.tipo==='tecido'){s.D++;s.hom=Math.max(0,s.hom-5);s.ev.push(['dano',r])}else{s.erros++;s.ev.push(['erro',r])}return r}
export function especial(s){if(!age(s)||s.esp>0)return false;if(gasta(s)){s.ev.push(['cansada']);return false}const L=s.bac.filter(b=>!b.res&&!lisa(b)&&Math.hypot(b.x-s.x,b.y-s.y)<=RESP+RB&&livre(s,b,RESP+RB)).sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y)||a.id-b.id).slice(0,2);if(!L.length){s.ev.push(['semalvo']);return false}for(const b of L)b.res=1;s.fila=L.slice(1);s.cap={b:L[0],t:0,x0:s.x,y0:s.y,esp:1};s.ev.push(['especial',L.length]);return true}
// anticorpo: cobre a bactéria com cápsula mais adiantada ao alcance do olhar (7 unidades)
export function opsoniza(s){if(!age(s)||!s.M.kap||s.t-s.op<1.5)return false;const b=s.bac.filter(b=>!b.res&&lisa(b)&&Math.hypot(b.x-s.x,b.y-s.y)<=7).sort((a,b)=>(a.L-a.d)-(b.L-b.d))[0];if(!b){s.ev.push(['semcapsula']);return false}s.op=s.t;b.marc=1;s.ev.push(['anticorpo',b]);return true}
export function esquiva(s){if(!age(s)||s.esq>0)return false;s.esq=ESQ;s.des=.2;const l=Math.hypot(s.mx,s.my);s.ex=l>.15?s.mx/l:s.dx;s.ey=l>.15?s.my/l:s.dy;s.ev.push(['esquiva']);return true}
export function sinaliza(s,ang){if(s.sinal&&s.t-s.sinal.t<2)return;const r=ang!=null?raio(s,ang):{};s.sinal={t:s.t,b:r.alvo||null,x:s.x,y:s.y};s.ev.push(['sinal'])}
function anda(s,vx,vy){let x=s.x+vx,y=s.y+vy;x=Math.max(RN,Math.min(LX-RN-.35,x));y=Math.max(RN,Math.min(LY-RN,y));for(let k=0;k<2;k++)for(const f of s.M.fib){const[d,qx,qy]=dSeg(x,y,f),m=RF+RN;if(d<m){const l=d||.001;x=qx+(x-qx)/l*m;y=qy+(y-qy)/l*m}}s.x=x;s.y=y}
export function passo(s){if(s.est!=='corre')return;const E=(n,v)=>s.ev.push([n,v]);s.q++;s.t=s.q*DT;
 // 1. capturas já concluídas
 if(s.cap){const c=s.cap,b=c.b;c.t+=DT;const u=Math.min(1,Math.max(0,(c.t/(s.M.cap||CAP0)-.32)/.38)); // primeiro o braço chega, depois o corpo
 s.x=c.x0+(b.x-c.x0)*u;s.y=c.y0+(b.y-c.y0)*u;if(c.t>=(s.M.cap||CAP0)-1e-9){b.fim=1;s.C++;E('captura',b);if(s.M.uso){s.uso--;if(b.x>LX-3){s.col++;s.hom=Math.max(0,s.hom-4);E('colateral',b)}if(s.uso===0)E('gastou')}const n=s.fila.shift();if(n)s.cap={b:n,t:0,x0:s.x,y0:s.y,esp:1};else{if(c.esp)s.esp=ESP;s.cap=null}anda(s,0,0)}}
 // 2. entradas, avanço e passagens
 while(s.ie<s.ent.length&&s.ent[s.ie].t<=s.t){const e=s.ent[s.ie++],b={id:++s.id,v:e.v,k:e.k,d:0,x:0,y:0,a:0,t0:s.t,L:comp(s.M.via[e.v])};[b.x,b.y,b.a]=em(s.M.via[e.v],0);s.bac.push(b);E('entra',b)}
 for(const b of s.bac){if(b.res||b.fim)continue;if(b.par)continue;b.d+=s.M.vb*DT;[b.x,b.y,b.a]=em(s.M.via[b.v],b.d);if(b.d>=b.L){b.fim=1;s.P++;s.passo[b.v%2]++;if(!s.treino)s.hom=Math.max(0,s.hom-12);s.quedas.push({t:s.t,v:b.v,x:s.x,y:s.y});E('passagem',b)}}
 // 3. contato sem captura
 s.prot=Math.max(0,s.prot-DT);if(s.fora<=0&&!s.cap&&s.prot<=0)for(const b of s.bac)if(!b.res&&!b.fim&&Math.hypot(b.x-s.x,b.y-s.y)<RB+RN-.1){s.vida=Math.max(0,s.vida-20);s.prot=1;E('contato',b);if(s.vida<=0){s.fora=5;E('caiu')}break}
 s.bac=s.bac.filter(b=>!b.fim)
 // movimento
 if(s.fora>0){s.fora-=DT;if(s.fora<=0){[s.x,s.y]=s.M.ini||[12,7];s.vida=100;s.prot=1;E('volta')}}else if(!s.cap){if(s.des>0){s.des-=DT;anda(s,s.ex*10*DT,s.ey*10*DT)}else if(s.mx||s.my)anda(s,s.mx*(s.M.v||V0)*DT,s.my*(s.M.v||V0)*DT)}
 // célula gasta: na vênula, outra sai do sangue e assume
 const nv=s.M.uso&&s.uso<s.M.uso&&!s.cap&&s.fora<=0&&(s.uso<=0||s.uso<=s.M.uso-3)&&venula(s)<RF+RN+.45;if(nv&&!s.tv&&s.M.pare)E('chama');s.tv=nv?(s.tv||0)+DT:0;if(nv&&s.tv>=(s.M.pare||0)){s.tv=0;s.uso=s.M.uso;s.vida=100;s.prot=1;E('troca')}
 if(s.carga<CARGAS){s.rec+=DT;if(s.rec>=REC-1e-9){s.rec=0;s.carga++;E('carga')}}else s.rec=0
 if(!(s.cap&&s.cap.esp))s.esp=Math.max(0,s.esp-DT);s.esq=Math.max(0,s.esq-DT)
 if(s.hom<=0){s.est='fim';s.venceu=false;s.motivo='homeostase';E('fim',false);return}
 if(!s.treino&&s.t>=s.dur-1e-9){s.est='fim';s.venceu=s.hom>=META_H&&s.C>=s.meta;s.motivo=s.venceu?'':s.hom<META_H?'homeostase':'capturas';E('fim',s.venceu)}}
export const pontos=s=>Math.max(0,10*s.C+2*s.hom-5*s.D)

// ajuda opcional: corrige até 4 graus, só com um candidato visível no cone
export function ajuda(s,ang){const L=s.bac.filter(b=>!b.res&&Math.hypot(b.x-s.x,b.y-s.y)<=(s.M.alc||ALC0)+RB&&Math.abs(Math.atan2(Math.sin(Math.atan2(b.y-s.y,b.x-s.x)-ang),Math.cos(Math.atan2(b.y-s.y,b.x-s.x)-ang)))<=.0698&&livre(s,b));return L.length===1?Math.atan2(L[0].y-s.y,L[0].x-s.x):ang}
// comandos gravados: [passo, nome, valores]
export function aplica(s,c){const[,n,a,b]=c;n==='m'?mover(s,a,b):n==='a'?atira(s,a,b):n==='e'?especial(s):n==='q'?esquiva(s):opsoniza(s)}
export function refaz(mapa,troca,log,ate=1e9){const s=novo(mapa,troca);let i=0;while(s.est==='corre'&&s.q<ate){while(log[i]&&log[i][0]<=s.q)aplica(s,log[i++]);passo(s);s.ev.length=0}s.li=i;return s}
