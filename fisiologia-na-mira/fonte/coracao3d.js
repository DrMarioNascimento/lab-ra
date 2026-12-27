import {T} from './k3.js'
import {abre} from './corredor.js'
import DADOS from './coracao.glb'
// Coração do Precisão cardíaca: modelo pronto (coracao.glb), só a face da frente, que é a que o jogo mostra.
// O modelo original, inteiro, é pesado e tem um vaso errado atrás; por isso aqui fica só o que aparece de frente.
// A torção da sístole é feita no sombreador e vale só para o músculo: o peso de cada vértice (0 nos vasos azuis grossos, 1 no músculo) vem gravado no arquivo.
export function criaCoracao(){const g=new T.Group,pai=new T.Group,U={tor:{value:0},rim:{value:.6},luz:{value:0}};pai.add(g);g.scale.setScalar(1.55);g.position.y=.08
 const vivo=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTor:U.tor,uRim:U.rim,uLuz:U.luz,uCr:{value:new T.Color('#ffc2d2')}});s.vertexShader='uniform float uTor;attribute float peso;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat kt=uTor*peso*smoothstep(.02,-.92,position.y);float ct=cos(kt),st=sin(kt);objectNormal.xz=mat2(ct,-st,st,ct)*objectNormal.xz;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz=mat2(ct,-st,st,ct)*transformed.xz;transformed.xz*=1.-uTor*.16*peso*smoothstep(.12,-.45,position.y);');s.fragmentShader='uniform float uRim,uLuz;uniform vec3 uCr;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=uCr*(fr*uRim*.45+uLuz*.16);')};return m}
 abre(DADOS).then(G=>{G.scene.updateMatrixWorld(true);const L=[];G.scene.traverse(o=>{if(o.isMesh)L.push(o)});for(const o of L){const a=o.geometry,n=a.attributes.position.count,num=(q,k)=>{const f=new Float32Array(n*k);for(let i=0;i<n;i++)for(let j=0;j<k;j++)f[i*k+j]=q.getComponent(i,j);return new T.BufferAttribute(f,k)}
   // o arquivo vem compactado em inteiros: passa posição e normal para números reais e já no tamanho final
   a.setAttribute('position',num(a.attributes.position,3));a.setAttribute('normal',num(a.attributes.normal,3));a.setAttribute('peso',new T.BufferAttribute(num(a.attributes.uv1,2).array.filter((_,i)=>i%2===0),1));a.deleteAttribute('uv1');a.applyMatrix4(o.matrixWorld);a.normalizeNormals()
   o.position.set(0,0,0);o.quaternion.identity();o.scale.set(1,1,1);o.frustumCulled=false;o.castShadow=o.receiveShadow=false;vivo(o.material);g.add(o)}})
 return{g:pai,U}}
