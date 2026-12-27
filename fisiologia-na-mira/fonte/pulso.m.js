import {lim,pergunta,espera,freio} from './comum.js'
export {responde,segue} from './comum.js'
// R = quanto o esforço acelera o retorno do sangue e o enchimento (0 a 1); at = coração treinado
export const VSM=(R,at)=>(75+40*R)*(at?1.42:1),TAU=R=>.165-.09*R,SIS=R=>.30-.12*R,REF=R=>.25-.06*R
export const vs=(rr,R,at)=>VSM(R,at)*(1-Math.exp(-Math.max(0,rr-SIS(R))/TAU(R)))
export const dc=(fc,R,at)=>vs(60/fc,R,at)*fc/1000
// fc = a frequência que resolve o trecho gastando menos o coração
const S=(nome,fc,dur,R,o={})=>({nome,fc,d:dc(fc,R,o.at),dur,R,...o})
export const FASES=[null,
 {n:'Acerte o passo',tol:2.5,faixa:0.16,dano:0.85,guia:1,tr:[S('Caminhada',72,10,.12),S('Trote',100,11,.4),S('Ladeira',130,12,.68),S('Caminhada',72,9,.12),S('Ladeira forte',148,12,.85)]},
 {n:'Rápido demais',tol:2,faixa:0.145,dano:1,tr:[S('Trote',100,9,.4),S('Subida forte',160,11,.95),S('Descida',84,9,.25),S('Calor: volta menos sangue',118,12,.42),S('Descida',78,9,.2),S('Sprint final',178,10,1)]},
 {n:'Dois corações',cadaExtra:13,tol:2.65,exc:0.83,ass:4.2,faixa:0.15,dano:1.35,tr:[S('Trote · coração comum',112,10,.45),{...S('Trote · coração treinado',76,11,.45,{at:1})},S('Subida · coração treinado',138,11,.9,{at:1}),S('Descida · coração comum',84,10,.25),S('Caminhada · coração treinado',52,10,.15,{at:1}),S('Sprint · coração treinado',158,10,1,{at:1})],extra:1}]
