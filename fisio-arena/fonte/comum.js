export const lim=(v,a,b)=>Math.max(a,Math.min(b,v)),TQ=26
// perguntas: a certa é sempre a primeira no banco e sai embaralhada na tela
export function pergunta(s,B){const L=B.map((_,i)=>i).filter(i=>!s.usadas.includes(i)),M=L.length?L:B.map((_,i)=>i),i=M[Math.floor(s.sem()*M.length)];s.usadas.push(i);const o=[0,1,2];for(let a=2;a;a--){const b=Math.floor(s.sem()*(a+1));[o[a],o[b]]=[o[b],o[a]]}s.q={i,o,t:TQ};s.est='q';s.ev.push(['perg'])}
export function responde(s,n){if(s.est!=='q')return;const ok=n>=0&&s.q.o[n]===0;s.perg=(s.perg||0)+1;if(ok){s.acertos=(s.acertos||0)+1;s.pontos+=40;s.premio?.()}s.est='le';s.ev.push(['resp',ok]);return ok}
export const segue=s=>{if(s.est==='le')s.est='corre'}
export const espera=(s,dt)=>{if(s.est==='q'){s.q.t-=dt;if(s.q.t<=0)responde(s,-1)}return s.est!=='corre'}
// no aperto a perda desacelera: dá tempo de virar o jogo
export const freio=v=>v<.3?.6:1
export const rng=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
