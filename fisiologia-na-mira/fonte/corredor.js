import {T,V} from './k3.js'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
export const abre=b=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')}
// corredor do Sistemas em Corrida; a pose de salto veio do Osso em ação
export async function corredor(dados){const G=await abre(dados),pv=new T.Group;pv.add(G.scene);G.scene.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=true}});const mx=new T.AnimationMixer(G.scene),run=mx.clipAction(G.animations.find(a=>a.name==='Running')),D=run.getClip().duration;run.play();const N={};G.scene.traverse(o=>{if(o.isBone)N[o.name.replace(/mixamorig:?/,'')]=o});pv.rotation.y=Math.PI/2;const pai=new T.Group;pai.add(pv);let t=0
 const w=n=>pv.worldToLocal(N[n].getWorldPosition(V(0,0))),ang=(a,b)=>{const p=w(a),q=w(b);return Math.atan2(q.z-p.z,p.y-q.y)}
 function gira(n,f,alvo,k){pai.updateMatrixWorld(true);let d=alvo-ang(n,f);d=Math.atan2(Math.sin(d),Math.cos(d))*k;const o=N[n],ex=V(-1,0,0).transformDirection(pv.matrixWorld),q=new T.Quaternion().setFromAxisAngle(ex,d),Q=o.parent.getWorldQuaternion(new T.Quaternion());o.quaternion.premultiply(Q.clone().invert().multiply(q).multiply(Q))}
 const KF={RightUpLeg:['RightLeg',[0,.9],[.2,1.6],[.5,1.38],[.75,1.0],[1,.5]],RightLeg:['RightFoot',[0,.1],[.2,.95],[.5,1.2],[.75,.75],[1,.1]],LeftUpLeg:['LeftLeg',[0,-.5],[.22,-.75],[.5,-.35],[.75,.25],[1,.1]],LeftLeg:['LeftFoot',[0,-.9],[.22,-1.35],[.5,-1.85],[.75,-2.0],[1,-1.6]],LeftArm:['LeftForeArm',[0,.5],[.5,.95],[1,.4]],LeftForeArm:['LeftHand',[0,1.6],[.5,1.6],[1,1.5]],RightArm:['RightForeArm',[0,-.9],[.5,-.85],[1,-.6]],RightForeArm:['RightHand',[0,.1],[.5,.3],[1,.5]]}
 const em=(k,a)=>{for(let i=1;i<k.length;i++)if(a<=k[i][0]){let u=(a-k[i-1][0])/(k[i][0]-k[i-1][0]);u=u*u*(3-2*u);return k[i-1][1]+(k[i][1]-k[i-1][1])*u}return k.at(-1)[1]}
 // a = 0 a 1 do salto (-1 = no chão); cad = velocidade da passada
 return{g:pai,anda(dt,cad=1,a=-1){if(a<0)t+=dt*cad;mx.setTime(((a<0?t:8.5/16*D+a*.12*D)%D+D)%D);if(a>=0){const k=Math.min(1,a/.2,(1-a)/.2),K=k*k*(3-2*k);for(const n in KF)gira(n,KF[n][0],em(KF[n].slice(1),a),K)}else t=t%D}}}
