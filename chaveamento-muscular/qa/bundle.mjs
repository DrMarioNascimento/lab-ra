import { build } from 'esbuild'
import { mkdir, writeFile } from 'node:fs/promises'
await mkdir(new URL('./entries/',import.meta.url),{recursive:true})
await writeFile(new URL('./entries/firebase-app.js',import.meta.url),`export * from 'firebase11/app';`)
await writeFile(new URL('./entries/firebase-auth.js',import.meta.url),`
import * as real from 'firebase11/auth';
export * from 'firebase11/auth';
export function getAuth(app) {
  const auth=real.getAuth(app);
  if (!auth.emulatorConfig) real.connectAuthEmulator(auth,'http://127.0.0.1:9098',{disableWarnings:true});
  return auth;
}
export async function signInWithPopup(auth) {
  const forbidden=new URLSearchParams(location.search).has('qaUnauthorized');
  const uid=forbidden?'unauthorized-docente':'chave-docente-qa';
  const email=forbidden?'nao-autorizado@example.test':'docente@example.test';
  const b64=v=>btoa(JSON.stringify(v)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
  const token=b64({alg:'none',typ:'JWT'})+'.'+b64({sub:uid,email,email_verified:true,name:'Docente de ensaio',aud:'demo-chaveamento-muscular',iss:'https://accounts.google.com',iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600})+'.';
  return real.signInWithCredential(auth,real.GoogleAuthProvider.credential(token));
}
`)
await writeFile(new URL('./entries/firebase-firestore.js',import.meta.url),`
import * as real from 'firebase11/firestore';
export * from 'firebase11/firestore';
export function initializeFirestore(app,settings) {
  const db=real.initializeFirestore(app,settings);
  real.connectFirestoreEmulator(db,'127.0.0.1',8792);
  return db;
}
`)
await build({entryPoints:['entries/firebase-app.js','entries/firebase-auth.js','entries/firebase-firestore.js'],outdir:'bundle',format:'esm',bundle:true,splitting:true,platform:'browser',target:'es2022',minify:false,logLevel:'warning'})
console.log('Firebase SDK local empacotado para emuladores.')
