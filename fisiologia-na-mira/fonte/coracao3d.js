import {T,V,PI,malha,afina} from './k3.js'
// superfície em forma de coração: raio em cada direção, achado por bisseção
const F=(x,y,z)=>{const a=x*x+2.25*z*z+y*y-1;return a*a*a-x*x*y*y*y-.1125*z*z*y*y*y}
const raio=d=>{let a=.2,b=1.7;for(let i=0;i<26;i++){const m=(a+b)/2;F(d.x*m,d.y*m,d.z*m)<0?a=m:b=m}return a}
const forma=d=>{const r=raio(d),p=V(d.x*r,d.y*r,d.z*r*1.32);// ponta puxada para o lado esquerdo do coração e lóbulos desiguais
 const b=Math.max(0,-p.y+.15);p.x+=b*b*.16;p.y-=b*b*.1;if(p.x<0){p.y-=.05*Math.min(1,-p.x*2)}p.z+=.1*Math.max(0,.6-Math.abs(p.x-.25))*(d.z>0?1:.3);return p}
const dir=(az,el)=>V(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el))
export function criaCoracao(){const g=new T.Group,U={tor:{value:0},rim:{value:.6},luz:{value:0}}
 // torção do ventrículo na sístole + contorno de luz
 const vivo=(m,cr='#ff9fc0')=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTor:U.tor,uRim:U.rim,uLuz:U.luz,uCr:{value:new T.Color(cr)}});s.vertexShader='uniform float uTor;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat kt=uTor*smoothstep(.45,-1.,position.y);float ct=cos(kt),st=sin(kt);objectNormal.xz=mat2(ct,-st,st,ct)*objectNormal.xz;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.xz=mat2(ct,-st,st,ct)*transformed.xz;transformed.xz*=1.-uTor*.16*smoothstep(.6,-.2,position.y);');s.fragmentShader='uniform float uRim,uLuz;uniform vec3 uCr;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.6);totalEmissiveRadiance+=uCr*(fr*uRim+uLuz*.32);')};return m}
 const G=new T.SphereGeometry(1,150,110),p=G.attributes.position,co=new Float32Array(p.count*3),d=V(0,0),A=new T.Color('#d42f5c'),B=new T.Color('#a50f36'),C=new T.Color('#4d0824'),k=new T.Color;
 for(let i=0;i<p.count;i++){d.fromBufferAttribute(p,i).normalize();const q=forma(d),az=Math.atan2(d.x,d.z),esp=az*1.0+d.y*2.3;// fibras em espiral e sulco entre os ventrículos
  const baixo=T.MathUtils.smoothstep(-d.y,-.55,.1),fib=(Math.sin(esp*26)*.5+Math.sin(esp*41+d.y*9)*.5)*.0052*baixo,sul=az-(.26+.3*(-d.y)),su=d.z>0?Math.exp(-sul*sul/.012)*.032*T.MathUtils.smoothstep(-d.y,-.35,.05):0,at=Math.exp(-Math.pow((d.y-.36+.1*Math.abs(d.x))/.075,2))*.022;q.multiplyScalar(1+fib-su-at);p.setXYZ(i,q.x,q.y,q.z);const h=T.MathUtils.clamp((q.y+1)/1.9,0,1);k.copy(C).lerp(B,T.MathUtils.smoothstep(h,0,.45)).lerp(A,T.MathUtils.smoothstep(h,.45,1)*.85);k.multiplyScalar(1-su*9-at*8+fib*22);co.set([k.r,k.g,k.b],i*3)}
 G.setAttribute('color',new T.BufferAttribute(co,3));G.computeVertexNormals();const corpo=malha(G,vivo(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.4,clearcoat:.8,clearcoatRoughness:.22,sheen:.25,sheenColor:new T.Color('#ff9fc0'),sheenRoughness:.4})),false);g.add(corpo)
 // coronárias no traço do simulador Retorno Venoso: um tronco escuro que desce até a ponta e poucos ramos largos, com um fio claro no meio.
 // Cada vaso é uma fita baixa, deitada na superfície (largura w, altura h), para parecer um risco em relevo e não um arame.
 const esc=vivo(new T.MeshPhysicalMaterial({color:'#6f0f2a',roughness:.35,clearcoat:.7}),'#ff7a90'),cla=vivo(new T.MeshPhysicalMaterial({color:'#f6ab93',roughness:.45,clearcoat:.4}),'#ffd9c8'),
 sup=(a,e)=>{const c=forma(dir(a,e)),n=forma(dir(a+.02,e)).sub(c).cross(forma(dir(a,e+.02)).sub(c)).normalize();if(n.dot(c)<0)n.negate();return[c,n]},
 fita=(L,w0,w1,m,alt,sobe)=>{const cv=new T.CatmullRomCurve3(L.map(([a,e])=>V(a,e))),S=44,R=10,C=[],Nn=[],P=[],I=[];for(let i=0;i<=S;i++){const q=cv.getPoint(i/S),[c,n]=sup(q.x,q.y);C.push(c);Nn.push(n)}
  for(let i=0;i<=S;i++){const u=i/S,t=C[Math.min(S,i+1)].clone().sub(C[Math.max(0,i-1)]).normalize(),n=Nn[i],sd=n.clone().cross(t).normalize(),ponta=Math.min(1,(1-u)*7+.3,Math.sqrt(u*30)+.12),w=(w0+(w1-w0)*u)*ponta,h=w*alt;for(let j=0;j<R;j++){const an=j/R*2*PI,v=C[i].clone().addScaledVector(sd,Math.cos(an)*w).addScaledVector(n,Math.sin(an)*h+sobe*w);P.push(v.x,v.y,v.z)}}
  for(let i=0;i<S;i++)for(let j=0;j<R;j++){const a=i*R+j,b=i*R+(j+1)%R,c=a+R,d=b+R;I.push(a,c,b,b,c,d)}const G2=new T.BufferGeometry;G2.setAttribute('position',new T.Float32BufferAttribute(P,3));G2.setIndex(I);G2.computeVertexNormals();const o=malha(G2,m,false);o.material.side=T.DoubleSide;g.add(o)},
 risco=(L,w0,w1,fio=true)=>{fita(L,w0,w1,esc,.42,.1);if(fio)fita(L,w0*.36,w1*.36,cla,.5,1.25)}
 risco([[-.3,1.02],[-.1,.78],[.08,.5],[.22,.14],[.33,-.24],[.45,-.6],[.6,-.92]],.075,.036,false) // tronco, da base à ponta
 risco([[-.8,.6],[-.32,.7],[.18,.66],[.64,.5],[1.0,.24],[1.16,.02]],.056,.026) // ramo longo, em arco, por cima
 risco([[.1,.46],[-.16,.42],[-.46,.22],[-.64,-.04],[-.66,-.3]],.052,.024) // ramo da esquerda
 risco([[.2,.2],[.5,.18],[.8,.02],[.98,-.2]],.05,.024) // ramo do meio, à direita
 risco([[.33,-.22],[.56,-.3],[.74,-.48],[.8,-.7]],.044,.022,false) // ramo de baixo
 risco([[3.0,.7],[2.92,.25],[2.78,-.25],[2.62,-.7]],.064,.03,false);risco([[2.9,.2],[2.5,.05],[2.2,-.25]],.046,.022) // lado de trás
 // grandes vasos
 const ao=new T.MeshPhysicalMaterial({color:'#b81836',roughness:.3,clearcoat:.9}),az=new T.MeshPhysicalMaterial({color:'#3d74cf',roughness:.3,clearcoat:.9}),bo=(p,q,m,rx=0,rz=0)=>{const a=malha(new T.TorusGeometry(q,q*.2,10,28).rotateX(PI/2),m,false);a.position.copy(p);a.rotation.set(rx,0,rz);g.add(a);const f=new T.Mesh(new T.CircleGeometry(q*.92,24).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#5a0a1c',roughness:.8}));f.position.copy(p);f.rotation.set(rx,0,rz);g.add(f)};for(const m of[ao,az])vivo(m,m===ao?'#ffb0bc':'#cfe2ff')
 g.add(afina([V(-.02,.45,.02),V(-.1,.95,.05),V(.06,1.32,.0),V(.4,1.36,-.12),V(.62,1.08,-.24),V(.66,.7,-.36)],.205,.15,ao,50,20));for(const[x,y,z,h,i]of[[-.02,1.36,.02,1.68,-.1],[.18,1.44,-.04,1.74,.02],[.38,1.42,-.1,1.68,.12]]){g.add(afina([V(x,y,z),V(x+i*.5,(y+h)/2,z),V(x+i,h,z)],.075,.062,ao,10,12));bo(V(x+i,h,z),.062,ao,0,-i*1.4)}
 g.add(afina([V(.2,.5,.22),V(.22,.85,.24),V(.36,1.06,.14),V(.72,1.12,.02),V(1.0,1.04,-.08)],.185,.12,az,40,18));bo(V(1.0,1.04,-.08),.12,az,0,-1.75);g.add(afina([V(-.5,.4,-.05),V(-.54,.9,-.06),V(-.58,1.42,-.08)],.16,.14,az,20,18));bo(V(-.58,1.42,-.08),.14,az,0,.06)
 for(const[y,z]of[[.74,-.3],[.52,-.34]]){g.add(afina([V(.5,y-.08,z),V(.85,y,z-.02),V(1.12,y+.04,z)],.085,.07,ao,14,12));bo(V(1.12,y+.04,z),.07,ao,0,-1.5)}
 g.position.y=-.16;const pai=new T.Group;pai.add(g);return{g:pai,U}}
