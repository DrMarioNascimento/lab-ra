import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp, Timestamp } from "firebase/firestore";
const [rulesPath, side] = process.argv.slice(2);
if (!rulesPath || !["baseline", "candidate"].includes(side)) throw new Error("Uso: node verify-rules.mjs ARQUIVO baseline|candidate");
if (!/^(127\.0\.0\.1|localhost):[0-9]{1,5}$/.test(process.env.FIRESTORE_EMULATOR_HOST ?? "")) throw new Error("Execute somente em emulador local.");
const env=await initializeTestEnvironment({projectId:"demo-corrida-rules",firestore:{rules:await readFile(rulesPath,"utf8")}});

const hostId="professor-ficticio", aId="grupo-a", bId="grupo-b", screenId="telao-ficticio";
const anonymous={firebase:{sign_in_provider:"anonymous"}};
const google={firebase:{sign_in_provider:"google.com"},email_verified:true,email:"Professor@Example.Test"};
async function legacyFixtures(env) {
  await env.withSecurityRulesDisabled(async (ctx)=>{
    const db=ctx.firestore();
    for(const col of ["salas","salasEtica"]){
      await setDoc(doc(db,col,"OLD01"),{dono:hostId});
      await setDoc(doc(db,col,"OLD01","kv","estado"),{j:"estado legado sintético"});
      await setDoc(doc(db,col,"OLD01","visoes","um"),{uid:aId,j:"visão legado sintética"});
      await setDoc(doc(db,col,"OLD01","pub","telao"),{j:"visão pública sintética"});
    }
  });
}
async function legacyChecks(env) {
  const host=env.authenticatedContext(hostId,google).firestore();
  const a=env.authenticatedContext(aId,anonymous).firestore();
  const b=env.authenticatedContext(bId,anonymous).firestore();
  const guest=env.unauthenticatedContext().firestore();
  for(const col of ["salas","salasEtica"]){
    await assertSucceeds(getDoc(doc(a,col,"OLD01")));
    await assertFails(getDoc(doc(guest,col,"OLD01")));
    await assertSucceeds(getDoc(doc(host,col,"OLD01","kv","estado")));
    await assertFails(getDoc(doc(b,col,"OLD01","kv","estado")));
    await assertSucceeds(getDoc(doc(a,col,"OLD01","visoes","um")));
    await assertFails(getDoc(doc(b,col,"OLD01","visoes","um")));
    await assertSucceeds(getDoc(doc(b,col,"OLD01","pub","telao")));
    await assertFails(getDocs(collection(b,col)));
  }
}

