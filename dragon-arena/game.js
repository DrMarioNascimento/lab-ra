var pm=0,ed=1,mm=2;var va=1,gm=2,Vr=3,Ln=0,rn=1,ze=2,Hs=0,Gr=1,Vi=2,nd=3,id=4,xm=5;var Vs=100,_m=101,vm=102,ym=103,Mm=104,Sm=200,bm=201,Tm=202,Em=203,sd=204,rd=205,Am=206,wm=207,Rm=208,Cm=209,Pm=210,Im=211,Lm=212,Nm=213,Dm=214,zc=0,kc=1,Hc=2,vr=3,Vc=4,Gc=5,Wc=6,qc=7,od=0,Um=1,Om=2,vi=0,ad=1,cd=2,ld=3,ya=4,hd=5,ud=6,dd=7,Vu="attached",Fm="detached",fd=300,Gi=301,as=302,Ma=303,Sa=304,ns=1e3,Bn=1001,yr=1002,we=1003,Wr=1004;var ba=1005;var je=1006,_l=1007;var yi=1008;var An=1009,pd=1010,md=1011,qr=1012,vl=1013,ii=1014,Mn=1015,si=1016,yl=1017,Ml=1018,Gs=1020,gd=35902,xd=35899,_d=1021,vd=1022,Gn=1023,fi=1026,Mi=1027,Sl=1028,bl=1029,cs=1030,Tl=1031;var El=1033,Ta=33776,Ea=33777,Aa=33778,wa=33779,Al=35840,wl=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Nl=37488,Dl=37489,Ra=37490,Ul=37491,Ol=37808,Fl=37809,Bl=37810,zl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,ql=37817,Xl=37818,$l=37819,Yl=37820,jl=37821,Jl=36492,Zl=36494,Kl=36495,Ql=36283,th=36284,Ca=36285,eh=36286,nh=2200,Bm=2201,zm=2202,Ps=2300,Is=2301,Fc=2302,Gu=2303,ws=2400,Rs=2401,Oo=2402,ih=2500,km=2501,yd=0,Pa=1,Xr=2,Hm=3200;var sh=0,Vm=1,Wi="",Le="srgb",_n="srgb-linear",Fo="linear",_e="srgb";var Bc=7680;var Gm=519,Wm=512,qm=513,Xm=514,Md=515,$m=516,Ym=517,Sd=518,bd=519,Td=35044;var Ed="300 es",zn=2e3,Mr=2001;function rx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var ox={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ox.Float16Array=Float16Array);function ax(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Sr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jm(){let r=Sr("canvas");return r.style.display="block",r}var gp={},br=null;function Bo(...r){let t="THREE."+r.shift();br?br("log",t,...r):console.log(t,...r)}function Jm(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Nt(...r){r=Jm(r);let t="THREE."+r.shift();if(br)br("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ht(...r){r=Jm(r);let t="THREE."+r.shift();if(br)br("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function kn(...r){let t=r.join(" ");t in gp||(gp[t]=!0,Nt(...r))}function Zm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Km={[zc]:zc,[Hc]:Wc,[Vc]:Vc,[vr]:Gc,[kc]:kc,[Wc]:Hc,[qc]:qc,[Gc]:vr},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,Lo=Math.PI/180,Ls=180/Math.PI;function ri(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Xt(r,t,e){return Math.max(t,Math.min(e,r))}function Ad(r,t){return(r%t+t)%t}function cx(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function lx(r,t,e){return r!==t?(e-r)/(t-r):0}function No(r,t,e){return(1-e)*r+e*t}function hx(r,t,e,n){return No(r,t,1-Math.exp(-e*n))}function ux(r,t=1){return t-Math.abs(Ad(r,t*2)-t)}function dx(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function fx(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function px(r,t){return r+Math.floor(Math.random()*(t-r+1))}function mx(r,t){return r+Math.random()*(t-r)}function gx(r){return r*(.5-Math.random())}function xx(r){r!==void 0&&(xp=r);let t=xp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _x(r){return r*Lo}function vx(r){return r*Ls}function yx(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Mx(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Ia(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Sx(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),f=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*d,c*u,a*l);break;case"YZY":r.set(c*u,a*h,c*d,a*l);break;case"ZXZ":r.set(c*d,c*u,a*h,a*l);break;case"XZX":r.set(a*h,c*p,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*p,a*l);break;case"ZYZ":r.set(c*p,c*f,a*h,a*l);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Rd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var oh={DEG2RAD:Lo,RAD2DEG:Ls,generateUUID:ri,clamp:Xt,euclideanModulo:Ad,mapLinear:cx,inverseLerp:lx,lerp:No,damp:hx,pingpong:ux,smoothstep:dx,smootherstep:fx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:xx,degToRad:_x,radToDeg:vx,isPowerOfTwo:yx,ceilPowerOfTwo:Mx,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:Sx,normalize:Rd,denormalize:wd},Dd=class Dd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dd.prototype.isVector2=!0;var tt=Dd,nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+x*a}else{c=c*g+u*a,l=l*g+f*a,h=h*g+p*a,d=d*g+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-a*f,t[e+2]=l*p+h*f+a*u-c*d,t[e+3]=h*p-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),p=c(s/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_p.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_p.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uu.copy(this).projectOnVector(t),this.sub(uu)}reflect(t){return this.sub(uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var P=Ud,uu=new P,_p=new nn,Od=class Od{constructor(t,e,n,i,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],y=i[4],M=i[7],T=i[2],b=i[5],v=i[8];return s[0]=o*x+a*_+c*T,s[3]=o*m+a*y+c*b,s[6]=o*g+a*M+c*v,s[1]=l*x+h*_+d*T,s[4]=l*m+h*y+d*b,s[7]=l*g+h*M+d*v,s[2]=u*x+f*_+p*T,s[5]=u*m+f*y+p*b,s[8]=u*g+f*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*s,f=l*s-o*c,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(du.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(du.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(du.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Od.prototype.isMatrix3=!0;var $t=Od,du=new $t,vp=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yp=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bx(){let r={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(i.r=Ni(i.r),i.g=Ni(i.g),i.b=Ni(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wi?Fo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[_n]:{primaries:t,whitePoint:n,transfer:Fo,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:vp,fromXYZ:yp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}var te=bx();function Ni(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _r(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ks,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=Sr("canvas")),Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tx=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(fu(i[o].image)):s.push(fu(i[o]))}else s=fu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function fu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Ex=0,pu=new P,Je=class r extends ei{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Bn,i=Bn,s=je,o=yi,a=Gn,c=An,l=r.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ri(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=fd;Je.DEFAULT_ANISOTROPY=1;var Fd=class Fd{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(f+1)/2,T=(g+1)/2,b=(h+u)/4,v=(d+x)/4,S=(p+m)/4;return y>M&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=v/n):M>T?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=b/i,s=S/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=v/s,i=S/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fd.prototype.isVector4=!0;var de=Fd,$c=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Je({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends $c{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=we,this.minFilter=we,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xl=class xl{constructor(t,e,n,i,s,o,a,c,l,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,d,u,f,p,x,m)}set(t,e,n,i,s,o,a,c,l,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Qs.setFromMatrixColumn(t,0).length(),s=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ax,t,wx)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(n,Rn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(n,Rn)),Zi.normalize(),ec.crossVectors(Rn,Zi),i[0]=Zi.x,i[4]=ec.x,i[8]=Rn.x,i[1]=Zi.y,i[5]=ec.y,i[9]=Rn.y,i[2]=Zi.z,i[6]=ec.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],T=n[15],b=i[0],v=i[4],S=i[8],R=i[12],E=i[1],C=i[5],I=i[9],N=i[13],U=i[2],B=i[6],G=i[10],z=i[14],J=i[3],q=i[7],K=i[11],ot=i[15];return s[0]=o*b+a*E+c*U+l*J,s[4]=o*v+a*C+c*B+l*q,s[8]=o*S+a*I+c*G+l*K,s[12]=o*R+a*N+c*z+l*ot,s[1]=h*b+d*E+u*U+f*J,s[5]=h*v+d*C+u*B+f*q,s[9]=h*S+d*I+u*G+f*K,s[13]=h*R+d*N+u*z+f*ot,s[2]=p*b+x*E+m*U+g*J,s[6]=p*v+x*C+m*B+g*q,s[10]=p*S+x*I+m*G+g*K,s[14]=p*R+x*N+m*z+g*ot,s[3]=_*b+y*E+M*U+T*J,s[7]=_*v+y*C+M*B+T*q,s[11]=_*S+y*I+M*G+T*K,s[15]=_*R+y*N+M*z+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*f-l*u,y=a*f-l*d,M=a*u-c*d,T=o*f-l*h,b=o*u-c*h,v=o*d-a*h;return e*(x*_-m*y+g*M)-n*(p*_-m*T+g*b)+i*(p*y-x*T+g*v)-s*(p*M-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(s*h-a*c)+i*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,y=e*c-i*o,M=e*l-s*o,T=n*c-i*a,b=n*l-s*a,v=i*l-s*c,S=h*x-d*p,R=h*m-u*p,E=h*g-f*p,C=d*m-u*x,I=d*g-f*x,N=u*g-f*m,U=_*N-y*I+M*C+T*E-b*R+v*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(a*N-c*I+l*C)*B,t[1]=(i*I-n*N-s*C)*B,t[2]=(x*v-m*b+g*T)*B,t[3]=(u*b-d*v-f*T)*B,t[4]=(c*E-o*N-l*R)*B,t[5]=(e*N-i*E+s*R)*B,t[6]=(m*M-p*v-g*y)*B,t[7]=(h*v-u*M+f*y)*B,t[8]=(o*I-a*E+l*S)*B,t[9]=(n*E-e*I-s*S)*B,t[10]=(p*b-x*M+g*_)*B,t[11]=(d*M-h*b-f*_)*B,t[12]=(a*R-o*C-c*S)*B,t[13]=(e*C-n*R+i*S)*B,t[14]=(x*y-p*T-m*_)*B,t[15]=(h*T-d*y+u*_)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,u=s*l,f=s*h,p=s*d,x=o*h,m=o*d,g=a*d,_=c*l,y=c*h,M=c*d,T=n.x,b=n.y,v=n.z;return i[0]=(1-(x+g))*T,i[1]=(f+M)*T,i[2]=(p-y)*T,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(u+g))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(p+y)*v,i[9]=(m-_)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Qs.set(i[0],i[1],i[2]).length(),a=Qs.set(i[4],i[5],i[6]).length(),c=Qs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Zn.copy(this);let l=1/o,h=1/a,d=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,s,o,a=zn,c=!1){let l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===zn)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Mr)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=zn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===zn)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Mr)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xl.prototype.isMatrix4=!0;var Lt=xl,Qs=new P,Zn=new Lt,Ax=new P(0,0,0),wx=new P(1,1,1),Zi=new P,ec=new P,Rn=new P,Mp=new Lt,Sp=new nn,Di=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rx=0,bp=new P,tr=new nn,wi=new Lt,nc=new P,_o=new P,Cx=new P,Px=new nn,Tp=new P(1,0,0),Ep=new P(0,1,0),Ap=new P(0,0,1),wp={type:"added"},Ix={type:"removed"},er={type:"childadded",child:null},mu={type:"childremoved",child:null},gu=!0,xu=!0,Ue=class r extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new P,e=new Di,n=new nn,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new $t}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=gu,this.matrixWorldAutoUpdate=xu,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return bp.copy(t).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(_o,nc,this.up):wi.lookAt(nc,_o,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),tr.setFromRotationMatrix(wi),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wp),er.child=t,this.dispatchEvent(er),er.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ix),mu.child=t,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wp),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,Cx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xu=t}};Ue.DEFAULT_UP=new P(0,1,0);var en=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function _u(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Ad(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=_u(o,s,t+1/3),this.g=_u(o,s,t),this.b=_u(o,s,t-1/3)}return te.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Qm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return te.workingToColorSpace(un.copy(this),t),Math.round(Xt(un.r*255,0,255))*65536+Math.round(Xt(un.g*255,0,255))*256+Math.round(Xt(un.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(un.copy(this),e);let n=un.r,i=un.g,s=un.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Le){te.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,i=un.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(Ss),Kn.s===0&&(Kn.h=Ss.h),Ss.s===0&&(Ss.h=Kn.h);let n=No(Kn.h,Ss.h,e),i=No(Kn.s,Ss.s,e),s=No(Kn.l,Ss.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ct;Ct.NAMES=Qm;var Ho=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new P,Ri=new P,vu=new P,Ci=new P,nr=new P,ir=new P,Rp=new P,yu=new P,Mu=new P,Su=new P,bu=new de,Tu=new de,Eu=new de,bn=class r{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qn.subVectors(t,e),i.cross(Qn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Qn.subVectors(i,e),Ri.subVectors(n,e),vu.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ri),c=Qn.dot(vu),l=Ri.dot(Ri),h=Ri.dot(vu),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return bu.setScalar(0),Tu.setScalar(0),Eu.setScalar(0),bu.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),Eu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(bu,s.x),o.addScaledVector(Tu,s.y),o.addScaledVector(Eu,s.z),o}static isFrontFacing(t,e,n,i){return Qn.subVectors(n,e),Ri.subVectors(t,e),Qn.cross(Ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;nr.subVectors(i,n),ir.subVectors(s,n),yu.subVectors(t,n);let c=nr.dot(yu),l=ir.dot(yu);if(c<=0&&l<=0)return e.copy(n);Mu.subVectors(t,i);let h=nr.dot(Mu),d=ir.dot(Mu);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(nr,o);Su.subVectors(t,s);let f=nr.dot(Su),p=ir.dot(Su);if(p>=0&&f<=p)return e.copy(s);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ir,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Rp.subVectors(s,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Rp,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},me=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vo),sc.subVectors(this.max,vo),sr.subVectors(t.a,vo),rr.subVectors(t.b,vo),or.subVectors(t.c,vo),!Au(Nx,sr,rr,or,sc)))return!1;Ki.subVectors(rr,sr),Qi.subVectors(or,rr),bs.subVectors(sr,or);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-bs.z,bs.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,bs.z,0,-bs.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-bs.y,bs.x,0];return Au(e,sr,rr,or,sc)?(rc.crossVectors(Ki,Qi),e=[rc.x,rc.y,rc.z],Au(e,sr,rr,or,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new P,new P,new P,new P,new P,new P,new P,new P],ti=new P,ic=new me,sr=new P,rr=new P,or=new P,Ki=new P,Qi=new P,bs=new P,vo=new P,sc=new P,rc=new P,Ts=new P,Nx=[1,0,0,0,1,0,0,0,1];function Au(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ts.fromArray(r,s);let a=i.x*Math.abs(Ts.x)+i.y*Math.abs(Ts.y)+i.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var qe=new P,oc=new tt,Dx=0,De=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.array)}};var Ar=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ux=new me,yo=new P,wu=new P,Tn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ux.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(wu)),this.expandByPoint(yo.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ox=0,Fn=new Lt,Ru=new Ue,ar=new P,Cn=new me,Mo=new me,hi=new P,ac=new P,cc=new P,Ie=class r extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rx(t)?wr:Ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(ac.addVectors(this.boundingBox.min,Cn.min),cc.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ac),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(ac.addVectors(Cn.min,Mo.min),cc.addVectors(Cn.max,Mo.max),Cn.expandByPoint(ac),Cn.expandByPoint(cc)):(Cn.expandByPoint(Mo.min),Cn.expandByPoint(Mo.max))}Cn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)hi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(hi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hi.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),hi.add(ar)),i=Math.max(i,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;let h=new P,d=new P,u=new P,f=new tt,p=new tt,x=new tt,m=new P,g=new P;function _(R,E,C){l[R]=l[E]=l[C]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,C),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(I),a[R].add(m),a[E].add(m),a[C].add(m),c[R].add(g),c[E].add(g),c[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){let C=y[R],I=C.start,N=C.count;for(let U=I,B=Math.min(t.count,I+N);U<B;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new P,T=new P,b=new P,v=new P;function S(R){b.fromBufferAttribute(i,R),v.copy(b);let E=a[R];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,E);let I=T.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,E=n.count;R<E;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,o=new P,a=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new De(u,h,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ns=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Td,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Cp(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ri()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var gn=new P,is=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?rh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.data.array)}},Cu=new P,Fx=new P,Bx=new $t,xn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cu.subVectors(n,e).cross(Fx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bx.getNormalMatrix(t),i=this.coplanarPoint(Cu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zx=0,vn=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Gr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=rd,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rr=class extends vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cr,So=new P,lr=new P,hr=new P,ur=new tt,bo=new tt,tg=new Lt,lc=new P,To=new P,hc=new P,Pp=new tt,Pu=new tt,Ip=new tt,Go=class extends Ue{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ns(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new is(n,3,0,!1)),cr.setAttribute("uv",new is(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lr.setFromMatrixScale(this.matrixWorld),tg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lr.multiplyScalar(-hr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;uc(lc.set(-.5,-.5,0),hr,o,lr,i,s),uc(To.set(.5,-.5,0),hr,o,lr,i,s),uc(hc.set(.5,.5,0),hr,o,lr,i,s),Pp.set(0,0),Pu.set(1,0),Ip.set(1,1);let a=t.ray.intersectTriangle(lc,To,hc,!1,So);if(a===null&&(uc(To.set(-.5,.5,0),hr,o,lr,i,s),Pu.set(0,1),a=t.ray.intersectTriangle(lc,hc,To,!1,So),a===null))return;let c=t.ray.origin.distanceTo(So);c<t.near||c>t.far||e.push({distance:c,point:So.clone(),uv:bn.getInterpolation(So,lc,To,hc,Pp,Pu,Ip,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function uc(r,t,e,n,i,s){ur.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(bo.x=s*ur.x-i*ur.y,bo.y=i*ur.x+s*ur.y):bo.copy(ur),r.copy(t),r.x+=bo.x,r.y+=bo.y,r.applyMatrix4(tg)}var Ii=new P,Iu=new P,dc=new P,fc=new P,ni=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Iu.copy(t).add(e).multiplyScalar(.5),dc.copy(e).sub(t).normalize(),fc.copy(this.origin).sub(Iu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(dc),a=fc.dot(this.direction),c=-fc.dot(dc),l=fc.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Iu).addScaledVector(dc,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),i=Ii.dot(Ii)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(c),T=Math.abs(l),b=Math.abs(h),v,S,R,E,C,I,N,U,B,G,z,J;if(M>=T&&M>=b?(R=c,I=d,B=p,J=g,c>=0?(v=l,S=h,E=u,C=f,N=x,U=m,G=_,z=y):(v=h,S=l,E=f,C=u,N=m,U=x,G=y,z=_)):T>=b?(R=l,I=u,B=x,J=_,l>=0?(v=h,S=c,E=f,C=d,N=m,U=p,G=y,z=g):(v=c,S=h,E=d,C=f,N=p,U=m,G=g,z=y)):(R=h,I=f,B=m,J=y,h>=0?(v=c,S=l,E=d,C=u,N=p,U=x,G=g,z=_):(v=l,S=c,E=u,C=d,N=x,U=p,G=_,z=g)),R===0)return null;let q=v/R,K=S/R,ot=1/R,St=E-q*I,Gt=C-K*I,$=N-q*B,at=U-K*B,Tt=G-q*J,Ot=z-K*J,gt=Tt*at-Ot*$,Ft=St*Ot-Gt*Tt,Se=$*Gt-at*St;if(i){if(gt<0||Ft<0||Se<0)return null}else if((gt<0||Ft<0||Se<0)&&(gt>0||Ft>0||Se>0))return null;let zt=gt+Ft+Se;if(zt===0)return null;let jt=ot*(gt*I+Ft*B+Se*J);return(zt>0?jt<0:jt>0)?null:this.at(jt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lp=new Lt,Es=new ni,pc=new Tn,Np=new P,mc=new P,gc=new P,xc=new P,Dp=new P,Up=new P,Op=new P,_c=new tt,vc=new tt,yc=new tt,Lu=new de,Mc=new de,Fp=new P,Sc=new P,Jt=class extends Ue{constructor(t=new Ie,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){Mc.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=c[l];d!==0&&(Lu.fromBufferAttribute(o[l],e),a?Mc.addScaledVector(Lu,d):Mc.addScaledVector(Lu.sub(n),d))}n.add(Mc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),Es.copy(t.ray).recast(t.near),!(pc.containsPoint(Es.origin)===!1&&(Es.intersectSphere(pc,Np)===null||Es.origin.distanceToSquared(Np)>(t.far-t.near)**2))&&(Lp.copy(s).invert(),Es.copy(t.ray).applyMatrix4(Lp),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=y;M<T;M+=3){let b=a.getX(M),v=a.getX(M+1),S=a.getX(M+2);i=bc(this,g,t,n,l,h,d,b,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);i=bc(this,o,t,n,l,h,d,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=y;M<T;M+=3){let b=M,v=M+1,S=M+2;i=bc(this,g,t,n,l,h,d,b,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,y=m+1,M=m+2;i=bc(this,o,t,n,l,h,d,_,y,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function kx(r,t,e,n,i,s,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===Ln,a),c===null)return null;Sc.copy(a),Sc.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Sc);return l<e.near||l>e.far?null:{distance:l,point:Sc.clone(),object:r}}function bc(r,t,e,n,i,s,o,a,c,l){r.getVertexAttribute("position",a,mc),r.getVertexAttribute("position",c,gc),r.getVertexAttribute("position",l,xc);let h=kx(r,t,e,n,mc,gc,xc,Fp);if(h){let d=new P;bn.getBarycoord(Fp,mc,gc,xc,d),i&&(r.getVertexAttribute("uv",a,_c),r.getVertexAttribute("uv",c,vc),r.getVertexAttribute("uv",l,yc),h.uv=new tt().addScaledVector(_c,d.x).addScaledVector(vc,d.y).addScaledVector(yc,d.z)),s&&(r.getVertexAttribute("uv1",a,_c),r.getVertexAttribute("uv1",c,vc),r.getVertexAttribute("uv1",l,yc),h.uv1=new tt().addScaledVector(_c,d.x).addScaledVector(vc,d.y).addScaledVector(yc,d.z)),o&&(r.getVertexAttribute("normal",a,Dp),r.getVertexAttribute("normal",c,Up),r.getVertexAttribute("normal",l,Op),h.normal=new P().addScaledVector(Dp,d.x).addScaledVector(Up,d.y).addScaledVector(Op,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new P,materialIndex:0};bn.getNormal(mc,gc,xc,u.normal),h.face=u,h.barycoord=d}return h}var Eo=new de,Bp=new de,zp=new de,kp=new de,Ao=new de,Tc=new P,Nu=new Tn,Hp=new Lt,Du=new ni,Wo=class extends Jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new me),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nu.copy(this.boundingSphere),Nu.applyMatrix4(i),t.ray.intersectsSphere(Nu)!==!1&&(Hp.copy(i).invert(),Du.copy(t.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&Du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Du)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ao.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ao),n.x=Ao.x,n.y=Ao.y,n.z=Ao.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Bp.fromBufferAttribute(i.attributes.skinIndex,t),zp.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Eo.copy(e),e.set(0,0,0,0)):(Eo.set(e.x,e.y,e.z,1),e.set(0,0,0)),Eo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=zp.getComponent(s);if(o!==0){let a=Bp.getComponent(s);kp.copy(Eo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(kp,o)}}return e.isVector4&&(e.w=Eo.w),e.applyMatrix4(this.bindMatrixInverse)}},Cr=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pr=class extends Je{constructor(t=null,e=1,n=1,i,s,o,a,c,l=we,h=we,d,u){super(null,o,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vp=new Lt,Hx=new Lt,qo=class r{constructor(t=[],e=[]){this.uuid=ri(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Lt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Hx;Vp.multiplyMatrices(a,e[s]),Vp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Pr(e,t,t,Gn,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(Nt("Skeleton: No bone found with UUID:",s),o=new Cr),this.bones.push(o),this.boneInverses.push(new Lt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Ui=class extends De{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},dr=new Lt,Gp=new Lt,Ec=[],Wp=new me,Vx=new Lt,wo=new Jt,Ro=new Tn,Xo=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Wp.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Wp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Ro.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),t.ray.intersectsSphere(Ro)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,dr),Gp.multiplyMatrices(n,dr),wo.matrixWorld=Gp,wo.raycast(t,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=s,c.object=this,e.push(c)}Ec.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(i*this.count),i,this.count,Sl,Mn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Tn,Gx=new tt(.5,.5),Ac=new P,ss=class{constructor(t=new xn,e=new xn,n=new xn,i=new xn,s=new xn,o=new xn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],y=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-o,f-h,g-p,T-_).normalize(),i[1].setComponents(l+o,f+h,g+p,T+_).normalize(),i[2].setComponents(l+a,f+d,g+x,T+y).normalize(),i[3].setComponents(l-a,f-d,g-x,T-y).normalize(),n)i[4].setComponents(c,u,m,M).normalize(),i[5].setComponents(l-c,f-u,g-m,T-M).normalize();else if(i[4].setComponents(l-c,f-u,g-m,T-M).normalize(),e===zn)i[5].setComponents(l+c,f+u,g+m,T+M).normalize();else if(e===Mr)i[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Gx.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ac.x=i.normal.x>0?t.max.x:t.min.x,Ac.y=i.normal.y>0?t.max.y:t.min.y,Ac.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qp=new Lt,jc=class r{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];qp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ss),n[i].setFromProjectionMatrix(qp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ss),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ir=class extends vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jc=new P,Zc=new P,Xp=new Lt,Co=new ni,wc=new Tn,Uu=new P,$p=new P,Ds=class extends Ue{constructor(t=new Ie,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Jc.fromBufferAttribute(e,i-1),Zc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jc.distanceTo(Zc);t.setAttribute("lineDistance",new ce(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(i),wc.radius+=s,t.ray.intersectsSphere(wc)===!1)return;Xp.copy(i).invert(),Co.copy(t.ray).applyMatrix4(Xp);let a=s/i.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=h.getX(x),_=h.getX(x+1),y=Rc(this,t,Co,c,g,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Rc(this,t,Co,c,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=l){let g=Rc(this,t,Co,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Rc(this,t,Co,c,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Rc(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(Jc.fromBufferAttribute(a,i),Zc.fromBufferAttribute(a,s),e.distanceSqToSegment(Jc,Zc,Uu,$p)>n)return;Uu.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(Uu);if(!(l<t.near||l>t.far))return{distance:l,point:$p.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Yp=new P,jp=new P,$o=class extends Ds{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Yp.fromBufferAttribute(e,i),jp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yp.distanceTo(jp);t.setAttribute("lineDistance",new ce(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Ds{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jp=new Lt,Wu=new ni,Cc=new Tn,Pc=new P,jo=class extends Ue{constructor(t=new Ie,e=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(i),Cc.radius+=s,t.ray.intersectsSphere(Cc)===!1)return;Jp.copy(i).invert(),Wu.copy(t.ray).applyMatrix4(Jp);let a=s/i.getMaxScaleOnAxis(),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=l.getX(p);Pc.fromBufferAttribute(d,m),Zp(Pc,m,c,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)Pc.fromBufferAttribute(d,p),Zp(Pc,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zp(r,t,e,n,i,s,o){let a=Wu.distanceSqToPoint(r);if(a<e){let c=new P;Wu.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends Je{constructor(t=[],e=Gi,n,i,s,o,a,c,l,h){super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends Je{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Je{constructor(t,e,n=ii,i,s,o,a=we,c=we,l,h=fi,d=1){if(h!==fi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends Oi{constructor(t,e=ii,n=Gi,i,s,o=we,a=we,c,l=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class r extends Ie{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function p(x,m,g,_,y,M,T,b,v,S,R){let E=M/v,C=T/S,I=M/2,N=T/2,U=b/2,B=v+1,G=S+1,z=0,J=0,q=new P;for(let K=0;K<G;K++){let ot=K*C-N;for(let St=0;St<B;St++){let Gt=St*E-I;q[x]=Gt*_,q[m]=ot*y,q[g]=U,l.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(St/v),d.push(1-K/S),z+=1}}for(let K=0;K<S;K++)for(let ot=0;ot<v;ot++){let St=u+ot+B*K,Gt=u+ot+B*(K+1),$=u+(ot+1)+B*(K+1),at=u+(ot+1)+B*K;c.push(St,Gt,at),c.push(Gt,$,at),J+=6}a.addGroup(f,J,R),f+=J,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mi=class r extends Ie{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function _(){let M=new P,T=new P,b=0,v=(e-t)/n;for(let S=0;S<=s;S++){let R=[],E=S/s,C=E*(e-t)+t;for(let I=0;I<=i;I++){let N=I/i,U=N*c+a,B=Math.sin(U),G=Math.cos(U);T.x=C*B,T.y=-E*n+m,T.z=C*G,d.push(T.x,T.y,T.z),M.set(B,v,G).normalize(),u.push(M.x,M.y,M.z),f.push(N,1-E),R.push(p++)}x.push(R)}for(let S=0;S<i;S++)for(let R=0;R<s;R++){let E=x[R][S],C=x[R+1][S],I=x[R+1][S+1],N=x[R][S+1];(t>0||R!==0)&&(h.push(E,C,N),b+=3),(e>0||R!==s-1)&&(h.push(C,I,N),b+=3)}l.addGroup(g,b,0),g+=b}function y(M){let T=p,b=new tt,v=new P,S=0,R=M===!0?t:e,E=M===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let I=0;I<=i;I++){let U=I/i*c+a,B=Math.cos(U),G=Math.sin(U);v.x=R*G,v.y=m*E,v.z=R*B,d.push(v.x,v.y,v.z),u.push(0,E,0),b.x=B*.5+.5,b.y=G*.5*E+.5,f.push(b.x,b.y),p++}for(let I=0;I<i;I++){let N=T+I,U=C+I;M===!0?h.push(U,U+1,N):h.push(U+1,U,N),S+=3}l.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class r extends mi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kc=class r extends Ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new P,M=new P,T=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],M),f(e[b+2],T),c(y,M,T,_)}function c(_,y,M,T){let b=T+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let R=_.clone().lerp(M,S/b),E=y.clone().lerp(M,S/b),C=b-S;for(let I=0;I<=C;I++)I===0&&S===b?v[S][I]=R:v[S][I]=R.clone().lerp(E,I/C)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let E=Math.floor(R/2);R%2===0?(u(v[S][E+1]),u(v[S+1][E]),u(v[S][E])):(u(v[S][E+1]),u(v[S+1][E+1]),u(v[S+1][E]))}}function l(_){let y=new P;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(_),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){let _=new P;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(M,1-T)}p(),d()}function d(){for(let _=0;_<o.length;_+=6){let y=o[_+0],M=o[_+2],T=o[_+4],b=Math.max(y,M,T),v=Math.min(y,M,T);b>.9&&v<.1&&(y<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new P,y=new P,M=new P,T=new P,b=new tt,v=new tt,S=new tt;for(let R=0,E=0;R<s.length;R+=9,E+=6){_.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),b.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),T.copy(_).add(y).add(M).divideScalar(3);let C=m(T);x(b,E+0,_,C),x(v,E+2,y,C),x(S,E+4,M,C)}}function x(_,y,M,T){T<0&&_.x===1&&(o[y]=_.x-1),M.x===0&&M.z===0&&(o[y]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new tt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],o=[],a=new P,c=new Lt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Xt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Xt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends In{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new tt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends Ur{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Kp=new P,Qp=new P,Ou=new Cd,Fu=new Cd,Bu=new Cd,tl=class extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Qp.subVectors(i[0],i[1]).add(i[0]),l=Qp);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Kp.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Kp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ou.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,x,m),Fu.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,x,m),Bu.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Fu.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Bu.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ou.calc(c),Fu.calc(c),Bu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tm(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function Wx(r,t){let e=1-r;return e*e*t}function qx(r,t){return 2*(1-r)*r*t}function Xx(r,t){return r*r*t}function Do(r,t,e,n){return Wx(r,t)+qx(r,e)+Xx(r,n)}function $x(r,t){let e=1-r;return e*e*e*t}function Yx(r,t){let e=1-r;return 3*e*e*r*t}function jx(r,t){return 3*(1-r)*r*r*t}function Jx(r,t){return r*r*r*t}function Uo(r,t,e,n,i){return $x(r,t)+Yx(r,e)+jx(r,n)+Jx(r,i)}var Qo=class extends In{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,i.x,s.x,o.x,a.x),Uo(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends In{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Uo(t,i.x,s.x,o.x,a.x),Uo(t,i.y,s.y,o.y,a.y),Uo(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends In{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends In{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends In{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Do(t,i.x,s.x,o.x),Do(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends In{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Do(t,i.x,s.x,o.x),Do(t,i.y,s.y,o.y),Do(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(tm(a,c.x,l.x,h.x,d.x),tm(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new tt().fromArray(i))}return this}},qu=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:tl,CubicBezierCurve:Qo,CubicBezierCurve3:el,EllipseCurve:Ur,LineCurve:ta,LineCurve3:nl,QuadraticBezierCurve:ea,QuadraticBezierCurve3:il,SplineCurve:na}),sl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new qu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ia=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ea(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Qo(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){let l=new Ur(t,e,n,i,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Or=class extends ia{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ia().fromJSON(i))}return this}};function Zx(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=eg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=n_(r,t,s,e)),r.length>80*e){a=r[0],c=r[1];let h=a,d=c;for(let u=e;u<i;u+=e){let f=r[u],p=r[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return sa(s,o,e,a,c,l,0),o}function eg(r,t,e,n,i){let s;if(i===f_(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=em(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=em(o/n|0,r[o],r[o+1],s);return s&&Fr(s,s.next)&&(oa(s),s=s.next),s}function Us(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||Ne(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sa(r,t,e,n,i,s,o){if(!r)return;!o&&s&&a_(r,n,i,s);let a=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Qx(r,n,i,s):Kx(r)){t.push(c.i,r.i,l.i),oa(r),r=l.next,a=l.next;continue}if(r=l,r===a){o?o===1?(r=t_(Us(r),t),sa(r,t,e,n,i,s,2)):o===2&&e_(r,t,e,n,i,s):sa(Us(r),t,e,n,i,s,1);break}}}function Kx(r){let t=r.prev,e=r,n=r.next;if(Ne(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,s,o),d=Math.min(a,c,l),u=Math.max(i,s,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Po(i,a,s,c,o,l,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qx(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ne(i,s,o)>=0)return!1;let a=i.x,c=s.x,l=o.x,h=i.y,d=s.y,u=o.y,f=Math.min(a,c,l),p=Math.min(h,d,u),x=Math.max(a,c,l),m=Math.max(h,d,u),g=Xu(f,p,t,e,n),_=Xu(x,m,t,e,n),y=r.prevZ,M=r.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Po(a,h,c,d,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Po(a,h,c,d,l,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Po(a,h,c,d,l,u,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Po(a,h,c,d,l,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t_(r,t){let e=r;do{let n=e.prev,i=e.next.next;!Fr(n,i)&&ig(n,e,e.next,i)&&ra(n,i)&&ra(i,n)&&(t.push(n.i,e.i,i.i),oa(e),oa(e.next),e=r=i),e=e.next}while(e!==r);return Us(e)}function e_(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h_(o,a)){let c=sg(o,a);o=Us(o,o.next),c=Us(c,c.next),sa(o,t,e,n,i,s,0),sa(c,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function n_(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:r.length,l=eg(r,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(l_(l))}i.sort(i_);for(let s=0;s<i.length;s++)e=s_(i[s],e);return e}function i_(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function s_(r,t){let e=r_(r,t);if(!e)return t;let n=sg(e,r);return Us(n,n.next),Us(e,e.next)}function r_(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(Fr(r,e))return e;do{if(Fr(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let d=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ng(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){let d=Math.abs(i-e.y)/(n-e.x);ra(e,r)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&o_(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function o_(r,t){return Ne(r.prev,r,t.prev)<0&&Ne(t.next,r,r.next)<0}function a_(r,t,e,n){let i=r;do i.z===0&&(i.z=Xu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,c_(i)}function c_(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Xu(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function l_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ng(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function Po(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&ng(r,t,e,n,i,s,o,a)}function h_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!u_(r,t)&&(ra(r,t)&&ra(t,r)&&d_(r,t)&&(Ne(r.prev,r,t.prev)||Ne(r,t.prev,t))||Fr(r,t)&&Ne(r.prev,r,r.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Fr(r,t){return r.x===t.x&&r.y===t.y}function ig(r,t,e,n){let i=Lc(Ne(r,t,e)),s=Lc(Ne(r,t,n)),o=Lc(Ne(e,n,r)),a=Lc(Ne(e,n,t));return!!(i!==s&&o!==a||i===0&&Ic(r,e,t)||s===0&&Ic(r,n,t)||o===0&&Ic(e,r,n)||a===0&&Ic(e,t,n))}function Ic(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Lc(r){return r>0?1:r<0?-1:0}function u_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&ig(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ra(r,t){return Ne(r.prev,r,r.next)<0?Ne(r,t,r.next)>=0&&Ne(r,r.prev,t)>=0:Ne(r,t,r.prev)<0||Ne(r,r.next,t)<0}function d_(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function sg(r,t){let e=$u(r.i,r.x,r.y),n=$u(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function em(r,t,e,n){let i=$u(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $u(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f_(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Yu=class{static triangulate(t,e,n=2){return Zx(t,e,n)}},Cs=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];nm(t),im(n,t);let o=t.length;e.forEach(nm);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,im(n,e[c]);let a=Yu.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function nm(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function im(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var aa=class r extends Ie{constructor(t=new Or([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(i,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:p_,y,M=!1,T,b,v,S;if(g){y=g.getSpacedPoints(h),M=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Q),b=new P,v=new P,S=new P}u||(m=0,f=0,p=0,x=0);let R=a.extractPoints(l),E=R.shape,C=R.holes;!Cs.isClockWise(E)&&(E=E.reverse());for(let Q=0,ht=C.length;Q<ht;Q++){let rt=C[Q];Cs.isClockWise(rt)&&(C[Q]=rt.reverse())}function N(Q){let rt=10000000000000001e-36,Et=Q[0];for(let mt=1;mt<=Q.length;mt++){let Yt=mt%Q.length,Ut=Q[Yt],ne=Ut.x-Et.x,oe=Ut.y-Et.y,fe=ne*ne+oe*oe,F=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Ge=rt*F*F;if(fe<=Ge){Q.splice(Yt,1),mt--;continue}Et=Ut}}N(E),C.forEach(N);let U=C.length,B=E;for(let Q=0;Q<U;Q++){let ht=C[Q];E=E.concat(ht)}function G(Q,ht,rt){return ht||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,rt)}let z=E.length;function J(Q,ht,rt){let Et,mt,Yt,Ut=Q.x-ht.x,ne=Q.y-ht.y,oe=rt.x-Q.x,fe=rt.y-Q.y,F=Ut*Ut+ne*ne,Ge=Ut*fe-ne*oe;if(Math.abs(Ge)>Number.EPSILON){let ie=Math.sqrt(F),be=Math.sqrt(oe*oe+fe*fe),ct=ht.x-ne/ie,Fe=ht.y+Ut/ie,kt=rt.x-fe/be,qt=rt.y+oe/be,L=((kt-ct)*fe-(qt-Fe)*oe)/(Ut*fe-ne*oe);Et=ct+Ut*L-Q.x,mt=Fe+ne*L-Q.y;let A=Et*Et+mt*mt;if(A<=2)return new tt(Et,mt);Yt=Math.sqrt(A/2)}else{let ie=!1;Ut>Number.EPSILON?oe>Number.EPSILON&&(ie=!0):Ut<-Number.EPSILON?oe<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(fe)&&(ie=!0),ie?(Et=-ne,mt=Ut,Yt=Math.sqrt(F)):(Et=Ut,mt=ne,Yt=Math.sqrt(F/2))}return new tt(Et/Yt,mt/Yt)}let q=[];for(let Q=0,ht=B.length,rt=ht-1,Et=Q+1;Q<ht;Q++,rt++,Et++)rt===ht&&(rt=0),Et===ht&&(Et=0),q[Q]=J(B[Q],B[rt],B[Et]);let K=[],ot,St=q.concat();for(let Q=0,ht=U;Q<ht;Q++){let rt=C[Q];ot=[];for(let Et=0,mt=rt.length,Yt=mt-1,Ut=Et+1;Et<mt;Et++,Yt++,Ut++)Yt===mt&&(Yt=0),Ut===mt&&(Ut=0),ot[Et]=J(rt[Et],rt[Yt],rt[Ut]);K.push(ot),St=St.concat(ot)}let Gt;if(m===0)Gt=Cs.triangulateShape(B,C);else{let Q=[],ht=[];for(let rt=0;rt<m;rt++){let Et=rt/m,mt=f*Math.cos(Et*Math.PI/2),Yt=p*Math.sin(Et*Math.PI/2)+x;for(let Ut=0,ne=B.length;Ut<ne;Ut++){let oe=G(B[Ut],q[Ut],Yt);Ft(oe.x,oe.y,-mt),Et===0&&Q.push(oe)}for(let Ut=0,ne=U;Ut<ne;Ut++){let oe=C[Ut];ot=K[Ut];let fe=[];for(let F=0,Ge=oe.length;F<Ge;F++){let ie=G(oe[F],ot[F],Yt);Ft(ie.x,ie.y,-mt),Et===0&&fe.push(ie)}Et===0&&ht.push(fe)}}Gt=Cs.triangulateShape(Q,ht)}let $=Gt.length,at=p+x;for(let Q=0;Q<z;Q++){let ht=u?G(E[Q],St[Q],at):E[Q];M?(v.copy(T.normals[0]).multiplyScalar(ht.x),b.copy(T.binormals[0]).multiplyScalar(ht.y),S.copy(y[0]).add(v).add(b),Ft(S.x,S.y,S.z)):Ft(ht.x,ht.y,0)}for(let Q=1;Q<=h;Q++)for(let ht=0;ht<z;ht++){let rt=u?G(E[ht],St[ht],at):E[ht];M?(v.copy(T.normals[Q]).multiplyScalar(rt.x),b.copy(T.binormals[Q]).multiplyScalar(rt.y),S.copy(y[Q]).add(v).add(b),Ft(S.x,S.y,S.z)):Ft(rt.x,rt.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){let ht=Q/m,rt=f*Math.cos(ht*Math.PI/2),Et=p*Math.sin(ht*Math.PI/2)+x;for(let mt=0,Yt=B.length;mt<Yt;mt++){let Ut=G(B[mt],q[mt],Et);Ft(Ut.x,Ut.y,d+rt)}for(let mt=0,Yt=C.length;mt<Yt;mt++){let Ut=C[mt];ot=K[mt];for(let ne=0,oe=Ut.length;ne<oe;ne++){let fe=G(Ut[ne],ot[ne],Et);M?Ft(fe.x,fe.y+y[h-1].y,y[h-1].x+rt):Ft(fe.x,fe.y,d+rt)}}}Tt(),Ot();function Tt(){let Q=i.length/3;if(u){let ht=0,rt=z*ht;for(let Et=0;Et<$;Et++){let mt=Gt[Et];Se(mt[2]+rt,mt[1]+rt,mt[0]+rt)}ht=h+m*2,rt=z*ht;for(let Et=0;Et<$;Et++){let mt=Gt[Et];Se(mt[0]+rt,mt[1]+rt,mt[2]+rt)}}else{for(let ht=0;ht<$;ht++){let rt=Gt[ht];Se(rt[2],rt[1],rt[0])}for(let ht=0;ht<$;ht++){let rt=Gt[ht];Se(rt[0]+z*h,rt[1]+z*h,rt[2]+z*h)}}n.addGroup(Q,i.length/3-Q,0)}function Ot(){let Q=i.length/3,ht=0;gt(B,ht),ht+=B.length;for(let rt=0,Et=C.length;rt<Et;rt++){let mt=C[rt];gt(mt,ht),ht+=mt.length}n.addGroup(Q,i.length/3-Q,1)}function gt(Q,ht){let rt=Q.length;for(;--rt>=0;){let Et=rt,mt=rt-1;mt<0&&(mt=Q.length-1);for(let Yt=0,Ut=h+m*2;Yt<Ut;Yt++){let ne=z*Yt,oe=z*(Yt+1),fe=ht+Et+ne,F=ht+mt+ne,Ge=ht+mt+oe,ie=ht+Et+oe;zt(fe,F,Ge,ie)}}}function Ft(Q,ht,rt){c.push(Q),c.push(ht),c.push(rt)}function Se(Q,ht,rt){jt(Q),jt(ht),jt(rt);let Et=i.length/3,mt=_.generateTopUV(n,i,Et-3,Et-2,Et-1);le(mt[0]),le(mt[1]),le(mt[2])}function zt(Q,ht,rt,Et){jt(Q),jt(ht),jt(Et),jt(ht),jt(rt),jt(Et);let mt=i.length/3,Yt=_.generateSideWallUV(n,i,mt-6,mt-3,mt-2,mt-1);le(Yt[0]),le(Yt[1]),le(Yt[3]),le(Yt[1]),le(Yt[2]),le(Yt[3])}function jt(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function le(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m_(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new qu[i.type]().fromJSON(i)),new r(n,t.options)}},p_={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new tt(s,o),new tt(a,c),new tt(l,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new tt(o,1-c),new tt(l,1-d),new tt(u,1-p),new tt(x,1-g)]:[new tt(a,1-c),new tt(h,1-d),new tt(f,1-p),new tt(m,1-g)]}};function m_(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ca=class r extends Ie{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Xt(i,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,d=new P,u=new tt,f=new P,p=new P,x=new P,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let y=n+_*h*i,M=Math.sin(y),T=Math.cos(y);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*T,o.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),a.push(u.x,u.y);let v=c[3*b+0]*M,S=c[3*b+1],R=c[3*b+0]*T;l.push(v,S,R)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let M=y+_*t.length,T=M,b=M+t.length,v=M+t.length+1,S=M+1;s.push(T,b,S),s.push(v,S,b)}this.setIndex(s),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Br=class r extends Kc{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},la=class r extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*u-o;for(let y=0;y<l;y++){let M=y*d-s;p.push(M,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let y=_+l*g,M=_+l*(g+1),T=_+1+l*(g+1),b=_+1+l*g;f.push(y,M,b),f.push(M,T,b)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ha=class r extends Ie{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/i,f=new P,p=new tt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=s+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,M=_+n+1,T=_+n+2,b=_+1;a.push(y,M,b),a.push(M,T,b)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Hn=class r extends Ie{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new P,u=new P,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=o+y*a,T=t*Math.cos(M),b=Math.sqrt(t*t-T*T),v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let R=S/e,E=i+R*s;d.x=-b*Math.cos(E),d.y=T,d.z=b*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(R+v,1-y),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],T=h[g+1][_],b=h[g+1][_+1];(g!==0||o>0)&&f.push(y,M,b),(g!==n-1||c<Math.PI)&&f.push(M,T,b)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class r extends Ie{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],u=new P,f=new P,p=new P;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let _=g/i*s;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,y=(i+1)*(x-1)+m,M=(i+1)*x+m;c.push(g,_,M),c.push(_,y,M)}this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ws(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(sm(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(sm(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function fn(r){let t={};for(let e=0;e<r.length;e++){let n=Ws(r[e]);for(let i in n)t[i]=n[i]}return t}function sm(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function g_(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Pd(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var rg={clone:Ws,merge:fn},x_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=g_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new de().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rl=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yn=class extends dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ol=class extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function es(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Io(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function v_(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function rm(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function y_(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var xi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends xi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ws,endingEnd:ws}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rs:s=t,a=2*e-n;break;case Oo:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rs:o=t,c=2*n-e;break;case Oo:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let T=0;T!==a;++T)s[T]=g*o[h+T]+_*o[l+T]+y*o[c+T]+M*o[d+T];return s}},ua=class extends xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*d+o[c+u]*h;return s}},ll=class extends xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends xi{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)s[m]=o[l+m]*x+o[c+m]*p;return s}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=f*u+p*2,_=d[g],y=d[g+1],M=t*u+p*2,T=h[M],b=h[M+1],v=S_(n,e,_,T,i);s[p]=og(v,x,y,b,m)}return s}};function og(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function M_(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function S_(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=og(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let c=M_(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Io(t.settings)&&(n.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ps:e=this.InterpolantFactoryMethodDiscrete;break;case Is:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break;case Gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Io(this.settings)&&(om(this.settings.inTangents,t),om(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Io(this.settings)&&(am(this.settings.inTangents,t),am(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ht("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&ax(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Fc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Io(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function om(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function am(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Is;var Fi=class extends En{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ps;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};da.prototype.ValueTypeName="color";var Bi=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Bi.prototype.ValueTypeName="number";var ul=class extends xi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(s,0,o,l-a,o,l,c);return s}},zi=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends En{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ps;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};rs.prototype.ValueTypeName="vector";var Os=class{constructor(t="",e=-1,n=[],i=ih){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(T_(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=v_(c);c=rm(c,1,h),l=rm(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Bi(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function b_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return da;case"quaternion":return zi;case"bool":case"boolean":return Fi;case"string":return ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function T_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=b_(r.type);if(r.times===void 0){let n=[],i=[];y_(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),Io(r.settings)&&(e.settings={inTangents:es(r.settings.inTangents,Float32Array),outTangents:es(r.settings.outTangents,Float32Array)}),e}var di={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(cm(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!cm(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function cm(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var dl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ag=new dl,_i=class{constructor(t){this.manager=t!==void 0?t:ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},ju=class extends Error{constructor(t,e){super(t),this.response=e}},zr=class extends _i{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=di.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(Li[t]!==void 0){Li[t].push({onLoad:e,onProgress:n,onError:i});return}Li[t]=[],Li[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,m=new ReadableStream({start(g){_();function _(){d.read().then(({done:y,value:M})=>{if(y)g.close();else{x+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,v=h.length;b<v;b++){let S=h[b];S.onProgress&&S.onProgress(T)}g.enqueue(M),_()}},y=>{g.error(y)})}}});return new Response(m)}else throw new ju(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{di.add(`file:${t}`,l);let h=Li[t];delete Li[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Li[t];if(h===void 0)throw this.manager.itemError(t),l;delete Li[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fr=new WeakMap,fl=class extends _i{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=di.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=fr.get(o);d===void 0&&(d=[],fr.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=Sr("img");function c(){h(),e&&e(this);let d=fr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}fr.delete(this),s.manager.itemEnd(t)}function l(d){h(),i&&i(d),di.remove(`image:${t}`);let u=fr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}fr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),di.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Fs=class extends _i{constructor(t){super(t)}load(t,e,n,i){let s=new Je,o=new fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},os=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zu=new Lt,lm=new P,hm=new P,kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lm.setFromMatrixPosition(t.matrixWorld),e.position.copy(lm),hm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;t.coordinateSystem===Mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nc=new P,Dc=new nn,ui=new P,pa=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nc,Dc,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Dc,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Nc,Dc,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nc,Dc,ui.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new P,um=new tt,dm=new tt,Ye=class extends pa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,um,dm),e.subVectors(dm,um)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ju=class extends kr{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ls*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends os{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Zu=class extends kr{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},Bs=class extends os{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zs=class extends pa{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ku=class extends kr{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ga=class extends os{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Hi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var ku=new WeakMap,xa=class extends _i{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Nt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Nt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=di.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{ku.has(o)===!0?(i&&i(ku.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(l),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),ku.set(c,l),di.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});di.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=-90,mr=1,Hr=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ye(pr,mr,t,e);i.layers=this.layers,this.add(i);let s=new Ye(pr,mr,t,e);s.layers=this.layers,this.add(s);let o=new Ye(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new Ye(pr,mr,t,e);a.layers=this.layers,this.add(a);let c=new Ye(pr,mr,t,e);c.layers=this.layers,this.add(c);let l=new Ye(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ml=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){nn.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;nn.multiplyQuaternionsFlat(t,o,t,e,t,n),nn.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=e+a;t[c]=t[c]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Id="\\[\\]\\.:\\/",E_=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",A_="[^"+Id.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",Ld),R_=/(WCOD+)?/.source.replace("WCOD",A_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),I_=new RegExp("^"+w_+R_+C_+P_+"$"),L_=["material","materials","bones","map"],Uc=["__proto__","constructor","prototype"],Qu=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E_,"")}static parseTrackName(t){let e=I_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);L_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uc.includes(n)||Uc.includes(e.objectIndex)||Uc.includes(i)||Uc.includes(s)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Qu;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),c={endingStart:ws,endingEnd:ws};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Bm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let c=(t-s)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case km:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ih:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===zm;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===nh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){let l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings,s=i.endingStart,o=i.endingEnd;if(n?(i.endingStart=Rs,i.endingEnd=Rs):(t?i.endingStart=this.zeroSlopeAtStart?Rs:ws:i.endingStart=Oo,e?i.endingEnd=this.zeroSlopeAtEnd?Rs:ws:i.endingEnd=Oo),i.endingStart!==s||i.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=e,a[1]=s+t,c[1]=n,this}},N_=new Float32Array(1),_a=class extends ei{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let d=0;d!==s;++d){let u=i[d],f=u.name,p=h.get(f);if(p!==void 0)++p.referenceCount,o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let x=e&&e._propertyBindings[d].binding.parsedPath;p=new ml(ye.create(n,f,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),o[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip.get(i);this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s.get(e);if(o===void 0)o={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,s.set(e,o);else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o.get(s),c=a.knownActions,l=c[c.length-1],h=t._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),t._byClipCacheIndex=null;let d=a.actionByRoot,u=(t._localRoot||this._root).uuid;d.delete(u),c.length===0&&o.delete(s),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i.get(e);o===void 0&&(o=new Map,i.set(e,o)),o.set(n,t),t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o.get(i),c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),a.delete(s),a.size===0&&o.delete(i)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new ua(new Float32Array(2),new Float32Array(2),1,N_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Os.findByName(i,t):t,a=o!==null?o.uuid:t,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ih),c!==void 0){let d=c.actionByRoot.get(s);if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new gl(this,o,e,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Os.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(i)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i.get(n);if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,d=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,e[h]=d,e.pop(),this._removeInactiveBindingsForAction(l)}i.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(e);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,s=i.get(e);if(s!==void 0)for(let o of s.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Bd=class Bd{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Bd.prototype.isMatrix2=!0;var td=Bd;var fm=new P,Oc=new P,gr=new P,xr=new P,Hu=new P,D_=new P,U_=new P,sn=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){fm.subVectors(t,this.start),Oc.subVectors(this.end,this.start);let n=Oc.dot(Oc);if(n===0)return 0;let s=Oc.dot(fm)/n;return e&&(s=Xt(s,0,1)),s}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=D_,n=U_){let i=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;gr.subVectors(l,a),xr.subVectors(h,c),Hu.subVectors(a,c);let d=gr.dot(gr),u=xr.dot(xr),f=xr.dot(Hu);if(d<=i&&u<=i)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(d<=i)s=0,o=f/u,o=Xt(o,0,1);else{let p=gr.dot(Hu);if(u<=i)o=0,s=Xt(-p/d,0,1);else{let x=gr.dot(xr),m=d*u-x*x;m!==0?s=Xt((x*f-p*u)/m,0,1):s=0,o=(x*s+f)/u,o<0?(o=0,s=Xt(-p/d,0,1)):o>1&&(o=1,s=Xt((x-p)/d,0,1))}}return e.copy(a).addScaledVector(gr,s),n.copy(c).addScaledVector(xr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Nd(r,t,e,n){let i=O_(n);switch(e){case _d:return r*t;case Sl:return r*t/i.components*i.byteLength;case bl:return r*t/i.components*i.byteLength;case cs:return r*t*2/i.components*i.byteLength;case Tl:return r*t*2/i.components*i.byteLength;case vd:return r*t*3/i.components*i.byteLength;case Gn:return r*t*4/i.components*i.byteLength;case El:return r*t*4/i.components*i.byteLength;case Ta:case Ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Aa:case wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wl:case Cl:return Math.max(r,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(r,8)*Math.max(t,8)/2;case Pl:case Il:case Nl:case Dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ll:case Ra:case Ul:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Jl:case Zl:case Kl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ql:case th:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ca:case eh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O_(r){switch(r){case An:case pd:return{byteLength:1,components:1};case qr:case md:case si:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case ii:case vl:case Mn:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cg(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function F_(r){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,d),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(r.bindBuffer(h,c),u.length===0)r.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}var B_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Z_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,av=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Cv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ov=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$v=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ly=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ky=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:B_,alphahash_pars_fragment:z_,alphamap_fragment:k_,alphamap_pars_fragment:H_,alphatest_fragment:V_,alphatest_pars_fragment:G_,aomap_fragment:W_,aomap_pars_fragment:q_,batching_pars_vertex:X_,batching_vertex:$_,begin_vertex:Y_,beginnormal_vertex:j_,bsdfs:J_,iridescence_fragment:Z_,bumpmap_pars_fragment:K_,clipping_planes_fragment:Q_,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:ev,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Cv,envmap_vertex:vv,fog_vertex:yv,fog_pars_vertex:Mv,fog_fragment:Sv,fog_pars_fragment:bv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Av,lights_lambert_pars_fragment:wv,lights_pars_begin:Rv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Ov,lights_fragment_maps:Fv,lights_fragment_end:Bv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:qv,map_particle_fragment:Xv,map_particle_pars_fragment:$v,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Jv,morphcolor_vertex:Zv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ty,normal_fragment_begin:ey,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:ly,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:dy,premultiplied_alpha_fragment:fy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:yy,shadowmap_vertex:My,shadowmask_pars_fragment:Sy,skinbase_vertex:by,skinning_pars_vertex:Ty,skinning_vertex:Ey,skinnormal_vertex:Ay,specularmap_fragment:wy,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ly,uv_pars_fragment:Ny,uv_pars_vertex:Dy,uv_vertex:Uy,worldpos_vertex:Oy,background_vert:Fy,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:ky,cube_vert:Hy,cube_frag:Vy,depth_vert:Gy,depth_frag:Wy,distance_vert:qy,distance_frag:Xy,equirect_vert:$y,equirect_frag:Yy,linedashed_vert:jy,linedashed_frag:Jy,meshbasic_vert:Zy,meshbasic_frag:Ky,meshlambert_vert:Qy,meshlambert_frag:tM,meshmatcap_vert:eM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:oM,meshphysical_vert:aM,meshphysical_frag:cM,meshtoon_vert:lM,meshtoon_frag:hM,points_vert:uM,points_frag:dM,shadow_vert:fM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},Da=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new pi(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Hs});s.uniforms.tEquirect.value=e;let o=new Jt(i,s),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=je),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},lh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Jt(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(r,t,e){return new Da(r,{minFilter:yi,generateMipmaps:t,type:si,colorSpace:_n,depthBuffer:e})}function Yr(r,t,e){return new gi({name:r,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:rn,blending:Hs,depthTest:!1,depthWrite:!1})}function cg(r){return Yr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lg(r){return Yr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xM=256,hg=256,_M=512,Hd=class{constructor(t){this._cubeMapGenerator=new lh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Ia(6/s),16),xM),a=Math.min(2*o,hg),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hh(o,!1,!1),n.texture.minFilter=je);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vM());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Gi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ia(i),hg),_M);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vM(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:fn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:fn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:fn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:fn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:fn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:fn([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:fn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:fn([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:fn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:fn([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:fn([Mt.common,Mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:fn([Mt.lights,Mt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ah={r:0,b:0,g:0},yM=new Lt,Pg=new $t;Pg.set(-1,0,0,0,1,0,0,0,1);function MM(r,t,e,n,i,s){let o=new Ct(0),a=i===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,p=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Gi||v===as||v===Ma||v===Sa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=t.get(b)}return b}function m(T){let b=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Hd(r)),v.renderTarget=p.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(T){let b=!1,v=x(T);v===null?y(o,a):v&&v.isColor&&(y(v,1),b=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(T,b){let v=x(b);v&&v.isCubeTexture?(l===void 0&&(l=new Jt(new pi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Ws(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pg),l.material.toneMapped=te.getTransfer(v.colorSpace)!==_e,(h!==v||d!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Jt(new la(2,2),new gi({name:"BackgroundMaterial",uniforms:Ws(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=te.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,b){T.getRGB(ah,Pd(r)),e.buffers.color.setClear(ah.r,ah.g,ah.b,b,s)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,y(o,a)},render:g,addToRenderList:_,dispose:M}}function SM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(C,I,N,U,B){let G=!1,z=d(C,U,N,I);s!==z&&(s=z,l(s.object)),G=f(C,U,N,B),G&&p(C,U,N,B),B!==null&&t.update(B,r.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(C,I,N,U),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function d(C,I,N,U){let B=U.wireframe===!0,G=n[I.id];G===void 0&&(G={},n[I.id]=G);let z=C.isInstancedMesh===!0?C.id:0,J=G[z];J===void 0&&(J={},G[z]=J);let q=J[N.id];q===void 0&&(q={},J[N.id]=q);let K=q[B];return K===void 0&&(K=u(c()),q[B]=K),K}function u(C){let I=[],N=[],U=[];for(let B=0;B<e;B++)I[B]=0,N[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,I,N,U){let B=s.attributes,G=I.attributes,z=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ot=B[q],St=G[q];if(St===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function p(C,I,N,U){let B={},G=I.attributes,z=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ot=G[q];ot===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));let St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),B[q]=St,z++}s.attributes=B,s.attributesNum=z,s.index=U}function x(){let C=s.newAttributes;for(let I=0,N=C.length;I<N;I++)C[I]=0}function m(C){g(C,0)}function g(C,I){let N=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;N[C]=1,U[C]===0&&(r.enableVertexAttribArray(C),U[C]=1),B[C]!==I&&(r.vertexAttribDivisor(C,I),B[C]=I)}function _(){let C=s.newAttributes,I=s.enabledAttributes;for(let N=0,U=I.length;N<U;N++)I[N]!==C[N]&&(r.disableVertexAttribArray(N),I[N]=0)}function y(C,I,N,U,B,G,z){z===!0?r.vertexAttribIPointer(C,I,N,B,G):r.vertexAttribPointer(C,I,N,U,B,G)}function M(C,I,N,U){x();let B=U.attributes,G=N.getAttributes(),z=I.defaultAttributeValues;for(let J in G){let q=G[J];if(q.location>=0){let K=B[J];if(K===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let ot=K.normalized,St=K.itemSize,Gt=t.get(K);if(Gt===void 0)continue;let $=Gt.buffer,at=Gt.type,Tt=Gt.bytesPerElement,Ot=at===r.INT||at===r.UNSIGNED_INT||K.gpuType===vl;if(K.isInterleavedBufferAttribute){let gt=K.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Se=K.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)g(q.location+zt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let zt=0;zt<q.locationSize;zt++)y(q.location+zt,St/q.locationSize,at,ot,Ft*Tt,(Se+St/q.locationSize*zt)*Tt,Ot)}else{if(K.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt,K.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<q.locationSize;gt++)m(q.location+gt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let gt=0;gt<q.locationSize;gt++)y(q.location+gt,St/q.locationSize,at,ot,St*Tt,St/q.locationSize*gt*Tt,Ot)}}else if(z!==void 0){let ot=z[J];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(q.location,ot);break;case 3:r.vertexAttrib3fv(q.location,ot);break;case 4:r.vertexAttrib4fv(q.location,ot);break;default:r.vertexAttrib1fv(q.location,ot)}}}}_()}function T(){R();for(let C in n){let I=n[C];for(let N in I){let U=I[N];for(let B in U){let G=U[B];for(let z in G)h(G[z].object),delete G[z];delete U[B]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let N in I){let U=I[N];for(let B in U){let G=U[B];for(let z in G)h(G[z].object),delete G[z];delete U[B]}}delete n[C.id]}function v(C){for(let I in n){let N=n[I];for(let U in N){let B=N[U];if(B[C.id]===void 0)continue;let G=B[C.id];for(let z in G)h(G[z].object),delete G[z];delete B[C.id]}}}function S(C){for(let I in n){let N=n[I],U=C.isInstancedMesh===!0?C.id:0,B=N[U];if(B!==void 0){for(let G in B){let z=B[G];for(let J in z)h(z[J].object),delete z[J];delete B[G]}delete N[U],Object.keys(N).length===0&&delete n[I]}}}function R(){E(),o=!0,s!==i&&(s=i,l(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function bM(r,t,e){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function TM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Gn&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==An&&v!==Mn&&!S&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:b}}function EM(r){let t=this,e=null,n=0,i=!1,s=!1,o=new xn,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):l();else{let _=s?0:n,y=_*4,M=g.clippingState||null;c.value=M,M=h(p,u,y,f);for(let T=0;T!==y;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=f;y!==x;++y,M+=4)o.copy(d[y]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ug=256,AM=3,wM=20,Ig=256,Lg=16,RM=3,CM=new P,PM=new Ct,uh=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=CM}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(PM));let m=new Hr(n,i,h);return m.position.copy(a),m.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ug,Ia(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===as?this._setSize(t.image.length===0?ug:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-AM;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=IM(),this._integrationMaterial=LM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Lg);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-RM)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Ig*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=NM());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function IM(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ig}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LM(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function NM(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function DM(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ma||f===Sa)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Da(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ma||f===Sa,x=f===Gi||f===as;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new uh(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new uh(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Ma?u.mapping=Gi:f===Sa&&(u.mapping=as),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function UM(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function OM(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,y=m.count>=65535?wr:Ar,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let E=v[S+0],C=v[S+1],I=v[S+2];T[R++]=E,T[R++]=C,T[R++]=C,T[R++]=I,T[R++]=I,T[R++]=E}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let R=v+0,E=v+1,C=v+2;T[S++]=R,T[S++]=E,T[S++]=E,T[S++]=C,T[S++]=C,T[S++]=R}}M.version=g;let b=s.get(p);b&&t.remove(b),s.set(p,M)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function FM(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,u){r.drawElements(n,u,s,d*o),e.update(u,n,1)}function l(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function BM(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zM(r,t,e){let n=new WeakMap,i=new de;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*d),v=new zo(b,M,T,d);v.type=Mn,v.needsUpdate=!0;let S=y*4;for(let E=0;E<d;E++){let C=m[E],I=g[E],N=_[E],U=M*T*4*E;for(let B=0;B<C.count;B++){let G=B*S;f===!0&&(i.fromBufferAttribute(C,B),b[U+G+0]=i.x,b[U+G+1]=i.y,b[U+G+2]=i.z,b[U+G+3]=0),p===!0&&(i.fromBufferAttribute(I,B),b[U+G+4]=i.x,b[U+G+5]=i.y,b[U+G+6]=i.z,b[U+G+7]=0),x===!0&&(i.fromBufferAttribute(N,B),b[U+G+8]=i.x,b[U+G+9]=i.y,b[U+G+10]=i.z,b[U+G+11]=N.itemSize===4?i.w:1)}}u={count:d,texture:v,size:new tt(M,T)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function kM(r,t,e,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var HM={[ad]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[ld]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[ud]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function VM(r,t,e,n,i,s){let o=new Pn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ie;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let d=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,d),f=new zs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,y=[],M=!1,T=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),c!==null&&c.setSize(b,v);for(let S=0;S<y.length;S++){let R=y[S];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=o.width,S=o.height;y.length>0&&a===null&&(a=new Pn(v,S,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new Pn(v,S,{type:si,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&y.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new Oi(v,S),s===!0&&(l.format=Mi,l.type=Gs)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(v,S),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(b,v){if(m||b.toneMapping===vi&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,R=v.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let R=o,E=a;for(let C=0;C<y.length;C++){let I=y[C];I.enabled!==!1&&(I.render(b,E,R,S),I.needsSwap!==!1&&(R=E,E=E===a?c:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,d.defines={},te.getTransfer(p)===_e&&(d.defines.SRGB_TRANSFER="");let C=HM[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Ng=new Je,Dg=new Oi(1,1),Ug=new Zo(1),Og=new zo,Fg=new Yc,Bg=new Jo,dg=[],fg=[],pg=new Float32Array(16),mg=new Float32Array(9),gg=new Float32Array(4);function jr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=dg[i];if(s===void 0&&(s=new Float32Array(i),dg[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ke(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Qe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ph(r,t){let e=fg[t];e===void 0&&(e=new Int32Array(t),fg[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function GM(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function WM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2fv(this.addr,t),Qe(e,t)}}function qM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;r.uniform3fv(this.addr,t),Qe(e,t)}}function XM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4fv(this.addr,t),Qe(e,t)}}function $M(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;gg.set(n),r.uniformMatrix2fv(this.addr,!1,gg),Qe(e,n)}}function YM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;mg.set(n),r.uniformMatrix3fv(this.addr,!1,mg),Qe(e,n)}}function jM(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;pg.set(n),r.uniformMatrix4fv(this.addr,!1,pg),Qe(e,n)}}function JM(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ZM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2iv(this.addr,t),Qe(e,t)}}function KM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3iv(this.addr,t),Qe(e,t)}}function QM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4iv(this.addr,t),Qe(e,t)}}function tS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function eS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;r.uniform2uiv(this.addr,t),Qe(e,t)}}function nS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;r.uniform3uiv(this.addr,t),Qe(e,t)}}function iS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;r.uniform4uiv(this.addr,t),Qe(e,t)}}function mh(r){return r.version===0&&(r.compareFunction=bd,r.needsUpdate=!0),r}function sS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=mh(Dg):s=Ng,e.setTexture2D(t||s,i)}function rS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fg,i)}function oS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=mh(Ug):s=Bg,e.setTextureCube(t||s,i)}function aS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Og,i)}function cS(r){switch(r){case 5126:return GM;case 35664:return WM;case 35665:return qM;case 35666:return XM;case 35674:return $M;case 35675:return YM;case 35676:return jM;case 5124:case 35670:return JM;case 35667:case 35671:return ZM;case 35668:case 35672:return KM;case 35669:case 35673:return QM;case 5125:return tS;case 36294:return eS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return aS}}function lS(r,t){r.uniform1fv(this.addr,t)}function hS(r,t){let e=jr(t,this.size,2);r.uniform2fv(this.addr,e)}function uS(r,t){let e=jr(t,this.size,3);r.uniform3fv(this.addr,e)}function dS(r,t){let e=jr(t,this.size,4);r.uniform4fv(this.addr,e)}function fS(r,t){let e=jr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function pS(r,t){let e=jr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function mS(r,t){let e=jr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function gS(r,t){r.uniform1iv(this.addr,t)}function xS(r,t){r.uniform2iv(this.addr,t)}function _S(r,t){r.uniform3iv(this.addr,t)}function vS(r,t){r.uniform4iv(this.addr,t)}function yS(r,t){r.uniform1uiv(this.addr,t)}function MS(r,t){r.uniform2uiv(this.addr,t)}function SS(r,t){r.uniform3uiv(this.addr,t)}function bS(r,t){r.uniform4uiv(this.addr,t)}function TS(r,t,e){let n=this.cache,i=t.length,s=ph(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Qe(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=mh(Dg):o=Ng;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function ES(r,t,e){let n=this.cache,i=t.length,s=ph(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Qe(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Fg,s[o])}function AS(r,t,e){let n=this.cache,i=t.length,s=ph(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Qe(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=mh(Ug):o=Bg;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function wS(r,t,e){let n=this.cache,i=t.length,s=ph(e,i);Ke(n,s)||(r.uniform1iv(this.addr,s),Qe(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Og,s[o])}function RS(r){switch(r){case 5126:return lS;case 35664:return hS;case 35665:return uS;case 35666:return dS;case 35674:return fS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return xS;case 35668:case 35672:return _S;case 35669:case 35673:return vS;case 5125:return yS;case 36294:return MS;case 36295:return SS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return wS}}var Vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cS(e.type)}},Gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RS(e.type)}},Wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},zd=/(\w+)(\])?(\[|\.)?/g;function xg(r,t){r.seq.push(t),r.map[t.id]=t}function CS(r,t,e){let n=r.name,i=n.length;for(zd.lastIndex=0;;){let s=zd.exec(n),o=zd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){xg(e,l===void 0?new Vd(a,r,t):new Gd(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Wd(a),xg(e,d)),e=d}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);CS(a,c,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function _g(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var PS=37297,IS=0;function LS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vg=new $t;function NS(r){te._getMatrix(vg,te.workingColorSpace,r);let t=`mat3( ${vg.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case Fo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function yg(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+LS(r.getShaderSource(t),a)}else return s}function DS(r,t){let e=NS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var US={[ad]:"Linear",[cd]:"Reinhard",[ld]:"Cineon",[ya]:"ACESFilmic",[ud]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function OS(r,t){let e=US[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new P;function FS(){te.getLuminanceCoefficients(ch);let r=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function zS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Na(r){return r!==""}function Mg(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sg(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var HS=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(r){return r.replace(HS,VS)}function VS(r,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qd(e)}var GS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bg(r){return r.replace(GS,WS)}function WS(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Tg(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qS={[va]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function XS(r){return qS[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $S={[as]:"ENVMAP_MODE_REFRACTION"};function YS(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":$S[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jS={[od]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[Om]:"ENVMAP_BLENDING_ADD"};function JS(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":jS[r.combine]||"ENVMAP_BLENDING_NONE"}function ZS(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=XS(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=YS(e),d=JS(e),u=BS(e),f=zS(s),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Na).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(x=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==vi?OS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,DS("linearToOutputTexel",e.outputColorSpace),FS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=qd(o),o=Mg(o,e),o=Sg(o,e),a=qd(a),a=Mg(a,e),a=Sg(a,e),o=bg(o),a=bg(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,y=g+m+a,M=_g(i,i.VERTEX_SHADER,_),T=_g(i,i.FRAGMENT_SHADER,y);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(M)||"",N=i.getShaderInfoLog(T)||"",U=C.trim(),B=I.trim(),G=N.trim(),z=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,T);else{let q=yg(i,M,"vertex"),K=yg(i,T,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+q+`
`+K)}else U!==""?Nt("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&(J=!1);J&&(E.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:G,prefix:m}})}i.deleteShader(M),i.deleteShader(T),v=new $r(i,p),S=kS(i,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,PS)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var KS=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $d(t),e.set(t,n)),n}},$d=class{constructor(t){this.id=KS++,this.code=t,this.usedTimes=0}};function QS(r){return r===cs||r===Ra||r===Ca}function tb(r,t,e,n,i,s){let o=new ko,a=new Xd,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,R,E,C,I){let N=E.fog,U=C.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,G),J=u[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ot=K!==void 0?K.length:0,St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let Gt,$,at,Tt;if(J){let vt=bi[J];Gt=vt.vertexShader,$=vt.fragmentShader}else{Gt=v.vertexShader,$=v.fragmentShader;let vt=a.getVertexShaderStage(v),Kt=a.getFragmentShaderStage(v);a.update(v,vt,Kt),at=vt.id,Tt=Kt.id}let Ot=r.getRenderTarget(),gt=r.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,Se=C.isBatchedMesh===!0,zt=!!v.map,jt=!!v.matcap,le=!!z,Q=le&&z.isPMREMTexture===!0,ht=!!v.aoMap,rt=!!v.lightMap,Et=!!v.bumpMap&&v.wireframe===!1,mt=!!v.normalMap,Yt=!!v.displacementMap,Ut=!!v.emissiveMap,ne=!!v.metalnessMap,oe=!!v.roughnessMap,fe=v.anisotropy>0,F=v.clearcoat>0,Ge=v.diffuseRoughness>0,ie=v.dispersion>0,be=v.retroreflectivity>0,ct=v.iridescence>0,Fe=v.sheen>0,kt=v.transmission>0,qt=fe&&!!v.anisotropyMap,L=F&&!!v.clearcoatMap,A=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,et=Ge&&!!v.diffuseRoughnessMap,Z=ct&&!!v.iridescenceMap,lt=ct&&!!v.iridescenceThicknessMap,dt=Fe&&!!v.sheenColorMap,Y=Fe&&!!v.sheenRoughnessMap,j=!!v.specularMap,ut=!!v.specularColorMap,At=!!v.specularIntensityMap,D=kt&&!!v.transmissionMap,X=kt&&!!v.thicknessMap,nt=!!v.gradientMap,st=!!v.alphaMap,xt=v.alphaTest>0,_t=!!v.alphaHash,Vt=!!v.extensions,it=vi;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(it=r.toneMapping);let Zt=Q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,It={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:$,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Se,batchingColor:Se&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Ot===null?r.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:jt,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:Q,envMapMaxLod:Q?Zt.length-1:null,envMapSize:Q?Zt[0].width:null,aoMap:ht,lightMap:rt,bumpMap:Et,normalMap:mt,displacementMap:Yt,emissiveMap:Ut,normalMapObjectSpace:mt&&v.normalMapType===Vm,normalMapTangentSpace:mt&&v.normalMapType===sh,packedNormalMap:mt&&v.normalMapType===sh&&QS(v.normalMap.format),metalnessMap:ne,roughnessMap:oe,anisotropy:fe,anisotropyMap:qt,clearcoat:F,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:k,diffuseRoughness:Ge,diffuseRoughnessMap:et,dispersion:ie,retroreflection:be,iridescence:ct,iridescenceMap:Z,iridescenceThicknessMap:lt,sheen:Fe,sheenColorMap:dt,sheenRoughnessMap:Y,specularMap:j,specularColorMap:ut,specularIntensityMap:At,transmission:kt,transmissionMap:D,thicknessMap:X,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Gr&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:xt,alphaHash:_t,combine:v.combine,mapUv:zt&&f(v.map.channel),aoMapUv:ht&&f(v.aoMap.channel),lightMapUv:rt&&f(v.lightMap.channel),bumpMapUv:Et&&f(v.bumpMap.channel),normalMapUv:mt&&f(v.normalMap.channel),displacementMapUv:Yt&&f(v.displacementMap.channel),emissiveMapUv:Ut&&f(v.emissiveMap.channel),metalnessMapUv:ne&&f(v.metalnessMap.channel),roughnessMapUv:oe&&f(v.roughnessMap.channel),anisotropyMapUv:qt&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:ut&&f(v.specularColorMap.channel),specularIntensityMapUv:At&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:X&&f(v.thicknessMap.channel),alphaMapUv:st&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(mt||fe),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(zt||st),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:it,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&te.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:Ut&&v.emissiveMap.isVideoTexture===!0&&te.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ze,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let S=u[v.type],R;if(S){let E=bi[S];R=rg.clone(E.uniforms)}else R=v.uniforms;return R}function y(v,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new ZS(r,S,v,i),l.push(R),h.set(S,R)),R}function M(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:b}}function eb(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function nb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Eg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ag(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function c(u,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let y=a(u,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):e.push(y)}function l(u,f,p,x,m,g){let _=a(u,f,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||nb),n.length>1&&n.sort(f||Eg),i.length>1&&i.sort(f||Eg)}function d(){for(let u=t,f=r.length;u<f;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:d,sort:h}}function ib(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Ag,r.set(n,[o])):i>=s.length?(o=new Ag,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function sb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ct};break;case"SpotLight":e={position:new P,direction:new P,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function rb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ob=0;function ab(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function cb(r){let t=new sb,e=rb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,s=new Lt,o=new Lt;function a(l){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,_=0,y=0,M=0,T=0,b=0,v=0,S=0,R=0;l.sort(ab);for(let C=0,I=l.length;C<I;C++){let N=l[C],U=N.color,B=N.intensity,G=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===cs?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*B,d+=U.g*B,u+=U.b*B;else if(N.isSunLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,K=e.get(N);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=z;let ot=q.getViewportCount();for(let St=0;St<ot;St++)n.sunShadowMatrix[x+St]=q.getMatrix(St),n.sunShadowCascade[x+St]=q._cascadeData[St];x+=ot,p++}n.sun[f]=J,f++}else if(N.isDirectionalLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,K=e.get(N);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=J,m++}else if(N.isSpotLight){let J=t.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(U).multiplyScalar(B),J.distance=G,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[_]=J;let q=N.shadow;if(N.map&&(n.spotLightMap[S]=N.map,S++,q.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[_]=q.matrix,N.castShadow){let K=e.get(N);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=z,v++}_++}else if(N.isRectAreaLight){let J=t.get(N);J.color.copy(U).multiplyScalar(B),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=J,y++}else if(N.isPointLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let q=N.shadow,K=e.get(N);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=J,g++}else if(N.isHemisphereLight){let J=t.get(N);J.skyColor.copy(N.color).multiplyScalar(B),J.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[M]=J,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==T||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=T,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=S,n.version=ob++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let M=l[_];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function wg(r){let t=new cb(r),e=[],n=[],i=[];function s(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function lb(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new wg(r),t.set(i,[a])):s>=o.length?(a=new wg(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,db=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fb=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Rg=new Lt,La=new P,kd=new P;function pb(r,t,e){let n=new ss,i=new tt,s=new tt,o=new de,a=new ol,c=new al,l={},h=e.maxTextureSize,d={[Ln]:rn,[rn]:Ln,[ze]:ze},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let g=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===gm&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let R=r.getRenderTarget(),E=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Hs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let G=b[U],z=G.shadow;if(z===void 0){Nt("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let J=z.getFrameExtents();i.multiply(J),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,z.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vr){if(G.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Pn(i.x,i.y,{format:cs,type:si,minFilter:je,magFilter:je,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new Oi(i.x,i.y,Mn),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we}else G.isPointLight?(z.map=new Da(i.x),z.map.depthTexture=new Zo(i.x,ii)):(z.map=new Pn(i.x,i.y),z.map.depthTexture=new Oi(i.x,i.y,ii)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=fi,this.type===va?(z.map.depthTexture.compareFunction=q?Sd:Md,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,S);let ot=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let St=0;St<K;St++){let Gt=z.getCamera(St);if(G.isPointLight){let $=z.camera,at=z.matrix,Tt=G.distance||$.far;Tt!==$.far&&($.far=Tt,$.updateProjectionMatrix()),La.setFromMatrixPosition(G.matrixWorld),$.position.copy(La),kd.copy($.position),kd.add(db[St]),$.up.copy(fb[St]),$.lookAt(kd),$.updateMatrixWorld(),at.makeTranslation(-La.x,-La.y,-La.z),Rg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rg,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,St),r.clear();else{St===0&&(r.setRenderTarget(z.map),r.clear());let $=z.getViewport(St);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),I.viewport(o)}n=z.getFrustum(St),M(v,S,Gt,G,ot,this.type)}z.isPointLightShadow!==!0&&this.type===Vr&&_(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(R,E,C)};function _(b,v){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pn(i.x,i.y,{format:cs,type:si}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(v,null,S,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(v,null,S,f,x,null)}function y(b,v,S,R){let E=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?c:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=E.uuid,N=v.uuid,U=l[I];U===void 0&&(U={},l[I]=U);let B=U[N];B===void 0&&(B=E.clone(),U[N]=B,v.addEventListener("dispose",T)),E=B}if(E.visible=v.visible,E.wireframe=v.wireframe,R===Vr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:d[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=r.properties.get(E);I.light=S}return E}function M(b,v,S,R,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=t.update(b),B=b.material;if(Array.isArray(B)){let G=U.groups;for(let z=0,J=G.length;z<J;z++){let q=G[z],K=B[q.materialIndex];if(K&&K.visible){let ot=y(b,K,R,C);b.onBeforeShadow(r,b,v,S,U,ot,q),r.renderBufferDirect(S,null,U,ot,b,q),b.onAfterShadow(r,b,v,S,U,ot,q)}}}else if(B.visible){let G=y(b,B,R,C);b.onBeforeShadow(r,b,v,S,U,G,null),r.renderBufferDirect(S,null,U,G,b,null),b.onAfterShadow(r,b,v,S,U,G,null)}}let N=b.children;for(let U=0,B=N.length;U<B;U++)M(N[U],v,S,R,E,C)}function T(b){b.target.removeEventListener("dispose",T);for(let S in l){let R=l[S],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function mb(r,t){function e(){let D=!1,X=new de,nt=null,st=new de(0,0,0,0);return{setMask:function(xt){nt!==xt&&!D&&(r.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){D=xt},setClear:function(xt,_t,Vt,it,Zt){Zt===!0&&(xt*=it,_t*=it,Vt*=it),X.set(xt,_t,Vt,it),st.equals(X)===!1&&(r.clearColor(xt,_t,Vt,it),st.copy(X))},reset:function(){D=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let D=!1,X=!1,nt=null,st=null,xt=null;return{setReversed:function(_t){if(X!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),X=_t;let it=xt;xt=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(_t){_t?gt(r.DEPTH_TEST):Ft(r.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!D&&(r.depthMask(_t),nt=_t)},setFunc:function(_t){if(X&&(_t=Km[_t]),st!==_t){switch(_t){case zc:r.depthFunc(r.NEVER);break;case kc:r.depthFunc(r.ALWAYS);break;case Hc:r.depthFunc(r.LESS);break;case vr:r.depthFunc(r.LEQUAL);break;case Vc:r.depthFunc(r.EQUAL);break;case Gc:r.depthFunc(r.GEQUAL);break;case Wc:r.depthFunc(r.GREATER);break;case qc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=_t}},setLocked:function(_t){D=_t},setClear:function(_t){xt!==_t&&(xt=_t,X&&(_t=1-_t),r.clearDepth(_t))},reset:function(){D=!1,nt=null,st=null,xt=null,X=!1}}}function i(){let D=!1,X=null,nt=null,st=null,xt=null,_t=null,Vt=null,it=null,Zt=null;return{setTest:function(It){D||(It?gt(r.STENCIL_TEST):Ft(r.STENCIL_TEST))},setMask:function(It){X!==It&&!D&&(r.stencilMask(It),X=It)},setFunc:function(It,vt,Kt){(nt!==It||st!==vt||xt!==Kt)&&(r.stencilFunc(It,vt,Kt),nt=It,st=vt,xt=Kt)},setOp:function(It,vt,Kt){(_t!==It||Vt!==vt||it!==Kt)&&(r.stencilOp(It,vt,Kt),_t=It,Vt=vt,it=Kt)},setLocked:function(It){D=It},setClear:function(It){Zt!==It&&(r.clearStencil(It),Zt=It)},reset:function(){D=!1,X=null,nt=null,st=null,xt=null,_t=null,Vt=null,it=null,Zt=null}}}let s=new e,o=new n,a=new i,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,T=null,b=null,v=null,S=new Ct(0,0,0),R=0,E=!1,C=null,I=null,N=null,U=null,B=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=J>=2);let K=null,ot={},St=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),$=new de().fromArray(St),at=new de().fromArray(Gt);function Tt(D,X,nt,st){let xt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(D,_t),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<nt;Vt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(X+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return _t}let Ot={};Ot[r.TEXTURE_2D]=Tt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ot[r.TEXTURE_CUBE_MAP]=Tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[r.TEXTURE_2D_ARRAY]=Tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ot[r.TEXTURE_3D]=Tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(r.DEPTH_TEST),o.setFunc(vr),mt(!1),Yt(ed),gt(r.CULL_FACE),rt(Hs);function gt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function Ft(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Se(D,X){return D===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===X&&u[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),u[r.DRAW_FRAMEBUFFER]=X,u[r.READ_FRAMEBUFFER]=X,!0):u[D]===X?!1:(r.bindFramebuffer(D,X),u[D]=X,!0)}function zt(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),u[D]||null}function jt(D,X){let nt=p,st=!1;if(D){nt=f.get(X),nt===void 0&&(nt=[],f.set(X,nt));let xt=D.textures;if(nt.length!==xt.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Vt=xt.length;_t<Vt;_t++)nt[_t]=r.COLOR_ATTACHMENT0+_t;nt.length=xt.length,st=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,st=!0);st&&r.drawBuffers(nt)}function le(D){return x!==D?(r.useProgram(D),x=D,!0):!1}let Q={[Vs]:r.FUNC_ADD,[_m]:r.FUNC_SUBTRACT,[vm]:r.FUNC_REVERSE_SUBTRACT};Q[ym]=r.MIN,Q[Mm]=r.MAX;let ht={[Sm]:r.ZERO,[bm]:r.ONE,[Tm]:r.SRC_COLOR,[sd]:r.SRC_ALPHA,[Pm]:r.SRC_ALPHA_SATURATE,[Rm]:r.DST_COLOR,[Am]:r.DST_ALPHA,[Em]:r.ONE_MINUS_SRC_COLOR,[rd]:r.ONE_MINUS_SRC_ALPHA,[Cm]:r.ONE_MINUS_DST_COLOR,[wm]:r.ONE_MINUS_DST_ALPHA,[Im]:r.CONSTANT_COLOR,[Lm]:r.ONE_MINUS_CONSTANT_COLOR,[Nm]:r.CONSTANT_ALPHA,[Dm]:r.ONE_MINUS_CONSTANT_ALPHA};function rt(D,X,nt,st,xt,_t,Vt,it,Zt,It){if(D===Hs){m===!0&&(Ft(r.BLEND),m=!1);return}if(m===!1&&(gt(r.BLEND),m=!0),D!==xm){if(D!==g||It!==E){if((_!==Vs||T!==Vs)&&(r.blendEquation(r.FUNC_ADD),_=Vs,T=Vs),It)switch(D){case Gr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vi:r.blendFunc(r.ONE,r.ONE);break;case nd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case id:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ht("WebGLState: Invalid blending: ",D);break}else switch(D){case Gr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Vi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case nd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case id:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",D);break}y=null,M=null,b=null,v=null,S.set(0,0,0),R=0,g=D,E=It}return}xt=xt||X,_t=_t||nt,Vt=Vt||st,(X!==_||xt!==T)&&(r.blendEquationSeparate(Q[X],Q[xt]),_=X,T=xt),(nt!==y||st!==M||_t!==b||Vt!==v)&&(r.blendFuncSeparate(ht[nt],ht[st],ht[_t],ht[Vt]),y=nt,M=st,b=_t,v=Vt),(it.equals(S)===!1||Zt!==R)&&(r.blendColor(it.r,it.g,it.b,Zt),S.copy(it),R=Zt),g=D,E=!1}function Et(D,X){D.side===ze?Ft(r.CULL_FACE):gt(r.CULL_FACE);let nt=D.side===rn;X&&(nt=!nt),mt(nt),D.blending===Gr&&D.transparent===!1?rt(Hs):rt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let st=D.stencilWrite;a.setTest(st),st&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(r.SAMPLE_ALPHA_TO_COVERAGE):Ft(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(D){C!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),C=D)}function Yt(D){D!==pm?(gt(r.CULL_FACE),D!==I&&(D===ed?r.cullFace(r.BACK):D===mm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ft(r.CULL_FACE),I=D}function Ut(D){D!==N&&(z&&r.lineWidth(D),N=D)}function ne(D,X,nt){D?(gt(r.POLYGON_OFFSET_FILL),(U!==X||B!==nt)&&(U=X,B=nt,o.getReversed()&&(X=-X,nt=-nt),r.polygonOffset(X,nt))):Ft(r.POLYGON_OFFSET_FILL)}function oe(D){D?gt(r.SCISSOR_TEST):Ft(r.SCISSOR_TEST)}function fe(D){D===void 0&&(D=r.TEXTURE0+G-1),K!==D&&(r.activeTexture(D),K=D)}function F(D,X,nt){nt===void 0&&(K===null?nt=r.TEXTURE0+G-1:nt=K);let st=ot[nt];st===void 0&&(st={type:void 0,texture:void 0},ot[nt]=st),(st.type!==D||st.texture!==X)&&(K!==nt&&(r.activeTexture(nt),K=nt),r.bindTexture(D,X||Ot[D]),st.type=D,st.texture=X)}function Ge(){let D=ot[K];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ie(){try{r.compressedTexImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function be(){try{r.compressedTexImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function ct(){try{r.texSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Fe(){try{r.texSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function kt(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function qt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function L(){try{r.texStorage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function A(){try{r.texStorage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function k(){try{r.texImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function et(){try{r.texImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Z(D){return d[D]!==void 0?d[D]:r.getParameter(D)}function lt(D,X){d[D]!==X&&(r.pixelStorei(D,X),d[D]=X)}function dt(D){$.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function Y(D){at.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function j(D,X){let nt=l.get(X);nt===void 0&&(nt=new WeakMap,l.set(X,nt));let st=nt.get(D);st===void 0&&(st=r.getUniformBlockIndex(X,D.name),r.uniformBlockBinding(X,st,st),nt.set(D,st))}function ut(D,X,nt){let xt=l.get(X).get(D);c[xt]!==nt&&(r.bindBufferBase(r.UNIFORM_BUFFER,xt,nt),c[xt]=nt)}function At(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,ot={},u={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,T=null,b=null,v=null,S=new Ct(0,0,0),R=0,E=!1,C=null,I=null,N=null,U=null,B=null,$.set(0,0,r.canvas.width,r.canvas.height),at.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:gt,disable:Ft,bindFramebuffer:Se,getBoundFramebuffer:zt,drawBuffers:jt,useProgram:le,setBlending:rt,setMaterial:Et,setFlipSided:mt,setCullFace:Yt,setLineWidth:Ut,setPolygonOffset:ne,setScissorTest:oe,activeTexture:fe,bindTexture:F,unbindTexture:Ge,compressedTexImage2D:ie,compressedTexImage3D:be,texImage2D:k,texImage3D:et,pixelStorei:lt,getParameter:Z,updateUBOMapping:j,uniformBlockBinding:ut,texStorage2D:L,texStorage3D:A,texSubImage2D:ct,texSubImage3D:Fe,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:dt,viewport:Y,reset:At}}function gb(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return m?new OffscreenCanvas(L,A):Sr("canvas")}function _(L,A,k){let et=1,Z=qt(L);if((Z.width>k||Z.height>k)&&(et=k/Math.max(Z.width,Z.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let lt=Math.floor(et*Z.width),dt=Math.floor(et*Z.height);u===void 0&&(u=g(lt,dt));let Y=A?g(lt,dt):u;return Y.width=lt,Y.height=dt,Y.getContext("2d").drawImage(L,0,0,lt,dt),Nt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+lt+"x"+dt+")."),Y}else return"data"in L&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function y(L){return L.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){r.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(L,A,k,et,Z,lt=!1){if(L!==null){if(r[L]!==void 0)return r[L];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=A;if(A===r.RED&&(k===r.FLOAT&&(Y=r.R32F),k===r.HALF_FLOAT&&(Y=r.R16F),k===r.UNSIGNED_BYTE&&(Y=r.R8),k===r.UNSIGNED_SHORT&&dt&&(Y=dt.R16_EXT),k===r.SHORT&&dt&&(Y=dt.R16_SNORM_EXT)),A===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.R8UI),k===r.UNSIGNED_SHORT&&(Y=r.R16UI),k===r.UNSIGNED_INT&&(Y=r.R32UI),k===r.BYTE&&(Y=r.R8I),k===r.SHORT&&(Y=r.R16I),k===r.INT&&(Y=r.R32I)),A===r.RG&&(k===r.FLOAT&&(Y=r.RG32F),k===r.HALF_FLOAT&&(Y=r.RG16F),k===r.UNSIGNED_BYTE&&(Y=r.RG8),k===r.UNSIGNED_SHORT&&dt&&(Y=dt.RG16_EXT),k===r.SHORT&&dt&&(Y=dt.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RG8UI),k===r.UNSIGNED_SHORT&&(Y=r.RG16UI),k===r.UNSIGNED_INT&&(Y=r.RG32UI),k===r.BYTE&&(Y=r.RG8I),k===r.SHORT&&(Y=r.RG16I),k===r.INT&&(Y=r.RG32I)),A===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),k===r.UNSIGNED_INT&&(Y=r.RGB32UI),k===r.BYTE&&(Y=r.RGB8I),k===r.SHORT&&(Y=r.RGB16I),k===r.INT&&(Y=r.RGB32I)),A===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),k===r.UNSIGNED_INT&&(Y=r.RGBA32UI),k===r.BYTE&&(Y=r.RGBA8I),k===r.SHORT&&(Y=r.RGBA16I),k===r.INT&&(Y=r.RGBA32I)),A===r.RGB&&(k===r.UNSIGNED_SHORT&&dt&&(Y=dt.RGB16_EXT),k===r.SHORT&&dt&&(Y=dt.RGB16_SNORM_EXT),k===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),A===r.RGBA){let j=lt?Fo:te.getTransfer(Z);k===r.FLOAT&&(Y=r.RGBA32F),k===r.HALF_FLOAT&&(Y=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Y=j===_e?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT&&dt&&(Y=dt.RGBA16_EXT),k===r.SHORT&&dt&&(Y=dt.RGBA16_SNORM_EXT),k===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(L,A){let k;return L?A===null||A===ii||A===Gs?k=r.DEPTH24_STENCIL8:A===Mn?k=r.DEPTH32F_STENCIL8:A===qr&&(k=r.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===Gs?k=r.DEPTH_COMPONENT24:A===Mn?k=r.DEPTH_COMPONENT32F:A===qr&&(k=r.DEPTH_COMPONENT16),k}function S(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==we&&L.minFilter!==je?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function R(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),x.register(L,A,A)}function E(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function C(L){N(L.target)}function I(L){U(L.target)}function N(L){L.removeEventListener("dispose",C),E(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function U(L){L.removeEventListener("dispose",I),E(L),J(L)}function B(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):N(A))}p.clear(),d.clear()}function G(L){let A=n.get(L);if(A.__webglInit===void 0)return;let k=L.source,et=f.get(k);if(et){let Z=et[A.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&z(L),Object.keys(et).length===0&&f.delete(k)}n.remove(L)}function z(L){let A=n.get(L);r.deleteTexture(A.__webglTexture);let k=L.source,et=f.get(k);delete et[A.__cacheKey],o.memory.textures--}function J(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let k=L.depthTexture;if(k&&k.renderTarget===L&&N(k),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let lt=0;lt<A.__webglFramebuffer[Z].length;lt++)r.deleteFramebuffer(A.__webglFramebuffer[Z][lt]);else r.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)r.deleteFramebuffer(A.__webglFramebuffer[Z]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let et=L.textures;for(let Z=0,lt=et.length;Z<lt;Z++){let dt=n.get(et[Z]);dt.__webglTexture&&(r.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(et[Z])}n.remove(L)}let q=0;function K(){q=0}function ot(){return q}function St(L){q=L}function Gt(){let L=q;return L>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,L}function $(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function at(L,A){let k=n.get(L);if(L.isVideoTexture&&Fe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){let et=L.image;if(et===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(k,L,A);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+A)}function Tt(L,A){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){rt(k,L,A);return}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+A)}function Ot(L,A){let k=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){rt(k,L,A);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+A)}function gt(L,A){let k=n.get(L);if(L.version>0&&k.__version!==L.version){Et(k,L,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+A)}let Ft={[ns]:r.REPEAT,[Bn]:r.CLAMP_TO_EDGE,[yr]:r.MIRRORED_REPEAT},Se={[we]:r.NEAREST,[Wr]:r.NEAREST_MIPMAP_NEAREST,[ba]:r.NEAREST_MIPMAP_LINEAR,[je]:r.LINEAR,[_l]:r.LINEAR_MIPMAP_NEAREST,[yi]:r.LINEAR_MIPMAP_LINEAR},zt={[Wm]:r.NEVER,[bd]:r.ALWAYS,[qm]:r.LESS,[Md]:r.LEQUAL,[Xm]:r.EQUAL,[Sd]:r.GEQUAL,[$m]:r.GREATER,[Ym]:r.NOTEQUAL};function jt(L,A){let k=A.magFilter,et=A.minFilter;if(A.type===Mn&&A.format!==fi&&A.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((k!==we||et!==we&&et!==Wr)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=we,et=et!==we&&et!==je&&A.mipmaps.length>0?Wr:we),r.texParameteri(L,r.TEXTURE_WRAP_S,Ft[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ft[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ft[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Se[k]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Se[et]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===we||A.minFilter!==ba&&A.minFilter!==yi||A.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function le(L,A){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),R(A));let et=A.source,Z=f.get(et);Z===void 0&&(Z={},f.set(et,Z));let lt=$(A);if(lt!==L.__cacheKey){Z[lt]===void 0&&(Z[lt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[lt].usedTimes++;let dt=Z[L.__cacheKey];dt!==void 0&&(Z[L.__cacheKey].usedTimes--,dt.usedTimes===0&&z(A)),L.__cacheKey=lt,L.__webglTexture=Z[lt].texture}return k}function Q(L,A,k){return Math.floor(Math.floor(L/k)/A)}function ht(L,A,k,et){let lt=L.updateRanges;if(lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,k,et,A.data);else{lt.sort((At,D)=>At.start-D.start);let dt=0;for(let At=1;At<lt.length;At++){let D=lt[dt],X=lt[At],nt=D.start+D.count,st=Q(X.start,A.width,4),xt=Q(D.start,A.width,4);X.start<=nt+1&&st===xt&&Q(X.start+X.count-1,A.width,4)===st?D.count=Math.max(D.count,X.start+X.count-D.start):(++dt,lt[dt]=X)}lt.length=dt+1;let Y=e.getParameter(r.UNPACK_ROW_LENGTH),j=e.getParameter(r.UNPACK_SKIP_PIXELS),ut=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let At=0,D=lt.length;At<D;At++){let X=lt[At],nt=Math.floor(X.start/4),st=Math.ceil(X.count/4),xt=nt%A.width,_t=Math.floor(nt/A.width),Vt=st,it=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,xt,_t,Vt,it,k,et,A.data)}L.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Y),e.pixelStorei(r.UNPACK_SKIP_PIXELS,j),e.pixelStorei(r.UNPACK_SKIP_ROWS,ut)}}function rt(L,A,k){let et=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=r.TEXTURE_3D);let Z=le(L,A),lt=A.source;e.bindTexture(et,L.__webglTexture,r.TEXTURE0+k);let dt=n.get(lt);if(lt.version!==dt.__version||Z===!0){if(e.activeTexture(r.TEXTURE0+k),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let it=te.getPrimaries(te.workingColorSpace),Zt=A.colorSpace===Wi?null:te.getPrimaries(A.colorSpace),It=A.colorSpace===Wi||it===Zt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let j=_(A.image,!1,i.maxTextureSize);j=kt(A,j);let ut=s.convert(A.format,A.colorSpace),At=s.convert(A.type),D=b(A.internalFormat,ut,At,A.normalized,A.colorSpace,A.isVideoTexture);jt(et,A);let X,nt=A.mipmaps,st=A.isVideoTexture!==!0,xt=dt.__version===void 0||Z===!0,_t=lt.dataReady,Vt=S(A,j);if(A.isDepthTexture)D=v(A.format===Mi,A.type),xt&&(st?e.texStorage2D(r.TEXTURE_2D,1,D,j.width,j.height):e.texImage2D(r.TEXTURE_2D,0,D,j.width,j.height,0,ut,At,null));else if(A.isDataTexture)if(nt.length>0){st&&xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let it=0,Zt=nt.length;it<Zt;it++)X=nt[it],st?_t&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,X.width,X.height,ut,At,X.data):e.texImage2D(r.TEXTURE_2D,it,D,X.width,X.height,0,ut,At,X.data);A.generateMipmaps=!1}else st?(xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,j.width,j.height),_t&&ht(A,j,ut,At)):e.texImage2D(r.TEXTURE_2D,0,D,j.width,j.height,0,ut,At,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){st&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,nt[0].width,nt[0].height,j.depth);for(let it=0,Zt=nt.length;it<Zt;it++)if(X=nt[it],A.format!==Gn)if(ut!==null)if(st){if(_t)if(A.layerUpdates.size>0){let It=Nd(X.width,X.height,A.format,A.type);for(let vt of A.layerUpdates){let Kt=X.data.subarray(vt*It/X.data.BYTES_PER_ELEMENT,(vt+1)*It/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,vt,X.width,X.height,1,ut,Kt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,j.depth,ut,X.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,it,D,X.width,X.height,j.depth,0,X.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,j.depth,ut,At,X.data):e.texImage3D(r.TEXTURE_2D_ARRAY,it,D,X.width,X.height,j.depth,0,ut,At,X.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{st&&xt&&e.texStorage2D(r.TEXTURE_2D,Vt,D,nt[0].width,nt[0].height);for(let it=0,Zt=nt.length;it<Zt;it++)X=nt[it],A.format!==Gn?ut!==null?st?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,it,0,0,X.width,X.height,ut,X.data):e.compressedTexImage2D(r.TEXTURE_2D,it,D,X.width,X.height,0,X.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?_t&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,X.width,X.height,ut,At,X.data):e.texImage2D(r.TEXTURE_2D,it,D,X.width,X.height,0,ut,At,X.data)}else if(A.isDataArrayTexture)if(st){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,D,j.width,j.height,j.depth),_t)if(A.layerUpdates.size>0){let it=Nd(j.width,j.height,A.format,A.type);for(let Zt of A.layerUpdates){let It=j.data.subarray(Zt*it/j.data.BYTES_PER_ELEMENT,(Zt+1)*it/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Zt,j.width,j.height,1,ut,At,It)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,At,j.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,j.width,j.height,j.depth,0,ut,At,j.data);else if(A.isData3DTexture)st?(xt&&e.texStorage3D(r.TEXTURE_3D,Vt,D,j.width,j.height,j.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,At,j.data)):e.texImage3D(r.TEXTURE_3D,0,D,j.width,j.height,j.depth,0,ut,At,j.data);else if(A.isFramebufferTexture){if(xt)if(st)e.texStorage2D(r.TEXTURE_2D,Vt,D,j.width,j.height);else{let it=j.width,Zt=j.height;for(let It=0;It<Vt;It++)e.texImage2D(r.TEXTURE_2D,It,D,it,Zt,0,ut,At,null),it>>=1,Zt>>=1}}else if(A.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let it=r.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==it){it.appendChild(j),d.add(A),it.onpaint=Kt=>{let We=Kt.changedElements;for(let jn of d)We.includes(jn.image)&&(jn.needsUpdate=!0)},it.requestPaint();return}let Zt;try{Zt=it.getElementImageDefaultSize(j)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let It=Math.ceil(Zt.width),vt=Math.ceil(Zt.height);if(It===0||vt===0)return;(xt||L.__width!==It||L.__height!==vt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,It,vt,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=It,L.__height=vt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:It,height:vt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&xt){let it=qt(nt[0]);e.texStorage2D(r.TEXTURE_2D,Vt,D,it.width,it.height)}for(let it=0,Zt=nt.length;it<Zt;it++)X=nt[it],st?_t&&e.texSubImage2D(r.TEXTURE_2D,it,0,0,ut,At,X):e.texImage2D(r.TEXTURE_2D,it,D,ut,At,X);A.generateMipmaps=!1}else if(st){if(xt){let it=qt(j);e.texStorage2D(r.TEXTURE_2D,Vt,D,it.width,it.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,At,j)}else e.texImage2D(r.TEXTURE_2D,0,D,ut,At,j);y(A)&&A.mipmapsAutoUpdate===!0&&M(et),dt.__version=lt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,k){if(A.image.length!==6)return;let et=le(L,A),Z=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+k);let lt=n.get(Z);if(Z.version!==lt.__version||et===!0){e.activeTexture(r.TEXTURE0+k);let dt=te.getPrimaries(te.workingColorSpace),Y=A.colorSpace===Wi?null:te.getPrimaries(A.colorSpace),j=A.colorSpace===Wi||dt===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ut=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,D=[];for(let vt=0;vt<6;vt++)!ut&&!At?D[vt]=_(A.image[vt],!0,i.maxCubemapSize):D[vt]=At?A.image[vt].image:A.image[vt],D[vt]=kt(A,D[vt]);let X=D[0],nt=s.convert(A.format,A.colorSpace),st=s.convert(A.type),xt=b(A.internalFormat,nt,st,A.normalized,A.colorSpace),_t=A.isVideoTexture!==!0,Vt=lt.__version===void 0||et===!0,it=Z.dataReady,Zt=S(A,X);jt(r.TEXTURE_CUBE_MAP,A);let It;if(A.isDepthTexture){if(xt=v(A.format===Mi,A.type),Vt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,xt,X.width,X.height);else for(let vt=0;vt<6;vt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,X.width,X.height,0,nt,st,null)}else if(ut){_t&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Zt,xt,X.width,X.height);for(let vt=0;vt<6;vt++){It=D[vt].mipmaps;for(let Kt=0;Kt<It.length;Kt++){let We=It[Kt];A.format!==Gn?nt!==null?_t?it&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,We.width,We.height,nt,We.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,xt,We.width,We.height,0,We.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,We.width,We.height,nt,st,We.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,xt,We.width,We.height,0,nt,st,We.data)}}}else{if(It=A.mipmaps,_t&&Vt){It.length>0&&Zt++;let vt=qt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Zt,xt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){_t?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,D[vt].width,D[vt].height,nt,st,D[vt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,D[vt].width,D[vt].height,0,nt,st,D[vt].data);for(let Kt=0;Kt<It.length;Kt++){let jn=It[Kt].image[vt].image;_t?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,jn.width,jn.height,nt,st,jn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,xt,jn.width,jn.height,0,nt,st,jn.data)}}else{_t?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,nt,st,D[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,nt,st,D[vt]);for(let Kt=0;Kt<It.length;Kt++){let We=It[Kt];_t?it&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,nt,st,We.image[vt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,xt,nt,st,We.image[vt])}}}y(A)&&A.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),lt.__version=Z.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function mt(L,A,k,et,Z,lt){let dt=s.convert(k.format,k.colorSpace),Y=s.convert(k.type),j=b(k.internalFormat,dt,Y,k.normalized,k.colorSpace),ut=n.get(A),At=n.get(k);if(At.__renderTarget=A,!ut.__hasExternalTextures){let D=Math.max(1,A.width>>lt),X=Math.max(1,A.height>>lt);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,lt,j,D,X,A.depth,0,dt,Y,null):e.texImage2D(Z,lt,j,D,X,0,dt,Y,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),ct(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,Z,At.__webglTexture,0,be(A)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,Z,At.__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(L,A,k){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){let et=A.depthTexture,Z=et&&et.isDepthTexture?et.type:null,lt=v(A.stencilBuffer,Z),dt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,be(A),lt,A.width,A.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,be(A),lt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,lt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,L)}else{let et=A.textures;for(let Z=0;Z<et.length;Z++){let lt=et[Z],dt=s.convert(lt.format,lt.colorSpace),Y=s.convert(lt.type),j=b(lt.internalFormat,dt,Y,lt.normalized,lt.colorSpace);ct(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,be(A),j,A.width,A.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,be(A),j,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,j,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(L,A,k){let et=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(A.depthTexture);Z.__renderTarget=A;let lt=et?A.depthTexture.image[0]:A.depthTexture.image;(!Z.__webglTexture||lt.width!==A.width||lt.height!==A.height)&&(lt.width=A.width,lt.height=A.height,A.depthTexture.needsUpdate=!0),et?gt(A.depthTexture,0):at(A.depthTexture,0);let dt=Z.__webglTexture,Y=be(A),j=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+k:r.TEXTURE_2D,ut=A.depthTexture.format===Mi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===fi)ct(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,j,dt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ut,j,dt,0);else if(A.depthTexture.format===Mi)ct(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,j,dt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ut,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(L){let A=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){let Z=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",Z)};et.addEventListener("dispose",Z),A.__depthDisposeCallback=Z}A.__boundDepthTexture=et}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)Ut(A.__webglFramebuffer[et],L,et);else L.texture.mipmaps.length>0?Ut(A.__webglFramebuffer[0],L,0):Ut(A.__webglFramebuffer,L,0);else if(k){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=r.createRenderbuffer(),Yt(A.__webglDepthbuffer[et],L,!1);else{let Z=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Yt(A.__webglDepthbuffer,L,!1);else{let Z=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(L,A,k){let et=n.get(L);A!==void 0&&mt(et.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&ne(L)}function fe(L){let A=L.texture,k=n.get(L),et=n.get(A);L.addEventListener("dispose",I),R(L);let Z=L.textures,lt=L.isWebGLCubeRenderTarget===!0,dt=Z.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=A.version,o.memory.textures++),lt){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(A.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let j=0;j<A.mipmaps.length;j++)k.__webglFramebuffer[Y][j]=r.createFramebuffer()}else k.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(A.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<A.mipmaps.length;Y++)k.__webglFramebuffer[Y]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(dt)for(let Y=0,j=Z.length;Y<j;Y++){let ut=n.get(Z[Y]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&ct(L)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<Z.length;Y++){let j=Z[Y];k.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let ut=s.convert(j.format,j.colorSpace),At=s.convert(j.type),D=b(j.internalFormat,ut,At,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),X=be(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,D,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Yt(k.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),jt(r.TEXTURE_CUBE_MAP,A);for(let Y=0;Y<6;Y++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)mt(k.__webglFramebuffer[Y][j],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else mt(k.__webglFramebuffer[Y],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(A)?M(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Y=0,j=Z.length;Y<j;Y++){let ut=Z[Y],At=n.get(ut),D=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,At.__webglTexture),jt(D,ut),mt(k.__webglFramebuffer,L,ut,r.COLOR_ATTACHMENT0+Y,D,0),y(ut)&&M(D)}e.unbindTexture()}else{let Y=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),jt(Y,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)mt(k.__webglFramebuffer[j],L,A,r.COLOR_ATTACHMENT0,Y,j);else mt(k.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,Y,0);y(A)?M(Y):A.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ne(L)}function F(L){let A=L.textures;for(let k=0,et=A.length;k<et;k++){let Z=A[k];if(y(Z)&&Z.mipmapsAutoUpdate===!0){let lt=T(L),dt=n.get(Z).__webglTexture;e.bindTexture(lt,dt),M(lt),e.unbindTexture()}}}let Ge=[];function ie(L){if(L.samples>0){if(ct(L)===!1){let A=L.textures,k=L.width,et=L.height,Z=r.COLOR_BUFFER_BIT,lt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=n.get(L),Y=A.length>1;if(Y)for(let ut=0;ut<A.length;ut++)e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<A.length;ut++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=n.get(A[ut]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,At,0)}r.blitFramebuffer(0,0,k,et,0,0,k,et,Z,r.NEAREST),c===!0&&(Ge.length=0,Ge.push(r.COLOR_ATTACHMENT0+ut),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ge.push(lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let ut=0;ut<A.length;ut++){e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=n.get(A[ut]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,At,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function be(L){return Math.min(i.maxSamples,L.samples)}function ct(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Fe(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function kt(L,A){let k=L.colorSpace,et=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==_n&&k!==Wi&&(te.getTransfer(k)===_e?(et!==Gn||Z!==An)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",k)),A}function qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Gt,this.resetTextureUnits=K,this.getTextureUnits=ot,this.setTextureUnits=St,this.setTexture2D=at,this.setTexture2DArray=Tt,this.setTexture3D=Ot,this.setTextureCube=gt,this.rebindTextures=oe,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ct,this.dispose=B}function xb(r,t){function e(n,i=Wi){let s,o=te.getTransfer(i);if(n===An)return r.UNSIGNED_BYTE;if(n===yl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return r.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===xd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===pd)return r.BYTE;if(n===md)return r.SHORT;if(n===qr)return r.UNSIGNED_SHORT;if(n===vl)return r.INT;if(n===ii)return r.UNSIGNED_INT;if(n===Mn)return r.FLOAT;if(n===si)return r.HALF_FLOAT;if(n===_d)return r.ALPHA;if(n===vd)return r.RGB;if(n===Gn)return r.RGBA;if(n===fi)return r.DEPTH_COMPONENT;if(n===Mi)return r.DEPTH_STENCIL;if(n===Sl)return r.RED;if(n===bl)return r.RED_INTEGER;if(n===cs)return r.RG;if(n===Tl)return r.RG_INTEGER;if(n===El)return r.RGBA_INTEGER;if(n===Ta||n===Ea||n===Aa||n===wa)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ta)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ta)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===wl||n===Rl||n===Cl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Al)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ra||n===Ul)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pl||n===Il)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return s.COMPRESSED_R11_EAC;if(n===Dl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return s.COMPRESSED_RG11_EAC;if(n===Ul)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Fl||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===$l||n===Yl||n===jl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ol)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===Zl||n===Kl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jl)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===th||n===Ca||n===eh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(n===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:_b,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new la(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends ei{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Yd,g={},_=e.getContextAttributes(),y=null,M=null,T=[],b=[],v=new tt,S=null,R=null,E=new Ye;E.viewport=new de;let C=new Ye;C.viewport=new de;let I=[E,C],N=new pl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=T[$];return at===void 0&&(at=new Er,T[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=T[$];return at===void 0&&(at=new Er,T[$]=at),at.getGripSpace()},this.getHand=function($){let at=T[$];return at===void 0&&(at=new Er,T[$]=at),at.getHandSpace()};function G($){let at=b.indexOf($.inputSource);if(at===-1)return;let Tt=T[at];Tt!==void 0&&(Tt.update($.inputSource,$.frame,l||o),Tt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",J);for(let $=0;$<T.length;$++){let at=b[$];at!==null&&(b[$]=null,T[$].disconnect(at))}U=null,B=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(y),f=null,u=null,d=null,i=null,M=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",z),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ot=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?Mi:fi,Ot=_.stencil?Gs:ii);let Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ft),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Pn(u.textureWidth,u.textureHeight,{format:Gn,type:An,depthTexture:new Oi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let at=0;at<$.removed.length;at++){let Tt=$.removed[at],Ot=b.indexOf(Tt);Ot>=0&&(b[Ot]=null,T[Ot].disconnect(Tt))}for(let at=0;at<$.added.length;at++){let Tt=$.added[at],Ot=b.indexOf(Tt);if(Ot===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=b.length){b.push(Tt),Ot=Ft;break}else if(b[Ft]===null){b[Ft]=Tt,Ot=Ft;break}if(Ot===-1)break}let gt=T[Ot];gt&&gt.connect(Tt)}}function q($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let at=$.near,Tt=$.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),N.near=C.near=E.near=at,N.far=C.far=E.far=Tt,(U!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,B=N.far),N.layers.mask=$.layers.mask|6,E.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Ot=$.parent,gt=N.cameras;q(N,Ot);for(let Ft=0;Ft<gt.length;Ft++)q(gt[Ft],Ot);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),K($,N,Ot)};function K($,at,Tt){Tt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(Tt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ls*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return g[$]};let ot=null;function St($,at){if(h=at.getViewerPose(l||o),p=at,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ot=!1;Tt.length!==N.cameras.length&&(N.cameras.length=0,Ot=!0);for(let zt=0;zt<Tt.length;zt++){let jt=Tt[zt],le=null;if(f!==null)le=f.getViewport(jt);else{let ht=d.getViewSubImage(u,jt);le=ht.viewport,zt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let Q=I[zt];Q===void 0&&(Q=new Ye,Q.layers.enable(zt),Q.viewport=new de,I[zt]=Q),Q.matrix.fromArray(jt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(jt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(le.x,le.y,le.width,le.height),zt===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ot===!0&&N.cameras.push(Q)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let zt=d.getDepthInformation(Tt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,i.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Tt.length;zt++){let jt=Tt[zt].camera;if(jt){let le=g[jt];le||(le=new Ko,g[jt]=le);let Q=d.getCameraImage(jt);le.sourceTexture=Q}}}}for(let Tt=0;Tt<T.length;Tt++){let Ot=b[Tt],gt=T[Tt];Ot!==null&&gt!==void 0&&gt.update(Ot,at,l||o)}ot&&ot($,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let Gt=new Cg;Gt.setAnimationLoop(St),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},yb=new Lt,zg=new $t;zg.set(-1,0,0,0,1,0,0,0,1);function Mb(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pd(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sb(r,t,e,n){let i={},s={};function o(_,y){let M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function a(_,y){let M=i[_.id];M===void 0&&(p(_),M=c(_),i[_.id]=M,_.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(_,T);let b=t.render.frame;s[_.id]!==b&&(l(_),s[_.id]=b)}function c(_){let y=r.createBuffer(),M=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,T),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function l(_){let y=i[_.id],M=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)h(S[R],b,R,T);else h(S,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(u(_,y,M,T)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){let E=v[R],C=x(E,!0);d(E,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,_.__data)}}function d(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,T){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let S=T[v],R=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(R=!0);return R}return f(b,T,v)}function f(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,T=16;for(let v=0,S=y.length;v<S;v++){let R=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,C=R.length;E<C;E++){let I=R[E],N=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(y[v])||Array.isArray(I.value),B=M;for(let z=0,J=N.length;z<J;z++){let q=N[z],K=x(q,U),ot=M%T,St=ot%K.boundary,Gt=ot+St;M+=St,Gt!==0&&T-Gt<K.storage&&(M+=T-Gt),z===0&&(B=M),M+=K.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((M-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function g(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:o,update:a,dispose:g}}var bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Tb(){return Si===null&&(Si=new Pr(bb,16,16,cs,si),Si.name="DFG_LUT",Si.minFilter=je,Si.magFilter=je,Si.wrapS=Bn,Si.wrapT=Bn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var dh=class{constructor(t={}){let{canvas:e=jm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([El,Tl,bl]),g=new Set([An,ii,qr,Gs,yl,Ml]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,I=null,N=null,U=null,B=null;this._outputColorSpace=Le;let G=0,z=0,J=null,q=-1,K=null,ot=new de,St=new de,Gt=null,$=new Ct(0),at=0,Tt=e.width,Ot=e.height,gt=1,Ft=null,Se=null,zt=new de(0,0,Tt,Ot),jt=new de(0,0,Tt,Ot),le=!1,Q=new ss,ht=new jc,rt=!1,Et=!1,mt=new Lt,Yt=new P,Ut=new de,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function fe(){return J===null?gt:1}let F=n;function Ge(w,O){return e.getContext(w,O)}let ie,be,ct,Fe,kt,qt,L,A,k,et,Z,lt,dt,Y,j,ut,At,D,X,nt,st,xt,_t;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){let O="webgl2";if(F=Ge(O,w),F===null)throw Ge(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+w.message),w}function Vt(){ie=new UM(F),ie.init(),st=new xb(F,ie),be=new TM(F,ie,t,st),ct=new mb(F,ie),be.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),N=F.createFramebuffer(),U=F.createFramebuffer(),B=F.createFramebuffer(),Fe=new BM(F),kt=new eb,qt=new gb(F,ie,ct,kt,be,st,Fe),L=new DM(E),A=new F_(F),xt=new SM(F,A),k=new OM(F,A,Fe,xt),et=new kM(F,k,A,xt,Fe),D=new zM(F,be,qt),j=new EM(kt),Z=new tb(E,L,ie,be,xt,j),lt=new Mb(E,kt),dt=new ib,Y=new lb(ie),At=new MM(E,L,ct,et,p,c),ut=new pb(E,et,be),_t=new Sb(F,Fe,be,ct),X=new bM(F,ie,Fe),nt=new FM(F,ie,Fe),Fe.programs=Z.programs,E.capabilities=be,E.extensions=ie,E.properties=kt,E.renderLists=dt,E.shadowMap=ut,E.state=ct,E.info=Fe}x!==An&&(R=new VM(x,e.width,e.height,a,i,s));let it=new jd(E,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(w){w===void 0||w===gt||(gt=w,this.setSize(Tt,Ot,!1))},this.getSize=function(w){return w.set(Tt,Ot)},this.setSize=function(w,O,W=!0){if(it.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=w,Ot=O,e.width=Math.floor(w*gt),e.height=Math.floor(O*gt),W===!0&&(e.style.width=w+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Tt*gt,Ot*gt).floor()},this.setDrawingBufferSize=function(w,O,W){Tt=w,Ot=O,gt=W,e.width=Math.floor(w*W),e.height=Math.floor(O*W),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===An){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(zt)},this.setViewport=function(w,O,W,H){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,O,W,H),ct.viewport(ot.copy(zt).multiplyScalar(fe()).round())},this.getScissor=function(w){return w.copy(jt)},this.setScissor=function(w,O,W,H){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,O,W,H),ct.scissor(St.copy(jt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){ct.setScissorTest(le=w)},this.setOpaqueSort=function(w){Ft=w},this.setTransparentSort=function(w){Se=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,W=!0){let H=0;if(w){let V=!1;if(J!==null){let ft=J.texture.format;V=m.has(ft)}if(V){let ft=J.texture.type,wt=g.has(ft),pt=At.getClearColor(),bt=At.getClearAlpha(),Bt=pt.r,Wt=pt.g,ae=pt.b;wt?(_[0]=Bt,_[1]=Wt,_[2]=ae,_[3]=bt,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Bt,y[1]=Wt,y[2]=ae,y[3]=bt,F.clearBufferiv(F.COLOR,0,y))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),R!==null&&R.dispose(),At.dispose(),dt.dispose(),Y.dispose(),qt.dispose(),kt.dispose(),L.dispose(),et.dispose(),k.dispose(),xt.dispose(),_t.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",op),it.removeEventListener("sessionend",ap),vs.stop()};function Zt(w){w.preventDefault(),Bo("WebGLRenderer: Context Lost."),C=!0}function It(){Bo("WebGLRenderer: Context Restored."),C=!1;let w=Fe.autoReset,O=ut.enabled,W=ut.autoUpdate,H=ut.needsUpdate,V=ut.type;Vt(),Fe.autoReset=w,ut.enabled=O,ut.autoUpdate=W,ut.needsUpdate=H,ut.type=V}function vt(w){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){let O=w.target;O.removeEventListener("dispose",Kt),We(O)}function We(w){jn(w),kt.remove(w)}function jn(w){let O=kt.get(w).programs;O!==void 0&&(O.forEach(function(W){Z.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,H,V,ft){O===null&&(O=ne);let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=nx(w,O,W,H,V);ct.setMaterial(H,wt);let bt=W.index,Bt=1;if(H.wireframe===!0){if(bt=k.getWireframeAttribute(W),bt===void 0)return;Bt=2}let Wt=W.drawRange,ae=W.attributes.position,Pt=Wt.start*Bt,se=(Wt.start+Wt.count)*Bt;ft!==null&&(Pt=Math.max(Pt,ft.start*Bt),se=Math.min(se,(ft.start+ft.count)*Bt)),bt!==null?(Pt=Math.max(Pt,0),se=Math.min(se,bt.count)):ae!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,ae.count));let Be=se-Pt;if(Be<0||Be===1/0)return;xt.setup(V,H,pt,W,bt);let Ae,Te=X;if(bt!==null&&(Ae=A.get(bt),Te=nt,Te.setIndex(Ae)),V.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*fe()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(V.isLine){let cn=H.linewidth;cn===void 0&&(cn=1),ct.setLineWidth(cn*fe()),V.isLineSegments?Te.setMode(F.LINES):V.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else V.isPoints?Te.setMode(F.POINTS):V.isSprite&&Te.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let cn=V._multiDrawStarts,Rt=V._multiDrawCounts,mn=V._multiDrawCount,pe=bt?A.get(bt).bytesPerElement:1,ys=kt.get(H).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)ys.setValue(F,"_gl_DrawID",ln),Te.render(cn[ln]/pe,Rt[ln])}else if(V.isInstancedMesh)Te.renderInstances(Pt,Be,V.count);else if(W.isInstancedBufferGeometry){let cn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Rt=Math.min(W.instanceCount,cn);Te.renderInstances(Pt,Be,Rt)}else Te.render(Pt,Be)};function rp(w,O,W,H){I!==null&&w.isNodeMaterial&&I.setObject(H,w),rt===!0&&j.setState(w,W,!1),w.transparent===!0&&w.side===ze&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,xo(w,O,H),w.side=Ln,w.needsUpdate=!0,xo(w,O,H),w.side=ze):xo(w,O,H)}this.compile=function(w,O,W=null){W===null&&(W=w),I!==null&&I.renderStart(w,O,W),b=Y.get(W),b.init(O),S.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),w!==W&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Et=this.localClippingEnabled,rt=j.init(this.clippingPlanes,Et),rt===!0&&j.setGlobalState(this.clippingPlanes,O),I!==null&&ut.render(b.state.shadowsArray,W,O);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let wt=0;wt<ft.length;wt++){let pt=ft[wt];rp(pt,W,O,V),H.add(pt)}else rp(ft,W,O,V),H.add(ft)}),b=S.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(w,O,W=null){let H=this.compile(w,O,W);return new Promise(V=>{function ft(){if(H.forEach(function(wt){let bt=kt.get(wt).currentProgram;(bt===void 0||bt.isReady())&&H.delete(wt)}),H.size===0){V(w);return}setTimeout(ft,10)}ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let lu=null;function tx(w){lu&&lu(w)}function op(){vs.stop()}function ap(){vs.start()}let vs=new Cg;vs.setAnimationLoop(tx),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){lu=w,it.setAnimationLoop(w),w===null?vs.stop():vs.start()},it.addEventListener("sessionstart",op),it.addEventListener("sessionend",ap),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(w,O);let W=it.enabled===!0&&it.isPresenting===!0,H=R!==null&&(J===null||W)&&R.begin(E,J);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,O,J),b=Y.get(w,S.length),b.init(O),b.state.textureUnits=qt.getTextureUnits(),S.push(b),mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ht.setFromArrayCamera(O):Q.setFromProjectionMatrix(mt,zn,O.reversedDepth),Et=this.localClippingEnabled,rt=j.init(this.clippingPlanes,Et),T=dt.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let wt=E.xr.getDepthSensingMesh();wt!==null&&hu(wt,O,-1/0,E.sortObjects)}hu(w,O,0,E.sortObjects),T.finish(),I!==null&&I.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(Ft,Se),oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,oe&&At.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),rt===!0&&j.beginShadows();let V=b.state.shadowsArray;if(ut.render(V,w,O),rt===!0&&j.endShadows(),(H&&R.hasRenderPass())===!1){let wt=T.opaque,pt=T.transmissive;if(b.setupLights(),O.isArrayCamera){let bt=O.cameras;if(pt.length>0)for(let Bt=0,Wt=bt.length;Bt<Wt;Bt++){let ae=bt[Bt];lp(wt,pt,w,ae)}oe&&At.render(w);for(let Bt=0,Wt=bt.length;Bt<Wt;Bt++){let ae=bt[Bt];cp(T,w,ae,ae.viewport)}}else pt.length>0&&lp(wt,pt,w,O),oe&&At.render(w),cp(T,w,O)}J!==null&&z===0&&(qt.updateMultisampleRenderTarget(J),qt.updateRenderTargetMipmap(J)),H&&R.end(E),w.isScene===!0&&w.onAfterRender(E,w,O),xt.resetDefaultState(),q=-1,K=null,S.pop(),S.length>0?(b=S[S.length-1],qt.setTextureUnits(b.state.textureUnits),rt===!0&&j.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function hu(w,O,W,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let wt=O.isArrayCamera?ht:Q;if(!w.frustumCulled||w.intersectsFrustum(wt)){H&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(mt);let pt=et.update(w),bt=w.material;bt.visible&&T.push(w,pt,bt,W,Ut.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=O.isArrayCamera?ht:Q;if(!w.frustumCulled||w.intersectsFrustum(wt)){let pt=et.update(w),bt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ut.copy(pt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(mt)),Array.isArray(bt)){let Bt=pt.groups;for(let Wt=0,ae=Bt.length;Wt<ae;Wt++){let Pt=Bt[Wt],se=bt[Pt.materialIndex];se&&se.visible&&T.push(w,pt,se,W,Ut.z,Pt,O)}}else bt.visible&&T.push(w,pt,bt,W,Ut.z,null,O)}}}let ft=w.children;for(let wt=0,pt=ft.length;wt<pt;wt++)hu(ft[wt],O,W,H)}function cp(w,O,W,H){let{opaque:V,transmissive:ft,transparent:wt}=w;b.setupLightsView(W),rt===!0&&j.setGlobalState(E.clippingPlanes,W),H&&ct.viewport(ot.copy(H)),V.length>0&&Qa(V,O,W),ft.length>0&&Qa(ft,O,W),wt.length>0&&Qa(wt,O,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function lp(w,O,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Pn(1,1,{generateMipmaps:!0,type:Pt?si:An,minFilter:yi,samples:Math.max(4,be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ft=b.state.transmissionRenderTarget[H.id],wt=H.viewport||ot;ft.setSize(wt.z*E.transmissionResolutionScale,wt.w*E.transmissionResolutionScale);let pt=E.getRenderTarget(),bt=E.getActiveCubeFace(),Bt=E.getActiveMipmapLevel();E.setRenderTarget(ft),E.getClearColor($),at=E.getClearAlpha(),at<1&&E.setClearColor(16777215,.5),E.clear(),oe&&At.render(W);let Wt=E.toneMapping;E.toneMapping=vi;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),rt===!0&&j.setGlobalState(E.clippingPlanes,H),Qa(w,W,H),qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Be=O.length;se<Be;se++){let Ae=O[se],{object:Te,geometry:cn,material:Rt,group:mn}=Ae;if(Rt.side===ze&&Te.layers.test(H.layers)){let pe=Rt.side;Rt.side=rn,Rt.needsUpdate=!0,hp(Te,W,H,cn,Rt,mn),Rt.side=pe,Rt.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft))}E.setRenderTarget(pt,bt,Bt),E.setClearColor($,at),ae!==void 0&&(H.viewport=ae),E.toneMapping=Wt}function Qa(w,O,W){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ft=w.length;V<ft;V++){let wt=w[V],{object:pt,geometry:bt,group:Bt}=wt,Wt=wt.material;Wt.allowOverride===!0&&H!==null&&(Wt=H),pt.layers.test(W.layers)&&hp(pt,O,W,bt,Wt,Bt)}}function hp(w,O,W,H,V,ft){I!==null&&V.isNodeMaterial&&I.setObject(w,V),w.onBeforeRender(E,O,W,H,V,ft),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(E,O,W,H,w,ft),V.transparent===!0&&V.side===ze&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,E.renderBufferDirect(W,O,H,V,w,ft),V.side=Ln,V.needsUpdate=!0,E.renderBufferDirect(W,O,H,V,w,ft),V.side=ze):E.renderBufferDirect(W,O,H,V,w,ft),w.onAfterRender(E,O,W,H,V,ft)}function up(w){let O=0;for(let W of w)W.texture!==null&&O++;return O}function xo(w,O,W){O.isScene!==!0&&(O=ne);let H=kt.get(w),V=b.state.lights,ft=b.state.shadowsArray,wt=V.state.version,pt=Z.getParameters(w,V.state,ft,O,W,b.state.lightProbeGridArray),bt=Z.getProgramCacheKey(pt),Bt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Wt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=L.get(w.envMap||H.environment,Wt),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",Kt),Bt=new Map,H.programs=Bt,H.programVariants=new Map);let ae=Bt.get(bt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===wt)return fp(w,pt),ae}else pt.uniforms=Z.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,W,pt),w.onBeforeCompile(pt,E),ae=Z.acquireProgram(pt,bt),Bt.set(bt,ae),H.uniforms=pt.uniforms;let Pt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=j.uniform),fp(w,pt),H.needsLights=sx(w),H.lightsStateVersion=wt,H.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=up(b.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function ex(w,O,W,H,V){let ft=kt.get(w),wt=ft.currentProgram.id+","+H+","+V,pt=ft.programVariants.get(wt);return pt===void 0?(pt=xo(w,O,W),ft.programVariants.set(wt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=V),pt}function dp(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=$r.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function fp(w,O){let W=kt.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function nx(w,O,W,H,V){O.isScene!==!0&&(O=ne),qt.resetTextureUnits();let ft=O.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,pt=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:te.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=L.get(H.envMap||wt,bt),Wt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color,Ae=vi;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ae=E.toneMapping);let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,cn=Te!==void 0?Te.length:0,Rt=kt.get(H),mn=b.state.lights;if(rt===!0&&(Et===!0||w!==K)){let Ce=w===K&&H.id===q;j.setState(H,w,Ce)}let pe=!1,ys=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==mn.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Bt||H.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==ae||Rt.morphTargets!==Pt||Rt.morphNormals!==se||Rt.morphColors!==Be||Rt.morphTargetsCount!==cn||Rt.numLightProbeGrids!==up(b.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==pt||Rt.toneMapping!==Ae)&&(ys=!0):(pe=!0,Rt.__version=H.version);let ln=Rt.currentProgram;(pe===!0||ys===!0)&&(ln=ys===!0?ex(H,O,V,pt,Ae):xo(H,O,V),I&&H.isNodeMaterial&&I.onUpdateProgram(H,ln,Rt));let tc=!1,Ji=!1,Ms=!1,ue=ln.getUniforms(),tn=Rt.uniforms;if(ct.useProgram(ln.program)&&(tc=!0,Ji=!0,Ms=!0),H.id!==q&&(q=H.id,Ji=!0),tc||K!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(F,"projectionMatrix",w.projectionMatrix),ue.setValue(F,"viewMatrix",w.matrixWorldInverse);let $e=ue.map.cameraPosition;$e!==void 0&&$e.setValue(F,Yt.setFromMatrixPosition(w.matrixWorld)),be.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ji=!0,Ms=!0)}if(Rt.needsLights&&(mn.state.sunShadowMap.length>0&&ue.setValue(F,"sunShadowMap",mn.state.sunShadowMap,qt),mn.state.directionalShadowMap.length>0&&ue.setValue(F,"directionalShadowMap",mn.state.directionalShadowMap,qt),mn.state.spotShadowMap.length>0&&ue.setValue(F,"spotShadowMap",mn.state.spotShadowMap,qt),mn.state.pointShadowMap.length>0&&ue.setValue(F,"pointShadowMap",mn.state.pointShadowMap,qt)),V.isSkinnedMesh){ue.setOptional(F,V,"bindMatrix"),ue.setOptional(F,V,"bindMatrixInverse");let Ce=V.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ue.setValue(F,"boneTexture",Ce.boneTexture,qt))}V.isBatchedMesh&&(ue.setOptional(F,V,"batchingTexture"),ue.setValue(F,"batchingTexture",V._matricesTexture,qt),ue.setOptional(F,V,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",V._indirectTexture,qt),ue.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",V._colorsTexture,qt));let Jn=W.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&D.update(V,W,ln),(Ji||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ue.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Tb()),Ji){if(ue.setValue(F,"toneMappingExposure",E.toneMappingExposure),Rt.needsLights&&ix(tn,Ms),ft&&H.fog===!0&&lt.refreshFogUniforms(tn,ft),lt.refreshMaterialUniforms(tn,H,gt,Ot,b.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ce=M,$e=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(Ce.textures[$e]=li.texture,Ce.min[$e]=li.boundingBox.min,Ce.max[$e]=li.boundingBox.max,Ce.resolution[$e]=li.resolution,Ce.intensity[$e]=li.intensity,$e++);for(let li in Ce)Ce[li].length=$e;tn.probesSH.value=Ce.textures,tn.probesMin.value=Ce.min,tn.probesMax.value=Ce.max,tn.probesResolution.value=Ce.resolution,tn.probesIntensity.value=Ce.intensity}$r.upload(F,dp(Rt),tn,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($r.upload(F,dp(Rt),tn,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(F,"center",V.center),ue.setValue(F,"modelViewMatrix",V.modelViewMatrix),ue.setValue(F,"normalMatrix",V.normalMatrix),ue.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ce=H.uniformsGroups;for(let $e=0,li=Ce.length;$e<li;$e++){let mp=Ce[$e];_t.update(mp,ln),_t.bind(mp,ln)}}return ln}function ix(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function sx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(w,O,W){let H=kt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),kt.get(w.texture).__webglTexture=O,kt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let W=kt.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,W=0){J=w,G=O,z=W;let H=null,V=!1,ft=!1;if(w){let pt=kt.get(w);if(pt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),ot.copy(w.viewport),St.copy(w.scissor),Gt=w.scissorTest,ct.viewport(ot),ct.scissor(St),ct.setScissorTest(Gt),q=-1;return}else if(pt.__webglFramebuffer===void 0)qt.setupRenderTarget(w);else if(pt.__hasExternalTextures)qt.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Wt=w.depthTexture;if(pt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(w.width!==Wt.image.width||w.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(w)}}let bt=w.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Bt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?H=Bt[O][W]:H=Bt[O],V=!0):w.samples>0&&qt.useMultisampledRTT(w)===!1?H=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[W]:H=Bt,ot.copy(w.viewport),St.copy(w.scissor),Gt=w.scissorTest}else ot.copy(zt).multiplyScalar(gt).round(),St.copy(jt).multiplyScalar(gt).round(),Gt=le;if(W!==0&&(H=N),ct.bindFramebuffer(F.FRAMEBUFFER,H)&&ct.drawBuffers(w,H),ct.viewport(ot),ct.scissor(St),ct.setScissorTest(Gt),V){let pt=kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,W)}else if(ft){let pt=O;for(let bt=0;bt<w.textures.length;bt++){let Bt=kt.get(w.textures[bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+bt,Bt.__webglTexture,W,pt)}}else if(w!==null&&W!==0){let pt=kt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,W)}q=-1};function pp(w){let O=kt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=be.textureFormatReadable(w.format),O.__typeReadable=be.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,W,H,V,ft,wt,pt=0){if(!(w&&w.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Bt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,bt);try{let Wt=w.textures[pt],ae=Wt.format,Pt=Wt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let se=pp(Wt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&W>=0&&W<=w.height-V&&F.readPixels(O,W,H,V,st.convert(ae),st.convert(Pt),ft)}finally{ct.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,H,V,ft,wt,pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(bt=bt[wt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(O>=0&&O<=w.width-H&&W>=0&&W<=w.height-V){let Bt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,bt);let Wt=w.textures[pt],ae=Wt.format,Pt=Wt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let se=pp(Wt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(O,W,H,V,st.convert(ae),st.convert(Pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Zm(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Be),F.deleteSync(Ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,W=0){let H=Math.pow(2,-W),V=Math.floor(w.image.width*H),ft=Math.floor(w.image.height*H),wt=O!==null?O.x:0,pt=O!==null?O.y:0;qt.setTexture2D(w,0),ct.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,wt,pt,V,ft),ct.unbindTexture()},this.copyTextureToTexture=function(w,O,W=null,H=null,V=0,ft=0){let wt,pt,bt,Bt,Wt,ae,Pt,se,Be,Ae=w.isCompressedTexture?w.mipmaps[ft]:w.image;if(W!==null)wt=W.max.x-W.min.x,pt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Wt=W.min.y,ae=W.isBox3?W.min.z:0;else{let ue=Math.pow(2,-V);wt=Math.floor(w.width*ue),pt=Math.floor(w.height*ue),w.isDataArrayTexture?bt=Ae.depth:w.isData3DTexture?bt=Math.floor(Ae.depth*ue):bt=1,Bt=0,Wt=0,ae=0}H!==null?(Pt=H.x,se=H.y,Be=H.z):(Pt=0,se=0,Be=0);let Te=st.convert(O.format),cn=st.convert(O.type),Rt;O.isData3DTexture?(qt.setTexture3D(O,0),Rt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),Rt=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),Rt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let mn=ct.getParameter(F.UNPACK_ROW_LENGTH),pe=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),ys=ct.getParameter(F.UNPACK_SKIP_PIXELS),ln=ct.getParameter(F.UNPACK_SKIP_ROWS),tc=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let Ji=w.isDataArrayTexture||w.isData3DTexture,Ms=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ue=kt.get(w),tn=kt.get(O),Jn=kt.get(ue.__renderTarget),Ce=kt.get(tn.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let $e=0;$e<bt;$e++)Ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(w).__webglTexture,V,ae+$e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,ft,Be+$e)),F.blitFramebuffer(Bt,Wt,Bt+wt,Wt+pt,Pt,se,Pt+wt,se+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||kt.has(w)){let ue=kt.get(w),tn=kt.get(O);ct.bindFramebuffer(F.READ_FRAMEBUFFER,U),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Jn=0;Jn<bt;Jn++)Ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.__webglTexture,V,ae+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,V),Ms?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,ft,Be+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,ft),V!==0?F.blitFramebuffer(Bt,Wt,Bt+wt,Wt+pt,Pt,se,Pt+wt,se+pt,F.COLOR_BUFFER_BIT,F.NEAREST):Ms?F.copyTexSubImage3D(Rt,ft,Pt,se,Be+Jn,Bt,Wt,wt,pt):F.copyTexSubImage2D(Rt,ft,Pt,se,Bt,Wt,wt,pt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ms?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Rt,ft,Pt,se,Be,wt,pt,bt,Te,cn,Ae.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,ft,Pt,se,Be,Ae.width,Ae.height,bt,Te,Ae.data):F.texSubImage3D(Rt,ft,Pt,se,Be,wt,pt,bt,Te,cn,Ae):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,Pt,se,wt,pt,Te,cn,Ae.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,Pt,se,Ae.width,Ae.height,Te,Ae.data):F.texSubImage2D(F.TEXTURE_2D,ft,Pt,se,wt,pt,Te,cn,Ae);ct.pixelStorei(F.UNPACK_ROW_LENGTH,mn),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,ys),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ln),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,tc),ft===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Rt),ct.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){G=0,z=0,J=null,ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ls="0.5.2",yt={STEP:.03333333333333333,HP:100,SPEED:4,EYE:1.55,RADIUS:.27,HEIGHT:1.7,DODGE_DIST:2,DODGE_TIME:.2,DODGE_CD:4,CHARGES:3,DAMAGE:25,RANGE:8,FIRE_GAP:.4,RECHARGE:1.5,PULSE_SPEED:34,INTERACT_RANGE:1.5,SPAWN_PROTECT:2,AIM_ASSIST_DEG:4,DOM_TIME:180,DOM_CAPTURE:[0,5,3,2],DOM_NEUTRALIZE:3,DOM_OVERTIME:30,ZERO_PREP:30,ZERO_CLOCK:120,ZERO_PLANT:2,ZERO_PANEL_OPEN:1,ZERO_EVAC:1,ZERO_PULSE_RANGE:8.5,RES_TIME:180,RES_HELP:{autonoma:1,assustada:3,transporte:2},RES_EXTRACT:2,RES_CARRY_SLOW:.8,RES_DOWN:5,RES_REVIVE:2,RES_REVIVE_HP:40},qs=r=>[0,1,1.5,2][Math.max(0,Math.min(3,r))],Jd={teto:.15,retorno:3};function kg(r,t=180){let e=Math.ceil(r*180/t),n;return e<=0?n=1.3:e<=3?n=1.25:e<=6?n=1.2:e<=9?n=1.15:e<=12?n=1.1:e<=15?n=1.05:n=1,+(1+(n-1)*Jd.teto/.3).toFixed(3)}var Hg=r=>Jd.retorno>0?Jd.retorno:Math.min(10,2+r),gh={fogo:{id:"fogo",nome:"Equipe Fogo",curto:"Fogo",cor:"#ff6a2b",cor2:"#ffd24a",escura:"#5a1608",padrao:"diagonais"},gelo:{id:"gelo",nome:"Equipe Gelo",curto:"Gelo",cor:"#c9efff",cor2:"#7fb6ff",escura:"#16324d",padrao:"pontos"},agua:{id:"agua",nome:"Equipe \xC1gua",curto:"\xC1gua",cor:"#1fa8e0",cor2:"#59e0d0",escura:"#062a48",padrao:"ondas"}},Zr=[["fogo","gelo"],["gelo","agua"],["agua","fogo"]],hs=[{id:"aprendiz",nome:"Aprendiz",reacao:.9,erro:12},{id:"iniciante",nome:"Iniciante",reacao:.7,erro:9},{id:"normal",nome:"Normal",reacao:.5,erro:6},{id:"avancado",nome:"Avan\xE7ado",reacao:.35,erro:4},{id:"especialista",nome:"Especialista",reacao:.25,erro:2}],Xs=[{id:"ousado",nome:"Ousado",dica:"Aceita mais risco para agir cedo."},{id:"cauteloso",nome:"Cauteloso",dica:"Prefere continuar na partida."},{id:"cooperativo",nome:"Cooperativo",dica:"Atende primeiro o pedido de quem joga junto."},{id:"competitivo",nome:"Competitivo",dica:"Procura o confronto que muda a disputa."},{id:"estrategista",nome:"Estrategista",dica:"Compara objetivo, dist\xE2ncia e tempo."},{id:"explorador",nome:"Explorador",dica:"Vai conferir o que ningu\xE9m viu ainda."},{id:"protetor",nome:"Protetor",dica:"Acompanha quem j\xE1 est\xE1 fazendo algo."},{id:"imprevisivel",nome:"Imprevis\xEDvel",dica:"Alterna entre op\xE7\xF5es que servem."}],xh=[{id:"acompanhe",nome:"Acompanhe",icone:"\u{1F463}"},{id:"proteja",nome:"Proteja",icone:"\u{1F6E1}\uFE0F"},{id:"aguarde",nome:"Aguarde",icone:"\u270B"},{id:"investigue",nome:"Investigue",icone:"\u{1F50E}"},{id:"ajuda",nome:"Ajuda",icone:"\u{1F198}"},{id:"reagrupar",nome:"Reagrupar",icone:"\u{1F501}"}];function Vg(r){let t=r>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Kr=Math.pow(2,-24),Ua=Symbol("SKIP_GENERATION"),_h={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ua]:!1};function Ee(r,t,e){return e.min.x=t[r],e.min.y=t[r+1],e.min.z=t[r+2],e.max.x=t[r+3],e.max.y=t[r+4],e.max.z=t[r+5],e}function Oa(r){let t=-1,e=-1/0;for(let n=0;n<3;n++){let i=r[n+3]-r[n];i>e&&(e=i,t=n)}return t}function Zd(r,t,e){for(let n=0;n<3;n++){let i=t[r+2*n],s=t[r+2*n+1],o=i-s,a=i+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function vh(r){let t=r[3]-r[0],e=r[4]-r[1],n=r[5]-r[2];return 2*(t*e+e*n+n*t)}function he(r,t){return t[r+15]===65535}function ve(r,t){return t[r+6]}function Me(r,t){return t[r+14]}function ge(r){return r+8}function xe(r,t){let e=t[r+6];return r+e*8}function Qr(r,t){return t[r+7]}function yh(r,t,e,n,i){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,d=1/0,u=1/0,f=1/0,p=-1/0,x=-1/0,m=-1/0,g=r.offset||0;for(let _=(t-g)*6,y=(t+e-g)*6;_<y;_+=6){let M=r[_+0],T=r[_+1],b=M-T,v=M+T;b<s&&(s=b),v>c&&(c=v),M<d&&(d=M),M>p&&(p=M);let S=r[_+2],R=r[_+3],E=S-R,C=S+R;E<o&&(o=E),C>l&&(l=C),S<u&&(u=S),S>x&&(x=S);let I=r[_+4],N=r[_+5],U=I-N,B=I+N;U<a&&(a=U),B>h&&(h=B),I<f&&(f=I),I>m&&(m=I)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,i[0]=d,i[1]=u,i[2]=f,i[3]=p,i[4]=x,i[5]=m}var Ei=8,Qd=8,Kd=new Int32Array(Ei),Ti=new Float32Array(Ei*6),to=new Float32Array(Ei*6),oi=new Float32Array(6),Mh=new Float32Array(6),us=new Int32Array(Qd),Wg=new Float32Array(Qd*6);function wb(r,t,e,n){for(let i=0;i<3;i++){let s=t[r+2*i],o=t[r+2*i+1],a=s-o,c=s+o;a<e[n+i]&&(e[n+i]=a),c>e[n+i+3]&&(e[n+i+3]=c)}}function qg(r,t){let e=r[t+3]-r[t],n=r[t+4]-r[t+1],i=r[t+5]-r[t+2];return 2*(e*n+n*i+i*e)}function Xg(r,t,e,n,i,s){let o=-1,a=0;if(s===0)o=Oa(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=Oa(r),o!==-1&&(a=Rb(e,n,i,o));else if(s===2){let c=vh(r),l=1.25*i,h=e.offset||0,d=(n-h)*6,u=(n+i-h)*6;for(let f=0;f<3;f++){let p=t[f],g=(t[f+3]-p)/Ei;if(i<Qd){for(let _=0;_<i;_++){let y=d+_*6,M=e[y+2*f],T=_;for(;T>0&&e[us[T-1]+2*f]>M;)us[T]=us[T-1],T--;us[T]=y}for(let _=0;_<3;_++)oi[_]=1/0,oi[_+3]=-1/0,Mh[_]=1/0,Mh[_+3]=-1/0;for(let _=i-1;_>=0;_--)Zd(us[_],e,Mh),Wg.set(Mh,_*6);for(let _=0;_<i-1;_++){Zd(us[_],e,oi);let y=e[us[_+1]+2*f];if(e[us[_]+2*f]===y)continue;let M=_+1,T=i-M,b=vh(oi)/c,v=qg(Wg,M*6)/c,S=1+1.25*(b*M+v*T);S<l&&(o=f,l=S,a=y)}}else{for(let M=0;M<Ei;M++){Kd[M]=0;for(let T=0;T<3;T++)Ti[M*6+T]=1/0,Ti[M*6+T+3]=-1/0}for(let M=d;M<u;M+=6){let v=~~((e[M+2*f]-p)/g);v>=Ei&&(v=Ei-1),Kd[v]++,wb(M,e,Ti,v*6)}let _=(Ei-1)*6;for(let M=0;M<6;M++)to[_+M]=Ti[_+M];for(let M=Ei-2;M>=0;M--){let T=M*6,b=T+6;for(let v=0;v<3;v++)to[T+v]=Math.min(Ti[T+v],to[b+v]),to[T+v+3]=Math.max(Ti[T+v+3],to[b+v+3])}let y=0;for(let M=0;M<Ei-1;M++){let T=M*6,b=Kd[M];if(b!==0)for(let C=0;C<3;C++)y===0?(oi[C]=Ti[T+C],oi[C+3]=Ti[T+C+3]):(oi[C]=Math.min(oi[C],Ti[T+C]),oi[C+3]=Math.max(oi[C+3],Ti[T+C+3]));y+=b;let v=0,S=0;y!==0&&(v=vh(oi)/c);let R=i-y;R!==0&&(S=qg(to,T+6)/c);let E=1+1.25*(v*y+S*R);E<l&&(o=f,l=E,a=p+g+M*g)}}}}else typeof s=="function"?{axis:o,pos:a}=s(r,t,e,n,i,e.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function Rb(r,t,e,n){let i=0,s=r.offset;for(let o=t,a=t+e;o<a;o++)i+=r[(o-s)*6+n*2];return i/e}function $g(r,t,e,n,i,s){let o=n,a=n+i-1,c=s.pos,l=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let d=0;d<t;d++){let u=r[o*t+d];r[o*t+d]=r[a*t+d],r[a*t+d]=u}for(let d=0;d<6;d++){let u=o-h,f=a-h,p=e[u*6+d];e[u*6+d]=e[f*6+d],e[f*6+d]=p}o++,a--}else return o}}var Cb=Math.pow(2,32),eo=new Float32Array(6),Sh=new Float32Array(6);function Pb(r,t,e,n,i,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:d,useSharedArrayBuffer:u=!1}=i,f=r.primitiveBuffer,p=r.primitiveBufferStride,x=u?SharedArrayBuffer:ArrayBuffer,m=new x(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),_=new Uint32Array(m),y=new Uint16Array(m),M=0,T=!1;return yh(t,e,n,eo,Sh),S(e,n,0),m.slice(0,M*32);function b(R){d&&d((R-s.offset)/s.count)}function v(R,E,C){let I=R*2;_[R+6]=E,y[I+14]=C,y[I+15]=65535,b(E+C)}function S(R,E,C){let I=M++,N=I*8;g.set(eo,N),!T&&C>=o&&(T=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let U=E>l;if(E<=c&&!U||C>=o){v(N,R,E);return}let B=Xg(eo,Sh,t,R,E,h),G=B.axis===-1?-1:$g(f,p,t,R,E,B);if(B.axis===-1||G===R||G===R+E){if(!U){v(N,R,E);return}B.axis=Math.max(0,Oa(eo)),G=R+Math.max(1,Math.floor(E/2))}_[N+7]=B.axis;let z=G-R;yh(t,R,z,eo,Sh),S(R,z,C+1);let J=M-I;if(J>Cb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[N+6]=J;let q=E-z;yh(t,G,q,eo,Sh),S(G,q,C+1)}}function Yg(r,t){let e=r.getRootRanges(t.range),n=e[0],i=e[e.length-1],s={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,r.computePrimitiveBounds(s.offset,s.count,o),r._roots=e.map(a=>Pb(r,o,a.offset,a.count,t,s))}var ds=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var tf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},re=new tf;var fs,io,no=[],bh=new ds(()=>new me);function jg(r,t,e,n,i,s){fs=bh.getPrimitive(),io=bh.getPrimitive(),no.push(fs,io),re.setBuffer(r._roots[t]);let o=ef(0,r.geometry,e,n,i,s);re.clearBuffer(),bh.releasePrimitive(fs),bh.releasePrimitive(io),no.pop(),no.pop();let a=no.length;return a>0&&(io=no[a-1],fs=no[a-2]),o}function ef(r,t,e,n,i=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=re,h=r*2;if(he(h,c)){let u=ve(r,l),f=Me(h,c);return Ee(r,a,fs),n(u,f,!1,o,s+r/8,fs)}else{let E=function(I){let{uint16Array:N,uint32Array:U}=re,B=I*2;for(;!he(B,N);)I=ge(I),B=I*2;return ve(I,U)},C=function(I){let{uint16Array:N,uint32Array:U}=re,B=I*2;for(;!he(B,N);)I=xe(I,U),B=I*2;return ve(I,U)+Me(B,N)},u=ge(r),f=xe(r,l),p=u,x=f,m,g,_,y;if(i&&(_=fs,y=io,Ee(p,a,_),Ee(x,a,y),m=i(_),g=i(y),g<m)){p=f,x=u;let I=m;m=g,g=I,_=y}_||(_=fs,Ee(p,a,_));let M=he(p*2,c),T=e(_,M,m,o+1,s+p/8),b;if(T===2){let I=E(p),U=C(p)-I;b=n(I,U,!0,o+1,s+p/8,_)}else b=T&&ef(p,t,e,n,i,s,o+1);if(b)return!0;y=io,Ee(x,a,y);let v=he(x*2,c),S=e(y,v,g,o+1,s+x/8),R;if(S===2){let I=E(x),U=C(x)-I;R=n(I,U,!0,o+1,s+x/8,y)}else R=S&&ef(x,t,e,n,i,s,o+1);return!!R}}var Fa=new re.constructor,Th=new re.constructor,ps=new ds(()=>new me),so=new me,ro=new me,sf=new me,rf=new me,of=!1;function Jg(r,t,e,n){if(of)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");of=!0;let i=r._roots,s=t._roots,o,a=0,c=0,l=new Lt().copy(e).invert();for(let h=0,d=i.length;h<d;h++){Fa.setBuffer(i[h]),c=0;let u=ps.getPrimitive();Ee(0,Fa.float32Array,u),u.applyMatrix4(l);for(let f=0,p=s.length;f<p&&(Th.setBuffer(s[f]),o=ai(0,0,e,l,n,a,c,0,0,u),Th.clearBuffer(),c+=s[f].byteLength/32,!o);f++);if(ps.releasePrimitive(u),Fa.clearBuffer(),a+=i[h].byteLength/32,o)break}return of=!1,o}function ai(r,t,e,n,i,s=0,o=0,a=0,c=0,l=null,h=!1){let d,u;h?(d=Th,u=Fa):(d=Fa,u=Th);let f=d.float32Array,p=d.uint32Array,x=d.uint16Array,m=u.float32Array,g=u.uint32Array,_=u.uint16Array,y=r*2,M=t*2,T=he(y,x),b=he(M,_),v=!1;if(b&&T)h?v=i(ve(t,g),Me(t*2,_),ve(r,p),Me(r*2,x),c,o+t/8,a,s+r/8):v=i(ve(r,p),Me(r*2,x),ve(t,g),Me(t*2,_),a,s+r/8,c,o+t/8);else if(b){let S=ps.getPrimitive();Ee(t,m,S),S.applyMatrix4(e);let R=ge(r),E=xe(r,p);Ee(R,f,so),Ee(E,f,ro);let C=S.intersectsBox(so),I=S.intersectsBox(ro);v=C&&ai(t,R,n,e,i,o,s,c,a+1,S,!h)||I&&ai(t,E,n,e,i,o,s,c,a+1,S,!h),ps.releasePrimitive(S)}else{let S=ge(t),R=xe(t,g);Ee(S,m,sf),Ee(R,m,rf);let E=l.intersectsBox(sf),C=l.intersectsBox(rf);if(E&&C)v=ai(r,S,e,n,i,s,o,a,c+1,l,h)||ai(r,R,e,n,i,s,o,a,c+1,l,h);else if(E)if(T)v=ai(r,S,e,n,i,s,o,a,c+1,l,h);else{let I=ps.getPrimitive();I.copy(sf).applyMatrix4(e);let N=ge(r),U=xe(r,p);Ee(N,f,so),Ee(U,f,ro);let B=I.intersectsBox(so),G=I.intersectsBox(ro);v=B&&ai(S,N,n,e,i,o,s,c,a+1,I,!h)||G&&ai(S,U,n,e,i,o,s,c,a+1,I,!h),ps.releasePrimitive(I)}else if(C)if(T)v=ai(r,R,e,n,i,s,o,a,c+1,l,h);else{let I=ps.getPrimitive();I.copy(rf).applyMatrix4(e);let N=ge(r),U=xe(r,p);Ee(N,f,so),Ee(U,f,ro);let B=I.intersectsBox(so),G=I.intersectsBox(ro);v=B&&ai(R,N,n,e,i,o,s,c,a+1,I,!h)||G&&ai(R,U,n,e,i,o,s,c,a+1,I,!h),ps.releasePrimitive(I)}}return v}var Eh=new class{constructor(){let r=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=r=s._roots[o],this.uint16Array=e=new Uint16Array(r),this.uint32Array=t=new Uint32Array(r)},this.reset=()=>{this.root=null,this.buffer=r=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!he(o,e);)s=ge(s),o=s*2;return ve(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!he(o,e);)s=xe(s,t),o=s*2;return ve(s,t)+Me(o,e)};let i=(s,o,a)=>{let c=o*2,l=he(c,e);if(!s(a,l,o)&&!l){let d=ge(o),u=xe(o,t);i(s,d,a+1),i(s,u,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,h=t[c+6],d=e[l+14];return s(o,a,new Float32Array(r,c*4,6),h,d)}else{let l=Qr(c,t);return s(o,a,new Float32Array(r,c*4,6),l)}})}}};var Zg="0.10.1";var Kg=new me,oo=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=Zg);var Ah=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={..._h,...t},Yg(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let d=t,u=t+e;d<u;d++){this.writePrimitiveBounds(d,oo,0);let[f,p,x,m,g,_]=oo;f<s&&(s=f),m>c&&(c=m),p<o&&(o=p),g>l&&(l=g),x<a&&(a=x),_>h&&(h=_)}return n[i+0]=s,n[i+1]=o,n[i+2]=a,n[i+3]=c,n[i+4]=l,n[i+5]=h,n}computePrimitiveBounds(t,e,n){let i=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,oo,0);let[a,c,l,h,d,u]=oo,f=(a+h)/2,p=(c+d)/2,x=(l+u)/2,m=(h-a)/2,g=(d-c)/2,_=(u-l)/2,y=(s-i)*6;n[y+0]=f,n[y+1]=m+(Math.abs(f)+m)*Kr,n[y+2]=p,n[y+3]=g+(Math.abs(p)+g)*Kr,n[y+4]=x,n[y+5]=_+(Math.abs(x)+_)*Kr}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,i=e.length;n<i;n++)e[n]+=t}else{let n=this._roots;for(let i=0;i<n.length;i++){let s=n[i],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let h=8*l,d=2*h;he(d,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){Eh.setBVH(this,e),Eh.traverse(t),Eh.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let i=t[e],s=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),c=i.byteLength/32;for(let l=c-1;l>=0;l--){let h=l*8,d=h*2;if(he(d,o)){let f=ve(h,s),p=Me(d,o);this.writePrimitiveRangeBounds(f,p,oo,0),a.set(oo,h)}else{let f=ge(h),p=xe(h,s);for(let x=0;x<3;x++){let m=a[f+x],g=a[f+x+3],_=a[p+x],y=a[p+x+3];a[h+x]=m<_?m:_,a[h+x+3]=g>y?g:y}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Ee(0,new Float32Array(n),Kg),t.union(Kg)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(i&&s){let d=i;i=(u,f,p,x,m)=>d(u,f,p,x,m)?!0:a(u,f,this,s,p,x,o)}else i||(s?i=(d,u,f,p)=>a(d,u,this,s,f,p,o):i=(d,u,f)=>f);let c=!1,l=0,h=this._roots;for(let d=0,u=h.length;d<u;d++){let f=h[d];if(c=jg(this,d,n,i,e,l),c)break;l+=f.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Jg(this,t,e,i)}};function Qg(){return typeof SharedArrayBuffer<"u"}function af(r){return r.index?r.index.count:r.attributes.position.count}function ms(r){return af(r)/3}function Lb(r,t=ArrayBuffer){return r>65535?new Uint32Array(new t(4*r)):new Uint16Array(new t(2*r))}function t0(r,t){if(!r.index){let e=r.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=Lb(e,n);r.setIndex(new De(i,1));for(let s=0;s<e;s++)i[s]=s}}function Nb(r,t,e){let n=af(r)/e,i=t||r.drawRange,s=i.start/e,o=(i.start+i.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function Db(r,t){return r.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function cf(r,t,e){let n=Nb(r,t,e),i=Db(r,e);if(!i.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=af(r)/e,l=[];for(let u of i){let{offset:f,count:p}=u,x=f,m=isFinite(p)?p:c-f,g=f+m;x<a&&g>o&&(l.push({pos:Math.max(o,x),isStart:!0}),l.push({pos:Math.min(a,g),isStart:!1}))}l.sort((u,f)=>u.pos!==f.pos?u.pos-f.pos:u.type==="end"?-1:1);let h=0,d=null;for(let u of l){let f=u.pos;h!==0&&f!==d&&s.push({offset:d,count:f-d}),h+=u.isStart?1:-1,d=f}return s}function Ub(r,t){let e=r[r.length-1],n=e.offset+e.count>2**16,i=r.reduce((l,h)=>l+h.count,0),s=n?4:2,o=t?new SharedArrayBuffer(i*s):new ArrayBuffer(i*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<r.length;l++){let{offset:h,count:d}=r[l];for(let u=0;u<d;u++)a[c+u]=h+u;c+=d}return a}var wh=class extends Ah{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Qg())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={..._h,...e},e[Ua]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let i=cf(e,t.range,n),s=Ub(i,t.useSharedArrayBuffer);this._indirectBuffer=s}else t0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new me))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:cf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Dn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}};Dn.prototype.setFromBox=(function(){let r=new P;return function(e,n){let i=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){r.x=i.x*c+s.x*(1-c),r.y=i.y*l+s.y*(1-l),r.z=i.z*h+s.z*(1-h);let d=e.dot(r);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var Ob=(function(){let r=new P,t=new P,e=new P;return function(i,s,o){let a=i.start,c=r,l=s.start,h=t;e.subVectors(a,l),r.subVectors(i.end,i.start),t.subVectors(s.end,s.start);let d=e.dot(h),u=h.dot(c),f=h.dot(h),p=e.dot(c),m=c.dot(c)*f-u*u,g,_;m!==0?g=(d*u-p*f)/m:g=0,_=(d+g*u)/f,o.x=g,o.y=_}})(),Ba=(function(){let r=new tt,t=new P,e=new P;return function(i,s,o,a){Ob(i,s,r);let c=r.x,l=r.y;if(c>=0&&c<=1&&l>=0&&l<=1){i.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?i.at(0,o):i.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=i.start:h=i.end;let d;l<0?d=s.start:d=s.end;let u=t,f=e;if(i.closestPointToPoint(d,!0,t),s.closestPointToPoint(h,!0,e),u.distanceToSquared(d)<=f.distanceToSquared(h)){o.copy(u),a.copy(d);return}else{o.copy(h),a.copy(f);return}}}})(),e0=(function(){let r=new P,t=new P,e=new xn,n=new sn;return function(s,o){let{radius:a,center:c}=s,{a:l,b:h,c:d}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a||(n.start=l,n.end=d,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(c,!0,r).distanceTo(c)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){let g=x.projectPoint(c,t);if(o.containsPoint(g))return!0}return!1}})();var Fb=["x","y","z"],qi=1e-15,n0=qi*qi;function Wn(r){return Math.abs(r)<qi}var on=class extends bn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new Dn),this.points=[this.a,this.b,this.c],this.plane=new xn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new sn,this.needsUpdate=!0}intersectsSphere(t){return e0(t,this)}update(){let t=this.a,e=this.b,n=this.c,i=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,i);let l=s[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,i);let d=s[2],u=o[2];d.subVectors(e,n),u.setFromPoints(d,i);let f=s[3],p=o[3];f.subVectors(n,t),p.setFromPoints(f,i);let x=l.length(),m=d.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<qi?m<qi||g<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<qi?g<qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<qi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};on.prototype.closestPointToSegment=(function(){let r=new P,t=new P,e=new sn;return function(i,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=i,l=this.points,h,d=1/0,u=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(c);if(u*f<0&&this.plane.intersectLine(i,r)!==null&&this.containsPoint(r))return s&&s.copy(r),o&&o.copy(r),0;for(let p=0;p<3;p++){let x=(p+1)%3;e.start.copy(l[p]),e.end.copy(l[x]),Ba(e,i,r,t),h=r.distanceToSquared(t),h<d&&(d=h,s&&s.copy(r),o&&o.copy(t))}return this.closestPointToPoint(a,r),h=a.distanceToSquared(r),h<d&&(d=h,s&&s.copy(r),o&&o.copy(a)),this.closestPointToPoint(c,r),h=c.distanceToSquared(r),h<d&&(d=h,s&&s.copy(r),o&&o.copy(c)),Math.sqrt(d)}})();on.prototype.intersectsTriangle=(function(){let r=new on,t=new Dn,e=new Dn,n=new P,i=new P,s=new P,o=new P,a=new sn,c=new sn,l=new P,h=new tt,d=new tt;function u(y,M,T,b){let v=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?v.copy(y.plane.normal):v.copy(M.plane.normal);let S=y.satBounds,R=y.satAxes;for(let I=1;I<4;I++){let N=S[I],U=R[I];if(t.setFromPoints(U,M.points),N.isSeparated(t)||(o.copy(v).cross(U),t.setFromPoints(o,y.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}let E=M.satBounds,C=M.satAxes;for(let I=1;I<4;I++){let N=E[I],U=C[I];if(t.setFromPoints(U,y.points),N.isSeparated(t)||(o.crossVectors(v,U),t.setFromPoints(o,y.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}return T&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),T.start.set(0,0,0),T.end.set(0,0,0)),!0}function f(y,M,T,b,v,S,R,E,C,I,N){let U=R/(R-E);I.x=b+(v-b)*U,N.start.subVectors(M,y).multiplyScalar(U).add(y),U=R/(R-C),I.y=b+(S-b)*U,N.end.subVectors(T,y).multiplyScalar(U).add(y)}function p(y,M,T,b,v,S,R,E,C,I,N){if(v>0)f(y.c,y.a,y.b,b,M,T,C,R,E,I,N);else if(S>0)f(y.b,y.a,y.c,T,M,b,E,R,C,I,N);else if(E*C>0||R!=0)f(y.a,y.b,y.c,M,T,b,R,E,C,I,N);else if(E!=0)f(y.b,y.a,y.c,T,M,b,E,R,C,I,N);else if(C!=0)f(y.c,y.a,y.b,b,M,T,C,R,E,I,N);else return!0;return!1}function x(y,M,T,b){let v=M.degenerateSegment,S=y.plane.distanceToPoint(v.start),R=y.plane.distanceToPoint(v.end);return Wn(S)?Wn(R)?u(y,M,T,b):(T&&(T.start.copy(v.start),T.end.copy(v.start)),y.containsPoint(v.start)):Wn(R)?(T&&(T.start.copy(v.end),T.end.copy(v.end)),y.containsPoint(v.end)):y.plane.intersectLine(v,n)!=null?(T&&(T.start.copy(n),T.end.copy(n)),y.containsPoint(n)):!1}function m(y,M,T){let b=M.a;return Wn(y.plane.distanceToPoint(b))&&y.containsPoint(b)?(T&&(T.start.copy(b),T.end.copy(b)),!0):!1}function g(y,M,T){let b=y.degenerateSegment,v=M.a;return b.closestPointToPoint(v,!0,n),v.distanceToSquared(n)<n0?(T&&(T.start.copy(v),T.end.copy(v)),!0):!1}function _(y,M,T,b){if(y.isDegenerateIntoSegment)if(M.isDegenerateIntoSegment){let v=y.degenerateSegment,S=M.degenerateSegment,R=i,E=s;v.delta(R),S.delta(E);let C=n.subVectors(S.start,v.start),I=R.x*E.y-R.y*E.x;if(Wn(I))return!1;let N=(C.x*E.y-C.y*E.x)/I,U=-(R.x*C.y-R.y*C.x)/I;if(N<0||N>1||U<0||U>1)return!1;let B=v.start.z+R.z*N,G=S.start.z+E.z*U;return Wn(B-G)?(T&&(T.start.copy(v.start).addScaledVector(R,N),T.end.copy(v.start).addScaledVector(R,N)),!0):!1}else return M.isDegenerateIntoPoint?g(y,M,T):x(M,y,T,b);else{if(y.isDegenerateIntoPoint)return M.isDegenerateIntoPoint?M.a.distanceToSquared(y.a)<n0?(T&&(T.start.copy(y.a),T.end.copy(y.a)),!0):!1:M.isDegenerateIntoSegment?g(M,y,T):m(M,y,T);if(M.isDegenerateIntoPoint)return m(y,M,T);if(M.isDegenerateIntoSegment)return x(y,M,T,b)}}return function(M,T=null,b=!1){this.needsUpdate&&this.update(),M.isExtendedTriangle?M.needsUpdate&&M.update():(r.copy(M),r.update(),M=r);let v=_(this,M,T,b);if(v!==void 0)return v;let S=this.plane,R=M.plane,E=R.distanceToPoint(this.a),C=R.distanceToPoint(this.b),I=R.distanceToPoint(this.c);Wn(E)&&(E=0),Wn(C)&&(C=0),Wn(I)&&(I=0);let N=E*C,U=E*I;if(N>0&&U>0)return!1;let B=S.distanceToPoint(M.a),G=S.distanceToPoint(M.b),z=S.distanceToPoint(M.c);Wn(B)&&(B=0),Wn(G)&&(G=0),Wn(z)&&(z=0);let J=B*G,q=B*z;if(J>0&&q>0)return!1;i.copy(S.normal),s.copy(R.normal);let K=i.cross(s),ot=0,St=Math.abs(K.x),Gt=Math.abs(K.y);Gt>St&&(St=Gt,ot=1),Math.abs(K.z)>St&&(ot=2);let at=Fb[ot],Tt=this.a[at],Ot=this.b[at],gt=this.c[at],Ft=M.a[at],Se=M.b[at],zt=M.c[at];if(p(this,Tt,Ot,gt,N,U,E,C,I,h,a))return u(this,M,T,b);if(p(M,Ft,Se,zt,J,q,B,G,z,d,c))return u(this,M,T,b);if(h.y<h.x){let jt=h.y;h.y=h.x,h.x=jt,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(d.y<d.x){let jt=d.y;d.y=d.x,d.x=jt,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<d.x||d.y<h.x?!1:(T&&(d.x>h.x?T.start.copy(c.start):T.start.copy(a.start),d.y<h.y?T.end.copy(c.end):T.end.copy(a.end)),!0)}})();on.prototype.distanceToPoint=(function(){let r=new P;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();on.prototype.distanceToTriangle=(function(){let r=new P,t=new P,e=["a","b","c"],n=new sn,i=new sn;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let d=0;d<3;d++){let u,f=e[d],p=o[f];this.closestPointToPoint(p,r),u=p.distanceToSquared(r),u<h&&(h=u,a&&a.copy(r),c&&c.copy(p));let x=this[f];o.closestPointToPoint(x,r),u=x.distanceToSquared(r),u<h&&(h=u,a&&a.copy(x),c&&c.copy(r))}for(let d=0;d<3;d++){let u=e[d],f=e[(d+1)%3];n.set(this[u],this[f]);for(let p=0;p<3;p++){let x=e[p],m=e[(p+1)%3];i.set(o[x],o[m]),Ba(n,i,r,t);let g=r.distanceToSquared(t);g<h&&(h=g,a&&a.copy(r),c&&c.copy(t))}}return Math.sqrt(h)}})();var ke=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Lt,this.invMatrix=new Lt,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new Dn),this.alignedSatBounds=new Array(3).fill().map(()=>new Dn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};ke.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,i=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let u=1*l|2*h|4*d,f=i[u];f.x=l?n.x:e.x,f.y=h?n.y:e.y,f.z=d?n.z:e.z,f.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=i[0];for(let l=0;l<3;l++){let h=o[l],d=s[l],u=1<<l,f=i[u];h.subVectors(a,f),d.setFromPoints(h,i)}let c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();ke.prototype.intersectsBox=(function(){let r=new Dn;return function(e){this.needsUpdate&&this.update();let n=e.min,i=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(r.min=n.x,r.max=i.x,a[0].isSeparated(r)||(r.min=n.y,r.max=i.y,a[1].isSeparated(r))||(r.min=n.z,r.max=i.z,a[2].isSeparated(r)))return!1;for(let c=0;c<3;c++){let l=o[c],h=s[c];if(r.setFromBox(l,e),h.isSeparated(r))return!1}return!0}})();ke.prototype.intersectsTriangle=(function(){let r=new on,t=new Array(3),e=new Dn,n=new Dn,i=new P;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(r.copy(o),r.update(),o=r);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let u=0;u<3;u++){let f=a[u],p=c[u];if(e.setFromPoints(p,t),f.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,d=this.points;for(let u=0;u<3;u++){let f=l[u],p=h[u];if(e.setFromPoints(p,d),f.isSeparated(e))return!1}for(let u=0;u<3;u++){let f=c[u];for(let p=0;p<4;p++){let x=h[p];if(i.crossVectors(f,x),e.setFromPoints(i,t),n.setFromPoints(i,d),e.isSeparated(n))return!1}}return!0}})();ke.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();ke.prototype.distanceToPoint=(function(){let r=new P;return function(e){return this.closestPointToPoint(e,r),e.distanceTo(r)}})();ke.prototype.distanceToBox=(function(){let r=["x","y","z"],t=new Array(12).fill().map(()=>new sn),e=new Array(12).fill().map(()=>new sn),n=new P,i=new P;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),c&&c.copy(n),l&&l.copy(i)),0;let h=a*a,d=o.min,u=o.max,f=this.points,p=1/0;for(let m=0;m<8;m++){let g=f[m];i.copy(g).clamp(d,u);let _=g.distanceToSquared(i);if(_<p&&(p=_,c&&c.copy(g),l&&l.copy(i),_<h))return Math.sqrt(_)}let x=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){let y=(m+1)%3,M=(m+2)%3,T=g<<y|_<<M,b=1<<m|g<<y|_<<M,v=f[T],S=f[b];t[x].set(v,S);let E=r[m],C=r[y],I=r[M],N=e[x],U=N.start,B=N.end;U[E]=d[E],U[C]=g?d[C]:u[C],U[I]=_?d[I]:u[I],B[E]=u[E],B[C]=g?d[C]:u[C],B[I]=_?d[I]:u[I],x++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){i.x=m?u.x:d.x,i.y=g?u.y:d.y,i.z=_?u.z:d.z,this.closestPointToPoint(i,n);let y=i.distanceToSquared(n);if(y<p&&(p=y,c&&c.copy(n),l&&l.copy(i),y<h))return Math.sqrt(y)}for(let m=0;m<12;m++){let g=t[m];for(let _=0;_<12;_++){let y=e[_];Ba(g,y,n,i);let M=n.distanceToSquared(i);if(M<p&&(p=M,c&&c.copy(n),l&&l.copy(i),M<h))return Math.sqrt(M)}}return Math.sqrt(p)}})();var lf=class extends ds{constructor(){super(()=>new on)}},Sn=new lf;var za=new P,hf=new P;function i0(r,t,e={},n=0,i=1/0){let s=n*n,o=i*i,a=1/0,c=null;if(r.shapecast({boundsTraverseOrder:h=>(za.copy(t).clamp(h.min,h.max),za.distanceToSquared(t)),intersectsBounds:(h,d,u)=>u<a&&u<o,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,za);let u=t.distanceToSquared(za);return u<a&&(hf.copy(za),a=u,c=d),u<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(hf):e.point=hf.clone(),e.distance=l,e.faceIndex=c,e}var Rh=parseInt("188")>=169,Bb=parseInt("188")<=161,$s=new P,Ys=new P,js=new P,Ch=new tt,Ph=new tt,Ih=new tt,s0=new P,r0=new P,o0=new P,ka=new P;function zb(r,t,e,n,i,s,o,a){let c;if(s===rn?c=r.intersectTriangle(n,e,t,!0,i):c=r.intersectTriangle(t,e,n,s!==ze,i),c===null)return null;let l=r.origin.distanceTo(i);return l<o||l>a?null:{distance:l,point:i.clone()}}function a0(r,t,e,n,i,s,o,a,c,l,h){$s.fromBufferAttribute(t,s),Ys.fromBufferAttribute(t,o),js.fromBufferAttribute(t,a);let d=zb(r,$s,Ys,js,ka,c,l,h);if(d){if(n){Ch.fromBufferAttribute(n,s),Ph.fromBufferAttribute(n,o),Ih.fromBufferAttribute(n,a),d.uv=new tt;let f=bn.getInterpolation(ka,$s,Ys,js,Ch,Ph,Ih,d.uv);Rh||(d.uv=f)}if(i){Ch.fromBufferAttribute(i,s),Ph.fromBufferAttribute(i,o),Ih.fromBufferAttribute(i,a),d.uv1=new tt;let f=bn.getInterpolation(ka,$s,Ys,js,Ch,Ph,Ih,d.uv1);Rh||(d.uv1=f),Bb&&(d.uv2=d.uv1)}if(e){s0.fromBufferAttribute(e,s),r0.fromBufferAttribute(e,o),o0.fromBufferAttribute(e,a),d.normal=new P;let f=bn.getInterpolation(ka,$s,Ys,js,s0,r0,o0,d.normal);d.normal.dot(r.direction)>0&&d.normal.multiplyScalar(-1),Rh||(d.normal=f)}let u={a:s,b:o,c:a,normal:new P,materialIndex:0};if(bn.getNormal($s,Ys,js,u.normal),d.face=u,d.faceIndex=s,Rh){let f=new P;bn.getBarycoord(ka,$s,Ys,js,f),d.barycoord=f}}return d}function c0(r){return r&&r.isMaterial?r.side:r}function ao(r,t,e,n,i,s,o){let a=n*3,c=a+0,l=a+1,h=a+2,{index:d,groups:u}=r;r.index&&(c=d.getX(c),l=d.getX(l),h=d.getX(h));let{position:f,normal:p,uv:x,uv1:m}=r.attributes;if(Array.isArray(t)){let g=n*3;for(let _=0,y=u.length;_<y;_++){let{start:M,count:T,materialIndex:b}=u[_];if(g>=M&&g<M+T){let v=c0(t[b]),S=a0(e,f,p,x,m,c,l,h,v,s,o);if(S)if(S.faceIndex=n,S.face.materialIndex=b,i)i.push(S);else return S}}}else{let g=c0(t),_=a0(e,f,p,x,m,c,l,h,g,s,o);if(_)if(_.faceIndex=n,_.face.materialIndex=0,i)i.push(_);else return _}return null}function Pe(r,t,e,n){let i=r.a,s=r.b,o=r.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function l0(r,t,e,n,i,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=n,d=n+i;h<d;h++)ao(c,t,e,h,s,o,a)}function h0(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let d=n,u=n+i;d<u;d++){let f;f=ao(a,t,e,d,null,s,o),f&&f.distance<l&&(h=f,l=f.distance)}return h}function u0(r,t,e,n,i,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,d=t+r;h<d;h++){let u;if(u=h,Pe(o,u*3,c,l),o.needsUpdate=!0,n(o,u,i,s))return!0}return!1}function d0(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let u=0,f=h.length;u<f;u++)s=h[u],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(u,f,p=!1){let x=u*2;if(he(x,a)){let m=ve(u,o),g=Me(x,a),_=1/0,y=1/0,M=1/0,T=-1/0,b=-1/0,v=-1/0;for(let S=3*m,R=3*(m+g);S<R;S++){let E=n[S],C=i.getX(E),I=i.getY(E),N=i.getZ(E);C<_&&(_=C),C>T&&(T=C),I<y&&(y=I),I>b&&(b=I),N<M&&(M=N),N>v&&(v=N)}return c[u+0]!==_||c[u+1]!==y||c[u+2]!==M||c[u+3]!==T||c[u+4]!==b||c[u+5]!==v?(c[u+0]=_,c[u+1]=y,c[u+2]=M,c[u+3]=T,c[u+4]=b,c[u+5]=v,!0):!1}else{let m=ge(u),g=xe(u,o),_=p,y=!1,M=!1;if(t){if(!_){let E=m/8+f/32,C=g/8+f/32;y=t.has(E),M=t.has(C),_=!y&&!M}}else y=!0,M=!0;let T=_||y,b=_||M,v=!1;T&&(v=d(m,f,_));let S=!1;b&&(S=d(g,f,_));let R=v||S;if(R)for(let E=0;E<3;E++){let C=m+E,I=g+E,N=c[C],U=c[C+3],B=c[I],G=c[I+3];c[u+E]=N<B?N:B,c[u+E+3]=U>G?U:G}return R}}}function pn(r,t,e,n,i){let s,o,a,c,l,h,d=1/e.direction.x,u=1/e.direction.y,f=1/e.direction.z,p=e.origin.x,x=e.origin.y,m=e.origin.z,g=t[r],_=t[r+3],y=t[r+1],M=t[r+3+1],T=t[r+2],b=t[r+3+2];return d>=0?(s=(g-p)*d,o=(_-p)*d):(s=(_-p)*d,o=(g-p)*d),u>=0?(a=(y-x)*u,c=(M-x)*u):(a=(M-x)*u,c=(y-x)*u),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),f>=0?(l=(T-m)*f,h=(b-m)*f):(l=(b-m)*f,h=(T-m)*f),s>h||l>o)?!1:((l>s||s!==s)&&(s=l),(h<o||o!==o)&&(o=h),s<=i&&o>=n)}function f0(r,t,e,n,i,s,o,a){let{geometry:c,_indirectBuffer:l}=r;for(let h=n,d=n+i;h<d;h++){let u=l?l[h]:h;ao(c,t,e,u,s,o,a)}}function p0(r,t,e,n,i,s,o){let{geometry:a,_indirectBuffer:c}=r,l=1/0,h=null;for(let d=n,u=n+i;d<u;d++){let f;f=ao(a,t,e,c?c[d]:d,null,s,o),f&&f.distance<l&&(h=f,l=f.distance)}return h}function m0(r,t,e,n,i,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=r,d=t+r;h<d;h++){let u;if(u=e.resolveTriangleIndex(h),Pe(o,u*3,c,l),o.needsUpdate=!0,n(o,u,i,s))return!0}return!1}function g0(r,t,e,n,i,s,o){re.setBuffer(r._roots[t]),pn(0,re.float32Array,n,s,o)&&uf(0,r,e,n,i,s,o),re.clearBuffer()}function uf(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=re,h=r*2;if(he(h,c)){let u=ve(r,l),f=Me(h,c);l0(t,e,n,u,f,i,s,o)}else{let u=ge(r);pn(u,a,n,s,o)&&uf(u,t,e,n,i,s,o);let f=xe(r,l);pn(f,a,n,s,o)&&uf(f,t,e,n,i,s,o)}}var kb=["x","y","z"];function x0(r,t,e,n,i,s){re.setBuffer(r._roots[t]);let o=null;return pn(0,re.float32Array,n,i,s)&&(o=df(0,r,e,n,i,s)),re.clearBuffer(),o}function df(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:c}=re,l=r*2;if(he(l,a)){let d=ve(r,c),u=Me(l,a);return h0(t,e,n,d,u,i,s)}else{let d=Qr(r,c),u=kb[d],p=n.direction[u]>=0,x,m;p?(x=ge(r),m=xe(r,c)):(x=xe(r,c),m=ge(r));let _=pn(x,o,n,i,s)?df(x,t,e,n,i,s):null;if(_){let T=_.point[u];if(p?T<=o[m+d]:T>=o[m+d+3])return _}let M=pn(m,o,n,i,s)?df(m,t,e,n,i,s):null;return _&&M?_.distance<=M.distance?_:M:_||M||null}}var Lh=new me,co=new on,lo=new on,Ha=new Lt,_0=new ke,Nh=new ke;function v0(r,t,e,n){re.setBuffer(r._roots[t]);let i=ff(0,r,e,n);return re.clearBuffer(),i}function ff(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=re,c=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),_0.set(e.boundingBox.min,e.boundingBox.max,n),i=_0),he(c,o)){let h=t.geometry,d=h.index,u=h.attributes.position,f=e.index,p=e.attributes.position,x=ve(r,a),m=Me(c,o);if(Ha.copy(n).invert(),e.boundsTree)return Ee(r,s,Nh),Nh.matrix.copy(Ha),Nh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>Nh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let y=x*3,M=(m+x)*3;y<M;y+=3)if(Pe(lo,y,d,u),lo.needsUpdate=!0,_.intersectsTriangle(lo))return!0;return!1}});{let g=ms(e);for(let _=x*3,y=(m+x)*3;_<y;_+=3){Pe(co,_,d,u),co.a.applyMatrix4(Ha),co.b.applyMatrix4(Ha),co.c.applyMatrix4(Ha),co.needsUpdate=!0;for(let M=0,T=g*3;M<T;M+=3)if(Pe(lo,M,f,p),lo.needsUpdate=!0,co.intersectsTriangle(lo))return!0}}}else{let h=ge(r),d=xe(r,a);return Ee(h,s,Lh),!!(i.intersectsBox(Lh)&&ff(h,t,e,n,i)||(Ee(d,s,Lh),i.intersectsBox(Lh)&&ff(d,t,e,n,i)))}}var Dh=new Lt,pf=new ke,Va=new ke,Hb=new P,Vb=new P,Gb=new P,Wb=new P;function y0(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),pf.set(t.boundingBox.min,t.boundingBox.max,e),pf.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,u=Sn.getPrimitive(),f=Sn.getPrimitive(),p=Hb,x=Vb,m=null,g=null;i&&(m=Gb,g=Wb);let _=1/0,y=null,M=null;return Dh.copy(e).invert(),Va.matrix.copy(Dh),r.shapecast({boundsTraverseOrder:T=>pf.distanceToBox(T),intersectsBounds:(T,b,v)=>v<_&&v<o?(b&&(Va.min.copy(T.min),Va.max.copy(T.max),Va.needsUpdate=!0),!0):!1,intersectsRange:(T,b)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>Va.distanceToBox(S),intersectsBounds:(S,R,E)=>E<_&&E<o,intersectsRange:(S,R)=>{for(let E=S,C=S+R;E<C;E++){Pe(f,3*E,d,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let I=T,N=T+b;I<N;I++){Pe(u,3*I,l,c),u.needsUpdate=!0;let U=u.distanceToTriangle(f,p,m);if(U<_&&(x.copy(p),g&&g.copy(m),_=U,y=I,M=E),U<s)return!0}}}});{let v=ms(t);for(let S=0,R=v;S<R;S++){Pe(f,3*S,d,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=T,C=T+b;E<C;E++){Pe(u,3*E,l,c),u.needsUpdate=!0;let I=u.distanceToTriangle(f,p,m);if(I<_&&(x.copy(p),g&&g.copy(m),_=I,y=E,M=S),I<s)return!0}}}}}),Sn.releasePrimitive(u),Sn.releasePrimitive(f),_===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=_,n.faceIndex=y,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(Dh),x.applyMatrix4(Dh),i.distance=x.sub(i.point).length(),i.faceIndex=M),n)}function M0(r,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=r.geometry,n=e.index?e.index.array:null,i=e.attributes.position,s,o,a,c,l=0,h=r._roots;for(let u=0,f=h.length;u<f;u++)s=h[u],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(u,f,p=!1){let x=u*2;if(he(x,a)){let m=ve(u,o),g=Me(x,a),_=1/0,y=1/0,M=1/0,T=-1/0,b=-1/0,v=-1/0;for(let S=m,R=m+g;S<R;S++){let E=3*r.resolveTriangleIndex(S);for(let C=0;C<3;C++){let I=E+C;I=n?n[I]:I;let N=i.getX(I),U=i.getY(I),B=i.getZ(I);N<_&&(_=N),N>T&&(T=N),U<y&&(y=U),U>b&&(b=U),B<M&&(M=B),B>v&&(v=B)}}return c[u+0]!==_||c[u+1]!==y||c[u+2]!==M||c[u+3]!==T||c[u+4]!==b||c[u+5]!==v?(c[u+0]=_,c[u+1]=y,c[u+2]=M,c[u+3]=T,c[u+4]=b,c[u+5]=v,!0):!1}else{let m=ge(u),g=xe(u,o),_=p,y=!1,M=!1;if(t){if(!_){let E=m/8+f/32,C=g/8+f/32;y=t.has(E),M=t.has(C),_=!y&&!M}}else y=!0,M=!0;let T=_||y,b=_||M,v=!1;T&&(v=d(m,f,_));let S=!1;b&&(S=d(g,f,_));let R=v||S;if(R)for(let E=0;E<3;E++){let C=m+E,I=g+E,N=c[C],U=c[C+3],B=c[I],G=c[I+3];c[u+E]=N<B?N:B,c[u+E+3]=U>G?U:G}return R}}}function S0(r,t,e,n,i,s,o){re.setBuffer(r._roots[t]),pn(0,re.float32Array,n,s,o)&&mf(0,r,e,n,i,s,o),re.clearBuffer()}function mf(r,t,e,n,i,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=re,h=r*2;if(he(h,c)){let u=ve(r,l),f=Me(h,c);f0(t,e,n,u,f,i,s,o)}else{let u=ge(r);pn(u,a,n,s,o)&&mf(u,t,e,n,i,s,o);let f=xe(r,l);pn(f,a,n,s,o)&&mf(f,t,e,n,i,s,o)}}var qb=["x","y","z"];function b0(r,t,e,n,i,s){re.setBuffer(r._roots[t]);let o=null;return pn(0,re.float32Array,n,i,s)&&(o=gf(0,r,e,n,i,s)),re.clearBuffer(),o}function gf(r,t,e,n,i,s){let{float32Array:o,uint16Array:a,uint32Array:c}=re,l=r*2;if(he(l,a)){let d=ve(r,c),u=Me(l,a);return p0(t,e,n,d,u,i,s)}else{let d=Qr(r,c),u=qb[d],p=n.direction[u]>=0,x,m;p?(x=ge(r),m=xe(r,c)):(x=xe(r,c),m=ge(r));let _=pn(x,o,n,i,s)?gf(x,t,e,n,i,s):null;if(_){let T=_.point[u];if(p?T<=o[m+d]:T>=o[m+d+3])return _}let M=pn(m,o,n,i,s)?gf(m,t,e,n,i,s):null;return _&&M?_.distance<=M.distance?_:M:_||M||null}}var Uh=new me,ho=new on,uo=new on,Ga=new Lt,T0=new ke,Oh=new ke;function E0(r,t,e,n){re.setBuffer(r._roots[t]);let i=xf(0,r,e,n);return re.clearBuffer(),i}function xf(r,t,e,n,i=null){let{float32Array:s,uint16Array:o,uint32Array:a}=re,c=r*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),T0.set(e.boundingBox.min,e.boundingBox.max,n),i=T0),he(c,o)){let h=t.geometry,d=h.index,u=h.attributes.position,f=e.index,p=e.attributes.position,x=ve(r,a),m=Me(c,o);if(Ga.copy(n).invert(),e.boundsTree)return Ee(r,s,Oh),Oh.matrix.copy(Ga),Oh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>Oh.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let y=x,M=m+x;y<M;y++)if(Pe(uo,3*t.resolveTriangleIndex(y),d,u),uo.needsUpdate=!0,_.intersectsTriangle(uo))return!0;return!1}});{let g=ms(e);for(let _=x,y=m+x;_<y;_++){let M=t.resolveTriangleIndex(_);Pe(ho,3*M,d,u),ho.a.applyMatrix4(Ga),ho.b.applyMatrix4(Ga),ho.c.applyMatrix4(Ga),ho.needsUpdate=!0;for(let T=0,b=g*3;T<b;T+=3)if(Pe(uo,T,f,p),uo.needsUpdate=!0,ho.intersectsTriangle(uo))return!0}}}else{let h=ge(r),d=xe(r,a);return Ee(h,s,Uh),!!(i.intersectsBox(Uh)&&xf(h,t,e,n,i)||(Ee(d,s,Uh),i.intersectsBox(Uh)&&xf(d,t,e,n,i)))}}var Fh=new Lt,_f=new ke,Wa=new ke,Xb=new P,$b=new P,Yb=new P,jb=new P;function A0(r,t,e,n={},i={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),_f.set(t.boundingBox.min,t.boundingBox.max,e),_f.needsUpdate=!0;let a=r.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,u=Sn.getPrimitive(),f=Sn.getPrimitive(),p=Xb,x=$b,m=null,g=null;i&&(m=Yb,g=jb);let _=1/0,y=null,M=null;return Fh.copy(e).invert(),Wa.matrix.copy(Fh),r.shapecast({boundsTraverseOrder:T=>_f.distanceToBox(T),intersectsBounds:(T,b,v)=>v<_&&v<o?(b&&(Wa.min.copy(T.min),Wa.max.copy(T.max),Wa.needsUpdate=!0),!0):!1,intersectsRange:(T,b)=>{if(t.boundsTree){let v=t.boundsTree;return v.shapecast({boundsTraverseOrder:S=>Wa.distanceToBox(S),intersectsBounds:(S,R,E)=>E<_&&E<o,intersectsRange:(S,R)=>{for(let E=S,C=S+R;E<C;E++){let I=v.resolveTriangleIndex(E);Pe(f,3*I,d,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let N=T,U=T+b;N<U;N++){let B=r.resolveTriangleIndex(N);Pe(u,3*B,l,c),u.needsUpdate=!0;let G=u.distanceToTriangle(f,p,m);if(G<_&&(x.copy(p),g&&g.copy(m),_=G,y=N,M=E),G<s)return!0}}}})}else{let v=ms(t);for(let S=0,R=v;S<R;S++){Pe(f,3*S,d,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=T,C=T+b;E<C;E++){let I=r.resolveTriangleIndex(E);Pe(u,3*I,l,c),u.needsUpdate=!0;let N=u.distanceToTriangle(f,p,m);if(N<_&&(x.copy(p),g&&g.copy(m),_=N,y=E,M=S),N<s)return!0}}}}}),Sn.releasePrimitive(u),Sn.releasePrimitive(f),_===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=_,n.faceIndex=y,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(Fh),x.applyMatrix4(Fh),i.distance=x.sub(i.point).length(),i.faceIndex=M),n)}function vf(r,t,e){return r===null?null:(r.point.applyMatrix4(t.matrixWorld),r.distance=r.point.distanceTo(e.ray.origin),r.object=t,r)}var Bh=new ke,zh=new ni,w0=new P,R0=new Lt,C0=new P,yf=["getX","getY","getZ"],kh=class r extends wh{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,i=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=i.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:i,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new r(e,{...n,[Ua]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let h=new De(t.index,1,!1);e.setIndex(h)}else l.array!==i&&(l.array.set(i),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){let d=l[h],u=new Uint32Array(d),f=new Uint16Array(d);for(let p=0,x=d.byteLength/32;p<x;p++){let m=8*p,g=2*m;he(g,f)||(u[m+6]=u[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=(s?s[t]:t)*3,h=l+0,d=l+1,u=l+2;a&&(h=a[h],d=a[d],u=a[u]);for(let f=0;f<3;f++){let p=o[yf[f]](h),x=o[yf[f]](d),m=o[yf[f]](u),g=p;x<g&&(g=x),m<g&&(g=m);let _=p;x>_&&(_=x),m>_&&(_=m),e[n+f]=g,e[n+f+3]=_}return e}computePrimitiveBounds(t,e,n){let i=this.geometry,s=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,h=o.offset||0,d=3;o.isInterleavedBufferAttribute&&(d=o.data.stride);let u=["getX","getY","getZ"],f=n.offset;for(let p=t,x=t+e;p<x;p++){let g=(s?s[p]:p)*3,_=(p-f)*6,y=g+0,M=g+1,T=g+2;a&&(y=a[y],M=a[M],T=a[T]),c||(y=y*d+h,M=M*d+h,T=T*d+h);for(let b=0;b<3;b++){let v,S,R;c?(v=o[u[b]](y),S=o[u[b]](M),R=o[u[b]](T)):(v=l[y+b],S=l[M+b],R=l[T+b]);let E=v;S<E&&(E=S),R<E&&(E=R);let C=v;S>C&&(C=S),R>C&&(C=R);let I=(C-E)/2,N=b*2;n[_+N+0]=E+I,n[_+N+1]=I+(Math.abs(E)+I)*Kr}}return n}raycastObject3D(t,e,n=[]){let{material:i}=t;if(i===void 0)return;R0.copy(t.matrixWorld).invert(),zh.copy(e.ray).applyMatrix4(R0),C0.setFromMatrixScale(t.matrixWorld),w0.copy(zh.direction).multiply(C0);let s=w0.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(zh,i,o,a);c=vf(c,t,e),c&&n.push(c)}else{let c=this.raycast(zh,i,o,a);for(let l=0,h=c.length;l<h;l++){let d=vf(c[l],t,e);d&&n.push(d)}}return n}refit(t=null){return(this.indirect?M0:d0)(this,t)}raycast(t,e=Ln,n=0,i=1/0){let s=this._roots,o=[],a=this.indirect?S0:g0;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,i);return o}raycastFirst(t,e=Ln,n=0,i=1/0){let s=this._roots,o=null,a=this.indirect?b0:x0;for(let c=0,l=s.length;c<l;c++){let h=a(this,c,e,t,n,i);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,i=this._roots,s=this.indirect?E0:v0;for(let o=0,a=i.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=Sn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?m0:u0});return Sn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:s}=n,o=Sn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=Sn.getPrimitive(),h=t.geometry.index,d=t.geometry.attributes.position;if(s){if(!(t instanceof r))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let u=(f,p,x,m,g,_,y,M)=>{for(let T=x,b=x+m;T<b;T++){let v=t.resolveTriangleIndex(T);Pe(l,v*3,h,d),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let S=f,R=f+p;S<R;S++){let E=this.resolveTriangleIndex(S);if(Pe(o,E*3,a,c),o.needsUpdate=!0,s(o,l,E,v,g,_,y,M))return!0}}return!1};if(i){let f=i;i=function(p,x,m,g,_,y,M,T){return f(p,x,m,g,_,y,M,T)?!0:u(p,x,m,g,_,y,M,T)}}else i=u}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Bh.set(t.min,t.max,e),Bh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Bh.intersectsBox(n),intersectsTriangle:n=>Bh.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},s=0,o=1/0){return(this.indirect?A0:y0)(this,t,e,n,i,s,o)}closestPointToPoint(t,e={},n=0,i=1/0){return i0(this,t,e,n,i)}};var qn=new ni,fo=new P,po=new P,mo=new me,Xi=new sn,P0=new P,I0=new P,Jb=new P(0,-1,0);function L0(r){let t=new Ie;return t.setAttribute("position",new De(new Float32Array(r),3)),new kh(t,{maxLeafTris:8})}var Mf=class{constructor(t){let e=new DataView(t),n=this.n=e.getUint32(0,!0),i=e.getUint32(4,!0);this.p=new Float32Array(t,8,n*3),this.off=new Uint32Array(t,8+n*12,n+1),this.adj=new Uint16Array(t,8+n*12+(n+1)*4,i),this.cell=new Map;for(let s=0;s<n;s++){let o=this.key(this.p[s*3],this.p[s*3+2]),a=this.cell.get(o);a||this.cell.set(o,a=[]),a.push(s)}this.g=new Float32Array(n),this.from=new Int32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.tick=0,this.heap=new Int32Array(n*12),this.heapF=new Float32Array(n*12)}corta(t,e,n,i){let{p:s,off:o,adj:a}=this,c=(p,x,m,g)=>{let _=(m-p)*(i-e)-(g-x)*(n-t);if(Math.abs(_)<1e-9)return!1;let y=((t-p)*(i-e)-(e-x)*(n-t))/_,M=((t-p)*(g-x)-(e-x)*(m-p))/_;return y>=0&&y<=1&&M>=0&&M<=1},l=Math.min(t,n)-.6,h=Math.max(t,n)+.6,d=Math.min(e,i)-.6,u=Math.max(e,i)+.6,f=0;for(let p=0;p<this.n;p++){let x=s[p*3],m=s[p*3+2];if(!(x<l||x>h||m<d||m>u))for(let g=o[p];g<o[p+1];g++){let _=a[g];_!==p&&c(x,m,s[_*3],s[_*3+2])&&(a[g]=p,f++)}}return f}key(t,e){return Math.round(t*2)*4096+Math.round(e*2)}x(t){return this.p[t*3]}y(t){return this.p[t*3+1]}z(t){return this.p[t*3+2]}pos(t,e=new P){return e.set(this.p[t*3],this.p[t*3+1],this.p[t*3+2])}nearest(t,e,n,i=3){let s=-1,o=1e9,a=Math.ceil(i*2),c=Math.round(t*2),l=Math.round(n*2);for(let h=0;h<=a;h++){for(let d=-h;d<=h;d++)for(let u=-h;u<=h;u++){if(Math.max(Math.abs(d),Math.abs(u))!==h)continue;let f=this.cell.get((c+d)*4096+(l+u));if(f)for(let p of f){let x=this.p[p*3]-t,m=(this.p[p*3+1]-e)*2.2,g=this.p[p*3+2]-n,_=x*x+m*m+g*g;_<o&&(o=_,s=p)}}if(s>=0&&h*.5>Math.sqrt(o)+.5)break}return s}path(t,e,n=1e9){if(t<0||e<0)return null;if(t===e)return[t];let{p:i,g:s,from:o,stamp:a,closed:c,heap:l,heapF:h,off:d,adj:u}=this,f=++this.tick,p=i[e*3],x=i[e*3+1],m=i[e*3+2],g=b=>{let v=i[b*3]-p,S=(i[b*3+1]-x)*1.5,R=i[b*3+2]-m;return Math.sqrt(v*v+S*S+R*R)},_=0,y=(b,v)=>{let S=_++;for(;S>0;){let R=S-1>>1;if(h[R]<=v)break;l[S]=l[R],h[S]=h[R],S=R}l[S]=b,h[S]=v},M=()=>{let b=l[0],v=l[--_],S=h[_],R=0;for(;;){let E=R*2+1;if(E>=_||(E+1<_&&h[E+1]<h[E]&&E++,h[E]>=S))break;l[R]=l[E],h[R]=h[E],R=E}return l[R]=v,h[R]=S,b};s[t]=0,o[t]=-1,a[t]=f,y(t,g(t));let T=0;for(;_>0;){let b=M();if(c[b]===f)continue;if(c[b]=f,b===e){let E=[],C=e;for(;C>=0;)E.push(C),C=o[C];return E.reverse()}if(++T>n||_>l.length-16)break;let v=i[b*3],S=i[b*3+1],R=i[b*3+2];for(let E=d[b];E<d[b+1];E++){let C=u[E];if(c[C]===f)continue;let I=i[C*3]-v,N=i[C*3+1]-S,U=i[C*3+2]-R,B=s[b]+Math.sqrt(I*I+N*N*2+U*U);(a[C]!==f||B<s[C])&&(s[C]=B,o[C]=b,a[C]=f,y(C,B+g(C)))}}return null}field(t){let e=this.n,{p:n,off:i,adj:s}=this,o=new Float32Array(e).fill(1e9),a=new Int32Array(e*12),c=new Float32Array(e*12),l=0,h=(u,f)=>{let p=l++;for(;p>0;){let x=p-1>>1;if(c[x]<=f)break;a[p]=a[x],c[p]=c[x],p=x}a[p]=u,c[p]=f},d=()=>{let u=a[0],f=a[--l],p=c[l],x=0;for(;;){let m=x*2+1;if(m>=l||(m+1<l&&c[m+1]<c[m]&&m++,c[m]>=p))break;a[x]=a[m],c[x]=c[m],x=m}return a[x]=f,c[x]=p,u};for(let u of t)u>=0&&(o[u]=0,h(u,0));for(;l>0;){let u=c[0],f=d();if(!(u>o[f]+1e-6))for(let p=i[f];p<i[f+1];p++){let x=s[p],m=n[x*3]-n[f*3],g=n[x*3+1]-n[f*3+1],_=n[x*3+2]-n[f*3+2],y=o[f]+Math.sqrt(m*m+g*g+_*_);y<o[x]-1e-6&&l<a.length-4&&(o[x]=y,h(x,y))}}return o}},Hh=class{constructor({col:t,los:e,nav:n}){this.col=L0(t),this.los=L0(e),this.nav=new Mf(n)}raySolid(t,e,n){qn.origin.copy(t),qn.direction.copy(e);let i=this.col.raycastFirst(qn,ze);return i&&i.distance<=n?i:null}ve(t,e){fo.subVectors(e,t);let n=fo.length();if(n<1e-4)return!0;qn.origin.copy(t),qn.direction.copy(fo).divideScalar(n);let i=this.los.raycastFirst(qn,ze);return!i||i.distance>=n-.05}livre(t,e){fo.subVectors(e,t);let n=fo.length();if(n<1e-4)return!0;qn.origin.copy(t),qn.direction.copy(fo).divideScalar(n);let i=this.col.raycastFirst(qn,ze);return!i||i.distance>=n-.05}chao(t,e,n,i=.6,s=.6){qn.origin.set(t,e+i,n),qn.direction.copy(Jb);let o=this.col.raycastFirst(qn,ze);return!o||o.distance>i+s?null:o.point.y}colide(t,e=yt.RADIUS){let n=t.y+.62+e,i=t.y+yt.HEIGHT-e;for(let s=0;s<3;s++){Xi.start.set(t.x,n,t.z),Xi.end.set(t.x,i,t.z),mo.makeEmpty(),mo.expandByPoint(Xi.start),mo.expandByPoint(Xi.end),mo.min.addScalar(-e),mo.max.addScalar(e);let o=!1;if(this.col.shapecast({intersectsBounds:a=>a.intersectsBox(mo),intersectsTriangle:a=>{let c=a.closestPointToSegment(Xi,P0,I0);if(c<e){po.subVectors(I0,P0),po.y=0;let l=po.length();if(l<1e-5)return;po.multiplyScalar((e-c)/l),Xi.start.add(po),Xi.end.add(po),o=!0}}}),t.x=Xi.start.x,t.z=Xi.start.z,!o)break}}};var ci=(r,t,e)=>{let n=r.x-t.x,i=r.z-t.z,s=r.y-t.y;return n*n+i*i<=e*e&&Math.abs(s)<1.6};function Sf(r,t,e){let n=t.slice();for(let i=n.length-1;i>0;i--){let s=Math.floor(r()*(i+1));[n[i],n[s]]=[n[s],n[i]]}return n.slice(0,e)}var Vh=class{constructor(t){this.m=t,this.rodadas=1,this.nome="Domination",this.duracao=t.o.duracao||yt.DOM_TIME}iniciaRodada(){let t=this.m.mapa.setores;this.s=t.map(()=>({dono:-1,prog:0,de:-1,neut:0,n:[0,0],disputa:!1})),this.bruto=[0,0],this.mortes=[0,0],this.resta=this.duracao,this.prorrogou=!1,this.conquistas=[0,0],this.curva=[],this.tCurva=0,this.lider=-1,this.trocas=0}podeAgir(){return!0}dominio(t){let e=0;return this.s.forEach((n,i)=>{n.dono===t&&(e+=this.m.mapa.setores[i].peso)}),e}fator(t){return kg(this.mortes[t],this.duracao)}projetado(t){return Math.round(this.bruto[t]*this.fator(t))}update(t){let e=this.m;if(e.fase!=="jogo")return;for(let o of e.ch)o.estado==="espera"&&(o.espera-=t,o.espera<=0&&(e.nasce(o),e.emite({t:"retorno",id:o.id})));for(let o of this.s)o.n[0]=0,o.n[1]=0;for(let o of e.ch)o.estado==="ativo"&&o.setor>=0&&this.s[o.setor].n[o.time]++;this.s.forEach((o,a)=>{let c=o.n[0],l=o.n[1];if(o.disputa=c>0&&l>0,o.disputa)return;let h=c>0?0:l>0?1:-1,d=Math.max(c,l);if(h<0){o.prog=0,o.neut=0,o.de=-1;return}if(o.dono===h){o.prog=0,o.neut=0,o.de=-1;return}if(o.de!==h&&(o.de=h,o.prog=0,o.neut=0),o.dono===1-h){o.neut+=t/yt.DOM_NEUTRALIZE,o.neut>=1&&(o.dono=-1,o.neut=0,e.emite({t:"neutro",setor:a,por:h}));return}if(o.prog+=t/yt.DOM_CAPTURE[Math.min(3,d)],o.prog>=1){o.dono=h,o.prog=0,o.de=-1,this.conquistas[h]++;for(let u of e.ch)u.time===h&&u.estado==="ativo"&&u.setor===a&&u.st.objetivo++;e.emite({t:"captura",setor:a,time:h})}}),this.bruto[0]+=this.dominio(0)*t,this.bruto[1]+=this.dominio(1)*t,this.tCurva+=t,this.tCurva>=3&&(this.tCurva=0,this.curva.push([Math.round(this.duracao-this.resta),this.dominio(0),this.dominio(1)]));let n=this.projetado(0),i=this.projetado(1),s=n===i?this.lider:n>i?0:1;if(s!==this.lider&&(this.lider>=0&&this.trocas++,this.lider=s),this.resta-=t,this.resta<=0){let o=this.projetado(0),a=this.projetado(1);if(o===a&&!this.prorrogou){this.prorrogou=!0,this.resta=yt.DOM_OVERTIME,e.emite({t:"prorrogacao"});return}e.encerraRodada({pontos:[o,a],motivo:"tempo",detalhe:{bruto:this.bruto.map(Math.round),mortes:this.mortes.slice(),fator:[this.fator(0),this.fator(1)],dominioMedio:this.bruto.map(c=>Math.round(c/this.duracao)),conquistas:this.conquistas.slice(),curva:this.curva,trocas:this.trocas,prorrogou:this.prorrogou}})}}desempate(){return this.bruto[0]===this.bruto[1]?-1:this.bruto[0]>this.bruto[1]?0:1}aoCair(t){let e=this.fator(t.time);this.mortes[t.time]++;let n=this.fator(t.time);t.estado="espera",t.espera=Hg(t.quedas),e!==n&&this.m.emite({t:"fator",time:t.time,antes:e,depois:n})}alvoInteracao(){return null}concluiInteracao(){}},Gh=class{constructor(t){this.m=t,this.rodadas=2,this.nome="Zero",this.temPreparo=!0,this.relogio0=t.o.duracao||yt.ZERO_CLOCK;let e=4+Math.floor(t.rand()*3);this.bases=Sf(t.rand,t.mapa.zero.map((n,i)=>i),e).sort((n,i)=>n-i)}ativa(){let t=this.m.o.humano?this.m.o.lado:0;return this.m.rodada%2===0?t:1-t}baseDe(t){return t===this.ativa()?0:1}iniciaRodada(){this.prep=yt.ZERO_PREP,this.relogio=this.relogio0,this.nucleo=-1,this.achado=!1,this.vistas=new Set,this.painel=null,this.avisos=new Set,this.tAchou=null,this.erros=0,this.plano={};let t=this.m.rand;this.codigo=[Math.floor(t()*10),Math.floor(t()*10),Math.floor(t()*10)],this.oculto=Math.floor(t()*3),this.mini=["memoria","percepcao","sincronia"][Math.floor(t()*3)],this.revelado=!1}aposNascer(){for(let t of this.m.ch)t.parado=t.time!==this.ativa()}planeja(t,e){return t.time===this.ativa()||!this.bases.includes(e)||this.nucleo>=0&&this.m.fase==="jogo"?!1:(this.plano[t.id]=e,this.m.emite({t:"plano",id:t.id,base:e}),!0)}podeAgir(t){return t.time===this.ativa()}basePos(t){return this.m.mapa.zero[t].pos}update(t){let e=this.m,n=this.ativa(),i=1-n;if(e.fase==="preparo"){if(this.prep-=t,this.prep<=0&&this.nucleo<0){for(let s of e.ch)s.parado=!1;e.encerraRodada({pontos:this.pts(i,3),motivo:"Prepara\xE7\xE3o terminou sem ativa\xE7\xE3o",detalhe:this.det(i,3)})}return}if(e.fase==="jogo"){this.relogio-=t;for(let s of e.ativos(i))!s.entrou&&s.nasceu&&Math.hypot(s.pos.x-s.nasceu.x,s.pos.z-s.nasceu.z)>8&&(s.entrou=!0);for(let s of[30,20,10,5])this.relogio<=s&&!this.avisos.has(s)&&(this.avisos.add(s),e.emite({t:"alerta",s}));for(let s of e.ativos(i))for(let o of this.bases)this.vistas.has(o)||ci(s.pos,this.basePos(o),yt.ZERO_PULSE_RANGE)&&(this.vistas.add(o),o===this.nucleo?(this.achado=!0,this.tAchou=this.relogio0-this.relogio,e.emite({t:"nucleo",achou:!0,base:o,por:s.id})):e.emite({t:"nucleo",achou:!1,base:o,por:s.id}));if(this.painel){let s=e.ch[this.painel.por];s.estado!=="ativo"||!ci(s.pos,this.basePos(this.nucleo),yt.INTERACT_RANGE+.3)||!s.inter||!s.inter.aberto?(this.painel=null,s.inter&&(s.inter=null),e.emite({t:"painelFecha",id:s.id})):(s.bot||s.sim&&!s.sim.painelNaTela)&&(this.painel.t-=t,this.painel.t<=0&&(e.rand()<this.painel.erro?(this.erros++,this.painel.t=2+this.painel.base*.4,this.painel.erro*=.5):this.resolve(s)))}if(this.relogio>0&&!e.ch.some(s=>s.estado==="ativo")&&(this.relogio=0,this.antecipou=!0),this.relogio<=0){let s=e.ch.filter(o=>o.time===n&&o.estado==="salvo").length;for(let o of e.ch)o.estado!=="salvo"&&o.estado!=="fora"&&(o.estado="fora");e.emite({t:"zero"}),e.encerraRodada({pontos:s>0?this.pts(n,s):[0,0],motivo:s>0?"Tempo zero com evacua\xE7\xE3o":"Tempo zero sem ningu\xE9m evacuado",detalhe:this.det(s>0?n:-1,s)})}}}pts(t,e){let n=[0,0];return n[t]=100*qs(e),n}det(t,e){return{vencedor:t,sobreviventes:e,fator:qs(e),ativa:this.ativa(),nucleo:this.nucleo>=0?this.m.mapa.zero[this.nucleo].nome:null,achouEm:this.tAchou,erros:this.erros,restou:Math.max(0,Math.round(this.relogio)),evacuados:[0,1].map(n=>this.m.ch.filter(i=>i.time===n&&i.estado==="salvo").length)}}resolve(t){let e=t.time,n=this.m.ch.filter(i=>i.time===e&&(i.estado==="salvo"||i.estado==="ativo"&&i.entrou)).length;t.st.objetivo++,this.painel=null,this.m.emite({t:"desativado",por:t.id}),this.m.encerraRodada({pontos:this.pts(e,n),motivo:"Painel conclu\xEDdo antes de zero",detalhe:this.det(e,n)})}aoCair(t){t.estado="fora"}alvoInteracao(t){let e=this.m,n=this.ativa();if(e.fase==="preparo"){if(t.time!==n||this.nucleo>=0)return null;for(let i of this.bases)if(ci(t.pos,this.basePos(i),yt.INTERACT_RANGE))return{chave:"plantar"+i,tipo:"plantar",base:i,tempo:yt.ZERO_PLANT,rotulo:"Ativar o n\xFAcleo aqui",prende:!0};return null}if(e.fase!=="jogo")return null;if(t.time!==n&&this.achado&&!this.painel&&ci(t.pos,this.basePos(this.nucleo),yt.INTERACT_RANGE))return{chave:"painel",tipo:"painel",tempo:yt.ZERO_PANEL_OPEN,rotulo:"Abrir o painel",prende:!0};for(let i=0;i<e.mapa.portais.length;i++)if(ci(t.pos,e.mapa.portais[i].pos,yt.INTERACT_RANGE+.4))return{chave:"sair"+i,tipo:"sair",tempo:yt.ZERO_EVAC,rotulo:"Confirmar a sa\xEDda",prende:!1};return null}concluiInteracao(t,e){let n=this.m;if(e.tipo==="plantar"){this.nucleo=e.base,n.fase="jogo";for(let i of n.ch)i.parado=!1;return t.st.objetivo++,n.emite({t:"ativado",por:t.id,base:e.base}),!1}if(e.tipo==="sair")return this.relogio<=0||(t.estado="salvo",n.emite({t:"saiu",id:t.id})),!1;if(e.tipo==="painel"){let i=t.sim?t.sim.painel[0]*(.85+n.rand()*.3):4+n.rand()*3;return this.painel={por:t.id,t:i,base:i,erro:t.sim?t.sim.painel[1]:[.45,.35,.25,.15,.08][t.nivel]},n.emite({t:"painelAbre",id:t.id}),!0}}},Wh=class{constructor(t){this.m=t,this.rodadas=2,this.nome="Rescue",this.duracao=t.o.duracao||yt.RES_TIME,this.locais=Sf(t.rand,t.mapa.vitimas.map((e,n)=>n),3),this.tipos=Sf(t.rand,["autonoma","assustada","transporte"],3)}resgate(){let t=this.m.o.humano?this.m.o.lado:0;return this.m.rodada%2===0?t:1-t}baseDe(t){return t===this.resgate()?0:1}portal(){return this.m.mapa.portais[0]}iniciaRodada(){let t=this.m.world.nav;this.resta=this.duracao,this.extraidas=0,this.tExt=0,this.reanimacoes=[0,0],this.v=this.locais.map((e,n)=>{let i=this.m.mapa.vitimas[e];return{id:n,tipo:this.tipos[n],local:i.nome,pos:i.pos.clone(),yaw:0,estado:"espera",com:null,vista:!1,no:i.no,caminho:null,tCam:0,tPortal:0,vel:0}})}podeAgir(){return!0}update(t){let e=this.m;if(e.fase!=="jogo")return;let n=this.resgate(),i=1-n,s=e.world.nav,o=this.portal().pos;for(let c of e.ch)c.estado==="caido"&&(c.espera-=t,c.espera<=0&&(c.estado="fora",e.emite({t:"eliminado",id:c.id})));for(let c of[0,1])if(e.ativos(c).length===0)for(let l of e.time(c))l.estado==="caido"&&(l.estado="fora");for(let c of this.v){if(c.estado==="extraida")continue;if(!c.vista){for(let h of e.ativos(n))if(ci(h.pos,c.pos,9)&&e.world.ve(e.olho(h),new P(c.pos.x,c.pos.y+1,c.pos.z))){c.vista=!0,e.emite({t:"vitimaVista",id:c.id,por:h.id});break}}let l=c.com!==null?e.ch[c.com]:null;if(l&&l.estado!=="ativo"&&(c.estado="espera",c.com=null,l.carrega===c&&(l.carrega=null)),c.estado==="carregada"&&l)c.pos.copy(l.pos),c.yaw=l.yaw,c.no=l.no;else if(c.estado==="seguindo"&&l){let h=l.pos.x-c.pos.x,d=l.pos.z-c.pos.z,u=Math.hypot(h,d);if(c.tCam-=t,c.tCam<=0||!c.caminho){c.tCam=.5,c.no=s.nearest(c.pos.x,c.pos.y,c.pos.z,3);let f=s.nearest(l.pos.x,l.pos.y,l.pos.z,3);c.caminho=s.path(c.no,f),c.ic=1}if(c.vel=0,(u>1.1||Math.abs(l.pos.y-c.pos.y)>.8)&&c.caminho&&c.ic<c.caminho.length){let f=c.caminho[Math.min(c.ic,c.caminho.length-1)],p=s.x(f)-c.pos.x,x=s.z(f)-c.pos.z,m=Math.hypot(p,x),g=4.1*t;m<.2?c.ic++:(c.pos.x+=p/m*Math.min(g,m),c.pos.z+=x/m*Math.min(g,m),c.yaw=Math.atan2(-p,-x),c.vel=4),c.pos.y+=(s.y(f)-c.pos.y)*Math.min(1,t*10)}}l&&(c.estado==="carregada"||c.estado==="seguindo")&&ci(l.pos,o,2.2)&&ci(c.pos,o,3)?(c.tPortal+=t,c.tPortal>=yt.RES_EXTRACT&&(c.estado="extraida",c.com=null,l.carrega=null,l.st.objetivo++,this.extraidas++,e.emite({t:"extraida",id:c.id,por:l.id,total:this.extraidas}))):c.tPortal=0}this.resta-=t;let a=this.extraidas>=3?"Tr\xEAs v\xEDtimas extra\xEDdas":this.resta<=0?"Fim do tempo":e.ativos(n).length===0&&!e.time(n).some(c=>c.estado==="caido")?"Resgate sem jogadores ativos":e.ativos(i).length===0&&!e.time(i).some(c=>c.estado==="caido")?"Conten\xE7\xE3o sem jogadores ativos":null;if(a){let c=e.ativos(n).length,l=e.ativos(i).length,h=[0,0];h[n]=50*this.extraidas*qs(c),h[i]=50*(3-this.extraidas)*qs(l),e.encerraRodada({pontos:h,motivo:a,detalhe:{resgate:n,extraidas:this.extraidas,restantes:3-this.extraidas,ativos:[e.ativos(0).length,e.ativos(1).length],fator:[qs(e.ativos(0).length),qs(e.ativos(1).length)],reanimacoes:this.reanimacoes.slice(),sobrou:Math.max(0,Math.round(this.resta))}})}}aoCair(t){let e=this.m;if(e.ativos(t.time).filter(i=>i!==t).length===0){t.estado="fora";for(let i of e.time(t.time))i.estado==="caido"&&(i.estado="fora")}else t.estado="caido",t.espera=yt.RES_DOWN}alvoInteracao(t){let e=this.m;if(e.fase!=="jogo")return null;let n=this.resgate();for(let i of e.time(t.time))if(i!==t&&i.estado==="caido"&&!i.revivido&&ci(t.pos,i.pos,yt.INTERACT_RANGE))return{chave:"reanima"+i.id,tipo:"reanima",quem:i.id,tempo:yt.RES_REVIVE,rotulo:"Ajudar "+i.nome,prende:!0};if(t.time!==n)return null;if(t.carrega){for(let i of e.ativos(n))if(i!==t&&!i.carrega&&ci(t.pos,i.pos,yt.INTERACT_RANGE))return{chave:"entrega"+i.id,tipo:"entrega",quem:i.id,tempo:.6,rotulo:"Entregar a "+i.nome,prende:!1};return null}for(let i of this.v)if(i.estado==="espera"&&ci(t.pos,i.pos,yt.INTERACT_RANGE))return{chave:"vit"+i.id,tipo:"vitima",v:i.id,tempo:yt.RES_HELP[i.tipo],rotulo:{autonoma:"Chamar para acompanhar",assustada:"Acolher",transporte:"Recolher"}[i.tipo],prende:!0};return null}concluiInteracao(t,e){let n=this.m;if(e.tipo==="reanima"){let i=n.ch[e.quem];return i.estado==="caido"&&(i.estado="ativo",i.hp=yt.RES_REVIVE_HP,i.revivido=!0,i.prot=1,t.st.ajuda++,this.reanimacoes[t.time]++,n.emite({t:"reanimado",id:i.id,por:t.id})),!1}if(e.tipo==="vitima"){let i=this.v[e.v];return i.estado!=="espera"||t.carrega||(i.estado=i.tipo==="transporte"?"carregada":"seguindo",i.com=t.id,i.vista=!0,t.carrega=i,i.caminho=null,n.emite({t:"vitimaCom",id:i.id,por:t.id})),!1}if(e.tipo==="entrega"){let i=n.ch[e.quem],s=t.carrega;return!s||i.carrega||i.estado!=="ativo"||(t.carrega=null,i.carrega=s,s.com=i.id,s.caminho=null,n.emite({t:"entrega",id:s.id,de:t.id,para:i.id})),!1}}},qh=class{constructor(t){this.m=t,this.rodadas=1,this.nome="Treino",this.duracao=60}baseDe(){return 0}iniciaRodada(){this.resta=this.duracao,this.acertos=0,this.fase=0}aposNascer(){let t=this.m,e=t.mapa.def.treino,n=t.world.nav,i=0;for(let s of t.ch){if(!s.bot)continue;if(s.time===t.humano.time){s.estado="fora";continue}let o=e.alvos[i++%e.alvos.length];n.pos(n.nearest(o[0],0,o[1],4),s.pos),s.alvoTreino=!0,s.hp=50,s.prot=0}}podeAgir(){return!0}update(t){let e=this.m;if(e.fase==="jogo"){for(let n of e.ch)n.estado==="espera"&&(n.espera-=t,n.espera<=0&&(n.estado="ativo",n.hp=50,n.prot=0));this.resta-=t,this.resta<=0&&e.encerraRodada({pontos:[0,0],motivo:"Treino conclu\xEDdo",detalhe:{acertos:e.humano.st.acertos,tiros:e.humano.st.tiros,quedas:this.acertos}})}}aoCair(t){t.alvoTreino?(t.estado="espera",t.espera=2,this.acertos++):t.hp=yt.HP}alvoInteracao(){return null}concluiInteracao(){}};var $i=new P,Yi=new P,bf=new P,Zb=r=>{for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return r},Un=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),Xh=class{constructor(t,e){this.m=t,this.c=e,this.nav=t.world.nav,this.visitou=new Set,this.reinicia()}reinicia(){this.meta=null,this.cam=null,this.ic=0,this.tDec=0,this.tPerc=0,this.ini=null,this.tReage=0,this.ey=0,this.ep=0,this.ordem=null,this.tPreso=0,this.ultAndou=this.c.andou,this.tCam=0,this.lado=this.m.rand()<.5?1:-1,this.tLado=0,this.quedasRec=[],this.tSair=null,this.espalha=this.m.rand(),this.tMira=0,this.avanca=!1,this.noCerco=!1,this.tHesita=0}nivel(){return this.c.sim||hs[this.c.nivel]}recebeOrdem(t,e,n){let i=this.c;if(i.estado!=="ativo")return;let s=this.m.o.modo==="zero"?this.m.modo:null,o=e==="acompanhe"||e==="reagrupar"||e==="ajuda"||e==="proteja",a="Entendido";i.carrega?a="Estou transportando":i.inter&&i.inter.t>.2?a="Preciso terminar aqui primeiro":this.meta&&this.meta.sair?a="Preciso sair agora":e==="avance"?(this.ordem=null,s&&i.time!==s.ativa()&&s.achado?this.avanca=!0:s&&i.time!==s.ativa()&&(a="Ainda procurando")):t===i&&o?a="Fico aqui":this.ordem={tipo:e,de:t.id,pos:n.clone(),ate:this.m.t+14},this.m.emite({t:"resposta",id:i.id,texto:a,ordem:e}),this.tDec=0}percebe(){let t=this.m,e=this.c;if(t.o.modo==="treino"){this.ini=null;return}let n=t.olho(e,$i),i=t.direcao(e.yaw,0,Yi),s=null,o=1e9;for(let a of t.ch){if(a.time===e.time||a.estado!=="ativo")continue;let c=Un(e.pos,a.pos);c>26||(bf.set(a.pos.x-e.pos.x,0,a.pos.z-e.pos.z).normalize(),!(bf.dot(i)>.42||c<4.5||e.ultPor===a.id&&t.t-e.ultDano<1.5))||t.world.ve(n,t.peito(a,bf))&&c<o&&(o=c,s=a)}s!==this.ini&&(this.ini=s,s&&(this.tReage=this.nivel().reacao*(.85+t.rand()*.3)*this.folga(s),this.sorteiaErro())),s&&(this.visto={pos:s.pos.clone(),t:t.t,id:s.id})}folga(t){let e=this.m.o.folga??(this.m.o.modo==="dominio"?[2.8,1.4,1,1,1]:[2,1.3,1,1,1])[this.c.nivel];return t&&!t.bot&&this.c.bot?e:1}sorteiaErro(){let t=this.nivel().erro*Math.PI/180*this.folga(this.ini);this.ey=(this.m.rand()*2-1)*t,this.ep=(this.m.rand()*2-1)*t*.5}vaiPara(t,e={}){t<0||(!this.meta||this.meta.no!==t?(this.meta=Object.assign({no:t},e),this.cam=null):Object.assign(this.meta,e))}noDe(t){return this.nav.nearest(t.x,t.y,t.z,4)}dist(t){return this.c.no>=0&&t>=0?this.m.mapa.distancia(this.c.no,t):1e9}aleatorioPerto(t,e){let n=this.m.mapa.campo(t),i=this.nav,s=t;for(let o=0;o<14;o++){let a=Math.floor(this.m.rand()*i.n);if(n[a]<e&&Math.abs(i.y(a)-i.y(t))<1.2){s=a;break}}return s}pensa(t){let e=this.m,n=this.c,i=n.cmd;if(i.tiro=!1,i.interagir=!1,n.sim&&(n.estado==="fora"||n.estado==="salvo")&&e.fase==="jogo"&&n.sim.ordens&&(this.tOrd=(this.tOrd||0)-t,this.tOrd<=0)){this.tOrd=9;let o=e.ativos(n.time);if(o.length){let a=e.o.modo==="zero"?e.modo:null,c=a&&n.time!==a.ativa()&&a.achado&&a.relogio<80?"avance":o.length>1?"reagrupar":null;c&&(e.sinal(n,c,o[0].pos,o[0]),n.st.ordens=(n.st.ordens||0)+1)}}if(n.estado!=="ativo"){i.mx=i.mz=0,this.ini=null,this.eraAtivo&&(this.eraAtivo=!1,this.quedasRec.push(e.t),this.meta=null,this.cam=null);return}if(this.eraAtivo||(this.eraAtivo=!0,this.voltou=e.t,this.meta=null,this.cam=null,this.tDec=0,n.no=this.noDe(n.pos),i.yaw=n.yaw,i.pitch=0),(e.fase==="jogo"||e.fase==="preparo")&&(this.tPerc-=t,this.tPerc<=0&&(this.tPerc=.1,n.no=this.noDe(n.pos),this.percebe())),n.parado){if(i.mx=i.mz=0,n.sim&&e.o.modo==="zero"&&e.modo.plano[n.id]===void 0&&e.fase==="preparo"&&e.modo.prep<yt.ZERO_PREP-2-n.sim.reacao*3){let o=e.modo,a=o.bases.slice().sort((c,l)=>this.dist(e.mapa.zero[c].no)-this.dist(e.mapa.zero[l].no));o.planeja(n,n.sim.nivelEq>=2?a[0]:a[Math.floor(e.rand()*a.length)])}return}let s=n.sim;if(s&&s.estrategia==="parado"){i.mx=i.mz=0;return}if(s&&this.tHesita>0){this.tHesita-=t,i.mx=i.mz=0,this.mira(t);return}this.tDec-=t,this.tDec<=0&&(this.tDec=.45+e.rand()*.2,s&&e.rand()<(s.hesita||0)&&(this.tHesita=.7+e.rand()*.8),this.decide()),this.anda(t),this.mira(t)}decide(){let t=this.m,e=this.c;if(this.ordem&&t.t>this.ordem.ate&&(this.ordem=null),this.ordem&&t.o.modo==="zero"&&t.fase==="jogo"&&e.time===t.modo.ativa()&&t.modo.relogio<36&&(this.ordem=null),t.o.modo==="treino"){(!this.meta||this.chegou())&&this.vaiPara(this.aleatorioPerto(this.casa??(this.casa=this.noDe(e.pos)),5));return}if(this.ordem&&!e.carrega){let n=this.ordem,i=t.ch[n.de];if(n.tipo==="aguarde"){this.meta={no:e.no,parado:!0};return}if((n.tipo==="acompanhe"||n.tipo==="reagrupar"||n.tipo==="ajuda"||n.tipo==="proteja")&&(i.estado==="ativo"||i.estado==="caido")){let s=this.noDe(i.pos);Un(e.pos,i.pos)>(n.tipo==="proteja"?3.5:2.2)?this.vaiPara(s,{ordem:!0}):this.meta={no:e.no,parado:!0},i.estado==="caido"&&Un(e.pos,i.pos)<1.4&&(this.meta.inter=!0);return}if(n.tipo==="investigue"){let s=this.noDe(n.pos);if(this.dist(s)>1.5){this.vaiPara(s,{ordem:!0});return}this.ordem=null}}if(e.sim&&e.sim.estrategia==="cacador"){if(this.visto&&t.t-this.visto.t<6)this.vaiPara(this.noDe(this.visto.pos),{caca:!0});else if(!this.meta||this.chegou(1)){let n=t.mapa.setores,i=n[Math.floor(t.rand()*n.length)];this.vaiPara(i.nos[Math.floor(t.rand()*i.nos.length)],{caca:!0})}return}t.o.modo==="dominio"?this.decideDominio():t.o.modo==="zero"?this.decideZero():this.decideResgate()}chegou(t=.7){return!this.meta||this.c.no>=0&&this.dist(this.meta.no)<t}decideDominio(){let t=this.m,e=this.c,n=t.modo,i=t.mapa.setores,s=e.perfil;this.quedasRec=this.quedasRec.filter(u=>t.t-u<60);let o=s==="ousado"&&this.quedasRec.length>=3&&t.t-this.voltou<15,a=n.projetado(e.time)<n.projetado(1-e.time)&&n.resta<30,c=this.meta&&this.meta.setor;if(c!=null&&c>=0){let u=n.s[c];if((!(u.dono===e.time)||u.n[1-e.time]>0)&&e.setor===c){(this.chegou(.8)||!this.cam)&&this.vaiPara(i[c].nos[Math.floor(t.rand()*i[c].nos.length)],{setor:c});return}}let l=[];i.forEach((u,f)=>{let p=n.s[f],x=p.n[1-e.time],m=p.n[e.time]-(e.setor===f?1:0),g=this.dist(u.centro),_=p.dono===e.time?x>0?1.1:.04:p.dono<0?1:1.15,y=u.peso*_/(g+7),M=t.cerebros.filter(T=>T&&T!==this&&T.c.time===e.time&&T.c.estado==="ativo"&&T.meta&&T.meta.setor===f).length;s==="ousado"&&(x>0||p.dono===1-e.time)&&(y*=1.4),s==="cauteloso"&&(y*=x>m+1?.5:p.dono<0?1.25:1),s==="cooperativo"?y*=m>0||M>0?1.5:1:y*=M>0?.7:1,s==="competitivo"&&(y*=a?p.dono===1-e.time?1.8:1:x>0?1.6:1),s==="estrategista"&&(y*=Math.sqrt(u.peso/10),g/yt.SPEED+5>n.resta&&(y*=.2)),s==="explorador"&&!this.visitou.has(f)&&(y*=1.35),s==="protetor"&&(m>0||M>0)&&(y*=1.8),o&&(m>0||M>0)&&(y*=2),l.push([y,f])}),l.sort((u,f)=>f[0]-u[0]);let h=l[0][1];s==="imprevisivel"&&l.length>2&&l[1][0]>l[0][0]*.6&&(h=l[Math.floor(t.rand()*2)][1]),this.visitou.add(h);let d=i[h].nos;this.vaiPara(d[Math.floor(t.rand()*d.length)],{setor:h})}decideZero(){let t=this.m,e=this.c,n=t.modo,i=n.ativa(),s=this.nav,o=e.perfil,a=()=>{let d=null,u=1e9;for(let f of t.mapa.portais){let p=this.dist(f.no);p<u&&(u=p,d=f)}return[d,u]};if(e.time===i){if(t.fase==="preparo"){if(this.baseEsc===void 0||!n.bases.includes(this.baseEsc)){let E=n.bases.slice().sort((N,U)=>this.dist(t.mapa.zero[N].no)-this.dist(t.mapa.zero[U].no)),C=E.filter(N=>this.dist(t.mapa.zero[N].no)/yt.SPEED<15),I=C.length?C:E.slice(0,1);this.baseEsc=I[Math.min(I.length-1,Math.floor(this.espalha*Math.min(3,I.length)))]}let v=t.mapa.zero[this.baseEsc],S=t.humano&&t.humano.time===i&&t.humano.estado==="ativo",R=!t.cerebros.some(E=>E&&E!==this&&E.c.time===i&&E.c.estado==="ativo"&&E.c.id<e.id);if(this.dist(v.no)>.9?this.vaiPara(v.no,{}):(this.meta={no:e.no,parado:!0},(!S&&R||n.prep<9||!e.bot)&&(this.meta.inter=!0)),!S&&!R){let E=t.cerebros.find(C=>C&&C.c.time===i&&C.c.estado==="ativo");E&&E.baseEsc!==void 0&&(this.baseEsc=E.baseEsc)}return}let[d,u]=a(),f={cauteloso:22,ousado:7,estrategista:12,imprevisivel:7+this.espalha*14}[o]??13,p=u/yt.SPEED*1.3+f+yt.ZERO_EVAC,x=!t.time(i).some(v=>v.estado==="salvo");if((t.ativos(1-i).length===0||n.relogio<=p||x&&e.hp<=50&&n.relogio<=p+20)&&d){u>1?this.vaiPara(d.no,{sair:!0}):this.meta={no:e.no,parado:!0,inter:!0,sair:!0};return}let y=t.cerebros.filter(v=>v&&v.c.bot&&v.c.time===i&&v.c.estado==="ativo").indexOf(this),M=t.humano&&t.humano.time===i;if(y===2&&!M&&x&&n.relogio<=n.relogio0*.6&&d){u>1?this.vaiPara(d.no,{sair:!0}):this.meta={no:e.no,parado:!0,inter:!0,sair:!0};return}let T=t.mapa.zero[n.nucleo],b=y===0?5:y===1?11:8;if(!this.meta||this.meta.sair||this.chegou(.8)&&t.rand()<.25||this.meta.guarda!==n.nucleo){let v=this.aleatorioPerto(T.no,b);if(y>0)for(let S=0;S<6&&t.mapa.distancia(v,T.no)<b*.55;S++)v=this.aleatorioPerto(T.no,b);this.vaiPara(v,{guarda:n.nucleo})}return}if(t.fase!=="jogo")return;if(n.achado){let d=t.mapa.zero[n.nucleo],u=t.humano&&t.humano.time===e.time&&t.humano.estado==="ativo"&&Un(t.humano.pos,d.pos)<6,f=!t.cerebros.some(S=>S&&S!==this&&S.c.time===e.time&&S.c.estado==="ativo"&&S.dist(d.no)<this.dist(d.no)-.5);if(n.painel&&n.painel.por===e.id){this.meta={no:e.no,parado:!0,inter:!0,painel:!0};return}let p=this.dist(d.no),x=t.ativos(e.time).length,m=t.humano&&t.humano.time===e.time&&t.humano.estado==="ativo",g=t.cerebros.find(S=>S&&S.c.time===e.time&&S.c.estado==="ativo"),_={ousado:104,competitivo:100,imprevisivel:80+g.espalha*22,cauteloso:86,estrategista:92}[g.c.perfil]??95,y=m?42:_,M=m&&Un(t.humano.pos,d.pos)<8,T=t.cerebros.filter(S=>S&&S.c.bot&&S.c.time===e.time&&S.c.estado==="ativo").every(S=>S.noCerco),b=t.cerebros.some(S=>S&&S!==this&&S.c.time===e.time&&S.c.estado==="ativo"&&S.avanca);if(this.avanca=this.avanca||M||b||e.sim&&n.relogio<=(e.sim.entra||60)||n.relogio<=y&&(T||n.relogio<=y-12)||n.relogio<=30,!this.avanca){if(!this.meta||!this.meta.cerco){let S=t.cerebros.filter(C=>C&&C!==this&&C.c.time===e.time&&C.c.estado==="ativo"&&C.meta&&C.meta.cerco).map(C=>C.meta.no),R=-1,E=-1e9;for(let C=0;C<28;C++){let I=this.aleatorioPerto(d.no,13),N=t.mapa.distancia(I,d.no);if(N<9.5||N>13||($i.set(s.x(I),s.y(I)+1.5,s.z(I)),Yi.set(d.pos.x,d.pos.y+1.2,d.pos.z),$i.distanceTo(Yi)<8.6))continue;let U=-this.dist(I)*.15;for(let B of S)U+=Math.min(14,t.mapa.distancia(I,B));U>E&&(E=U,R=I)}R>=0?this.vaiPara(R,{cerco:!0}):this.meta={no:e.no,parado:!0,cerco:!0},this.noCerco=!1}else this.chegou(.9)&&(this.noCerco=!0,this.meta={no:this.meta.no,parado:!0,cerco:!0,guarda:-1});return}let v=!this.ini&&(!this.visto||t.t-this.visto.t>2.2)||n.relogio<14;if(!n.painel&&(f||!e.bot)&&(!u||!e.bot)&&!v&&p<3){this.meta={no:e.no,parado:!0,guarda:n.nucleo};return}if(!n.painel&&(f||!e.bot)&&(!u||!e.bot)){p>.8?this.vaiPara(d.no,{painel:!0}):this.meta={no:e.no,parado:!0,inter:!0,painel:!0};return}(!this.meta||this.meta.guarda!==n.nucleo||this.chegou(.8)&&t.rand()<.2)&&this.vaiPara(this.aleatorioPerto(d.no,4.5),{guarda:n.nucleo});return}let c=n.bases.filter(d=>!n.vistas.has(d));if(!c.length||this.meta&&this.meta.busca!==void 0&&c.includes(this.meta.busca))return;let l=c[0],h=1e9;for(let d of c){let u=t.cerebros.filter(x=>x&&x!==this&&x.c.time===e.time&&x.c.estado==="ativo"&&x.meta&&x.meta.busca===d).length,f=Object.entries(n.plano).filter(([x,m])=>m===d&&+x!==e.id&&t.ch[+x].time===e.time&&t.ch[+x].estado==="ativo").length,p=this.dist(t.mapa.zero[d].no)+u*14+f*14;n.plano[e.id]===d&&(p-=30),o==="explorador"&&(p-=6*(u===0)),o==="imprevisivel"&&(p+=t.rand()*10),p<h&&(h=p,l=d)}this.vaiPara(t.mapa.zero[l].no,{busca:l})}decideResgate(){let t=this.m,e=this.c,n=t.modo,i=n.resgate(),s=e.perfil,o=t.time(e.time).find(u=>u.estado==="caido"&&!u.revivido&&Un(e.pos,u.pos)<(s==="cooperativo"||s==="protetor"?18:9));if(o&&!e.carrega){Un(e.pos,o.pos)>1.2?this.vaiPara(this.noDe(o.pos),{ajuda:!0}):this.meta={no:e.no,parado:!0,inter:!0};return}let a=n.portal();if(e.time===i){if(e.carrega){this.dist(a.no)>1.4?this.vaiPara(a.no,{extrai:!0}):this.meta={no:e.no,parado:!0,extrai:!0};return}let u=t.ativos(i).find(_=>_.carrega&&_!==e),f=u?t.cerebros.filter(_=>_&&_!==this&&_.c.time===i&&_.c.estado==="ativo"&&_.meta&&_.meta.escolta).length:0;if(u&&(f===0||s==="protetor"||s==="cooperativo")){Un(e.pos,u.pos)>2.6?this.vaiPara(this.noDe(u.pos),{escolta:!0}):this.meta={no:e.no,parado:!0,escolta:!0};return}let p=t.mapa.vitimas;this.vistos||(this.vistos=new Set),p.forEach((_,y)=>{if(Un(e.pos,_.pos)<4&&Math.abs(e.pos.y-_.pos.y)<1.5)for(let M of t.cerebros)M&&M.c.time===i&&(M.vistos||(M.vistos=new Set)).add(y)});let x=t.cerebros.find(_=>_&&_.c.time===i&&_.c.estado==="ativo"&&!_.c.carrega);if(x&&x!==this&&x.meta&&(x.meta.vit!==void 0||x.meta.busca!==void 0)&&s!=="explorador"&&s!=="imprevisivel"){let _=x.meta.vit!==void 0?this.noDe(n.v[x.meta.vit].pos):p[x.meta.busca].no;if(this.dist(_)>2.2)this.vaiPara(_,{junto:!0});else{let y=n.v.find(M=>M.estado==="espera"&&Un(M.pos,e.pos)<1.4&&x.meta.vit!==M.id);this.meta={no:e.no,parado:!0,inter:!!y,junto:!0}}return}let m=null,g=1e9;for(let _ of n.v){if(_.estado!=="espera"||!_.vista)continue;let y=this.noDe(_.pos),M=this.dist(y);M<g&&(g=M,m=_)}if(m){let _=this.noDe(m.pos);g>1?this.vaiPara(_,{vit:m.id}):this.meta={no:e.no,parado:!0,inter:!0,vit:m.id};return}if(n.v.some(_=>_.estado==="espera"&&!_.vista)){if(this.meta&&this.meta.busca!==void 0&&!this.vistos.has(this.meta.busca))return;let _=-1,y=1e9;if(p.forEach((M,T)=>{if(this.vistos.has(T))return;let b=this.dist(M.no);s==="imprevisivel"&&(b+=t.rand()*8),b<y&&(y=b,_=T)}),_>=0){this.vaiPara(p[_].no,{busca:_});return}this.vistos.clear()}if(u){Un(e.pos,u.pos)>3?this.vaiPara(this.noDe(u.pos),{escolta:!0}):this.meta={no:e.no,parado:!0,escolta:!0};return}(!this.meta||this.chegou())&&this.vaiPara(this.aleatorioPerto(a.no,8),{});return}let c=n.v.filter(u=>u.estado!=="extraida");if(this.visto&&t.t-this.visto.t<4&&(s==="ousado"||s==="competitivo")){this.vaiPara(this.noDe(this.visto.pos),{caca:!0});return}let l=t.ativos(i).find(u=>u.carrega);if(l&&this.visto&&this.visto.id===l.id&&t.t-this.visto.t<6){this.vaiPara(this.noDe(this.visto.pos),{caca:!0});return}if(this.meta&&this.meta.ronda!==void 0&&!this.chegou(1.2))return;if(!c.length){(!this.meta||this.chegou())&&this.vaiPara(this.aleatorioPerto(this.noDe(e.pos),10),{});return}let h=c[(t.rodada+(e.vaga===2?1:0)+Math.floor(t.t/25))%c.length],d=this.noDe(h.estado==="espera"?h.pos:t.mapa.vitimas[n.locais[h.id]].pos);this.vaiPara(this.aleatorioPerto(d,s==="cauteloso"||s==="protetor"?4:8),{ronda:h.id})}anda(t){let e=this.m,n=this.c,i=n.cmd,s=this.nav;i.mx=0,i.mz=0;let o=this.meta;o&&o.inter&&(i.interagir=!0);let a=this.ini,c=a?Un(n.pos,a.pos):1e9,l=!(n.carrega&&n.carrega.tipo==="transporte");this.tLado-=t,this.tLado<=0&&(this.tLado=.6+e.rand()*.9,this.lado=-this.lado);let h=o&&!o.parado?o.no:-1,d=0,u=0;if(a&&l&&!(o&&(o.inter||o.extrai||o.sair||o.painel))){let y=n.perfil,M=y==="ousado"||y==="competitivo";c>yt.RANGE-.8?!(o&&o.guarda!==void 0)&&(M||c<yt.RANGE+3||!o||o.parado)&&(h=this.noDe(a.pos)):(d=this.lado,c<3?u=-.6:y==="cauteloso"&&n.hp<=50?u=-.8:M&&c>5&&(u=.5),h=-2)}if(h===-2){let y=(a.pos.x-n.pos.x)/(c||1),M=(a.pos.z-n.pos.z)/(c||1);i.mx=y*u+-M*d*.8,i.mz=M*u+y*d*.8,e.t-n.ultDano<.25&&n.tEsquiva<=0&&e.rand()<[.15,.25,.4,.55,.7][n.nivel]*.3&&(i.esquiva=!0),this.tPreso=0,this.pPreso&&this.pPreso.copy(n.pos);return}if(h<0){this.tPreso=0,this.pPreso&&this.pPreso.copy(n.pos);return}if(this.tCam-=t,!this.cam||this.camAlvo!==h||this.tCam<=0){let y=n.no>=0?n.no:this.noDe(n.pos);if(this.cam=s.path(y,h),this.camAlvo=h,this.ic=0,this.tCam=2.5+e.rand(),!this.cam){this.meta=null;return}}let f=this.cam;for(;this.ic<f.length-1&&Math.hypot(s.x(f[this.ic])-n.pos.x,s.z(f[this.ic])-n.pos.z)<.45;)this.ic++;let p=Math.min(f.length-1,this.ic+4);for(;p>this.ic;p--){let y=f[p];if(!(Math.abs(s.y(y)-n.pos.y)>.5)&&($i.set(n.pos.x,n.pos.y+.75,n.pos.z),Yi.set(s.x(y),s.y(y)+.75,s.z(y)),e.world.livre($i,Yi)&&($i.y+=.6,Yi.y+=.6,e.world.livre($i,Yi))))break}let x=f[p],m=s.x(x)-n.pos.x,g=s.z(x)-n.pos.z,_=Math.hypot(m,g);if(_>.12&&(i.mx=m/_,i.mz=g/_,this.rumo=Math.atan2(-m,-g)),this.ic>=f.length-1&&_<.3&&(i.mx=i.mz=0),Math.abs(s.y(f[this.ic])-n.pos.y)>.75&&n.chao&&(this.cam=null),i.mx||i.mz){if(this.tPreso+=t,this.pPreso||(this.pPreso=n.pos.clone()),this.tPreso>1.1){if(this.pPreso.distanceTo(n.pos)<.45){if(this.presoN=(this.presoN||0)+1,this.cam=null,this.lado=-this.lado,this.presoN>=2){let y=f[Math.min(f.length-1,this.ic+1)];s.pos(y,n.pos),n.chao=!0,n.vy=0,n.no=y,this.presoN=0,e.presos=(e.presos||0)+1,(e.presoLog||(e.presoLog=[])).push([+this.pPreso.x.toFixed(1),+this.pPreso.y.toFixed(1),+this.pPreso.z.toFixed(1),+s.x(y).toFixed(1),+s.y(y).toFixed(1),+s.z(y).toFixed(1)])}}else this.presoN=0;this.tPreso=0,this.pPreso.copy(n.pos)}}else this.tPreso=0,this.pPreso&&this.pPreso.copy(n.pos);e.t-n.ultDano<.25&&n.tEsquiva<=0&&(i.mx||i.mz)&&e.rand()<.08&&(i.esquiva=!0)}mira(t){let e=this.m,n=this.c,i=n.cmd,s=this.ini,o=this.rumo??n.yaw,a=0;if(s){let h=e.olho(n,$i),d=e.peito(s,Yi),u=d.x-h.x,f=d.y-h.y,p=d.z-h.z,x=Math.hypot(u,p);o=Math.atan2(-u,-p)+this.ey,a=Math.atan2(f,x)+this.ep,this.tReage-=t}else this.visto&&e.t-this.visto.t<2.5&&!(n.cmd.mx||n.cmd.mz)?o=Math.atan2(-(this.visto.pos.x-n.pos.x),-(this.visto.pos.z-n.pos.z)):this.meta&&this.meta.parado&&this.meta.guarda!==void 0&&(this.tMira-=t,this.tMira<=0&&(this.tMira=1.5+e.rand()*2,this.varre=n.yaw+(e.rand()*2-1)*1.8),o=this.varre??n.yaw);let c=(s?7:4.5)*t*(n.sim&&n.sim.giro||1),l=Zb(o-i.yaw);i.yaw+=Math.max(-c,Math.min(c,l)),i.pitch+=Math.max(-c,Math.min(c,a-i.pitch)),s&&this.tReage<=0&&!(n.carrega&&n.carrega.tipo==="transporte")&&!(n.inter&&n.inter.aberto)&&Un(n.pos,s.pos)<=yt.RANGE-.4&&Math.abs(l)<.05&&n.cargas>0&&n.tTiro<=0&&e.world.livre(e.olho(n,$i),e.peito(s,Yi))&&(i.tiro=!0,this.sorteiaErro())}};var Kb={fogo:["Brasa","Chama","Fa\xEDsca"],gelo:["Geada","Neve","Cristal"],agua:["Mar\xE9","Onda","Bruma"]},Qb=new P,tT=new P,eT=new P,ji=new P,$h=class{constructor(t,e){this.world=t,this.def=e;let n=t.nav;if(!n.cortado){n.cortado=!0;for(let h of e.navCortes||[])n.corta(h[0],h[1],h[2],h[3])}this.no=(h,d,u)=>n.nearest(h,d,u,4),this.bases=e.bases.map(h=>({...h,nos:h.pontos.map(d=>this.no(d[0],0,d[1]))})),this.portais=e.portais.map(h=>{let d=this.no(h.p[0],0,h.p[1]);return{nome:h.nome,no:d,pos:n.pos(d)}}),this.zero=e.zero.map(h=>{let d=this.no(h.p[0],h.p[1],h.p[2]);return{nome:h.nome,no:d,pos:n.pos(d)}}),this.vitimas=e.vitimas.map(h=>{let d=this.no(h.p[0],h.p[1],h.p[2]);return{nome:h.nome,no:d,pos:n.pos(d)}});let i=e.setores;this.setorNo=new Int8Array(n.n).fill(-1);let s=new Array(i.length).fill(0);this.nosSetor=i.map(()=>[]);for(let h=0;h<n.n;h++){let d=this.setorDe(n.x(h),n.y(h),n.z(h));this.setorNo[h]=d,d>=0&&(s[d]++,this.nosSetor[d].push(h))}let o=s.reduce((h,d)=>h+d,0)||1,a=s.map(h=>Math.floor(h*100/o)),c=100-a.reduce((h,d)=>h+d,0),l=s.map((h,d)=>[h*100/o-a[d],d]).sort((h,d)=>d[0]-h[0]);for(let h=0;h<c;h++)a[l[h%l.length][1]]++;this.setores=i.map((h,d)=>{let u=this.nosSetor[d],f=0,p=0,x=0;for(let _ of u)f+=n.x(_),p+=n.y(_),x+=n.z(_);let m=u.length||1,g=n.nearest(f/m,p/m,x/m,6);return{id:h.id,nome:h.nome,peso:a[d],nos:u,centro:g,pos:n.pos(g)}}),this.campos=new Map}setorDe(t,e,n){let i=this.def.setores;for(let s=0;s<i.length;s++){let o=i[s];if(!(e<o.y[0]||e>=o.y[1])){for(let a of o.rets)if(t>=a[0]&&t<a[1]&&n>=a[2]&&n<a[3])return s}}return-1}campo(t){let e=this.campos.get(t);return e||(e=this.world.nav.field([t]),this.campos.set(t,e)),e}distancia(t,e){return this.campo(e)[t]}},Yh=class{constructor(t,e,n){this.world=t,this.mapa=e,this.o=Object.assign({modo:"dominio",equipes:["fogo","gelo"],lado:0,humano:!0,nivel:2,seed:12345,assist:!1},n),this.rand=Vg(this.o.seed),this.t=0,this.ev=[],this.pulsos=[],this.sinais=[],this.equipes=this.o.equipes.map(a=>gh[a]);let i=Xs.map(a=>a.id);for(let a=i.length-1;a>0;a--){let c=Math.floor(this.rand()*(a+1));[i[a],i[c]]=[i[c],i[a]]}this.ch=[];let s=0;for(let a=0;a<2;a++)for(let c=0;c<3;c++){let l=this.o.humano&&a===this.o.lado&&c===0,h=l?null:this.o.perfis&&this.o.perfis[s]?this.o.perfis[s++]:i[s++%i.length];this.ch.push({id:this.ch.length,time:a,vaga:c,nome:l?"Voc\xEA":Kb[this.o.equipes[a]][c],bot:!l,perfil:h,nivel:this.o.humano&&a===this.o.lado?Math.max(this.o.nivel,this.o.nivelAliados??this.o.nivel):this.o.nivel,pos:new P,yaw:0,pitch:0,vy:0,chao:!0,hp:yt.HP,estado:"ativo",cargas:yt.CHARGES,tTiro:0,tRecarga:0,tEsquiva:0,esqT:0,esqDir:new P,prot:0,quedas:0,espera:0,carrega:null,inter:null,revivido:!1,vel:new P,andou:0,setor:-1,no:-1,cmd:{mx:0,mz:0,yaw:0,pitch:0,tiro:!1,esquiva:!1,interagir:!1},st:{tiros:0,acertos:0,dano:0,quedas:0,elim:0,ativo:0,ajuda:0,objetivo:0},ultDano:-9,ultPor:-1})}this.humano=this.ch.find(a=>!a.bot)||null;let o={dominio:Vh,zero:Gh,resgate:Wh,treino:qh}[this.o.modo];this.modo=new o(this),this.nRodadas=this.modo.rodadas,this.rodada=0,this.placar=[0,0],this.historico=[],this.o.piloto&&this.humano&&(this.humano.sim=this.o.piloto,this.humano.nivel=this.o.piloto.nivelEq??2,this.humano.perfil=this.o.piloto.perfil||"estrategista"),this.cerebros=this.ch.map(a=>a.bot||a.sim?new Xh(this,a):null),this.iniciaRodada()}emite(t){this.ev.push(t)}time(t){return this.ch.filter(e=>e.time===t)}ativos(t){return this.ch.filter(e=>e.time===t&&e.estado==="ativo")}inimigo(t){return 1-t}baseDe(t){let e=this.modo.baseDe?this.modo.baseDe(t):t;return this.o.trocaBases?1-e:e}nasce(t,e=this.baseDe(t.time)){let n=this.mapa.bases[e],i=n.nos[t.vaga];this.world.nav.pos(i,t.pos),t.yaw=Math.atan2(-n.olhar[0],-n.olhar[1]),t.pitch=0,t.cmd.yaw=t.yaw,t.cmd.pitch=0,t.vy=0,t.hp=yt.HP,t.cargas=yt.CHARGES,t.tTiro=0,t.tRecarga=0,t.esqT=0,t.tEsquiva=0,t.estado="ativo",t.prot=yt.SPAWN_PROTECT,t.carrega=null,t.inter=null,t.no=i,t.precisaSoltar=!1,t.chao=!0,t.nasceu=t.pos.clone(),t.entrou=!1}iniciaRodada(){this.pulsos.length=0,this.fase="contagem",this.tFase=3,this.tRodada=0;for(let t of this.ch)t.quedas=0,t.revivido=!1;this.modo.iniciaRodada();for(let t of this.ch)this.nasce(t);this.modo.aposNascer&&this.modo.aposNascer();for(let t of this.cerebros)t&&t.reinicia();this.emite({t:"rodada",n:this.rodada})}encerraRodada(t){this.fase!=="jogo"&&this.fase!=="preparo"||(this.placar[0]+=t.pontos[0],this.placar[1]+=t.pontos[1],this.historico.push(Object.assign({rodada:this.rodada},t)),this.fase=this.rodada+1<this.nRodadas?"fimRodada":"fim",this.tFase=6,this.emite({t:"fimRodada",res:t,final:this.fase==="fim"}))}vencedor(){return this.placar[0]===this.placar[1]?this.modo.desempate?this.modo.desempate():-1:this.placar[0]>this.placar[1]?0:1}passo(){let t=yt.STEP;if(this.t+=t,this.fase==="contagem"){this.tFase-=t,this.tFase<=0&&(this.fase=this.modo.temPreparo?"preparo":"jogo",this.emite({t:"comeca"})),this.olhares();return}if(this.fase==="fimRodada"){this.tFase-=t,this.tFase<=0&&(this.rodada++,this.iniciaRodada());return}if(this.fase==="fim")return;this.tRodada+=t;for(let n of this.ch)this.cerebros[n.id]&&this.cerebros[n.id].pensa(t);this.nTick=(this.nTick||0)+1;let e=this.nTick&1?this.ch:this.ordemInv||(this.ordemInv=this.ch.slice().reverse());for(let n of e)n.estado==="ativo"&&!n.parado?(this.move(n,t),this.atira(n,t),this.interage(n,t),n.st.ativo+=t):(n.yaw=n.cmd.yaw,n.pitch=n.cmd.pitch,n.vel.set(0,0,0)),n.prot>0&&(n.prot-=t),n.setor=this.mapa.setorDe(n.pos.x,n.pos.y+.2,n.pos.z);this.voaPulsos(t),this.modo.update(t);for(let n=this.sinais.length-1;n>=0;n--)(this.sinais[n].t-=t)<=0&&this.sinais.splice(n,1)}olhares(){for(let t of this.ch)t.bot||(t.yaw=t.cmd.yaw,t.pitch=t.cmd.pitch)}move(t,e){let n=t.cmd;t.yaw=n.yaw,t.pitch=n.pitch;let i=n.mx,s=n.mz,o=Math.hypot(i,s);o>1&&(i/=o,s/=o);let a=yt.SPEED;t.carrega&&t.carrega.tipo==="transporte"&&(a*=yt.RES_CARRY_SLOW),t.inter&&t.inter.prende&&(i=0,s=0),t.tEsquiva=Math.max(0,t.tEsquiva-e),n.esquiva&&t.tEsquiva<=0&&t.esqT<=0&&!(t.carrega&&t.carrega.tipo==="transporte")&&(o>.2?t.esqDir.set(i,0,s).normalize():t.esqDir.set(-Math.sin(t.yaw),0,-Math.cos(t.yaw)),t.esqT=yt.DODGE_TIME,t.tEsquiva=yt.DODGE_CD,t.inter=null,this.emite({t:"esquiva",id:t.id})),n.esquiva=!1;let c=i*a,l=s*a;if(t.esqT>0){let x=yt.DODGE_DIST/yt.DODGE_TIME;c=t.esqDir.x*x,l=t.esqDir.z*x,t.esqT-=e}let h=Math.hypot(c,l)*e,d=Math.max(1,Math.ceil(h/.14)),u=t.pos.x,f=t.pos.z;for(let x=0;x<d;x++)t.pos.x+=c*e/d,t.pos.z+=l*e/d,this.world.colide(t.pos);let p=this.mapa.def.limites;if(t.pos.x=Math.max(p.x[0],Math.min(p.x[1],t.pos.x)),t.pos.z=Math.max(p.z[0],Math.min(p.z[1],t.pos.z)),t.chao){let x=this.world.chao(t.pos.x,t.pos.y,t.pos.z,.6,.55);x===null?(t.chao=!1,t.vy=0):x>t.pos.y?t.pos.y=Math.min(x,t.pos.y+5.5*e):t.pos.y=Math.max(x,t.pos.y-7*e)}else{t.vy-=20*e;let x=t.pos.y+t.vy*e,m=this.world.chao(t.pos.x,t.pos.y,t.pos.z,.3,Math.max(.1,t.pos.y-x+.05));if(m!==null&&x<=m?(t.pos.y=m,t.chao=!0,t.vy=0):t.pos.y=x,t.pos.y<-7){let g=this.world.nav.nearest(t.pos.x,.5,t.pos.z,8);g>=0&&this.world.nav.pos(g,t.pos),t.chao=!0,t.vy=0}}t.vel.set((t.pos.x-u)/e,0,(t.pos.z-f)/e),t.andou+=Math.hypot(t.pos.x-u,t.pos.z-f)}olho(t,e=new P){return e.set(t.pos.x,t.pos.y+yt.EYE,t.pos.z)}peito(t,e=new P){return e.set(t.pos.x,t.pos.y+1.1,t.pos.z)}direcao(t,e,n=new P){let i=Math.cos(e);return n.set(-Math.sin(t)*i,Math.sin(e),-Math.cos(t)*i)}atira(t,e){if(t.tTiro=Math.max(0,t.tTiro-e),t.cargas<yt.CHARGES&&(t.tRecarga+=e,t.tRecarga>=yt.RECHARGE&&(t.cargas++,t.tRecarga=0,t.cargas===yt.CHARGES&&this.emite({t:"recarga",id:t.id}))),!t.cmd.tiro||t.cargas<=0||t.tTiro>0||t.carrega&&t.carrega.tipo==="transporte"||this.fase!=="jogo"&&!(this.fase==="preparo"&&this.modo.podeAgir(t)))return;let n=this.olho(t,tT),i=this.direcao(t.yaw,t.pitch,Qb);if(!t.bot&&this.o.assist){let s=null,o=yt.AIM_ASSIST_DEG*Math.PI/180;for(let a of this.ch){if(a.time===t.time||a.estado!=="ativo")continue;let c=this.peito(a,eT);if(ji.subVectors(c,n),ji.length()>yt.RANGE+1)continue;let h=ji.normalize().angleTo(i);if(this.o.assistV&&h>=o){let d=Math.abs(Math.asin(ji.y)-Math.asin(i.y)),u=Math.abs(Math.atan2(Math.sin(Math.atan2(ji.x,ji.z)-Math.atan2(i.x,i.z)),Math.cos(Math.atan2(ji.x,ji.z)-Math.atan2(i.x,i.z))));u<o&&d<.42&&(h=u)}h<o&&this.world.livre(n,c)&&(o=h,s=ji.clone())}s&&i.copy(s)}t.cargas--,t.tTiro=yt.FIRE_GAP,t.prot=0,t.inter=null,t.st.tiros++,this.pulsos.push({dono:t.id,time:t.time,p:n.clone().addScaledVector(i,.3),d:i.clone(),dist:.3,id:this.t+t.id}),this.emite({t:"tiro",id:t.id,p:n.clone(),d:i.clone()})}voaPulsos(t){this.nTick&1&&this.pulsos.reverse();for(let e=this.pulsos.length-1;e>=0;e--){let n=this.pulsos[e],i=Math.min(yt.PULSE_SPEED*t,yt.RANGE-n.dist),s=i<=1e-4,o=this.world.raySolid(n.p,n.d,i),a=o?o.distance:i,c=null;for(let l of this.ch){if(l.time===n.time||l.estado!=="ativo")continue;let h=l.pos.x-n.p.x,d=l.pos.z-n.p.z,u=Math.hypot(n.d.x,n.d.z),f;u<1e-4?f=0:f=(h*n.d.x+d*n.d.z)/(u*u),f=Math.max(0,Math.min(a,f));let p=n.p.x+n.d.x*f,x=n.p.y+n.d.y*f,m=n.p.z+n.d.z*f,g=Math.hypot(p-l.pos.x,m-l.pos.z);if(g>.38||x<l.pos.y+.05||x>l.pos.y+yt.HEIGHT+.12)continue;let _=Math.max(0,f-Math.sqrt(Math.max(0,.38*.38-g*g))/(u||1));_<=a&&(a=_,c=l)}n.p.addScaledVector(n.d,a),n.dist+=a,c?(this.dano(c,yt.DAMAGE,this.ch[n.dono]),s=!0,this.emite({t:"acerto",alvo:c.id,dono:n.dono,p:n.p.clone()})):o&&a>=o.distance-1e-4&&(s=!0,this.emite({t:"impacto",p:n.p.clone(),time:n.time})),n.dist>=yt.RANGE-.001&&(s=!0),s&&this.pulsos.splice(e,1)}}dano(t,e,n){t.prot>0||t.estado!=="ativo"||(t.hp-=e,t.ultDano=this.t,t.ultPor=n?n.id:-1,t.inter=null,n&&(n.st.acertos++,n.st.dano+=e),this.emite({t:"dano",id:t.id,por:n?n.id:-1,de:n?n.pos.clone():null}),t.hp<=0&&(t.hp=0,t.st.quedas++,t.quedas++,n&&n.st.elim++,this.soltaVitima(t),this.modo.aoCair(t,n),this.emite({t:"queda",id:t.id,por:n?n.id:-1})))}soltaVitima(t){t.carrega&&(t.carrega.estado="espera",t.carrega.com=null,t.carrega=null)}interage(t,e){let n=this.modo.alvoInteracao(t);if(t.alvoInter=n,t.cmd.interagir||(t.precisaSoltar=!1),!t.cmd.interagir||!n||t.precisaSoltar){t.inter&&(t.inter.aberto&&n&&t.cmd.interagir===!1&&!t.bot||t.inter.aberto||(t.inter=null));return}(!t.inter||t.inter.chave!==n.chave)&&(t.inter={chave:n.chave,t:0,tempo:n.tempo,prende:!!n.prende,rotulo:n.rotulo}),!t.inter.aberto&&(t.inter.t+=e,t.inter.t>=t.inter.tempo&&(this.modo.concluiInteracao(t,n)?t.inter.aberto=!0:(t.inter=null,t.precisaSoltar=!0)))}sinal(t,e,n,i){let s=i||t;this.sinais.push({de:t.id,time:t.time,ordem:e,pos:(n||s.pos).clone(),t:8}),this.emite({t:"sinal",de:t.id,ordem:e});for(let o of this.cerebros)o&&o.c.bot&&o.c.time===t.time&&o.recebeOrdem(s,e,n||s.pos)}};var nT=new Float64Array(1),eC=new Int32Array(nT.buffer);function Tf(r,t){if(t===yd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Xr||t===Pa){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===Xr)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function jh(r){let t=new Map,e=new Map,n=r.clone();return N0(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return e.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function N0(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)N0(r.children[n],t.children[n],e)}var Jh=class extends _i{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new If(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new Vf(e)}),this.register(function(e){return new Gf(e)}),this.register(function(e){return new Wf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new zf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Hf(e)}),this.register(function(e){return new kf(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Zh(e,ee.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Zh(e,ee.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new qf(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Hi.extractUrlBase(t);o=Hi.resolveURL(l,this.path)}else o=Hi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new zr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===B0){try{o[ee.KHR_BINARY_GLTF]=new Xf(t)}catch(d){i&&i(d);return}s=JSON.parse(o[ee.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qf(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case ee.KHR_MATERIALS_UNLIT:o[d]=new Cf;break;case ee.KHR_DRACO_MESH_COMPRESSION:o[d]=new $f(s,this.dracoLoader);break;case ee.KHR_TEXTURE_TRANSFORM:o[d]=new Yf;break;case ee.KHR_MESH_QUANTIZATION:o[d]=new jf;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function sT(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Oe(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var ee={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rf=class{constructor(t){this.parser=t,this.name=ee.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],l,h=new Ct(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],_n);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ks(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bs(h),l.distance=d;break;case"spot":l=new ma(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ai(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Cf=class{constructor(){this.name=ee.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(t,e,n){let i=[];t.color=new Ct(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],_n),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Le))}return Promise.all(i)}},Pf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},If=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new tt(s,s)}return Promise.all(i)}},Lf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Nf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Df=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Uf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SHEEN}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Ct(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],_n)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Le)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Of=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ff=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_VOLUME}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Ct().setRGB(s[0],s[1],s[2],_n),Promise.all(i)}},Bf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IOR}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},zf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Ct().setRGB(s[0],s[1],s[2],_n),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Le)),Promise.all(i)}},kf=class{constructor(t){this.parser=t,this.name=ee.EXT_MATERIALS_BUMP}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Hf=class{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Oe(this.parser,t,this.name)!==null?yn:null}extendMaterialParams(t,e){let n=Oe(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Vf=class{constructor(t){this.parser=t,this.name=ee.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Gf=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}},Wf=class{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}},Zh=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},qf=class{constructor(t){this.name=ee.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let p of d){let x=new Lt,m=new P,g=new nn,_=new P(1,1,1),y=new Xo(p.geometry,p.material,u);for(let T=0;T<u;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,x.compose(m,g,_));let M=null;for(let T in c)if(T==="_COLOR_0"){let b=c[T];y.instanceColor=new Ui(b.array,b.itemSize,b.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let v=y.geometry;M=new Ie,M.name=v.name;for(let S in v.attributes)M.setAttribute(S,v.attributes[S]);for(let S in v.morphAttributes)M.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let S of v.groups)M.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),y.geometry=M}let b=c[T];M.setAttribute(T,new Ui(b.array,b.itemSize,b.normalized))}Ue.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},B0="glTF",qa=12,D0={JSON:1313821514,BIN:5130562},Xf=class{constructor(t){this.name=ee.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==B0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-qa,s=new DataView(t,qa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===D0.JSON){let l=new Uint8Array(t,qa+o,a);this.content=n.decode(l)}else if(c===D0.BIN){let l=qa+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$f=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ee.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=Zf[h]||h.toLowerCase();a[d]=o[h]}for(let h in t.attributes){let d=Zf[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[t.attributes[h]],f=go[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}d(f)},a,l,_n,u)})})}},Yf=class{constructor(){this.name=ee.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},jf=class{constructor(){this.name=ee.KHR_MESH_QUANTIZATION}},Kh=class extends xi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,d=(n-e)/h,u=d*d,f=u*d,p=t*l,x=p-l,m=-2*f+3*u,g=f-u,_=1-m,y=g-u+d;for(let M=0;M!==a;M++){let T=o[x+M+a],b=o[x+M+c]*h,v=o[p+M+a],S=o[p+M]*h;s[M]=_*T+y*b+m*v+g*S}return s}},rT=new nn,Jf=class extends Kh{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return rT.fromArray(s).normalize().toArray(s),s}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},U0={9728:we,9729:je,9984:Wr,9985:_l,9986:ba,9987:yi},O0={33071:Bn,33648:yr,10497:ns},Ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oT={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ps},Af={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aT(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new dn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),r.DefaultMaterial}function Js(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ai(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function cT(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){let d=t[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let d=t[l];if(n){let u=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):r.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):r.attributes.normal;a.push(u)}if(s){let u=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function lT(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hT(r){let t,e=r.extensions&&r.extensions[ee.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+wf(e.attributes):t=r.indices+":"+wf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+wf(r.targets[n]);return t}function wf(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Kf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uT(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dT=new Lt,Qf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new sT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new Fs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Js(s,a,i),Ai(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ee.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Hi.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=Ef[i.type],a=go[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new De(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ef[i.type],l=go[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==d){let g=Math.floor(u/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,y=e.cache.get(_);y||(x=new l(a,g*f,i.count*f/h),y=new Ns(x,f/h),e.cache.add(_,y)),m=new is(y,c,u%f/h,p)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),m=new De(x,c,p);if(i.sparse!==void 0){let g=Ef.SCALAR,_=go[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new _(o[1],y,i.sparse.count*g),b=new l(o[2],M,i.sparse.count*c);a!==null&&(m=new De(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=T.length;v<S;v++){let R=T[v];if(m.setX(R,b[v*c]),c>=2&&m.setY(R,b[v*c+1]),c>=3&&m.setZ(R,b[v*c+2]),c>=4&&m.setW(R,b[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(s.samplers||{})[o.sampler]||{};return h.magFilter=U0[u.magFilter]||je,h.minFilter=U0[u.minFilter]||yi,h.wrapS=O0[u.wrapS]||ns,h.wrapT=O0[u.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==we&&h.minFilter!==je,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,p){e.parse(u,f,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let x=f;e.isImageBitmapLoader===!0&&(x=function(m){let g=new Je(m);g.needsUpdate=!0,f(g)}),e.load(Hi.resolveURL(u,s.path),x,void 0,p)})})}let d=h.then(function(u){return l===!0&&a.revokeObjectURL(c),Ai(u,o),u.userData.mimeType=o.mimeType||uT(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=d,d}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ee.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ee.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ee.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lr,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ir,vn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return dn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},c=s.extensions||{},l=[];if(c[ee.KHR_MATERIALS_UNLIT]){let d=i[ee.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,s,e))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new Ct(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],_n),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",d.baseColorTexture,Le)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=ze);let h=s.alphaMode||Af.OPAQUE;if(h===Af.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Af.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ze&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Ze&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ze){let d=s.emissiveFactor;a.emissive=new Ct().setRGB(d[0],d[1],d[2],_n)}return s.emissiveTexture!==void 0&&o!==Ze&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Le)),Promise.all(l).then(function(){let d=new o(a);return s.name&&(d.name=s.name),Ai(d,s),e.associations.set(d,{materials:t}),s.extensions&&Js(i,d,s),d})}createUniqueName(t){let e=ye.sanitizeNodeName(t||"");if(this.nodeNamesUsed.has(e)){let n=this.nodeNamesUsed.get(e)+1;return this.nodeNamesUsed.set(e,n),e+"_"+n}else return this.nodeNamesUsed.set(e,0),e}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ee.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return F0(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=hT(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[ee.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=F0(new Ie,l,e),l.mode===Xn.TRIANGLE_STRIP?u=u.then(f=>Tf(f,Pa)):l.mode===Xn.TRIANGLE_FAN&&(u=u.then(f=>Tf(f,Xr))),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?aT(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,_=l[f];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0){let y=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new Wo(x,_):new Jt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Xn.LINES)g=new $o(x,_);else if(m.mode===Xn.LINE_STRIP)g=new Ds(x,_);else if(m.mode===Xn.LINE_LOOP)g=new Yo(x,_);else if(m.mode===Xn.POINTS)g=new jo(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&lT(g,s),g.name=e.createUniqueName(s.name||"mesh_"+t),Ai(g,s),m.extensions&&Js(i,g,m),e.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)e.associations.set(d[f],{meshes:t,primitives:f});if(d.length===1)return s.extensions&&Js(i,d[0],s),d[0];let u=new en;s.extensions&&Js(i,u,s),e.associations.set(u,{meshes:t});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ye(oh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new zs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ai(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new Lt;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new qo(a,c)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let y=0,M=u.length;y<M;y++){let T=u[y],b=f[y],v=p[y],S=x[y],R=m[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let E=n._createAnimationTracks(T,b,v,S,R);if(E)for(let C=0;C<E.length;C++)g.push(E[C])}let _=new Os(s,void 0,g);return Ai(_,i),_})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,dT)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new P().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Cr:l.length>1?h=new en:l.length===1?h=l[0]:h=new Ue,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=o),Ai(h,s),s.extensions&&Js(n,h,s),s.matrix!==void 0){let d=new Lt;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new en;n.name&&(s.name=i.createUniqueName(n.name)),Ai(s,n),n.extensions&&Js(e,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?s.add(jh(u)):s.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof vn||u instanceof Je)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}gs[s.path]===gs.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(a);let h;switch(gs[s.path]){case gs.weights:h=Bi;break;case gs.rotation:h=zi;break;case gs.translation:case gs.scale:h=rs;break;default:n.itemSize===1?h=Bi:h=rs;break}let d=i.interpolation!==void 0?oT[i.interpolation]:Is,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+gs[s.path],e.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Kf(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof zi?Jf:Kh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fT(r,t,e){let n=t.attributes,i=new me;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=Kf(go[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new P,c=new P;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let u=e.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=Kf(go[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function F0(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Zf[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return te.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${te.workingColorSpace}" not supported.`),Ai(r,t),fT(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?cT(r,t.targets,e):r})}var Xa=new P,lC=new nn,z0=(r,t,e)=>{let n=t-r;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return r+n*e};function $a(r,t="#ffffff",e="rgba(8,16,32,.72)",n=44){let i=document.createElement("canvas"),s=i.getContext("2d");s.font=`800 ${n}px system-ui,sans-serif`;let o=Math.ceil(s.measureText(r).width)+36;i.width=o,i.height=n+26,s.font=`800 ${n}px system-ui,sans-serif`,s.fillStyle=e,s.beginPath(),s.roundRect(0,0,o,i.height,16),s.fill(),s.fillStyle=t,s.textBaseline="middle",s.fillText(r,18,i.height/2+2);let a=new Nr(i);a.colorSpace=Le;let c=new Go(new Rr({map:a,depthTest:!1,transparent:!0}));return c.scale.set(o/150,i.height/150,1),c.renderOrder=20,c}var Qh=class{constructor(t,e="media"){this.r=new dh({canvas:t,antialias:e!=="baixa",powerPreference:"high-performance"}),this.r.outputColorSpace=Le,this.r.toneMapping=ya,this.r.toneMappingExposure=1.3,this.cena=new Vo,this.cam=new Ye(74,1,.06,260),this.cena.add(this.cam),this.qualidade=e,this.fx=[],this.pulsos=new Map,this.bonecos=[],this.marcas=[],this.relogio=0,this.redimensiona()}redimensiona(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,{baixa:1,media:1.5,alta:2}[this.qualidade]||1.5);this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=(this.fovBase||74)+(t/e<1.5?6:-2),this.cam.updateProjectionMatrix()}async carrega(t,e=()=>{}){let n=new Jh,i=t.def;this.cena.background=new Ct(i.ceu),this.cena.fog=new Ho(i.neblina[0],i.neblina[1],i.neblina[2]),this.cena.add(new fa(15134719,9075302,2.3));let s=new ks(16773336,1.7);s.position.set(30,50,18),this.cena.add(s),this.cena.add(new ga(16777215,.35));let[o,a]=await Promise.all([n.loadAsync(i.arquivos.glb,l=>e(l.loaded/(l.total||26e5))),n.loadAsync("assets/agente.glb?v="+ls)]);o.scene.traverse(l=>{if(l.isMesh){l.frustumCulled=!0;let h=l.material;h&&h.transparent&&(h.depthWrite=!1),this.qualidade==="baixa"&&h&&(h.envMapIntensity=0)}}),this.cena.add(o.scene),this.mapaObj=o.scene;for(let l of i.props||[]){let h=new Jt(new pi(...l.tam),new dn({color:l.cor,roughness:.8}));h.position.set(...l.pos),this.cena.add(h)}this.agente=a;let c=new Fs;[this.texRoupa,this.texEquipe]=await Promise.all([c.loadAsync("assets/agente-tatico.webp?v="+ls),c.loadAsync("assets/agente-equipe.webp?v="+ls)])}criaBoneco(t,e=1,n=!0){let i=jh(this.agente.scene),s=new Ct(t),o=n?this.roupa(t):null;i.traverse(d=>{(d.isMesh||d.isSkinnedMesh)&&(d.material=d.material.clone(),o?(d.material.map=o,d.material.emissiveMap=null,d.material.color=new Ct(16777215).lerp(s,.06),d.material.emissive=s.clone(),d.material.emissiveIntensity=0,d.material.userData={ei:0,pisca:.14},d.material.roughness=.82,d.material.needsUpdate=!0):(d.material.color=new Ct(16777215).lerp(s,.45),d.material.emissive=s.clone().multiplyScalar(.07),d.material.roughness=.7),d.material.metalness=.05,d.frustumCulled=!1)}),n&&this.equipa(i,t),i.scale.setScalar(e);let a=new _a(i),c={};for(let d of this.agente.animations)c[d.name]=a.clipAction(d);c.Running.play(),c.Walking.play(),c.Running.weight=0,c.Walking.weight=1,c.Lie_Down_Hands_Spread&&(c.Lie_Down_Hands_Spread.setLoop(nh),c.Lie_Down_Hands_Spread.clampWhenFinished=!0);let l=new en,h=new en;return i.rotation.y=Math.PI,h.add(i),l.add(h),this.cena.add(l),{grupo:l,pivo:h,obj:i,mixer:a,acts:c,deitado:!1,yaw:0}}roupa(t){if(this.roupas=this.roupas||{},this.roupas[t])return this.roupas[t];let e=this.texRoupa.image,n=this.texEquipe.image,i=e.width,s=document.createElement("canvas");s.width=s.height=i;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,i,i);let a=o.getImageData(0,0,i,i).data;o.drawImage(e,0,0);let c=o.getImageData(0,0,i,i),l=c.data,h=new Ct(t),d=h.r*255,u=h.g*255,f=h.b*255;for(let x=0;x<l.length;x+=4){let m=a[x]/255;if(m<.04)continue;let g=(l[x]*.3+l[x+1]*.59+l[x+2]*.11)/153;l[x]=l[x]*(1-m)+Math.min(255,d*g)*m,l[x+1]=l[x+1]*(1-m)+Math.min(255,u*g)*m,l[x+2]=l[x+2]*(1-m)+Math.min(255,f*g)*m}o.putImageData(c,0,0);let p=new Nr(s);return p.flipY=!1,p.colorSpace=Le,p.anisotropy=4,this.roupas[t]=p}equipa(t,e){t.updateMatrixWorld(!0);let n=c=>t.getObjectByName("mixamorig"+c)||t.getObjectByName("mixamorig:"+c),i=this.matEquip||(this.matEquip={esc:new dn({color:2501427,roughness:.78,metalness:.12}),lona:new dn({color:3817784,roughness:.9,metalness:.02}),preto:new dn({color:1382171,roughness:.55,metalness:.25}),visor:new dn({color:791328,roughness:.12,metalness:.85})}),s=new dn({color:new Ct(e).multiplyScalar(.4),emissive:e,emissiveIntensity:.06,roughness:.6});s.userData={ei:.06,pisca:1.2};for(let c in i)i[c].userData={ei:-1};let o=this.geoEquip||(this.geoEquip={casco:new Hn(.129,22,12,0,Math.PI*2,0,Math.PI*.57),aro:new Vn(.127,.0125,8,28),cx:new pi(1,1,1),esf:new Hn(1,14,10),cil:new mi(1,1,1,10)}),a=(c,l,h,d,u,f)=>{let p=n(c);if(!p)return null;let x=new Jt(l,h);return x.position.set(d[0],d[1],d[2]),x.scale.set(u[0],u[1],u[2]),f&&x.rotation.set(f[0],f[1],f[2]),x.castShadow=!1,t.add(x),x.updateMatrixWorld(!0),p.attach(x),x};a("Head",o.casco,i.esc,[.003,1.64,-.018],[.95,.98,1.1],[-.12,0,0]),a("Head",o.aro,s,[.003,1.635,-.018],[.955,1.105,1.6],[Math.PI/2-.12,0,0]),a("Head",o.cx,i.esc,[.106,1.585,-.03],[.028,.075,.085]),a("Head",o.cx,i.esc,[-.1,1.585,-.03],[.028,.075,.085]),a("Head",o.cx,i.visor,[.003,1.705,.092],[.14,.038,.03],[-.62,0,0]),a("Head",o.cx,i.preto,[.003,1.69,.075],[.19,.012,.05],[-.62,0,0]),a("Spine2",o.cx,i.esc,[.003,1.235,.098],[.285,.235,.05],[.1,0,0]),a("Spine2",o.cx,s,[.003,1.275,.126],[.15,.075,.012],[.1,0,0]),a("Spine2",o.cx,i.esc,[.003,1.22,-.15],[.275,.27,.05],[-.06,0,0]),a("Spine2",o.cx,s,[.003,1.285,-.178],[.16,.06,.012],[-.06,0,0]),a("Spine2",o.cx,i.lona,[.085,1.2,-.2],[.1,.16,.065]),a("Spine2",o.cil,i.preto,[.118,1.36,-.21],[.005,.2,.005]);for(let c of[-.092,.003,.098])a("Spine",o.cx,i.lona,[c,1.085,.118],[.078,.105,.05],[.05,0,0]),a("Spine",o.cx,i.preto,[c,1.128,.122],[.08,.022,.054],[.05,0,0]);a("Spine",o.cx,i.preto,[.003,.93,0],[.345,.05,.25]),a("LeftArm",o.esf,s,[.205,1.34,-.05],[.076,.048,.082],[0,0,-.35]),a("RightArm",o.esf,s,[-.2,1.34,-.05],[.076,.048,.082],[0,0,.35]),a("LeftLeg",o.esf,i.preto,[.128,.508,.038],[.05,.064,.03]),a("RightLeg",o.esf,i.preto,[-.121,.512,.038],[.05,.064,.03]),a("RightUpLeg",o.cx,i.preto,[-.185,.69,.01],[.04,.15,.085]),a("RightUpLeg",o.cx,i.preto,[-.1,.735,0],[.19,.022,.17])}lancador(t,e=!1){let n=new en,i=b=>new dn(b),s=i({color:1778484,metalness:.88,roughness:.28}),o=i({color:3424604,metalness:.8,roughness:.35}),a=i({color:14726482,metalness:.95,roughness:.22}),c=i({color:2759700,metalness:.1,roughness:.85}),l=i({color:t,emissive:t,emissiveIntensity:2.2,roughness:.3}),h=i({color:t,emissive:t,emissiveIntensity:.8,roughness:.12,metalness:.1}),d=b=>(b.rotation.x=-Math.PI/2,b),u=(b,v)=>new tt(b,v),f=d(new Jt(new ca([u(0,-.15),u(.03,-.15),u(.041,-.135),u(.043,-.06),u(.05,-.045),u(.052,.03),u(.044,.05),u(.031,.07),u(.029,.17),u(.036,.185),u(.038,.215),u(.03,.225),u(.022,.2),u(0,.2)],28),s));n.add(f);for(let[b,v]of[[.05,.0445],[0,.0535],[-.025,.0535]]){let S=new Jt(new Vn(v,.0045,8,28),a);S.position.z=b,n.add(S)}for(let b of[-.1,-.13,-.16]){let v=new Jt(new Vn(.0305,.003,6,24),o);v.position.z=b,n.add(v)}let p=new Jt(new Vn(.036,.0075,10,26),a);p.position.z=-.218,n.add(p);for(let b=0;b<3;b++){let v=Math.PI/2+b*Math.PI*2/3,S=new Jt(new Dr(.0085,.05,8),a);S.position.set(Math.cos(v)*.036,Math.sin(v)*.036,-.243),S.rotation.x=-Math.PI/2,n.add(S)}let x=new Jt(new Hn(.02,16,12),l);x.position.z=-.205,n.add(x);let m=new Jt(new Hn(.03,20,14),h);m.position.set(0,.052,.012),n.add(m);let g=new Jt(new Vn(.031,.005,8,24),a);g.position.copy(m.position),g.rotation.x=Math.PI/2,n.add(g);for(let b of[-1,1]){let v=new Jt(new Dr(.007,.05,6),a);v.position.set(b*.027,.07,.03),v.rotation.set(.9,0,-b*.45),n.add(v)}let _=[];for(let b=0;b<3;b++){let v=new Jt(new Br(.012),l.clone());v.scale.set(.8,1.15,1.5),v.position.set(0,.05,.062+b*.034),n.add(v),_.push(v);let S=new Jt(new pi(.02,.006,.026),a);S.position.set(0,.042,.062+b*.034),n.add(S)}for(let b of[-1,1]){let v=new Or;v.moveTo(0,0),v.lineTo(.08,.004),v.lineTo(.115,.034),v.lineTo(.065,.022),v.lineTo(.015,.024),v.closePath();let S=new Jt(new aa(v,{depth:.004,bevelEnabled:!1}),a);S.rotation.y=Math.PI/2,S.position.set(b*.05-.002,-.012,-.03),S.rotation.z=b*.5,n.add(S)}let y=new Jt(new mi(.021,.025,.13,12),c);y.position.set(0,-.1,.09),y.rotation.x=.32,y.scale.x=.8,n.add(y);for(let b of[-.07,-.1,-.13]){let v=new Jt(new Vn(.022,.0028,6,14),a);v.position.set(0,b,.09+(b+.1)*-.33),v.rotation.x=Math.PI/2+.32,v.scale.x=.8,n.add(v)}let M=new Jt(new Hn(.026,12,10),a);M.position.set(0,-.165,.112),M.scale.set(.8,.7,1),n.add(M);let T=new Jt(new Vn(.034,.0045,8,18,Math.PI),a);return T.position.set(0,-.048,.035),T.rotation.set(Math.PI,Math.PI/2,0),n.add(T),e&&n.scale.setScalar(.9),{g:n,nucleo:x,cargas:_,boca:p,orbe:m}}preparaPartida(t){this.limpaPartida(),this.m=t;let e=t.humano;if(this.bonecos=t.ch.map(n=>{let i=t.equipes[n.time],s=this.criaBoneco(i.cor);s.c=n,s.arma=this.lancador(i.cor,!0);let o=s.obj.getObjectByName("mixamorigRightHand")||s.obj.getObjectByName("mixamorig:RightHand");return s.pivo.add(s.arma.g),s.arma.g.position.set(.2,1.14,-.32),e&&n.time===e.time&&n!==e&&(s.nome=$a(n.nome,i.cor),s.nome.scale.multiplyScalar(.45),s.nome.position.y=1.98,s.grupo.add(s.nome)),n===e&&(s.grupo.visible=!1),s}),e){let n=t.equipes[e.time];this.vm=this.lancador(n.cor),this.vm.cor=new Ct(n.cor),this.vm.g.position.set(.25,-.2,-.4),this.vm.g.rotation.y=.24,this.vm.base=this.vm.g.position.clone(),this.vm.recuo=0,this.cam.add(this.vm.g);let i=new Bs(n.cor,.5,2);i.position.set(.2,-.1,-.5),this.cam.add(i),this.vmLuz=i}this.objetosDeMissao()}limpaPartida(){for(let t of this.bonecos)this.cena.remove(t.grupo);this.bonecos=[];for(let t of this.marcas)this.cena.remove(t.obj||t);this.marcas=[];for(let t of this.pulsos.values())this.cena.remove(t);this.pulsos.clear();for(let t of this.fx)this.cena.remove(t.o);this.fx=[],this.vm&&(this.cam.remove(this.vm.g),this.vm=null),this.vmLuz&&(this.cam.remove(this.vmLuz),this.vmLuz=null),this.vit=[]}coluna(t,e=7,n=.5){let i=new en,s=new Jt(new mi(n,n,e,20,1,!0),new Ze({color:t,transparent:!0,opacity:.22,blending:Vi,side:ze,depthWrite:!1}));s.position.y=e/2,i.add(s);let o=new Jt(new ha(n*1.4,n*1.9,32),new Ze({color:t,transparent:!0,opacity:.8,side:ze,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.06,i.add(o),i.userData={col:s,aro:o},i}objetosDeMissao(){let t=this.m,e=t.mapa,n=i=>(this.cena.add(i),this.marcas.push(i),i);if(t.o.modo==="dominio"&&(this.setorObj=e.setores.map(i=>{let s=this.coluna(13620962,5,.42);s.position.copy(i.pos);let o=$a(i.nome,"#ffffff");return o.scale.multiplyScalar(.8),o.position.y=2.7,s.add(o),s.userData.rot=o,n(s)})),t.o.modo==="zero"){this.baseObj=new Map;for(let i of t.modo.bases){let s=e.zero[i],o=new en;o.position.copy(s.pos);let a=new Jt(new mi(.34,.42,.5,18),new dn({color:1780287,metalness:.6,roughness:.4}));a.position.y=.25,o.add(a);let c=new Jt(new Br(.3,0),new Ze({color:6743807,transparent:!0,opacity:.55,wireframe:!1,blending:Vi,depthWrite:!1}));c.position.y=1.05,o.add(c);let l=new Jt(new Vn(.46,.025,8,32),new Ze({color:6743807,transparent:!0,opacity:.8}));l.position.y=1.05,l.rotation.x=Math.PI/2,o.add(l);let h=$a(s.nome,"#bff3ff");h.scale.multiplyScalar(.6),h.position.y=1.75,o.add(h),o.userData={holo:c,anel:l,r:h},n(o),this.baseObj.set(i,o)}}(t.o.modo==="zero"||t.o.modo==="resgate")&&(this.portalObj=e.portais.map((i,s)=>{if(t.o.modo==="resgate"&&s!==0)return null;let o=this.coluna(5829274,4.5,1.5);o.position.copy(i.pos);let a=$a(t.o.modo==="zero"?"SA\xCDDA":"EXTRA\xC7\xC3O","#b6ffd6");return a.position.y=2.6,o.add(a),n(o)})),t.o.modo==="resgate"&&this.criaVitimas()}criaVitimas(){let t=this.m;for(let i of this.vit||[])this.cena.remove(i.b.grupo);let e={autonoma:"#7dffa8",assustada:"#ffd65a",transporte:"#ff7a7a"},n={autonoma:"Acompanha",assustada:"Assustada",transporte:"Precisa de transporte"};this.vit=t.modo.v.map(i=>{let s=this.criaBoneco("#e9e2d0",.96,!1),o=$a(n[i.tipo],e[i.tipo]);return o.position.y=2.05,s.grupo.add(o),s.r=o,s.grupo.visible=!1,{v:i,b:s}})}efeito(t,e,n=.5,i=.28){let s=new Jt(new Hn(.2,12,8),new Ze({color:e,transparent:!0,opacity:.9,blending:Vi,depthWrite:!1}));s.position.copy(t),this.cena.add(s),this.fx.push({o:s,t:0,dur:i,tam:n})}desenha(t,e){let n=this.m;if(this.relogio+=t,!n){this.r.render(this.cena,this.cam);return}let i=n.humano,s=a=>n.equipes[a].cor;for(let a of this.bonecos){let c=a.c,l=c.estado==="ativo"||c.estado==="caido",h=c===i&&e.primeira;if(a.grupo.visible=l&&!h,!a.grupo.visible)continue;a.grupo.position.lerp(c.pos,Math.min(1,t*18)),a.grupo.position.distanceToSquared(c.pos)>9&&a.grupo.position.copy(c.pos),a.yaw=z0(a.yaw,c.yaw,Math.min(1,t*12)),a.pivo.rotation.y=a.yaw,a.arma.g.visible=c.estado==="ativo"&&!(c.carrega&&c.carrega.tipo==="transporte"),a.arma.g.rotation.x=c.pitch;let d=Math.hypot(c.vel.x,c.vel.z),u=c.estado==="caido";if(u!==a.deitado){a.deitado=u;let f=a.acts.Lie_Down_Hands_Spread;f&&(u?(f.reset().play(),f.weight=1,a.acts.Running.weight=0,a.acts.Walking.weight=0):f.stop())}if(!u){let f=Math.min(1,d/yt.SPEED);a.acts.Running.weight=f,a.acts.Walking.weight=1-f,a.acts.Walking.timeScale=d<.2?.02:1,a.acts.Running.timeScale=1.05}a.mixer.update(t),a.obj.traverse(f=>{if(f.isMesh&&f.material.emissive){let p=c.prot>0?.6+.4*Math.sin(this.relogio*18):0,x=f.material.userData;x.ei===void 0?f.material.emissiveIntensity=1+p*4:x.ei>=0&&(f.material.emissiveIntensity=x.ei+p*x.pisca)}}),a.nome&&(a.nome.visible=(c.estado==="ativo"||u)&&this.cam.position.distanceToSquared(a.grupo.position)>6)}for(let{v:a,b:c}of this.vit||[]){let l=a.estado!=="extraida"&&(a.vista||i&&i.time!==n.modo.resgate()||!i);if(c.grupo.visible=l,!l)continue;c.grupo.position.lerp(a.pos,Math.min(1,t*14)),c.pivo.rotation.y=z0(c.pivo.rotation.y,a.yaw,Math.min(1,t*10));let h=a.estado==="carregada";c.obj.position.y=h?.95:0,c.obj.rotation.x=h?-1.2:0,c.acts.Walking.timeScale=a.vel>.5?1.3:.02,c.acts.Walking.weight=1,c.acts.Running.weight=0,c.mixer.update(t),c.r.visible=a.estado==="espera"}let o=new Set;for(let a of n.pulsos){o.add(a.id);let c=this.pulsos.get(a.id);if(!c){c=new en;let l=s(a.time),h=new Jt(new Hn(.1,12,8),new Ze({color:l})),d=new Jt(new mi(.02,.085,.9,8,1,!0),new Ze({color:l,transparent:!0,opacity:.55,blending:Vi,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.z=.5,c.add(h,d);let u=new Jt(new Hn(.22,10,8),new Ze({color:l,transparent:!0,opacity:.28,blending:Vi,depthWrite:!1}));c.add(u),this.cena.add(c),this.pulsos.set(a.id,c)}c.position.copy(a.p),Xa.copy(a.p).add(a.d),c.lookAt(Xa)}for(let[a,c]of this.pulsos)o.has(a)||(this.cena.remove(c),this.pulsos.delete(a));for(let a=this.fx.length-1;a>=0;a--){let c=this.fx[a];c.t+=t;let l=c.t/c.dur;c.o.scale.setScalar(1+l*c.tam*6),c.o.material.opacity=.9*(1-l),l>=1&&(this.cena.remove(c.o),this.fx.splice(a,1))}if(n.o.modo==="dominio"&&this.setorObj&&n.modo.s.forEach((a,c)=>{let l=this.setorObj[c],h=a.dono<0?13620962:new Ct(s(a.dono)).getHex();l.userData.col.material.color.setHex(h),l.userData.aro.material.color.setHex(a.disputa?16777215:a.de>=0?new Ct(s(a.de)).getHex():h),l.userData.col.material.opacity=.16+(a.dono>=0?.14:0)+(a.disputa?.12*Math.sin(this.relogio*10):0),l.userData.aro.scale.setScalar(1+(a.prog>0?a.prog:a.neut)*1.6);let d=this.cam.position.distanceTo(l.position);l.userData.rot.visible=d<16&&!(i&&i.setor===c)&&Math.abs(this.cam.position.y-l.position.y-1.5)<2.5}),n.o.modo==="zero"&&this.baseObj){let a=n.modo,c=i?i.time:-1;for(let[l,h]of this.baseObj){h.userData.holo.rotation.y+=t*1.4,h.userData.anel.rotation.z+=t*.8;let d=a.nucleo===l,u=d&&(c===a.ativa()||a.achado||c<0),f=a.vistas.has(l)&&!d&&c!==a.ativa(),p=u?16730685:f?5661562:6743807;h.userData.holo.material.color.setHex(p),h.userData.anel.material.color.setHex(p),h.userData.holo.scale.setScalar(u?1.25+.2*Math.sin(this.relogio*8):f?.6:1),h.userData.r.visible=this.cam.position.distanceToSquared(h.position)>12}}for(let a of this.portalObj||[])a&&(a.userData.aro.rotation.z+=t);if(e.primeira&&i)i&&this.cam.position.set(i.pos.x,i.pos.y+yt.EYE+e.balanco,i.pos.z),this.cam.rotation.set(0,0,0),this.cam.rotation.order="YXZ",this.cam.rotation.y=i.cmd.yaw,this.cam.rotation.x=i.cmd.pitch;else if(e.alvo){let a=e.alvo,c=n.direcao(a.yaw,0,Xa),l=new P(a.pos.x,a.pos.y+1.7,a.pos.z),h=new P(-c.x,.28,-c.z).normalize(),d=n.world.raySolid(l,h,3.4),u=d?Math.max(.5,d.distance-.25):3.2;this.cam.rotation.order="XYZ",this.cam.position.copy(l).addScaledVector(h,u),this.cam.lookAt(a.pos.x+c.x*2,a.pos.y+1.2,a.pos.z+c.z*2)}else e.livre&&(this.cam.position.copy(e.livre.pos),this.cam.lookAt(e.livre.olha));if(this.vm){let a=e.primeira&&i.estado==="ativo"&&!(i.carrega&&i.carrega.tipo==="transporte");this.vm.g.visible=a&&!this.semArma,this.vmLuz.visible=a,this.vm.recuo=Math.max(0,this.vm.recuo-t*5);let c=Math.hypot(i.vel.x,i.vel.z)/yt.SPEED;this.vm.g.position.set(this.vm.base.x+Math.sin(this.relogio*9)*.006*c,this.vm.base.y+Math.abs(Math.cos(this.relogio*9))*.008*c-this.vm.recuo*.02,this.vm.base.z+this.vm.recuo*.09),this.vm.g.rotation.x=this.vm.recuo*.25+.03,this.vm.nucleo.scale.setScalar(1+.12*Math.sin(this.relogio*6)),this.vm.orbe.material.emissiveIntensity=.75+.25*Math.sin(this.relogio*3)+this.vm.recuo*2.5,this.vm.orbe.rotation.y+=t*1.5,this.vm.cargas.forEach((l,h)=>{l.material.emissiveIntensity=h<i.cargas?1:.05,h<i.cargas?l.material.color.copy(this.vm.cor):l.material.color.setHex(2236962)})}this.r.render(this.cena,this.cam)}aoEvento(t){let e=this.m;if(e){if(t.t==="tiro"&&e.humano&&t.id===e.humano.id&&this.vm&&(this.vm.recuo=1),t.t==="impacto"&&this.efeito(t.p,e.equipes[t.time].cor,.35),t.t==="acerto"&&this.efeito(t.p,16777215,.5),t.t==="queda"){let n=e.ch[t.id];this.efeito(Xa.set(n.pos.x,n.pos.y+1,n.pos.z).clone(),e.equipes[n.time].cor,1.2,.5)}if(t.t==="rodada"&&e.o.modo==="resgate"&&this.criaVitimas(),t.t==="captura"){let n=e.mapa.setores[t.setor];this.efeito(Xa.set(n.pos.x,n.pos.y+1,n.pos.z).clone(),e.equipes[t.time].cor,2,.7)}}}};var $n={joy:{nome:"Direcional de andar",el:"#joy",t:124},pad:{nome:"Direcional de girar",el:"#pad",t:124},tiro:{nome:"Atirar",el:"#b-tiro",t:72,ang:186,folga:6},mapa:{nome:"Mapa",el:"#b-mapa",t:46,ang:42},interagir:{nome:"Interagir",el:"#b-inter",t:46,ang:90},sinal:{nome:"Sinal",el:"#b-sinal",t:46,ang:138},esquiva:{nome:"Esquiva",el:"#b-esq",t:46,ang:234}},ep=()=>({v:5,modo:"lado",sens:1,sg:1,zm:.2,bs:1,bo:.9,b:{},canhoto:!1,flutua:!0,invY:!1,nivela:!0,legenda:"completa",assist:!0,miraT:1,miraO:.9,miraCor:"#ffffff",miraPonto:!0,cargas:!0,mapaO:.82,mapaT:1,mapaReto:!1,mapaNomes:!0,mapaToque:!1,painel:!0,feed:!0,arma:!0,fov:74,calmo:!1,contraste:!1,qualidade:"media",volume:.8,mudo:!1,vibra:!0}),Ya=null;function pT(){Ya||(Ya=document.createElement("div"),Ya.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)",document.body.appendChild(Ya));let r=getComputedStyle(Ya);return{t:parseFloat(r.paddingTop)||0,r:parseFloat(r.paddingRight)||0,b:parseFloat(r.paddingBottom)||0,l:parseFloat(r.paddingLeft)||0}}var tu=(r,t,e)=>Math.max(t,Math.min(e,r));function tp(r,t,e=innerHeight){let n=$n[r],i=t.b&&t.b[r]||{},s=tu(e/390,.8,1.1);return Math.max(r==="joy"||r==="pad"?92:44,n.t*s*(t.bs||1)*(i.e||1))}function xs(r,t,e=innerWidth,n=innerHeight){let i=$n[r],s=t.b&&t.b[r]||{},o=pT(),a=tu(n/390,.8,1.1),c=tp(r,t,n),l,h;if(s.x!=null&&s.y!=null)l=s.x*e,h=s.y*n;else{let d=tp("pad",t,n),u=tp("mapa",t,n),f=d/2+21*a+u/2,p=e-o.r-Math.max(104*a,f*.743+u/2+3),x=n-o.b-Math.max(110*a,f*.809+u/2+3);if(r==="joy")l=o.l+Math.max(104*a,c/2+42*a),h=x;else if(r==="pad")l=p,h=x;else{let m=i.ang*Math.PI/180,g=f+(i.folga||0)*a+(r==="tiro"?(c-u)/4:0);l=p+Math.cos(m)*g,h=x-Math.sin(m)*g}t.canhoto&&(l=e-l)}return[tu(l,c/2+2,e-c/2-2),tu(h,c/2+2,n-c/2-2),c]}var mT=(r,t)=>{let e=t.b&&t.b[r]||{};return e.o!=null?e.o:t.bo??.9};function Yn(r){for(let t in $n){let e=document.querySelector($n[t].el);if(!e)continue;let[n,i,s]=xs(t,r);e.style.width=e.style.height=s+"px",e.style.left=n-s/2+"px",e.style.top=i-s/2+"px",e.style.setProperty("--o",mT(t,r)),e.style.setProperty("--t",s+"px"),e.classList.toggle("alto",i<innerHeight-96)}}function k0(r){let t=document.documentElement.style,e=document.body.classList;t.setProperty("--mt",r.miraT),t.setProperty("--mo",r.miraO),t.setProperty("--mc",r.miraCor),t.setProperty("--po",r.mapaO),t.setProperty("--pt",r.mapaT),e.toggle("canhoto",!!r.canhoto),e.toggle("leg-completa",r.legenda==="completa"),e.toggle("leg-graus",r.legenda==="graus"),e.toggle("sem-ponto",!r.miraPonto),e.toggle("sem-cargas",!r.cargas),e.toggle("sem-painel",!r.painel),e.toggle("sem-feed",!r.feed),e.toggle("calmo",!!r.calmo),e.toggle("contraste",!!r.contraste),e.toggle("planta-reta",!!r.mapaReto)}var eu=class{constructor(t,e){this.el=t,this.a=e,this.mx=0,this.mz=0,this.yaw=0,this.pitch=0,this.tiro=!1,this.esquiva=!1,this.interagir=!1,this.mapa=!1,this.teclas=new Set,this.ativo=!1,this.toque=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,this.dedos=new Map,this.joy=null,this.aoSinal=()=>{},this.aoPausa=()=>{},this.aoTela=()=>{},this.aoAjustes=()=>{},this.giro=0,this.px=this.py=0,this.snapOk=!0,this.semOlhar=0,this.editando=!1,this.joyEl=document.getElementById("joy"),this.joyP=document.getElementById("joy-p"),this.padEl=document.getElementById("pad"),this.padP=document.getElementById("pad-p");let n={passive:!1};t.addEventListener("pointerdown",i=>this.baixo(i),n),addEventListener("pointermove",i=>this.move(i),n),addEventListener("pointerup",i=>this.cima(i),n),addEventListener("pointercancel",i=>this.cima(i),n),addEventListener("keydown",i=>this.tecla(i,!0)),addEventListener("keyup",i=>this.tecla(i,!1)),addEventListener("blur",()=>this.solta()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.solta(),this.aoPausa(!0))}),addEventListener("orientationchange",()=>this.solta()),document.addEventListener("pointerlockchange",()=>{this.travado=document.pointerLockElement===t,this.travado||(this.tiro=!1)}),addEventListener("mousemove",i=>{this.travado&&this.ativo&&this.olha(i.movementX,i.movementY,.0023)}),t.addEventListener("contextmenu",i=>i.preventDefault());for(let i of document.querySelectorAll("[data-btn]"))this.botao(i);this.padEl.addEventListener("pointerdown",i=>{if(this.editando||(i.preventDefault(),i.stopPropagation(),!this.ativo||this.pad))return;let s=this.padEl.getBoundingClientRect();this.pad={id:i.pointerId,x:s.left+s.width/2,y:s.top+s.height/2,R:s.width*.4},this.dedos.set(i.pointerId,{tipo:"pad"}),this.padEl.classList.add("on"),this.padEl.setPointerCapture&&this.padEl.setPointerCapture(i.pointerId),this.movePad(i)},n)}solta(){this.teclas.clear(),this.dedos.clear(),this.joy=null,this.pad=null,this.jx=this.jy=0,this.px=this.py=0,this.snapOk=!0,this.mx=this.mz=0,this.tiro=!1,this.interagir=!1,this.a.mapaToque||(this.mapa=!1),this.repousa();for(let t of document.querySelectorAll("[data-btn].on"))t.classList.remove("on")}repousa(){let t=this.joyEl;t.hidden=!this.toque,this.padEl.hidden=!this.toque,Yn(this.a),this.joyP.style.transform="translate(-50%,-50%)",this.padP.style.transform="translate(-50%,-50%)",t.classList.remove("on"),this.padEl.classList.remove("on")}movePad(t){let e=this.pad,n=t.clientX-e.x,i=t.clientY-e.y,s=Math.hypot(n,i);s>e.R&&(n*=e.R/s,i*=e.R/s),this.px=n/e.R,this.py=i/e.R,this.padP.style.transform=`translate(calc(-50% + ${n}px),calc(-50% + ${i}px))`}olha(t,e,n){let i=n*(this.a.sens||1);this.yaw-=t*i,this.pitch=Math.max(-1.25,Math.min(1.25,this.pitch-e*i*(this.a.invY?-1:1))),this.semOlhar=0}botao(t){let e=t.dataset.btn,n={passive:!1};t.addEventListener("pointerdown",i=>{this.editando||(i.preventDefault(),i.stopPropagation(),!(!this.ativo&&!["pausa","tela","ajustes"].includes(e))&&(t.classList.add("on"),t.setPointerCapture&&t.setPointerCapture(i.pointerId),this.dedos.set(i.pointerId,{tipo:"btn",nome:e,x:i.clientX,y:i.clientY}),e==="tiro"&&(this.tiro=!0),e==="esquiva"&&(this.esquiva=!0),e==="interagir"&&(this.interagir=!0),e==="mapa"&&(this.mapa=this.a.mapaToque?!this.mapa:!0),e==="sinal"&&this.aoSinal(),e==="pausa"&&this.aoPausa(),e==="tela"&&this.aoTela(),e==="ajustes"&&this.aoAjustes()))},n)}baixo(t){if(!this.ativo||this.editando)return;if(t.preventDefault(),t.pointerType==="mouse"){if(!this.travado){this.el.requestPointerLock&&this.el.requestPointerLock();return}t.button===0&&(this.tiro=!0);return}if(t.clientX<innerWidth*.45!=!!this.a.canhoto&&!this.joy){let[n,i,s]=xs("joy",this.a),o=this.a.flutua!==!1,a=o?t.clientX:n,c=o?t.clientY:i;this.joy={id:t.pointerId,x:a,y:c,R:s*.45},this.dedos.set(t.pointerId,{tipo:"joy"}),this.joyEl.hidden=!1,this.joyEl.classList.add("on"),this.joyEl.style.left=a-s/2+"px",this.joyEl.style.top=c-s/2+"px",this.joyP.style.transform="translate(-50%,-50%)",o||this.move(t)}else this.dedos.set(t.pointerId,{tipo:"olhar",x:t.clientX,y:t.clientY})}move(t){let e=this.dedos.get(t.pointerId);if(e)if(this.ativo&&t.preventDefault(),e.tipo==="pad")this.movePad(t);else if(e.tipo==="joy"){let n=this.joy.R||56,i=t.clientX-this.joy.x,s=t.clientY-this.joy.y,o=Math.hypot(i,s);o>n&&(i*=n/o,s*=n/o),this.jx=i/n,this.jy=s/n,this.joyP.style.transform=`translate(calc(-50% + ${i}px),calc(-50% + ${s}px))`}else(e.tipo==="olhar"||e.tipo==="btn"&&e.nome==="tiro")&&(this.olha(t.clientX-e.x,t.clientY-e.y,.0058),e.x=t.clientX,e.y=t.clientY)}cima(t){t.pointerType==="mouse"&&t.button===0&&(this.tiro=!1);let e=this.dedos.get(t.pointerId);if(e&&(this.dedos.delete(t.pointerId),e.tipo==="joy"&&(this.joy=null,this.jx=this.jy=0,this.repousa()),e.tipo==="pad"&&(this.pad=null,this.px=this.py=0,this.snapOk=!0,this.padP.style.transform="translate(-50%,-50%)",this.padEl.classList.remove("on")),e.tipo==="btn")){let n=document.querySelector(`[data-btn="${e.nome}"]`);n&&n.classList.remove("on"),e.nome==="tiro"&&(this.tiro=!1),e.nome==="interagir"&&(this.interagir=!1),e.nome==="mapa"&&!this.a.mapaToque&&(this.mapa=!1)}}tecla(t,e){let n=t.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(n)&&this.ativo&&t.preventDefault(),e){if(t.repeat||(this.teclas.add(n),(n==="p"||n==="escape")&&this.aoPausa(),n==="f"&&this.aoTela(),!this.ativo))return;n===" "&&(this.esquiva=!0),n==="q"&&this.aoSinal()}else this.teclas.delete(n)}aplica(t){let e=this.teclas,n=this.jx||0,i=this.jy||0,s=this.a.zm??.2;if(this.a.modo==="girar"&&(n||i)){let l=Math.abs(n),h=l>s?Math.sign(n)*Math.pow((l-s)/(1-s),1.35):0;this.yaw-=h*2.7*(this.a.sg||1)/30,i=Math.abs(i)>.16?i:0,n=0}else Math.hypot(n,i)<s*.8&&(n=i=0);{let l=Math.hypot(this.px,this.py),h=Math.max(.25,s+.1);if(l<h&&(this.snapOk=!0),l>=h){let d=Math.atan2(this.px,-this.py)*180/Math.PI,u=Math.abs(d),f=d<0?-1:1;if(u>112.5)this.snapOk&&l>.6&&(this.snapOk=!1,this.giro=-f*(u>157.5?Math.PI:Math.PI*.75),this.semOlhar=0);else if(u>15){let p=Math.min(1,(u-15)/65),x=Math.pow((l-h)/(1-h),1.2);this.yaw-=f*p*x*2.7*(this.a.sg||1)/30}}}if(this.giro){let l=Math.sign(this.giro)*Math.min(Math.abs(this.giro),Math.PI/7);this.yaw+=l,this.giro-=l,Math.abs(this.giro)<1e-4&&(this.giro=0)}this.toque&&this.a.nivela&&!this.travado&&([...this.dedos.values()].some(h=>h.tipo==="olhar"||h.tipo==="btn"&&h.nome==="tiro")?this.semOlhar=0:++this.semOlhar>40&&this.pitch&&(this.pitch*=.88,Math.abs(this.pitch)<.004&&(this.pitch=0))),(e.has("w")||e.has("arrowup"))&&(i-=1),(e.has("s")||e.has("arrowdown"))&&(i+=1),(e.has("a")||e.has("arrowleft"))&&(n-=1),(e.has("d")||e.has("arrowright"))&&(n+=1);let o=Math.hypot(n,i);o>1&&(n/=o,i/=o);let a=Math.sin(this.yaw),c=Math.cos(this.yaw);t.mx=n*c+i*a,t.mz=-n*a+i*c,t.yaw=this.yaw,t.pitch=this.pitch,t.tiro=this.tiro,this.esquiva&&(t.esquiva=!0,this.esquiva=!1),t.interagir=this.interagir||e.has("r"),this.mostraMapa=this.mapa||e.has("e")}};var nu=class{constructor(t){this.a=t,this.ctx=null}liga(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.g=this.ctx.createGain(),this.g.gain.value=2.4;let t=this.ctx.createDynamicsCompressor();t.threshold.value=-4,t.knee.value=0,t.ratio.value=12,t.attack.value=.002,t.release.value=.1,this.g.connect(t),t.connect(this.ctx.destination)}catch{this.ctx=null}}tom(t,e,n="sine",i=.2,s=null,o=0){if(!this.ctx||!(this.a.volume>0)||this.a.mudo)return;let a=this.ctx.currentTime+o,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=n,c.frequency.setValueAtTime(t,a),s&&c.frequency.exponentialRampToValueAtTime(s,a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i*this.a.volume,a+.012),l.gain.exponentialRampToValueAtTime(1e-4,a+e),c.connect(l),l.connect(this.g),c.start(a),c.stop(a+e+.02)}ruido(t,e=.15,n=1200){if(!this.ctx||!(this.a.volume>0)||this.a.mudo)return;let i=Math.floor(this.ctx.sampleRate*t),s=this.ctx.createBuffer(1,i,this.ctx.sampleRate),o=s.getChannelData(0);for(let h=0;h<i;h++)o[h]=(Math.random()*2-1)*(1-h/i);let a=this.ctx.createBufferSource();a.buffer=s;let c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=n;let l=this.ctx.createGain();l.gain.value=e*this.a.volume,a.connect(c),c.connect(l),l.connect(this.g),a.start()}vibra(t){if(this.a.vibra&&navigator.vibrate)try{navigator.vibrate(t)}catch{}}toca(t,e=1){let n=Math.max(.05,e);switch(t){case"tiro":this.tom(720,.16,"sawtooth",.16*n,180),this.ruido(.07,.08*n,2400);break;case"tiroLonge":this.tom(520,.12,"triangle",.07*n,160);break;case"acerto":this.tom(1250,.07,"square",.14),this.tom(1700,.07,"square",.1,null,.05),this.vibra(20);break;case"dano":this.tom(150,.22,"sawtooth",.25,70),this.vibra(60);break;case"recarga":this.tom(880,.08,"sine",.12),this.tom(1320,.12,"sine",.12,null,.07);break;case"vazio":this.tom(200,.06,"square",.08);break;case"esquiva":this.ruido(.16,.14,700);break;case"captura":this.tom(523,.12,"triangle",.18),this.tom(659,.12,"triangle",.18,null,.1),this.tom(784,.2,"triangle",.18,null,.2);break;case"perda":this.tom(440,.14,"triangle",.16),this.tom(330,.22,"triangle",.16,null,.12);break;case"ajuda":this.tom(660,.1,"sine",.16),this.tom(660,.1,"sine",.16,null,.18);break;case"confirma":this.tom(700,.09,"sine",.16),this.tom(1050,.16,"sine",.16,null,.08);break;case"alerta":this.tom(980,.09,"square",.14),this.tom(980,.09,"square",.14,null,.16);break;case"queda":this.tom(300,.4,"sawtooth",.2,60);break;case"conta":this.tom(600,.09,"sine",.18);break;case"vai":this.tom(900,.3,"triangle",.22,1300);break;case"fim":this.tom(523,.16,"triangle",.2),this.tom(659,.16,"triangle",.2,null,.15),this.tom(784,.16,"triangle",.2,null,.3),this.tom(1046,.4,"triangle",.2,null,.45);break;case"toque":this.tom(500,.05,"sine",.1);break}}};var H0=r=>{let t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstChild},np={rescue:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.4-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v5M9.5 11.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',zero:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 13V8M9 2h6M12 2v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',dom:'<svg viewBox="0 0 24 24"><path d="M5 21V4M5 5h12l-3 4 3 4H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'},Zs={resgate:{nome:"RESCUE",sub:"Opera\xE7\xE3o Resgate",frase:"Leve tr\xEAs pessoas at\xE9 a sa\xEDda. Na volta, impe\xE7a que saiam.",tempo:"2 rodadas de 3 min",cls:"r",ic:np.rescue},zero:{nome:"ZERO",sub:"Contagem regressiva",frase:"Esconda o n\xFAcleo e saia a tempo. Na volta, ache e desligue.",tempo:"2 rodadas de 2 min",cls:"z",ic:np.zero},dominio:{nome:"DOMINATION",sub:"Setores",frase:"Conquiste a casa c\xF4modo por c\xF4modo e mantenha a equipe de p\xE9.",tempo:"1 partida de 3 min",cls:"d",ic:np.dom}};var iu='<button class="b3 mini escuro" data-a="tela" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>',V0="\xA9 Studio Dragon Games \xB7 Cria\xE7\xE3o e Desenvolvimento \xB7 Prof. M\xE1rio C\xE9sar Nascimento, PhD",su=class{constructor(t){this.J=t,this.raiz=document.getElementById("telas")}mostra(t,e=!1){this.raiz.innerHTML="";let n=H0(`<div class="tela${e?" vidro":""}">${t}</div>`);return this.raiz.appendChild(n),this.raiz.classList.add("on"),n.addEventListener("click",i=>{let s=i.target.closest("button");s&&(this.J.som.liga(),this.J.som.toca("toque"),s.dataset.a==="tela"&&this.J.telaCheia())}),n}fecha(){this.raiz.classList.remove("on"),this.raiz.innerHTML=""}aviso(t){let e=H0(`<div style="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:70;background:rgba(6,12,28,.94);border:2px solid var(--ouro);padding:9px 14px;border-radius:14px;font-weight:800;font-size:13.5px;max-width:86vw;text-align:center">${t}</div>`);document.body.appendChild(e),setTimeout(()=>e.remove(),4200)}carregando(t,e){this.car||(this.car=this.mostra('<div style="height:100%;display:grid;place-items:center;text-align:center"><div style="width:min(440px,84vw)"><div class="tit" style="font-size:clamp(30px,9vh,56px);color:var(--ouro);text-shadow:0 3px 0 #5a3a08">DRAGON ARENA</div><p class="nota" id="car-t"></p><div class="barra"><i id="car-b"></i></div></div></div>'));let n=document.getElementById("car-b");n&&(n.style.width=Math.round(t*100)+"%",document.getElementById("car-t").textContent=e)}erro(t){this.car=null;let e=this.mostra(`<div style="height:100%;display:grid;place-items:center;text-align:center"><div><p style="max-width:70vw">${t}</p><button class="b3">Tentar de novo</button></div></div>`);e.querySelector("button").onclick=()=>location.reload()}par(){return Zr[this.J.confronto].map(t=>gh[t])}inicio(){this.car=null;let[t,e]=this.par(),n=this.J,i=this.mostra(`
      <div class="topo"><div class="tit">DRAGON ARENA<small>Um jogo de equipes. Tr\xEAs maneiras de vencer.</small></div>
        <button class="b3 mini escuro" data-a="manual" aria-label="Como jogar"><b style="font-family:Cinzel;font-size:20px">i</b></button>
        <button class="b3 mini escuro" data-a="ajustes" aria-label="Ajustes"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
        <button class="b3 mini escuro" data-a="tela" aria-label="Tela cheia" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div>
      <div class="duelo"><figure><img src="assets/equipes/${t.id}-anim.webp" alt=""><figcaption style="color:${t.cor}">${t.nome}</figcaption></figure><div class="x">\xD7</div><figure><img src="assets/equipes/${e.id}-anim.webp" alt=""><figcaption style="color:${e.cor}">${e.nome}</figcaption></figure></div>
      <div class="modos">${Object.entries(Zs).map(([s,o])=>{let a=n.guarda.le("vitorias",{})[s]||{};return`<button class="modo ${o.cls}" data-modo="${s}">${o.ic}<b>${o.nome}</b><span>${o.frase}</span><i>${o.tempo}</i><em class="estrelas" aria-label="N\xEDveis j\xE1 vencidos: ${hs.filter((c,l)=>a[l]).length} de 5">${hs.map((c,l)=>`<u class="${a[l]?"on":""}">\u2605</u>`).join("")}</em></button>`}).join("")}</div>
      ${(()=>{let s=n.guarda.le("ultimo",null);return s?`<div class="ultimo"><b>Sua \xFAltima partida</b> \xB7 ${s.modo} no n\xEDvel ${s.nivel} \xB7 ${s.a} ${s.pa.toLocaleString("pt-BR")} \xD7 ${s.pb.toLocaleString("pt-BR")} ${s.b} \xB7 ${s.venceu>0?"sua equipe venceu":s.venceu<0?"sua equipe perdeu":"empate"} \xB7 voc\xEA: ${s.mira===null?"sem tiros":"mira "+s.mira+"%"}, derrubou ${s.elim}, caiu ${s.quedas}, miss\xE3o ${s.missao}</div>`:""})()}
      <div class="linha"><button class="b3 escuro" data-a="treino">Treino de 60 s \xB7 andar, mirar e atirar</button><span class="nota" style="margin-left:auto;text-align:right">Cen\xE1rio: A Casa da Costa \xB7 teste ${n.VERSAO}<br>${V0}</span></div>`);i.onclick=s=>{let o=s.target.closest("button");if(!o)return;o.dataset.modo&&this.preparo(o.dataset.modo);let a=o.dataset.a;a==="manual"&&this.manual(!1),a==="ajustes"&&this.ajustes(()=>this.inicio()),a==="treino"&&n.comeca({modo:"treino",nivel:0,lado:n.escolha.lado||0,treino:!0})}}preparo(t){let e=this.J,[n,i]=this.par(),s=Zs[t],o=e.escolha.lado||0,a=e.escolha.nivel??2,c=e.sorteiaPerfis(),l=()=>{let h=[n,i],d=c.slice(0,2).map(f=>Xs.find(p=>p.id===f)),u=this.mostra(`
        <div class="topo"><button class="b3 mini escuro" data-a="volta" aria-label="Voltar">\u2039</button><div class="tit">${s.nome}<small>${s.sub} \xB7 ${s.tempo}</small></div>${iu}<button class="b3" data-a="vai" style="font-size:18px;padding:12px 26px">Come\xE7ar</button></div>
        <div class="grade2">
          <div class="cx"><h3>Sua equipe nesta partida</h3><div class="lados">${h.map((f,p)=>`<button class="b3 ${p===o?"sel":"escuro"}" data-lado="${p}"><img src="assets/equipes/${f.id}-p.webp" alt=""><span>${f.nome}</span></button>`).join("")}</div>
            <p class="nota" style="margin:8px 0 0">Voc\xEA joga com <b>${d[0].nome}</b> e <b>${d[1].nome}</b>. ${d[0].dica} ${d[1].dica}</p></div>
          <div class="cx"><h3>N\xEDvel dos personagens virtuais</h3><div class="chips">${hs.map((f,p)=>`<button class="b3 ${p===a?"":"escuro"}" data-nivel="${p}">${f.nome}${(e.guarda.le("vitorias",{})[t]||{})[p]?' <span class="est1">\u2605</span>':""}</button>`).join("")}</div>
            <p class="nota" style="margin:8px 0 0">Todo mundo tem a mesma vida, velocidade e arma. O n\xEDvel muda s\xF3 a rapidez da rea\xE7\xE3o e a pontaria. No Aprendiz e no Iniciante, os advers\xE1rios demoram mais para reagir a voc\xEA.</p></div>
          <div class="cx"><h3>Formato</h3><div class="chips"><button class="b3">Solo</button><button class="b3 escuro trava" disabled>Cooperativo</button><button class="b3 escuro trava" disabled>Competitivo</button><button class="b3 escuro trava" disabled>Sala</button></div><p class="nota" style="margin:8px 0 0">Voc\xEA, dois aliados virtuais e tr\xEAs advers\xE1rios virtuais.</p></div>
          <div class="cx"><h3>Cen\xE1rio</h3><div class="chips"><button class="b3">A Casa da Costa</button><button class="b3 escuro trava" disabled>Ag\xEAncia 0688</button><button class="b3 escuro trava" disabled>VestChip</button><button class="b3 escuro trava" disabled>Museu Mosaico</button></div></div>
        </div>`);u.onclick=f=>{let p=f.target.closest("button");!p||p.disabled||(p.dataset.lado!==void 0&&(o=+p.dataset.lado,l()),p.dataset.nivel!==void 0&&(a=+p.dataset.nivel,l()),p.dataset.a==="volta"&&this.inicio(),p.dataset.a==="vai"&&(e.escolha.lado=o,e.escolha.nivel=a,e.comeca({modo:t,nivel:a,lado:o,perfis:c})))}};l()}manual(t){let e=this.J,n=e.toque,i=this.mostra(`
      <div class="topo"><div class="tit">Como jogar<small>Dragon Arena \xB7 tr\xEAs contra tr\xEAs</small></div>${iu}<button class="b3" data-a="ok" style="font-size:18px;padding:12px 26px">Entendi</button></div>
      <div class="grade2 manual">
        <div class="cx"><p class="gancho">A casa inteira \xE9 o seu esconderijo.</p><p>Nesta partida voc\xEA joga em uma equipe de tr\xEAs, em primeira pessoa. Parede, porta, m\xF3vel e canto de quarto servem para voc\xEA se esconder e surpreender.</p>
          <ul>${n?"<li><b>Andar:</b> polegar esquerdo no direcional azul.</li><li><b>Girar:</b> polegar direito no direcional dourado. Para os lados, gira. Puxou para tr\xE1s, d\xE1 meia-volta.</li><li><b>Mirar para cima e para baixo:</b> arraste o dedo em um lugar livre da tela ou em cima do bot\xE3o vermelho.</li><li><b>Atirar:</b> bot\xE3o vermelho. <b>Escudo:</b> esquiva, volta a cada 4 s.</li><li><b>Bal\xE3o:</b> segure para interagir com o que brilha. <b>M\xE3o:</b> pede algo aos aliados.</li><li><b>Mapa:</b> segure para ver a planta da casa.</li><li><b>Engrenagem:</b> muda lugar, tamanho e transpar\xEAncia de tudo, at\xE9 no meio da partida.</li>":"<li><b>Andar:</b> W A S D ou setas. <b>Mirar:</b> clique na tela e mova o mouse.</li><li><b>Atirar:</b> bot\xE3o esquerdo do mouse. <b>Esquiva:</b> Espa\xE7o, volta a cada 4 s.</li><li><b>Interagir:</b> segure R perto do que brilha. <b>Mapa:</b> segure E. <b>Sinal:</b> Q.</li>"}</ul></div>
        <div class="cx"><p>O lan\xE7ador tem <b>3 cargas</b>, alcan\xE7a <b>8 passos</b> e cada acerto tira 25 de 100. As cargas voltam sozinhas.</p>
          <p><b style="color:#7dffa8">RESCUE</b> \xB7 leve as tr\xEAs pessoas at\xE9 a extra\xE7\xE3o. Depois os pap\xE9is trocam.</p>
          <p><b style="color:#ff8a78">ZERO</b> \xB7 sua equipe esconde o n\xFAcleo e precisa sair antes do zero. Depois \xE9 a sua vez de achar e desligar.</p>
          <p><b style="color:#8fb6ff">DOMINATION</b> \xB7 fique dentro de um setor para pintar com a cor da sua equipe. Quem cai menos ganha um b\xF4nus.</p>
          <p><b style="color:var(--ouro)">Caiu?</b> Em Rescue e Zero voc\xEA tem uma vida por rodada. Fora dela, voc\xEA vira o comando: acompanha um aliado e d\xE1 as ordens.</p>
          <p class="nota">Derrubar advers\xE1rio n\xE3o d\xE1 ponto. O que vale \xE9 a miss\xE3o.</p><p class="nota">${V0}</p></div>
      </div>`);i.onclick=s=>{let o=s.target.closest("button");o&&o.dataset.a==="ok"&&(e.guarda.grava("manualVisto",!0),e.partida?(this.fecha(),e.hud.pausa(!0)):this.inicio())}}ajustes(t,e="controles"){let n=this.J,i=n.ajustes,s=p=>Math.round(p*100)+"%",o={sg:["Velocidade do giro",.5,2,.1,p=>(+p).toFixed(1)+"\xD7"],sens:["Sensibilidade ao arrastar o dedo",.5,2,.1,p=>(+p).toFixed(1)+"\xD7"],zm:["Zona morta dos direcionais",.08,.4,.02,s],bs:["Tamanho de todos os bot\xF5es",.7,1.5,.05,s],bo:["Transpar\xEAncia de todos os bot\xF5es",0,.85,.05,s,!0],miraT:["Tamanho da mira",.6,2,.1,s],miraO:["Transpar\xEAncia da mira",0,.8,.05,s,!0],mapaO:["Transpar\xEAncia da planta",0,.8,.05,s,!0],mapaT:["Tamanho da planta",.7,1.25,.05,s],fov:["Campo de vis\xE3o",60,95,1,p=>Math.round(p)+"\xB0"],volume:["Volume",0,1,.05,s]},a=p=>{let x=o[p],m=x[5]?1-i[p]:i[p];return`<label class="ajuste"><span>${x[0]}</span><input type="range" data-k="${p}" min="${x[1]}" max="${x[2]}" step="${x[3]}" value="${m}"><b data-v="${p}">${x[4](m)}</b></label>`},c=(p,x)=>`<button class="b3 ${i[p]?"":"escuro"}" data-t="${p}" aria-pressed="${i[p]?"true":"false"}">${x}</button>`,l=(p,x)=>x.map(([m,g])=>`<button class="b3 ${i[p]===m?"":"escuro"}" data-e="${p}" data-v2="${m}">${g}</button>`).join(""),h=[["controles","Controles"],["mira","Mira"],["planta","Planta"],["tela","Tela"],["som","Som"]],d=["#ffffff","#7dffa8","#ffe45a","#66e6ff","#ff8ad8","#ff9a3d"],u=()=>e==="controles"?`<div class="cx"><h3>Direcionais</h3><div class="chips">${l("modo",[["lado","Dois direcionais"],["girar","Anda e vira no esquerdo"]])}</div>
          <p class="nota" style="margin:6px 0">${i.modo==="girar"?"O esquerdo anda para a frente, d\xE1 r\xE9 e vira para os lados. O direito continua girando.":"O esquerdo anda para todos os lados. O direito gira: para os lados gira enquanto voc\xEA segura; puxar para tr\xE1s d\xE1 meia-volta (180\xB0) e as diagonais de tr\xE1s viram 135\xB0."} Arrastar o dedo em qualquer lugar livre da tela mira para cima e para baixo.</p>
          ${a("sg")}${a("sens")}${a("zm")}<div class="chips" style="margin-top:6px">${c("flutua","Direcional de andar segue o dedo")}${c("nivela","Mira volta sozinha para a frente")}${c("invY","Inverter para cima e para baixo")}</div></div>
        <div class="cx"><h3>Bot\xF5es</h3><button class="b3" data-a="editor" style="width:100%;margin-bottom:6px">Mover e ajustar cada bot\xE3o</button>${a("bs")}${a("bo")}
          <p class="nota" style="margin:6px 0 4px"><b>Legenda dos controles</b></p><div class="chips">${l("legenda",[["completa","Completa"],["graus","S\xF3 os graus"],["nenhuma","Sem legenda"]])}</div>
          <p class="nota" style="margin:4px 0 6px">${i.legenda==="completa"?"Nome em cada bot\xE3o, setas e graus nos direcionais. Boa para as primeiras partidas.":i.legenda==="graus"?"S\xF3 as setas e os graus no direcional de girar.":"S\xF3 os desenhos, sem nenhum texto."}</p>
          <div class="chips">${c("canhoto","M\xE3o esquerda")}${c("vibra","Vibra\xE7\xE3o")}</div></div>`:e==="mira"?`<div class="cx"><h3>Mira</h3>${a("miraT")}${a("miraO")}<p class="nota" style="margin:6px 0 4px"><b>Cor</b></p><div class="cores">${d.map(p=>`<button data-cor="${p}" class="${i.miraCor===p?"sel":""}" style="background:${p}" aria-label="Cor ${p}"></button>`).join("")}</div>
          <div class="previa"><div class="mira-p" style="transform:scale(${i.miraT});opacity:${i.miraO};--mc:${i.miraCor}"><i></i></div></div></div>
        <div class="cx"><h3>Ajuda</h3><div class="chips">${c("assist","Ajuda de mira")}${c("miraPonto","Ponto no centro")}${c("cargas","Cargas embaixo da mira")}</div>
          <p class="nota" style="margin:8px 0 0">A ajuda de mira puxa o disparo at\xE9 4\xB0 para quem j\xE1 est\xE1 vis\xEDvel bem na sua frente, e acerta a altura em escadas. Nunca mostra quem est\xE1 escondido. A mira fica vermelha quando o advers\xE1rio est\xE1 no alcance.</p></div>`:e==="planta"?`<div class="cx"><h3>Planta da casa</h3>${a("mapaO")}${a("mapaT")}<div class="chips" style="margin-top:6px">${l("mapaReto",[[!1,"Inclinada"],[!0,"Reta"]])}</div></div>
        <div class="cx"><h3>Como abre</h3><div class="chips">${l("mapaToque",[[!1,"S\xF3 enquanto segura"],[!0,"Um toque abre, outro fecha"]])}</div><div class="chips" style="margin-top:8px">${c("mapaNomes","Nomes e pesos dos c\xF4modos")}</div>
          <p class="nota" style="margin:8px 0 0">A planta mostra o t\xE9rreo e o piso de cima lado a lado, os c\xF4modos na cor de quem domina, voc\xEA e os seus aliados. Advers\xE1rio nunca aparece.</p></div>`:e==="tela"?`<div class="cx"><h3>Imagem</h3><div class="chips">${l("qualidade",[["baixa","Leve"],["media","Equilibrada"],["alta","Detalhada"]])}</div>${a("fov")}<div class="chips" style="margin-top:6px">${c("arma","Mostrar o lan\xE7ador")}</div></div>
        <div class="cx"><h3>O que aparece</h3><div class="chips">${c("painel","Painel de objetivo")}${c("feed","Avisos no canto")}${c("contraste","Mais contraste")}${c("calmo","Menos movimento")}</div>
          <p class="nota" style="margin:8px 0 0">Menos movimento tira o balan\xE7o ao andar e as anima\xE7\xF5es da tela.</p></div>`:`<div class="cx"><h3>Som</h3>${a("volume")}<div class="chips" style="margin-top:6px">${c("mudo","Sem som")}${c("vibra","Vibra\xE7\xE3o")}</div></div><div class="cx"><h3>Avisos</h3><p class="nota" style="margin:0">Todo aviso sonoro tamb\xE9m aparece escrito na tela. A vibra\xE7\xE3o depende do aparelho: no iPhone, o navegador n\xE3o deixa o jogo vibrar.</p></div>`,f=()=>{let p=this.mostra(`
        <div class="topo"><button class="b3 mini escuro" data-a="volta" aria-label="Voltar">\u2039</button><div class="tit">Ajustes<small>Tudo fica guardado neste aparelho</small></div>${iu}<button class="b3 escuro" data-a="padrao">Restaurar tudo</button></div>
        <div class="abas">${h.map(([x,m])=>`<button class="b3 ${e===x?"":"escuro"}" data-aba="${x}">${m}</button>`).join("")}</div>
        <div class="grade2">${u()}</div>`);p.oninput=x=>{let m=x.target.dataset.k;if(!m)return;let g=o[m],_=+x.target.value;i[m]=g[5]?+(1-_).toFixed(2):_,p.querySelector(`[data-v="${m}"]`).textContent=g[4](_),this.aplica();let y=p.querySelector(".mira-p");y&&(y.style.transform=`scale(${i.miraT})`,y.style.opacity=i.miraO)},p.onclick=x=>{let m=x.target.closest("button");if(!m)return;let g=m.dataset;if(g.aba&&(e=g.aba,f()),g.t&&(i[g.t]=!i[g.t],this.aplica(),f()),g.e){let _=g.v2;i[g.e]=_==="true"?!0:_==="false"?!1:_,g.e==="qualidade"&&(n.cena.qualidade=i.qualidade),this.aplica(),f()}if(g.cor&&(i.miraCor=g.cor,this.aplica(),f()),g.a==="padrao"){let _=n.padrao();for(let y in i)delete i[y];Object.assign(i,_,{assist:n.toque}),n.cena.qualidade=i.qualidade,this.aplica(),f(),this.aviso("Todos os ajustes voltaram ao padr\xE3o.")}g.a==="editor"&&this.editor(()=>this.ajustes(t,"controles")),g.a==="volta"&&t()}};f()}aplica(){this.J.aplica()}editor(t){let e=this.J,n=e.ajustes,i=document.getElementById("jogo"),s=document.getElementById("editor"),o=JSON.stringify(n.b||{}),a=i.hidden,c=e.controles;this.fecha(),i.hidden=!1,i.classList.add("editando"),s.hidden=!1,c.editando=!0,c.joyEl.hidden=!1,c.padEl.hidden=!1,n.b=n.b||{},Yn(n);let l="tiro",h=null,d=x=>n.b[x]||(n.b[x]={}),u=()=>{for(let x in $n)document.querySelector($n[x].el).classList.toggle("sel-ct",x===l)},f=()=>{let x=n.b[l]||{},m=1-(x.o!=null?x.o:n.bo),g=x.e||1;s.innerHTML=`<div class="cartao"><div class="lin"><button class="b3" data-a="salva">Salvar</button><button class="b3 escuro" data-a="cancela">Cancelar</button><button class="b3 escuro" data-a="um">Padr\xE3o deste</button><button class="b3 escuro" data-a="todos">Padr\xE3o de todos</button></div>
        <p>Arraste os controles na tela. Toque em um para ajustar: <b style="color:var(--ouro)">${$n[l].nome}</b></p>
        <label class="ajuste"><span>Tamanho</span><input type="range" data-k="e" min="0.7" max="1.7" step="0.05" value="${g}"><b>${Math.round(g*100)}%</b></label>
        <label class="ajuste"><span>Transpar\xEAncia</span><input type="range" data-k="o" min="0" max="0.85" step="0.05" value="${m.toFixed(2)}"><b>${Math.round(m*100)}%</b></label></div>`,u()},p=x=>{x||(n.b=JSON.parse(o));for(let m in $n)document.querySelector($n[m].el).classList.remove("sel-ct");s.hidden=!0,s.innerHTML="",s.onpointerdown=s.onpointermove=s.onpointerup=s.onpointercancel=s.oninput=s.onclick=null,i.classList.remove("editando"),c.editando=!1,i.hidden=a,e.aplica(),c.repousa(),t()};s.oninput=x=>{let m=x.target.dataset.k;if(!m)return;let g=+x.target.value;m==="e"?d(l).e=g:d(l).o=+(1-g).toFixed(2),x.target.nextElementSibling.textContent=Math.round(g*100)+"%",Yn(n)},s.onclick=x=>{let m=x.target.closest("button");if(!m)return;e.som.toca("toque");let g=m.dataset.a;g==="salva"&&p(!0),g==="cancela"&&p(!1),g==="um"&&(delete n.b[l],Yn(n),f()),g==="todos"&&(n.b={},Yn(n),f())},s.onpointerdown=x=>{if(x.target.closest(".cartao"))return;x.preventDefault();let m=null,g=1e9;for(let T in $n){let[b,v,S]=xs(T,n),R=Math.hypot(x.clientX-b,x.clientY-v);R<S/2+8&&R<g&&(g=R,m=T)}if(!m)return;l=m;let[_,y]=xs(l,n),M=n.b[l]||{};h={id:x.pointerId,dx:_-x.clientX,dy:y-x.clientY,ox:M.x??null,oy:M.y??null,mexeu:!1},s.setPointerCapture&&s.setPointerCapture(x.pointerId),f()},s.onpointermove=x=>{if(!h||h.id!==x.pointerId)return;x.preventDefault();let m=d(l);m.x=(x.clientX+h.dx)/innerWidth,m.y=(x.clientY+h.dy)/innerHeight,h.mexeu=!0,Yn(n)},s.onpointerup=s.onpointercancel=x=>{if(!h||h.id!==x.pointerId)return;let m=h;if(h=null,!m.mexeu)return;let[g,_,y]=xs(l,n),M=d(l);M.x=g/innerWidth,M.y=_/innerHeight,Object.keys($n).some(b=>{if(b===l)return!1;let[v,S,R]=xs(b,n);return Math.hypot(v-g,S-_)<(y+R)/2-4})&&(m.ox==null?(delete M.x,delete M.y):(M.x=m.ox,M.y=m.oy),Yn(n),this.aviso("Ali fica em cima de outro controle. Voltou para onde estava."))},f()}resultado(t){let e=this.J,n=t.humano,i=t.equipes,s=t.vencedor(),o=n.time,a=f=>Math.round(f).toLocaleString("pt-BR"),c=t.o.modo==="treino"?"Treino conclu\xEDdo":s<0?"Empate":"Vit\xF3ria da "+i[s].nome,l="";if(t.o.modo==="dominio"){let f=t.historico[0].detalhe;l=`<table class="res"><tr><th>Equipe</th><th>Dom\xEDnio m\xE9dio</th><th>Base</th><th>Quedas</th><th>Fator</th><th>Final</th></tr>${[0,1].map(p=>`<tr><td style="color:${i[p].cor}"><b>${i[p].curto}</b></td><td>${f.dominioMedio[p]}%</td><td>${a(f.bruto[p])}</td><td>${f.mortes[p]}</td><td>\xD7 ${f.fator[p].toFixed(2).replace(".",",")}</td><td><b>${a(t.placar[p])}</b></td></tr>`).join("")}</table><p class="nota">Base = um ponto por ponto percentual de \xE1rea dominada, a cada segundo. O fator premia a equipe que caiu menos (at\xE9 15%).${f.prorrogou?" Houve prorroga\xE7\xE3o de 30 s.":""} A lideran\xE7a mudou ${f.trocas} ${f.trocas===1?"vez":"vezes"}.</p>`}else if(t.o.modo==="zero")l=`<table class="res"><tr><th>Rodada</th><th>O que aconteceu</th><th>${i[0].curto}</th><th>${i[1].curto}</th></tr>${t.historico.map((f,p)=>`<tr><td>${p+1} \xB7 ativou: <b style="color:${i[f.detalhe.ativa].cor}">${i[f.detalhe.ativa].curto}</b></td><td>${f.motivo}${f.detalhe.vencedor>=0?` \xB7 100 \xD7 ${String(f.detalhe.fator).replace(".",",")} (${f.detalhe.sobreviventes} de p\xE9)`:""}</td><td>${a(f.pontos[0])}</td><td>${a(f.pontos[1])}</td></tr>`).join("")}<tr><td colspan="2"><b>Soma das duas rodadas</b></td><td><b>${a(t.placar[0])}</b></td><td><b>${a(t.placar[1])}</b></td></tr></table><p class="nota">Quem cumpre a miss\xE3o ganha 100 \xD7 o fator de sobreviventes: 1 de p\xE9 vale \xD71, 2 valem \xD71,5 e 3 valem \xD72.</p>`;else if(t.o.modo==="resgate")l=`<table class="res"><tr><th>Rodada</th><th>Fim</th><th>Extra\xEDdas</th><th>${i[0].curto}</th><th>${i[1].curto}</th></tr>${t.historico.map((f,p)=>`<tr><td>${p+1} \xB7 resgate: <b style="color:${i[f.detalhe.resgate].cor}">${i[f.detalhe.resgate].curto}</b></td><td>${f.motivo}</td><td>${f.detalhe.extraidas} de 3</td><td>${a(f.pontos[0])}</td><td>${a(f.pontos[1])}</td></tr>`).join("")}<tr><td colspan="3"><b>Soma das duas rodadas</b></td><td><b>${a(t.placar[0])}</b></td><td><b>${a(t.placar[1])}</b></td></tr></table><p class="nota">Resgate: 50 por pessoa extra\xEDda. Conten\xE7\xE3o: 50 por pessoa que ficou. Os dois multiplicam pelo fator de quem terminou de p\xE9 (\xD71, \xD71,5 ou \xD72).</p>`;else{let f=t.historico[0].detalhe;l=`<p>Voc\xEA acertou <b>${f.acertos}</b> de <b>${f.tiros}</b> pulsos e derrubou <b>${f.quedas}</b> alvos.</p>`}let h=t.ch.filter(f=>t.o.modo!=="treino"||!f.bot).map(f=>`<tr><td style="color:${i[f.time].cor}"><b>${f.nome}</b>${f.bot?` <span class="nota">${Xs.find(p=>p.id===f.perfil).nome}</span>`:""}</td><td>${f.st.tiros?Math.round(f.st.acertos*100/f.st.tiros)+"%":"\u2014"}</td><td>${f.st.elim}</td><td>${f.st.quedas}</td><td>${f.st.objetivo+f.st.ajuda}</td></tr>`).join("");if(t.o.modo!=="treino"&&s===o){let f=e.guarda.le("vitorias",{});(f[t.o.modo]=f[t.o.modo]||{})[t.o.nivel]=(f[t.o.modo][t.o.nivel]||0)+1,e.guarda.grava("vitorias",f)}t.o.modo!=="treino"&&e.guarda.grava("ultimo",{modo:Zs[t.o.modo].nome,a:i[0].nome,b:i[1].nome,pa:Math.round(t.placar[0]),pb:Math.round(t.placar[1]),nivel:hs[t.o.nivel].nome,mira:n.st.tiros?Math.round(n.st.acertos*100/n.st.tiros):null,elim:n.st.elim,quedas:n.st.quedas,missao:n.st.objetivo+n.st.ajuda,venceu:s<0?0:s===o?1:-1});let d=t.o.modo!=="treino"&&s===o&&(e.guarda.le("vitorias",{})[t.o.modo]||{})[t.o.nivel]===1,u=this.mostra(`
      <div class="faixa" style="border:2px solid ${s>=0?i[s].cor:"#fff"}">${s>=0?`<img src="assets/equipes/${i[s].id}-p.webp" alt="">`:""}<div><b>${c}</b><div class="nota">${t.o.modo==="treino"?"Agora escolha uma miss\xE3o.":`${i[0].nome} ${a(t.placar[0])} \xD7 ${a(t.placar[1])} ${i[1].nome}`}${d?` \xB7 <b style="color:var(--ouro)">\u2605 Primeira vit\xF3ria em ${Zs[t.o.modo].nome} no n\xEDvel ${hs[t.o.nivel].nome}</b>`:""}</div></div>
        <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">${t.o.modo!=="treino"?'<button class="b3" data-a="rev">Revanche</button><button class="b3 escuro" data-a="sort">Sortear perfis</button>':""}<button class="b3 azul" data-a="prox">${t.o.modo==="treino"?"Escolher miss\xE3o":"Pr\xF3ximo confronto"}</button>${iu}</div></div>
      <div class="grade2"><div class="cx"><h3>${t.o.modo==="treino"?"Seu treino":"A conta do placar"}</h3>${l}</div>${t.o.modo==="treino"?'<div class="cx"><h3>Antes da primeira miss\xE3o</h3><p class="nota" style="font-size:14px">A mira fica vermelha quando o alvo est\xE1 no alcance de 8 passos. S\xE3o 3 cargas: atire, mude de lugar e espere voltar. Parede e m\xF3vel protegem voc\xEA do pulso.</p></div>':`<div class="cx"><h3>Quem fez o qu\xEA</h3><table class="res"><tr><th>Participante</th><th>Mira</th><th>Derrubou</th><th>Caiu</th><th>Miss\xE3o</th></tr>${h}</table><p class="nota">O perfil dos advers\xE1rios s\xF3 aparece aqui, depois da partida.</p></div>`}</div>`,!0);u.onclick=f=>{let p=f.target.closest("button");if(!p)return;let x=e.opcoes;p.dataset.a==="rev"&&e.comeca(x),p.dataset.a==="sort"&&e.comeca(Object.assign({},x,{perfis:e.sorteiaPerfis()})),p.dataset.a==="prox"&&(t.o.modo!=="treino"&&e.proximoConfronto(),e.sai())}}};var Re=r=>document.querySelector(r),gT=r=>(r=Math.max(0,Math.ceil(r)),Math.floor(r/60)+":"+String(r%60).padStart(2,"0")),G0=new P,xT=new P,W0=new P,_T=r=>r.replace(/^Jardim /,"J. ").replace(/^Quartos? d[oae]s? /,"Q. "),q0=r=>{let t=r.split(" ");return t.length<2?[r]:[t[0],t.slice(1).join(" ")]},ru=class{constructor(t){this.J=t,this.el={vida:Re("#h-vida"),estado:Re("#h-estado"),pa:Re("#h-pa"),pb:Re("#h-pb"),ea:Re("#h-ea"),eb:Re("#h-eb"),tempo:Re("#h-tempo"),modo:Re("#h-modo"),obj:Re("#h-obj"),feed:Re("#h-feed"),mira:Re("#mira"),hit:Re("#acertou"),cargas:[...document.querySelectorAll("#h-cargas i")],inter:Re("#h-inter"),aviso:Re("#h-aviso"),dano:Re("#h-dano"),espera:Re("#h-espera"),mapa:Re("#mapa"),planta:Re("#planta"),dica:Re("#h-dica"),na:Re("#h-na"),nb:Re("#h-nb"),radial:Re("#radial"),painel:Re("#painel"),pausa:Re("#pausa"),bInter:Re("#b-inter"),bEsq:Re("#b-esq")},this.tLento=0,this.painelAberto=!1,this.radialAberto=!1,this.plantas=null}redimensiona(){}prepara(t){this.m=t;let e=this.el,n=t.equipes,i=t.humano.time,s=1-i;this.lados=[s,i],e.ea.src=`assets/equipes/${n[s].id}-p.webp`,e.eb.src=`assets/equipes/${n[i].id}-p.webp`,e.pa.style.color=n[s].cor,e.na.style.color=n[s].cor,e.na.textContent=n[s].curto.toUpperCase(),e.nb.textContent=n[i].curto.toUpperCase()+" \xB7 VOC\xCA",e.dica.innerHTML="",this.dicaKey="",this.plantaKey="",document.documentElement.style.setProperty("--eu",n[t.humano.time].cor),e.feed.innerHTML="",e.obj.innerHTML="",this.objKey="",this.fechaPainel(),this.radialAberto=!1,e.radial.hidden=!0,e.pausa.hidden=!0,e.espera.hidden=!0,this.tAviso=0,this.dicas=0,this.eraAtivo=null,this.plantas||this.fazPlantas()}aviso(t,e="",n=2.6){let i=this.el.aviso;i.innerHTML=t+(e?`<small>${e}</small>`:""),i.classList.add("on"),this.tAviso=n,this.aparaFeed()}feed(t,e){let n=this.el.feed,i=document.createElement("div");i.innerHTML=t,e&&(i.style.borderRight="4px solid "+e),n.appendChild(i),this.aparaFeed(),setTimeout(()=>i.remove(),5200)}aparaFeed(){let t=this.el.feed,e=this.el.aviso&&this.el.aviso.classList.contains("on")?2:4;for(;t.children.length>e;)t.firstChild.remove()}nome(t){return`<b style="color:${this.m.equipes[t.time].cor}">${t.nome}</b>`}papelTexto(){let t=this.m,e=t.humano,n=t.modo;return t.o.modo==="dominio"?["Conquiste os setores","Fique dentro de um setor para pintar com a cor da sua equipe."]:t.o.modo==="zero"?e.time===n.ativa()?["Esconda o n\xFAcleo","V\xE1 at\xE9 uma base azul e segure Interagir. Sua equipe tem 30 s."]:["Aguarde a ativa\xE7\xE3o","A outra equipe est\xE1 escondendo o n\xFAcleo."]:t.o.modo==="resgate"?e.time===n.resgate()?["Leve as tr\xEAs pessoas at\xE9 a extra\xE7\xE3o","Procure pela casa, segure Interagir perto de cada uma e volte ao portal verde."]:["N\xE3o deixe ningu\xE9m sair","Feche o caminho at\xE9 o portal verde da outra equipe."]:["Treino de 60 s",this.J.toque?"Polegar esquerdo anda e vira. Polegar direito mira. Bot\xE3o vermelho atira.":"W A S D anda. Mouse olha. Clique atira."]}aoEvento(t){let e=this.m,n=e.humano,i=this.J.som,s=o=>o?Math.max(0,1-n.pos.distanceTo(o)/30):1;switch(t.t){case"rodada":{let[o,a]=this.papelTexto();this.aviso(e.nRodadas>1?`Rodada ${t.n+1} de ${e.nRodadas}`:Zs[e.o.modo]?.nome||"Treino",o,3.2),this.objKey="",this.contou=4;break}case"comeca":{let[o,a]=this.papelTexto();this.aviso(o,a,4.5),i.toca("vai");break}case"tiro":t.id===n.id?i.toca("tiro"):i.toca("tiroLonge",s(t.p));break;case"acerto":t.dono===n.id&&(this.el.hit.classList.remove("on"),this.el.hit.offsetWidth,this.el.hit.classList.add("on"),i.toca("acerto"));break;case"dano":t.id===n.id&&(this.el.dano.style.opacity=1,this.tDano=.5,i.toca("dano"));break;case"queda":{let o=e.ch[t.id],a=t.por>=0?e.ch[t.por]:null;this.feed(`${a?this.nome(a)+" derrubou ":""}${this.nome(o)}${a?"":" caiu"}`),o===n&&(i.toca("queda"),e.o.modo==="resgate"&&n.estado==="caido"?this.aviso("Voc\xEA caiu","Um aliado tem 5 s para ajudar.",3):e.o.modo!=="dominio"&&e.o.modo!=="treino"&&this.aviso("Voc\xEA est\xE1 fora desta rodada","Agora voc\xEA comanda os aliados.",3.5));break}case"recarga":t.id===n.id&&i.toca("recarga");break;case"esquiva":t.id===n.id&&i.toca("esquiva");break;case"captura":{let o=e.mapa.setores[t.setor];this.feed(`<b style="color:${e.equipes[t.time].cor}">${e.equipes[t.time].curto}</b> conquistou ${o.nome}`,e.equipes[t.time].cor),i.toca(t.time===n.time?"captura":"perda");break}case"neutro":{let o=e.mapa.setores[t.setor];this.feed(`${o.nome} ficou sem dono`);break}case"fator":this.feed(`Fator da <b style="color:${e.equipes[t.time].cor}">${e.equipes[t.time].curto}</b>: \xD7${t.antes.toFixed(2)} \u2192 \xD7${t.depois.toFixed(2)}`);break;case"retorno":t.id===n.id&&(this.aviso("De volta","Voc\xEA fica 2 s com prote\xE7\xE3o.",1.6),i.toca("confirma"),this.J.controles.yaw=n.yaw,this.J.controles.pitch=0);break;case"prorrogacao":this.aviso("Empate exato","Mais 30 s, uma \xFAnica vez.",3),i.toca("alerta");break;case"ativado":{let o=n.time===e.modo.ativa();this.aviso(o?"N\xFAcleo ativado":"O n\xFAcleo foi ativado",o?"Defenda e confirme a sa\xEDda no portal verde antes do zero.":"Entre, ache a base certa e segure Interagir para abrir o painel. Quem fica na base n\xE3o conta no placar.",4.5),i.toca("alerta"),t.por!==n.id&&o&&this.feed(`${this.nome(e.ch[t.por])} ativou em ${e.mapa.zero[t.base].nome}`),this.objKey="";break}case"nucleo":e.ch[t.por].time===n.time&&(t.achou?(this.aviso("N\xFAcleo encontrado",e.mapa.zero[t.base].nome,3),i.toca("confirma")):this.feed(`${e.mapa.zero[t.base].nome}: vazia`));break;case"painelAbre":t.id===n.id?this.abrePainel():this.feed(`${this.nome(e.ch[t.id])} abriu o painel`);break;case"painelFecha":t.id===n.id&&this.fechaPainel();break;case"desativado":this.aviso("N\xFAcleo desligado","",2.5),i.toca("fim");break;case"saiu":{let o=e.ch[t.id];this.feed(`${this.nome(o)} confirmou a sa\xEDda`),o===n&&(this.aviso("Voc\xEA est\xE1 em seguran\xE7a","Agora voc\xEA comanda os aliados que ficaram.",3),i.toca("confirma"));break}case"alerta":this.aviso(`${t.s} s`,e.humano.estado==="ativo"&&e.humano.time===e.modo.ativa()?"Confirme a sa\xEDda no portal verde.":"",1.4),i.toca("alerta");break;case"zero":this.aviso("TEMPO ZERO","",2.5),i.toca("queda");break;case"vitimaVista":e.ch[t.por].time===n.time&&(this.feed(`Pedido de ajuda: ${e.modo.v[t.id].local}`),i.toca("ajuda"));break;case"vitimaCom":this.feed(`${this.nome(e.ch[t.por])} est\xE1 com uma pessoa`);break;case"entrega":this.feed(`${this.nome(e.ch[t.de])} entregou a ${this.nome(e.ch[t.para])}`);break;case"extraida":this.aviso(`Extra\xE7\xE3o confirmada \xB7 ${t.total} de 3`,"",2.4),i.toca("confirma");break;case"reanimado":this.feed(`${this.nome(e.ch[t.por])} ajudou ${this.nome(e.ch[t.id])}`),t.id===n.id&&(this.aviso("Voc\xEA voltou com 40 de vida","",2),this.J.controles.yaw=n.yaw);break;case"plano":t.id===n.id&&this.feed(`Voc\xEA come\xE7a por <b>${e.mapa.zero[t.base].nome}</b>`);break;case"eliminado":t.id===n.id&&this.aviso("Voc\xEA est\xE1 fora desta rodada","Agora voc\xEA comanda os aliados.",3.5);break;case"resposta":this.feed(`${this.nome(e.ch[t.id])}: \u201C${t.texto}\u201D`);break;case"sinal":t.de!==n.id&&this.feed(`${this.nome(e.ch[t.de])}: ${xh.find(o=>o.id===t.ordem).nome}`),i.toca("ajuda");break;case"fimRodada":{this.fechaPainel(),this.fechaRadial();let o=t.res,a=e.equipes;this.aviso(t.final?"Fim da partida":"Fim da rodada",`${o.motivo} \xB7 ${a[0].curto} ${Math.round(o.pontos[0])} \xD7 ${Math.round(o.pontos[1])} ${a[1].curto}`,5.5),i.toca("fim"),t.final&&setTimeout(()=>{this.J.partida===e&&(this.J.controles.ativo=!1,document.pointerLockElement&&document.exitPointerLock(),this.J.telas.resultado(e))},3200);break}}}atualiza(t){let e=this.m;if(!e)return;let n=e.humano,i=this.el,s=e.modo,o=e.equipes;if(this.tAviso>0&&(this.tAviso-=t,this.tAviso<=0&&i.aviso.classList.remove("on")),this.tDano>0&&(this.tDano-=t,this.tDano<=0&&(i.dano.style.opacity=n.hp<=25&&n.estado==="ativo"?.35:0)),e.fase==="contagem"){let h=Math.ceil(e.tFase);h!==this.contou&&h>0&&h<=3&&(this.contou=h,this.aviso(String(h),this.papelTexto()[0],1.1),this.J.som.toca("conta"))}i.vida.firstElementChild.style.transform=`scaleX(${n.hp/yt.HP})`,i.vida.lastElementChild.textContent=Math.round(n.hp),i.vida.classList.toggle("baixa",n.hp<=40),i.cargas.forEach((h,d)=>h.classList.toggle("on",d<n.cargas));let a=n.estado==="ativo";a!==this.eraAtivo&&(this.eraAtivo=a,i.mira.style.visibility=a?"":"hidden",document.getElementById("h-cargas").style.visibility=a?"":"hidden",document.getElementById("botoes").style.visibility=a?"":"hidden"),i.bEsq.querySelector("u").style.setProperty("--cd",Math.round(n.tEsquiva/yt.DODGE_CD*360)+"deg");let c=n.estado==="ativo"&&!this.painelAberto?n.alvoInter:null;i.inter.hidden=!c,i.bInter.classList.toggle("pode",!!c),c&&(i.inter.firstElementChild.textContent=(this.J.toque?"Segure Interagir \xB7 ":"Segure R \xB7 ")+c.rotulo,i.inter.querySelector("i").style.width=(n.inter&&n.inter.chave===c.chave?Math.min(1,n.inter.t/n.inter.tempo)*100:0)+"%"),this.tLento-=t,this.tLento<=0&&(this.tLento=.12,this.lento());let l=this.J.controles.mostraMapa&&!this.painelAberto;l!==!i.planta.hidden&&(i.planta.hidden=!l),l&&this.desenhaMapa()}lento(){let t=this.m,e=t.humano,n=this.el,i=t.modo,s=t.equipes,o=p=>Math.round(p).toLocaleString("pt-BR"),a="ATIVO",c="";e.estado==="caido"?a="CA\xCDDO":e.estado==="espera"?a="VOLTANDO":e.estado==="fora"?a="FORA":e.estado==="salvo"?(a="SEGURO",c="seguro"):e.parado?a="AGUARDE":e.carrega?a=e.carrega.tipo==="transporte"?"LEVANDO":"CONDUZINDO":e.prot>0?a="PROTEGIDO":t.o.modo==="zero"&&t.fase==="jogo"&&(a="EM RISCO",c="risco"),n.estado.textContent=a,n.estado.className=c||(a!=="ATIVO"?"muda":"");let l=t.o.modo==="zero"?t.fase==="preparo"?i.prep:i.relogio:i.resta;t.fase==="contagem"&&(l=t.o.modo==="zero"?yt.ZERO_PREP:i.duracao),n.tempo.textContent=gT(l),n.tempo.classList.toggle("fim",l<=10&&t.fase==="jogo");{let[p,x]=this.lados;t.o.modo==="dominio"?(n.pa.textContent=o(i.projetado(p)),n.pb.textContent=o(i.projetado(x))):(n.pa.textContent=o(t.placar[p]),n.pb.textContent=o(t.placar[x]))}n.modo.textContent=(Zs[t.o.modo]?.nome||"TREINO")+(t.nRodadas>1?` \xB7 ${t.rodada+1}/${t.nRodadas}`:"")+(t.o.modo==="zero"&&t.fase==="preparo"?" \xB7 PREPARO":"")+(this.J.vel>1?" \xB7 2\xD7":"");let h=!1,d=!0;if(e.estado==="ativo"){let p=t.olho(e,G0),x=t.direcao(e.cmd.yaw,e.cmd.pitch,W0);for(let m of t.ch){if(m.time===e.time||m.estado!=="ativo")continue;let g=t.peito(m,xT),_=g.clone().sub(p),y=_.length();y>yt.RANGE+6||_.normalize().angleTo(x)<.07+.35/y&&t.world.livre(p,g)&&(h=!0,d=y>yt.RANGE)}}n.mira.classList.toggle("alvo",h&&!d),n.mira.classList.toggle("longe",h&&d),e.estado==="espera"?(n.espera.hidden=!1,n.espera.innerHTML=`Voc\xEA volta em<b>${Math.ceil(e.espera)} s</b>Cada queda tira um pouco do b\xF4nus da equipe.`):e.estado==="caido"?(n.espera.hidden=!1,n.espera.innerHTML=`Aguardando ajuda<b>${Math.ceil(e.espera)} s</b>${e.revivido?"Voc\xEA j\xE1 foi ajudado nesta rodada.":"Um aliado precisa ficar 2 s com voc\xEA."}`):n.espera.hidden=!0;{let p=this.elPlano||(this.elPlano=document.getElementById("h-plano")),x=t.o.modo==="zero"?i:null,m=!!x&&t.fase==="preparo"&&e.time!==x.ativa()&&e.estado==="ativo";if(m){let g=x.bases.join(",")+"|"+(x.plano[e.id]??"-")+"|"+t.rodada;g!==this.planoKey&&(this.planoKey=g,p.innerHTML="<span>Por onde voc\xEA come\xE7a a busca?</span><div>"+x.bases.map(_=>`<button class="b3 ${x.plano[e.id]===_?"":"escuro"}" data-b="${_}">${t.mapa.zero[_].nome}</button>`).join("")+"</div>",p.onclick=_=>{let y=_.target.closest("button");y&&(x.planeja(e,+y.dataset.b),this.J.som.toca("toque"))})}else this.planoKey="";p.hidden=!m,document.getElementById("jogo").classList.toggle("travado",m)}{let p=(e.estado==="fora"||e.estado==="salvo")&&t.fase==="jogo",x=p?this.aliadoVisto():null,m=this.elFora||(this.elFora=document.getElementById("h-fora"));if(this.foraPronto||(this.foraPronto=!0,m.onclick=g=>{let _=g.target.closest("button");if(!_)return;let y=this.J;_.dataset.f==="ordem"&&this.radial(),_.dataset.f==="troca"&&(y.visto=(y.visto||0)+1),_.dataset.f==="rapido"&&(y.rapido=!y.rapido,_.setAttribute("aria-pressed",y.rapido?"true":"false"))}),document.getElementById("jogo").classList.toggle("fora",p),m.hidden=!p,p){let g=t.ativos(e.time).length;m.querySelector("span").innerHTML=x?`Voc\xEA ${e.estado==="salvo"?"saiu em seguran\xE7a":"est\xE1 fora desta rodada"}. Agora voc\xEA comanda: vendo <b>${x.nome}</b>.`:`Sua equipe ${e.estado==="salvo"?"j\xE1 saiu":"est\xE1 fora"}. O rel\xF3gio corre acelerado at\xE9 o fim da rodada.`,m.querySelector("div").hidden=!x,m.querySelector("[data-f=troca]").hidden=g<2}else this.J.rapido&&(this.J.rapido=!1,m.querySelector("[data-f=rapido]").setAttribute("aria-pressed","false"))}let u="",f="";if(t.o.modo==="dominio"){let p=t.mapa.setores;if(u='<div class="g9">'+[7,6,2,1,0,8,3,5,4].map(m=>{let g=i.s[m],_=g.dono>=0?s[g.dono].cor:"rgba(120,130,150,.55)",y=g.neut>0?g.neut:g.prog,M=g.de>=0?s[g.de].cor:"#fff";return`<i class="${e.setor===m?"eu ":""}${g.disputa?"disp":""}" style="background:${_};${g.dono>=0?"color:#0a1226;text-shadow:none":""}">${_T(p[m].nome)}${y>0?`<u style="width:${Math.round(y*100)}%;background:${M}"></u>`:""}</i>`}).join("")+"</div>",u+='<div class="dom">'+[e.time,1-e.time].map(m=>`<span style="color:${s[m].cor}">${s[m].curto} ${i.dominio(m)}%</span><span>\xD7 ${i.fator(m).toFixed(2).replace(".",",")}</span>`).join("")+"</div>",e.setor>=0){let m=i.s[e.setor],g=m.disputa?"Setor em disputa: o progresso parou.":m.dono===e.time?"Setor da sua equipe.":m.dono<0?"Conquistando\u2026":"Tirando o setor da outra equipe\u2026";f=`<b>${p[e.setor].nome}</b> (${p[e.setor].peso}%): ${g}`}else f="Fora dos setores. Entre na casa ou v\xE1 para um dos jardins laterais."}else if(t.o.modo==="zero"){let p=i.ativa(),x=e.time===p,m;t.fase==="preparo"||t.fase==="contagem"?m=x?"V\xE1 at\xE9 uma base azul e segure Interagir para ativar o n\xFAcleo.":i.plano[e.id]!==void 0?`Voc\xEA come\xE7a por <b>${t.mapa.zero[i.plano[e.id]].nome}</b>. Os aliados dividem as outras bases.`:"A outra equipe est\xE1 escondendo o n\xFAcleo. Escolha por onde voc\xEA come\xE7a a busca.":x?m=e.estado==="salvo"?"Voc\xEA saiu. Falta o tempo zerar.":`N\xFAcleo em <b>${t.mapa.zero[i.nucleo].nome}</b>. Defenda e saia pelo portal verde antes do zero.`:m=i.achado?`N\xFAcleo em <b>${t.mapa.zero[i.nucleo].nome}</b>. Segure Interagir l\xE1 e resolva o painel.`:"Chegue perto das bases azuis para descobrir onde est\xE1 o n\xFAcleo.",f=m,u='<div class="vit" style="flex-wrap:wrap">'+i.bases.map(_=>{let y=t.mapa.zero[_],M=x&&i.nucleo===_||!x&&i.achado&&i.nucleo===_,T=!x&&i.vistas.has(_)&&i.nucleo!==_;return`<i style="flex:1 1 30%;border-color:${M?"#ff4a3d":T?"#555":"#66e6ff"};opacity:${T?.5:1}">${M?"\u25CF ":T?"\u2715 ":""}${y.nome}</i>`}).join("")+"</div>";let g=_=>t.ch.filter(y=>y.time===_&&y.estado==="salvo").length;u+=`<div class="o">Em seguran\xE7a: <span style="color:${s[0].cor}">${s[0].curto} ${g(0)}</span> \xB7 <span style="color:${s[1].cor}">${s[1].curto} ${g(1)}</span></div>`}else if(t.o.modo==="resgate"){let p=i.resgate(),x=e.time===p,m={autonoma:"#7dffa8",assustada:"#ffd65a",transporte:"#ff7a7a"},g={autonoma:"Acompanha",assustada:"Assustada",transporte:"Transporte"};f=x?e.carrega?"Leve at\xE9 o portal verde e fique 2 s l\xE1.":"Ache as pessoas, segure Interagir e leve ao portal verde.":"Impe\xE7a a chegada ao portal verde. As pessoas n\xE3o podem ser atingidas.",u='<div class="vit">'+i.v.map(_=>{let y=_.estado==="extraida"?"\u2713 Saiu":_.estado==="espera"?_.vista||!x?_.local:"N\xE3o vista":"A caminho";return`<i style="border-color:${m[_.tipo]};opacity:${_.estado==="extraida"?.55:1}">${g[_.tipo]}<br>${y}</i>`}).join("")+`</div><div class="o">De p\xE9: <span style="color:${s[0].cor}">${s[0].curto} ${t.ativos(0).length}</span> \xB7 <span style="color:${s[1].cor}">${s[1].curto} ${t.ativos(1).length}</span></div>`}else u=`<div class="o">Acertos: <b>${e.st.acertos}</b> \xB7 Derrubados: <b>${i.acertos}</b></div>`,f="Acerte os alvos que se movem. O lan\xE7ador alcan\xE7a 8 passos: a mira fica vermelha quando o alvo est\xE1 no alcance.";{let p=t.o.modo==="zero"||t.o.modo==="resgate";p!==this.largo&&(this.largo=p,document.getElementById("jogo").classList.toggle("largo",p))}u!==this.objKey&&(this.objKey=u,n.obj.innerHTML=u),f!==this.dicaKey&&(this.dicaKey=f,n.dica.innerHTML=f)}fazPlantas(){let t=this.J.world.nav,e=.25,n=[[1e9,-1e9,1e9,-1e9],[1e9,-1e9,1e9,-1e9]];this.nos=[[],[]];for(let f=0;f<t.n;f++){let p=t.y(f)<3?0:1,x=t.x(f),m=t.z(f);if(this.nos[p].push(f),this.J.mapa.setorNo[f]<0)continue;let g=n[p];g[0]=Math.min(g[0],x),g[1]=Math.max(g[1],x),g[2]=Math.min(g[2],m),g[3]=Math.max(g[3],m)}this.pCx=n;let i=2.2,s=30,o=52,a=34,c=n.map(f=>f[1]-f[0]+2*i),l=n.map(f=>f[3]-f[2]+2*i),h=Math.min((1500-s*3)/(c[0]+c[1]),13);this.pk=h,this.pP=e;let d=Math.ceil(Math.max(l[0],l[1])*h)+o+a,u=Math.ceil((c[0]+c[1])*h)+s*3;this.pW=u,this.pH=d,this.pOrig=[0,1].map(f=>({x:s+(f?c[0]*h+s:0)-(n[f][0]-i)*h,z:o+(d-o-a-l[f]*h)/2-(n[f][2]-i)*h,cx:s+(f?c[0]*h+s:0)+c[f]*h/2})),this.pCentro=[{},{}];for(let f of[0,1]){let p={};for(let x of this.nos[f]){let m=this.J.mapa.setorNo[x];if(m<0)continue;let g=p[m]||(p[m]=[0,0,0]);g[0]+=t.x(x),g[1]+=t.z(x),g[2]++}for(let x in p)p[x][2]>60&&(this.pCentro[f][x]=[p[x][0]/p[x][2],p[x][1]/p[x][2]])}this.plantas=!0,this.pFundo=document.createElement("canvas"),this.pFundo.width=u,this.pFundo.height=d}fazPergaminho(){let t=this.pW,e=this.pH,n=document.createElement("canvas");n.width=t,n.height=e;let i=n.getContext("2d");i.fillStyle="#dcc79c",i.fillRect(0,0,t,e);let s=i.createRadialGradient(t/2,e/2,e*.25,t/2,e/2,t*.62);s.addColorStop(0,"rgba(240,226,190,.9)"),s.addColorStop(1,"rgba(150,112,62,.75)"),i.fillStyle=s,i.fillRect(0,0,t,e);let o=7,a=()=>(o=o*16807%2147483647,o/2147483647);for(let l=0;l<2600;l++){i.fillStyle=`rgba(${90+a()*40|0},${60+a()*30|0},30,${.03+a()*.05})`;let h=1+a()*5;i.fillRect(a()*t,a()*e,h,h*(.4+a()))}for(let l=0;l<14;l++){i.strokeStyle=`rgba(110,78,40,${.05+a()*.06})`,i.lineWidth=1+a()*2,i.beginPath();let h=a()*e;i.moveTo(0,h),i.bezierCurveTo(t*.3,h+a()*30-15,t*.7,h+a()*30-15,t,h+a()*20-10),i.stroke()}i.strokeStyle="#3a2a18",i.lineWidth=4,i.strokeRect(8,8,t-16,e-16),i.lineWidth=1.5,i.strokeRect(15,15,t-30,e-30);for(let[l,h]of[[15,15],[t-15,15],[15,e-15],[t-15,e-15]])i.fillStyle="#3a2a18",i.beginPath(),i.moveTo(l,h-9),i.lineTo(l+9,h),i.lineTo(l,h+9),i.lineTo(l-9,h),i.closePath(),i.fill(),i.fillStyle="#c9a24a",i.beginPath(),i.arc(l,h,3,0,7),i.fill();let c=(l,h)=>{i.font="900 23px Cinzel,Georgia,serif",i.textAlign="center",i.fillStyle="#2c1e10",i.fillText(l,h,40);let d=i.measureText(l).width/2+12;i.strokeStyle="#2c1e10",i.lineWidth=2;for(let u of[-1,1])i.beginPath(),i.moveTo(h+u*d,32),i.lineTo(h+u*(d+44),32),i.stroke(),i.beginPath(),i.arc(h+u*(d+50),32,3,0,7),i.fill()};c("T\xC9RREO E JARDINS",this.pOrig[0].cx),c("1\xBA ANDAR",this.pOrig[1].cx);{let l=t-62,h=e-62;i.save(),i.translate(l,h),i.strokeStyle="#3a2a18",i.fillStyle="#3a2a18",i.lineWidth=1.5,i.beginPath(),i.arc(0,0,30,0,7),i.stroke(),i.beginPath(),i.arc(0,0,24,0,7),i.stroke();for(let d=0;d<8;d++){i.rotate(Math.PI/4);let u=d%2?36:20;i.beginPath(),i.moveTo(0,-u),i.lineTo(5,0),i.lineTo(-5,0),i.closePath(),d%2?i.fill():i.stroke()}i.restore(),i.font="900 15px Cinzel,serif",i.textAlign="center",i.fillStyle="#2c1e10",i.fillText("N",l,h-40)}return i.font="900 13px Cinzel,serif",i.textAlign="left",i.fillStyle="rgba(44,30,16,.8)",i.fillText("A CASA DA COSTA \xB7 1867",30,e-26),n}fazParedes(){let t=this.J.world.nav,e=this.pk,n=this.pP,i=document.createElement("canvas");i.width=this.pW,i.height=this.pH;let s=i.getContext("2d");s.lineCap="round";for(let o of[0,1]){let a=this.pOrig[o],c=this.pCx[o],l=new Set,h=u=>Math.round(u/n);for(let u of this.nos[o])l.add(h(t.x(u))+","+h(t.z(u)));let d=[];for(let u of this.nos[o]){let f=t.x(u),p=t.z(u);if(f<c[0]-2||f>c[1]+2||p<c[2]-2||p>c[3]+2)continue;let x=h(f),m=h(p),g=a.x+x*n*e,_=a.z+m*n*e,y=n*e/2;l.has(x-1+","+m)||d.push([g-y,_-y,g-y,_+y]),l.has(x+1+","+m)||d.push([g+y,_-y,g+y,_+y]),l.has(x+","+(m-1))||d.push([g-y,_-y,g+y,_-y]),l.has(x+","+(m+1))||d.push([g-y,_+y,g+y,_+y])}for(let[u,f,p]of[["rgba(60,38,16,.45)",5,5],["#2c1e10",3.2,0]]){s.strokeStyle=u,s.lineWidth=f,s.beginPath();for(let x of d)s.moveTo(x[0],x[1]+p),s.lineTo(x[2],x[3]+p);s.stroke()}}return i}pintaChao(){let t=this.m,e=this.J.world.nav,n=t.equipes,i=this.pk,s=Math.ceil(this.pP*i)+1,o=t.o.modo==="dominio",a=o?t.modo.s.map(l=>l.dono).join(""):"x";if(a===this.plantaKey)return;this.plantaKey=a,this.pPerg||(this.pPerg=this.fazPergaminho(),this.pPar=this.fazParedes());let c=this.pFundo.getContext("2d");c.clearRect(0,0,this.pW,this.pH),c.drawImage(this.pPerg,0,0);for(let l of[0,1]){let h=this.pOrig[l],d=this.pCx[l];for(let u of this.nos[l]){let f=this.J.mapa.setorNo[u],p=e.x(u),x=e.z(u);if(p<d[0]-2||p>d[1]+2||x<d[2]-2||x>d[3]+2)continue;let m=o&&f>=0?t.modo.s[f].dono:-1;c.fillStyle=m>=0?n[m].cor:f>=0?"#f4ead0":"#cdb98d";let g=Math.round(h.x+p*i-s/2),_=Math.round(h.z+x*i-s/2);c.fillRect(g,_,s,s)}}c.drawImage(this.pPar,0,0)}desenhaMapa(){let t=this.m,e=t.humano,n=this.el.mapa,i=t.equipes,s=this.J.ajustes;(n.width!==this.pW||n.height!==this.pH)&&(n.width=this.pW,n.height=this.pH,this.pCaixa="");{let u=this.el.planta,f=u.clientWidth-16,p=u.clientHeight-14,x=f+"x"+p;if(x!==this.pCaixa){this.pCaixa=x;let m=Math.min(f/this.pW,p/this.pH);n.style.width=Math.floor(this.pW*m)+"px",n.style.height=Math.floor(this.pH*m)+"px"}}this.pintaChao();let o=n.getContext("2d");o.clearRect(0,0,this.pW,this.pH),o.drawImage(this.pFundo,0,0);let a=this.pk,c=u=>u<3?0:1,l=u=>this.pOrig[c(u.y)].x+u.x*a,h=u=>this.pOrig[c(u.y)].z+u.z*a,d=(u,f,p,x="#2c1e10",m=19,g="Nunito,sans-serif")=>{o.font=`900 ${m}px ${g}`,o.textAlign="center",o.lineWidth=5,o.strokeStyle=x==="#2c1e10"||x==="#7a2414"?"rgba(246,236,208,.92)":"rgba(30,20,10,.9)",o.lineJoin="round",o.strokeText(u,f,p),o.fillStyle=x,o.fillText(u,f,p)};if(t.o.modo==="dominio"&&s.mapaNomes!==!1)for(let u of[0,1])for(let f in this.pCentro[u]){let p=this.pCentro[u][f],x=t.mapa.setores[f],m=this.pOrig[u],g=q0(x.nome),_=m.z+p[1]*a-(g.length*19+18)/2+15;{o.font="900 17px Cinzel,Georgia,serif";let y=Math.max(...g.map(v=>o.measureText(v.toUpperCase()).width),44)+16,M=g.length*19+24,T=m.x+p[0]*a-y/2,b=_-18;o.fillStyle="rgba(248,239,214,.88)",o.strokeStyle="rgba(44,30,16,.75)",o.lineWidth=1.5,o.beginPath(),o.roundRect(T,b,y,M,6),o.fill(),o.stroke()}g.forEach((y,M)=>d(y.toUpperCase(),m.x+p[0]*a,_+M*19,"#2c1e10",17,"Cinzel,Georgia,serif")),d(x.peso+"%",m.x+p[0]*a,_+g.length*19+1,"#7a2414",18)}if(t.o.modo==="zero"){let u=t.modo,f=e.time===u.ativa();for(let p of u.bases){let x=t.mapa.zero[p].pos,m=u.nucleo===p&&(f||u.achado),g=!f&&u.vistas.has(p)&&u.nucleo!==p;if(o.fillStyle=m?"#ff4a3d":g?"#667":"#66e6ff",o.strokeStyle="#0a1226",o.lineWidth=3,o.beginPath(),o.arc(l(x),h(x),m?15:11,0,7),o.fill(),o.stroke(),s.mapaNomes!==!1){let _=q0(t.mapa.zero[p].nome);_.forEach((y,M)=>d(y.toUpperCase(),l(x),h(x)-20-(_.length-1-M)*17,"#2c1e10",15,"Cinzel,Georgia,serif"))}}}if((t.o.modo==="zero"||t.o.modo==="resgate")&&t.mapa.portais.forEach((u,f)=>{t.o.modo==="resgate"&&f||(o.strokeStyle="#1f9a52",o.lineWidth=6,o.beginPath(),o.arc(l(u.pos),h(u.pos),16,0,7),o.stroke(),d(t.o.modo==="zero"?"Sa\xEDda":"Extra\xE7\xE3o",l(u.pos),h(u.pos)-22,"#0e5a2c"))}),t.o.modo==="resgate")for(let u of t.modo.v)u.estado==="extraida"||!u.vista&&e.time===t.modo.resgate()||(o.fillStyle={autonoma:"#7dffa8",assustada:"#ffd65a",transporte:"#ff7a7a"}[u.tipo],o.strokeStyle="#0a1226",o.lineWidth=3,o.fillRect(l(u.pos)-9,h(u.pos)-9,18,18),o.strokeRect(l(u.pos)-9,h(u.pos)-9,18,18));for(let u of t.sinais)u.time===e.time&&(o.strokeStyle="#ffd24a",o.lineWidth=5,o.beginPath(),o.arc(l(u.pos),h(u.pos),15+(8-u.t)%2*7,0,7),o.stroke());for(let u of t.ch){if(u.time!==e.time||u.estado!=="ativo"&&u.estado!=="caido")continue;o.save(),o.translate(l(u.pos),h(u.pos)),o.rotate(-u.yaw),o.fillStyle=u===e?"#fff":i[u.time].cor,o.strokeStyle="#1a1008",o.lineWidth=4;let f=u===e?1.25:1;o.beginPath(),o.moveTo(0,-17*f),o.lineTo(12*f,12*f),o.lineTo(0,6*f),o.lineTo(-12*f,12*f),o.closePath(),o.fill(),o.stroke(),o.restore(),d(u===e?"VOC\xCA":u.nome,l(u.pos),h(u.pos)+32,"#2c1e10",16)}}aliadoVisto(){let t=this.m,e=t.humano,n=t.ativos(e.time);return n.length?n[(this.J.visto||0)%n.length]:null}radial(){let t=this.m;if(!t||t.fase==="fim"||this.painelAberto)return;let e=t.humano,n=e.estado==="fora"||e.estado==="salvo";if(e.estado!=="ativo"&&!(n&&t.fase==="jogo"&&this.aliadoVisto()))return;if(this.radialAberto)return this.fechaRadial();if(n){if(this.tSinal&&performance.now()-this.tSinal<2e3){this.feed("Espere 2 s entre uma ordem e outra.");return}this.radialAberto=!0,this.radialNovo=!1,this.tRadial=performance.now();let s=this.el.radial;s.hidden=!1;let a=[["reagrupar","\u{1F501}","Reagrupar em "+this.aliadoVisto().nome],["aguarde","\u270B","Aguardem"],["avance","\u26A1","Avancem"]];s.innerHTML='<div class="com">'+a.map(c=>`<button class="b3" data-o="${c[0]}">${c[1]} ${c[2]}</button>`).join("")+"</div>",s.onclick=c=>{if(performance.now()-this.tRadial<350)return;let l=c.target.closest("button"),h=this.aliadoVisto();l&&h&&(t.sinal(e,l.dataset.o,h.pos,h),this.feed("Voc\xEA: "+l.textContent.trim().replace(/^\S+\s/,"")),this.tSinal=performance.now()),this.fechaRadial()};return}if(this.tSinal&&performance.now()-this.tSinal<2e3){this.feed("Espere 2 s entre um sinal e outro.");return}this.radialAberto=!0,this.tRadial=performance.now(),this.J.controles.solta(),document.pointerLockElement&&document.exitPointerLock();let i=this.el.radial;i.hidden=!1,this.radialNovo=!0,addEventListener("pointerdown",()=>{this.radialNovo=!1},{once:!0,capture:!0}),i.innerHTML="<div>"+xh.map(s=>`<button class="b3" data-o="${s.id}">${s.icone} ${s.nome}</button>`).join("")+"</div>",i.onclick=s=>{if(this.radialNovo||performance.now()-this.tRadial<350)return;let o=s.target.closest("button");if(o){let a=t.humano,c=a.pos;if(o.dataset.o==="investigue"){let l=t.olho(a,G0),h=t.direcao(a.cmd.yaw,a.cmd.pitch,W0),d=t.world.raySolid(l,h,40);c=d?d.point.clone():l.clone().addScaledVector(h,12)}t.sinal(a,o.dataset.o,c),this.feed(`Voc\xEA: ${xh.find(l=>l.id===o.dataset.o).nome}`),this.tSinal=performance.now()}this.fechaRadial()}}fechaRadial(){this.radialAberto=!1,this.el.radial.hidden=!0}pausa(t){let e=this.el.pausa;if(e.hidden=!t,!t)return;let n=this.J;e.innerHTML='<div class="cx pn" style="text-align:center"><div class="tit" style="font-size:26px;color:var(--ouro);margin-bottom:10px">Pausa</div><div class="chips" style="justify-content:center"><button class="b3" data-a="segue">Continuar</button><button class="b3 escuro" data-a="aj">Ajustes</button><button class="b3 escuro" data-a="man">Como jogar</button><button class="b3 escuro" data-a="sai">Sair da partida</button></div></div>',e.onclick=i=>{let s=i.target.closest("button");s&&(n.som.toca("toque"),s.dataset.a==="segue"&&n.pausa(),s.dataset.a==="sai"&&(e.hidden=!0,n.pausado=!1,n.sai()),s.dataset.a==="aj"&&(e.hidden=!0,n.telas.ajustes(()=>{n.telas.fecha(),this.pausa(!0)})),s.dataset.a==="man"&&(e.hidden=!0,n.telas.manual(!1)))}}abrePainel(){let t=this.m,e=t.modo;this.painelAberto=!0,this.J.controles.solta(),document.pointerLockElement&&document.exitPointerLock(),this.pn={sel:[0,0,0],revelado:e.revelado},this.el.painel.hidden=!1,this.desenhaPainel()}fechaPainel(){this.pn&&this.pn.timer&&clearInterval(this.pn.timer),this.painelAberto=!1,this.el.painel.hidden=!0,this.pn=null;let t=this.m;t&&t.humano.inter&&t.humano.inter.aberto&&(t.humano.inter=null)}desenhaPainel(t=""){let e=this.m,n=e.modo,i=this.pn,s=this.el.painel,o=n.codigo.map((a,c)=>c===n.oculto&&!i.revelado?"?":a).join(" \u2022 ");s.innerHTML=`<div class="cx pn pz"><div style="display:flex;align-items:center;gap:10px;margin-bottom:4px"><h3 style="flex:1;margin:0">Painel do n\xFAcleo \xB7 o rel\xF3gio n\xE3o para</h3><button class="b3 escuro" data-a="fecha" style="padding:6px 12px">Fechar</button></div>
      <div class="pz2"><div><div class="dica">${o}</div><div class="cil">${[0,1,2].map(a=>`<div><button class="b3 escuro" data-up="${a}">\u25B2</button><b>${i.sel[a]}</b><button class="b3 escuro" data-dn="${a}">\u25BC</button></div>`).join("")}</div></div>
      <div><div id="pn-mini"><p class="nota" style="text-align:center;margin:0 0 8px">${t||(i.revelado?"Gire os tr\xEAs cilindros at\xE9 formar o c\xF3digo e confirme.":"Falta um n\xFAmero. Ven\xE7a o desafio para descobrir.")}</p></div>
      <div class="chips" style="justify-content:center" id="pn-acoes">${i.revelado?"":'<button class="b3 azul" data-a="desafio">Descobrir o n\xFAmero</button>'}<button class="b3" data-a="confirma">Confirmar</button></div></div></div></div>`,s.onclick=a=>{let c=a.target.closest("button");if(!(!c||i.travado)){if(this.J.som.toca("toque"),c.dataset.up!==void 0)i.sel[+c.dataset.up]=(i.sel[+c.dataset.up]+1)%10,this.desenhaPainel();else if(c.dataset.dn!==void 0)i.sel[+c.dataset.dn]=(i.sel[+c.dataset.dn]+9)%10,this.desenhaPainel();else if(c.dataset.a==="fecha")this.fechaPainel();else if(c.dataset.a==="desafio")this.desafio();else if(c.dataset.a==="confirma")if(i.sel.every((l,h)=>l===n.codigo[h])){let l=e.humano;this.painelAberto=!1,this.el.painel.hidden=!0,n.resolve(l)}else this.J.som.toca("vazio"),this.desenhaPainel("C\xF3digo errado. Confira os cilindros.")}}}desafio(){let t=this.m,e=t.modo,n=this.pn,i=this.el.painel.querySelector("#pn-mini"),s=this.el.painel.querySelector("[data-a=desafio]");s&&(s.hidden=!0);let o=()=>{n.revelado=!0,e.revelado=!0,this.J.som.toca("confirma"),this.desenhaPainel(`O n\xFAmero que faltava \xE9 ${e.codigo[e.oculto]}.`)},a=()=>{e.erros++,n.travado=!0,this.J.som.toca("vazio"),i.innerHTML='<p class="nota" style="text-align:center">Errou. O desafio recome\xE7a em 2 s.</p>',setTimeout(()=>{this.pn===n&&(n.travado=!1,this.desafio())},2e3)};if(n.timer&&clearInterval(n.timer),e.mini==="memoria"){let c=Array.from({length:5},()=>Math.floor(Math.random()*10)),l=Math.floor(Math.random()*5);i.innerHTML=`<p class="nota" style="text-align:center">Mem\xF3ria: guarde o n\xFAmero marcado.</p><div class="mini-g" style="grid-template-columns:repeat(5,50px)">${c.map((h,d)=>`<button class="b3 ${d===l?"":"escuro"}" style="width:50px;height:50px" disabled>${h}</button>`).join("")}</div>`,n.travado=!0,setTimeout(()=>{if(this.pn!==n)return;n.travado=!1;let h=new Set([c[l]]);for(;h.size<4;)h.add(Math.floor(Math.random()*10));let d=[...h].sort(()=>Math.random()-.5);i.innerHTML=`<p class="nota" style="text-align:center">Qual era o n\xFAmero marcado?</p><div class="mini-g" style="grid-template-columns:repeat(4,58px)">${d.map(u=>`<button class="b3 azul" data-m="${u}">${u}</button>`).join("")}</div>`,i.onclick=u=>{let f=u.target.closest("[data-m]");f&&(u.stopPropagation(),(+f.dataset.m===c[l]?o:a)())}},2e3)}else if(e.mini==="percepcao"){let c=Math.floor(Math.random()*9),l=5+Math.floor(Math.random()*2),h=d=>`<svg viewBox="0 0 48 48" width="44"><polygon points="${Array.from({length:d},(f,p)=>{let x=p/d*6.283-1.57;return`${24+17*Math.cos(x)},${24+17*Math.sin(x)}`}).join(" ")}" fill="none" stroke="#bff3ff" stroke-width="3.5" stroke-linejoin="round"/></svg>`;i.innerHTML=`<p class="nota" style="text-align:center">Percep\xE7\xE3o: toque na figura diferente.</p><div class="mini-g">${Array.from({length:9},(d,u)=>`<button class="b3 escuro" data-m="${u}">${h(u===c?l+1:l)}</button>`).join("")}</div>`,i.onclick=d=>{let u=d.target.closest("[data-m]");u&&(d.stopPropagation(),(+u.dataset.m===c?o:a)())}}else{let c=20+Math.random()*55,l=16;i.innerHTML=`<p class="nota" style="text-align:center">Sincronia: pare o cursor dentro da faixa verde.</p><div class="sinc"><i style="left:${c}%;width:${l}%"></i><u></u></div><div class="chips" style="justify-content:center"><button class="b3 azul" data-m="1">Parar</button></div>`;let h=i.querySelector("u"),d=0,u=1;n.timer=setInterval(()=>{d+=u*2.2,(d>98||d<0)&&(u=-u),h.style.left=d+"%"},16),i.onclick=f=>{f.target.closest("[data-m]")&&(f.stopPropagation(),clearInterval(n.timer),n.timer=null,(d>=c&&d<=c+l?o:a)())}}}};var ou="?v="+ls,ja={navCortes:[[-14.3,-3.4,-14.3,.85]],id:"casa",nome:"A Casa da Costa",arquivos:{glb:"assets/casa.glb"+ou,col:"assets/casa-col.bin"+ou,los:"assets/casa-los.bin"+ou,nav:"assets/casa-nav.bin"+ou},limites:{x:[-21,20.8],z:[-21.7,25.9]},ceu:10404838,neblina:[12178410,40,110],bases:[{nome:"Canto noroeste",pontos:[[-17.2,-13.6],[-15.4,-15.2],[-13.6,-13.6]],olhar:[.6,.8]},{nome:"Canto sudeste",pontos:[[11.2,21.4],[13,23],[14.8,21.4]],olhar:[-.6,-.8]}],portais:[{nome:"Portal noroeste",p:[-14.6,-11.2]},{nome:"Portal sudeste",p:[12.4,18.8]}],setores:[{id:"jardim",nome:"Jardim interno",rets:[[-3.8,4.9,-7.8,4.95]],y:[-1,3]},{id:"oeste",nome:"Ala oeste",rets:[[-12.45,-3.8,-8.3,5.1]],y:[-1,3]},{id:"leste",nome:"Ala leste",rets:[[4.9,10.7,-7.8,3.4],[-3.8,10.7,-12.3,-7.8]],y:[-1,3]},{id:"vestibulo",nome:"Vest\xEDbulo",rets:[[-12.45,-1,5.1,15.7],[-3.8,-1,4.95,5.1]],y:[-1,3]},{id:"salas",nome:"Salas",rets:[[-1,12.7,4.95,15.7],[4.9,12.7,3.4,4.95]],y:[-1,3]},{id:"cimasul",nome:"Quartos do sul",rets:[[-13.5,13,4.9,16]],y:[3,8]},{id:"cimaoeste",nome:"Quartos do oeste",rets:[[-13.5,13,-9,4.9]],y:[3,8]},{id:"joeste",nome:"Jardim oeste",rets:[[-17.5,-12.45,-9,16]],y:[-1.5,3]},{id:"jleste",nome:"Jardim leste",rets:[[10.7,17.5,-13,3.4],[12.7,17.5,3.4,16]],y:[-1.5,3]}],zero:[{nome:"Sala do rel\xF3gio",p:[-8.2,.5,-4.2]},{nome:"Biblioteca",p:[-7.4,.5,2.2]},{nome:"Rouparia",p:[7,.5,-5.4]},{nome:"Sala de jantar",p:[8.4,.5,7.6]},{nome:"Sala de visitas",p:[2.2,.5,9]},{nome:"Jardim interno",p:[.6,.5,-1.6]},{nome:"Quarto sul",p:[-2.9,4,9.2]},{nome:"Sala de mapas",p:[-7.4,4,10.6]}],vitimas:[{nome:"Sala do rel\xF3gio",p:[-9,.5,-3]},{nome:"Biblioteca",p:[-6.2,.5,3.4]},{nome:"Lavanderia",p:[7.2,.5,1.4]},{nome:"Sala de estar",p:[-3,.5,11.4]},{nome:"Cozinha",p:[6.6,.5,-10.9]},{nome:"Quarto leste",p:[1.6,4,8.4]},{nome:"Quarto oeste",p:[-7.6,4,2.4]},{nome:"Sala de jantar",p:[8.6,.5,9.4]}],props:[{tipo:"tampa",pos:[.24,.52,-9.05],tam:[1.2,.06,1.5],cor:5979430}],treino:{alvos:[[-10,-11.5],[-7,-15],[-17,-7],[-12,-17.5],[-4,-13]]}};var vT=ls,_s={le(r,t){try{let e=localStorage.getItem("dragon-arena:"+r);return e?JSON.parse(e):t}catch{return t}},grava(r,t){try{localStorage.setItem("dragon-arena:"+r,JSON.stringify(t))}catch{}}},Ka=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,$0=_s.le("ajustes",{}),Xe=Object.assign(ep(),{assist:Ka},$0);($0.v||0)<5&&(Xe.v=5,Xe.modo="lado",Xe.b={});var Dt={ajustes:Xe,guarda:_s,toque:Ka,VERSAO:vT,partida:null,pausado:!1,vel:1,confronto:_s.le("confronto",0)%Zr.length,escolha:Object.assign({modo:"dominio",nivel:0,lado:0},_s.le("escolha",{}))};window.__J=Dt;var Za=r=>document.querySelector(r);function Y0(){k0(Xe),document.body.classList.toggle("mouse",!Ka),Yn(Xe),_s.grava("ajustes",Xe),Dt.cena&&(Dt.cena.fovBase=Xe.fov,Dt.cena.semArma=!Xe.arma,Dt.cena.redimensiona()),Dt.partida&&(Dt.partida.o.assist=Xe.assist,Dt.partida.o.assistV=Xe.assist&&Ka)}Dt.aplica=Y0;Dt.padrao=ep;Y0();var sp=new nu(Xe);Dt.som=sp;var On=new su(Dt);Dt.telas=On;var an,au,cu,Ve,wn;async function yT(){On.carregando(0,"Abrindo a arena\u2026");try{let r=async i=>{let s=await fetch(i);if(!s.ok)throw new Error(i);return s.arrayBuffer()},[t,e,n]=await Promise.all([r(ja.arquivos.col),r(ja.arquivos.los),r(ja.arquivos.nav)]);On.carregando(.3,"Montando A Casa da Costa\u2026"),au=new Hh({col:t,los:e,nav:n}),cu=new $h(au,ja),Dt.world=au,Dt.mapa=cu,an=new Qh(Za("#cena"),Xe.qualidade),Dt.cena=an,an.fovBase=Xe.fov,an.semArma=!Xe.arma,an.redimensiona(),await an.carrega(cu,i=>On.carregando(.3+.6*Math.min(1,i),"Montando A Casa da Costa\u2026")),Ve=new eu(Za("#jogo"),Xe),Dt.controles=Ve,wn=new ru(Dt),Dt.hud=wn,Ve.aoPausa=i=>K0(i),Ve.aoTela=()=>Z0(),Ve.aoSinal=()=>wn.radial(),Ve.aoAjustes=()=>{!Dt.partida||Dt.partida.fase==="fim"||On.raiz.classList.contains("on")||(wn.pausa(!1),Dt.pausado=!0,Ve.solta(),document.pointerLockElement&&document.exitPointerLock(),On.ajustes(()=>{On.fecha(),Za("#jogo").hidden=!1,Dt.pausado=!1,Ve.repousa()}))},addEventListener("resize",()=>{an.redimensiona(),wn.redimensiona(),!Ve.joy&&!Ve.pad&&Yn(Xe)}),requestAnimationFrame(Q0),window.__pronto=!0,_s.le("manualVisto",!1)?On.inicio():On.manual(!0)}catch(r){console.error(r),On.erro("N\xE3o deu para abrir a arena. Confira a internet e toque para tentar de novo.")}}var j0=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);function J0(){let r=j0();for(let t of document.querySelectorAll('[data-btn="tela"],[data-a="tela"]'))t.setAttribute("aria-pressed",r?"true":"false"),t.setAttribute("aria-label",r?"Sair da tela cheia":"Tela cheia")}document.addEventListener("fullscreenchange",J0);document.addEventListener("webkitfullscreenchange",J0);function Z0(){sp.toca("toque");let r=document.documentElement,t=()=>On.aviso("Este navegador n\xE3o liberou a tela cheia. O jogo j\xE1 ocupa toda a \xE1rea vis\xEDvel.");if(j0()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}let e=r.requestFullscreen||r.webkitRequestFullscreen;if(e)try{let n=e.call(r,{navigationUI:"hide"});n&&n.catch&&n.then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(t)}catch{t()}else t()}Dt.telaCheia=Z0;function K0(r){let t=Dt.partida;!t||t.fase==="fim"||r===!0&&Dt.pausado||(Dt.pausado=r===!0?!0:!Dt.pausado,Ve.solta(),document.pointerLockElement&&document.exitPointerLock(),wn.pausa(Dt.pausado))}Dt.pausa=K0;Dt.comeca=r=>{if(Dt.tComeca&&performance.now()-Dt.tComeca<700)return;Dt.tComeca=performance.now(),sp.liga();let t=Zr[Dt.confronto],e=r.treino?[t[r.lado],t[1-r.lado]]:t.slice(),n=r.treino?0:r.lado,i=(Date.now()&268435455)+Math.floor(Math.random()*1e3),s=new Yh(au,cu,{modo:r.modo,equipes:e,lado:n,humano:!0,nivel:r.nivel,seed:i,assist:Xe.assist,assistV:Xe.assist&&Ka,perfis:r.perfis,piloto:window.__piloto||void 0});Dt.partida=s,Dt.opcoes=r,Dt.pausado=!1,Dt.vel=1,Dt.visto=0,Dt.rapido=!1,Ja=0;let o=s.humano;Ve.yaw=o.yaw,Ve.pitch=0,Ve.solta(),an.preparaPartida(s),wn.prepara(s),On.fecha(),Za("#jogo").hidden=!1,Ve.ativo=!0,Ve.repousa(),_s.grava("escolha",{modo:r.modo,nivel:r.nivel,lado:r.lado})};Dt.sai=()=>{Dt.partida=null,Ve.ativo=!1,Ve.solta(),document.pointerLockElement&&document.exitPointerLock(),Za("#jogo").hidden=!0,an.limpaPartida(),an.m=null,On.inicio()};Dt.proximoConfronto=()=>{Dt.confronto=(Dt.confronto+1)%Zr.length,_s.grava("confronto",Dt.confronto)};Dt.sorteiaPerfis=()=>{let r=Xs.map(t=>t.id);for(let t=r.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[r[t],r[e]]=[r[e],r[t]]}return r.slice(0,5)};Dt.passo=()=>{let r=Dt.partida,t=r.humano;Ve.ativo=(r.fase==="jogo"||r.fase==="preparo"||r.fase==="contagem")&&!wn.painelAberto&&!wn.radialAberto,Ve.ativo?Ve.aplica(t.cmd):(t.cmd.mx=t.cmd.mz=0,t.cmd.tiro=!1,t.cmd.interagir=!!wn.painelAberto),wn.painelAberto&&(t.cmd.interagir=!0),r.passo();for(let e of r.ev)an.aoEvento(e),wn.aoEvento(e);r.ev.length=0};var X0=performance.now(),Ja=0,ip=0;function Q0(r){requestAnimationFrame(Q0);let t=Math.min(.1,(r-X0)/1e3);X0=r;let e=Dt.partida;if(!e){ip+=t*.07,an.m=null,an.cam.rotation.order="XYZ",an.cam.position.set(Math.cos(ip)*34,15,Math.sin(ip)*34+2),an.cam.lookAt(0,3,2),an.desenha(t,{});return}let n=e.humano;if(!Dt.pausado){{let c=(n.estado==="fora"||n.estado==="salvo")&&e.fase==="jogo";Dt.vel=c?e.ativos(n.time).length?Dt.rapido?4:1:6:1}Ja+=t*Dt.vel;let a=0;for(;Ja>=yt.STEP&&a++<8;)Ja-=yt.STEP,Dt.passo();a>=8&&(Ja=0)}let i=n.estado==="ativo",s=i&&!Xe.calmo?Math.sin(e.t*11)*.025*Math.min(1,Math.hypot(n.vel.x,n.vel.z)/yt.SPEED):0,o={primeira:i,balanco:s};i||(o={primeira:!1,alvo:n.estado==="caido"?n:wn.aliadoVisto()||e.ch.find(c=>c.estado==="ativo")||n,balanco:0}),an.desenha(Dt.pausado?0:t*Dt.vel,o),wn.atualiza(t)}yT();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
