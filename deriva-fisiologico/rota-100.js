((G)=>{
'use strict';
const TOTAL=100000, DAY_START=7*60+30;
const DAY_KM=[25,22,23,30];
const days=DAY_KM.map(((sum)=>v=>sum+=v*1000)(0));
const sections={3:[2,4],4:[1,3,4],5:[1,2,3,4]};
const min=3,max=5.5;
const valid=v=>typeof v==='number'&&Number.isFinite(v);
const pace=v=>Math.min(max,Math.max(min,Math.round((valid(v)?v:4)*2)/2));
function plan(n){
 const marks=[0,...(sections[n]||sections[4]).map(i=>days[i-1])];
 return {total:TOTAL,marks, rest:days.slice(0,-1), legs:marks.slice(1).map((m,i)=>m-marks[i])};
}
function effective(chosen,factors={}){
 const c=pace(chosen);
 const terrain={dunas:.94,mata:.90,escarpas:.91,planicie:1}[factors.terrain]??1;
 const load=Math.min(.09,Math.max(0,(factors.load||0)*.015));
 const tired=Math.min(.11,Math.max(0,(factors.tired||0)*.11));
 return Math.max(1.5,Math.round(c*terrain*(1-load)*(1-tired)*10)/10);
}
function next(meters,n,i,rounds){
 const p=plan(n), end=p.marks[i+1];
 if(!valid(meters)||!valid(end)||meters>=end)return null;
 const per=p.legs[i]/Math.max(1,rounds);
 const normalized=meters-p.marks[i];
 let nextTurn=Math.round(p.marks[i]+(Math.floor((normalized+.75)/per)+1)*per);
 if(nextTurn<=meters)nextTurn=end;
 const camp=p.rest.find(m=>m>meters&&m<end)??end;
 return {from:meters,to:Math.min(end,nextTurn,camp),normal:per};
}
const timeFor=(m,v)=>Math.max(1, Math.round(m*60/(v*1000)));
function nextDay(t){return (Math.floor((t-DAY_START)/1440)+1)*1440+DAY_START;}
const day=t=>1+Math.floor(t/1440);
G.derivaRota={TOTAL,DAY_START,DAY_KM,days,min,max,pace,plan,effective,next,timeFor,nextDay,day};
})(typeof window==='undefined'?globalThis:window);