try {
  await env.clearFirestore();
  await legacyFixtures(env);
  await legacyChecks(env);
  console.log("OK: 16 verificações de regressão de permissões legadas");
  if(side==="candidate"){
    await env.withSecurityRulesDisabled(async (ctx)=>{
      const db=ctx.firestore();
      await setDoc(doc(db,"config","corrida-mestres","usuarios","professor@example.test"),{enabled:true});
    });
    const host=env.authenticatedContext(hostId,google).firestore();
    const wrongGoogle=env.authenticatedContext("outro-professor",{...google,email:"outro@example.test"}).firestore();
    const a=env.authenticatedContext(aId,anonymous).firestore();
    const b=env.authenticatedContext(bId,anonymous).firestore();
    const screen=env.authenticatedContext(screenId,anonymous).firestore();
    const guest=env.unauthenticatedContext().firestore();
    const room=(db,c="RUN1",...tail)=>doc(db,"salasCorrida",c,...tail);
    const data={hostUid:hostId,createdAt:serverTimestamp(),expiresAt:Timestamp.fromMillis(Date.now()+3600000),closed:false};
    const privateView={j:'{"grupo":"somente privado"}',revision:1};
    const publicView={j:'{"dist":0}',revision:1};
    await assertFails(setDoc(room(wrongGoogle,"RUN2"),{...data,hostUid:"outro-professor"}));
    await assertFails(setDoc(room(a,"RUN2"),{...data,hostUid:aId}));
    const wrongProvider=env.authenticatedContext(hostId,{...google,firebase:{sign_in_provider:"password"}}).firestore();
    const unverified=env.authenticatedContext(hostId,{...google,email_verified:false}).firestore();
    await assertFails(setDoc(room(wrongProvider,"RUN2"),data));
    await assertFails(setDoc(room(unverified,"RUN2"),data));
    const master=(db)=>doc(db,"config","corrida-mestres","usuarios","professor@example.test");
    await assertSucceeds(getDoc(master(host)));
    await assertFails(getDoc(master(wrongGoogle)));
    await assertFails(getDoc(master(a)));
    await assertFails(getDocs(collection(host,"config","corrida-mestres","usuarios")));
    await assertFails(setDoc(master(host),{enabled:true}));
    await assertFails(setDoc(master(a),{enabled:true}));
    const start=writeBatch(host);
    start.set(room(host),data);
    start.set(room(host,"RUN1","views","display"),publicView);
    start.set(room(host,"RUN1","views","mesa"),privateView);
    start.set(room(host,"RUN1","groups","resp"),privateView);
    start.set(room(host,"RUN1","groups","centro"),privateView);
    start.set(room(host,"RUN1","ballot","current"),{epoch:0,open:false});
    await assertSucceeds(start.commit());
    await assertFails(getDoc(room(guest,"RUN1","views","display")));
    await assertFails(getDoc(room(a,"RUN1","views","display")));
    await assertFails(getDoc(room(a)));
    await assertFails(getDocs(collection(a,"salasCorrida")));
    await assertFails(setDoc(room(b,"RUN1","members",aId),{role:"aluno",group:null,generation:null,joinedAt:serverTimestamp()}));
    await assertFails(setDoc(room(a,"NOPE","members",aId),{role:"aluno",group:null,generation:null,joinedAt:serverTimestamp()}));
    for(const [db,uid,role] of [[a,aId,"aluno"],[b,bId,"aluno"],[screen,screenId,"telao"]]){
      await assertSucceeds(setDoc(room(db,"RUN1","members",uid),{role,group:null,generation:null,joinedAt:serverTimestamp()}));
    }
    await assertSucceeds(getDoc(room(screen,"RUN1","views","display")));
    await assertFails(getDoc(room(screen,"RUN1","views","mesa")));
    await assertFails(getDoc(room(screen,"RUN1","groups","resp")));
    await assertFails(setDoc(room(screen,"RUN1","views","display"),publicView));
    await assertFails(updateDoc(room(screen,"RUN1","members",screenId),{role:"aluno"}));
    const values=(g)=>g==='resp'?{fr:20,vc:.5}:g==='pele'?{suor:50,vaso:50}:{sns:50,psns:50};
    const claim=(db,uid,g,generation=randomUUID())=>{
      const batch=writeBatch(db);
      batch.update(room(db,"RUN1","members",uid),{group:g,generation});
      batch.set(room(db,"RUN1","claims",g),{uid,seenAt:serverTimestamp(),blocked:false,values:values(g),generation});
      return batch.commit();
    };
    const generationA=randomUUID();
    await assertSucceeds(claim(a,aId,"resp",generationA));
    await assertFails(claim(a,aId,"centro"));
    await assertFails(claim(b,bId,"resp"));
    await assertSucceeds(claim(b,bId,"centro"));
    await assertSucceeds(getDoc(room(a,"RUN1","groups","resp")));
    await assertFails(getDoc(room(a,"RUN1","groups","centro")));
    await assertFails(getDoc(room(b,"RUN1","groups","resp")));
    await assertFails(getDoc(room(a,"RUN1","members",bId)));
    const cmdA=room(a,"RUN1","claims","resp");
    const command=(uid,values,blocked=false,generation=generationA)=>({uid,values,blocked,generation,seenAt:serverTimestamp()});
    await assertSucceeds(setDoc(cmdA,command(aId,{fr:20,vc:.5})));
    await assertFails(setDoc(cmdA,command(aId,{fr:20,vc:.5},false,randomUUID())));
    await assertFails(setDoc(cmdA,command(aId,{fr:53,vc:.5})));
    await assertFails(setDoc(cmdA,command(aId,{fr:20,vc:.5,observacao:"x"})));
    await assertFails(setDoc(room(b,"RUN1","claims","resp"),command(bId,{fr:20,vc:.5})));
    await assertSucceeds(updateDoc(room(host,"RUN1","ballot","current"),{epoch:1,open:true}));
    const voteA=room(a,"RUN1","votes","resp");
    await assertFails(setDoc(voteA,{uid:aId,generation:generationA,epoch:0,provaId:"10k",ritmo:10}));
    await assertFails(setDoc(voteA,{uid:bId,generation:generationA,epoch:1,provaId:"10k",ritmo:10}));
    await assertFails(setDoc(voteA,{uid:aId,generation:randomUUID(),epoch:1,provaId:"10k",ritmo:10}));
    await assertSucceeds(setDoc(voteA,{uid:aId,generation:generationA,epoch:1,provaId:"10k",ritmo:10}));
    await assertSucceeds(updateDoc(room(host,"RUN1","ballot","current"),{open:false}));
    await assertFails(setDoc(voteA,{uid:aId,generation:generationA,epoch:1,provaId:"10k",ritmo:12}));
    await assertSucceeds(updateDoc(room(host,"RUN1","ballot","current"),{epoch:2,open:true}));
    await assertFails(setDoc(voteA,{uid:aId,generation:generationA,epoch:1,provaId:"10k",ritmo:12}));
    await assertSucceeds(setDoc(voteA,{uid:aId,generation:generationA,epoch:2,provaId:"10k",ritmo:12}));
    await assertSucceeds(setDoc(room(host,"RUN1","claims","resp"),command(hostId,values("resp"),true,randomUUID())));
    await assertFails(setDoc(cmdA,command(aId,{fr:20,vc:.5})));
    await assertFails(getDoc(room(a,"RUN1","groups","resp")));
    await assertFails(getDoc(cmdA));
    await assertSucceeds(updateDoc(room(a,"RUN1","members",aId),{group:null,generation:null}));
    await assertFails(claim(a,aId,"resp"));
    await assertSucceeds(deleteDoc(room(host,"RUN1","claims","resp")));
    await assertSucceeds(claim(a,aId,"resp"));
    const release=writeBatch(a);
    release.delete(cmdA);
    release.update(room(a,"RUN1","members",aId),{group:null,generation:null});
    await assertSucceeds(release.commit());
    await assertSucceeds(claim(a,aId,"resp"));
    const ownerGeneration=(await getDoc(cmdA)).data().generation;
    // Artificial age preserves fast deterministic tests of the server-clock lease.
    await env.withSecurityRulesDisabled(async ctx=>{
      await updateDoc(room(ctx.firestore(),"RUN1","claims","resp"),{seenAt:Timestamp.fromMillis(Date.now()-13_000)});
    });
    await assertFails(getDoc(room(a,"RUN1","groups","resp")));
    await assertFails(setDoc(cmdA,command(aId,values("resp"),false,ownerGeneration)));
    const newerGeneration=randomUUID();
    await assertSucceeds(claim(a,aId,"resp",newerGeneration));
    await assertFails(setDoc(cmdA,command(aId,values("resp"),false,ownerGeneration)));
    await assertFails(getDoc(voteA));
    await assertFails(setDoc(voteA,{uid:aId,generation:ownerGeneration,epoch:2,provaId:"10k",ritmo:12}));
    await assertSucceeds(setDoc(voteA,{uid:aId,generation:newerGeneration,epoch:2,provaId:"10k",ritmo:12}));
    // If the Mesa deletes a claim, an old command cannot recreate it, even with the membership intact.
    await assertSucceeds(deleteDoc(room(host,"RUN1","claims","resp")));
    await assertFails(setDoc(cmdA,command(aId,values("resp"),false,newerGeneration)));
    await assertSucceeds(claim(a,aId,"resp"));
    // Two students choose the same unclaimed group concurrently.
    const cId="grupo-c",dId="grupo-d";
    const c=env.authenticatedContext(cId,anonymous).firestore();
    const d=env.authenticatedContext(dId,anonymous).firestore();
    for(const [db,uid] of [[c,cId],[d,dId]]) await assertSucceeds(setDoc(room(db,"RUN1","members",uid),{role:"aluno",group:null,generation:null,joinedAt:serverTimestamp()}));
    const contenders=await Promise.allSettled([claim(c,cId,"pele"),claim(d,dId,"pele")]);
    if(contenders.filter(x=>x.status==="fulfilled").length!==1 || !contenders.some(x=>x.status==="rejected" && x.reason.code==="permission-denied")) throw new Error("A posse concorrente deve ter exatamente um vencedor");
    await assertSucceeds(setDoc(room(host,"RUN3"),data));
    await assertFails(getDoc(room(a,"RUN3","views","display")));
    await assertFails(updateDoc(room(host,"RUN1"),{hostUid:"outro"}));
    await assertSucceeds(updateDoc(room(host),{closed:true}));
    await assertFails(getDoc(room(screen,"RUN1","views","display")));
    console.log("OK: cenário sintético Mesa, dois grupos, telão, urna, reassunção e isolamento");
  }
} finally {await env.cleanup();}
