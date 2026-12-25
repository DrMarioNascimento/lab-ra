import * as T from 'three'
// árvores prontas (ícones 3D da Vila). Para acrescentar: pôr o .webp em arvores/ e somar aqui
import cubos from './arvores/cubos.webp'
import dourada from './arvores/dourada.webp'
import redonda from './arvores/redonda.webp'
export const ARV=[redonda,dourada,cubos]
const chao=()=>{const g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);return g}
const tex=u=>new Promise(r=>{const i=new Image;i.onload=()=>{const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;r({t,a:i.width/i.height})};i.onerror=()=>r(null);i.src=u})
export function floresta(cena,n=20){const g=chao(),m=ARV.map(()=>{const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({alphaTest:.45,alphaToCoverage:true,toneMapped:false,side:T.DoubleSide}),n);o.frustumCulled=false;o.count=0;o.visible=false;cena.add(o);return o}),asp=ARV.map(()=>1)
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'rgba(10,30,20,.55)');q.addColorStop(1,'rgba(10,30,20,0)');x.fillStyle=q;x.fillRect(0,0,64,64);const s=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),n*ARV.length);s.frustumCulled=false;s.count=0;cena.add(s)
 ARV.forEach((u,i)=>tex(u).then(r=>{if(!r)return;m[i].material.map=r.t;m[i].material.needsUpdate=true;asp[i]=r.a;m[i].visible=true}))
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler,P=new T.Vector3(),S=new T.Vector3(),k=ARV.map(()=>0);let z=0
 // tipo, base (x,y,z), altura, inclinação para a câmera
 return{ini(){k.fill(0);z=0},poe(i,a,b,d,h,inc=0,som=1){i%=ARV.length;if(k[i]>=n)return;m[i].setMatrixAt(k[i]++,M.compose(P.set(a,b,d),Q.setFromEuler(E.set(inc,0,0)),S.set(h*asp[i],h,1)));if(som)s.setMatrixAt(z++,M.compose(P.set(a+h*.12,b+h*.012,d+h*.04),Q.identity(),S.set(h*.85,1,h*.34)))},fim(){m.forEach((o,i)=>{o.count=k[i];o.instanceMatrix.needsUpdate=true});s.count=z;s.instanceMatrix.needsUpdate=true}}}