export const PERG=[null,[
['Como se calcula o débito cardíaco?',['Frequência × volume sistólico','Frequência ÷ volume sistólico','Volume sistólico + pressão'],'Débito cardíaco é quantas vezes bate por minuto, vezes o sangue que sai em cada batimento.'],
['O que acontece na diástole?',['O ventrículo se enche','O ventrículo ejeta o sangue','O átrio fica parado, vazio'],'Na diástole o ventrículo relaxa e recebe sangue. Na sístole ele ejeta.'],
['Quem marca o ritmo normal do coração?',['Nó sinoatrial','Nó atrioventricular','Fibras de Purkinje'],'O nó sinoatrial é o marca-passo natural.'],
['O músculo da perna aperta as veias na corrida. O que isso faz?',['Aumenta o retorno venoso','Diminui o retorno venoso','Fecha a valva aórtica'],'Mais sangue volta, o coração enche mais e pode ejetar mais.'],
['Volta mais sangue e o ventrículo estica mais. O que acontece?',['Ele contrai com mais força','Ele contrai com menos força','Ele para de se encher'],'É a lei de Frank-Starling.']],[
['Você acelerou demais e o débito caiu. Por quê?',['Faltou tempo para encher','Faltou limiar no nó sinoatrial','Sobrou sangue dentro da aorta'],'Com a diástole curta, o ventrículo enche menos e o volume sistólico cai.'],
['O toque no período refratário não funciona. Por quê?',['Os canais de Na⁺ estão inativados','O coração ficou um tempo sem glicose','A valva aórtica está aberta'],'Enquanto os canais não se recuperam, não nasce outro potencial de ação.'],
['Para que serve o refratário longo do coração?',['Impede a contração sustentada','Aumenta a força de cada batimento','Faz o sangue voltar ao átrio'],'Sem tetania, o coração relaxa e se enche entre os batimentos.'],
['Correr no calor com desidratação derruba o quê, primeiro?',['O retorno venoso','O período refratário','O número de valvas'],'Com menos volume de sangue voltando, o volume sistólico cai e a frequência sobe.'],
['Quando a frequência sobe, o que encurta mais?',['A diástole','A sístole','As duas por igual'],'A sístole encurta pouco. Quem perde tempo é o enchimento.']],[
['Por que o coração treinado bate menos em repouso?',['Ejeta mais em cada batimento','Precisa de menos sangue no corpo','Tem período refratário mais curto'],'Com volume sistólico maior, menos batimentos dão o mesmo débito.'],
['Mesmo trote, mesmo débito. Quem fica com a frequência maior?',['O coração comum','O coração treinado','Os dois ficam iguais'],'O volume sistólico menor precisa ser compensado com mais batimentos.'],
['O que mais aumenta com o treino de resistência?',['Volume sistólico máximo','Frequência cardíaca máxima','Período refratário absoluto'],'A frequência máxima quase não muda. Quem cresce é o volume sistólico.'],
['Batimento fora de hora: por que ele ejeta pouco?',['Pegou o ventrículo pouco cheio','Pegou o ventrículo cheio demais','Saiu pelo lado direito do coração'],'Na extrassístole, o enchimento foi interrompido no meio.'],
['O débito máximo do atleta é maior. O que isso permite?',['Levar mais O₂ ao músculo','Gastar menos O₂ no sprint','Dispensar o retorno venoso'],'Mais sangue por minuto leva mais oxigênio.']]]
export function novo(fase=1,sem=Math.random){const F=FASES[fase],s={F,fase,sem,t:0,est:'corre',ev:[],usadas:[],pontos:0,dc:5,inst:5,ult:-9,rr:.9,vsis:65,i:0,ti:0,R:F.tr[0].R,at:F.tr[0].at,vida:.7,fora:0,bat:0,refr:0,ok:0,tot:0,extra:13,cheio:.8,hist:[],prosQ:[2,4],bt:-9,alvo:F.tr[0].d};s.premio=()=>{s.vida=Math.min(1,s.vida+.15)};s.alta=s.baixa=0;return s}
export const melhor=(d,R,at)=>{let b=60,e=9;for(let f=45;f<=215;f++){const x=Math.abs(dc(f,R,at)-d);if(x<e-.02){e=x;b=f}}return b}
export function adia(){}
function batida(s,ect){const rr=Math.min(3,s.t-s.ult);s.ult=s.t;s.rr=rr;s.vsis=vs(rr,s.R,s.at);if(!ect&&!s.ectO)s.fcm=s.fcm?s.fcm+(60/Math.max(.25,rr)-s.fcm)*.35:60/rr;s.inst=rr>2?s.vsis*30/1000:s.vsis*60/rr/1000;s.bat++;s.bt=s.t;s.ectO=ect;s.ev.push(['bate',{vs:s.vsis,ect}])}
export function toca(s){if(s.est!=='corre')return;if(s.t-s.ult<REF(s.R)){s.refr++;s.vida-=.008;s.ev.push(['refr']);return false}batida(s);return true}
export const enche=s=>s.t-s.ult<SIS(s.R)?1-(s.vsis/160)*Math.min(1,(s.t-s.ult)/SIS(s.R)*1.2):(1-s.vsis/160)+(VSM(s.R,s.at)/160)*(1-Math.exp(-(s.t-s.ult-SIS(s.R))/TAU(s.R)))
export function passo(s,dt){if(espera(s,dt))return;s.t+=dt;s.ti+=dt;const T=s.F.tr[s.i];s.R+=(T.R-s.R)*dt/1.1;s.alvo+=(T.d-s.alvo)*Math.min(1,dt*2)
 const v=s.t-s.ult>1.3?0:s.inst;s.dc+=(v-s.dc)*dt/.75
 if(s.F.extra){s.extra-=dt;if(s.extra<=0&&s.t-s.ult>REF(s.R)+.02&&s.t-s.ult<s.rr*.75){batida(s,1);s.ev.push(['extra']);s.extra=(s.F.cadaExtra||8)+s.sem()*4}}
 const f=s.F.faixa,ex=(s.fcm||70)/T.fc,e0=s.dc/s.alvo-1,e=e0>=-f&&ex>1.24?Math.max(f+.02+(ex-1.24)*(s.F.exc||.6),e0):e0;s.gasta=ex>1.24&&e0>=-f;s.exT=Math.max(0,(s.exT||0)+(s.gasta?dt:-dt*.7));s.erro=e;if(s.i===0?s.t>4.5:s.ti>(s.F.ass||2.4)){s.tot+=dt;if(Math.abs(e)<=f){s.ok+=dt;s.vida=Math.min(1,s.vida+.035*dt);s.pf=(s.pf||0)+dt*9;if(s.pf>=1){s.pontos+=Math.floor(s.pf);s.pf%=1}}else{e<0?s.baixa+=dt:s.alta+=dt;s.vida-=s.F.dano*freio(s.vida)*dt*(e<0?.12:.1)*(s.gasta?Math.min(3,s.exT/(s.F.tol||3)):1+Math.min(1,Math.abs(e)-f))}}
 s.hc=(s.hc||0)+dt;if(s.hc>.025){s.hc=0;s.hist.push([s.t-s.bt,enche(s),s.ectO]);if(s.hist.length>150)s.hist.shift()}
 if(s.vida<=0){s.vida=0;s.est='fim';s.ev.push(['fim',false]);return}
 if(s.ti>=T.dur){s.ti=0;s.i++;if(s.i>=s.F.tr.length){s.i--;s.est='fim';s.pontos+=Math.round(s.vida*100);s.ev.push(['fim',true]);return}const N=s.F.tr[s.i];if(!!N.at!==!!s.at){s.at=N.at;s.ev.push(['troca',N])}else s.ev.push(['trecho',N]);if(s.prosQ[0]===s.i){s.prosQ.shift();pergunta(s,PERG[s.fase])}}}
