(()=>{var Yv=Object.create;var Ym=Object.defineProperty;var qv=Object.getOwnPropertyDescriptor;var Zv=Object.getOwnPropertyNames;var $v=Object.getPrototypeOf,Kv=Object.prototype.hasOwnProperty;var lc=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);var Jv=(s,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Zv(t))!Kv.call(s,n)&&n!==e&&Ym(s,n,{get:()=>t[n],enumerable:!(i=qv(t,n))||i.enumerable});return s};var cc=(s,t,e)=>(e=s!=null?Yv($v(s)):{},Jv(t||!s||!s.__esModule?Ym(e,"default",{value:s,enumerable:!0}):e,s));var gv=lc(()=>{});var _v=lc(()=>{});var xv=lc(()=>{});var vv=lc(()=>{});var Ud="170",Jr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},jr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jv=0,qm=1,Qv=2;var sg=1,Od=2,Fs=3,ms=0,fi=1,Pe=2,ps=0,Qo=1,on=2,Zm=3,$m=4,ty=5,Vr=100,ey=101,iy=102,ny=103,sy=104,ry=200,oy=201,ay=202,ly=203,gf=204,_f=205,cy=206,hy=207,uy=208,fy=209,dy=210,py=211,my=212,gy=213,_y=214,xf=0,vf=1,yf=2,na=3,Mf=4,Sf=5,bf=6,Ef=7,rg=0,xy=1,vy=2,fr=0,Bd=1,kd=2,zd=3,xl=4,yy=5,Hd=6,Vd=7;var og=300,sa=301,ra=302,wf=303,Tf=304,ph=306,dr=1e3,Wr=1001,Af=1002,Sn=1003,My=1004;var hc=1005;var Mn=1006,Bu=1007;var Ns=1008;var ks=1009,ag=1010,lg=1011,hl=1012,Gd=1013,Xr=1014,ds=1015,Oi=1016,Wd=1017,Xd=1018,oa=1020,cg=35902,hg=1021,ug=1022,Jn=1023,fg=1024,dg=1025,ta=1026,aa=1027,Yd=1028,qd=1029,pg=1030,Zd=1031;var $d=1033,zc=33776,Hc=33777,Vc=33778,Gc=33779,Df=35840,Cf=35841,Rf=35842,Pf=35843,If=36196,Lf=37492,Ff=37496,Nf=37808,Uf=37809,Of=37810,Bf=37811,kf=37812,zf=37813,Hf=37814,Vf=37815,Gf=37816,Wf=37817,Xf=37818,Yf=37819,qf=37820,Zf=37821,Wc=36492,$f=36494,Kf=36495,mg=36283,Jf=36284,jf=36285,Qf=36286;var Xc=2300,td=2301,ku=2302,Km=2400,Jm=2401,jm=2402;var Sy=3200,by=3201;var gg=0,Ey=1,hr="",wi="srgb",xa="srgb-linear",mh="linear",Se="srgb";var Lo=7680;var Qm=519,wy=512,Ty=513,Ay=514,_g=515,Dy=516,Cy=517,Ry=518,Py=519,ed=35044;var t0="300 es",Us=2e3,Yc=2001,zs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e0=1234567,al=Math.PI/180,ul=180/Math.PI;function Os(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fi[s&255]+Fi[s>>8&255]+Fi[s>>16&255]+Fi[s>>24&255]+"-"+Fi[t&255]+Fi[t>>8&255]+"-"+Fi[t>>16&15|64]+Fi[t>>24&255]+"-"+Fi[e&63|128]+Fi[e>>8&255]+"-"+Fi[e>>16&255]+Fi[e>>24&255]+Fi[i&255]+Fi[i>>8&255]+Fi[i>>16&255]+Fi[i>>24&255]).toLowerCase()}function yi(s,t,e){return Math.max(t,Math.min(e,s))}function Kd(s,t){return(s%t+t)%t}function Iy(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Ly(s,t,e){return s!==t?(e-s)/(t-s):0}function ll(s,t,e){return(1-e)*s+e*t}function Fy(s,t,e,i){return ll(s,t,1-Math.exp(-e*i))}function Ny(s,t=1){return t-Math.abs(Kd(s,t*2)-t)}function Uy(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Oy(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function By(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ky(s,t){return s+Math.random()*(t-s)}function zy(s){return s*(.5-Math.random())}function Hy(s){s!==void 0&&(e0=s);let t=e0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vy(s){return s*al}function Gy(s){return s*ul}function Wy(s){return(s&s-1)===0&&s!==0}function Xy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qy(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Kn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var xg={DEG2RAD:al,RAD2DEG:ul,generateUUID:Os,clamp:yi,euclideanModulo:Kd,mapLinear:Iy,inverseLerp:Ly,lerp:ll,damp:Fy,pingpong:Ny,smoothstep:Uy,smootherstep:Oy,randInt:By,randFloat:ky,randFloatSpread:zy,seededRandom:Hy,degToRad:Vy,radToDeg:Gy,isPowerOfTwo:Wy,ceilPowerOfTwo:Xy,floorPowerOfTwo:Yy,setQuaternionFromProperEuler:qy,normalize:Ee,denormalize:Kn},ct=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(yi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],p=n[3],m=n[6],v=n[1],y=n[4],x=n[7],w=n[2],E=n[5],b=n[8];return r[0]=o*_+a*v+l*w,r[3]=o*p+a*y+l*E,r[6]=o*m+a*x+l*b,r[1]=c*_+h*v+u*w,r[4]=c*p+h*y+u*E,r[7]=c*m+h*x+u*b,r[2]=d*_+f*v+g*w,r[5]=d*p+f*y+g*E,r[8]=d*m+f*x+g*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(a*i-n*o)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zu.makeScale(t,e)),this}rotate(t){return this.premultiply(zu.makeRotation(-t)),this}translate(t,e){return this.premultiply(zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zu=new Kt;function vg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zy(){let s=fl("canvas");return s.style.display="block",s}var i0={};function rl(s){s in i0||(i0[s]=!0,console.warn(s))}function $y(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ky(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jy(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fe={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?mh:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ea(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var n0=[.64,.33,.3,.6,.15,.06],s0=[.2126,.7152,.0722],r0=[.3127,.329],o0=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a0=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[xa]:{primaries:n0,whitePoint:r0,transfer:mh,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:s0,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:n0,whitePoint:r0,transfer:Se,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:s0,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}});var Fo,id=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fo===void 0&&(Fo=fl("canvas")),Fo.width=t.width,Fo.height=t.height;let i=Fo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bs(e[i]/255)*255):e[i]=Bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jy=0,qc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Hu(n[o].image)):r.push(Hu(n[o]))}else r=Hu(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Hu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qy=0,Zi=class s extends zs{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Wr,n=Wr,r=Mn,o=Ns,a=Jn,l=ks,c=s.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Os(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==og)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Wr:t.x=t.x<0?0:1;break;case Af:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Wr:t.y=t.y<0?0:1;break;case Af:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zi.DEFAULT_IMAGE=null;Zi.DEFAULT_MAPPING=og;Zi.DEFAULT_ANISOTROPY=1;var Ie=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(f+1)/2,w=(m+1)/2,E=(h+d)/4,b=(u+_)/4,T=(g+p)/4;return y>x&&y>w?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=E/i,r=b/i):x>w?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=E/n,r=T/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=b/r,n=T/r),this.set(i,n,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nd=class extends zs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Zi(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends nd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zc=class extends Zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sd=class extends Zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a,m=l*d+c*f+h*g+u*_,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,m*v);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}let x=a*v;if(l=l*p+d*x,c=c*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yi(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(l0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(l0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vu.copy(this).projectOnVector(t),this.sub(Vu)}reflect(t){return this.sub(Vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(yi(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new I,l0=new bn,Hs=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uc.copy(i.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($a),fc.subVectors(this.max,$a),No.subVectors(t.a,$a),Uo.subVectors(t.b,$a),Oo.subVectors(t.c,$a),sr.subVectors(Uo,No),rr.subVectors(Oo,Uo),Nr.subVectors(No,Oo);let e=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Nr.z,Nr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Nr.z,0,-Nr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Nr.y,Nr.x,0];return!Gu(e,No,Uo,Oo,fc)||(e=[1,0,0,0,1,0,0,0,1],!Gu(e,No,Uo,Oo,fc))?!1:(dc.crossVectors(sr,rr),e=[dc.x,dc.y,dc.z],Gu(e,No,Uo,Oo,fc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cs=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,uc=new Hs,No=new I,Uo=new I,Oo=new I,sr=new I,rr=new I,Nr=new I,$a=new I,fc=new I,dc=new I,Ur=new I;function Gu(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Ur.fromArray(s,r);let a=n.x*Math.abs(Ur.x)+n.y*Math.abs(Ur.y)+n.z*Math.abs(Ur.z),l=t.dot(Ur),c=e.dot(Ur),h=i.dot(Ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var t1=new Hs,Ka=new I,Wu=new I,Vs=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):t1.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ka.subVectors(t,this.center);let e=Ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ka,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ka.copy(t.center).add(Wu)),this.expandByPoint(Ka.copy(t.center).sub(Wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rs=new I,Xu=new I,pc=new I,or=new I,Yu=new I,mc=new I,qu=new I,Yr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Xu.copy(t).add(e).multiplyScalar(.5),pc.copy(e).sub(t).normalize(),or.copy(this.origin).sub(Xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pc),a=or.dot(this.direction),l=-or.dot(pc),c=or.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Xu).addScaledVector(pc,d),f}intersectSphere(t,e){Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),n=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,n,r){Yu.subVectors(e,t),mc.subVectors(i,t),qu.crossVectors(Yu,mc);let o=this.direction.dot(qu),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,t);let l=a*this.direction.dot(mc.crossVectors(or,mc));if(l<0)return null;let c=a*this.direction.dot(Yu.cross(or));if(c<0||l+c>o)return null;let h=-a*or.dot(qu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,_,p)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Bo.setFromMatrixColumn(t,0).length(),r=1/Bo.setFromMatrixColumn(t,1).length(),o=1/Bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e1,t,i1)}lookAt(t,e,i){let n=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),ar.crossVectors(i,xn),ar.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),ar.crossVectors(i,xn)),ar.normalize(),gc.crossVectors(xn,ar),n[0]=ar.x,n[4]=gc.x,n[8]=xn.x,n[1]=ar.y,n[5]=gc.y,n[9]=xn.y,n[2]=ar.z,n[6]=gc.z,n[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],v=i[3],y=i[7],x=i[11],w=i[15],E=n[0],b=n[4],T=n[8],S=n[12],M=n[1],C=n[5],P=n[9],U=n[13],F=n[2],z=n[6],k=n[10],q=n[14],H=n[3],et=n[7],L=n[11],nt=n[15];return r[0]=o*E+a*M+l*F+c*H,r[4]=o*b+a*C+l*z+c*et,r[8]=o*T+a*P+l*k+c*L,r[12]=o*S+a*U+l*q+c*nt,r[1]=h*E+u*M+d*F+f*H,r[5]=h*b+u*C+d*z+f*et,r[9]=h*T+u*P+d*k+f*L,r[13]=h*S+u*U+d*q+f*nt,r[2]=g*E+_*M+p*F+m*H,r[6]=g*b+_*C+p*z+m*et,r[10]=g*T+_*P+p*k+m*L,r[14]=g*S+_*U+p*q+m*nt,r[3]=v*E+y*M+x*F+w*H,r[7]=v*b+y*C+x*z+w*et,r[11]=v*T+y*P+x*k+w*L,r[15]=v*S+y*U+x*q+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+p*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],v=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,y=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,w=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,E=e*v+i*y+n*x+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return t[0]=v*b,t[1]=(_*d*r-u*p*r-_*n*f+i*p*f+u*n*m-i*d*m)*b,t[2]=(a*p*r-_*l*r+_*n*c-i*p*c-a*n*m+i*l*m)*b,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*b,t[4]=y*b,t[5]=(h*p*r-g*d*r+g*n*f-e*p*f-h*n*m+e*d*m)*b,t[6]=(g*l*r-o*p*r-g*n*c+e*p*c+o*n*m-e*l*m)*b,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*b,t[8]=x*b,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*m-e*u*m)*b,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*m+e*a*m)*b,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*b,t[12]=w*b,t[13]=(h*_*n-g*u*n+g*i*d-e*_*d-h*i*p+e*u*p)*b,t[14]=(g*a*n-o*_*n-g*i*l+e*_*l+o*i*p-e*a*p)*b,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*b,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,v=l*c,y=l*h,x=l*u,w=i.x,E=i.y,b=i.z;return n[0]=(1-(_+m))*w,n[1]=(f+x)*w,n[2]=(g-y)*w,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(d+m))*E,n[6]=(p+v)*E,n[7]=0,n[8]=(g+y)*b,n[9]=(p-v)*b,n[10]=(1-(d+_))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=Bo.set(n[0],n[1],n[2]).length(),o=Bo.set(n[4],n[5],n[6]).length(),a=Bo.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Us){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===Us)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yc)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Us){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h,g,_;if(a===Us)g=(o+r)*u,_=-2*u;else if(a===Yc)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bo=new I,Zn=new jt,e1=new I(0,0,0),i1=new I(1,1,1),ar=new I,gc=new I,xn=new I,c0=new jt,h0=new bn,gs=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(yi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-yi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return c0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return h0.setFromEuler(this),this.setFromQuaternion(h0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var $c=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n1=0,u0=new I,ko=new bn,Ps=new jt,_c=new I,Ja=new I,s1=new I,r1=new bn,f0=new I(1,0,0),d0=new I(0,1,0),p0=new I(0,0,1),m0={type:"added"},o1={type:"removed"},zo={type:"childadded",child:null},Zu={type:"childremoved",child:null},di=class s extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new gs,i=new bn,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Kt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.multiply(ko),this}rotateOnWorldAxis(t,e){return ko.setFromAxisAngle(t,e),this.quaternion.premultiply(ko),this}rotateX(t){return this.rotateOnAxis(f0,t)}rotateY(t){return this.rotateOnAxis(d0,t)}rotateZ(t){return this.rotateOnAxis(p0,t)}translateOnAxis(t,e){return u0.copy(t).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(f0,t)}translateY(t){return this.translateOnAxis(d0,t)}translateZ(t){return this.translateOnAxis(p0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_c.copy(t):_c.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(Ja,_c,this.up):Ps.lookAt(_c,Ja,this.up),this.quaternion.setFromRotationMatrix(Ps),n&&(Ps.extractRotation(n.matrixWorld),ko.setFromRotationMatrix(Ps),this.quaternion.premultiply(ko.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(m0),zo.child=t,this.dispatchEvent(zo),zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o1),Zu.child=t,this.dispatchEvent(Zu),Zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(m0),zo.child=t,this.dispatchEvent(zo),zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,t,s1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,r1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};di.DEFAULT_UP=new I(0,1,0);di.DEFAULT_MATRIX_AUTO_UPDATE=!0;di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new I,Is=new I,$u=new I,Ls=new I,Ho=new I,Vo=new I,g0=new I,Ku=new I,Ju=new I,ju=new I,Qu=new Ie,tf=new Ie,ef=new Ie,ur=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$n.subVectors(t,e),n.cross($n);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){$n.subVectors(n,e),Is.subVectors(i,e),$u.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Is),l=$n.dot($u),c=Is.dot(Is),h=Is.dot($u),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ls.x),l.addScaledVector(o,Ls.y),l.addScaledVector(a,Ls.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Qu.setScalar(0),tf.setScalar(0),ef.setScalar(0),Qu.fromBufferAttribute(t,e),tf.fromBufferAttribute(t,i),ef.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(tf,r.y),o.addScaledVector(ef,r.z),o}static isFrontFacing(t,e,i,n){return $n.subVectors(i,e),Is.subVectors(t,e),$n.cross(Is).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),$n.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ho.subVectors(n,i),Vo.subVectors(r,i),Ku.subVectors(t,i);let l=Ho.dot(Ku),c=Vo.dot(Ku);if(l<=0&&c<=0)return e.copy(i);Ju.subVectors(t,n);let h=Ho.dot(Ju),u=Vo.dot(Ju);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ho,o);ju.subVectors(t,r);let f=Ho.dot(ju),g=Vo.dot(ju);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Vo,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return g0.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(g0,a);let m=1/(p+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(Ho,o).addScaledVector(Vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},xc={h:0,s:0,l:0};function nf(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=Kd(t,1),e=yi(e,0,1),i=yi(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nf(o,r,t+1/3),this.g=nf(o,r,t),this.b=nf(o,r,t-1/3)}return fe.toWorkingColorSpace(this,n),this}setStyle(t,e=wi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){let i=yg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return fe.fromWorkingColorSpace(Ni.copy(this),t),Math.round(yi(Ni.r*255,0,255))*65536+Math.round(yi(Ni.g*255,0,255))*256+Math.round(yi(Ni.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Ni.copy(this),e);let i=Ni.r,n=Ni.g,r=Ni.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Ni.copy(this),e),t.r=Ni.r,t.g=Ni.g,t.b=Ni.b,t}getStyle(t=wi){fe.fromWorkingColorSpace(Ni.copy(this),t);let e=Ni.r,i=Ni.g,n=Ni.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(lr),this.setHSL(lr.h+t,lr.s+e,lr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(lr),t.getHSL(xc);let i=ll(lr.h,xc.h,e),n=ll(lr.s,xc.s,e),r=ll(lr.l,xc.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ni=new At;At.NAMES=yg;var a1=0,jn=class extends zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Os(),this.name="",this.blending=Qo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gf,this.blendDst=_f,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qo&&(i.blending=this.blending),this.side!==ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gf&&(i.blendSrc=this.blendSrc),this.blendDst!==_f&&(i.blendDst=this.blendDst),this.blendEquation!==Vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Lo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Lo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mi=class extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=rg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ri=new I,vc=new ct,oi=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=ds,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vc.fromBufferAttribute(this,e),vc.applyMatrix3(t),this.setXY(e,vc.x,vc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix3(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ed&&(t.usage=this.usage),t}};var Kc=class extends oi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jc=class extends oi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends oi{constructor(t,e,i){super(new Float32Array(t),e,i)}},l1=0,Nn=new jt,sf=new di,Go=new I,vn=new Hs,ja=new Hs,vi=new I,Le=class s extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?Jc:Kc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return sf.lookAt(t),sf.updateMatrix(),this.applyMatrix4(sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ja.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(vn.min,ja.min),vn.expandByPoint(vi),vi.addVectors(vn.max,ja.max),vn.expandByPoint(vi)):(vn.expandByPoint(ja.min),vn.expandByPoint(ja.max))}vn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(t,c),vi.add(Go)),n=Math.max(n,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,d=new ct,f=new ct,g=new ct,_=new I,p=new I;function m(T,S,M){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[S].add(_),a[M].add(_),l[T].add(p),l[S].add(p),l[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,S=v.length;T<S;++T){let M=v[T],C=M.start,P=M.count;for(let U=C,F=C+P;U<F;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new I,x=new I,w=new I,E=new I;function b(T){w.fromBufferAttribute(n,T),E.copy(w);let S=a[T];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),x.crossVectors(E,S);let C=x.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,S=v.length;T<S;++T){let M=v[T],C=M.start,P=M.count;for(let U=C,F=C+P;U<F;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new oi(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_0=new jt,Or=new Yr,yc=new Vs,x0=new I,Mc=new I,Sc=new I,bc=new I,rf=new I,Ec=new I,v0=new I,wc=new I,Jt=class extends di{constructor(t=new Le,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(rf.fromBufferAttribute(u,t),o?Ec.addScaledVector(rf,h):Ec.addScaledVector(rf.sub(e),h))}e.add(Ec)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(r),Or.copy(t.ray).recast(t.near),!(yc.containsPoint(Or.origin)===!1&&(Or.intersectSphere(yc,x0)===null||Or.origin.distanceToSquared(x0)>(t.far-t.near)**2))&&(_0.copy(r).invert(),Or.copy(t.ray).applyMatrix4(_0),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Or)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let E=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);n=Tc(this,m,t,i,c,h,u,E,b,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);n=Tc(this,o,t,i,c,h,u,v,y,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let E=x,b=x+1,T=x+2;n=Tc(this,m,t,i,c,h,u,E,b,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let v=p,y=p+1,x=p+2;n=Tc(this,o,t,i,c,h,u,v,y,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function c1(s,t,e,i,n,r,o,a){let l;if(t.side===fi?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ms,a),l===null)return null;wc.copy(a),wc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wc);return c<e.near||c>e.far?null:{distance:c,point:wc.clone(),object:s}}function Tc(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Mc),s.getVertexPosition(l,Sc),s.getVertexPosition(c,bc);let h=c1(s,t,e,i,Mc,Sc,bc,v0);if(h){let u=new I;ur.getBarycoord(v0,Mc,Sc,bc,u),n&&(h.uv=ur.getInterpolatedAttribute(n,a,l,c,u,new ct)),r&&(h.uv1=ur.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=ur.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};ur.getNormal(Mc,Sc,bc,d.normal),h.face=d,h.barycoord=u}return h}var Gs=class s extends Le{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,p,m,v,y,x,w,E,b,T,S){let M=x/b,C=w/T,P=x/2,U=w/2,F=E/2,z=b+1,k=T+1,q=0,H=0,et=new I;for(let L=0;L<k;L++){let nt=L*C-U;for(let Mt=0;Mt<z;Mt++){let Nt=Mt*M-P;et[_]=Nt*v,et[p]=nt*y,et[m]=F,c.push(et.x,et.y,et.z),et[_]=0,et[p]=0,et[m]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(Mt/b),u.push(1-L/T),q+=1}}for(let L=0;L<T;L++)for(let nt=0;nt<b;nt++){let Mt=d+nt+z*L,Nt=d+nt+z*(L+1),Z=d+(nt+1)+z*(L+1),it=d+(nt+1)+z*L;l.push(Mt,Nt,it),l.push(Nt,Z,it),H+=6}a.addGroup(f,H,S),f+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function la(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function qi(s){let t={};for(let e=0;e<s.length;e++){let i=la(s[e]);for(let n in i)t[n]=i[n]}return t}function h1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mg(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var _s={clone:la,merge:qi},u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=la(t.uniforms),this.uniformsGroups=h1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},jc=class extends di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new I,y0=new ct,M0=new ct,Ti=class extends jc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,y0,M0),e.subVectors(M0,y0)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wo=-90,Xo=1,rd=class extends di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(Wo,Xo,t,e);n.layers=this.layers,this.add(n);let r=new Ti(Wo,Xo,t,e);r.layers=this.layers,this.add(r);let o=new Ti(Wo,Xo,t,e);o.layers=this.layers,this.add(o);let a=new Ti(Wo,Xo,t,e);a.layers=this.layers,this.add(a);let l=new Ti(Wo,Xo,t,e);l.layers=this.layers,this.add(l);let c=new Ti(Wo,Xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Us)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qc=class extends Zi{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:sa,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},od=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gs(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:la(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:ps});r.uniforms.tEquirect.value=e;let o=new Jt(n,r),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Mn),new rd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},of=new I,d1=new I,p1=new Kt,yn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=of.subVectors(i,e).cross(d1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(of),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p1.getNormalMatrix(t),n=this.coplanarPoint(of).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new Vs,Ac=new I,dl=class{constructor(t=new yn,e=new yn,i=new yn,n=new yn,r=new yn,o=new yn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Us){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],_=n[10],p=n[11],m=n[12],v=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-r,d-c,p-f,x-m).normalize(),i[1].setComponents(l+r,d+c,p+f,x+m).normalize(),i[2].setComponents(l+o,d+h,p+g,x+v).normalize(),i[3].setComponents(l-o,d-h,p-g,x-v).normalize(),i[4].setComponents(l-a,d-u,p-_,x-y).normalize(),e===Us)i[5].setComponents(l+a,d+u,p+_,x+y).normalize();else if(e===Yc)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(t){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(t.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ac.x=n.normal.x>0?t.max.x:t.min.x,Ac.y=n.normal.y>0?t.max.y:t.min.y,Ac.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ac)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Sg(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function m1(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Ai=class s extends Le{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let v=m*d-o;for(let y=0;y<c;y++){let x=y*u-r;g.push(x,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,x=v+c*(m+1),w=v+1+c*(m+1),E=v+1+c*m;f.push(y,x,E),f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,x1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,b1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,k1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,z1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,H1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,pM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mM=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_M=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wM=`#if defined( USE_POINTS_UV )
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
#endif`,TM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`#ifdef USE_MORPHTARGETS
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
#endif`,IM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,FM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,NM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,BM=`#ifdef USE_NORMALMAP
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
#endif`,kM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,XM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,QM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,tS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,eS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iS=`#ifdef USE_SKINNING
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
#endif`,nS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sS=`#ifdef USE_SKINNING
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
#endif`,rS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hS=`#ifdef USE_TRANSMISSION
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
#endif`,uS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gS=`uniform sampler2D t2D;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MS=`#include <common>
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
}`,SS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bS=`#define DISTANCE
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
}`,ES=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`uniform float scale;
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
}`,DS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,RS=`uniform vec3 diffuse;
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
}`,PS=`#define LAMBERT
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
}`,IS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,LS=`#define MATCAP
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
}`,FS=`#define MATCAP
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
}`,NS=`#define NORMAL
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
}`,US=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OS=`#define PHONG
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
}`,BS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kS=`#define STANDARD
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
}`,zS=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,HS=`#define TOON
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
}`,VS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,GS=`uniform float size;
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
}`,WS=`uniform vec3 diffuse;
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
}`,XS=`#include <common>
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
}`,YS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qS=`uniform float rotation;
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
}`,ZS=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:g1,alphahash_pars_fragment:_1,alphamap_fragment:x1,alphamap_pars_fragment:v1,alphatest_fragment:y1,alphatest_pars_fragment:M1,aomap_fragment:S1,aomap_pars_fragment:b1,batching_pars_vertex:E1,batching_vertex:w1,begin_vertex:T1,beginnormal_vertex:A1,bsdfs:D1,iridescence_fragment:C1,bumpmap_pars_fragment:R1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:F1,color_fragment:N1,color_pars_fragment:U1,color_pars_vertex:O1,color_vertex:B1,common:k1,cube_uv_reflection_fragment:z1,defaultnormal_vertex:H1,displacementmap_pars_vertex:V1,displacementmap_vertex:G1,emissivemap_fragment:W1,emissivemap_pars_fragment:X1,colorspace_fragment:Y1,colorspace_pars_fragment:q1,envmap_fragment:Z1,envmap_common_pars_fragment:$1,envmap_pars_fragment:K1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:lM,envmap_vertex:j1,fog_vertex:Q1,fog_pars_vertex:tM,fog_fragment:eM,fog_pars_fragment:iM,gradientmap_pars_fragment:nM,lightmap_pars_fragment:sM,lights_lambert_fragment:rM,lights_lambert_pars_fragment:oM,lights_pars_begin:aM,lights_toon_fragment:cM,lights_toon_pars_fragment:hM,lights_phong_fragment:uM,lights_phong_pars_fragment:fM,lights_physical_fragment:dM,lights_physical_pars_fragment:pM,lights_fragment_begin:mM,lights_fragment_maps:gM,lights_fragment_end:_M,logdepthbuf_fragment:xM,logdepthbuf_pars_fragment:vM,logdepthbuf_pars_vertex:yM,logdepthbuf_vertex:MM,map_fragment:SM,map_pars_fragment:bM,map_particle_fragment:EM,map_particle_pars_fragment:wM,metalnessmap_fragment:TM,metalnessmap_pars_fragment:AM,morphinstance_vertex:DM,morphcolor_vertex:CM,morphnormal_vertex:RM,morphtarget_pars_vertex:PM,morphtarget_vertex:IM,normal_fragment_begin:LM,normal_fragment_maps:FM,normal_pars_fragment:NM,normal_pars_vertex:UM,normal_vertex:OM,normalmap_pars_fragment:BM,clearcoat_normal_fragment_begin:kM,clearcoat_normal_fragment_maps:zM,clearcoat_pars_fragment:HM,iridescence_pars_fragment:VM,opaque_fragment:GM,packing:WM,premultiplied_alpha_fragment:XM,project_vertex:YM,dithering_fragment:qM,dithering_pars_fragment:ZM,roughnessmap_fragment:$M,roughnessmap_pars_fragment:KM,shadowmap_pars_fragment:JM,shadowmap_pars_vertex:jM,shadowmap_vertex:QM,shadowmask_pars_fragment:tS,skinbase_vertex:eS,skinning_pars_vertex:iS,skinning_vertex:nS,skinnormal_vertex:sS,specularmap_fragment:rS,specularmap_pars_fragment:oS,tonemapping_fragment:aS,tonemapping_pars_fragment:lS,transmission_fragment:cS,transmission_pars_fragment:hS,uv_pars_fragment:uS,uv_pars_vertex:fS,uv_vertex:dS,worldpos_vertex:pS,background_vert:mS,background_frag:gS,backgroundCube_vert:_S,backgroundCube_frag:xS,cube_vert:vS,cube_frag:yS,depth_vert:MS,depth_frag:SS,distanceRGBA_vert:bS,distanceRGBA_frag:ES,equirect_vert:wS,equirect_frag:TS,linedashed_vert:AS,linedashed_frag:DS,meshbasic_vert:CS,meshbasic_frag:RS,meshlambert_vert:PS,meshlambert_frag:IS,meshmatcap_vert:LS,meshmatcap_frag:FS,meshnormal_vert:NS,meshnormal_frag:US,meshphong_vert:OS,meshphong_frag:BS,meshphysical_vert:kS,meshphysical_frag:zS,meshtoon_vert:HS,meshtoon_frag:VS,points_vert:GS,points_frag:WS,shadow_vert:XS,shadow_frag:YS,sprite_vert:qS,sprite_frag:ZS},vt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},fs={basic:{uniforms:qi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:qi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new At(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:qi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:qi([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:qi([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new At(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:qi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:qi([vt.points,vt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:qi([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:qi([vt.common,vt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:qi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:qi([vt.sprite,vt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:qi([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:qi([vt.lights,vt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};fs.physical={uniforms:qi([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Dc={r:0,b:0,g:0},kr=new gs,$S=new jt;function KS(s,t,e,i,n,r,o){let a=new At(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,x=g(v);x===null?m(a,l):x&&x.isColor&&(m(x,1),y=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===ph)?(h===void 0&&(h=new Jt(new Gs(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:la(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),kr.copy(y.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($S.makeRotationFromEuler(kr)),h.material.toneMapped=fe.getTransfer(x.colorSpace)!==Se,(u!==x||d!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new Ai(2,2),new me({name:"BackgroundMaterial",uniforms:la(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(Dc,Mg(s)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(a,l)},render:_,addToRenderList:p}}function JS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(M,C,P,U,F){let z=!1,k=u(U,P,C);r!==k&&(r=k,c(r.object)),z=f(M,U,P,F),z&&g(M,U,P,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(M,C,P,U),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,P){let U=P.wireframe===!0,F=i[M.id];F===void 0&&(F={},i[M.id]=F);let z=F[C.id];z===void 0&&(z={},F[C.id]=z);let k=z[U];return k===void 0&&(k=d(l()),z[U]=k),k}function d(M){let C=[],P=[],U=[];for(let F=0;F<e;F++)C[F]=0,P[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,C,P,U){let F=r.attributes,z=C.attributes,k=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let L=F[H],nt=z[H];if(nt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),L===void 0||L.attribute!==nt||nt&&L.data!==nt.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(M,C,P,U){let F={},z=C.attributes,k=0,q=P.getAttributes();for(let H in q)if(q[H].location>=0){let L=z[H];L===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let nt={};nt.attribute=L,L&&L.data&&(nt.data=L.data),F[H]=nt,k++}r.attributes=F,r.attributesNum=k,r.index=U}function _(){let M=r.newAttributes;for(let C=0,P=M.length;C<P;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){let P=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;P[M]=1,U[M]===0&&(s.enableVertexAttribArray(M),U[M]=1),F[M]!==C&&(s.vertexAttribDivisor(M,C),F[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let P=0,U=C.length;P<U;P++)C[P]!==M[P]&&(s.disableVertexAttribArray(P),C[P]=0)}function y(M,C,P,U,F,z,k){k===!0?s.vertexAttribIPointer(M,C,P,F,z):s.vertexAttribPointer(M,C,P,U,F,z)}function x(M,C,P,U){_();let F=U.attributes,z=P.getAttributes(),k=C.defaultAttributeValues;for(let q in z){let H=z[q];if(H.location>=0){let et=F[q];if(et===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let L=et.normalized,nt=et.itemSize,Mt=t.get(et);if(Mt===void 0)continue;let Nt=Mt.buffer,Z=Mt.type,it=Mt.bytesPerElement,rt=Z===s.INT||Z===s.UNSIGNED_INT||et.gpuType===Gd;if(et.isInterleavedBufferAttribute){let st=et.data,Et=st.stride,Ct=et.offset;if(st.isInstancedInterleavedBuffer){for(let Xt=0;Xt<H.locationSize;Xt++)m(H.location+Xt,st.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Xt=0;Xt<H.locationSize;Xt++)p(H.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let Xt=0;Xt<H.locationSize;Xt++)y(H.location+Xt,nt/H.locationSize,Z,L,Et*it,(Ct+nt/H.locationSize*Xt)*it,rt)}else{if(et.isInstancedBufferAttribute){for(let st=0;st<H.locationSize;st++)m(H.location+st,et.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let st=0;st<H.locationSize;st++)p(H.location+st);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let st=0;st<H.locationSize;st++)y(H.location+st,nt/H.locationSize,Z,L,nt*it,nt/H.locationSize*st*it,rt)}}else if(k!==void 0){let L=k[q];if(L!==void 0)switch(L.length){case 2:s.vertexAttrib2fv(H.location,L);break;case 3:s.vertexAttrib3fv(H.location,L);break;case 4:s.vertexAttrib4fv(H.location,L);break;default:s.vertexAttrib1fv(H.location,L)}}}}v()}function w(){T();for(let M in i){let C=i[M];for(let P in C){let U=C[P];for(let F in U)h(U[F].object),delete U[F];delete C[P]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let P in C){let U=C[P];for(let F in U)h(U[F].object),delete U[F];delete C[P]}delete i[M.id]}function b(M){for(let C in i){let P=i[C];if(P[M.id]===void 0)continue;let U=P[M.id];for(let F in U)h(U[F].object),delete U[F];delete P[M.id]}}function T(){S(),o=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function jS(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function QS(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(b){return!(b!==Jn&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let T=b===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ks&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ds&&!T)}function l(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:E}}function tb(s){let t=this,e=null,i=0,n=!1,r=!1,o=new yn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,y=v*4,x=m.clippingState||null;l.value=x,x=h(g,d,y,f);for(let w=0;w!==y;++w)x[w]=e[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function eb(s){let t=new WeakMap;function e(o,a){return a===wf?o.mapping=sa:a===Tf&&(o.mapping=ra),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wf||a===Tf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new od(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ca=class extends jc{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jo=4,S0=[.125,.215,.35,.446,.526,.582],Gr=20,af=new ca,b0=new At,lf=null,cf=0,hf=0,uf=!1,Hr=(1+Math.sqrt(5))/2,Yo=1/Hr,E0=[new I(-Hr,Yo,0),new I(Hr,Yo,0),new I(-Yo,0,Hr),new I(Yo,0,Hr),new I(0,Hr,-Yo),new I(0,Hr,Yo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ha=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lf,cf,hf),this._renderer.xr.enabled=uf,t.scissorTest=!1,Cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sa||t.mapping===ra?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lf=this._renderer.getRenderTarget(),cf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Oi,format:Jn,colorSpace:xa,depthBuffer:!1},n=w0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(r)),this._blurMaterial=nb(r,t,e)}return n}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,af)}_sceneToCubeUV(t,e,i,n){let a=new Ti(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(b0),h.toneMapping=fr,h.autoClear=!1;let f=new Mi({name:"PMREM.Background",side:fi,depthWrite:!1,depthTest:!1}),g=new Jt(new Gs,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(b0),_=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Cc(n,v*y,m>2?y:0,y,y),h.setRenderTarget(n),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===sa||t.mapping===ra;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=A0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=T0());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Cc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,af)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=E0[(n-r-1)%E0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gr-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Gr;p>Gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gr}`);let m=[],v=0;for(let b=0;b<Gr;++b){let T=b/_,S=Math.exp(-T*T/2);m.push(S),b===0?v+=S:b<p&&(v+=2*S)}for(let b=0;b<m.length;b++)m[b]=m[b]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let x=this._sizeLods[n],w=3*x*(n>y-jo?n-y+jo:0),E=4*(this._cubeSize-x);Cc(e,w,E,3*x,2*x),l.setRenderTarget(e),l.render(u,af)}};function ib(s){let t=[],e=[],i=[],n=s,r=s-jo+1+S0.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-jo?l=S0[o-s+jo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*f),y=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let E=0;E<f;E++){let b=E%3*2/3-1,T=E>2?0:-1,S=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];v.set(S,_*g*E),y.set(d,p*g*E);let M=[E,E,E,E,E,E];x.set(M,m*g*E)}let w=new Le;w.setAttribute("position",new oi(v,_)),w.setAttribute("uv",new oi(y,p)),w.setAttribute("faceIndex",new oi(x,m)),t.push(w),n>jo&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function w0(s,t,e){let i=new ai(s,t,e);return i.texture.mapping=ph,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Cc(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function nb(s,t,e){let i=new Float32Array(Gr),n=new I(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function T0(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function A0(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Jd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sb(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wf||l===Tf,h=l===sa||l===ra;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ha(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ha(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rb(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&rl("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ob(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){let w=v[y+0],E=v[y+1],b=v[y+2];d.push(w,E,E,b,b,w)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let w=y+0,E=y+1,b=y+2;d.push(w,E,E,b,b,w)}}else return;let p=new(vg(d)?Jc:Kc)(d,1);p.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ab(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,i,1)}function u(d,f,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*_[v];e.update(m,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function cb(s,t,e){let i=new WeakMap,n=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*w*4*u),b=new Zc(E,x,w,u);b.type=ds,b.needsUpdate=!0;let T=y*4;for(let M=0;M<u;M++){let C=p[M],P=m[M],U=v[M],F=x*w*4*M;for(let z=0;z<C.count;z++){let k=z*T;f===!0&&(n.fromBufferAttribute(C,z),E[F+k+0]=n.x,E[F+k+1]=n.y,E[F+k+2]=n.z,E[F+k+3]=0),g===!0&&(n.fromBufferAttribute(P,z),E[F+k+4]=n.x,E[F+k+5]=n.y,E[F+k+6]=n.z,E[F+k+7]=0),_===!0&&(n.fromBufferAttribute(U,z),E[F+k+8]=n.x,E[F+k+9]=n.y,E[F+k+10]=n.z,E[F+k+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:b,size:new ct(x,w)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function hb(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var th=class extends Zi{constructor(t,e,i,n,r,o,a,l,c,h=ta){if(h!==ta&&h!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ta&&(i=Xr),i===void 0&&h===aa&&(i=oa),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bg=new Zi,D0=new th(1,1),Eg=new Zc,wg=new sd,Tg=new Qc,C0=[],R0=[],P0=new Float32Array(16),I0=new Float32Array(9),L0=new Float32Array(4);function va(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=C0[n];if(r===void 0&&(r=new Float32Array(n),C0[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function pi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function mi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function gh(s,t){let e=R0[t];e===void 0&&(e=new Int32Array(t),R0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ub(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;s.uniform2fv(this.addr,t),mi(e,t)}}function db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pi(e,t))return;s.uniform3fv(this.addr,t),mi(e,t)}}function pb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;s.uniform4fv(this.addr,t),mi(e,t)}}function mb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;L0.set(i),s.uniformMatrix2fv(this.addr,!1,L0),mi(e,i)}}function gb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;I0.set(i),s.uniformMatrix3fv(this.addr,!1,I0),mi(e,i)}}function _b(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),mi(e,t)}else{if(pi(e,i))return;P0.set(i),s.uniformMatrix4fv(this.addr,!1,P0),mi(e,i)}}function xb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;s.uniform2iv(this.addr,t),mi(e,t)}}function yb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;s.uniform3iv(this.addr,t),mi(e,t)}}function Mb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;s.uniform4iv(this.addr,t),mi(e,t)}}function Sb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pi(e,t))return;s.uniform2uiv(this.addr,t),mi(e,t)}}function Eb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pi(e,t))return;s.uniform3uiv(this.addr,t),mi(e,t)}}function wb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pi(e,t))return;s.uniform4uiv(this.addr,t),mi(e,t)}}function Tb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(D0.compareFunction=_g,r=D0):r=bg,e.setTexture2D(t||r,n)}function Ab(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||wg,n)}function Db(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Tg,n)}function Cb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Eg,n)}function Rb(s){switch(s){case 5126:return ub;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return _b;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return Mb;case 5125:return Sb;case 36294:return bb;case 36295:return Eb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Cb}}function Pb(s,t){s.uniform1fv(this.addr,t)}function Ib(s,t){let e=va(t,this.size,2);s.uniform2fv(this.addr,e)}function Lb(s,t){let e=va(t,this.size,3);s.uniform3fv(this.addr,e)}function Fb(s,t){let e=va(t,this.size,4);s.uniform4fv(this.addr,e)}function Nb(s,t){let e=va(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ub(s,t){let e=va(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ob(s,t){let e=va(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bb(s,t){s.uniform1iv(this.addr,t)}function kb(s,t){s.uniform2iv(this.addr,t)}function zb(s,t){s.uniform3iv(this.addr,t)}function Hb(s,t){s.uniform4iv(this.addr,t)}function Vb(s,t){s.uniform1uiv(this.addr,t)}function Gb(s,t){s.uniform2uiv(this.addr,t)}function Wb(s,t){s.uniform3uiv(this.addr,t)}function Xb(s,t){s.uniform4uiv(this.addr,t)}function Yb(s,t,e){let i=this.cache,n=t.length,r=gh(e,n);pi(i,r)||(s.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||bg,r[o])}function qb(s,t,e){let i=this.cache,n=t.length,r=gh(e,n);pi(i,r)||(s.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||wg,r[o])}function Zb(s,t,e){let i=this.cache,n=t.length,r=gh(e,n);pi(i,r)||(s.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Tg,r[o])}function $b(s,t,e){let i=this.cache,n=t.length,r=gh(e,n);pi(i,r)||(s.uniform1iv(this.addr,r),mi(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Eg,r[o])}function Kb(s){switch(s){case 5126:return Pb;case 35664:return Ib;case 35665:return Lb;case 35666:return Fb;case 35674:return Nb;case 35675:return Ub;case 35676:return Ob;case 5124:case 35670:return Bb;case 35667:case 35671:return kb;case 35668:case 35672:return zb;case 35669:case 35673:return Hb;case 5125:return Vb;case 36294:return Gb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return $b}}var ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rb(e.type)}},ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kb(e.type)}},cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function F0(s,t){s.seq.push(t),s.map[t.id]=t}function Jb(s,t,e){let i=s.name,n=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),o=ff.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){F0(e,c===void 0?new ad(a,s,t):new ld(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new cd(a),F0(e,u)),e=u}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Jb(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function N0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var jb=37297,Qb=0;function tE(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var U0=new Kt;function eE(s){fe._getMatrix(U0,fe.workingColorSpace,s);let t=`mat3( ${U0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case mh:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function O0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+tE(s.getShaderSource(t),o)}else return n}function iE(s,t){let e=eE(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nE(s,t){let e;switch(t){case Bd:e="Linear";break;case kd:e="Reinhard";break;case zd:e="Cineon";break;case xl:e="ACESFilmic";break;case Hd:e="AgX";break;case Vd:e="Neutral";break;case yy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new I;function sE(){fe.getLuminanceCoefficients(Rc);let s=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function oE(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function aE(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ol(s){return s!==""}function B0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function k0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lE=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(s){return s.replace(lE,hE)}var cE=new Map;function hE(s,t){let e=ne[t];if(e===void 0){let i=cE.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hd(e)}var uE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(uE,fE)}function fE(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function H0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dE(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===sg?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fs&&(t="SHADOWMAP_TYPE_VSM"),t}function pE(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case sa:case ra:t="ENVMAP_TYPE_CUBE";break;case ph:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mE(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ra:t="ENVMAP_MODE_REFRACTION";break}return t}function gE(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rg:t="ENVMAP_BLENDING_MULTIPLY";break;case xy:t="ENVMAP_BLENDING_MIX";break;case vy:t="ENVMAP_BLENDING_ADD";break}return t}function _E(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function xE(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dE(e),c=pE(e),h=mE(e),u=gE(e),d=_E(e),f=rE(e),g=oE(r),_=n.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ol).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ol).join(`
`),m.length>0&&(m+=`
`)):(p=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),m=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fr?"#define TONE_MAPPING":"",e.toneMapping!==fr?ne.tonemapping_pars_fragment:"",e.toneMapping!==fr?nE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,iE("linearToOutputTexel",e.outputColorSpace),sE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ol).join(`
`)),o=hd(o),o=B0(o,e),o=k0(o,e),a=hd(a),a=B0(a,e),a=k0(a,e),o=z0(o),a=z0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===t0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===t0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,x=v+m+a,w=N0(n,n.VERTEX_SHADER,y),E=N0(n,n.FRAGMENT_SHADER,x);n.attachShader(_,w),n.attachShader(_,E),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function b(C){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(_).trim(),U=n.getShaderInfoLog(w).trim(),F=n.getShaderInfoLog(E).trim(),z=!0,k=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,w,E);else{let q=O0(n,w,"vertex"),H=O0(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+q+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||F==="")&&(k=!1);k&&(C.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:p},fragmentShader:{log:F,prefix:m}})}n.deleteShader(w),n.deleteShader(E),T=new ia(n,_),S=aE(n,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(_,jb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var vE=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fd(t),e.set(t,i)),i}},fd=class{constructor(t){this.id=vE++,this.code=t,this.usedTimes=0}};function yE(s,t,e,i,n,r,o){let a=new $c,l=new ud,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,C,P,U){let F=P.fog,z=U.geometry,k=S.isMeshStandardMaterial?P.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=q&&q.mapping===ph?q.image.height:null,et=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let L=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=L!==void 0?L.length:0,Mt=0;z.morphAttributes.position!==void 0&&(Mt=1),z.morphAttributes.normal!==void 0&&(Mt=2),z.morphAttributes.color!==void 0&&(Mt=3);let Nt,Z,it,rt;if(et){let yt=fs[et];Nt=yt.vertexShader,Z=yt.fragmentShader}else Nt=S.vertexShader,Z=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),rt=l.getFragmentShaderID(S);let st=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,Xt=U.isBatchedMesh===!0,ie=!!S.map,kt=!!S.matcap,Ut=!!q,O=!!S.aoMap,De=!!S.lightMap,Ht=!!S.bumpMap,G=!!S.normalMap,Dt=!!S.displacementMap,ue=!!S.emissiveMap,It=!!S.metalnessMap,R=!!S.roughnessMap,A=S.anisotropy>0,X=S.clearcoat>0,tt=S.dispersion>0,Q=S.iridescence>0,K=S.sheen>0,pt=S.transmission>0,ut=A&&!!S.anisotropyMap,_t=X&&!!S.clearcoatMap,Zt=X&&!!S.clearcoatNormalMap,ot=X&&!!S.clearcoatRoughnessMap,ht=Q&&!!S.iridescenceMap,Bt=Q&&!!S.iridescenceThicknessMap,Ot=K&&!!S.sheenColorMap,St=K&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,zt=!!S.specularColorMap,pe=!!S.specularIntensityMap,N=pt&&!!S.transmissionMap,dt=pt&&!!S.thicknessMap,$=!!S.gradientMap,j=!!S.alphaMap,ft=S.alphaTest>0,mt=!!S.alphaHash,Vt=!!S.extensions,ge=fr;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ge=s.toneMapping);let $e={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:Z,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:xa,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:kt,envMap:Ut,envMapMode:Ut&&q.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:De,bumpMap:Ht,normalMap:G,displacementMap:d&&Dt,emissiveMap:ue,normalMapObjectSpace:G&&S.normalMapType===Ey,normalMapTangentSpace:G&&S.normalMapType===gg,metalnessMap:It,roughnessMap:R,anisotropy:A,anisotropyMap:ut,clearcoat:X,clearcoatMap:_t,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:Q,iridescenceMap:ht,iridescenceThicknessMap:Bt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:St,specularMap:Qt,specularColorMap:zt,specularIntensityMap:pe,transmission:pt,transmissionMap:N,thicknessMap:dt,gradientMap:$,opaque:S.transparent===!1&&S.blending===Qo&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ft,alphaHash:mt,combine:S.combine,mapUv:ie&&_(S.map.channel),aoMapUv:O&&_(S.aoMap.channel),lightMapUv:De&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:G&&_(S.normalMap.channel),displacementMapUv:Dt&&_(S.displacementMap.channel),emissiveMapUv:ue&&_(S.emissiveMap.channel),metalnessMapUv:It&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:ut&&_(S.anisotropyMap.channel),clearcoatMapUv:_t&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&_(S.sheenRoughnessMap.channel),specularMapUv:Qt&&_(S.specularMap.channel),specularColorMapUv:zt&&_(S.specularColorMap.channel),specularIntensityMapUv:pe&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:dt&&_(S.thicknessMap.channel),alphaMapUv:j&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(G||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(ie||j),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===Se,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===Se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===fi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||Xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=g[S.type],C;if(M){let P=fs[M];C=_s.clone(P.uniforms)}else C=S.uniforms;return C}function w(S,M){let C;for(let P=0,U=h.length;P<U;P++){let F=h[P];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new xE(s,M,S,r),h.push(C)),C}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:T}}function ME(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function SE(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function V0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function G0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,_,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.push(m):f.transparent===!0?n.push(m):e.push(m)}function l(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?i.unshift(m):f.transparent===!0?n.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||SE),i.length>1&&i.sort(d||V0),n.length>1&&n.sort(d||V0)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function bE(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new G0,s.set(i,[o])):n>=r.length?(o=new G0,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function EE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new At};break;case"SpotLight":e={position:new I,direction:new I,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function wE(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var TE=0;function AE(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function DE(s){let t=new EE,e=wE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new jt,o=new jt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,y=0,x=0,w=0,E=0,b=0;c.sort(AE);for(let S=0,M=c.length;S<M;S++){let C=c[S],P=C.color,U=C.intensity,F=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*U,u+=P.g*U,d+=P.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],U);b++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=C.shadow.matrix,v++}i.directional[f]=k,f++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(P).multiplyScalar(U),k.distance=F,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[_]=k;let q=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,q.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[_]=q.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=z,x++}_++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(P).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=k,p++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[m]=k,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==w||T.numLightProbes!==b)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=b,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=w,T.numLightProbes=b,i.version=TE++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let y=c[m];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function W0(s){let t=new DE(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function CE(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new W0(s),t.set(n,[a])):r>=o.length?(a=new W0(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dd=class extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pd=class extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},RE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function IE(s,t,e){let i=new dl,n=new ct,r=new ct,o=new Ie,a=new dd({depthPacking:by}),l=new pd,c={},h=e.maxTextureSize,u={[ms]:fi,[fi]:ms,[Pe]:Pe},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:RE,fragmentShader:PE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Le;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sg;let m=this.type;this.render=function(E,b,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ps),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==Fs&&this.type===Fs,F=m===Fs&&this.type!==Fs;for(let z=0,k=E.length;z<k;z++){let q=E[z],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let et=H.getFrameExtents();if(n.multiply(et),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||U===!0||F===!0){let nt=this.type!==Fs?{minFilter:Sn,magFilter:Sn}:{};H.map!==null&&H.map.dispose(),H.map=new ai(n.x,n.y,nt),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let L=H.getViewportCount();for(let nt=0;nt<L;nt++){let Mt=H.getViewport(nt);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),P.viewport(o),H.updateMatrices(q,nt),i=H.getFrustum(),x(b,T,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Fs&&v(H,T),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(S,M,C)};function v(E,b){let T=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ai(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(b,null,T,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(b,null,T,f,_,null)}function y(E,b,T,S){let M=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=T.isPointLight===!0?l:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=M.uuid,U=b.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let z=F[U];z===void 0&&(z=M.clone(),F[U]=z,b.addEventListener("dispose",w)),M=z}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Fs?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=s.properties.get(M);P.light=T}return M}function x(E,b,T,S,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Fs)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let U=t.update(E),F=E.material;if(Array.isArray(F)){let z=U.groups;for(let k=0,q=z.length;k<q;k++){let H=z[k],et=F[H.materialIndex];if(et&&et.visible){let L=y(E,et,S,M);E.onBeforeShadow(s,E,b,T,U,L,H),s.renderBufferDirect(T,null,U,L,E,H),E.onAfterShadow(s,E,b,T,U,L,H)}}}else if(F.visible){let z=y(E,F,S,M);E.onBeforeShadow(s,E,b,T,U,z,null),s.renderBufferDirect(T,null,U,z,E,null),E.onAfterShadow(s,E,b,T,U,z,null)}}let P=E.children;for(let U=0,F=P.length;U<F;U++)x(P[U],b,T,S,M)}function w(E){E.target.removeEventListener("dispose",w);for(let T in c){let S=c[T],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var LE={[xf]:vf,[yf]:bf,[Mf]:Ef,[na]:Sf,[vf]:xf,[bf]:yf,[Ef]:Mf,[Sf]:na};function FE(s,t){function e(){let N=!1,dt=new Ie,$=null,j=new Ie(0,0,0,0);return{setMask:function(ft){$!==ft&&!N&&(s.colorMask(ft,ft,ft,ft),$=ft)},setLocked:function(ft){N=ft},setClear:function(ft,mt,Vt,ge,$e){$e===!0&&(ft*=ge,mt*=ge,Vt*=ge),dt.set(ft,mt,Vt,ge),j.equals(dt)===!1&&(s.clearColor(ft,mt,Vt,ge),j.copy(dt))},reset:function(){N=!1,$=null,j.set(-1,0,0,0)}}}function i(){let N=!1,dt=!1,$=null,j=null,ft=null;return{setReversed:function(mt){if(dt!==mt){let Vt=t.get("EXT_clip_control");dt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let ge=ft;ft=null,this.setClear(ge)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?st(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(mt){$!==mt&&!N&&(s.depthMask(mt),$=mt)},setFunc:function(mt){if(dt&&(mt=LE[mt]),j!==mt){switch(mt){case xf:s.depthFunc(s.NEVER);break;case vf:s.depthFunc(s.ALWAYS);break;case yf:s.depthFunc(s.LESS);break;case na:s.depthFunc(s.LEQUAL);break;case Mf:s.depthFunc(s.EQUAL);break;case Sf:s.depthFunc(s.GEQUAL);break;case bf:s.depthFunc(s.GREATER);break;case Ef:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=mt}},setLocked:function(mt){N=mt},setClear:function(mt){ft!==mt&&(dt&&(mt=1-mt),s.clearDepth(mt),ft=mt)},reset:function(){N=!1,$=null,j=null,ft=null,dt=!1}}}function n(){let N=!1,dt=null,$=null,j=null,ft=null,mt=null,Vt=null,ge=null,$e=null;return{setTest:function(yt){N||(yt?st(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(yt){dt!==yt&&!N&&(s.stencilMask(yt),dt=yt)},setFunc:function(yt,Rt,te){($!==yt||j!==Rt||ft!==te)&&(s.stencilFunc(yt,Rt,te),$=yt,j=Rt,ft=te)},setOp:function(yt,Rt,te){(mt!==yt||Vt!==Rt||ge!==te)&&(s.stencilOp(yt,Rt,te),mt=yt,Vt=Rt,ge=te)},setLocked:function(yt){N=yt},setClear:function(yt){$e!==yt&&(s.clearStencil(yt),$e=yt)},reset:function(){N=!1,dt=null,$=null,j=null,ft=null,mt=null,Vt=null,ge=null,$e=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,w=null,E=null,b=new At(0,0,0),T=0,S=!1,M=null,C=null,P=null,U=null,F=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=q>=2);let et=null,L={},nt=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),Nt=new Ie().fromArray(nt),Z=new Ie().fromArray(Mt);function it(N,dt,$,j){let ft=new Uint8Array(4),mt=s.createTexture();s.bindTexture(N,mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<$;Vt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(dt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return mt}let rt={};rt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),rt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),rt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(na),Ht(!1),G(qm),st(s.CULL_FACE),O(ps);function st(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ct(N,dt){return u[N]!==dt?(s.bindFramebuffer(N,dt),u[N]=dt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function Xt(N,dt){let $=f,j=!1;if(N){$=d.get(dt),$===void 0&&($=[],d.set(dt,$));let ft=N.textures;if($.length!==ft.length||$[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Vt=ft.length;mt<Vt;mt++)$[mt]=s.COLOR_ATTACHMENT0+mt;$.length=ft.length,j=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,j=!0);j&&s.drawBuffers($)}function ie(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let kt={[Vr]:s.FUNC_ADD,[ey]:s.FUNC_SUBTRACT,[iy]:s.FUNC_REVERSE_SUBTRACT};kt[ny]=s.MIN,kt[sy]=s.MAX;let Ut={[ry]:s.ZERO,[oy]:s.ONE,[ay]:s.SRC_COLOR,[gf]:s.SRC_ALPHA,[dy]:s.SRC_ALPHA_SATURATE,[uy]:s.DST_COLOR,[cy]:s.DST_ALPHA,[ly]:s.ONE_MINUS_SRC_COLOR,[_f]:s.ONE_MINUS_SRC_ALPHA,[fy]:s.ONE_MINUS_DST_COLOR,[hy]:s.ONE_MINUS_DST_ALPHA,[py]:s.CONSTANT_COLOR,[my]:s.ONE_MINUS_CONSTANT_COLOR,[gy]:s.CONSTANT_ALPHA,[_y]:s.ONE_MINUS_CONSTANT_ALPHA};function O(N,dt,$,j,ft,mt,Vt,ge,$e,yt){if(N===ps){_===!0&&(Et(s.BLEND),_=!1);return}if(_===!1&&(st(s.BLEND),_=!0),N!==ty){if(N!==p||yt!==S){if((m!==Vr||x!==Vr)&&(s.blendEquation(s.FUNC_ADD),m=Vr,x=Vr),yt)switch(N){case Qo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case on:s.blendFunc(s.ONE,s.ONE);break;case Zm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Qo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case on:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $m:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,w=null,E=null,b.set(0,0,0),T=0,p=N,S=yt}return}ft=ft||dt,mt=mt||$,Vt=Vt||j,(dt!==m||ft!==x)&&(s.blendEquationSeparate(kt[dt],kt[ft]),m=dt,x=ft),($!==v||j!==y||mt!==w||Vt!==E)&&(s.blendFuncSeparate(Ut[$],Ut[j],Ut[mt],Ut[Vt]),v=$,y=j,w=mt,E=Vt),(ge.equals(b)===!1||$e!==T)&&(s.blendColor(ge.r,ge.g,ge.b,$e),b.copy(ge),T=$e),p=N,S=!1}function De(N,dt){N.side===Pe?Et(s.CULL_FACE):st(s.CULL_FACE);let $=N.side===fi;dt&&($=!$),Ht($),N.blending===Qo&&N.transparent===!1?O(ps):O(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let j=N.stencilWrite;a.setTest(j),j&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function G(N){N!==jv?(st(s.CULL_FACE),N!==C&&(N===qm?s.cullFace(s.BACK):N===Qv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),C=N}function Dt(N){N!==P&&(k&&s.lineWidth(N),P=N)}function ue(N,dt,$){N?(st(s.POLYGON_OFFSET_FILL),(U!==dt||F!==$)&&(s.polygonOffset(dt,$),U=dt,F=$)):Et(s.POLYGON_OFFSET_FILL)}function It(N){N?st(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function R(N){N===void 0&&(N=s.TEXTURE0+z-1),et!==N&&(s.activeTexture(N),et=N)}function A(N,dt,$){$===void 0&&(et===null?$=s.TEXTURE0+z-1:$=et);let j=L[$];j===void 0&&(j={type:void 0,texture:void 0},L[$]=j),(j.type!==N||j.texture!==dt)&&(et!==$&&(s.activeTexture($),et=$),s.bindTexture(N,dt||rt[N]),j.type=N,j.texture=dt)}function X(){let N=L[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(N){Nt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Nt.copy(N))}function St(N){Z.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Qt(N,dt){let $=c.get(dt);$===void 0&&($=new WeakMap,c.set(dt,$));let j=$.get(N);j===void 0&&(j=s.getUniformBlockIndex(dt,N.name),$.set(N,j))}function zt(N,dt){let j=c.get(dt).get(N);l.get(dt)!==j&&(s.uniformBlockBinding(dt,j,N.__bindingPointIndex),l.set(dt,j))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},et=null,L={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,w=null,E=null,b=new At(0,0,0),T=0,S=!1,M=null,C=null,P=null,U=null,F=null,Nt.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Et,bindFramebuffer:Ct,drawBuffers:Xt,useProgram:ie,setBlending:O,setMaterial:De,setFlipSided:Ht,setCullFace:G,setLineWidth:Dt,setPolygonOffset:ue,setScissorTest:It,activeTexture:R,bindTexture:A,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:Q,texImage2D:ht,texImage3D:Bt,updateUBOMapping:Qt,uniformBlockBinding:zt,texStorage2D:Zt,texStorage3D:ot,texSubImage2D:K,texSubImage3D:pt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Ot,viewport:St,reset:pe}}function X0(s,t,e,i){let n=NE(i);switch(e){case hg:return s*t;case fg:return s*t;case dg:return s*t*2;case Yd:return s*t/n.components*n.byteLength;case qd:return s*t/n.components*n.byteLength;case pg:return s*t*2/n.components*n.byteLength;case Zd:return s*t*2/n.components*n.byteLength;case ug:return s*t*3/n.components*n.byteLength;case Jn:return s*t*4/n.components*n.byteLength;case $d:return s*t*4/n.components*n.byteLength;case zc:case Hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vc:case Gc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cf:case Pf:return Math.max(s,16)*Math.max(t,8)/4;case Df:case Rf:return Math.max(s,8)*Math.max(t,8)/2;case If:case Lf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ff:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nf:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uf:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Of:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Bf:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kf:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zf:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Hf:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vf:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gf:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wf:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xf:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yf:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case qf:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zf:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wc:case $f:case Kf:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mg:case Jf:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jf:case Qf:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function NE(s){switch(s){case ks:case ag:return{byteLength:1,components:1};case hl:case lg:case Oi:return{byteLength:2,components:1};case Wd:case Xd:return{byteLength:2,components:4};case Xr:case Gd:case ds:return{byteLength:4,components:1};case cg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function UE(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return f?new OffscreenCanvas(R,A):fl("canvas")}function _(R,A,X){let tt=1,Q=It(R);if((Q.width>X||Q.height>X)&&(tt=X/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(tt*Q.width),pt=Math.floor(tt*Q.height);u===void 0&&(u=g(K,pt));let ut=A?g(K,pt):u;return ut.width=K,ut.height=pt,ut.getContext("2d").drawImage(R,0,0,K,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+pt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,A,X,tt,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=A;if(A===s.RED&&(X===s.FLOAT&&(K=s.R32F),X===s.HALF_FLOAT&&(K=s.R16F),X===s.UNSIGNED_BYTE&&(K=s.R8)),A===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.R8UI),X===s.UNSIGNED_SHORT&&(K=s.R16UI),X===s.UNSIGNED_INT&&(K=s.R32UI),X===s.BYTE&&(K=s.R8I),X===s.SHORT&&(K=s.R16I),X===s.INT&&(K=s.R32I)),A===s.RG&&(X===s.FLOAT&&(K=s.RG32F),X===s.HALF_FLOAT&&(K=s.RG16F),X===s.UNSIGNED_BYTE&&(K=s.RG8)),A===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RG8UI),X===s.UNSIGNED_SHORT&&(K=s.RG16UI),X===s.UNSIGNED_INT&&(K=s.RG32UI),X===s.BYTE&&(K=s.RG8I),X===s.SHORT&&(K=s.RG16I),X===s.INT&&(K=s.RG32I)),A===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGB8UI),X===s.UNSIGNED_SHORT&&(K=s.RGB16UI),X===s.UNSIGNED_INT&&(K=s.RGB32UI),X===s.BYTE&&(K=s.RGB8I),X===s.SHORT&&(K=s.RGB16I),X===s.INT&&(K=s.RGB32I)),A===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),X===s.UNSIGNED_INT&&(K=s.RGBA32UI),X===s.BYTE&&(K=s.RGBA8I),X===s.SHORT&&(K=s.RGBA16I),X===s.INT&&(K=s.RGBA32I)),A===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),A===s.RGBA){let pt=Q?mh:fe.getTransfer(tt);X===s.FLOAT&&(K=s.RGBA32F),X===s.HALF_FLOAT&&(K=s.RGBA16F),X===s.UNSIGNED_BYTE&&(K=pt===Se?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,A){let X;return R?A===null||A===Xr||A===oa?X=s.DEPTH24_STENCIL8:A===ds?X=s.DEPTH32F_STENCIL8:A===hl&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xr||A===oa?X=s.DEPTH_COMPONENT24:A===ds?X=s.DEPTH_COMPONENT32F:A===hl&&(X=s.DEPTH_COMPONENT16),X}function w(R,A){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function E(R){let A=R.target;A.removeEventListener("dispose",E),T(A),A.isVideoTexture&&h.delete(A)}function b(R){let A=R.target;A.removeEventListener("dispose",b),M(A)}function T(R){let A=i.get(R);if(A.__webglInit===void 0)return;let X=R.source,tt=d.get(X);if(tt){let Q=tt[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(tt).length===0&&d.delete(X)}i.remove(R)}function S(R){let A=i.get(R);s.deleteTexture(A.__webglTexture);let X=R.source,tt=d.get(X);delete tt[A.__cacheKey],o.memory.textures--}function M(R){let A=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let Q=0;Q<A.__webglFramebuffer[tt].length;Q++)s.deleteFramebuffer(A.__webglFramebuffer[tt][Q]);else s.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)s.deleteFramebuffer(A.__webglFramebuffer[tt]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=R.textures;for(let tt=0,Q=X.length;tt<Q;tt++){let K=i.get(X[tt]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[tt])}i.remove(R)}let C=0;function P(){C=0}function U(){let R=C;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),C+=1,R}function F(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function z(R,A){let X=i.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,R,A);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+A)}function k(R,A){let X=i.get(R);if(R.version>0&&X.__version!==R.version){Z(X,R,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+A)}function q(R,A){let X=i.get(R);if(R.version>0&&X.__version!==R.version){Z(X,R,A);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+A)}function H(R,A){let X=i.get(R);if(R.version>0&&X.__version!==R.version){it(X,R,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+A)}let et={[dr]:s.REPEAT,[Wr]:s.CLAMP_TO_EDGE,[Af]:s.MIRRORED_REPEAT},L={[Sn]:s.NEAREST,[My]:s.NEAREST_MIPMAP_NEAREST,[hc]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[Bu]:s.LINEAR_MIPMAP_NEAREST,[Ns]:s.LINEAR_MIPMAP_LINEAR},nt={[wy]:s.NEVER,[Py]:s.ALWAYS,[Ty]:s.LESS,[_g]:s.LEQUAL,[Ay]:s.EQUAL,[Ry]:s.GEQUAL,[Dy]:s.GREATER,[Cy]:s.NOTEQUAL};function Mt(R,A){if(A.type===ds&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Bu||A.magFilter===hc||A.magFilter===Ns||A.minFilter===Mn||A.minFilter===Bu||A.minFilter===hc||A.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,et[A.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,et[A.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,et[A.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,L[A.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,L[A.minFilter]),A.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==hc&&A.minFilter!==Ns||A.type===ds&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Nt(R,A){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",E));let tt=A.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let K=F(A);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[K].usedTimes++;let pt=Q[R.__cacheKey];pt!==void 0&&(Q[R.__cacheKey].usedTimes--,pt.usedTimes===0&&S(A)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return X}function Z(R,A,X){let tt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=s.TEXTURE_3D);let Q=Nt(R,A),K=A.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+X);let pt=i.get(K);if(K.version!==pt.__version||Q===!0){e.activeTexture(s.TEXTURE0+X);let ut=fe.getPrimaries(fe.workingColorSpace),_t=A.colorSpace===hr?null:fe.getPrimaries(A.colorSpace),Zt=A.colorSpace===hr||ut===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ot=_(A.image,!1,n.maxTextureSize);ot=ue(A,ot);let ht=r.convert(A.format,A.colorSpace),Bt=r.convert(A.type),Ot=y(A.internalFormat,ht,Bt,A.colorSpace,A.isVideoTexture);Mt(tt,A);let St,Qt=A.mipmaps,zt=A.isVideoTexture!==!0,pe=pt.__version===void 0||Q===!0,N=K.dataReady,dt=w(A,ot);if(A.isDepthTexture)Ot=x(A.format===aa,A.type),pe&&(zt?e.texStorage2D(s.TEXTURE_2D,1,Ot,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Ot,ot.width,ot.height,0,ht,Bt,null));else if(A.isDataTexture)if(Qt.length>0){zt&&pe&&e.texStorage2D(s.TEXTURE_2D,dt,Ot,Qt[0].width,Qt[0].height);for(let $=0,j=Qt.length;$<j;$++)St=Qt[$],zt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,ht,Bt,St.data):e.texImage2D(s.TEXTURE_2D,$,Ot,St.width,St.height,0,ht,Bt,St.data);A.generateMipmaps=!1}else zt?(pe&&e.texStorage2D(s.TEXTURE_2D,dt,Ot,ot.width,ot.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,ht,Bt,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,ot.width,ot.height,0,ht,Bt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){zt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ot,Qt[0].width,Qt[0].height,ot.depth);for(let $=0,j=Qt.length;$<j;$++)if(St=Qt[$],A.format!==Jn)if(ht!==null)if(zt){if(N)if(A.layerUpdates.size>0){let ft=X0(St.width,St.height,A.format,A.type);for(let mt of A.layerUpdates){let Vt=St.data.subarray(mt*ft/St.data.BYTES_PER_ELEMENT,(mt+1)*ft/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,mt,St.width,St.height,1,ht,Vt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,ot.depth,ht,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ot,St.width,St.height,ot.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,ot.depth,ht,Bt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ot,St.width,St.height,ot.depth,0,ht,Bt,St.data)}else{zt&&pe&&e.texStorage2D(s.TEXTURE_2D,dt,Ot,Qt[0].width,Qt[0].height);for(let $=0,j=Qt.length;$<j;$++)St=Qt[$],A.format!==Jn?ht!==null?zt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,ht,St.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,St.width,St.height,ht,Bt,St.data):e.texImage2D(s.TEXTURE_2D,$,Ot,St.width,St.height,0,ht,Bt,St.data)}else if(A.isDataArrayTexture)if(zt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ot,ot.width,ot.height,ot.depth),N)if(A.layerUpdates.size>0){let $=X0(ot.width,ot.height,A.format,A.type);for(let j of A.layerUpdates){let ft=ot.data.subarray(j*$/ot.data.BYTES_PER_ELEMENT,(j+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,ht,Bt,ft)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,ht,Bt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,ot.width,ot.height,ot.depth,0,ht,Bt,ot.data);else if(A.isData3DTexture)zt?(pe&&e.texStorage3D(s.TEXTURE_3D,dt,Ot,ot.width,ot.height,ot.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,ht,Bt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,ot.width,ot.height,ot.depth,0,ht,Bt,ot.data);else if(A.isFramebufferTexture){if(pe)if(zt)e.texStorage2D(s.TEXTURE_2D,dt,Ot,ot.width,ot.height);else{let $=ot.width,j=ot.height;for(let ft=0;ft<dt;ft++)e.texImage2D(s.TEXTURE_2D,ft,Ot,$,j,0,ht,Bt,null),$>>=1,j>>=1}}else if(Qt.length>0){if(zt&&pe){let $=It(Qt[0]);e.texStorage2D(s.TEXTURE_2D,dt,Ot,$.width,$.height)}for(let $=0,j=Qt.length;$<j;$++)St=Qt[$],zt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,ht,Bt,St):e.texImage2D(s.TEXTURE_2D,$,Ot,ht,Bt,St);A.generateMipmaps=!1}else if(zt){if(pe){let $=It(ot);e.texStorage2D(s.TEXTURE_2D,dt,Ot,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,Bt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Ot,ht,Bt,ot);p(A)&&m(tt),pt.__version=K.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function it(R,A,X){if(A.image.length!==6)return;let tt=Nt(R,A),Q=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let K=i.get(Q);if(Q.version!==K.__version||tt===!0){e.activeTexture(s.TEXTURE0+X);let pt=fe.getPrimaries(fe.workingColorSpace),ut=A.colorSpace===hr?null:fe.getPrimaries(A.colorSpace),_t=A.colorSpace===hr||pt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Zt=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!Zt&&!ot?ht[j]=_(A.image[j],!0,n.maxCubemapSize):ht[j]=ot?A.image[j].image:A.image[j],ht[j]=ue(A,ht[j]);let Bt=ht[0],Ot=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Qt=y(A.internalFormat,Ot,St,A.colorSpace),zt=A.isVideoTexture!==!0,pe=K.__version===void 0||tt===!0,N=Q.dataReady,dt=w(A,Bt);Mt(s.TEXTURE_CUBE_MAP,A);let $;if(Zt){zt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Qt,Bt.width,Bt.height);for(let j=0;j<6;j++){$=ht[j].mipmaps;for(let ft=0;ft<$.length;ft++){let mt=$[ft];A.format!==Jn?Ot!==null?zt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Qt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,0,0,mt.width,mt.height,Ot,St,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft,Qt,mt.width,mt.height,0,Ot,St,mt.data)}}}else{if($=A.mipmaps,zt&&pe){$.length>0&&dt++;let j=It(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Qt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,Ot,St,ht[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,ht[j].width,ht[j].height,0,Ot,St,ht[j].data);for(let ft=0;ft<$.length;ft++){let Vt=$[ft].image[j].image;zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Vt.width,Vt.height,Ot,St,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Qt,Vt.width,Vt.height,0,Ot,St,Vt.data)}}else{zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ot,St,ht[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,Ot,St,ht[j]);for(let ft=0;ft<$.length;ft++){let mt=$[ft];zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,0,0,Ot,St,mt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ft+1,Qt,Ot,St,mt.image[j])}}}p(A)&&m(s.TEXTURE_CUBE_MAP),K.__version=Q.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function rt(R,A,X,tt,Q,K){let pt=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),_t=y(X.internalFormat,pt,ut,X.colorSpace),Zt=i.get(A),ot=i.get(X);if(ot.__renderTarget=A,!Zt.__hasExternalTextures){let ht=Math.max(1,A.width>>K),Bt=Math.max(1,A.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,_t,ht,Bt,A.depth,0,pt,ut,null):e.texImage2D(Q,K,_t,ht,Bt,0,pt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),G(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,ot.__webglTexture,0,Ht(A)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,ot.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(R,A,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),A.depthBuffer){let tt=A.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,K=x(A.stencilBuffer,Q),pt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Ht(A);G(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,K,A.width,A.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,K,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,R)}else{let tt=A.textures;for(let Q=0;Q<tt.length;Q++){let K=tt[Q],pt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),_t=y(K.internalFormat,pt,ut,K.colorSpace),Zt=Ht(A);X&&G(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,_t,A.width,A.height):G(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,_t,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,_t,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let Q=tt.__webglTexture,K=Ht(A);if(A.depthTexture.format===ta)G(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(A.depthTexture.format===aa)G(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ct(R){let A=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=tt}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Et(A.__webglFramebuffer,R)}else if(X){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=s.createRenderbuffer(),st(A.__webglDepthbuffer[tt],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),st(A.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(R,A,X){let tt=i.get(R);A!==void 0&&rt(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ct(R)}function ie(R){let A=R.texture,X=i.get(R),tt=i.get(A);R.addEventListener("dispose",b);let Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,pt=Q.length>1;if(pt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=A.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[ut]=[];for(let _t=0;_t<A.mipmaps.length;_t++)X.__webglFramebuffer[ut][_t]=s.createFramebuffer()}else X.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)X.__webglFramebuffer[ut]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(pt)for(let ut=0,_t=Q.length;ut<_t;ut++){let Zt=i.get(Q[ut]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&G(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){let _t=Q[ut];X.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ut]);let Zt=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),ht=y(_t.internalFormat,Zt,ot,_t.colorSpace,R.isXRRenderTarget===!0),Bt=Ht(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,ht,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,X.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),st(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)rt(X.__webglFramebuffer[ut][_t],R,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else rt(X.__webglFramebuffer[ut],R,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ut=0,_t=Q.length;ut<_t;ut++){let Zt=Q[ut],ot=i.get(Zt);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),Mt(s.TEXTURE_2D,Zt),rt(X.__webglFramebuffer,R,Zt,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),p(Zt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),Mt(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)rt(X.__webglFramebuffer[_t],R,A,s.COLOR_ATTACHMENT0,ut,_t);else rt(X.__webglFramebuffer,R,A,s.COLOR_ATTACHMENT0,ut,0);p(A)&&m(ut),e.unbindTexture()}R.depthBuffer&&Ct(R)}function kt(R){let A=R.textures;for(let X=0,tt=A.length;X<tt;X++){let Q=A[X];if(p(Q)){let K=v(R),pt=i.get(Q).__webglTexture;e.bindTexture(K,pt),m(K),e.unbindTexture()}}}let Ut=[],O=[];function De(R){if(R.samples>0){if(G(R)===!1){let A=R.textures,X=R.width,tt=R.height,Q=s.COLOR_BUFFER_BIT,K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=i.get(R),ut=A.length>1;if(ut)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[_t]);let Zt=i.get(A[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,X,tt,0,0,X,tt,Q,s.NEAREST),l===!0&&(Ut.length=0,O.length=0,Ut.push(s.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ut.push(K),O.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,pt.__webglColorRenderbuffer[_t]);let Zt=i.get(A[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let A=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ht(R){return Math.min(n.maxSamples,R.samples)}function G(R){let A=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Dt(R){let A=o.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function ue(R,A){let X=R.colorSpace,tt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==xa&&X!==hr&&(fe.getTransfer(X)===Se?(tt!==Jn||Q!==ks)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Xt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=G}function OE(s,t){function e(i,n=hr){let r,o=fe.getTransfer(n);if(i===ks)return s.UNSIGNED_BYTE;if(i===Wd)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cg)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ag)return s.BYTE;if(i===lg)return s.SHORT;if(i===hl)return s.UNSIGNED_SHORT;if(i===Gd)return s.INT;if(i===Xr)return s.UNSIGNED_INT;if(i===ds)return s.FLOAT;if(i===Oi)return s.HALF_FLOAT;if(i===hg)return s.ALPHA;if(i===ug)return s.RGB;if(i===Jn)return s.RGBA;if(i===fg)return s.LUMINANCE;if(i===dg)return s.LUMINANCE_ALPHA;if(i===ta)return s.DEPTH_COMPONENT;if(i===aa)return s.DEPTH_STENCIL;if(i===Yd)return s.RED;if(i===qd)return s.RED_INTEGER;if(i===pg)return s.RG;if(i===Zd)return s.RG_INTEGER;if(i===$d)return s.RGBA_INTEGER;if(i===zc||i===Hc||i===Vc||i===Gc)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Df||i===Cf||i===Rf||i===Pf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Df)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===If||i===Lf||i===Ff)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===If||i===Lf)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ff)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nf||i===Uf||i===Of||i===Bf||i===kf||i===zf||i===Hf||i===Vf||i===Gf||i===Wf||i===Xf||i===Yf||i===qf||i===Zf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Of)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zf)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===$f||i===Kf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$f)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mg||i===Jf||i===jf||i===Qf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var md=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Lt=class extends di{constructor(){super(),this.isGroup=!0,this.type="Group"}},BE={type:"move"},cl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(BE)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Lt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},kE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zE=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Zi,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new me({vertexShader:kE,fragmentShader:zE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends zs{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new gd,p=e.getContextAttributes(),m=null,v=null,y=[],x=[],w=new ct,E=null,b=new Ti;b.viewport=new Ie;let T=new Ti;T.viewport=new Ie;let S=[b,T],M=new md,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=y[Z];return it===void 0&&(it=new cl,y[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=y[Z];return it===void 0&&(it=new cl,y[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=y[Z];return it===void 0&&(it=new cl,y[Z]=it),it.getHandSpace()};function U(Z){let it=x.indexOf(Z.inputSource);if(it===-1)return;let rt=y[it];rt!==void 0&&(rt.update(Z.inputSource,Z.frame,c||o),rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",z);for(let Z=0;Z<y.length;Z++){let it=x[Z];it!==null&&(x[Z]=null,y[Z].disconnect(it))}C=null,P=null,_.reset(),t.setRenderTarget(m),f=null,d=null,u=null,n=null,v=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",F),n.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),n.renderState.layers===void 0){let it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ai(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:ks,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,rt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?aa:ta,rt=p.stencil?oa:Xr);let Et={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Et),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ai(d.textureWidth,d.textureHeight,{format:Jn,type:ks,depthTexture:new th(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Nt.setContext(n),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(Z){for(let it=0;it<Z.removed.length;it++){let rt=Z.removed[it],st=x.indexOf(rt);st>=0&&(x[st]=null,y[st].disconnect(rt))}for(let it=0;it<Z.added.length;it++){let rt=Z.added[it],st=x.indexOf(rt);if(st===-1){for(let Ct=0;Ct<y.length;Ct++)if(Ct>=x.length){x.push(rt),st=Ct;break}else if(x[Ct]===null){x[Ct]=rt,st=Ct;break}if(st===-1)break}let Et=y[st];Et&&Et.connect(rt)}}let k=new I,q=new I;function H(Z,it,rt){k.setFromMatrixPosition(it.matrixWorld),q.setFromMatrixPosition(rt.matrixWorld);let st=k.distanceTo(q),Et=it.projectionMatrix.elements,Ct=rt.projectionMatrix.elements,Xt=Et[14]/(Et[10]-1),ie=Et[14]/(Et[10]+1),kt=(Et[9]+1)/Et[5],Ut=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],De=(Ct[8]+1)/Ct[0],Ht=Xt*O,G=Xt*De,Dt=st/(-O+De),ue=Dt*-O;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ue),Z.translateZ(Dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Et[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let It=Xt+Dt,R=ie+Dt,A=Ht-ue,X=G+(st-ue),tt=kt*ie/R*It,Q=Ut*ie/R*It;Z.projectionMatrix.makePerspective(A,X,tt,Q,It,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let it=Z.near,rt=Z.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(rt=_.depthFar)),M.near=T.near=b.near=it,M.far=T.far=b.far=rt,(C!==M.near||P!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,P=M.far),b.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,M.layers.mask=b.layers.mask|T.layers.mask;let st=Z.parent,Et=M.cameras;et(M,st);for(let Ct=0;Ct<Et.length;Ct++)et(Et[Ct],st);Et.length===2?H(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),L(Z,M,st)};function L(Z,it,rt){rt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ul*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let nt=null;function Mt(Z,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let st=!1;rt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let Ct=0;Ct<rt.length;Ct++){let Xt=rt[Ct],ie=null;if(f!==null)ie=f.getViewport(Xt);else{let Ut=u.getViewSubImage(d,Xt);ie=Ut.viewport,Ct===0&&(t.setRenderTargetTextures(v,Ut.colorTexture,d.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(v))}let kt=S[Ct];kt===void 0&&(kt=new Ti,kt.layers.enable(Ct),kt.viewport=new Ie,S[Ct]=kt),kt.matrix.fromArray(Xt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Xt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ct===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(kt)}let Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Ct=u.getDepthInformation(rt[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,n.renderState)}}for(let rt=0;rt<y.length;rt++){let st=x[rt],Et=y[rt];st!==null&&Et!==void 0&&Et.update(st,it,c||o)}nt&&nt(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let Nt=new Sg;Nt.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},zr=new gs,HE=new jt;function VE(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Mg(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fi&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fi&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,zr.copy(x),zr.x*=-1,zr.y*=-1,zr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),p.envMapRotation.value.setFromMatrix4(HE.makeRotationFromEuler(zr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fi&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function GE(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;i.uniformBlockBinding(v,x)}function c(v,y){let x=n[v.id];x===void 0&&(g(v),x=h(v),n[v.id]=x,v.addEventListener("dispose",p));let w=y.program;i.updateUBOMapping(v,w);let E=t.render.frame;r[v.id]!==E&&(d(v),r[v.id]=E)}function h(v){let y=u();v.__bindingPointIndex=y;let x=s.createBuffer(),w=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=n[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,b=x.length;E<b;E++){let T=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=T.length;S<M;S++){let C=T[S];if(f(C,E,S,w)===!0){let P=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],F=0;for(let z=0;z<U.length;z++){let k=U[z],q=_(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,P+F,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,x,w){let E=v.value,b=y+"_"+x;if(w[b]===void 0)return typeof E=="number"||typeof E=="boolean"?w[b]=E:w[b]=E.clone(),!0;{let T=w[b];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return w[b]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(v){let y=v.uniforms,x=0,w=16;for(let b=0,T=y.length;b<T;b++){let S=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,C=S.length;M<C;M++){let P=S[M],U=Array.isArray(P.value)?P.value:[P.value];for(let F=0,z=U.length;F<z;F++){let k=U[F],q=_(k),H=x%w,et=H%q.boundary,L=H+et;x+=et,L!==0&&w-L<q.storage&&(x+=w-L),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=q.storage}}}let E=x%w;return E>0&&(x+=w-E),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);o=[],n={},r={}}return{bind:l,update:c,dispose:m}}var eh=class{constructor(t={}){let{canvas:e=Zy(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wi,this.toneMapping=fr,this.toneMappingExposure=1;let x=this,w=!1,E=0,b=0,T=null,S=-1,M=null,C=new Ie,P=new Ie,U=null,F=new At(0),z=0,k=e.width,q=e.height,H=1,et=null,L=null,nt=new Ie(0,0,k,q),Mt=new Ie(0,0,k,q),Nt=!1,Z=new dl,it=!1,rt=!1,st=new jt,Et=new jt,Ct=new I,Xt=new Ie,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ut(){return T===null?H:1}let O=i;function De(D,B){return e.getContext(D,B)}try{let D={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ud}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let B="webgl2";if(O=De(B,D),O===null)throw De(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ht,G,Dt,ue,It,R,A,X,tt,Q,K,pt,ut,_t,Zt,ot,ht,Bt,Ot,St,Qt,zt,pe,N;function dt(){Ht=new rb(O),Ht.init(),zt=new OE(O,Ht),G=new QS(O,Ht,t,zt),Dt=new FE(O,Ht),G.reverseDepthBuffer&&d&&Dt.buffers.depth.setReversed(!0),ue=new lb(O),It=new ME,R=new UE(O,Ht,Dt,It,G,zt,ue),A=new eb(x),X=new sb(x),tt=new m1(O),pe=new JS(O,tt),Q=new ob(O,tt,ue,pe),K=new hb(O,Q,tt,ue),Ot=new cb(O,G,R),ot=new tb(It),pt=new yE(x,A,X,Ht,G,pe,ot),ut=new VE(x,It),_t=new bE,Zt=new CE(Ht),Bt=new KS(x,A,X,Dt,K,f,l),ht=new IE(x,K,G),N=new GE(O,ue,G,Dt),St=new jS(O,Ht,ue),Qt=new ab(O,Ht,ue),ue.programs=pt.programs,x.capabilities=G,x.extensions=Ht,x.properties=It,x.renderLists=_t,x.shadowMap=ht,x.state=Dt,x.info=ue}dt();let $=new _d(x,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Ht.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ht.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(D){D!==void 0&&(H=D,this.setSize(k,q,!1))},this.getSize=function(D){return D.set(k,q)},this.setSize=function(D,B,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,q=B,e.width=Math.floor(D*H),e.height=Math.floor(B*H),W===!0&&(e.style.width=D+"px",e.style.height=B+"px"),this.setViewport(0,0,D,B)},this.getDrawingBufferSize=function(D){return D.set(k*H,q*H).floor()},this.setDrawingBufferSize=function(D,B,W){k=D,q=B,H=W,e.width=Math.floor(D*W),e.height=Math.floor(B*W),this.setViewport(0,0,D,B)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(nt)},this.setViewport=function(D,B,W,Y){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,B,W,Y),Dt.viewport(C.copy(nt).multiplyScalar(H).round())},this.getScissor=function(D){return D.copy(Mt)},this.setScissor=function(D,B,W,Y){D.isVector4?Mt.set(D.x,D.y,D.z,D.w):Mt.set(D,B,W,Y),Dt.scissor(P.copy(Mt).multiplyScalar(H).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(D){Dt.setScissorTest(Nt=D)},this.setOpaqueSort=function(D){et=D},this.setTransparentSort=function(D){L=D},this.getClearColor=function(D){return D.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(D=!0,B=!0,W=!0){let Y=0;if(D){let V=!1;if(T!==null){let at=T.texture.format;V=at===$d||at===Zd||at===qd}if(V){let at=T.texture.type,lt=at===ks||at===Xr||at===hl||at===oa||at===Wd||at===Xd,gt=Bt.getClearColor(),bt=Bt.getClearAlpha(),Gt=gt.r,qt=gt.g,Tt=gt.b;lt?(g[0]=Gt,g[1]=qt,g[2]=Tt,g[3]=bt,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=Gt,_[1]=qt,_[2]=Tt,_[3]=bt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}B&&(Y|=O.DEPTH_BUFFER_BIT),W&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),_t.dispose(),Zt.dispose(),It.dispose(),A.dispose(),X.dispose(),K.dispose(),pe.dispose(),N.dispose(),pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",xt),$.removeEventListener("sessionend",Yt),Pt.stop()};function j(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let D=ue.autoReset,B=ht.enabled,W=ht.autoUpdate,Y=ht.needsUpdate,V=ht.type;dt(),ue.autoReset=D,ht.enabled=B,ht.autoUpdate=W,ht.needsUpdate=Y,ht.type=V}function mt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Vt(D){let B=D.target;B.removeEventListener("dispose",Vt),ge(B)}function ge(D){$e(D),It.remove(D)}function $e(D){let B=It.get(D).programs;B!==void 0&&(B.forEach(function(W){pt.releaseProgram(W)}),D.isShaderMaterial&&pt.releaseShaderCache(D))}this.renderBufferDirect=function(D,B,W,Y,V,at){B===null&&(B=ie);let lt=V.isMesh&&V.matrixWorld.determinant()<0,gt=gn(D,B,W,Y,V);Dt.setMaterial(Y,lt);let bt=W.index,Gt=1;if(Y.wireframe===!0){if(bt=Q.getWireframeAttribute(W),bt===void 0)return;Gt=2}let qt=W.drawRange,Tt=W.attributes.position,$t=qt.start*Gt,_e=(qt.start+qt.count)*Gt;at!==null&&($t=Math.max($t,at.start*Gt),_e=Math.min(_e,(at.start+at.count)*Gt)),bt!==null?($t=Math.max($t,0),_e=Math.min(_e,bt.count)):Tt!=null&&($t=Math.max($t,0),_e=Math.min(_e,Tt.count));let ve=_e-$t;if(ve<0||ve===1/0)return;pe.setup(V,Y,gt,W,bt);let We,ye=St;if(bt!==null&&(We=tt.get(bt),ye=Qt,ye.setIndex(We)),V.isMesh)Y.wireframe===!0?(Dt.setLineWidth(Y.wireframeLinewidth*Ut()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(V.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),Dt.setLineWidth(Ft*Ut()),V.isLineSegments?ye.setMode(O.LINES):V.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else V.isPoints?ye.setMode(O.POINTS):V.isSprite&&ye.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ye.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ft=V._multiDrawStarts,Ds=V._multiDrawCounts,Me=V._multiDrawCount,Yn=bt?tt.get(bt).bytesPerElement:1,Io=It.get(Y).currentProgram.getUniforms();for(let _n=0;_n<Me;_n++)Io.setValue(O,"_gl_DrawID",_n),ye.render(Ft[_n]/Yn,Ds[_n])}else if(V.isInstancedMesh)ye.renderInstances($t,ve,V.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ds=Math.min(W.instanceCount,Ft);ye.renderInstances($t,ve,Ds)}else ye.render($t,ve)};function yt(D,B,W){D.transparent===!0&&D.side===Pe&&D.forceSinglePass===!1?(D.side=fi,D.needsUpdate=!0,Ce(D,B,W),D.side=ms,D.needsUpdate=!0,Ce(D,B,W),D.side=Pe):Ce(D,B,W)}this.compile=function(D,B,W=null){W===null&&(W=D),m=Zt.get(W),m.init(B),y.push(m),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),D!==W&&D.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Y=new Set;return D.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let at=V.material;if(at)if(Array.isArray(at))for(let lt=0;lt<at.length;lt++){let gt=at[lt];yt(gt,W,V),Y.add(gt)}else yt(at,W,V),Y.add(at)}),y.pop(),m=null,Y},this.compileAsync=function(D,B,W=null){let Y=this.compile(D,B,W);return new Promise(V=>{function at(){if(Y.forEach(function(lt){It.get(lt).currentProgram.isReady()&&Y.delete(lt)}),Y.size===0){V(D);return}setTimeout(at,10)}Ht.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Rt=null;function te(D){Rt&&Rt(D)}function xt(){Pt.stop()}function Yt(){Pt.start()}let Pt=new Sg;Pt.setAnimationLoop(te),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(D){Rt=D,$.setAnimationLoop(D),D===null?Pt.stop():Pt.start()},$.addEventListener("sessionstart",xt),$.addEventListener("sessionend",Yt),this.render=function(D,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,B,T),m=Zt.get(D,y.length),m.init(B),y.push(m),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Et),rt=this.localClippingEnabled,it=ot.init(this.clippingPlanes,rt),p=_t.get(D,v.length),p.init(),v.push(p),$.enabled===!0&&$.isPresenting===!0){let at=x.xr.getDepthSensingMesh();at!==null&&Wt(at,B,-1/0,x.sortObjects)}Wt(D,B,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(et,L),kt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,kt&&Bt.addToRenderList(p,D),this.info.render.frame++,it===!0&&ot.beginShadows();let W=m.state.shadowsArray;ht.render(W,D,B),it===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,V=p.transmissive;if(m.setupLights(),B.isArrayCamera){let at=B.cameras;if(V.length>0)for(let lt=0,gt=at.length;lt<gt;lt++){let bt=at[lt];ce(Y,V,D,bt)}kt&&Bt.render(D);for(let lt=0,gt=at.length;lt<gt;lt++){let bt=at[lt];ei(p,D,bt,bt.viewport)}}else V.length>0&&ce(Y,V,D,B),kt&&Bt.render(D),ei(p,D,B);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(x,D,B),pe.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],it===!0&&ot.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Wt(D,B,W,Y){if(D.visible===!1)return;if(D.layers.test(B.layers)){if(D.isGroup)W=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(B);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Z.intersectsSprite(D)){Y&&Xt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Et);let lt=K.update(D),gt=D.material;gt.visible&&p.push(D,lt,gt,W,Xt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Z.intersectsObject(D))){let lt=K.update(D),gt=D.material;if(Y&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Xt.copy(D.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Xt.copy(lt.boundingSphere.center)),Xt.applyMatrix4(D.matrixWorld).applyMatrix4(Et)),Array.isArray(gt)){let bt=lt.groups;for(let Gt=0,qt=bt.length;Gt<qt;Gt++){let Tt=bt[Gt],$t=gt[Tt.materialIndex];$t&&$t.visible&&p.push(D,lt,$t,W,Xt.z,Tt)}}else gt.visible&&p.push(D,lt,gt,W,Xt.z,null)}}let at=D.children;for(let lt=0,gt=at.length;lt<gt;lt++)Wt(at[lt],B,W,Y)}function ei(D,B,W,Y){let V=D.opaque,at=D.transmissive,lt=D.transparent;m.setupLightsView(W),it===!0&&ot.setGlobalState(x.clippingPlanes,W),Y&&Dt.viewport(C.copy(Y)),V.length>0&&Ue(V,B,W),at.length>0&&Ue(at,B,W),lt.length>0&&Ue(lt,B,W),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function ce(D,B,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new ai(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Oi:ks,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let at=m.state.transmissionRenderTarget[Y.id],lt=Y.viewport||C;at.setSize(lt.z,lt.w);let gt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(F),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),kt&&Bt.render(W);let bt=x.toneMapping;x.toneMapping=fr;let Gt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),it===!0&&ot.setGlobalState(x.clippingPlanes,Y),Ue(D,W,Y),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Tt=0,$t=B.length;Tt<$t;Tt++){let _e=B[Tt],ve=_e.object,We=_e.geometry,ye=_e.material,Ft=_e.group;if(ye.side===Pe&&ve.layers.test(Y.layers)){let Ds=ye.side;ye.side=fi,ye.needsUpdate=!0,ui(ve,W,Y,We,ye,Ft),ye.side=Ds,ye.needsUpdate=!0,qt=!0}}qt===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}x.setRenderTarget(gt),x.setClearColor(F,z),Gt!==void 0&&(Y.viewport=Gt),x.toneMapping=bt}function Ue(D,B,W){let Y=B.isScene===!0?B.overrideMaterial:null;for(let V=0,at=D.length;V<at;V++){let lt=D[V],gt=lt.object,bt=lt.geometry,Gt=Y===null?lt.material:Y,qt=lt.group;gt.layers.test(W.layers)&&ui(gt,B,W,bt,Gt,qt)}}function ui(D,B,W,Y,V,at){D.onBeforeRender(x,B,W,Y,V,at),D.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),V.onBeforeRender(x,B,W,Y,D,at),V.transparent===!0&&V.side===Pe&&V.forceSinglePass===!1?(V.side=fi,V.needsUpdate=!0,x.renderBufferDirect(W,B,Y,V,D,at),V.side=ms,V.needsUpdate=!0,x.renderBufferDirect(W,B,Y,V,D,at),V.side=Pe):x.renderBufferDirect(W,B,Y,V,D,at),D.onAfterRender(x,B,W,Y,V,at)}function Ce(D,B,W){B.isScene!==!0&&(B=ie);let Y=It.get(D),V=m.state.lights,at=m.state.shadowsArray,lt=V.state.version,gt=pt.getParameters(D,V.state,at,B,W),bt=pt.getProgramCacheKey(gt),Gt=Y.programs;Y.environment=D.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(D.isMeshStandardMaterial?X:A).get(D.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&D.envMap===null?B.environmentRotation:D.envMapRotation,Gt===void 0&&(D.addEventListener("dispose",Vt),Gt=new Map,Y.programs=Gt);let qt=Gt.get(bt);if(qt!==void 0){if(Y.currentProgram===qt&&Y.lightsStateVersion===lt)return xe(D,gt),qt}else gt.uniforms=pt.getUniforms(D),D.onBeforeCompile(gt,x),qt=pt.acquireProgram(gt,bt),Gt.set(bt,qt),Y.uniforms=gt.uniforms;let Tt=Y.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Tt.clippingPlanes=ot.uniform),xe(D,gt),Y.needsLights=Xi(D),Y.lightsStateVersion=lt,Y.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.directionalShadowMap.value=V.state.directionalShadowMap,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotShadowMap.value=V.state.spotShadowMap,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMap.value=V.state.pointShadowMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=qt,Y.uniformsList=null,qt}function Re(D){if(D.uniformsList===null){let B=D.currentProgram.getUniforms();D.uniformsList=ia.seqWithValue(B.seq,D.uniforms)}return D.uniformsList}function xe(D,B){let W=It.get(D);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function gn(D,B,W,Y,V){B.isScene!==!0&&(B=ie),R.resetTextureUnits();let at=B.fog,lt=Y.isMeshStandardMaterial?B.environment:null,gt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xa,bt=(Y.isMeshStandardMaterial?X:A).get(Y.envMap||lt),Gt=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Tt=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color,ve=fr;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=x.toneMapping);let We=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ye=We!==void 0?We.length:0,Ft=It.get(Y),Ds=m.state.lights;if(it===!0&&(rt===!0||D!==M)){let Fn=D===M&&Y.id===S;ot.setState(Y,D,Fn)}let Me=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ds.state.version||Ft.outputColorSpace!==gt||V.isBatchedMesh&&Ft.batching===!1||!V.isBatchedMesh&&Ft.batching===!0||V.isBatchedMesh&&Ft.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ft.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ft.instancing===!1||!V.isInstancedMesh&&Ft.instancing===!0||V.isSkinnedMesh&&Ft.skinning===!1||!V.isSkinnedMesh&&Ft.skinning===!0||V.isInstancedMesh&&Ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ft.instancingMorph===!1&&V.morphTexture!==null||Ft.envMap!==bt||Y.fog===!0&&Ft.fog!==at||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==qt||Ft.morphTargets!==Tt||Ft.morphNormals!==$t||Ft.morphColors!==_e||Ft.toneMapping!==ve||Ft.morphTargetsCount!==ye)&&(Me=!0):(Me=!0,Ft.__version=Y.version);let Yn=Ft.currentProgram;Me===!0&&(Yn=Ce(Y,B,V));let Io=!1,_n=!1,qa=!1,ke=Yn.getUniforms(),us=Ft.uniforms;if(Dt.useProgram(Yn.program)&&(Io=!0,_n=!0,qa=!0),Y.id!==S&&(S=Y.id,_n=!0),Io||M!==D){Dt.buffers.depth.getReversed()?(st.copy(D.projectionMatrix),Ky(st),Jy(st),ke.setValue(O,"projectionMatrix",st)):ke.setValue(O,"projectionMatrix",D.projectionMatrix),ke.setValue(O,"viewMatrix",D.matrixWorldInverse);let ir=ke.map.cameraPosition;ir!==void 0&&ir.setValue(O,Ct.setFromMatrixPosition(D.matrixWorld)),G.logarithmicDepthBuffer&&ke.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ke.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,_n=!0,qa=!0)}if(V.isSkinnedMesh){ke.setOptional(O,V,"bindMatrix"),ke.setOptional(O,V,"bindMatrixInverse");let Fn=V.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),ke.setValue(O,"boneTexture",Fn.boneTexture,R))}V.isBatchedMesh&&(ke.setOptional(O,V,"batchingTexture"),ke.setValue(O,"batchingTexture",V._matricesTexture,R),ke.setOptional(O,V,"batchingIdTexture"),ke.setValue(O,"batchingIdTexture",V._indirectTexture,R),ke.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ke.setValue(O,"batchingColorTexture",V._colorsTexture,R));let Za=W.morphAttributes;if((Za.position!==void 0||Za.normal!==void 0||Za.color!==void 0)&&Ot.update(V,W,Yn),(_n||Ft.receiveShadow!==V.receiveShadow)&&(Ft.receiveShadow=V.receiveShadow,ke.setValue(O,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(us.envMap.value=bt,us.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(us.envMapIntensity.value=B.environmentIntensity),_n&&(ke.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&Be(us,qa),at&&Y.fog===!0&&ut.refreshFogUniforms(us,at),ut.refreshMaterialUniforms(us,Y,H,q,m.state.transmissionRenderTarget[D.id]),ia.upload(O,Re(Ft),us,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ia.upload(O,Re(Ft),us,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ke.setValue(O,"center",V.center),ke.setValue(O,"modelViewMatrix",V.modelViewMatrix),ke.setValue(O,"normalMatrix",V.normalMatrix),ke.setValue(O,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Fn=Y.uniformsGroups;for(let ir=0,nr=Fn.length;ir<nr;ir++){let Xm=Fn[ir];N.update(Xm,Yn),N.bind(Xm,Yn)}}return Yn}function Be(D,B){D.ambientLightColor.needsUpdate=B,D.lightProbe.needsUpdate=B,D.directionalLights.needsUpdate=B,D.directionalLightShadows.needsUpdate=B,D.pointLights.needsUpdate=B,D.pointLightShadows.needsUpdate=B,D.spotLights.needsUpdate=B,D.spotLightShadows.needsUpdate=B,D.rectAreaLights.needsUpdate=B,D.hemisphereLights.needsUpdate=B}function Xi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,B,W){It.get(D.texture).__webglTexture=B,It.get(D.depthTexture).__webglTexture=W;let Y=It.get(D);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,B){let W=It.get(D);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(D,B=0,W=0){T=D,E=B,b=W;let Y=!0,V=null,at=!1,lt=!1;if(D){let bt=It.get(D);if(bt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(bt.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(bt.__hasExternalTextures)R.rebindTextures(D,It.get(D.texture).__webglTexture,It.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Tt=D.depthTexture;if(bt.__boundDepthTexture!==Tt){if(Tt!==null&&It.has(Tt)&&(D.width!==Tt.image.width||D.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let Gt=D.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(lt=!0);let qt=It.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?V=qt[B][W]:V=qt[B],at=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?V=It.get(D).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[W]:V=qt,C.copy(D.viewport),P.copy(D.scissor),U=D.scissorTest}else C.copy(nt).multiplyScalar(H).floor(),P.copy(Mt).multiplyScalar(H).floor(),U=Nt;if(Dt.bindFramebuffer(O.FRAMEBUFFER,V)&&Y&&Dt.drawBuffers(D,V),Dt.viewport(C),Dt.scissor(P),Dt.setScissorTest(U),at){let bt=It.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,W)}else if(lt){let bt=It.get(D.texture),Gt=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,bt.__webglTexture,W||0,Gt)}S=-1},this.readRenderTargetPixels=function(D,B,W,Y,V,at,lt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=It.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){Dt.bindFramebuffer(O.FRAMEBUFFER,gt);try{let bt=D.texture,Gt=bt.format,qt=bt.type;if(!G.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!G.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=D.width-Y&&W>=0&&W<=D.height-V&&O.readPixels(B,W,Y,V,zt.convert(Gt),zt.convert(qt),at)}finally{let bt=T!==null?It.get(T).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(D,B,W,Y,V,at,lt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=It.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&lt!==void 0&&(gt=gt[lt]),gt){let bt=D.texture,Gt=bt.format,qt=bt.type;if(!G.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=D.width-Y&&W>=0&&W<=D.height-V){Dt.bindFramebuffer(O.FRAMEBUFFER,gt);let Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,at.byteLength,O.STREAM_READ),O.readPixels(B,W,Y,V,zt.convert(Gt),zt.convert(qt),0);let $t=T!==null?It.get(T).__webglFramebuffer:null;Dt.bindFramebuffer(O.FRAMEBUFFER,$t);let _e=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $y(O,_e,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,at),O.deleteBuffer(Tt),O.deleteSync(_e),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,B=null,W=0){D.isTexture!==!0&&(rl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,D=arguments[1]);let Y=Math.pow(2,-W),V=Math.floor(D.image.width*Y),at=Math.floor(D.image.height*Y),lt=B!==null?B.x:0,gt=B!==null?B.y:0;R.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,lt,gt,V,at),Dt.unbindTexture()},this.copyTextureToTexture=function(D,B,W=null,Y=null,V=0){D.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1],B=arguments[2],V=arguments[3]||0,W=null);let at,lt,gt,bt,Gt,qt,Tt,$t,_e,ve=D.isCompressedTexture?D.mipmaps[V]:D.image;W!==null?(at=W.max.x-W.min.x,lt=W.max.y-W.min.y,gt=W.isBox3?W.max.z-W.min.z:1,bt=W.min.x,Gt=W.min.y,qt=W.isBox3?W.min.z:0):(at=ve.width,lt=ve.height,gt=ve.depth||1,bt=0,Gt=0,qt=0),Y!==null?(Tt=Y.x,$t=Y.y,_e=Y.z):(Tt=0,$t=0,_e=0);let We=zt.convert(B.format),ye=zt.convert(B.type),Ft;B.isData3DTexture?(R.setTexture3D(B,0),Ft=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Ft=O.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Ft=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);let Ds=O.getParameter(O.UNPACK_ROW_LENGTH),Me=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Yn=O.getParameter(O.UNPACK_SKIP_PIXELS),Io=O.getParameter(O.UNPACK_SKIP_ROWS),_n=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ve.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ve.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let qa=D.isDataArrayTexture||D.isData3DTexture,ke=B.isDataArrayTexture||B.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let us=It.get(D),Za=It.get(B),Fn=It.get(us.__renderTarget),ir=It.get(Za.__renderTarget);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let nr=0;nr<gt;nr++)qa&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(D).__webglTexture,V,qt+nr),D.isDepthTexture?(ke&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(B).__webglTexture,V,_e+nr),O.blitFramebuffer(bt,Gt,at,lt,Tt,$t,at,lt,O.DEPTH_BUFFER_BIT,O.NEAREST)):ke?O.copyTexSubImage3D(Ft,V,Tt,$t,_e+nr,bt,Gt,at,lt):O.copyTexSubImage2D(Ft,V,Tt,$t,_e+nr,bt,Gt,at,lt);Dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ke?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Ft,V,Tt,$t,_e,at,lt,gt,We,ye,ve.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,V,Tt,$t,_e,at,lt,gt,We,ve.data):O.texSubImage3D(Ft,V,Tt,$t,_e,at,lt,gt,We,ye,ve):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,V,Tt,$t,at,lt,We,ye,ve.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,V,Tt,$t,ve.width,ve.height,We,ve.data):O.texSubImage2D(O.TEXTURE_2D,V,Tt,$t,at,lt,We,ye,ve);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ds),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Yn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Io),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_n),V===0&&B.generateMipmaps&&O.generateMipmap(Ft),Dt.unbindTexture()},this.copyTextureToTexture3D=function(D,B,W=null,Y=null,V=0){return D.isTexture!==!0&&(rl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,Y=arguments[1]||null,D=arguments[2],B=arguments[3],V=arguments[4]||0),rl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,B,W,Y,V)},this.initRenderTarget=function(D){It.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),Dt.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,Dt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ua=class extends di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},xd=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=Os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yi=new I,ih=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Yi.fromBufferAttribute(this,e),Yi.applyMatrix4(t),this.setXYZ(e,Yi.x,Yi.y,Yi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yi.fromBufferAttribute(this,e),Yi.applyNormalMatrix(t),this.setXYZ(e,Yi.x,Yi.y,Yi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yi.fromBufferAttribute(this,e),Yi.transformDirection(t),this.setXYZ(e,Yi.x,Yi.y,Yi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),n=Ee(n,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qr=class extends jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qo,Qa=new I,Zo=new I,$o=new I,Ko=new ct,tl=new ct,Ag=new jt,Pc=new I,el=new I,Ic=new I,Y0=new ct,df=new ct,q0=new ct,fa=class extends di{constructor(t=new qr){if(super(),this.isSprite=!0,this.type="Sprite",qo===void 0){qo=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xd(e,5);qo.setIndex([0,1,2,0,2,3]),qo.setAttribute("position",new ih(i,3,0,!1)),qo.setAttribute("uv",new ih(i,2,3,!1))}this.geometry=qo,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),Ag.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-$o.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Lc(Pc.set(-.5,-.5,0),$o,o,Zo,n,r),Lc(el.set(.5,-.5,0),$o,o,Zo,n,r),Lc(Ic.set(.5,.5,0),$o,o,Zo,n,r),Y0.set(0,0),df.set(1,0),q0.set(1,1);let a=t.ray.intersectTriangle(Pc,el,Ic,!1,Qa);if(a===null&&(Lc(el.set(-.5,.5,0),$o,o,Zo,n,r),df.set(0,1),a=t.ray.intersectTriangle(Pc,Ic,el,!1,Qa),a===null))return;let l=t.ray.origin.distanceTo(Qa);l<t.near||l>t.far||e.push({distance:l,point:Qa.clone(),uv:ur.getInterpolation(Qa,Pc,el,Ic,Y0,df,q0,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lc(s,t,e,i,n,r){Ko.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(tl.x=r*Ko.x-n*Ko.y,tl.y=n*Ko.x+r*Ko.y):tl.copy(Ko),s.copy(t),s.x+=tl.x,s.y+=tl.y,s.applyMatrix4(Ag)}var vd=class extends Zi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Sn,h=Sn,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nh=class extends oi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jo=new jt,Z0=new jt,Fc=[],$0=new Hs,WE=new jt,il=new Jt,nl=new Vs,da=class extends Jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,WE)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jo),$0.copy(t.boundingBox).applyMatrix4(Jo),this.boundingBox.union($0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jo),nl.copy(t.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(nl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nl.copy(this.boundingSphere),nl.applyMatrix4(i),t.ray.intersectsSphere(nl)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Jo),Z0.multiplyMatrices(i,Jo),il.matrixWorld=Z0,il.raycast(t,Fc);for(let o=0,a=Fc.length;o<a;o++){let l=Fc[o];l.instanceId=r,l.object=this,e.push(l)}Fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new vd(new Float32Array(n*this.count),n,this.count,Yd,ds));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var pa=class extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sh=new I,rh=new I,K0=new jt,sl=new Yr,Nc=new Vs,pf=new I,J0=new I,pl=class extends di{constructor(t=new Le,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)sh.fromBufferAttribute(e,n-1),rh.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=sh.distanceTo(rh);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(n),Nc.radius+=r,t.ray.intersectsSphere(Nc)===!1)return;K0.copy(n).invert(),sl.copy(t.ray).applyMatrix4(K0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),v=h.getX(_+1),y=Uc(this,t,sl,l,m,v);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=Uc(this,t,sl,l,_,p);m&&e.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){let m=Uc(this,t,sl,l,_,_+1);m&&e.push(m)}if(this.isLineLoop){let _=Uc(this,t,sl,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uc(s,t,e,i,n,r){let o=s.geometry.attributes.position;if(sh.fromBufferAttribute(o,n),rh.fromBufferAttribute(o,r),e.distanceSqToSegment(sh,rh,pf,J0)>i)return;pf.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(pf);if(!(l<t.near||l>t.far))return{distance:l,point:J0.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var yd=class extends jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},j0=new jt,Md=new Yr,Oc=new Vs,Bc=new I,ml=class extends di{constructor(t=new Le,e=new yd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(n),Oc.radius+=r,t.ray.intersectsSphere(Oc)===!1)return;j0.copy(n).invert(),Md.copy(t.ray).applyMatrix4(j0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);Bc.fromBufferAttribute(u,p),Q0(Bc,p,l,n,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Bc.fromBufferAttribute(u,g),Q0(Bc,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Q0(s,t,e,i,n,r,o){let a=Md.distanceSqToPoint(s);if(a<e){let l=new I;Md.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qn=class extends Zi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ma=class s extends Le{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=yi(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new ct,f=new I,g=new I,_=new I,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let y=i+v*h*n,x=Math.sin(y),w=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*w,o.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),a.push(d.x,d.y);let b=l[3*E+0]*x,T=l[3*E+1],S=l[3*E+0]*w;c.push(b,T,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let x=y+v*t.length,w=x,E=x+t.length,b=x+t.length+1,T=x+1;r.push(w,E,T),r.push(b,T,E)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var ga=class s extends Le{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Di=class s extends Le{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function v(){let x=new I,w=new I,E=0,b=(e-t)/i;for(let T=0;T<=r;T++){let S=[],M=T/r,C=M*(e-t)+t;for(let P=0;P<=n;P++){let U=P/n,F=U*l+a,z=Math.sin(F),k=Math.cos(F);w.x=C*z,w.y=-M*i+p,w.z=C*k,u.push(w.x,w.y,w.z),x.set(z,b,k).normalize(),d.push(x.x,x.y,x.z),f.push(U,1-M),S.push(g++)}_.push(S)}for(let T=0;T<n;T++)for(let S=0;S<r;S++){let M=_[S][T],C=_[S+1][T],P=_[S+1][T+1],U=_[S][T+1];(t>0||S!==0)&&(h.push(M,C,U),E+=3),(e>0||S!==r-1)&&(h.push(C,P,U),E+=3)}c.addGroup(m,E,0),m+=E}function y(x){let w=g,E=new ct,b=new I,T=0,S=x===!0?t:e,M=x===!0?1:-1;for(let P=1;P<=n;P++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let P=0;P<=n;P++){let F=P/n*l+a,z=Math.cos(F),k=Math.sin(F);b.x=S*k,b.y=p*M,b.z=S*z,u.push(b.x,b.y,b.z),d.push(0,M,0),E.x=z*.5+.5,E.y=k*.5*M+.5,f.push(E.x,E.y),g++}for(let P=0;P<n;P++){let U=w+P,F=C+P;x===!0?h.push(F,F+1,U):h.push(F+1,F,U),T+=3}c.addGroup(m,T,x===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oh=class s extends Di{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sd=class s extends Le{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new I,x=new I,w=new I;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],w),l(y,x,w,v)}function l(v,y,x,w){let E=w+1,b=[];for(let T=0;T<=E;T++){b[T]=[];let S=v.clone().lerp(x,T/E),M=y.clone().lerp(x,T/E),C=E-T;for(let P=0;P<=C;P++)P===0&&T===E?b[T][P]=S:b[T][P]=S.clone().lerp(M,P/C)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){let M=Math.floor(S/2);S%2===0?(d(b[T][M+1]),d(b[T+1][M]),d(b[T][M])):(d(b[T][M+1]),d(b[T+1][M+1]),d(b[T+1][M]))}}function c(v){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=p(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(x,1-w)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],w=o[v+4],E=Math.max(y,x,w),b=Math.min(y,x,w);E>.9&&b<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){let v=new I,y=new I,x=new I,w=new I,E=new ct,b=new ct,T=new ct;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),w.copy(v).add(y).add(x).divideScalar(3);let C=p(w);_(E,M+0,v,C),_(b,M+2,y,C),_(T,M+4,x,C)}}function _(v,y,x,w){w<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ah=class s extends Sd{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ui=class s extends Le{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let v=[],y=m/i,x=0;m===0&&o===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(n+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(n+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(E+x,1-y),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=h[m][v+1],x=h[m][v],w=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&f.push(y,x,E),(m!==i-1||l<Math.PI)&&f.push(x,w,E)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class s extends Le{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let _=g/n*r,p=f/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let _=(n+1)*f+g-1,p=(n+1)*(f-1)+g-1,m=(n+1)*(f-1)+g,v=(n+1)*f+g;o.push(_,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lh=class extends jn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new At(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},ch=class extends me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},$i=class extends jn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gg,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ii=class extends $i{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yi(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function kc(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function XE(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var _a=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bd=class extends _a{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Km,endingEnd:Km}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jm:r=t,a=2*e-i;break;case jm:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jm:o=t,l=2*i-e;break;case jm:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+y*o[l+w]+x*o[u+w];return r}},Ed=class extends _a{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},wd=class extends _a{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ts=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ed(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xc:e=this.InterpolantFactoryMethodDiscrete;break;case td:e=this.InterpolantFactoryMethodLinear;break;case ku:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xc;case this.InterpolantFactoryMethodLinear:return td;case this.InterpolantFactoryMethodSmooth:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&XE(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ku,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ts.prototype.TimeBufferType=Float32Array;ts.prototype.ValueBufferType=Float32Array;ts.prototype.DefaultInterpolation=td;var Zr=class extends ts{constructor(t,e,i){super(t,e,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Xc;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends ts{};Td.prototype.ValueTypeName="color";var Ad=class extends ts{};Ad.prototype.ValueTypeName="number";var Dd=class extends _a{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},hh=class extends ts{InterpolantFactoryMethodLinear(t){return new Dd(this.times,this.values,this.getValueSize(),t)}};hh.prototype.ValueTypeName="quaternion";hh.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ts{constructor(t,e,i){super(t,e,i)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Xc;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Cd=class extends ts{};Cd.prototype.ValueTypeName="vector";var tg={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Rd=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},YE=new Rd,gl=class{constructor(t){this.manager=t!==void 0?t:YE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pd=class extends gl{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=tg.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=fl("img");function l(){h(),tg.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var uh=class extends gl{constructor(t){super(t)}load(t,e,i,n){let r=new Zi,o=new Pd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Id=class extends di{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var mf=new jt,eg=new I,ig=new I,Ld=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;eg.setFromMatrixPosition(t.matrixWorld),e.position.copy(eg),ig.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ig),e.updateMatrixWorld(),mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fd=class extends Ld{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Id{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ng(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ng();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ng(){return performance.now()}var jd="\\[\\]\\.:\\/",qE=new RegExp("["+jd+"]","g"),Qd="[^"+jd+"]",ZE="[^"+jd.replace("\\.","")+"]",$E=/((?:WC+[\/:])*)/.source.replace("WC",Qd),KE=/(WCOD+)?/.source.replace("WCOD",ZE),JE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),jE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),QE=new RegExp("^"+$E+KE+JE+jE+"$"),tw=["material","materials","bones","map"],Nd=class{constructor(t,e,i){let n=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qE,"")}static parseTrackName(t){let e=QE.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);tw.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Nd;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NA=new Float32Array(1);var _l=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(yi(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dh=class extends zs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ud}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ud);function Ws(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Ug(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var hn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},El={duration:.5,overwrite:!1,delay:0},mp,Ci,Ve,On=1e8,Te=1/On,ap=Math.PI*2,ew=ap/4,iw=0,Og=Math.sqrt,nw=Math.cos,sw=Math.sin,gi=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},Ys=function(t){return typeof t=="number"},Dh=function(t){return typeof t>"u"},ys=function(t){return typeof t=="object"},cn=function(t){return t!==!1},gp=function(){return typeof window<"u"},_h=function(t){return Ke(t)||gi(t)},Bg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ki=Array.isArray,rw=/random\([^)]+\)/g,ow=/,\s*/g,Dg=/(?:-?\.?\d|\.)+/gi,_p=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,no=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,tp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,xp=/[+-]=-?[.\d]+/,aw=/[^,'"\[\]\s]+/gi,lw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ye,xs,lp,vp,wn={},Mh={},kg,zg=function(t){return(Mh=Ma(t,wn))&&zi},Ch=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},wl=function(t,e){return!e&&console.warn(t)},Hg=function(t,e){return t&&(wn[t]=e)&&Mh&&(Mh[t]=e)||wn},Tl=function(){return 0},cw={suppressEvents:!0,isStart:!0,kill:!1},xh={suppressEvents:!0,kill:!1},hw={suppressEvents:!0},yp={},gr=[],cp={},Vg,an={},ep={},Cg=30,vh=[],Mp="",Sp=function(t){var e=t[0],i,n;if(ys(e)||Ke(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=vh.length;n--&&!vh[n].targetTest(e););i=vh[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new Tp(t[n],i)))||t.splice(n,1);return t},_r=function(t){return t._gsap||Sp(Bn(t))[0]._gsap},bp=function(t,e,i){return(i=t[e])&&Ke(i)?t[e]():Dh(i)&&t.getAttribute&&t.getAttribute(e)||i},Ki=function(t,e){return(t=t.split(",")).forEach(e)||t},Je=function(t){return Math.round(t*1e5)/1e5||0},Xe=function(t){return Math.round(t*1e7)/1e7||0},so=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},uw=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Sh=function(){var t=gr.length,e=gr.slice(0),i,n;for(cp={},gr.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Ep=function(t){return!!(t._initted||t._startAt||t.add)},Gg=function(t,e,i,n){gr.length&&!Ci&&Sh(),t.render(e,i,n||!!(Ci&&e<0&&Ep(t))),gr.length&&!Ci&&Sh()},Wg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(aw).length<2?e:gi(t)?t.trim():t},Xg=function(t){return t},Tn=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},fw=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},Ma=function(t,e){for(var i in e)t[i]=e[i];return t},Rg=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=ys(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},bh=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},Ml=function(t){var e=t.parent||Ye,i=t.keyframes?fw(ki(t.keyframes)):Tn;if(cn(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},dw=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},Yg=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},Rh=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},xr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},to=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},pw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},hp=function(t,e,i,n){return t._startAt&&(Ci?t._startAt.revert(xh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},mw=function s(t){return!t||t._ts&&s(t.parent)},Pg=function(t){return t._repeat?Sa(t._tTime,t=t.duration()+t._rDelay)*t:0},Sa=function(t,e){var i=Math.floor(t=Xe(t/e));return t&&i===t?i-1:i},Eh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ph=function(t){return t._end=Xe(t._start+(t._tDur/Math.abs(t._ts||t._rts||Te)||0))},Ih=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Xe(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ph(t),i._dirty||to(i,t)),t},qg=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=Eh(t.rawTime(),e),(!e._dur||Rl(0,e.totalDuration(),i)-e._tTime>Te)&&e.render(i,!0)),to(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-Te}},vs=function(t,e,i,n){return e.parent&&xr(e),e._start=Xe((Ys(i)?i:!i&&wh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Ye?Un(t,i,e):t._time)+e._delay),e._end=Xe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Yg(t,e,"_first","_last",t._sort?"_start":0),wh(e)||(t._recent=e),n||qg(t,e),t._ts<0&&Ih(t,t._tTime),t},Zg=function(t,e){return(wn.ScrollTrigger||Ch("scrollTrigger",e))&&wn.ScrollTrigger.create(e,t)},$g=function(t,e,i,n,r){if(Cp(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Ci&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Vg!==ln.frame)return gr.push(t),t._lazy=[r,n],1},gw=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},wh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},_w=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&gw(t)&&!(!t._initted&&wh(t))||(t._ts<0||t._dp._ts<0)&&!wh(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=Rl(0,t._tDur,e),h=Sa(l,a),t._yoyo&&h&1&&(o=1-o),h!==Sa(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Ci||n||t._zTime===Te||!e&&t._zTime){if(!t._initted&&$g(t,e,n,i,l))return;for(u=t._zTime,t._zTime=e||(i?Te:0),i||(i=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&hp(t,e,i,!0),t._onUpdate&&!i&&En(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&En(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&xr(t,1),!i&&!Ci&&(En(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},xw=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},ba=function(t,e,i,n){var r=t._repeat,o=Xe(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Xe(o*(r+1)+t._rDelay*r):o,a>0&&!n&&Ih(t,t._tTime=t._tDur*a),t.parent&&Ph(t),i||to(t.parent,t),t},Ig=function(t){return t instanceof Bi?to(t):ba(t,t._dur)},vw={_start:0,endTime:Tl,totalDuration:Tl},Un=function s(t,e,i){var n=t.labels,r=t._recent||vw,o=t.duration()>=On?r.endTime(!1):t._dur,a,l,c;return gi(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(ki(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},Sl=function(t,e,i){var n=Ys(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=cn(l.vars.inherit)&&l.parent;o.immediateRender=cn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new ni(e[0],o,e[r+1])},vr=function(t,e){return t||t===0?e(t):e},Rl=function(t,e,i){return i<t?t:i>e?e:i},Ri=function(t,e){return!gi(t)||!(e=lw.exec(t))?"":e[1]},yw=function(t,e,i){return vr(i,function(n){return Rl(t,e,n)})},up=[].slice,Kg=function(t,e){return t&&ys(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ys(t[0]))&&!t.nodeType&&t!==xs},Mw=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return gi(n)&&!e||Kg(n,1)?(r=i).push.apply(r,Bn(n)):i.push(n)})||i},Bn=function(t,e,i){return Ve&&!e&&Ve.selector?Ve.selector(t):gi(t)&&!i&&(lp||!Ea())?up.call((e||vp).querySelectorAll(t),0):ki(t)?Mw(t,i):Kg(t)?up.call(t,0):t?[t]:[]},fp=function(t){return t=Bn(t)[0]||wl("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Bn(e,i.querySelectorAll?i:i===t?wl("Invalid scope")||vp.createElement("div"):t)}},Jg=function(t){return t.sort(function(){return .5-Math.random()})},jg=function(t){if(Ke(t))return t;var e=ys(t)?t:{each:t},i=eo(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,h=n,u=n;return gi(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(d,f,g){var _=(g||e).length,p=o[_],m,v,y,x,w,E,b,T,S;if(!p){if(S=e.grid==="auto"?0:(e.grid||[1,On])[1],!S){for(b=-On;b<(b=g[S++].getBoundingClientRect().left)&&S<_;);S<_&&S--}for(p=o[_]=[],m=l?Math.min(S,_)*h-.5:n%S,v=S===On?0:l?_*u/S-.5:n/S|0,b=0,T=On,E=0;E<_;E++)y=E%S-m,x=v-(E/S|0),p[E]=w=c?Math.abs(c==="y"?x:y):Og(y*y+x*x),w>b&&(b=w),w<T&&(T=w);n==="random"&&Jg(p),p.max=b-T,p.min=T,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(S>_?_-1:c?c==="y"?_/S:S:Math.max(S,_/S))||0)*(n==="edges"?-1:1),p.b=_<0?r-_:r,p.u=Ri(e.amount||e.each)||0,i=i&&_<0?Fw(i):i}return _=(p[d]-p.min)/p.max||0,Xe(p.b+(i?i(_):_)*p.v)+p.u}},dp=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=Xe(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(Ys(i)?0:Ri(i))}},Qg=function(t,e){var i=ki(t),n,r;return!i&&ys(t)&&(n=i=t.radius||On,t.values?(t=Bn(t.values),(r=!Ys(t[0]))&&(n*=n)):t=dp(t.increment)),vr(e,i?Ke(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=On,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!n||c<=n?t[h]:o,r||h===o||Ys(o)?h:h+Ri(o)}:dp(t))},t_=function(t,e,i,n){return vr(ki(t)?!e:i===!0?!!(i=0):!n,function(){return ki(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},Sw=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},bw=function(t,e){return function(i){return t(parseFloat(i))+(e||Ri(i))}},Ew=function(t,e,i){return i_(t,e,0,1,i)},e_=function(t,e,i){return vr(i,function(n){return t[~~e(n)]})},ww=function s(t,e,i){var n=e-t;return ki(t)?e_(t,s(0,t.length),e):vr(i,function(r){return(n+(r-t)%n)%n+t})},Tw=function s(t,e,i){var n=e-t,r=n*2;return ki(t)?e_(t,s(0,t.length-1),e):vr(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},wa=function(t){return t.replace(rw,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(ow);return t_(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},i_=function(t,e,i,n,r){var o=e-t,a=n-i;return vr(r,function(l){return i+((l-t)/o*a||0)})},Aw=function s(t,e,i,n){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=gi(t),a={},l,c,h,u,d;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(ki(t)&&!ki(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(g){g*=u;var _=Math.min(d,~~g);return h[_](g-_)},i=e}else n||(t=Ma(ki(t)?[]:{},t));if(!h){for(l in e)Ap.call(a,t,l,"get",e[l]);r=function(g){return Ip(g,a)||(o?t.p:t)}}}return vr(i,r)},Lg=function(t,e,i){var n=t.labels,r=On,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},En=function(t,e,i){var n=t.vars,r=n[e],o=Ve,a=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&gr.length&&Sh(),a&&(Ve=a),h=l?r.apply(c,l):r.call(c),Ve=o,h},vl=function(t){return xr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ci),t.progress()<1&&En(t,"onInterrupt"),t},ya,n_=[],s_=function(t){if(t)if(t=!t.name&&t.default||t,gp()||t.headless){var e=t.name,i=Ke(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:Tl,render:Ip,add:Ap,kill:Ww,modifier:Gw,rawVars:0},o={targetTest:0,get:0,getSetter:Lh,aliases:{},register:0};if(Ea(),t!==n){if(an[e])return;Tn(n,Tn(bh(t,r),o)),Ma(n.prototype,Ma(r,bh(t,o))),an[n.prop=e]=n,t.targetTest&&(vh.push(n),yp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Hg(e,n),t.register&&t.register(zi,n,Ji)}else n_.push(t)},Fe=255,yl={aqua:[0,Fe,Fe],lime:[0,Fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Fe],navy:[0,0,128],white:[Fe,Fe,Fe],olive:[128,128,0],yellow:[Fe,Fe,0],orange:[Fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Fe,0,0],pink:[Fe,192,203],cyan:[0,Fe,Fe],transparent:[Fe,Fe,Fe,0]},ip=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*Fe+.5|0},r_=function(t,e,i){var n=t?Ys(t)?[t>>16,t>>8&Fe,t&Fe]:0:yl.black,r,o,a,l,c,h,u,d,f,g;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),yl[t])n=yl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&Fe,n&Fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&Fe,t&Fe]}else if(t.substr(0,3)==="hsl"){if(n=g=t.match(Dg),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=ip(l+1/3,r,o),n[1]=ip(l,r,o),n[2]=ip(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(_p),i&&n.length<4&&(n[3]=1),n}else n=t.match(Dg)||yl.transparent;n=n.map(Number)}return e&&!g&&(r=n[0]/Fe,o=n[1]/Fe,a=n[2]/Fe,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},o_=function(t){var e=[],i=[],n=-1;return t.split(Xs).forEach(function(r){var o=r.match(no)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},Fg=function(t,e,i){var n="",r=(t+n).match(Xs),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=r_(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(h=o_(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(Xs,"1").split(no),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split(Xs),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},Xs=function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in yl)s+="|"+t+"\\b";return new RegExp(s+")","gi")}(),Dw=/hsl[a]?\(/,wp=function(t){var e=t.join(" "),i;if(Xs.lastIndex=0,Xs.test(e))return i=Dw.test(e),t[1]=Fg(t[1],i),t[0]=Fg(t[0],i,o_(t[1])),!0},Al,ln=function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,d,f,g=function _(p){var m=s()-n,v=p===!0,y,x,w,E;if((m>t||m<0)&&(i+=m-e),n+=m,w=n-i,y=w-o,(y>0||v)&&(E=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,o+=y+(y>=r?0:r-y),x=1),v||(l=c(_)),x)for(f=0;f<a.length;f++)a[f](w,d,E,p)};return u={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){kg&&(!lp&&gp()&&(xs=lp=window,vp=xs.document||{},wn.gsap=zi,(xs.gsapVersions||(xs.gsapVersions=[])).push(zi.version),zg(Mh||xs.GreenSockGlobals||!xs.gsap&&xs||{}),n_.forEach(s_)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,o-u.time*1e3+1|0)},Al=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Al=0,c=Tl},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),o=u.time*1e3+r},add:function(p,m,v){var y=m?function(x,w,E,b){p(x,w,E,b),u.remove(y)}:p;return u.remove(p),a[v?"unshift":"push"](y),Ea(),y},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},u}(),Ea=function(){return!Al&&ln.wake()},de={},Cw=/^[\d.\-M][\d.\-,\s]/,Rw=/["']/g,Pw=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(Rw,"").trim():+c,n=l.substr(a+1).trim();return e},Iw=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},Lw=function(t){var e=(t+"").split("("),i=de[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[Pw(e[1])]:Iw(t).split(",").map(Wg)):de._CE&&Cw.test(t)?de._CE("",t):i},Fw=function(t){return function(e){return 1-t(1-e)}},eo=function(t,e){return t&&(Ke(t)?t:de[t]||Lw(t))||e},ro=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return Ki(t,function(a){de[a]=wn[a]=r,de[o=a.toLowerCase()]=i;for(var l in r)de[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=de[a+"."+l]=r[l]}),r},a_=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},np=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/ap*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*sw((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:a_(a);return r=ap/r,l.config=function(c,h){return s(t,c,h)},l},sp=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:a_(i);return n.config=function(r){return s(t,r)},n};Ki("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;ro(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});de.Linear.easeNone=de.none=de.Linear.easeIn;ro("Elastic",np("in"),np("out"),np());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};ro("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ro("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ro("Circ",function(s){return-(Og(1-s*s)-1)});ro("Sine",function(s){return s===1?1:-nw(s*ew)+1});ro("Back",sp("in"),sp("out"),sp());de.SteppedEase=de.steps=wn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-Te;return function(a){return((n*Rl(0,o,a)|0)+r)*i}}};El.ease=de["quad.out"];Ki("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Mp+=s+","+s+"Params,"});var Tp=function(t,e){this.id=iw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:bp,this.set=e?e.getSetter:Lh},Dl=function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ba(this,+e.duration,1,1),this.data=e.data,Ve&&(this._ctx=Ve,Ve.data.push(this)),Al||ln.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,ba(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(Ea(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ih(this,i),!r._dp||r.parent||qg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&vs(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Te||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Gg(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Pg(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Pg(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Sa(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-Te?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Eh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Te?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Rl(-Math.abs(this._delay),a,r),n!==!1),Ph(this),pw(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ea(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Te,o;if(r)for(this._tTime-=Te,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Te){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=Xe(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&vs(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(cn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Eh(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=hw);var n=Ci;return Ci=i,Ep(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ci=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Ig(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Ig(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Un(this,i),cn(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,cn(n)),this._dur||(this._zTime=-Te),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Te:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Te,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Te)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=Ke(i)?i:Xg,l=function(){var h=n.then;n.then=null,r&&r(),Ke(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){vl(this)},s}();Tn(Dl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Te,_prom:0,_ps:!1,_rts:1});var Bi=function(s){Ug(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=cn(i.sortChildren),Ye&&vs(i.parent||Ye,Ws(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&Zg(Ws(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return Sl(0,arguments,this),this},e.from=function(n,r,o){return Sl(1,arguments,this),this},e.fromTo=function(n,r,o,a){return Sl(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,Ml(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new ni(n,r,Un(this,o),1),this},e.call=function(n,r,o){return vs(this,ni.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new ni(n,o,Un(this,l)),this},e.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,Ml(o).immediateRender=cn(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},e.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,Ml(a).immediateRender=cn(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Xe(n),u=this._zTime<0!=n<0&&(this._initted||!c),d,f,g,_,p,m,v,y,x,w,E,b;if(this!==Ye&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),d=h,x=this._start,y=this._ts,m=!y,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(E=this._yoyo,p=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(p*100+n,r,o);if(d=Xe(h%p),h===l?(_=this._repeat,d=c):(w=Xe(h/p),_=~~w,_&&_===w&&(d=c,_--),d>c&&(d=c)),w=Sa(this._tTime,p),!a&&this._tTime&&w!==_&&this._tTime-w*p-this._dur<=0&&(w=_),E&&_&1&&(d=c-d,b=1),_!==w&&!this._lock){var T=E&&w&1,S=T===(E&&_&1);if(_<w&&(T=!T),a=T?0:h%c?c:h,this._lock=1,this.render(a||(b?0:Xe(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&En(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=T?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=xw(this,Xe(a),Xe(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!w&&(En(this,"onStart"),this._tTime!==h))return this;if(d>=a&&n>=0)for(f=this._first;f;){if(g=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(n,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=-Te);break}}f=g}else{f=this._last;for(var M=n<0?n:d;f;){if(g=f._prev,(f._act||M<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(n,r,o);if(f.render(f._ts>0?(M-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(M-f._start)*f._ts,r,o||Ci&&Ep(f)),d!==this._time||!this._ts&&!m){v=0,g&&(h+=this._zTime=M?-Te:Te);break}}f=g}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-Te)._zTime=d>=a?1:-1,this._ts))return this._start=x,Ph(this),this.render(n,r,o);this._onUpdate&&!r&&En(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&xr(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(En(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(Ys(r)||(r=Un(this,r,n)),!(n instanceof Dl)){if(ki(n))return n.forEach(function(a){return o.add(a,r)}),this;if(gi(n))return this.addLabel(n,r);if(Ke(n))n=ni.delayedCall(0,n);else return this}return this!==n?vs(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-On);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof ni?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return gi(n)?this.removeLabel(n):Ke(n)?this.killTweensOf(n):(n.parent===this&&Rh(this,n),n===this._recent&&(this._recent=this._last),to(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xe(ln.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Un(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=ni.delayedCall(0,r||Tl,o);return a.data="isPause",this._hasPause=1,vs(this,a,Un(this,n))},e.removePause=function(n){var r=this._first;for(n=Un(this,n);r;)r._start===n&&r.data==="isPause"&&xr(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)mr!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=Bn(n),l=this._first,c=Ys(r),h;l;)l instanceof ni?uw(l._targets,a)&&(c?(!mr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=Un(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,g=ni.to(o,Tn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Te,onStart:function(){if(o.pause(),!f){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&ba(g,p,0,1).render(g._time,!0,!0),f=1}h&&h.apply(g,u||[])}},r));return d?g.render(0):g},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,Tn({startAt:{time:Un(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Lg(this,Un(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Lg(this,Un(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Te)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Xe(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return to(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),to(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=On,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,vs(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Xe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;ba(o,o===Ye&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Ye._ts&&(Gg(Ye,Eh(n,Ye)),Vg=ln.frame),ln.frame>=Cg){Cg+=hn.autoSleep||120;var r=Ye._first;if((!r||!r._ts)&&hn.autoSleep&&ln._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ln.sleep()}}},t}(Dl);Tn(Bi.prototype,{_lock:0,_hasPause:0,_forcing:0});var Nw=function(t,e,i,n,r,o,a){var l=new Ji(this._pt,t,e,0,1,Pp,null,r),c=0,h=0,u,d,f,g,_,p,m,v;for(l.b=i,l.e=n,i+="",n+="",(m=~n.indexOf("random("))&&(n=wa(n)),o&&(v=[i,n],o(v,t,e),i=v[0],n=v[1]),d=i.match(tp)||[];u=tp.exec(n);)g=u[0],_=n.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),g!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:g.charAt(1)==="="?so(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=tp.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(xp.test(n)||m)&&(l.e=0),this._pt=l,l},Ap=function(t,e,i,n,r,o,a,l,c,h){Ke(n)&&(n=n(r||0,t,o));var u=t[e],d=i!=="get"?i:Ke(u)?c?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ke(u)?c?zw:c_:Rp,g;if(gi(n)&&(~n.indexOf("random(")&&(n=wa(n)),n.charAt(1)==="="&&(g=so(d,n)+(Ri(d)||0),(g||g===0)&&(n=g))),!h||d!==n||pp)return!isNaN(d*n)&&n!==""?(g=new Ji(this._pt,t,e,+d||0,n-(d||0),typeof u=="boolean"?Vw:h_,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!u&&!(e in t)&&Ch(e,n),Nw.call(this,t,e,d,n,f,l||hn.stringFilter,c))},Uw=function(t,e,i,n,r){if(Ke(t)&&(t=bl(t,r,e,i,n)),!ys(t)||t.style&&t.nodeType||ki(t)||Bg(t))return gi(t)?bl(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=bl(t[a],r,e,i,n);return o},Dp=function(t,e,i,n,r,o){var a,l,c,h;if(an[t]&&(a=new an[t]).init(r,a.rawVars?e[t]:Uw(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new Ji(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==ya))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},mr,pp,Cp=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,d=n.keyframes,f=n.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,v=m&&m.data==="nested"?m.vars.targets:p,y=t._overwrite==="auto"&&!mp,x=t.timeline,w=n.easeReverse||u,E,b,T,S,M,C,P,U,F,z,k,q,H;if(x&&(!d||!r)&&(r="none"),t._ease=eo(r,El.ease),t._rEase=w&&(eo(w)||t._ease),t._from=!x&&!!n.runBackwards,t._from&&(t.ratio=1),!x||d&&!n.stagger){if(U=p[0]?_r(p[0]).harness:0,q=U&&n[U.prop],E=bh(n,yp),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!f?_.render(-1,!0):_.revert(h&&g?xh:cw),_._lazy=0),o){if(xr(t._startAt=ni.set(p,Tn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&cn(l),startAt:null,delay:0,onUpdate:c&&function(){return En(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ci||!a&&!f)&&t._startAt.revert(xh),a&&g&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&g&&!_){if(e&&(a=!1),T=Tn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&cn(l),immediateRender:a,stagger:0,parent:m},E),q&&(T[U.prop]=q),xr(t._startAt=ni.set(p,T)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ci?t._startAt.revert(xh):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Te,Te);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&cn(l)||l&&!g,b=0;b<p.length;b++){if(M=p[b],P=M._gsap||Sp(p)[b]._gsap,t._ptLookup[b]=z={},cp[P.id]&&gr.length&&Sh(),k=v===p?b:v.indexOf(M),U&&(F=new U).init(M,q||E,t,k,v)!==!1&&(t._pt=S=new Ji(t._pt,M,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(et){z[et]=S}),F.priority&&(C=1)),!U||q)for(T in E)an[T]&&(F=Dp(T,E,t,k,M,v))?F.priority&&(C=1):z[T]=S=Ap.call(t,M,T,"get",E[T],k,v,0,n.stringFilter);t._op&&t._op[b]&&t.kill(M,t._op[b]),y&&t._pt&&(mr=t,Ye.killTweensOf(M,z,t.globalTime(e)),H=!t.parent,mr=0),t._pt&&l&&(cp[P.id]=1)}C&&Lp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!H,d&&e<=0&&x.render(On,!0,!0)},Ow=function(t,e,i,n,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return pp=1,t.vars[e]="+=0",Cp(t,a),pp=0,l?wl(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Je(i)+Ri(u.e)),u.b&&(u.b=h.s+Ri(u.b))},Bw=function(t,e){var i=t[0]?_r(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=Ma({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},kw=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(ki(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},bl=function(t,e,i,n,r){return Ke(t)?t.call(e,i,n,r):gi(t)&&~t.indexOf("random(")?wa(t):t},Th=Mp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",l_={};Ki(Th+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return l_[s]=1});Th=Th.split(",");var ni=function(s){Ug(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:Ml(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=n.parent||Ye,v=(ki(i)||Bg(i)?Ys(i[0]):"length"in n)?[i]:Bn(i),y,x,w,E,b,T,S,M;if(a._targets=v.length?Sp(v):wl("GSAP target "+i+" not found. https://gsap.com",!hn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||d||_h(c)||_h(h)){n=a.vars;var C=n.easeReverse||n.yoyoEase;if(y=a.timeline=new Bi({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:v}),y.kill(),y.parent=y._dp=Ws(a),y._start=0,d||_h(c)||_h(h)){if(E=v.length,S=d&&jg(d),ys(d))for(b in d)~Th.indexOf(b)&&(M||(M={}),M[b]=d[b]);for(x=0;x<E;x++)w=bh(n,l_),w.stagger=0,C&&(w.easeReverse=C),M&&Ma(w,M),T=v[x],w.duration=+bl(c,Ws(a),x,T,v),w.delay=(+bl(h,Ws(a),x,T,v)||0)-a._delay,!d&&E===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),y.to(T,w,S?S(x,T,v):0),y._ease=de.none;y.duration()?c=h=0:a.timeline=0}else if(g){Ml(Tn(y.vars.defaults,{ease:"none"})),y._ease=eo(g.ease||n.ease||"none");var P=0,U,F,z;if(ki(g))g.forEach(function(k){return y.to(v,k,">")}),y.duration();else{w={};for(b in g)b==="ease"||b==="easeEach"||kw(b,g[b],w,g.easeEach);for(b in w)for(U=w[b].sort(function(k,q){return k.t-q.t}),P=0,x=0;x<U.length;x++)F=U[x],z={ease:F.e,duration:(F.t-(x?U[x-1].t:0))/100*c},z[b]=F.v,y.to(v,z,P),P+=z.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!mp&&(mr=Ws(a),Ye.killTweensOf(v),mr=0),vs(m,Ws(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!g&&a._start===Xe(m._time)&&cn(u)&&mw(Ws(a))&&m.data!=="nested")&&(a._tTime=-Te,a.render(Math.max(0,-h)||0)),p&&Zg(Ws(a),p),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-Te&&!h?l:n<Te?0:n,d,f,g,_,p,m,v,y;if(!c)_w(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+n,r,o);if(d=Xe(u%_),u===l?(g=this._repeat,d=c):(p=Xe(u/_),g=~~p,g&&g===p?(d=c,g--):d>c&&(d=c)),m=this._yoyo&&g&1,m&&(d=c-d),p=Sa(this._tTime,_),d===a&&!o&&this._initted&&g===p)return this._tTime=u,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Xe(_*g),!0).invalidate()._lock=0)}if(!this._initted){if($g(this,h?n:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var w=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(x?-1:1)/w:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!p&&(En(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(n<0?n:y._dur*y._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&hp(this,n,r,o),En(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&En(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&hp(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&xr(this,1),!r&&!(h&&!a)&&(u||a||m)&&(En(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){Al||ln.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Cp(this,c),h=this._ease(c/this._dur),Ow(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(Ih(this,0),this.parent||Yg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?vl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ci),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,mr&&mr.vars.overwrite!==!0)._first||vl(this),this.parent&&o!==this.timeline.totalDuration()&&ba(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Bn(n):a,c=this._ptLookup,h=this._pt,u,d,f,g,_,p,m;if((!r||r==="all")&&dw(a,l))return r==="all"&&(this._pt=0),vl(this);for(u=this._op=this._op||[],r!=="all"&&(gi(r)&&(_={},Ki(r,function(v){return _[v]=1}),r=_),r=Bw(a,r)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],r==="all"?(u[m]=r,g=d,f={}):(f=u[m]=u[m]||{},g=r);for(_ in g)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Rh(this,p,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&vl(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return Sl(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return Sl(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return Ye.killTweensOf(n,r,o)},t}(Dl);Tn(ni.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ki("staggerTo,staggerFrom,staggerFromTo",function(s){ni[s]=function(){var t=new Bi,e=up.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Rp=function(t,e,i){return t[e]=i},c_=function(t,e,i){return t[e](i)},zw=function(t,e,i,n){return t[e](n.fp,i)},Hw=function(t,e,i){return t.setAttribute(e,i)},Lh=function(t,e){return Ke(t[e])?c_:Dh(t[e])&&t.setAttribute?Hw:Rp},h_=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Vw=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Pp=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},Ip=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Gw=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},Ww=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Rh(this,e,"_pt"):e.dep||(i=1),e=n;return!i},Xw=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},Lp=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},Ji=function(){function s(e,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||h_,this.d=l||this,this.set=c||Rp,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=Xw,this.m=i,this.mt=r,this.tween=n},s}();Ki(Mp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return yp[s]=1});wn.TweenMax=wn.TweenLite=ni;wn.TimelineLite=wn.TimelineMax=Bi;Ye=new Bi({sortChildren:!1,defaults:El,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});hn.stringFilter=wp;var io=[],yh={},Yw=[],Ng=0,qw=0,rp=function(t){return(yh[t]||Yw).map(function(e){return e()})},Cl=function(){var t=Date.now(),e=[];t-Ng>2&&(rp("matchMediaInit"),io.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=xs.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),rp("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Ng=t,rp("matchMedia"))},u_=function(){function s(e,i){this.selector=i&&fp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=qw++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){Ke(i)&&(r=n,n=i,i=Ke);var o=this,a=function(){var c=Ve,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=fp(r)),Ve=o,u=n.apply(o,arguments),Ke(u)&&o._r.push(u),Ve=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===Ke?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Ve;Ve=null,i(this),Ve=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof ni&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Bi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ni)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=io.length;o--;)io[o].id===this.id&&io.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Cl):a.removeEventListener("change",Cl)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s}(),Zw=function(){function s(e){this.contexts=[],this.scope=e,Ve&&Ve.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){ys(i)||(i={matches:i});var o=new u_(0,r||this.scope),a=o.conditions={},l,c,h;Ve&&!o.selector&&(o.selector=Ve.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=xs.matchMedia(i[c]),l&&(io.indexOf(o)<0&&io.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Cl):l.addEventListener("change",Cl),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s}(),Ah={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return s_(n)})},timeline:function(t){return new Bi(t)},getTweensOf:function(t,e){return Ye.getTweensOf(t,e)},getProperty:function(t,e,i,n){gi(t)&&(t=Bn(t)[0]);var r=_r(t||{}).get,o=i?Xg:Wg;return i==="native"&&(i=""),t&&(e?o((an[e]&&an[e].get||r)(t,e,i,n)):function(a,l,c){return o((an[a]&&an[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=Bn(t),t.length>1){var n=t.map(function(h){return zi.quickSetter(h,e,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}t=t[0]||{};var o=an[e],a=_r(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;ya._pt=0,u.init(t,i?h+i:h,ya,0,[t]),u.render(1,u),ya._pt&&Ip(1,ya)}:a.set(t,l);return o?c:function(h){return c(t,l,i?h+i:h,a,1)}},quickTo:function(t,e,i){var n,r=zi.to(t,Tn((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Ye.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=eo(t.ease,El.ease)),Rg(El,t||{})},config:function(t){return Rg(hn,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!an[a]&&!wn[a]&&wl(e+" effect requires "+a+" plugin.")}),ep[e]=function(a,l,c){return i(Bn(a),Tn(l||{},r),c)},o&&(Bi.prototype[e]=function(a,l,c){return this.add(ep[e](a,ys(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){de[t]=eo(e)},parseEase:function(t,e){return arguments.length?eo(t,e):de},getById:function(t){return Ye.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new Bi(t),n,r;for(i.smoothChildTiming=cn(t.smoothChildTiming),Ye.remove(i),i._dp=0,i._time=i._tTime=Ye._time,n=Ye._first;n;)r=n._next,(e||!(!n._dur&&n instanceof ni&&n.vars.onComplete===n._targets[0]))&&vs(i,n,n._start-n._delay),n=r;return vs(Ye,i,0),i},context:function(t,e){return t?new u_(t,e):Ve},matchMedia:function(t){return new Zw(t)},matchMediaRefresh:function(){return io.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||Cl()},addEventListener:function(t,e){var i=yh[t]||(yh[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=yh[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:ww,wrapYoyo:Tw,distribute:jg,random:t_,snap:Qg,normalize:Ew,getUnit:Ri,clamp:yw,splitColor:r_,toArray:Bn,selector:fp,mapRange:i_,pipe:Sw,unitize:bw,interpolate:Aw,shuffle:Jg},install:zg,effects:ep,ticker:ln,updateRoot:Bi.updateRoot,plugins:an,globalTimeline:Ye,core:{PropTween:Ji,globals:Hg,Tween:ni,Timeline:Bi,Animation:Dl,getCache:_r,_removeLinkedListItem:Rh,reverting:function(){return Ci},context:function(t){return t&&Ve&&(Ve.data.push(t),t._ctx=Ve),Ve},suppressOverwrites:function(t){return mp=t}}};Ki("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Ah[s]=ni[s]});ln.add(Bi.updateRoot);ya=Ah.to({},{duration:0});var $w=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},Kw=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=$w(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},op=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(gi(r)&&(l={},Ki(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}Kw(a,r)}}}},zi=Ah.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)Ci?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},op("roundProps",dp),op("modifiers"),op("snap",Qg))||Ah;ni.version=Bi.version=zi.version="3.15.1";kg=1;gp()&&Ea();var Jw=de.Power0,jw=de.Power1,Qw=de.Power2,tT=de.Power3,eT=de.Power4,iT=de.Linear,nT=de.Quad,sT=de.Cubic,rT=de.Quart,oT=de.Quint,aT=de.Strong,lT=de.Elastic,cT=de.Back,hT=de.SteppedEase,uT=de.Bounce,fT=de.Sine,dT=de.Expo,pT=de.Circ;var f_,yr,Aa,kp,co,mT,d_,zp,gT=function(){return typeof window<"u"},Zs={},lo=180/Math.PI,Da=Math.PI/180,Ta=Math.atan2,p_=1e8,Hp=/([A-Z])/g,_T=/(left|right|width|margin|padding|x)/i,xT=/[\s,\(]\S/,Ms={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Np=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},vT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},yT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},MT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ST=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},S_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},b_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},bT=function(t,e,i){return t.style[e]=i},ET=function(t,e,i){return t.style.setProperty(e,i)},wT=function(t,e,i){return t._gsap[e]=i},TT=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},AT=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},DT=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},qe="transform",un=qe+"Origin",CT=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in Zs&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Ms[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=qs(n,a)}):this.tfm[t]=o.x?o[t]:qs(n,t),t===un&&(this.tfm.zOrigin=o.zOrigin);else return Ms.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(qe)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(un,e,"")),t=qe}(r||e)&&this.props.push(t,e,r[t])},E_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},RT=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Hp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=zp(),(!r||!r.isStart)&&!i[qe]&&(E_(i),n.zOrigin&&i[un]&&(i[un]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},w_=function(t,e){var i={target:t,props:[],revert:RT,save:CT};return t._gsap||zi.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},T_,Up=function(t,e){var i=yr.createElementNS?yr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):yr.createElement(t);return i&&i.style?i:yr.createElement(t)},An=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(Hp,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,Ca(e)||e,1)||""},m_="O,Moz,ms,Ms,Webkit".split(","),Ca=function(t,e,i){var n=e||co,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(m_[o]+t in r););return o<0?null:(o===3?"ms":o>=0?m_[o]:"")+t},Op=function(){gT()&&window.document&&(f_=window,yr=f_.document,Aa=yr.documentElement,co=Up("div")||{style:{}},mT=Up("div"),qe=Ca(qe),un=qe+"Origin",co.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",T_=!!Ca("perspective"),zp=zi.core.reverting,kp=1)},g_=function(t){var e=t.ownerSVGElement,i=Up("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Aa.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Aa.removeChild(i),r},__=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},A_=function(t){var e,i;try{e=t.getBBox()}catch{e=g_(t),i=1}return e&&(e.width||e.height)||i||(e=g_(t)),e&&!e.width&&!e.x&&!e.y?{x:+__(t,["x","cx","x1"])||0,y:+__(t,["y","cy","y1"])||0,width:0,height:0}:e},D_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&A_(t))},Sr=function(t,e){if(e){var i=t.style,n;e in Zs&&e!==un&&(e=qe),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(Hp,"-$1").toLowerCase())):i.removeAttribute(e)}},Mr=function(t,e,i,n,r,o){var a=new Ji(t._pt,e,i,0,1,o?b_:S_);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},x_={deg:1,rad:1,turn:1},PT={grid:1,flex:1},br=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=co.style,l=_T.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=n==="px",f=n==="%",g,_,p,m;if(n===o||!r||x_[n]||x_[o])return r;if(o!=="px"&&!d&&(r=s(t,e,i,"px")),m=t.getCTM&&D_(t),(f||o==="%")&&(Zs[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[h],Je(f?r/g*u:r/100*g);if(a[l?"width":"height"]=u+(d?o:n),_=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===yr||!_.appendChild)&&(_=yr.body),p=_._gsap,p&&f&&p.width&&l&&p.time===ln.time&&!p.uncache)return Je(r/p.width*u);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+n,g=t[h],v?t.style[e]=v:Sr(t,e)}else(f||o==="%")&&!PT[An(_,"display")]&&(a.position=An(t,"position")),_===t&&(a.position="static"),_.appendChild(co),g=co[h],_.removeChild(co),a.position="absolute";return l&&f&&(p=_r(_),p.time=ln.time,p.width=_[h]),Je(d?g*r/u:g&&r?u/g*r:0)},qs=function(t,e,i,n){var r;return kp||Op(),e in Ms&&e!=="transform"&&(e=Ms[e],~e.indexOf(",")&&(e=e.split(",")[0])),Zs[e]&&e!=="transform"?(r=Ll(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Nh(An(t,un))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=Fh[e]&&Fh[e](t,e,i)||An(t,e)||bp(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?br(t,e,r,i)+i:r},IT=function(t,e,i,n){if(!i||i==="none"){var r=Ca(e,t,1),o=r&&An(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=An(t,"borderTopColor"))}var a=new Ji(this._pt,t.style,e,0,1,Pp),l=0,c=0,h,u,d,f,g,_,p,m,v,y,x,w;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=An(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=t.style[e],t.style[e]=n,n=An(t,e)||n,_?t.style[e]=_:Sr(t,e)),h=[i,n],wp(h),i=h[0],n=h[1],d=i.match(no)||[],w=n.match(no)||[],w.length){for(;u=no.exec(n);)p=u[0],v=n.substring(l,u.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(_=d[c++]||"")&&(f=parseFloat(_)||0,x=_.substr((f+"").length),p.charAt(1)==="="&&(p=so(f,p)+x),m=parseFloat(p),y=p.substr((m+"").length),l=no.lastIndex-y.length,y||(y=y||hn.units[e]||x,l===n.length&&(n+=y,a.e+=y)),x!==y&&(f=br(t,e,_,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:m-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?b_:S_;return xp.test(n)&&(a.e=0),this._pt=a,a},v_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},LT=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=v_[i]||i,e[1]=v_[n]||n,e.join(" ")},FT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Zs[a]&&(l=1,a=a==="transformOrigin"?un:qe),Sr(i,a);l&&(Sr(i,qe),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Ll(i,1),o.uncache=1,E_(n)))}},Fh={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new Ji(t._pt,e,i,0,0,FT);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},Il=[1,0,0,1,0,0],C_={},R_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},y_=function(t){var e=An(t,qe);return R_(e)?Il:e.substr(7).match(_p).map(Je)},Vp=function(t,e){var i=t._gsap||_r(t),n=t.style,r=y_(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Il:r):(r===Il&&!t.offsetParent&&t!==Aa&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Aa.appendChild(t)),r=y_(t),l?n.display=l:Sr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Aa.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Bp=function(t,e,i,n,r,o){var a=t._gsap,l=r||Vp(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],g=l[1],_=l[2],p=l[3],m=l[4],v=l[5],y=e.split(" "),x=parseFloat(y[0])||0,w=parseFloat(y[1])||0,E,b,T,S;i?l!==Il&&(b=f*p-g*_)&&(T=x*(p/b)+w*(-_/b)+(_*v-p*m)/b,S=x*(-g/b)+w*(f/b)-(f*v-g*m)/b,x=T,w=S):(E=A_(t),x=E.x+(~y[0].indexOf("%")?x/100*E.width:x),w=E.y+(~(y[1]||y[0]).indexOf("%")?w/100*E.height:w)),n||n!==!1&&a.smooth?(m=x-c,v=w-h,a.xOffset=u+(m*f+v*_)-m,a.yOffset=d+(m*g+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=w,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[un]="0px 0px",o&&(Mr(o,a,"xOrigin",c,x),Mr(o,a,"yOrigin",h,w),Mr(o,a,"xOffset",u,a.xOffset),Mr(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+w)},Ll=function(t,e){var i=t._gsap||new Tp(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=An(t,un)||"0",h,u,d,f,g,_,p,m,v,y,x,w,E,b,T,S,M,C,P,U,F,z,k,q,H,et,L,nt,Mt,Nt,Z,it;return h=u=d=_=p=m=v=y=x=0,f=g=1,i.svg=!!(t.getCTM&&D_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[qe]!=="none"?l[qe]:"")),n.scale=n.rotate=n.translate="none"),b=Vp(t,i.svg),i.svg&&(i.uncache?(H=t.getBBox(),c=i.xOrigin-H.x+"px "+(i.yOrigin-H.y)+"px",q=""):q=!e&&t.getAttribute("data-svg-origin"),Bp(t,q||c,!!q||i.originIsAbsolute,i.smooth!==!1,b)),w=i.xOrigin||0,E=i.yOrigin||0,b!==Il&&(C=b[0],P=b[1],U=b[2],F=b[3],h=z=b[4],u=k=b[5],b.length===6?(f=Math.sqrt(C*C+P*P),g=Math.sqrt(F*F+U*U),_=C||P?Ta(P,C)*lo:0,v=U||F?Ta(U,F)*lo+_:0,v&&(g*=Math.abs(Math.cos(v*Da))),i.svg&&(h-=w-(w*C+E*U),u-=E-(w*P+E*F))):(it=b[6],Nt=b[7],L=b[8],nt=b[9],Mt=b[10],Z=b[11],h=b[12],u=b[13],d=b[14],T=Ta(it,Mt),p=T*lo,T&&(S=Math.cos(-T),M=Math.sin(-T),q=z*S+L*M,H=k*S+nt*M,et=it*S+Mt*M,L=z*-M+L*S,nt=k*-M+nt*S,Mt=it*-M+Mt*S,Z=Nt*-M+Z*S,z=q,k=H,it=et),T=Ta(-U,Mt),m=T*lo,T&&(S=Math.cos(-T),M=Math.sin(-T),q=C*S-L*M,H=P*S-nt*M,et=U*S-Mt*M,Z=F*M+Z*S,C=q,P=H,U=et),T=Ta(P,C),_=T*lo,T&&(S=Math.cos(T),M=Math.sin(T),q=C*S+P*M,H=z*S+k*M,P=P*S-C*M,k=k*S-z*M,C=q,z=H),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),f=Je(Math.sqrt(C*C+P*P+U*U)),g=Je(Math.sqrt(k*k+it*it)),T=Ta(z,k),v=Math.abs(T)>2e-4?T*lo:0,x=Z?1/(Z<0?-Z:Z):0),i.svg&&(q=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!R_(An(t,qe)),q&&t.setAttribute("transform",q))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(f*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Je(f),i.scaleY=Je(g),i.rotation=Je(_)+a,i.rotationX=Je(p)+a,i.rotationY=Je(m)+a,i.skewX=v+a,i.skewY=y+a,i.transformPerspective=x+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[un]=Nh(c)),i.xOffset=i.yOffset=0,i.force3D=hn.force3D,i.renderTransform=i.svg?UT:T_?P_:NT,i.uncache=0,i},Nh=function(t){return(t=t.split(" "))[0]+" "+t[1]},Fp=function(t,e,i){var n=Ri(e);return Je(parseFloat(e)+parseFloat(br(t,"x",i+"px",n)))+n},NT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,P_(t,e)},oo="0deg",Pl="0px",ao=") ",P_=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,d=i.skewX,f=i.skewY,g=i.scaleX,_=i.scaleY,p=i.transformPerspective,m=i.force3D,v=i.target,y=i.zOrigin,x="",w=m==="auto"&&t&&t!==1||m===!0;if(y&&(u!==oo||h!==oo)){var E=parseFloat(h)*Da,b=Math.sin(E),T=Math.cos(E),S;E=parseFloat(u)*Da,S=Math.cos(E),o=Fp(v,o,b*S*-y),a=Fp(v,a,-Math.sin(E)*-y),l=Fp(v,l,T*S*-y+y)}p!==Pl&&(x+="perspective("+p+ao),(n||r)&&(x+="translate("+n+"%, "+r+"%) "),(w||o!==Pl||a!==Pl||l!==Pl)&&(x+=l!==Pl||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ao),c!==oo&&(x+="rotate("+c+ao),h!==oo&&(x+="rotateY("+h+ao),u!==oo&&(x+="rotateX("+u+ao),(d!==oo||f!==oo)&&(x+="skew("+d+", "+f+ao),(g!==1||_!==1)&&(x+="scale("+g+", "+_+ao),v.style[qe]=x||"translate(0, 0)"},UT=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,d=i.scaleY,f=i.target,g=i.xOrigin,_=i.yOrigin,p=i.xOffset,m=i.yOffset,v=i.forceCSS,y=parseFloat(o),x=parseFloat(a),w,E,b,T,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Da,c*=Da,w=Math.cos(l)*u,E=Math.sin(l)*u,b=Math.sin(l-c)*-d,T=Math.cos(l-c)*d,c&&(h*=Da,S=Math.tan(c-h),S=Math.sqrt(1+S*S),b*=S,T*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),w*=S,E*=S)),w=Je(w),E=Je(E),b=Je(b),T=Je(T)):(w=u,T=d,E=b=0),(y&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(y=br(f,"x",o,"px"),x=br(f,"y",a,"px")),(g||_||p||m)&&(y=Je(y+g-(g*w+_*b)+p),x=Je(x+_-(g*E+_*T)+m)),(n||r)&&(S=f.getBBox(),y=Je(y+n/100*S.width),x=Je(x+r/100*S.height)),S="matrix("+w+","+E+","+b+","+T+","+y+","+x+")",f.setAttribute("transform",S),v&&(f.style[qe]=S)},OT=function(t,e,i,n,r){var o=360,a=gi(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?lo:1),c=l-n,h=n+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*p_)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*p_)%o-~~(c/o)*o)),t._pt=d=new Ji(t._pt,e,i,n,c,vT),d.e=h,d.u="deg",t._props.push(i),d},M_=function(t,e){for(var i in e)t[i]=e[i];return t},BT=function(t,e,i){var n=M_({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,d,f,g;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[qe]=e,a=Ll(i,1),Sr(i,qe),i.setAttribute("transform",c)):(c=getComputedStyle(i)[qe],o[qe]=e,a=Ll(i,1),o[qe]=c);for(l in Zs)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=Ri(c),g=Ri(h),u=f!==g?br(i,l,c,g):parseFloat(c),d=parseFloat(h),t._pt=new Ji(t._pt,a,l,u,d-u,Np),t._pt.u=g||0,t._props.push(l));M_(a,n)};Ki("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});Fh[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(g){return qs(a,g,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(g,_){return f[g]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,f,u)}});var Gp={name:"css",register:Op,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,c,h,u,d,f,g,_,p,m,v,y,x,w,E,b,T,S;kp||Op(),this.styles=this.styles||w_(t),T=this.styles.props,this.tween=i;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(an[_]&&Dp(_,e,i,n,t,r)))){if(f=typeof h,g=Fh[_],f==="function"&&(h=h.call(i,n,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=wa(h)),g)g(this,t,_,h,i)&&(b=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Xs.lastIndex=0,Xs.test(c)||(p=Ri(c),m=Ri(h),m?p!==m&&(c=br(t,_,c,m)+m):p&&(h+=p)),this.add(a,"setProperty",c,h,n,r,0,0,_),o.push(_),T.push(_,0,a[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,t,r):l[_],gi(c)&&~c.indexOf("random(")&&(c=wa(c)),Ri(c+"")||c==="auto"||(c+=hn.units[_]||Ri(qs(t,_))||""),(c+"").charAt(1)==="="&&(c=qs(t,_))):c=qs(t,_),d=parseFloat(c),v=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),_ in Ms&&(_==="autoAlpha"&&(d===1&&qs(t,"visibility")==="hidden"&&u&&(d=0),T.push("visibility",0,a.visibility),Mr(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),_!=="scale"&&_!=="transform"&&(_=Ms[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in Zs,y){if(this.styles.save(_),S=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=An(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var M=t.style.perspective;t.style.perspective=h,h=An(t,"perspective"),M?t.style.perspective=M:Sr(t,"perspective")}u=parseFloat(h)}if(x||(w=t._gsap,w.renderTransform&&!e.parseTransform||Ll(t,e.parseTransform),E=e.smoothOrigin!==!1&&w.smooth,x=this._pt=new Ji(this._pt,a,qe,0,1,w.renderTransform,w,0,-1),x.dep=1),_==="scale")this._pt=new Ji(this._pt,w,"scaleY",w.scaleY,(v?so(w.scaleY,v+u):u)-w.scaleY||0,Np),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){T.push(un,0,a[un]),h=LT(h),w.svg?Bp(t,h,0,E,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==w.zOrigin&&Mr(this,w,"zOrigin",w.zOrigin,m),Mr(this,a,_,Nh(c),Nh(h)));continue}else if(_==="svgOrigin"){Bp(t,h,1,E,0,this);continue}else if(_ in C_){OT(this,w,_,d,v?so(d,v+h):h);continue}else if(_==="smoothOrigin"){Mr(this,w,"smooth",w.smooth,h);continue}else if(_==="force3D"){w[_]=h;continue}else if(_==="transform"){BT(this,h,t);continue}}else _ in a||(_=Ca(_)||_);if(y||(u||u===0)&&(d||d===0)&&!xT.test(h)&&_ in a)p=(c+"").substr((d+"").length),u||(u=0),m=Ri(h)||(_ in hn.units?hn.units[_]:p),p!==m&&(d=br(t,_,c,m)),this._pt=new Ji(this._pt,y?w:a,_,d,(v?so(d,v+u):u)-d,!y&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?ST:Np),this._pt.u=m||0,y&&S!==h?(this._pt.b=c,this._pt.e=S,this._pt.r=MT):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=yT);else if(_ in a)IT.call(this,t,_,c,v?v+h:h);else if(_ in t)this.add(t,_,c||t[_],v?v+h:h,n,r);else if(_!=="parseTransform"){Ch(_,h);continue}y||(_ in a?T.push(_,0,a[_]):typeof t[_]=="function"?T.push(_,2,t[_]()):T.push(_,1,c||t[_])),o.push(_)}}b&&Lp(this)},render:function(t,e){if(e.tween._time||!zp())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:qs,aliases:Ms,getSetter:function(t,e,i){var n=Ms[e];return n&&n.indexOf(",")<0&&(e=n),e in Zs&&e!==un&&(t._gsap.x||qs(t,"x"))?i&&d_===i?e==="scale"?TT:wT:(d_=i||{})&&(e==="scale"?AT:DT):t.style&&!Dh(t.style[e])?bT:~e.indexOf("-")?ET:Lh(t,e)},core:{_removeProperty:Sr,_getMatrix:Vp}};zi.utils.checkPrefix=Ca;zi.core.getStyleSaver=w_;(function(s,t,e,i){var n=Ki(s+","+t+","+e,function(r){Zs[r]=1});Ki(t,function(r){hn.units[r]="deg",C_[r]=1}),Ms[n[13]]=s+","+t,Ki(i,function(r){var o=r.split(":");Ms[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ki("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){hn.units[s]="px"});zi.registerPlugin(Gp);var Ze=zi.registerPlugin(Gp)||zi,GA=Ze.core.Tween;function I_(s,t){for(var e=0;e<t.length;e++){var i=t[e];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(s,i.key,i)}}function kT(s,t,e){return t&&I_(s.prototype,t),e&&I_(s,e),s}var Pi,Bh,zT,fn,Er,wr,Pa,F_,ho,Ia,N_,$s,es,U_,O_=function(){return Pi||typeof window<"u"&&(Pi=window.gsap)&&Pi.registerPlugin&&Pi},B_=1,Ra=[],se=[],is=[],Nl=Date.now,Wp=function(t,e){return e},HT=function(){var t=Ia.core,e=t.bridge||{},i=t._scrollers,n=t._proxies;i.push.apply(i,se),n.push.apply(n,is),se=i,is=n,Wp=function(o,a){return e[o](a)}},Js=function(t,e){return~is.indexOf(t)&&is[is.indexOf(t)+1][e]},Ul=function(t){return!!~N_.indexOf(t)},Qi=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:n!==!1,capture:!!r})},ji=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},Uh="scrollLeft",Oh="scrollTop",Xp=function(){return $s&&$s.isPressed||se.cache++},kh=function(t,e){var i=function n(r){if(r||r===0){B_&&fn.history.scrollRestoration!=="manual"&&(fn.history.scrollRestoration="manual");var o=$s&&$s.isPressed;r=n.v=Math.round(r)||($s&&$s.iOS?1:0),t(r),n.cacheID=se.cache,o&&Wp("ss",r)}else(e||se.cache!==n.cacheID||Wp("ref"))&&(n.cacheID=se.cache,n.v=t());return n.v+n.offset};return i.offset=0,t&&i},Hi={s:Uh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:kh(function(s){return arguments.length?fn.scrollTo(s,li.sc()):fn.pageXOffset||Er[Uh]||wr[Uh]||Pa[Uh]||0})},li={s:Oh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Hi,sc:kh(function(s){return arguments.length?fn.scrollTo(Hi.sc(),s):fn.pageYOffset||Er[Oh]||wr[Oh]||Pa[Oh]||0})},tn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Pi.utils.toArray)(t)[0]||(typeof t=="string"&&Pi.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},VT=function(t,e){for(var i=e.length;i--;)if(e[i]===t||e[i].contains(t))return!0;return!1},Ks=function(t,e){var i=e.s,n=e.sc;Ul(t)&&(t=Er.scrollingElement||wr);var r=se.indexOf(t),o=n===li.sc?1:2;!~r&&(r=se.push(t)-1),se[r+o]||Qi(t,"scroll",Xp);var a=se[r+o],l=a||(se[r+o]=kh(Js(t,i),!0)||(Ul(t)?n:kh(function(c){return arguments.length?t[i]=c:t[i]})));return l.target=t,a||(l.smooth=Pi.getProperty(t,"scrollBehavior")==="smooth"),l},zh=function(t,e,i){var n=t,r=t,o=Nl(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,_){var p=Nl();_||p-o>l?(r=n,n=g,a=o,o=p):i?n+=g:n=r+(g-r)/(p-a)*(o-a)},u=function(){r=n=i?0:n,a=o=0},d=function(g){var _=a,p=r,m=Nl();return(g||g===0)&&g!==n&&h(g),o===a||m-a>c?0:(n+(i?p:-p))/((i?m:o)-_)*1e3};return{update:h,reset:u,getVelocity:d}},Fl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},L_=function(t){var e=Math.max.apply(Math,t),i=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(i)?e:i},k_=function(){Ia=Pi.core.globals().ScrollTrigger,Ia&&Ia.core&&HT()},z_=function(t){return Pi=t||O_(),!Bh&&Pi&&typeof document<"u"&&document.body&&(fn=window,Er=document,wr=Er.documentElement,Pa=Er.body,N_=[fn,Er,wr,Pa],zT=Pi.utils.clamp,U_=Pi.core.context||function(){},ho="onpointerenter"in Pa?"pointer":"mouse",F_=je.isTouch=fn.matchMedia&&fn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in fn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,es=je.eventTypes=("ontouchstart"in wr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in wr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return B_=0},500),Bh=1),Ia||k_(),Bh};Hi.op=li;se.cache=0;var je=function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(i){Bh||z_(Pi)||console.warn("Please gsap.registerPlugin(Observer)"),Ia||k_();var n=i.tolerance,r=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,h=i.preventDefault,u=i.onStop,d=i.onStopDelay,f=i.ignore,g=i.wheelSpeed,_=i.event,p=i.onDragStart,m=i.onDragEnd,v=i.onDrag,y=i.onPress,x=i.onRelease,w=i.onRight,E=i.onLeft,b=i.onUp,T=i.onDown,S=i.onChangeX,M=i.onChangeY,C=i.onChange,P=i.onToggleX,U=i.onToggleY,F=i.onHover,z=i.onHoverEnd,k=i.onMove,q=i.ignoreCheck,H=i.isNormalizer,et=i.onGestureStart,L=i.onGestureEnd,nt=i.onWheel,Mt=i.onEnable,Nt=i.onDisable,Z=i.onClick,it=i.scrollSpeed,rt=i.capture,st=i.allowClicks,Et=i.lockAxis,Ct=i.onLockAxis;this.target=a=tn(a)||wr,this.vars=i,f&&(f=Pi.utils.toArray(f)),n=n||1e-9,r=r||0,g=g||1,it=it||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(fn.getComputedStyle(Pa).lineHeight)||22);var Xt,ie,kt,Ut,O,De,Ht,G=this,Dt=0,ue=0,It=i.passive||!h&&i.passive!==!1,R=Ks(a,Hi),A=Ks(a,li),X=R(),tt=A(),Q=~o.indexOf("touch")&&!~o.indexOf("pointer")&&es[0]==="pointerdown",K=Ul(a),pt=a.ownerDocument||Er,ut=[0,0,0],_t=[0,0,0],Zt=0,ot=function(){return Zt=Nl()},ht=function(Rt,te){return(G.event=Rt)&&f&&VT(Rt.target,f)||te&&Q&&Rt.pointerType!=="touch"||q&&q(Rt,te)},Bt=function(){G._vx.reset(),G._vy.reset(),ie.pause(),u&&u(G)},Ot=function(){var Rt=G.deltaX=L_(ut),te=G.deltaY=L_(_t),xt=Math.abs(Rt)>=n,Yt=Math.abs(te)>=n;C&&(xt||Yt)&&C(G,Rt,te,ut,_t),xt&&(w&&G.deltaX>0&&w(G),E&&G.deltaX<0&&E(G),S&&S(G),P&&G.deltaX<0!=Dt<0&&P(G),Dt=G.deltaX,ut[0]=ut[1]=ut[2]=0),Yt&&(T&&G.deltaY>0&&T(G),b&&G.deltaY<0&&b(G),M&&M(G),U&&G.deltaY<0!=ue<0&&U(G),ue=G.deltaY,_t[0]=_t[1]=_t[2]=0),(Ut||kt)&&(k&&k(G),kt&&(p&&kt===1&&p(G),v&&v(G),kt=0),Ut=!1),De&&!(De=!1)&&Ct&&Ct(G),O&&(nt(G),O=!1),Xt=0},St=function(Rt,te,xt){ut[xt]+=Rt,_t[xt]+=te,G._vx.update(Rt),G._vy.update(te),c?Xt||(Xt=requestAnimationFrame(Ot)):Ot()},Qt=function(Rt,te){Et&&!Ht&&(G.axis=Ht=Math.abs(Rt)>Math.abs(te)?"x":"y",De=!0),Ht!=="y"&&(ut[2]+=Rt,G._vx.update(Rt,!0)),Ht!=="x"&&(_t[2]+=te,G._vy.update(te,!0)),c?Xt||(Xt=requestAnimationFrame(Ot)):Ot()},zt=function(Rt){if(!ht(Rt,1)){Rt=Fl(Rt,h);var te=Rt.clientX,xt=Rt.clientY,Yt=te-G.x,Pt=xt-G.y,Wt=G.isDragging;G.x=te,G.y=xt,(Wt||(Yt||Pt)&&(Math.abs(G.startX-te)>=r||Math.abs(G.startY-xt)>=r))&&(kt||(kt=Wt?2:1),Wt||(G.isDragging=!0),Qt(Yt,Pt))}},pe=G.onPress=function(yt){ht(yt,1)||yt&&yt.button||(G.axis=Ht=null,ie.pause(),G.isPressed=!0,yt=Fl(yt),Dt=ue=0,G.startX=G.x=yt.clientX,G.startY=G.y=yt.clientY,G._vx.reset(),G._vy.reset(),Qi(H?a:pt,es[1],zt,It,!0),G.deltaX=G.deltaY=0,y&&y(G))},N=G.onRelease=function(yt){if(!ht(yt,1)){ji(H?a:pt,es[1],zt,!0);var Rt=!isNaN(G.y-G.startY),te=G.isDragging,xt=te&&(Math.abs(G.x-G.startX)>3||Math.abs(G.y-G.startY)>3),Yt=Fl(yt);!xt&&Rt&&(G._vx.reset(),G._vy.reset(),h&&st&&Pi.delayedCall(.08,function(){if(Nl()-Zt>300&&!yt.defaultPrevented){if(yt.target.click)yt.target.click();else if(pt.createEvent){var Pt=pt.createEvent("MouseEvents");Pt.initMouseEvent("click",!0,!0,fn,1,Yt.screenX,Yt.screenY,Yt.clientX,Yt.clientY,!1,!1,!1,!1,0,null),yt.target.dispatchEvent(Pt)}}})),G.isDragging=G.isGesturing=G.isPressed=!1,u&&te&&!H&&ie.restart(!0),kt&&Ot(),m&&te&&m(G),x&&x(G,xt)}},dt=function(Rt){return Rt.touches&&Rt.touches.length>1&&(G.isGesturing=!0)&&et(Rt,G.isDragging)},$=function(){return(G.isGesturing=!1)||L(G)},j=function(Rt){if(!ht(Rt)){var te=R(),xt=A();St((te-X)*it,(xt-tt)*it,1),X=te,tt=xt,u&&ie.restart(!0)}},ft=function(Rt){if(!ht(Rt)){Rt=Fl(Rt,h),nt&&(O=!0);var te=(Rt.deltaMode===1?l:Rt.deltaMode===2?fn.innerHeight:1)*g;St(Rt.deltaX*te,Rt.deltaY*te,0),u&&!H&&ie.restart(!0)}},mt=function(Rt){if(!ht(Rt)){var te=Rt.clientX,xt=Rt.clientY,Yt=te-G.x,Pt=xt-G.y;G.x=te,G.y=xt,Ut=!0,u&&ie.restart(!0),(Yt||Pt)&&Qt(Yt,Pt)}},Vt=function(Rt){G.event=Rt,F(G)},ge=function(Rt){G.event=Rt,z(G)},$e=function(Rt){return ht(Rt)||Fl(Rt,h)&&Z(G)};ie=G._dc=Pi.delayedCall(d||.25,Bt).pause(),G.deltaX=G.deltaY=0,G._vx=zh(0,50,!0),G._vy=zh(0,50,!0),G.scrollX=R,G.scrollY=A,G.isDragging=G.isGesturing=G.isPressed=!1,U_(this),G.enable=function(yt){return G.isEnabled||(Qi(K?pt:a,"scroll",Xp),o.indexOf("scroll")>=0&&Qi(K?pt:a,"scroll",j,It,rt),o.indexOf("wheel")>=0&&Qi(a,"wheel",ft,It,rt),(o.indexOf("touch")>=0&&F_||o.indexOf("pointer")>=0)&&(Qi(a,es[0],pe,It,rt),Qi(pt,es[2],N),Qi(pt,es[3],N),st&&Qi(a,"click",ot,!0,!0),Z&&Qi(a,"click",$e),et&&Qi(pt,"gesturestart",dt),L&&Qi(pt,"gestureend",$),F&&Qi(a,ho+"enter",Vt),z&&Qi(a,ho+"leave",ge),k&&Qi(a,ho+"move",mt)),G.isEnabled=!0,G.isDragging=G.isGesturing=G.isPressed=Ut=kt=!1,G._vx.reset(),G._vy.reset(),X=R(),tt=A(),yt&&yt.type&&pe(yt),Mt&&Mt(G)),G},G.disable=function(){G.isEnabled&&(Ra.filter(function(yt){return yt!==G&&Ul(yt.target)}).length||ji(K?pt:a,"scroll",Xp),G.isPressed&&(G._vx.reset(),G._vy.reset(),ji(H?a:pt,es[1],zt,!0)),ji(K?pt:a,"scroll",j,rt),ji(a,"wheel",ft,rt),ji(a,es[0],pe,rt),ji(pt,es[2],N),ji(pt,es[3],N),ji(a,"click",ot,!0),ji(a,"click",$e),ji(pt,"gesturestart",dt),ji(pt,"gestureend",$),ji(a,ho+"enter",Vt),ji(a,ho+"leave",ge),ji(a,ho+"move",mt),G.isEnabled=G.isPressed=G.isDragging=!1,Nt&&Nt(G))},G.kill=G.revert=function(){G.disable();var yt=Ra.indexOf(G);yt>=0&&Ra.splice(yt,1),$s===G&&($s=0)},Ra.push(G),H&&Ul(a)&&($s=G),G.enable(_)},kT(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s}();je.version="3.15.1";je.create=function(s){return new je(s)};je.register=z_;je.getAll=function(){return Ra.slice()};je.getById=function(s){return Ra.filter(function(t){return t.vars.id===s})[0]};O_()&&Pi.registerPlugin(je);var wt,Ua,le,we,Rn,be,rm,iu,$l,Gl,Bl,Hh,Vi,ru,jp,nn,H_,V_,Oa,sx,Yp,rx,en,Qp,ox,ax,Tr,tm,om,Ba,am,Ar,em,qp,Vh=1,Gi=Date.now,Zp=Gi(),Hn=0,kl=0,G_=function(t,e,i){var n=Cn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return i["_"+e+"Clamp"]=n,n?t.substr(6,t.length-7):t},W_=function(t,e){return e&&(!Cn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},GT=function s(){return kl&&requestAnimationFrame(s)},X_=function(){return ru=1},Y_=function(){return ru=0},Ss=function(t){return t},zl=function(t){return Math.round(t*1e5)/1e5||0},lx=function(){return typeof window<"u"},cx=function(){return wt||lx()&&(wt=window.gsap)&&wt.registerPlugin&&wt},_o=function(t){return!!~rm.indexOf(t)},hx=function(t){return(t==="Height"?am:le["inner"+t])||Rn["client"+t]||be["client"+t]},ux=function(t){return Js(t,"getBoundingClientRect")||(_o(t)?function(){return eu.width=le.innerWidth,eu.height=am,eu}:function(){return js(t)})},WT=function(t,e,i){var n=i.d,r=i.d2,o=i.a;return(o=Js(t,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(e?hx(r):t["client"+r])||0}},XT=function(t,e){return!e||~is.indexOf(t)?ux(t):function(){return eu}},bs=function(t,e){var i=e.s,n=e.d2,r=e.d,o=e.a;return Math.max(0,(i="scroll"+n)&&(o=Js(t,i))?o()-ux(t)()[r]:_o(t)?(Rn[i]||be[i])-hx(n):t[i]-t["offset"+n])},Gh=function(t,e){for(var i=0;i<Oa.length;i+=3)(!e||~e.indexOf(Oa[i+1]))&&t(Oa[i],Oa[i+1],Oa[i+2])},Cn=function(t){return typeof t=="string"},Wi=function(t){return typeof t=="function"},Hl=function(t){return typeof t=="number"},uo=function(t){return typeof t=="object"},Ol=function(t,e,i){return t&&t.progress(e?0:1)&&i&&t.pause()},La=function(t,e,i){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t,i)}):e(t,i);n&&n.totalTime&&(t.callbackAnimation=n)}},Fa=Math.abs,fx="left",dx="top",lm="right",cm="bottom",po="width",mo="height",Wl="Right",Xl="Left",Yl="Top",ql="Bottom",ci="padding",kn="margin",za="Width",hm="Height",_i="px",zn=function(t){return le.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},YT=function(t){var e=zn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},q_=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},js=function(t,e){var i=e&&zn(t)[jp]!=="matrix(1, 0, 0, 1, 0, 0)"&&wt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},nu=function(t,e){var i=e.d2;return t["offset"+i]||t["client"+i]||0},px=function(t){var e=[],i=t.labels,n=t.duration(),r;for(r in i)e.push(i[r]/n);return e},qT=function(t){return function(e){return wt.utils.snap(px(t),e)}},um=function(t){var e=wt.utils.snap(t),i=Array.isArray(t)&&t.slice(0).sort(function(n,r){return n-r});return i?function(n,r,o){o===void 0&&(o=.001);var a;if(!r)return e(n);if(r>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,r,o){o===void 0&&(o=.001);var a=e(n);return!r||Math.abs(a-n)<o||a-n<0==r<0?a:e(r<0?n-t:n+t)}},ZT=function(t){return function(e,i){return um(px(t))(e,i.direction)}},Wh=function(t,e,i,n){return i.split(",").forEach(function(r){return t(e,r,n)})},bi=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:!n,capture:!!r})},Si=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},Xh=function(t,e,i){i=i&&i.wheelHandler,i&&(t(e,"wheel",i),t(e,"touchmove",i))},Z_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Yh={toggleActions:"play",anticipatePin:0},su={top:0,left:0,center:.5,bottom:1,right:1},Jh=function(t,e){if(Cn(t)){var i=t.indexOf("="),n=~i?+(t.charAt(i-1)+1)*parseFloat(t.substr(i+1)):0;~i&&(t.indexOf("%")>i&&(n*=e/100),t=t.substr(0,i-1)),t=n+(t in su?su[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},qh=function(t,e,i,n,r,o,a,l){var c=r.startColor,h=r.endColor,u=r.fontSize,d=r.indent,f=r.fontWeight,g=we.createElement("div"),_=_o(i)||Js(i,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=_?be:i.tagName==="IFRAME"?i.contentDocument.body:i,v=t.indexOf("start")!==-1,y=v?c:h,x="border-color:"+y+";font-size:"+u+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(n===li?lm:cm)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=v,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+n.op.d2],jh(g,0,n,v),g},jh=function(t,e,i,n){var r={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];t._isFlipped=n,r[i.a+"Percent"]=n?-100:0,r[i.a]=n?"1px":0,r["border"+o+za]=1,r["border"+a+za]=0,r[i.p]=e+"px",wt.set(t,r)},ae=[],im={},Kl,$_=function(){return Gi()-Hn>34&&(Kl||(Kl=requestAnimationFrame(Qs)))},Na=function(){(!en||!en.isPressed||en.startX>be.clientWidth)&&(se.cache++,en?Kl||(Kl=requestAnimationFrame(Qs)):Qs(),Hn||vo("scrollStart"),Hn=Gi())},$p=function(){ax=le.innerWidth,ox=le.innerHeight},Vl=function(t){se.cache++,(t===!0||!Vi&&!rx&&!we.fullscreenElement&&!we.webkitFullscreenElement&&(!Qp||ax!==le.innerWidth||Math.abs(le.innerHeight-ox)>le.innerHeight*.25))&&iu.restart(!0)},xo={},$T=[],mx=function s(){return Si(ee,"scrollEnd",s)||fo(!0)},vo=function(t){return xo[t]&&xo[t].map(function(e){return e()})||$T},Dn=[],gx=function(t){for(var e=0;e<Dn.length;e+=5)(!t||Dn[e+4]&&Dn[e+4].query===t)&&(Dn[e].style.cssText=Dn[e+1],Dn[e].getBBox&&Dn[e].setAttribute("transform",Dn[e+2]||""),Dn[e+3].uncache=1)},_x=function(){se.cache++,se.forEach(function(t){return Wi(t)&&(t.rec=t())})},fm=function(t,e){var i;for(nn=0;nn<ae.length;nn++)i=ae[nn],i&&(!e||i._ctx===e)&&(t?i.kill(1):i.revert(!0,!0));Ar=!0,e&&gx(e),e||vo("revert")},xx=function(t,e){se.cache++,(e||!sn)&&se.forEach(function(i){return Wi(i)&&i.cacheID++&&(i.rec=0)}),Cn(t)&&(om=t,le.history.scrollRestoration!==t&&(le.history.scrollRestoration=t))},sn,go=0,K_,KT=function(){if(K_!==go){var t=K_=go;requestAnimationFrame(function(){return t===go&&fo(!0)})}},vx=function(){be.appendChild(Ba),am=!en&&Ba.offsetHeight||le.innerHeight,be.removeChild(Ba)},J_=function(t){return $l(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},fo=function(t,e){if(Rn=we.documentElement,be=we.body,rm=[le,we,Rn,be],Hn&&!t&&!Ar){bi(ee,"scrollEnd",mx);return}vx(),sn=ee.isRefreshing=!0,Ar||_x();var i=vo("refreshInit");sx&&ee.sort(),e||fm(),se.forEach(function(n){Wi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),ae.slice(0).forEach(function(n){return n.refresh()}),Ar=!1,ae.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-o),n.refresh()}}),em=1,J_(!0),ae.forEach(function(n){var r=bs(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>r,a=n._startClamp&&n.start>=r;(o||a)&&n.setPositions(a?r-1:n.start,o?Math.max(a?r:n.start+1,r):n.end,!0)}),J_(!1),em=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),se.forEach(function(n){Wi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),xx(om,1),iu.pause(),go++,sn=2,Qs(2),ae.forEach(function(n){return Wi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),sn=ee.isRefreshing=!1,vo("refresh")},nm=0,Qh=1,Zl,Qs=function(t){if(t===2||!sn&&!Ar){ee.isUpdating=!0,Zl&&Zl.update(0);var e=ae.length,i=Gi(),n=i-Zp>=50,r=e&&ae[0].scroll();if(Qh=nm>r?-1:1,sn||(nm=r),n&&(Hn&&!ru&&i-Hn>200&&(Hn=0,vo("scrollEnd")),Bl=Zp,Zp=i),Qh<0){for(nn=e;nn-- >0;)ae[nn]&&ae[nn].update(0,n);Qh=1}else for(nn=0;nn<e;nn++)ae[nn]&&ae[nn].update(0,n);ee.isUpdating=!1}Kl=0},sm=[fx,dx,cm,lm,kn+ql,kn+Wl,kn+Yl,kn+Xl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],tu=sm.concat([po,mo,"boxSizing","max"+za,"max"+hm,"position",kn,ci,ci+Yl,ci+Wl,ci+ql,ci+Xl]),JT=function(t,e,i){ka(i);var n=t._gsap;if(n.spacerIsNative)ka(n.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Kp=function(t,e,i,n){if(!t._gsap.swappedIn){for(var r=sm.length,o=e.style,a=t.style,l;r--;)l=sm[r],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[cm]=a[lm]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[po]=nu(t,Hi)+_i,o[mo]=nu(t,li)+_i,o[ci]=a[kn]=a[dx]=a[fx]="0",ka(n),a[po]=a["max"+za]=i[po],a[mo]=a["max"+hm]=i[mo],a[ci]=i[ci],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},jT=/([A-Z])/g,ka=function(t){if(t){var e=t.t.style,i=t.length,n=0,r,o;for((t.t._gsap||wt.core.getCache(t.t)).uncache=1;n<i;n+=2)o=t[n+1],r=t[n],o?e[r]=o:e[r]&&e.removeProperty(r.replace(jT,"-$1").toLowerCase())}},Zh=function(t){for(var e=tu.length,i=t.style,n=[],r=0;r<e;r++)n.push(tu[r],i[tu[r]]);return n.t=t,n},QT=function(t,e,i){for(var n=[],r=t.length,o=i?8:0,a;o<r;o+=2)a=t[o],n.push(a,a in e?e[a]:t[o+1]);return n.t=t.t,n},eu={left:0,top:0},j_=function(t,e,i,n,r,o,a,l,c,h,u,d,f,g){Wi(t)&&(t=t(l)),Cn(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Jh("0"+t.substr(3),i):0));var _=f?f.time():0,p,m,v;if(f&&f.seek(0),isNaN(t)||(t=+t),Hl(t))f&&(t=wt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,t)),a&&jh(a,i,n,!0);else{Wi(e)&&(e=e(l));var y=(t||"0").split(" "),x,w,E,b;v=tn(e,l)||be,x=js(v)||{},(!x||!x.left&&!x.top)&&zn(v).display==="none"&&(b=v.style.display,v.style.display="block",x=js(v),b?v.style.display=b:v.style.removeProperty("display")),w=Jh(y[0],x[n.d]),E=Jh(y[1]||"0",i),t=x[n.p]-c[n.p]-h+w+r-E,a&&jh(a,E,n,i-E<20||a._isStart&&E>20),i-=i-E}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var T=t+i,S=o._isStart;p="scroll"+n.d2,jh(o,T,n,S&&T>20||!S&&(u?Math.max(be[p],Rn[p]):o.parentNode[p])<=T+1),u&&(c=js(a),u&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+_i))}return f&&v&&(p=js(v),f.seek(d),m=js(v),f._caScrollDist=p[n.p]-m[n.p],t=t/f._caScrollDist*d),f&&f.seek(_),f?t:Math.round(t)},t2=/(webkit|moz|length|cssText|inset)/i,Q_=function(t,e,i,n){if(t.parentNode!==e){var r=t.style,o,a;if(e===be){t._stOrig=r.cssText,a=zn(t);for(o in a)!+o&&!t2.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=i,r.left=n}else r.cssText=t._stOrig;wt.core.getCache(t).uncache=1,e.appendChild(t)}},yx=function(t,e,i){var n=e,r=n;return function(o){var a=Math.round(t());return a!==n&&a!==r&&Math.abs(a-n)>3&&Math.abs(a-r)>3&&(o=a,i&&i()),r=n,n=Math.round(o),n}},$h=function(t,e,i){var n={};n[e.p]="+="+i,wt.set(t,n)},tx=function(t,e){var i=Ks(t,e),n="_scroll"+e.p2,r=function o(a,l,c,h,u){var d=o.tween,f=l.onComplete,g={};c=c||i();var _=yx(i,c,function(){d.kill(),o.tween=0});return u=h&&u||0,h=h||a-c,d&&d.kill(),l[n]=a,l.inherit=!1,l.modifiers=g,g[n]=function(){return _(c+h*d.ratio+u*d.ratio*d.ratio)},l.onUpdate=function(){se.cache++,o.tween&&Qs()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=wt.to(t,l),d};return t[n]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},bi(t,"wheel",i.wheelHandler),ee.isTouch&&bi(t,"touchmove",i.wheelHandler),r},ee=function(){function s(e,i){Ua||s.register(wt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),tm(this),this.init(e,i)}var t=s.prototype;return t.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!kl){this.update=this.refresh=this.kill=Ss;return}i=q_(Cn(i)||Hl(i)||i.nodeType?{trigger:i}:i,Yh);var r=i,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,u=r.scrub,d=r.trigger,f=r.pin,g=r.pinSpacing,_=r.invalidateOnRefresh,p=r.anticipatePin,m=r.onScrubComplete,v=r.onSnapComplete,y=r.once,x=r.snap,w=r.pinReparent,E=r.pinSpacer,b=r.containerAnimation,T=r.fastScrollEnd,S=r.preventOverlaps,M=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Hi:li,C=!u&&u!==0,P=tn(i.scroller||le),U=wt.core.getCache(P),F=_o(P),z=("pinType"in i?i.pinType:Js(P,"pinType")||F&&"fixed")==="fixed",k=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],q=C&&i.toggleActions.split(" "),H="markers"in i?i.markers:Yh.markers,et=F?0:parseFloat(zn(P)["border"+M.p2+za])||0,L=this,nt=i.onRefreshInit&&function(){return i.onRefreshInit(L)},Mt=WT(P,F,M),Nt=XT(P,F),Z=0,it=0,rt=0,st=Ks(P,M),Et,Ct,Xt,ie,kt,Ut,O,De,Ht,G,Dt,ue,It,R,A,X,tt,Q,K,pt,ut,_t,Zt,ot,ht,Bt,Ot,St,Qt,zt,pe,N,dt,$,j,ft,mt,Vt,ge;if(L._startClamp=L._endClamp=!1,L._dir=M,p*=45,L.scroller=P,L.scroll=b?b.time.bind(b):st,ie=st(),Ar&&st.rec==null&&(st.rec=ie),L.vars=i,n=n||i.animation,"refreshPriority"in i&&(sx=1,i.refreshPriority===-9999&&(Zl=L)),U.tweenScroll=U.tweenScroll||{top:tx(P,li),left:tx(P,Hi)},L.tweenTo=Et=U.tweenScroll[M.p],L.scrubDuration=function(xt){dt=Hl(xt)&&xt,dt?N?N.duration(xt):N=wt.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:dt,paused:!0,onComplete:function(){return m&&m(L)}}):(N&&N.progress(1).kill(),N=0)},n&&(n.vars.lazy=!1,n._initted&&!L.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),L.animation=n.pause(),n.scrollTrigger=L,L.scrubDuration(u),zt=0,l||(l=n.vars.id)),x&&((!uo(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in be.style&&wt.set(F?[be,Rn]:P,{scrollBehavior:"auto"}),se.forEach(function(xt){return Wi(xt)&&xt.target===(F?we.scrollingElement||Rn:P)&&(xt.smooth=!1)}),Xt=Wi(x.snapTo)?x.snapTo:x.snapTo==="labels"?qT(n):x.snapTo==="labelsDirectional"?ZT(n):x.directional!==!1?function(xt,Yt){return um(x.snapTo)(xt,Gi()-it<500?0:Yt.direction)}:wt.utils.snap(x.snapTo),$=x.duration||{min:.1,max:2},$=uo($)?Gl($.min,$.max):Gl($,$),j=wt.delayedCall(x.delay||dt/2||.1,function(){var xt=st(),Yt=Gi()-it<500,Pt=Et.tween;if((Yt||Math.abs(L.getVelocity())<10)&&!Pt&&!ru&&Z!==xt){var Wt=(xt-Ut)/R,ei=n&&!C?n.totalProgress():Wt,ce=Yt?0:(ei-pe)/(Gi()-Bl)*1e3||0,Ue=wt.utils.clamp(-Wt,1-Wt,Fa(ce/2)*ce/.185),ui=Wt+(x.inertia===!1?0:Ue),Ce,Re,xe=x,gn=xe.onStart,Be=xe.onInterrupt,Xi=xe.onComplete;if(Ce=Xt(ui,L),Hl(Ce)||(Ce=ui),Re=Math.max(0,Math.round(Ut+Ce*R)),xt<=O&&xt>=Ut&&Re!==xt){if(Pt&&!Pt._initted&&Pt.data<=Fa(Re-xt))return;x.inertia===!1&&(Ue=Ce-Wt),Et(Re,{duration:$(Fa(Math.max(Fa(ui-ei),Fa(Ce-ei))*.185/ce/.05||0)),ease:x.ease||"power3",data:Fa(Re-xt),onInterrupt:function(){return j.restart(!0)&&Be&&La(L,Be)},onComplete:function(){L.update(),Z=st(),n&&!C&&(N?N.resetTo("totalProgress",Ce,n._tTime/n._tDur):n.progress(Ce)),zt=pe=n&&!C?n.totalProgress():L.progress,v&&v(L),Xi&&La(L,Xi)}},xt,Ue*R,Re-xt-Ue*R),gn&&La(L,gn,Et.tween)}}else L.isActive&&Z!==xt&&j.restart(!0)}).pause()),l&&(im[l]=L),d=L.trigger=tn(d||f!==!0&&f),ge=d&&d._gsap&&d._gsap.stRevert,ge&&(ge=ge(L)),f=f===!0?d:tn(f),Cn(a)&&(a={targets:d,className:a}),f&&(g===!1||g===kn||(g=!g&&f.parentNode&&f.parentNode.style&&zn(f.parentNode).display==="flex"?!1:ci),L.pin=f,Ct=wt.core.getCache(f),Ct.spacer?A=Ct.pinState:(E&&(E=tn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Ct.spacerIsNative=!!E,E&&(Ct.spacerState=Zh(E))),Ct.spacer=Q=E||we.createElement("div"),Q.classList.add("pin-spacer"),l&&Q.classList.add("pin-spacer-"+l),Ct.pinState=A=Zh(f)),i.force3D!==!1&&wt.set(f,{force3D:!0}),L.spacer=Q=Ct.spacer,Qt=zn(f),ot=Qt[g+M.os2],pt=wt.getProperty(f),ut=wt.quickSetter(f,M.a,_i),Kp(f,Q,Qt),tt=Zh(f)),H){ue=uo(H)?q_(H,Z_):Z_,G=qh("scroller-start",l,P,M,ue,0),Dt=qh("scroller-end",l,P,M,ue,0,G),K=G["offset"+M.op.d2];var $e=tn(Js(P,"content")||P);De=this.markerStart=qh("start",l,$e,M,ue,K,0,b),Ht=this.markerEnd=qh("end",l,$e,M,ue,K,0,b),b&&(Vt=wt.quickSetter([De,Ht],M.a,_i)),!z&&!(is.length&&Js(P,"fixedMarkers")===!0)&&(YT(F?be:P),wt.set([G,Dt],{force3D:!0}),Bt=wt.quickSetter(G,M.a,_i),St=wt.quickSetter(Dt,M.a,_i))}if(b){var yt=b.vars.onUpdate,Rt=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){L.update(0,0,1),yt&&yt.apply(b,Rt||[])})}if(L.previous=function(){return ae[ae.indexOf(L)-1]},L.next=function(){return ae[ae.indexOf(L)+1]},L.revert=function(xt,Yt){if(!Yt)return L.kill(!0);var Pt=xt!==!1||!L.enabled,Wt=Vi;Pt!==L.isReverted&&(Pt&&(ft=Math.max(st(),L.scroll.rec||0),rt=L.progress,mt=n&&n.progress()),De&&[De,Ht,G,Dt].forEach(function(ei){return ei.style.display=Pt?"none":"block"}),Pt&&(Vi=L,L.update(Pt)),f&&(!w||!L.isActive)&&(Pt?JT(f,Q,A):Kp(f,Q,zn(f),ht)),Pt||L.update(Pt),Vi=Wt,L.isReverted=Pt)},L.refresh=function(xt,Yt,Pt,Wt){if(!((Vi||!L.enabled)&&!Yt)){if(f&&xt&&Hn){bi(s,"scrollEnd",mx);return}!sn&&nt&&nt(L),Vi=L,Et.tween&&!Pt&&(Et.tween.kill(),Et.tween=0),N&&N.pause(),_&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(We){return We.vars.immediateRender&&We.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var ei=Mt(),ce=Nt(),Ue=b?b.duration():bs(P,M),ui=R<=.01||!R,Ce=0,Re=Wt||0,xe=uo(Pt)?Pt.end:i.end,gn=i.endTrigger||d,Be=uo(Pt)?Pt.start:i.start||(i.start===0||!d?0:f?"0 0":"0 100%"),Xi=L.pinnedContainer=i.pinnedContainer&&tn(i.pinnedContainer,L),D=d&&Math.max(0,ae.indexOf(L))||0,B=D,W,Y,V,at,lt,gt,bt,Gt,qt,Tt,$t,_e,ve;for(H&&uo(Pt)&&(_e=wt.getProperty(G,M.p),ve=wt.getProperty(Dt,M.p));B-- >0;)gt=ae[B],gt.end||gt.refresh(0,1)||(Vi=L),bt=gt.pin,bt&&(bt===d||bt===f||bt===Xi)&&!gt.isReverted&&(Tt||(Tt=[]),Tt.unshift(gt),gt.revert(!0,!0)),gt!==ae[B]&&(D--,B--);for(Wi(Be)&&(Be=Be(L)),Be=G_(Be,"start",L),Ut=j_(Be,d,ei,M,st(),De,G,L,ce,et,z,Ue,b,L._startClamp&&"_startClamp")||(f?-.001:0),Wi(xe)&&(xe=xe(L)),Cn(xe)&&!xe.indexOf("+=")&&(~xe.indexOf(" ")?xe=(Cn(Be)?Be.split(" ")[0]:"")+xe:(Ce=Jh(xe.substr(2),ei),xe=Cn(Be)?Be:(b?wt.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,Ut):Ut)+Ce,gn=d)),xe=G_(xe,"end",L),O=Math.max(Ut,j_(xe||(gn?"100% 0":Ue),gn,ei,M,st()+Ce,Ht,Dt,L,ce,et,z,Ue,b,L._endClamp&&"_endClamp"))||-.001,Ce=0,B=D;B--;)gt=ae[B]||{},bt=gt.pin,bt&&gt.start-gt._pinPush<=Ut&&!b&&gt.end>0&&(W=gt.end-(L._startClamp?Math.max(0,gt.start):gt.start),(bt===d&&gt.start-gt._pinPush<Ut||bt===Xi)&&isNaN(Be)&&(Ce+=W*(1-gt.progress)),bt===f&&(Re+=W));if(Ut+=Ce,O+=Ce,L._startClamp&&(L._startClamp+=Ce),L._endClamp&&!sn&&(L._endClamp=O||-.001,O=Math.min(O,bs(P,M))),R=O-Ut||(Ut-=.01)&&.001,ui&&(rt=wt.utils.clamp(0,1,wt.utils.normalize(Ut,O,ft))),L._pinPush=Re,De&&Ce&&(W={},W[M.a]="+="+Ce,Xi&&(W[M.p]="-="+st()),wt.set([De,Ht],W)),f&&!(em&&L.end>=bs(P,M)))W=zn(f),at=M===li,V=st(),_t=parseFloat(pt(M.a))+Re,!Ue&&O>1&&($t=(F?we.scrollingElement||Rn:P).style,$t={style:$t,value:$t["overflow"+M.a.toUpperCase()]},F&&zn(be)["overflow"+M.a.toUpperCase()]!=="scroll"&&($t.style["overflow"+M.a.toUpperCase()]="scroll")),Kp(f,Q,W),tt=Zh(f),Y=js(f,!0),Gt=z&&Ks(P,at?Hi:li)(),g?(ht=[g+M.os2,R+Re+_i],ht.t=Q,B=g===ci?nu(f,M)+R+Re:0,B&&(ht.push(M.d,B+_i),Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=B+_i)),ka(ht),Xi&&ae.forEach(function(We){We.pin===Xi&&We.vars.pinSpacing!==!1&&(We._subPinOffset=!0)}),z&&st(ft)):(B=nu(f,M),B&&Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=B+_i)),z&&(lt={top:Y.top+(at?V-Ut:Gt)+_i,left:Y.left+(at?Gt:V-Ut)+_i,boxSizing:"border-box",position:"fixed"},lt[po]=lt["max"+za]=Math.ceil(Y.width)+_i,lt[mo]=lt["max"+hm]=Math.ceil(Y.height)+_i,lt[kn]=lt[kn+Yl]=lt[kn+Wl]=lt[kn+ql]=lt[kn+Xl]="0",lt[ci]=W[ci],lt[ci+Yl]=W[ci+Yl],lt[ci+Wl]=W[ci+Wl],lt[ci+ql]=W[ci+ql],lt[ci+Xl]=W[ci+Xl],X=QT(A,lt,w),sn&&st(0)),n?(qt=n._initted,Yp(1),n.render(n.duration(),!0,!0),Zt=pt(M.a)-_t+R+Re,Ot=Math.abs(R-Zt)>1,z&&Ot&&X.splice(X.length-2,2),n.render(0,!0,!0),qt||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Yp(0)):Zt=R,$t&&($t.value?$t.style["overflow"+M.a.toUpperCase()]=$t.value:$t.style.removeProperty("overflow-"+M.a));else if(d&&st()&&!b)for(Y=d.parentNode;Y&&Y!==be;)Y._pinOffset&&(Ut-=Y._pinOffset,O-=Y._pinOffset),Y=Y.parentNode;Tt&&Tt.forEach(function(We){return We.revert(!1,!0)}),L.start=Ut,L.end=O,ie=kt=sn?ft:st(),!b&&!sn&&!Ar&&(ie<ft&&st(ft),L.scroll.rec=0),L.revert(!1,!0),it=Gi(),j&&(Z=-1,j.restart(!0)),Vi=0,n&&C&&(n._initted||mt)&&n.progress()!==mt&&n.progress(mt||0,!0).render(n.time(),!0,!0),(ui||rt!==L.progress||b||_||n&&!n._initted)&&(n&&!C&&(n._initted||rt||n.vars.immediateRender!==!1)&&n.totalProgress(b&&Ut<-.001&&!rt?wt.utils.normalize(Ut,O,0):rt,!0),L.progress=ui||(ie-Ut)/R===rt?0:rt),f&&g&&(Q._pinOffset=Math.round(L.progress*Zt)),N&&N.invalidate(),isNaN(_e)||(_e-=wt.getProperty(G,M.p),ve-=wt.getProperty(Dt,M.p),$h(G,M,_e),$h(De,M,_e-(Wt||0)),$h(Dt,M,ve),$h(Ht,M,ve-(Wt||0))),ui&&!sn&&L.update(),h&&!sn&&!It&&(It=!0,h(L),It=!1)}},L.getVelocity=function(){return(st()-kt)/(Gi()-Bl)*1e3||0},L.endAnimation=function(){Ol(L.callbackAnimation),n&&(N?N.progress(1):n.paused()?C||Ol(n,L.direction<0,1):Ol(n,n.reversed()))},L.labelToScroll=function(xt){return n&&n.labels&&(Ut||L.refresh()||Ut)+n.labels[xt]/n.duration()*R||0},L.getTrailing=function(xt){var Yt=ae.indexOf(L),Pt=L.direction>0?ae.slice(0,Yt).reverse():ae.slice(Yt+1);return(Cn(xt)?Pt.filter(function(Wt){return Wt.vars.preventOverlaps===xt}):Pt).filter(function(Wt){return L.direction>0?Wt.end<=Ut:Wt.start>=O})},L.update=function(xt,Yt,Pt){if(!(b&&!Pt&&!xt)){var Wt=sn===!0?ft:L.scroll(),ei=xt?0:(Wt-Ut)/R,ce=ei<0?0:ei>1?1:ei||0,Ue=L.progress,ui,Ce,Re,xe,gn,Be,Xi,D;if(Yt&&(kt=ie,ie=b?st():Wt,x&&(pe=zt,zt=n&&!C?n.totalProgress():ce)),p&&f&&!Vi&&!Vh&&Hn&&(!ce&&Ut<Wt+(Wt-kt)/(Gi()-Bl)*p?ce=1e-4:ce===1&&O>Wt+(Wt-kt)/(Gi()-Bl)*p&&(ce=.9999)),ce!==Ue&&L.enabled){if(ui=L.isActive=!!ce&&ce<1,Ce=!!Ue&&Ue<1,Be=ui!==Ce,gn=Be||!!ce!=!!Ue,L.direction=ce>Ue?1:-1,L.progress=ce,gn&&!Vi&&(Re=ce&&!Ue?0:ce===1?1:Ue===1?2:3,C&&(xe=!Be&&q[Re+1]!=="none"&&q[Re+1]||q[Re],D=n&&(xe==="complete"||xe==="reset"||xe in n))),S&&(Be||D)&&(D||u||!n)&&(Wi(S)?S(L):L.getTrailing(S).forEach(function(V){return V.endAnimation()})),C||(N&&!Vi&&!Vh?(N._dp._time-N._start!==N._time&&N.render(N._dp._time-N._start),N.resetTo?N.resetTo("totalProgress",ce,n._tTime/n._tDur):(N.vars.totalProgress=ce,N.invalidate().restart())):n&&n.totalProgress(ce,!!(Vi&&(it||xt)))),f){if(xt&&g&&(Q.style[g+M.os2]=ot),!z)ut(zl(_t+Zt*ce));else if(gn){if(Xi=!xt&&ce>Ue&&O+1>Wt&&Wt+1>=bs(P,M),w)if(!xt&&(ui||Xi)){var B=js(f,!0),W=Wt-Ut;Q_(f,be,B.top+(M===li?W:0)+_i,B.left+(M===li?0:W)+_i)}else Q_(f,Q);ka(ui||Xi?X:tt),Ot&&ce<1&&ui||ut(_t+(ce===1&&!Xi?Zt:0))}}x&&!Et.tween&&!Vi&&!Vh&&j.restart(!0),a&&(Be||y&&ce&&(ce<1||!qp))&&$l(a.targets).forEach(function(V){return V.classList[ui||y?"add":"remove"](a.className)}),o&&!C&&!xt&&o(L),gn&&!Vi?(C&&(D&&(xe==="complete"?n.pause().totalProgress(1):xe==="reset"?n.restart(!0).pause():xe==="restart"?n.restart(!0):n[xe]()),o&&o(L)),(Be||!qp)&&(c&&Be&&La(L,c),k[Re]&&La(L,k[Re]),y&&(ce===1?L.kill(!1,1):k[Re]=0),Be||(Re=ce===1?1:3,k[Re]&&La(L,k[Re]))),T&&!ui&&Math.abs(L.getVelocity())>(Hl(T)?T:2500)&&(Ol(L.callbackAnimation),N?N.progress(1):Ol(n,xe==="reverse"?1:!ce,1))):C&&o&&!Vi&&o(L)}if(St){var Y=b?Wt/b.duration()*(b._caScrollDist||0):Wt;Bt(Y+(G._isFlipped?1:0)),St(Y)}Vt&&Vt(-Wt/b.duration()*(b._caScrollDist||0))}},L.enable=function(xt,Yt){L.enabled||(L.enabled=!0,bi(P,"resize",Vl),F||bi(P,"scroll",Na),nt&&bi(s,"refreshInit",nt),xt!==!1&&(L.progress=rt=0,ie=kt=Z=st()),Yt!==!1&&L.refresh())},L.getTween=function(xt){return xt&&Et?Et.tween:N},L.setPositions=function(xt,Yt,Pt,Wt){if(b){var ei=b.scrollTrigger,ce=b.duration(),Ue=ei.end-ei.start;xt=ei.start+Ue*xt/ce,Yt=ei.start+Ue*Yt/ce}L.refresh(!1,!1,{start:W_(xt,Pt&&!!L._startClamp),end:W_(Yt,Pt&&!!L._endClamp)},Wt),L.update()},L.adjustPinSpacing=function(xt){if(ht&&xt){var Yt=ht.indexOf(M.d)+1;ht[Yt]=parseFloat(ht[Yt])+xt+_i,ht[1]=parseFloat(ht[1])+xt+_i,ka(ht)}},L.disable=function(xt,Yt){if(xt!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,Yt||N&&N.pause(),ft=0,Ct&&(Ct.uncache=1),nt&&Si(s,"refreshInit",nt),j&&(j.pause(),Et.tween&&Et.tween.kill()&&(Et.tween=0)),!F)){for(var Pt=ae.length;Pt--;)if(ae[Pt].scroller===P&&ae[Pt]!==L)return;Si(P,"resize",Vl),F||Si(P,"scroll",Na)}},L.kill=function(xt,Yt){L.disable(xt,Yt),N&&!Yt&&N.kill(),l&&delete im[l];var Pt=ae.indexOf(L);Pt>=0&&ae.splice(Pt,1),Pt===nn&&Qh>0&&nn--,Pt=0,ae.forEach(function(Wt){return Wt.scroller===L.scroller&&(Pt=1)}),Pt||sn||Ar||(L.scroll.rec=0),n&&(n.scrollTrigger=null,xt&&n.revert({kill:!1}),Yt||n.kill()),De&&[De,Ht,G,Dt].forEach(function(Wt){return Wt.parentNode&&Wt.parentNode.removeChild(Wt)}),Zl===L&&(Zl=0),f&&(Ct&&(Ct.uncache=1),Pt=0,ae.forEach(function(Wt){return Wt.pin===f&&Pt++}),Pt||(Ct.spacer=0)),i.onKill&&i.onKill(L)},ae.push(L),L.enable(!1,!1),ge&&ge(L),n&&n.add&&!R){var te=L.update;L.update=function(){L.update=te,se.cache++,Ut||O||L.refresh()},wt.delayedCall(.01,L.update),R=.01,Ut=O=0}else L.refresh();f&&KT()},s.register=function(i){return Ua||(wt=i||cx(),lx()&&window.document&&s.enable(),Ua=kl),Ua},s.defaults=function(i){if(i)for(var n in i)Yh[n]=i[n];return Yh},s.disable=function(i,n){kl=0,ae.forEach(function(o){return o[n?"kill":"disable"](i)}),Si(le,"wheel",Na),Si(we,"scroll",Na),clearInterval(Hh),Si(we,"touchcancel",Ss),Si(be,"touchstart",Ss),Wh(Si,we,"pointerdown,touchstart,mousedown",X_),Wh(Si,we,"pointerup,touchend,mouseup",Y_),iu.kill(),Gh(Si);for(var r=0;r<se.length;r+=3)Xh(Si,se[r],se[r+1]),Xh(Si,se[r],se[r+2])},s.enable=function(){if(le=window,we=document,Rn=we.documentElement,be=we.body,wt){if($l=wt.utils.toArray,Gl=wt.utils.clamp,tm=wt.core.context||Ss,Yp=wt.core.suppressOverwrites||Ss,om=le.history.scrollRestoration||"auto",nm=le.pageYOffset||0,wt.core.globals("ScrollTrigger",s),be){kl=1,Ba=document.createElement("div"),Ba.style.height="100vh",Ba.style.position="absolute",vx(),GT(),je.register(wt),s.isTouch=je.isTouch,Tr=je.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Qp=je.isTouch===1,bi(le,"wheel",Na),rm=[le,we,Rn,be],wt.matchMedia?(s.matchMedia=function(h){var u=wt.matchMedia(),d;for(d in h)u.add(d,h[d]);return u},wt.addEventListener("matchMediaInit",function(){_x(),fm()}),wt.addEventListener("matchMediaRevert",function(){return gx()}),wt.addEventListener("matchMedia",function(){fo(0,1),vo("matchMedia")}),wt.matchMedia().add("(orientation: portrait)",function(){return $p(),$p})):console.warn("Requires GSAP 3.11.0 or later"),$p(),bi(we,"scroll",Na);var i=be.hasAttribute("style"),n=be.style,r=n.borderTopStyle,o=wt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=js(be),li.m=Math.round(a.top+li.sc())||0,Hi.m=Math.round(a.left+Hi.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),i||(be.setAttribute("style",""),be.removeAttribute("style")),Hh=setInterval($_,250),wt.delayedCall(.5,function(){return Vh=0}),bi(we,"touchcancel",Ss),bi(be,"touchstart",Ss),Wh(bi,we,"pointerdown,touchstart,mousedown",X_),Wh(bi,we,"pointerup,touchend,mouseup",Y_),jp=wt.utils.checkPrefix("transform"),tu.push(jp),Ua=Gi(),iu=wt.delayedCall(.2,fo).pause(),Oa=[we,"visibilitychange",function(){var h=le.innerWidth,u=le.innerHeight;we.hidden?(H_=h,V_=u):(H_!==h||V_!==u)&&Vl()},we,"DOMContentLoaded",fo,le,"load",fo,le,"resize",Vl],Gh(bi),ae.forEach(function(h){return h.enable(0,1)}),l=0;l<se.length;l+=3)Xh(Si,se[l],se[l+1]),Xh(Si,se[l],se[l+2])}else if(we){var c=function h(){s.enable(),we.removeEventListener("DOMContentLoaded",h)};we.addEventListener("DOMContentLoaded",c)}}},s.config=function(i){"limitCallbacks"in i&&(qp=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(Hh)||(Hh=n)&&setInterval($_,n),"ignoreMobileResize"in i&&(Qp=s.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Gh(Si)||Gh(bi,i.autoRefreshEvents||"none"),rx=(i.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(i,n){var r=tn(i),o=se.indexOf(r),a=_o(r);~o&&se.splice(o,a?6:2),n&&(a?is.unshift(le,n,be,n,Rn,n):is.unshift(r,n))},s.clearMatchMedia=function(i){ae.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},s.isInViewport=function(i,n,r){var o=(Cn(i)?tn(i):i).getBoundingClientRect(),a=o[r?po:mo]*n||0;return r?o.right-a>0&&o.left+a<le.innerWidth:o.bottom-a>0&&o.top+a<le.innerHeight},s.positionInViewport=function(i,n,r){Cn(i)&&(i=tn(i));var o=i.getBoundingClientRect(),a=o[r?po:mo],l=n==null?a/2:n in su?su[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return r?(o.left+l)/le.innerWidth:(o.top+l)/le.innerHeight},s.killAll=function(i){if(ae.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var n=xo.killAll||[];xo={},n.forEach(function(r){return r()})}},s}();ee.version="3.15.1";ee.saveStyles=function(s){return s?$l(s).forEach(function(t){if(t&&t.style){var e=Dn.indexOf(t);e>=0&&Dn.splice(e,5),Dn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),wt.core.getCache(t),tm())}}):Dn};ee.revert=function(s,t){return fm(!s,t)};ee.create=function(s,t){return new ee(s,t)};ee.refresh=function(s){return s?Vl(!0):(Ua||ee.register())&&fo(!0)};ee.update=function(s){return++se.cache&&Qs(s===!0?2:0)};ee.clearScrollMemory=xx;ee.maxScroll=function(s,t){return bs(s,t?Hi:li)};ee.getScrollFunc=function(s,t){return Ks(tn(s),t?Hi:li)};ee.getById=function(s){return im[s]};ee.getAll=function(){return ae.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ee.isScrolling=function(){return!!Hn};ee.snapDirectional=um;ee.addEventListener=function(s,t){var e=xo[s]||(xo[s]=[]);~e.indexOf(t)||e.push(t)};ee.removeEventListener=function(s,t){var e=xo[s],i=e&&e.indexOf(t);i>=0&&e.splice(i,1)};ee.batch=function(s,t){var e=[],i={},n=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var u=[],d=[],f=wt.delayedCall(n,function(){h(u,d),u=[],d=[]}).pause();return function(g){u.length||f.restart(!0),u.push(g.trigger),d.push(g),r<=u.length&&f.progress(1)}},a;for(a in t)i[a]=a.substr(0,2)==="on"&&Wi(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Wi(r)&&(r=r(),bi(ee,"refresh",function(){return r=t.batchMax()})),$l(s).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,e.push(ee.create(c))}),e};var ex=function(t,e,i,n){return e>n?t(n):e<0&&t(0),i>n?(n-e)/(i-e):i<0?e/(e-i):1},Jp=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(je.isTouch?" pinch-zoom":""):"none",t===Rn&&s(be,e)},Kh={auto:1,scroll:1},e2=function(t){var e=t.event,i=t.target,n=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||wt.core.getCache(r),a=Gi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==be&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Kh[(l=zn(r)).overflowY]||Kh[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==i&&!_o(r)&&(Kh[(l=zn(r)).overflowY]||Kh[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Mx=function(t,e,i,n){return je.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:n=n&&e2,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&bi(we,je.eventTypes[0],nx,!1,!0)},onDisable:function(){return Si(we,je.eventTypes[0],nx,!0)}})},i2=/(input|label|select|textarea)/i,ix,nx=function(t){var e=i2.test(t.target.tagName);(e||ix)&&(t._gsapAllow=!0,ix=e)},n2=function(t){uo(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,i=e.normalizeScrollX,n=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=tn(t.target)||Rn,h=wt.core.globals().ScrollSmoother,u=h&&h.get(),d=Tr&&(t.content&&tn(t.content)||u&&t.content!==!1&&!u.smooth()&&u.content()),f=Ks(c,li),g=Ks(c,Hi),_=1,p=(je.isTouch&&le.visualViewport?le.visualViewport.scale*le.visualViewport.width:le.outerWidth)/le.innerWidth,m=0,v=Wi(n)?function(){return n(a)}:function(){return n||2.8},y,x,w=Mx(c,t.type,!0,r),E=function(){return x=!1},b=Ss,T=Ss,S=function(){l=bs(c,li),T=Gl(Tr?1:0,l),i&&(b=Gl(0,bs(c,Hi))),y=go},M=function(){d._gsap.y=zl(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},C=function(){if(x){requestAnimationFrame(E);var H=zl(a.deltaY/2),et=T(f.v-H);if(d&&et!==f.v+f.offset){f.offset=et-f.v;var L=zl((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",f.cacheID=se.cache,Qs()}return!0}f.offset&&M(),x=!0},P,U,F,z,k=function(){S(),P.isActive()&&P.vars.scrollY>l&&(f()>l?P.progress(1)&&f(l):P.resetTo("scrollY",l))};return d&&wt.set(d,{y:"+=0"}),t.ignoreCheck=function(q){return Tr&&q.type==="touchmove"&&C(q)||_>1.05&&q.type!=="touchstart"||a.isGesturing||q.touches&&q.touches.length>1},t.onPress=function(){x=!1;var q=_;_=zl((le.visualViewport&&le.visualViewport.scale||1)/p),P.pause(),q!==_&&Jp(c,_>1.01?!0:i?!1:"x"),U=g(),F=f(),S(),y=go},t.onRelease=t.onGestureStart=function(q,H){if(f.offset&&M(),!H)z.restart(!0);else{se.cache++;var et=v(),L,nt;i&&(L=g(),nt=L+et*.05*-q.velocityX/.227,et*=ex(g,L,nt,bs(c,Hi)),P.vars.scrollX=b(nt)),L=f(),nt=L+et*.05*-q.velocityY/.227,et*=ex(f,L,nt,bs(c,li)),P.vars.scrollY=T(nt),P.invalidate().duration(et).play(.01),(Tr&&P.vars.scrollY>=l||L>=l-1)&&wt.to({},{onUpdate:k,duration:et})}o&&o(q)},t.onWheel=function(){P._ts&&P.pause(),Gi()-m>1e3&&(y=0,m=Gi())},t.onChange=function(q,H,et,L,nt){if(go!==y&&S(),H&&i&&g(b(L[2]===H?U+(q.startX-q.x):g()+H-L[1])),et){f.offset&&M();var Mt=nt[2]===et,Nt=Mt?F+q.startY-q.y:f()+et-nt[1],Z=T(Nt);Mt&&Nt!==Z&&(F+=Z-Nt),f(Z)}(et||H)&&Qs()},t.onEnable=function(){Jp(c,i?!1:"x"),ee.addEventListener("refresh",k),bi(le,"resize",k),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),w.enable()},t.onDisable=function(){Jp(c,!0),Si(le,"resize",k),ee.removeEventListener("refresh",k),w.kill()},t.lockAxis=t.lockAxis!==!1,a=new je(t),a.iOS=Tr,Tr&&!f()&&f(1),Tr&&wt.ticker.add(Ss),z=a._dc,P=wt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:yx(f,f(),function(){return P.pause()})},onUpdate:Qs,onComplete:z.vars.onComplete}),a};ee.sort=function(s){if(Wi(s))return ae.sort(s);var t=le.pageYOffset||0;return ee.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+le.innerHeight}),ae.sort(s||function(e,i){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};ee.observe=function(s){return new je(s)};ee.normalizeScroll=function(s){if(typeof s>"u")return en;if(s===!0&&en)return en.enable();if(s===!1){en&&en.kill(),en=s;return}var t=s instanceof je?s:n2(s);return en&&en.target===t.target&&en.kill(),_o(t.target)&&(en=t),t};ee.core={_getVelocityProp:zh,_inputObserver:Mx,_scrollers:se,_proxies:is,bridge:{ss:function(){Hn||vo("scrollStart"),Hn=Gi()},ref:function(){return Vi}}};cx()&&wt.registerPlugin(ee);var Jl,jl,Sx=typeof Symbol=="function"?Symbol():"_split",pm,s2=()=>pm||tc.register(window.gsap),bx=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,Ql=s=>s?typeof s=="string"?Ql(document.querySelectorAll(s)):"length"in s?Array.from(s).reduce((t,e)=>(typeof e=="string"?t.push(...Ql(e)):t.push(e),t),[]):[s]:[],Ex=s=>Ql(s).filter(t=>t&&t.nodeType===1),ou=[],dm=function(){},r2={add:s=>s()},o2=/\s+/g,wx=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),au={left:0,top:0,width:0,height:0},a2=(s,t)=>{for(;++t<s.length&&s[t]===au;);return s[t]||au},Tx=({element:s,html:t,ariaL:e,ariaH:i})=>{s.innerHTML=t,e?s.setAttribute("aria-label",e):s.removeAttribute("aria-label"),i?s.setAttribute("aria-hidden",i):s.removeAttribute("aria-hidden")},Ax=(s,t)=>{if(t){let e=new Set(s.join("").match(t)||ou),i=s.length,n,r,o,a;if(e.size)for(;--i>-1;){r=s[i];for(o of e)if(o.startsWith(r)&&o.length>r.length){for(n=0,a=r;o.startsWith(a+=s[i+ ++n])&&a.length<o.length;);if(n&&a.length===o.length){s[i]=o,s.splice(i+1,n);break}}}}return s},Dx=s=>window.getComputedStyle(s).display==="inline"&&(s.style.display="inline-block"),Ha=(s,t,e)=>t.insertBefore(typeof s=="string"?document.createTextNode(s):s,e),mm=(s,t,e)=>{let i=t[s+"sClass"]||"",{tag:n="div",aria:r="auto",propIndex:o=!1}=t,a=s==="line"?"block":"inline-block",l=i.indexOf("++")>-1,c=h=>{let u=document.createElement(n),d=e.length+1;return i&&(u.className=i+(l?" "+i+d:"")),o&&u.style.setProperty("--"+s,d+""),r!=="none"&&u.setAttribute("aria-hidden","true"),n!=="span"&&(u.style.position="relative",u.style.display=a),u.textContent=h,e.push(u),u};return l&&(i=i.replace("++","")),c.collection=e,c},l2=(s,t,e,i)=>{let n=mm("line",e,i),r=window.getComputedStyle(s).textAlign||"left";return(o,a)=>{let l=n("");for(l.style.textAlign=r,s.insertBefore(l,t[o]);o<a;o++)l.appendChild(t[o]);l.normalize()}},Cx=(s,t,e,i,n,r,o,a,l,c)=>{var h;let u=Array.from(s.childNodes),d=0,{wordDelimiter:f,reduceWhiteSpace:g=!0,prepareText:_}=t,p=s.getBoundingClientRect(),m=p,v=!g&&window.getComputedStyle(s).whiteSpace.substring(0,3)==="pre",y=r&&c&&window.getComputedStyle(s).direction==="rtl",x=0,w=e.collection,E,b,T,S,M,C,P,U,F,z,k,q,H,et,L,nt,Mt,Nt;for(typeof f=="object"?(T=f.delimiter||f,b=f.replaceWith||""):b=f===""?"":f||" ",E=b!==" ";d<u.length;d++)if(S=u[d],S.nodeType===3){for(L=S.textContent||"",g?L=L.replace(o2," "):v&&(L=L.replace(/\n/g,b+`
`)),_&&(L=_(L,s)),S.textContent=L,M=b||T?L.split(T||b):L.match(a)||ou,Mt=M[M.length-1],U=E?Mt.slice(-1)===" ":!Mt,Mt||M.pop(),m=p,P=E?M[0].charAt(0)===" ":!M[0],P&&Ha(" ",s,S),M[0]||M.shift(),Ax(M,l),r&&c||(S.textContent=""),F=1;F<=M.length;F++)if(nt=M[F-1],!g&&v&&nt.charAt(0)===`
`&&((h=S.previousSibling)==null||h.remove(),Ha(document.createElement("br"),s,S),nt=nt.slice(1)),!g&&nt==="")Ha(b,s,S);else if(nt===" ")s.insertBefore(document.createTextNode(" "),S);else{if(E&&nt.charAt(0)===" "&&Ha(" ",s,S),x&&F===1&&!P&&w.indexOf(x.parentNode)>-1?(C=w[w.length-1],C.appendChild(document.createTextNode(i?"":nt))):(C=e(i?"":nt),Ha(C,s,S),x&&F===1&&!P&&C.insertBefore(x,C.firstChild)),i){if(k=bx?Ax([...bx.segment(nt)].map(Z=>Z.segment),l):nt.match(a)||ou,l){let Z=nt.match(l);Z&&Z.some(it=>k.indexOf(it)<0)&&(k=nt.match(a)||ou)}for(Nt=0;Nt<k.length;Nt++)C.appendChild(k[Nt]===" "?document.createTextNode(" "):i(k[Nt]))}if(r&&c){if(L=S.textContent=L.substring(nt.length+1,L.length),z=C.getBoundingClientRect(),z.top>m.top&&(y?z.left>=m.left:z.left<=m.left)){for(q=s.cloneNode(),H=s.childNodes[0];H&&H!==C;)et=H,H=H.nextSibling,q.appendChild(et);s.parentNode.insertBefore(q,s),n&&Dx(q)}m=z}(F<M.length||U)&&Ha(F>=M.length?" ":E&&nt.slice(-1)===" "?" "+b:b,s,S)}s.removeChild(S),x=0}else S.nodeType===1&&(o&&o.indexOf(S)>-1?(w.indexOf(S.previousSibling)>-1&&w[w.length-1].appendChild(S),x=S):(Cx(S,t,e,i,n,r,o,a,l,!0),x=0),n&&Dx(S))},Rx=class Px{constructor(t,e){this.isSplit=!1,s2(),this.elements=Ex(t),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=e,this.elements.forEach(r=>{var o;e.overwrite!==!1&&((o=r[Sx])==null||o._data.orig.filter(({element:a})=>a===r).forEach(Tx)),r[Sx]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let i=[],n=()=>{let r=i.length,o;for(;r--;){o=i[r];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:i,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(n,200)})},dm(this),this.split(e)}split(t){return(this._ctx||r2).add(()=>{this.isSplit&&this.revert(),this.vars=t=t||this.vars||{};let{type:e="chars,words,lines",aria:i="auto",deepSlice:n=!0,smartWrap:r,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,h=e.indexOf("lines")>-1,u=e.indexOf("chars")>-1,d=e.indexOf("words")>-1,f=u&&!d&&!h,g=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),_=g?new RegExp(g.source+"|"+wx.source,"gu"):wx,p=!!t.ignore&&Ex(t.ignore),{orig:m,animTime:v,obs:y}=this._data,x;(u||d||h)&&(this.elements.forEach((w,E)=>{m[E]={element:w,html:w.innerHTML,ariaL:w.getAttribute("aria-label"),ariaH:w.getAttribute("aria-hidden")},i==="auto"?w.setAttribute("aria-label",(w.textContent||"").trim()):i==="hidden"&&w.setAttribute("aria-hidden","true");let b=[],T=[],S=[],M=u?mm("char",t,b):null,C=mm("word",t,T),P,U,F,z;if(Cx(w,t,C,M,f,n&&(h||f),p,_,g,!1),h){let k=Ql(w.childNodes),q=l2(w,k,t,S),H,et=[],L=0,nt=window.getComputedStyle(w).direction==="rtl",Mt=k.map(it=>it.nodeType===1?it.getBoundingClientRect():au),Nt=au,Z;for(P=0;P<k.length;P++)H=k[P],H.nodeType===1&&(H.nodeName==="BR"?((!P||k[P-1].nodeName!=="BR")&&(et.push(H),q(L,P+1)),L=P+1,Nt=a2(Mt,P)):(Z=Mt[P],P&&Z.top>Nt.top&&(nt?Z.left+Z.width>Nt.left+1:Z.left<Nt.left+Nt.width-1)&&(q(L,P),L=P),Nt=Z));L<P&&q(L,P),et.forEach(it=>{var rt;return(rt=it.parentNode)==null?void 0:rt.removeChild(it)})}if(!d){for(P=0;P<T.length;P++)if(U=T[P],u||!U.nextSibling||U.nextSibling.nodeType!==3)if(r&&!h){for(F=document.createElement("span"),F.style.whiteSpace="nowrap";U.firstChild;)F.appendChild(U.firstChild);U.replaceWith(F)}else U.replaceWith(...U.childNodes);else z=U.nextSibling,z&&z.nodeType===3&&(z.textContent=(U.textContent||"")+(z.textContent||""),U.remove());T.length=0,w.normalize()}this.lines.push(...S),this.words.push(...T),this.chars.push(...b)}),c&&this[c]&&this.masks.push(...this[c].map(w=>{let E=w.cloneNode();return w.replaceWith(E),E.appendChild(w),w.className&&(E.className=w.className.trim().split(" ").map(b=>b+"-mask").join(" ")),E.style.overflow="clip",E.style.verticalAlign="top",E}))),this.isSplit=!0,jl&&h&&a&&jl.addEventListener("loadingdone",this._split),(x=o&&o(this))&&x.totalTime&&(this._data.anim=v?x.totalTime(v):x),h&&a&&this.elements.forEach((w,E)=>{m[E].width=w.offsetWidth,y&&y.observe(w)})}),this}kill(){let{obs:t,t:e}=this._data;t&&t.disconnect(),clearTimeout(e),jl?.removeEventListener("loadingdone",this._split)}revert(){var t,e;if(this.isSplit){let{orig:i,anim:n}=this._data;this.kill(),i.forEach(Tx),this.chars.length=this.words.length=this.lines.length=i.length=this.masks.length=0,this.isSplit=!1,n&&(this._data.animTime=n.totalTime(),n.revert()),(e=(t=this.vars).onRevert)==null||e.call(t,this)}return this}static create(t,e){return new Px(t,e)}static register(t){Jl=Jl||t||window.gsap,Jl&&(Ql=Jl.utils.toArray,dm=Jl.core.context||dm),!pm&&window.innerWidth>0&&(jl=document.fonts,pm=!0)}};Rx.version="3.15.1";var tc=Rx;var Es,xm,c2,uu,Bx,kx,Ix,_m,zx,Hx=function(){return typeof window<"u"},Vx=function(){return Es||Hx()&&(Es=window.gsap)&&Es.registerPlugin&&Es},h2=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,gm={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},yo=function(t){return Math.round(t*1e4)/1e4},tr=function(t){return parseFloat(t)||0},Lx=function(t,e){var i=tr(t);return~t.indexOf("%")?i/100*e:i},lu=function(t,e){return tr(t.getAttribute(e))},cu=Math.sqrt,Fx=function(t,e,i,n,r,o){return cu(Math.pow((tr(i)-tr(t))*r,2)+Math.pow((tr(n)-tr(e))*o,2))},Nx=function(t){return console.warn(t)},Gx=function(t){return t.getAttribute("vector-effect")==="non-scaling-stroke"},u2=1,f2=function(t,e,i){var n=t.indexOf(" "),r,o;return n<0?(r=i!==void 0?i+"":t,o=t):(r=t.substr(0,n),o=t.substr(n+1)),r=Lx(r,e),o=Lx(o,e),r>o?[o,r]:[r,o]},hu=function(t){if(t=xm(t)[0],!t)return 0;var e=t.tagName.toLowerCase(),i=t.style,n=1,r=1,o,a,l,c,h,u,d;Gx(t)&&(r=t.getScreenCTM(),n=cu(r.a*r.a+r.b*r.b),r=cu(r.d*r.d+r.c*r.c));try{a=t.getBBox()}catch{Nx("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var f=a||{x:0,y:0,width:0,height:0},g=f.x,_=f.y,p=f.width,m=f.height;if((!a||!p&&!m)&&gm[e]&&(p=lu(t,gm[e][0]),m=lu(t,gm[e][1]),e!=="rect"&&e!=="line"&&(p*=2,m*=2),e==="line"&&(g=lu(t,"x1"),_=lu(t,"y1"),p=Math.abs(p-g),m=Math.abs(m-_))),e==="path")c=i.strokeDasharray,i.strokeDasharray="none",o=t.getTotalLength()||0,yo(n)!==yo(r)&&!Ix&&(Ix=1)&&Nx("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(n+r)/2,i.strokeDasharray=c;else if(e==="rect")o=p*2*n+m*2*r;else if(e==="line")o=Fx(g,_,g+p,_+m,n,r);else if(e==="polyline"||e==="polygon")for(l=t.getAttribute("points").match(h2)||[],e==="polygon"&&l.push(l[0],l[1]),o=0,h=2;h<l.length;h+=2)o+=Fx(l[h-2],l[h-1],l[h],l[h+1],n,r)||0;else(e==="circle"||e==="ellipse")&&(u=p/2*n,d=m/2*r,o=Math.PI*(3*(u+d)-cu((3*u+d)*(u+3*d))));return o||0},Ux=function(t,e){if(t=xm(t)[0],!t)return[0,0];e||(e=hu(t)+1);var i=uu.getComputedStyle(t),n=i.strokeDasharray||"",r=tr(i.strokeDashoffset),o=n.indexOf(",");return o<0&&(o=n.indexOf(" ")),n=o<0?e:tr(n.substr(0,o)),n>e&&(n=e),[-r||0,n-r||0]},Ox=function(){Hx()&&(c2=document,uu=window,kx=Es=Vx(),xm=Es.utils.toArray,_m=Es.core.getStyleSaver,zx=Es.core.reverting||function(){},Bx=((uu.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},vm={version:"3.15.1",name:"drawSVG",register:function(t){Es=t,Ox()},init:function(t,e,i,n,r){if(!t.getBBox)return!1;kx||Ox();var o=hu(t),a,l,c;return this.styles=_m&&_m(t,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=i,this._style=t.style,this._target=t,e+""=="true"?e="0 100%":e?(e+"").indexOf(" ")===-1&&(e="0 "+e):e="0 0",a=Ux(t,o),l=f2(e,o,a[0]),this._length=yo(o),this._dash=yo(a[1]-a[0]),this._offset=yo(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,yo(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,yo(-l[0]),0,0,0,0,0,1),Bx&&(c=uu.getComputedStyle(t),c.strokeLinecap!==c.strokeLinejoin&&(l=tr(c.strokeMiterlimit),this.add(t.style,"strokeMiterlimit",l,l+.01))),this._live=Gx(t)||~(e+"").indexOf("live"),this._nowrap=~(e+"").indexOf("nowrap"),this._props.push("drawSVG"),u2},render:function(t,e){if(e.tween._time||!zx()){var i=e._pt,n=e._style,r,o,a,l;if(i){for(e._live&&(r=hu(e._target),r!==e._length&&(o=r/e._length,e._length=r,e._offsetPT&&(e._offsetPT.s*=o,e._offsetPT.c*=o),e._dashPT?(e._dashPT.s*=o,e._dashPT.c*=o):e._dash*=o));i;)i.r(t,i.d),i=i._next;a=e._dash||t&&t!==1&&1e-4||0,r=e._length-a+.1,l=e._offset,a&&l&&a+Math.abs(l%e._length)>e._length-.05&&(l+=l<0?.005:-.005)&&(r+=.005),n.strokeDashoffset=a?l:l+.001,n.strokeDasharray=r<.1?"none":a?a+"px,"+(e._nowrap?999999:r)+"px":"0px, 999999px"}}else e.styles.revert()},getLength:hu,getPosition:Ux};Vx()&&Es.registerPlugin(vm);var d2=/(?:^\s+|\s+$)/g,p2=/([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;function fu(s){var t=s.nodeType,e="";if(t===1||t===9||t===11){if(typeof s.textContent=="string")return s.textContent;for(s=s.firstChild;s;s=s.nextSibling)e+=fu(s)}else if(t===3||t===4)return s.nodeValue;return e}function ns(s,t,e,i,n){if(s+="",e&&(s=s.trim?s.trim():s.replace(d2,"")),t&&t!=="")return s.replace(/>/g,"&gt;").replace(/</g,"&lt;").split(t);for(var r=[],o=s.length,a=0,l,c;a<o;a++)c=s.charAt(a),(c.charCodeAt(0)>=55296&&c.charCodeAt(0)<=56319||s.charCodeAt(a+1)>=65024&&s.charCodeAt(a+1)<=65039)&&(l=((s.substr(a,12).split(p2)||[])[1]||"").length||2,c=s.substr(a,l),r.emoji=1,a+=l-1),r.push(n?c:c===">"?"&gt;":c==="<"?"&lt;":i&&c===" "&&(s.charAt(a-1)===" "||s.charAt(a+1)===" ")?"&nbsp;":c);return r}var du=function(){function s(e){this.chars=ns(e),this.sets=[],this.length=50;for(var i=0;i<20;i++)this.sets[i]=Xx(80,this.chars)}var t=s.prototype;return t.grow=function(i){for(var n=0;n<20;n++)this.sets[n]+=Xx(i-this.length,this.chars);this.length=i},s}(),Mo,Zx,$x=function(){return Mo||typeof window<"u"&&(Mo=window.gsap)&&Mo.registerPlugin&&Mo},m2=1,Wx=/\s+/g,Xx=function(t,e){for(var i=e.length,n="";--t>-1;)n+=e[~~(Math.random()*i)];return n},ym="ABCDEFGHIJKLMNOPQRSTUVWXYZ",Yx=ym.toLowerCase(),g2={upperCase:new du(ym),lowerCase:new du(Yx),upperAndLowerCase:new du(ym+Yx)},qx=function(){Zx=Mo=$x()},ec={version:"3.15.1",name:"scrambleText",register:function(t,e,i){Mo=t,qx()},init:function(t,e,i,n,r){if(Zx||qx(),this.prop="innerHTML"in t?"innerHTML":"textContent"in t?"textContent":0,!!this.prop){this.target=t,typeof e!="object"&&(e={text:e});var o=e.text||e.value||"",a=e.trim!==!1,l=this,c,h,u,d;return l.delimiter=c=e.delimiter||"",l.original=ns(fu(t).replace(Wx," ").split("&nbsp;").join(""),c,a),(o==="{original}"||o===!0||o==null)&&(o=l.original.join(c)),l.text=ns((o||"").replace(Wx," "),c,a),l.hasClass=!!(e.newClass||e.oldClass),l.newClass=e.newClass,l.oldClass=e.oldClass,d=c==="",l.textHasEmoji=d&&!!l.text.emoji,l.charsHaveEmoji=!!e.chars&&!!ns(e.chars).emoji,l.length=d?l.original.length:l.original.join(c).length,l.lengthDif=(d?l.text.length:l.text.join(c).length)-l.length,l.fillChar=e.fillChar||e.chars&&~e.chars.indexOf(" ")?"&nbsp;":"",l.charSet=u=g2[e.chars||"upperCase"]||new du(e.chars),l.speed=.05/(e.speed||1),l.prevScrambleTime=0,l.setIndex=Math.random()*20|0,h=l.length+Math.max(l.lengthDif,0),h>u.length&&u.grow(h),l.chars=u.sets[l.setIndex],l.revealDelay=e.revealDelay||0,l.tweenLength=e.tweenLength!==!1,l.tween=i,l.rightToLeft=!!e.rightToLeft,l._props.push("scrambleText","text"),m2}},render:function(t,e){var i=e.target,n=e.prop,r=e.text,o=e.delimiter,a=e.tween,l=e.prevScrambleTime,c=e.revealDelay,h=e.setIndex,u=e.chars,d=e.charSet,f=e.length,g=e.textHasEmoji,_=e.charsHaveEmoji,p=e.lengthDif,m=e.tweenLength,v=e.oldClass,y=e.newClass,x=e.rightToLeft,w=e.fillChar,E=e.speed,b=e.original,T=e.hasClass,S=r.length,M=a._time,C=M-l,P,U,F,z,k,q,H,et,L,nt,Mt;c&&(a._from&&(M=a._dur-M),t=M===0?0:M<c?1e-6:M===a._dur?1:a._ease((M-c)/(a._dur-c))),t<0?t=0:t>1&&(t=1),x&&(t=1-t),P=~~(t*S+.5),t?((C>E||C<-E)&&(e.setIndex=h=(h+(Math.random()*19|0))%20,e.chars=d.sets[h],e.prevScrambleTime+=C),z=u):z=b.join(o),Mt=a._from?t:1-t,nt=f+(m?a._from?Mt*Mt*Mt:1-Mt*Mt*Mt:1)*p,x?t===1&&(a._from||a.data==="isFromStart")?(F="",z=b.join(o)):(H=r.slice(P).join(o),_?F=ns(z).slice(0,nt-(g?ns(H):H).length+.5|0).join(""):F=z.substr(0,nt-(g?ns(H):H).length+.5|0),z=H):(F=r.slice(0,P).join(o),U=(g?ns(F):F).length,_?z=ns(z).slice(U,nt+.5|0).join(""):z=z.substr(U,nt-U+.5|0)),T?(et=x?v:y,L=x?y:v,k=et&&P!==0,q=L&&P!==S,H=(k?"<span class='"+et+"'>":"")+F+(k?"</span>":"")+(q?"<span class='"+L+"'>":"")+o+z+(q?"</span>":"")):H=F+o+z,i[n]=w==="&nbsp;"&&~H.indexOf("  ")?H.split("  ").join("&nbsp;&nbsp;"):H}};ec.emojiSafeSplit=ns;ec.getText=fu;$x()&&Mo.registerPlugin(ec);var Kx="1.3.32";function ev(s,t,e){return Math.max(s,Math.min(t,e))}function _2(s,t,e){return(1-e)*s+e*t}function x2(s,t,e,i){return _2(s,t,1-Math.exp(-e*i))}function Jx(s,t){return(s%t+t)%t}var v2=.05,y2=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=ev(0,this.currentTime/this.duration,1);t=e>=1;let i=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=x2(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<v2&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function M2(s,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,i)},t)}}var S2=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(s,t,{autoResize:e=!0,debounce:i=250}={}){this.wrapper=s,this.content=t,e&&(this.debouncedResize=M2(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},iv=class{events={};emit(s,...t){let e=this.events[s]||[];for(let i=0,n=e.length;i<n;i++)e[i]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},jx=40,b2=.875,E2=new Set(["button","checkbox","image","reset","submit"]);function w2(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&E2.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function T2({key:s,shiftKey:t},e,i,n){if(t&&s!==" ")return;let r=e*b2;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:jx};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:jx,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}var A2=100/6,Dr={passive:!1};function Qx(s,t){return s===1?A2:s===2?t:1}var D2=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new iv;constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Dr),this.element.addEventListener("touchstart",this.onTouchStart,Dr),this.element.addEventListener("touchmove",this.onTouchMove,Dr),this.element.addEventListener("touchend",this.onTouchEnd,Dr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Dr),this.element.removeEventListener("touchstart",this.onTouchStart,Dr),this.element.removeEventListener("touchmove",this.onTouchMove,Dr),this.element.removeEventListener("touchend",this.onTouchEnd,Dr)}onTouchStart=s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})};onTouchMove=s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,i=-(t-this.touchStart.x)*this.options.touchMultiplier,n=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})};onTouchEnd=s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})};onWheel=s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:i}=s,n=Qx(t,this.window.width),r=Qx(t,this.window.height);e*=n,i*=r,e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:s})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},tv=s=>Math.min(1,1.001-2**(-10*s)),ic=new WeakMap,nv=class sv{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new y2;emitter=new iv;dimensions;virtualScroll;static get(t){return ic.get(t)}constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:m,virtualScroll:v,overscroll:y=!0,autoRaf:x=!1,anchors:w=!1,autoToggle:E=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:S=T,stopInertiaOnNavigate:M=!1,respectReducedMotion:C=!0,smoothKeyboard:P=!1}={}){window.lenisVersion=Kx,window.lenis||(window.lenis={}),window.lenis.version=Kx,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=tv:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:g,wheelMultiplier:_,autoResize:p,prevent:m,virtualScroll:v,overscroll:y,autoRaf:x,anchors:w,autoToggle:E,allowNestedScroll:b,naiveDimensions:S,stopInertiaOnNavigate:M,respectReducedMotion:C,smoothKeyboard:P},this.dimensions=new S2(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new D2(i,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ic.set(this.rootElement,this)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),ic.get(this.rootElement)===this&&ic.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{let e=t.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=e.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=n,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}};onPointerDown=t=>{t.button===1&&this.internalReset()};onPress=t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(w2(e[0],t.key))return;let i=this._pressedNode?.deref();if(e[0]===document.body&&i?.isConnected){e=[];for(let r=i;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let n=T2(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Jx(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:t},e)};isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let i=t.targetTouches[0]??t.changedTouches[0];if(!i)return!1;let n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}onVirtualScroll=(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:i,deltaY:n,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,_=E=>typeof g=="function"&&g?.(E)||E.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&E.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&E.hasAttribute?.("data-lenis-prevent-horizontal")||o&&E.hasAttribute?.("data-lenis-prevent-touch")||a&&E.hasAttribute?.("data-lenis-prevent-wheel")||l&&E.hasAttribute?.("data-lenis-prevent-keyboard"),p=f.find(E=>E instanceof HTMLElement&&(_(E)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(E,{deltaX:i,deltaY:n})));if(p){u&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(E=>E instanceof HTMLElement&&_(E))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(h)return;let m=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,v=!m&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!v){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let y=n;this.options.gestureOrientation==="both"?y=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(y=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:n)>0||this.animatedScroll===this.limit&&(this._adopter?y:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let x=o&&this.options.syncTouch,w=o&&r.type==="touchend";w&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...x?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=e,i.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,g=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let _=null;if(typeof f=="string"?(_=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),_||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(_=f),_){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?w.left:w.top}let p=_.getBoundingClientRect(),m=getComputedStyle(_),v=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),y=getComputedStyle(this.rootElement),x=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(x)?0:x)}}if(typeof f=="number"){if(f+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=f-this.animatedScroll;_>this.limit/2?f-=this.limit:_<-this.limit/2&&(f+=this.limit)}}else f=ev(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},i){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=tv:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(ic.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let i=getComputedStyle(t),n=["auto","overlay","scroll"].includes(i.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&t.scrollHeight>t.clientHeight,o=n&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new sv({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:i}){let n=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,u,d,f,g,_;if(n-(r.time??0)>2e3){r.time=Date.now();let b=window.getComputedStyle(t);if(r.computedStyle=b,o=["auto","overlay","scroll"].includes(b.overflowX),a=["auto","overlay","scroll"].includes(b.overflowY),h=["auto"].includes(b.overscrollBehaviorX),u=["auto"].includes(b.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;d=t.scrollWidth,f=t.scrollHeight,g=t.clientWidth,_=t.clientHeight,l=d>g,c=f>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=g,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,g=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical",m,v,y,x,w,E;if(p==="horizontal")m=Math.round(t.scrollLeft),v=d-g,y=e,x=o,w=l,E=h;else if(p==="vertical")m=Math.round(t.scrollTop),v=f-_,y=i,x=a,w=c,E=u;else return!1;return!E&&(m>=v||m<=0)?!0:(y>0?m<v:m>0)&&x&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Jx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var rv={type:"change"},Sm={type:"start"},av={type:"end"},pu=new Yr,ov=new yn,C2=Math.cos(70*xg.DEG2RAD),xi=new I,dn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mm=1e-6,mu=class extends dh{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Jr.ROTATE,MIDDLE:Jr.DOLLY,RIGHT:Jr.PAN},this.touches={ONE:jr.ROTATE,TWO:jr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new bn,this._lastTargetPosition=new I,this._quat=new bn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _l,this._sphericalDelta=new _l,this._scale=1,this._panOffset=new I,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new I,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P2.bind(this),this._onPointerDown=R2.bind(this),this._onPointerUp=I2.bind(this),this._onContextMenu=k2.bind(this),this._onMouseWheel=N2.bind(this),this._onKeyDown=U2.bind(this),this._onTouchStart=O2.bind(this),this._onTouchMove=B2.bind(this),this._onMouseDown=L2.bind(this),this._onMouseMove=F2.bind(this),this._interceptControlDown=z2.bind(this),this._interceptControlUp=H2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rv),this.update(),this.state=Ae.NONE}update(t=null){let e=this.object.position;xi.copy(e).sub(this.target),xi.applyQuaternion(this._quat),this._spherical.setFromVector3(xi),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xi.setFromSpherical(this._spherical),xi.applyQuaternion(this._quatInverse),e.copy(this.target).add(xi),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xi.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=xi.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pu.origin.copy(this.object.position),pu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pu.direction))<C2?this.object.lookAt(this.target):(ov.setFromNormalAndCoplanarPoint(this.object.up,this.target),pu.intersectPlane(ov,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mm||this._lastTargetPosition.distanceToSquared(this.target)>Mm?(this.dispatchEvent(rv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xi.setFromMatrixColumn(e,0),xi.multiplyScalar(-t),this._panOffset.add(xi)}_panUp(t,e){this.screenSpacePanning===!0?xi.setFromMatrixColumn(e,1):(xi.setFromMatrixColumn(e,0),xi.crossVectors(this.object.up,xi)),xi.multiplyScalar(t),this._panOffset.add(xi)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;xi.copy(n).sub(this.target);let r=xi.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function R2(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function P2(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function I2(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(av),this.state=Ae.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function L2(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Jr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ae.DOLLY;break;case Jr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ae.ROTATE}break;case Jr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Sm)}function F2(s){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function N2(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(s.preventDefault(),this.dispatchEvent(Sm),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(av))}function U2(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function O2(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case jr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ae.TOUCH_ROTATE;break;case jr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case jr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ae.TOUCH_DOLLY_PAN;break;case jr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Sm)}function B2(s){switch(this._trackPointer(s),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ae.NONE}}function k2(s){this.enabled!==!1&&s.preventDefault()}function z2(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function H2(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nc=class s extends Jt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ti;let i=this,n=e.color!==void 0?new At(e.color):new At(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||s.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new yn,u=new I,d=new I,f=new I,g=new jt,_=new I(0,0,-1),p=new Ie,m=new I,v=new I,y=new Ie,x=new jt,w=this.camera,E=new ai(r,o,{samples:c,type:Oi}),b=new me({name:l.name!==void 0?l.name:"unspecified",uniforms:_s.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=E.texture,b.uniforms.color.value=n,b.uniforms.textureMatrix.value=x,this.material=b,this.onBeforeRender=function(T,S,M){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(d,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(d),g.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),v.subVectors(d,_),v.reflect(u).negate(),v.add(d),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(u),w.lookAt(v),w.far=M.far,w.updateMatrixWorld(),w.projectionMatrix.copy(M.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(w.projectionMatrix),x.multiply(w.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=w.projectionMatrix;y.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14],p.multiplyScalar(2/p.dot(y)),C.elements[2]=p.x,C.elements[6]=p.y,C.elements[10]=p.z+1-a,C.elements[14]=p.w,i.visible=!1;let P=T.getRenderTarget(),U=T.xr.enabled,F=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(E),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(S,w),T.xr.enabled=U,T.shadowMap.autoUpdate=F,T.setRenderTarget(P);let z=M.viewport;z!==void 0&&T.state.viewport(z),i.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};nc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var gu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V2=new ca(-1,1,1,-1,0,1),bm=class extends Le{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},G2=new bm,Cr=class{constructor(t){this._mesh=new Jt(G2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var So=class extends Pn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_s.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sc=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},_u=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ct);this._width=i.width,this._height=i.height,e=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new So(gu),this.copyPass.material.blending=ps,this.clock=new fh}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sc!==void 0&&(o instanceof sc?i=!0:o instanceof _u&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vu=class extends Pn{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var lv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Va=class s extends Pn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(r,o,{type:Oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ai(r,o,{type:Oi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ai(r,o,{type:Oi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=lv;this.highPassUniforms=_s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=gu;this.copyUniforms=_s.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new Mi,this.fsQuad=new Cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Va.BlurDirectionX=new ct(1,0);Va.BlurDirectionY=new ct(0,1);var cv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var yu=class extends Pn{constructor(){super();let t=cv;this.uniforms=_s.clone(t.uniforms),this.material=new ch({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mu=class extends Le{constructor(t,e,i,n){super();let r=[],o=[],a=[],l=new I,c=new Kt().getNormalMatrix(t.matrixWorld),h=new jt;h.makeRotationFromEuler(i),h.setPosition(e);let u=new jt;u.copy(h).invert(),d(),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),o.length>0&&this.setAttribute("normal",new oe(o,3));function d(){let p=[],m=new I,v=new I,y=t.geometry,x=y.attributes.position,w=y.attributes.normal;if(y.index!==null){let E=y.index;for(let b=0;b<E.count;b++)m.fromBufferAttribute(x,E.getX(b)),w?(v.fromBufferAttribute(w,E.getX(b)),f(p,m,v)):f(p,m)}else for(let E=0;E<x.count;E++)m.fromBufferAttribute(x,E),w?(v.fromBufferAttribute(w,E),f(p,m,v)):f(p,m);p=g(p,l.set(1,0,0)),p=g(p,l.set(-1,0,0)),p=g(p,l.set(0,1,0)),p=g(p,l.set(0,-1,0)),p=g(p,l.set(0,0,1)),p=g(p,l.set(0,0,-1));for(let E=0;E<p.length;E++){let b=p[E];a.push(.5+b.position.x/n.x,.5+b.position.y/n.y),b.position.applyMatrix4(h),r.push(b.position.x,b.position.y,b.position.z),b.normal!==null&&o.push(b.normal.x,b.normal.y,b.normal.z)}}function f(p,m,v=null){m.applyMatrix4(t.matrixWorld),m.applyMatrix4(u),v?(v.applyNormalMatrix(c),p.push(new rc(m.clone(),v.clone()))):p.push(new rc(m.clone()))}function g(p,m){let v=[],y=.5*Math.abs(n.dot(m));for(let x=0;x<p.length;x+=3){let w=0,E,b,T,S,M=p[x+0].position.dot(m)-y,C=p[x+1].position.dot(m)-y,P=p[x+2].position.dot(m)-y,U=M>0,F=C>0,z=P>0;switch(w=(U?1:0)+(F?1:0)+(z?1:0),w){case 0:{v.push(p[x]),v.push(p[x+1]),v.push(p[x+2]);break}case 1:{if(U&&(E=p[x+1],b=p[x+2],T=_(p[x],E,m,y),S=_(p[x],b,m,y)),F){E=p[x],b=p[x+2],T=_(p[x+1],E,m,y),S=_(p[x+1],b,m,y),v.push(T),v.push(b.clone()),v.push(E.clone()),v.push(b.clone()),v.push(T.clone()),v.push(S);break}z&&(E=p[x],b=p[x+1],T=_(p[x+2],E,m,y),S=_(p[x+2],b,m,y)),v.push(E.clone()),v.push(b.clone()),v.push(T),v.push(S),v.push(T.clone()),v.push(b.clone());break}case 2:{U||(E=p[x].clone(),b=_(E,p[x+1],m,y),T=_(E,p[x+2],m,y),v.push(E),v.push(b),v.push(T)),F||(E=p[x+1].clone(),b=_(E,p[x+2],m,y),T=_(E,p[x],m,y),v.push(E),v.push(b),v.push(T)),z||(E=p[x+2].clone(),b=_(E,p[x],m,y),T=_(E,p[x+1],m,y),v.push(E),v.push(b),v.push(T));break}case 3:break}}return v}function _(p,m,v,y){let x=p.position.dot(v)-y,w=m.position.dot(v)-y,E=x/(x-w),b=new I(p.position.x+E*(m.position.x-p.position.x),p.position.y+E*(m.position.y-p.position.y),p.position.z+E*(m.position.z-p.position.z)),T=null;return p.normal!==null&&m.normal!==null&&(T=new I(p.normal.x+E*(m.normal.x-p.normal.x),p.normal.y+E*(m.normal.y-p.normal.y),p.normal.z+E*(m.normal.z-p.normal.z))),new rc(b,T)}}},rc=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}};var oc=new I;function Vn(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;oc.copy(t),oc[i]=0,oc.normalize();let c=.5*o/(o+a),h=1-oc.angleTo(s)/l;return Math.sign(oc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Su=class extends Gs{constructor(t=1,e=1,i=1,n=2,r=.1){if(n=n*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,n,n,n),n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new I,_=.5/n;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*r,h[p+1]=c.y*Math.sign(a.y)+l.y*r,h[p+2]=c.z*Math.sign(a.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/f)){case 0:g.set(1,0,0),d[m+0]=Vn(g,l,"z","y",r,i),d[m+1]=1-Vn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[m+0]=1-Vn(g,l,"z","y",r,i),d[m+1]=1-Vn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[m+0]=1-Vn(g,l,"x","z",r,t),d[m+1]=Vn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[m+0]=1-Vn(g,l,"x","z",r,t),d[m+1]=1-Vn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[m+0]=1-Vn(g,l,"x","y",r,t),d[m+1]=1-Vn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[m+0]=Vn(g,l,"x","y",r,t),d[m+1]=1-Vn(g,l,"y","x",r,e);break}}};var Ga=(s,t,e)=>s+(t-s)*e;function uv(s,{cap:t=!0}={}){let e=s.length,i=s[0].length,n=[],r=[],o=[],a=[],l=(v,y)=>s[Math.min(e-1,Math.max(0,v))][(y+i)%i],c=new I,h=new I,u=new I,d=new I,f=s.map(v=>v.reduce((y,x)=>[y[0]+x[0]/i,y[1]+x[1]/i,y[2]+x[2]/i],[0,0,0])),g=0;for(let v=0;v<e;v++)for(let y=0;y<=i;y++){let x=l(v,y);c.fromArray(l(v+1,y)).sub(h.fromArray(l(v-1,y)));let w=c.clone();c.fromArray(l(v,y+1)).sub(h.fromArray(l(v,y-1))),u.crossVectors(c,w),u.lengthSq()<1e-14&&u.fromArray(x).sub(d.fromArray(f[v])),u.normalize(),d.fromArray(x).sub(h.fromArray(f[v])),g+=Math.sign(u.dot(d)),n.push(...x),r.push(u.x,u.y,u.z),o.push(v/(e-1),y/i)}let _=g<0;if(_)for(let v=0;v<r.length;v++)r[v]=-r[v];let p=i+1;for(let v=0;v<e-1;v++)for(let y=0;y<i;y++){let x=v*p+y,w=_?[x,x+p,x+1,x+1,x+p,x+p+1]:[x,x+1,x+p,x+1,x+p+1,x+p];a.push(...w)}if(t)for(let[v,y]of[[0,-1],[e-1,1]]){let x=f[v],w=n.length/3,E=f[v===0?1:e-2];u.set(x[0]-E[0],x[1]-E[1],x[2]-E[2]).normalize(),n.push(...x),r.push(u.x,u.y,u.z),o.push(.5,.5);for(let b=0;b<=i;b++)n.push(...l(v,b)),r.push(u.x,u.y,u.z),o.push(.5,.5);for(let b=0;b<i;b++){let T=y>0===_?[w,w+2+b,w+1+b]:[w,w+1+b,w+2+b];a.push(...T)}}let m=new Le;return m.setAttribute("position",new oe(n,3)),m.setAttribute("normal",new oe(r,3)),m.setAttribute("uv",new oe(o,2)),m.setIndex(a),m}function hv(s,t,e,i,n){let r=n*n,o=r*n;return .5*(2*t+(e-s)*n+(2*s-5*t+4*e-i)*r+(3*t-s-3*e+i)*o)}function rn(s,{seg:t=56,steps:e=8,cap:i=!0,smooth:n=!0}={}){let r=[],o=s.map(c=>[c[0],c[1],c[2],c[3],c[4]??2,c[5]??0]),a=c=>o[Math.min(o.length-1,Math.max(0,c))],l=c=>{let h=[],u=2/c[4];for(let d=0;d<t;d++){let f=d/t*Math.PI*2,g=Math.cos(f),_=Math.sin(f);h.push([c[0],c[1]+Math.sign(_)*Math.abs(_)**u*c[3],c[5]+Math.sign(g)*Math.abs(g)**u*c[2]])}return h};for(let c=0;c<o.length-1;c++)for(let h=0;h<e;h++){let u=h/e;r.push(l(o[c].map((d,f)=>n&&f>0?f===2||f===3?Math.max(.001,hv(a(c-1)[f],a(c)[f],a(c+1)[f],a(c+2)[f],u)):hv(a(c-1)[f],a(c)[f],a(c+1)[f],a(c+2)[f],u):Ga(o[c][f],o[c+1][f],u))))}return r.push(l(o[o.length-1])),uv(r,{cap:i})}function pn(s,{c0:t=0,c1:e=1,axis:i="z",sign:n=1,n:r=18,sub:o=6}={}){let a=u=>2.6*(.2969*Math.sqrt(u)*.55-.02*u+.36*u*(1-u)*.9-.135*u**4)*.5+.004,l=[],c=[];for(let u=0;u<s.length-1;u++)for(let d=0;d<o;d++){let f=d/o,g=s[u],_=s[u+1];c.push({s:Ga(g.s,_.s,f),le:Ga(g.le,_.le,f),te:Ga(g.te,_.te,f),t:Ga(g.t,_.t,f),o:Ga(g.o||0,_.o||0,f)})}let h=s[s.length-1];c.push({o:0,...h});for(let u of c){let d=[],f=u.le-u.te,g=(_,p)=>{let m=u.le-f*_,v=p*Math.max(.004,a(_)*u.t)+u.o;return i==="z"?[m,v,n*u.s]:[m,u.s,v]};for(let _=0;_<=r;_++){let p=_/r;d.push(g(t+(e-t)*(t===0?p*p:p),1))}for(let _=r;_>=0;_--){let p=_/r;d.push(g(t+(e-t)*(t===0?p*p:p),-1))}l.push(d)}return uv(l)}function Ii(s,t=72){let e=[];return s.forEach(([i,n],r)=>{let o=new ct(Math.max(i,1e-4),n);if(r>0&&r<s.length-1){let a=new ct(...s[r-1]).sub(o),l=new ct(...s[r+1]).sub(o);if(Math.abs(a.angleTo(l))<Math.PI*.93){let h=Math.min(.012,a.length()*.3,l.length()*.3);e.push(o.clone().add(a.setLength(h)),o.clone().add(l.setLength(h)));return}}e.push(o)}),new ma(e,t)}function Rr(s,t,e,i=18,n=.62){let r=[];for(let o=0;o<=i;o++){let a=o/i;r.push([s*Math.pow(1-a,n),t+e*(1-Math.pow(1-a,1.25))])}return r}function fv(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function ws(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Pr(s,t,e=8){let i=new Qn(s);return i.wrapS=i.wrapT=dr,i.anisotropy=e,t&&(i.colorSpace=wi),i}function Ts(s,{cols:t=14,rows:e=8,w:i=1024,h:n=1024,rivets:r=!0,tint:o=.05}={}){let a=fv(s),[l,c]=ws(i,n),[h,u]=ws(i,n),[d,f]=ws(i,n);c.fillStyle="#c0c0c0",c.fillRect(0,0,i,n),u.fillStyle="#fff",u.fillRect(0,0,i,n),f.fillStyle="#d0d0d0",f.fillRect(0,0,i,n);let g=[0];for(;g.length<t;)g.push(g[g.length-1]+i/t*(.7+a()*.6));g.push(i);for(let x=0;x<g.length-1;x++){let w=g[x],E=Math.min(i,g[x+1]);if(E<=w)continue;let b=2+Math.floor(a()*e*.7);for(let T=0;T<b;T++){let S=n*T/b,M=n*(T+1)/b,C=Math.round(255*(1-a()*o));u.fillStyle=`rgb(${C},${C},${C})`,u.fillRect(w,S,E-w,M-S);let P=Math.round(180+a()*60);if(f.fillStyle=`rgb(${P},${P},${P})`,f.fillRect(w,S,E-w,M-S),c.strokeStyle="#303030",c.lineWidth=2.2,c.strokeRect(w,S,E-w,M-S),u.strokeStyle="rgba(20,24,30,.3)",u.lineWidth=1.4,u.strokeRect(w,S,E-w,M-S),r){c.fillStyle="#8a8a8a";for(let U=w+8;U<E-4;U+=13)c.fillRect(U,S+6,2,2),c.fillRect(U,M-8,2,2)}if(a()>.72){let U=(E-w)*.4,F=(M-S)*.28,z=w+(E-w)*.3,k=S+(M-S)*.36;c.strokeStyle="#404040",c.lineWidth=1.6,c.beginPath(),c.roundRect(z,k,U,F,5),c.stroke(),u.strokeStyle="rgba(20,24,30,.25)",u.beginPath(),u.roundRect(z,k,U,F,5),u.stroke()}}}let _=c.getImageData(0,0,i,n).data,[p,m]=ws(i,n),v=m.createImageData(i,n),y=(x,w)=>_[((w+n)%n*i+(x+i)%i)*4]/255;for(let x=0;x<n;x++)for(let w=0;w<i;w++){let E=(y(w-1,x)-y(w+1,x))*1.6,b=(y(w,x-1)-y(w,x+1))*1.6,T=1/Math.hypot(E,b,1),S=(x*i+w)*4;v.data[S]=(E*T*.5+.5)*255,v.data[S+1]=(-b*T*.5+.5)*255,v.data[S+2]=(T*.5+.5)*255,v.data[S+3]=255}return m.putImageData(v,0,0),{map:Pr(h,!0),normalMap:Pr(p),roughnessMap:Pr(d)}}function ze(s,t,e={}){return new ii({color:s,metalness:.15,roughness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,normalScale:new ct(.8,.8),...t,...e})}var hi=(s,t=.3,e={})=>new ii({color:s,metalness:1,roughness:t,...e}),ss=(s,t={})=>new $i({color:s,metalness:.1,roughness:.75,...t}),bu=(s=1182982)=>new ii({color:s,metalness:.35,roughness:.03,clearcoat:1,clearcoatRoughness:.01,transparent:!0,opacity:.72,envMapIntensity:1.9,side:ms});function Em(){let t=fv(77),[e,i]=ws(512,512);i.fillStyle="rgb(128,128,255)",i.fillRect(0,0,512,512);for(let r=0;r<1500;r++){let o=t()*6.28,a=10+t()*46,l=t()*512,c=t()*512;i.fillStyle=`rgba(${90+t()*80},${90+t()*80},235,.5)`,i.beginPath(),i.moveTo(l,c),i.lineTo(l+Math.cos(o)*a,c+Math.sin(o)*a),i.lineTo(l+Math.cos(o+.9)*a*.7,c+Math.sin(o+.9)*a*.7),i.fill()}let n=Pr(e);return n.repeat.set(2,2),new ii({color:16757575,metalness:1,roughness:.24,normalMap:n,normalScale:new ct(1.1,1.1),clearcoat:.6,clearcoatRoughness:.1})}function wm(){let[s,t]=ws(512,256);t.fillStyle="#0a1430",t.fillRect(0,0,512,256);for(let e=0;e<16;e++)for(let i=0;i<8;i++)t.fillStyle=(e+i)%2?"#12245a":"#0f1e4c",t.fillRect(e*32+1.5,i*32+1.5,29,29),t.fillStyle="rgba(200,215,255,.22)",t.fillRect(e*32+10,i*32+1,1,30),t.fillRect(e*32+21,i*32+1,1,30);return new ii({map:Pr(s,!0),metalness:.5,roughness:.28,clearcoat:1,clearcoatRoughness:.02})}function Tm(){let[s,t]=ws(256,256);for(let[e,i]of[[126,"#ff9933"],[86,"#ffffff"],[46,"#128807"]])t.fillStyle=i,t.beginPath(),t.arc(128,128,e,0,7),t.fill();return Pr(s,!0)}function Gn(s=!1){let[t,e]=ws(300,200);if(["#ff9933","#ffffff","#128807"].forEach((n,r)=>{e.fillStyle=n,s?e.fillRect(r*100,0,100,200):e.fillRect(0,r*67,300,67)}),!s){e.strokeStyle="#000080",e.lineWidth=3,e.beginPath(),e.arc(150,100,28,0,7),e.stroke();for(let n=0;n<24;n++)e.lineWidth=1.2,e.beginPath(),e.moveTo(150,100),e.lineTo(150+28*Math.cos(n*Math.PI/12),100+28*Math.sin(n*Math.PI/12)),e.stroke()}return Pr(t,!0)}function Wn(s,{color:t="#16243c",vertical:e=!1,size:i=150}={}){let n=s.length,[r,o]=e?ws(200,n*i*1.02):ws(n*i*.72+40,200);o.fillStyle=t,o.font=`800 ${i}px Arial, Helvetica, sans-serif`,o.textAlign="center",o.textBaseline="middle",e?[...s].forEach((l,c)=>o.fillText(l,100,(c+.52)*i*1.02)):o.fillText(s,r.width/2,104,r.width-20);let a=Pr(r,!0);return a.userData={aspect:r.width/r.height},a}var Eu=s=>new ii({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,roughness:.5,clearcoat:1,clearcoatRoughness:.05});var J=(s,t,e=0,i=0,n=0)=>{let r=new Jt(s,t);return r.position.set(e,i,n),r.castShadow=r.receiveShadow=!0,r},re=(s,t,e,i=.02)=>new Su(s,t,e,3,Math.min(i,s/2.1,t/2.1,e/2.1)),Li=(s,t,e,i=40)=>new Di(s,t,e,i);function Ir(s,t,e,i,n,r=0){s.updateMatrixWorld(!0);let o=new di;o.position.copy(e),o.lookAt(e.clone().add(i)),o.rotateZ(r);let a=new Mu(s,e,o.rotation,n),l=new Jt(a,Eu(t));return l.receiveShadow=!0,l.renderOrder=2,l}function dv(s,t,e=18){let i=new Lt,n=new ii({color:7301734,metalness:1,roughness:.36,side:Pe}),r=new ii({color:9071189,metalness:1,roughness:.42,side:Pe});for(let c=0;c<e;c++){let h=c/e*Math.PI*2,u=Math.PI*2/e*1.16,d=new Di(s*.78,s,t,4,6,!0,h,u),f=J(d,c%2?n:r);f.rotation.z=Math.PI/2,f.scale.setScalar(c%2?1:.982),f.rotation.y=0,i.add(f)}let o=J(new pr(s*1,.03,12,64),hi(3816770,.35),t/2,0,0);o.rotation.y=Math.PI/2,i.add(o);let a=J(new Di(s*.6,s*.93,t*1.1,48,1,!0),new $i({color:1774866,side:fi,roughness:.8}),.05,0,0);a.rotation.z=Math.PI/2,i.add(a);let l=new Jt(new ga(s*.62,40),new Mi({color:1313286}));return l.position.x=t*.45,l.rotation.y=-Math.PI/2,i.add(l),i.userData.core=l,i}function Wa(s,t,e,i,n,r){let o=new Lt;o.position.set(s,e,t);let a=hi(13225686,.22),l=ss(1381914,{roughness:.9});o.add(J(Li(.055,.055,i*.6),ss(15264751,{roughness:.4}),0,-i*.25,0)),o.add(J(Li(.035,.035,i*.9),a,0,-i*.5,0));let c=J(Li(.022,.022,i*.75),a,.17,-i*.35,0);c.rotation.z=-.5,o.add(c);for(let u of r?[-.11,.11]:[0]){let d=J(new pr(n*.7,n*.31,20,48),l,0,-i+n,u);o.add(d);let f=J(Li(n*.52,n*.52,n*.42,32),hi(11120826,.3),0,-i+n,u);f.rotation.x=Math.PI/2,o.add(f)}let h=J(re(.5,i*.42,.018),ss(14672872,{roughness:.4}),.02,-i*.16,t===0?.2:Math.sign(t)*.18);return o.add(h),o}function pv(s,t,e=1){let i=new Lt;i.position.set(s,t,0),i.scale.setScalar(e);let n=ss(1316636),r=J(re(.16,.7,.42,.04),n,-.32,.1,0);r.rotation.z=.24,i.add(r),i.add(J(new Ui(.135,28,20),new ii({color:15330543,clearcoat:1,roughness:.35}),-.14,.4,0)),i.add(J(new Ui(.128,28,20,0,Math.PI*2,.6,1.1),hi(1577738,.08),-.115,.395,0)),i.add(J(re(.26,.34,.4,.09),ss(4936768),-.16,.08,0));let o=J(re(.02,.22,.2,.005),bu(1980972),.52,.34,0);return o.rotation.z=.5,i.add(o),i.add(J(re(.4,.2,.5,.05),n,.55,.12,0)),i}function W2(){let s=new Lt,t=7307152,e=Ts(11,{cols:20,rows:8}),i=Ts(23,{cols:9,rows:9}),n=ze(t,e),r=ze(t,i),o=ze(3423045,{},{roughness:.45}),a=J(rn([[5.35,0,.33,.34],[4.6,.03,.47,.5],[3.7,.06,.55,.62,2.1],[2.7,.06,.6,.7,2.2],[1.5,.03,.72,.74,2.5],[.2,0,.88,.74,2.8],[-1.6,0,.92,.74,2.7],[-3.4,0,.8,.7,2.4],[-4.8,0,.63,.61,2.1],[-5.7,0,.54,.54,2]]),n);s.add(a),s.add(J(rn([[6.62,-.05,.012,.012],[6.45,-.045,.07,.07],[6.1,-.03,.17,.175],[5.7,-.015,.265,.27],[5.365,0,.332,.342]]),o));let l=J(Li(.008,.02,.9),hi(14015200,.2),7,-.05,0);l.rotation.z=-Math.PI/2,s.add(l),s.add(pv(3.55,.42)),s.add(J(rn([[4.72,.42,.03,.03],[4.35,.5,.26,.22],[3.85,.56,.37,.42],[3.3,.56,.39,.5],[2.75,.55,.35,.42],[2.25,.53,.27,.3]],{cap:!1}),bu()));let c=J(new pr(.4,.028,12,48,Math.PI),o,3.92,.52,0);c.rotation.y=Math.PI/2,c.scale.set(.95,1.13,1),s.add(c),s.add(J(rn([[2.4,.5,.26,.3],[1.6,.48,.27,.34],[.2,.44,.24,.34],[-1.6,.42,.18,.3],[-3.2,.4,.1,.22]]),n));for(let g of[1,-1]){s.add(J(rn([[2.05,-.13,.255,.43,3.4,g*.92],[1.4,-.12,.27,.45,3.4,g*.93],[.2,-.1,.27,.46,3.2,g*.86],[-1.4,-.08,.2,.42,2.8,g*.74],[-2.8,-.05,.08,.3,2.4,g*.62]],{cap:!1}),n)),s.add(J(rn([[2.06,-.13,.215,.39,3.4,g*.92],[1.5,-.12,.2,.36,3.2,g*.9]],{smooth:!1}),new $i({color:461068,roughness:.9,side:Pe})));let _=J(re(.7,.78,.02,.008),o,2.05,-.12,g*.655);s.add(_);let m=[{s:.62,le:1.95,te:-4.92,t:.3,o:.1},{s:1.95,le:.36,te:-4.84,t:.2,o:.07},{s:3.95,le:-3.48,te:-4.7,t:.055,o:.01},{s:4.1,le:-3.95,te:-4.69,t:.035,o:.01}].map(b=>({...b,te:b.te+.72})),v=J(pn(m,{sign:g,n:22}),r);s.add(v);let y=(b,T)=>[b,T].map(([S,M])=>({s:S,le:-4.18+(S-.6)*.045,te:-4.92+(S-.6)*.065,t:M,o:.09-S*.02}));s.add(J(pn(y([.72,.11],[2.18,.075]),{sign:g}),r),J(pn(y([2.22,.075],[3.82,.045]),{sign:g}),r));let x=J(rn([[-3.1,0,.02,.02],[-3.3,0,.05,.05],[-4.7,0,.05,.05],[-4.9,0,.03,.03]]),o,0,.01,g*4.13);s.add(x);for(let[b,T]of[[1.75,-1.7],[2.75,-2.9]])s.add(J(rn([[T+1,-.12,.012,.05],[T+.7,-.13,.045,.14],[T-.7,-.13,.045,.14],[T-1,-.1,.012,.06]]),n,0,.05,g*b));let w=J(rn([[.95,0,.01,.01],[.6,0,.13,.13],[0,0,.225,.225],[-1.6,0,.225,.225],[-2.3,0,.13,.13],[-2.75,0,.01,.01]]),ze(t,{}),-.9,-.44,g*1.75);s.add(w),s.add(Ir(v,Tm(),new I(-2.5,.16,g*2.15),new I(0,1,0),new I(.85,.85,.5))),s.add(J(re(1.1,.02,.36,.008),n,-3.35,.555,g*.38));let E=new Jt(new Ui(.035,16,12),new Mi({color:new At(g>0?1638246:16722463).multiplyScalar(5)}));E.position.set(-3.55,.05,g*4.12),s.add(E),s.add(J(re(.16,.012,.5,.004),o,.9,.62,g*.45))}let u=J(pn([{s:.45,le:-1.35,te:-5.3,t:.24},{s:.95,le:-2.2,te:-5.42,t:.19},{s:2.75,le:-4.35,te:-5.98,t:.09},{s:2.86,le:-4.62,te:-6.02,t:.06}].map(g=>({...g,te:g.te+.62})),{axis:"y"}),r);s.add(u),s.add(J(pn([{s:.98,le:-4.83,te:-5.43,t:.1},{s:2.6,le:-5.32,te:-5.94,t:.05}],{axis:"y"}),r));for(let g of[1,-1]){s.add(Ir(u,Gn(!0),new I(-4.1,1.75,g*.06),new I(0,0,g),new I(.7,.45,.4))),s.add(Ir(a,Tm(),new I(-3.7,.12,g*.75),new I(0,0,g),new I(.5,.5,.5)));let _=Wn("TEJAS");s.add(Ir(a,_,new I(3.55,-.12,g*.58),new I(0,0,g),new I(.95,.27,.5)))}let d=dv(.5,.95);d.position.x=-6.12,s.add(d);let f=new Lt;return f.add(Wa(3,0,-.55,1.2,.24,!0),Wa(-1.75,1.05,-.45,1.3,.33),Wa(-1.75,-1.05,-.45,1.3,.33)),s.add(f),{group:s,legs:f,ground:1.75,fly:2.1,plumes:[{x:-6.6,y:0,z:0,r:.42}],core:[d.userData.core],nose:6.7,length:13.2,kind:"jet"}}function X2(){let s=new Lt,t=5857900,e=ze(t,Ts(41,{cols:13,rows:6,tint:.09}),{metalness:.45,roughness:.48,clearcoatRoughness:.09}),i=ze(t,Ts(47,{cols:7,rows:7,tint:.09}),{metalness:.45,roughness:.48,clearcoatRoughness:.09}),n=ze(2304046,{});s.add(J(rn([[8.1,-.08,.015,.01,1.5],[7.4,-.06,.28,.17,1.45],[6.2,0,.62,.4,1.45],[4.9,.05,.88,.58,1.5],[3.4,.05,1.2,.7,1.7],[1.8,.02,1.62,.72,2.3],[-.6,0,1.75,.7,2.8],[-3.2,0,1.6,.64,2.9],[-5.6,0,1.38,.53,2.9],[-6.7,0,1.22,.44,2.9]],{steps:10}),e)),s.add(pv(5,.5)),s.add(J(rn([[6.5,.38,.03,.03],[6,.5,.29,.24],[5.3,.58,.42,.46],[4.6,.58,.43,.52],[3.8,.56,.36,.38],[3.1,.52,.2,.24]],{cap:!1}),bu(2759174))),s.add(J(rn([[3.7,.5,.3,.3],[2,.46,.52,.42],[-1,.4,.62,.42],[-5,.2,.5,.36]]),e));let r=[],o=[];for(let l of[1,-1]){s.add(J(rn([[3.55,-.12,.33,.42,3.2,l*1.34],[2.9,-.12,.38,.47,3.2,l*1.4],[1.2,-.08,.36,.5,3,l*1.4],[-1.6,-.05,.2,.42,2.6,l*1.4]],{cap:!1}),e)),s.add(J(rn([[3.56,-.12,.285,.375,3.2,l*1.34],[2.9,-.12,.25,.33,3,l*1.32]],{smooth:!1}),new $i({color:329224,roughness:.95,side:Pe})));let c=[{s:1.35,le:1.7,te:-4.2,t:.3},{s:5.3,le:-2.25,te:-3.25,t:.05},{s:5.55,le:-2.75,te:-3.2,t:.03}];s.add(J(pn(c.map(f=>({...f,te:f.te+(f.le-f.te)*.2})),{sign:l,n:22}),i)),s.add(J(pn([{s:1.5,le:-3.06,te:-4.17,t:.07},{s:3.3,le:-3,te:-3.73,t:.05}],{sign:l}),i),J(pn([{s:3.34,le:-3,te:-3.72,t:.05},{s:5.2,le:-2.98,te:-3.27,t:.03}],{sign:l}),i)),s.add(J(pn([{s:1.35,le:-4.7,te:-7.35,t:.14},{s:3.55,le:-6.9,te:-7.9,t:.04},{s:3.7,le:-7.2,te:-7.85,t:.03}],{sign:l}),i));let h=new Lt;h.position.set(0,.42,l*1.15),h.rotation.x=l*.46,h.add(J(pn([{s:0,le:-2.9,te:-6,t:.2},{s:2.15,le:-4.9,te:-6.35,t:.06},{s:2.3,le:-5.2,te:-6.35,t:.04}],{axis:"y"}),i)),s.add(h);let u=J(re(.55,.34,.012,.004),new ii({map:Gn(!0),clearcoat:1}),-5.25,1.2,l*.075);h.add(u);let d=dv(.52,1);d.position.set(-7,0,l*.66),s.add(d),o.push(d.userData.core),r.push({x:-7.5,y:0,z:l*.66,r:.43}),s.add(J(re(2.6,.02,.42,.006),e,.5,-.71,l*.42))}s.add(J(new ah(.16),hi(12159548,.12),6.3,-.42,0));let a=new Lt;return a.add(Wa(4.7,0,-.45,1.35,.27,!0),Wa(-1.9,1.5,-.4,1.4,.38),Wa(-1.9,-1.5,-.4,1.4,.38)),s.add(a),{group:s,legs:a,ground:1.8,fly:2.2,plumes:r,core:o,nose:8.1,length:17.6,kind:"jet"}}function rs(s,t,e,i,n,r){let o=new Di(t+.004,t+.004,i,24,1,!0,n-r/2,r),a=new Jt(o,Eu(s));return a.position.y=e,a.renderOrder=2,a}function Lr(s,t,e=7037788){let i=[];for(let n=0;n<=16;n++){let r=n/16;i.push(new ct(s*(.38+.62*Math.sqrt(r)),-t*r))}return J(new ma(i,48),new ii({color:e,metalness:1,roughness:.32,side:Pe}))}function Ei(s,t,e,i={}){let n=Ts(e,{cols:12,rows:10,tint:.035});return J(Ii(s),ze(t,n,{metalness:.05,normalScale:new ct(.5,.5),...i}))}function he(s,t,e,i=1909548){return J(Ii([[s-.02,t-e/2],[s+.018,t-e/2],[s+.018,t+e/2],[s-.02,t+e/2]]),ze(i,{}))}function Y2(s,t,e,i=20){let n=new Lt,r=hi(11186876,.35),o=e-t;for(let a=0;a<i;a++)for(let l of[1,-1]){let c=a/i*Math.PI*2,h=c+l*Math.PI/i,u=new I(Math.cos(c)*s,t,Math.sin(c)*s),d=new I(Math.cos(h)*s,e,Math.sin(h)*s),f=J(Li(.022,.022,u.distanceTo(d),8),r);f.position.copy(u).lerp(d,.5),f.quaternion.setFromUnitVectors(new I(0,1,0),d.sub(u).normalize()),n.add(f)}return n}function Am(s,t,e,i){let n=J(re(.1,i-e,.16,.03),ze(14278115,{}),Math.cos(t)*(s+.03),(e+i)/2,Math.sin(t)*(s+.03));return n.rotation.y=-t,n}function Au(s,t,e,i={}){let n=9.6/t,r=new Lt;return s.scale.setScalar(n),r.add(s),{group:r,ground:.55,fly:.55,plumes:e.map(o=>({x:o.x*n,y:o.y*n,z:o.z*n,r:o.r*n})),core:[],length:9.6,kind:"rocket",...i}}function q2(){let s=new Lt,t=15330286,e=1.4;s.add(Ei([[e,1.6],[e,21.2]],12166282,3),he(e,1.6,.3),he(e,8,.12),he(e,14.4,.12),he(e,21.2,.3)),s.add(Y2(e-.05,21.35,22.9)),s.add(Ei([[e*.8,21.3],[e*.8,23]],2764341,5)),s.add(Ei([[e,22.9],[e,33]],t,7),he(e,23,.2),he(e,33,.2)),s.add(Ei([[e,33.1],[1.6,34.6],[1.6,39.4],...Rr(1.6,39.5,4.8)],t,9),he(1.6,34.7,.12));let i=Lr(1.15,1.7);i.position.y=1.6,s.add(i);let n=[{x:0,y:0,z:0,r:1}];for(let r=0;r<6;r++){let o=r*Math.PI/3+.26,a=Math.cos(o)*1.95,l=Math.sin(o)*1.95,c=new Lt;c.position.set(a,0,l),c.add(Ei([[.5,1.1],[.5,12.6],...Rr(.5,12.65,1.9)],t,20+r),he(.5,1.2,.2),he(.5,6.8,.1));let h=Lr(.42,1);h.position.y=1.1,c.add(h);for(let u of[2,11.6]){let d=J(re(.5,.18,.2,.03),hi(10134446,.3),-Math.cos(o)*.55,u,-Math.sin(o)*.55);d.rotation.y=-o,c.add(d)}s.add(c),n.push({x:a,y:.1,z:l,r:.38})}for(let r of[.5,3.6])s.add(Am(e,r,2,21),Am(e,r,23.2,32.8));for(let r of[.35,.35+Math.PI])s.add(rs(Gn(),1.6,38,1.5,r,1.4),rs(Wn("ISRO",{vertical:!0}),e,28.2,6.2,r,1.05),rs(Wn("PSLV",{vertical:!0,color:"#26221e"}),e,17.6,4.8,r,.95));return Au(s,44.4,n)}function Z2(){let s=new Lt,t=15527665,e=2;s.add(Ei([[e,1.4],[e,22.8]],9333581,13),he(e,1.5,.3),he(e,12,.14),he(e,22.8,.3)),s.add(Ei([[e,22.9],[e,31]],t,15),he(e,24.2,.12)),s.add(Ei([[e,31],[2.5,32.4],[2.5,38.2],...Rr(2.5,38.3,5.1)],t,17),he(2.5,32.5,.14));let i=[];for(let n of[1,-1]){let r=Lr(.72,1.6);r.position.set(0,1.5,n*.85),s.add(r),i.push({x:0,y:0,z:n*.85,r:.55});let o=new Lt;o.position.x=n*3.75,o.add(Ei([[1.6,1.8],[1.6,21.4],...Rr(1.6,21.5,3.9)],t,60+n),he(1.6,1.9,.3),he(1.6,8.6,.12),he(1.6,15.2,.12),he(1.6,21.4,.16));let a=Lr(1.45,1.9);a.position.y=1.8,o.add(a),i.push({x:n*3.75,y:0,z:0,r:1.2});for(let l of[3.4,20.2])o.add(J(re(.75,.34,.5,.06),hi(10134446,.3),-n*1.85,l,0));for(let l of[Math.PI/2-1.57,Math.PI/2+1.57])o.add(rs(Wn("ISRO",{vertical:!0}),1.6,12.2,7.2,l,1.05));o.add(Am(1.6,n>0?.6:2.5,2.4,21)),s.add(o)}for(let n of[0,Math.PI])s.add(rs(Gn(),2.5,37,1.9,n,1.2),rs(Wn("LVM3",{vertical:!0}),e,27.4,5.4,n,.95));return Au(s,43.4,i)}function $2(){let s=new Lt,t=2040876;s.add(Ei([[.65,1.1],[.65,11.4]],t,31,{roughness:.4}),he(.65,1.2,.2,16750899),he(.65,6.1,.08,16750899),he(.65,11.4,.16,16750899)),s.add(Ei([[.65,11.5],[.65,14.6]],t,33,{roughness:.4}),Ei([[.65,14.65],[.72,15],[.72,16],...Rr(.72,16.02,2)],15330286,35),he(.65,14.6,.1,16750899));let e=[];for(let i=0;i<7;i++){let n=i*Math.PI/3,r=i===6?0:.42,o=Lr(.16,.5,10782314);o.position.set(Math.cos(n)*r,1.1,Math.sin(n)*r),s.add(o),e.push({x:Math.cos(n)*r,y:.6,z:Math.sin(n)*r,r:.14})}for(let i=0;i<4;i++){let n=J(pn([{s:.6,le:.9,te:0,t:.1},{s:1.15,le:.35,te:0,t:.05}],{}),ze(16750899,{})),r=new Lt;n.rotation.z=Math.PI/2,r.add(n),r.position.y=1.2,r.rotation.y=i*Math.PI/2+.6,s.add(r)}for(let i of[.35,.35+Math.PI])s.add(rs(Wn("AGNIBAAN",{vertical:!0,color:"#f4f6f8"}),.65,8.6,4.8,i,.95),rs(Gn(),.65,13,.75,i,1.4));return Au(s,18,e)}function K2(){let s=new Lt,t=15198700;s.add(Ei([[.85,1.4],[.85,11.6]],2237997,51,{roughness:.36}),he(.85,1.5,.24,12729130),he(.85,11.6,.2,12729130)),s.add(Ei([[.85,11.7],[.85,16.4]],t,53),he(.85,16.4,.14,12729130),Ei([[.85,16.5],[.85,18.4]],2237997,55),Ei([[.85,18.45],[.98,19],[.98,20.8],...Rr(.98,20.85,3)],t,57));let e=Lr(.62,1.2);e.position.y=1.4,s.add(e);for(let i=0;i<4;i++){let n=new Lt,r=J(pn([{s:.8,le:1.6,te:0,t:.14},{s:1.7,le:.6,te:.05,t:.06}],{}),ze(12729130,{}));r.rotation.z=Math.PI/2,n.add(r),n.position.y=1.5,n.rotation.y=i*Math.PI/2+.6,s.add(n)}for(let i of[.35,.35+Math.PI])s.add(rs(Wn("VIKRAM",{vertical:!0,color:"#f4f6f8"}),.85,7.3,5.8,i,.95),rs(Gn(),.85,14.4,.95,i,1.3),rs(Wn("SKYROOT"),.98,19.9,.5,i,1.6));return Au(s,24,[{x:0,y:.2,z:0,r:.55}])}function J2(){let s=new Lt,t=Em(),e=hi(13028564,.25),i=wm(),n=J(re(3,1.7,3,.07),t,0,.2,0);s.add(n),s.add(J(re(3.12,.09,3.12,.02),e,0,1.08,0),J(re(3.12,.09,3.12,.02),e,0,-.68,0));for(let[h,u,d]of[[1.53,0,Math.PI/2],[-1.53,0,-Math.PI/2],[0,-1.53,Math.PI]]){let f=J(new Ai(2.6,1.4),i,h,.22,u);f.rotation.y=d,s.add(f)}let r=J(re(1.5,.05,2.5,.015),ss(12173256,{roughness:.4,metalness:.7}),0,-1.12,2.62);r.rotation.x=.46,s.add(r);for(let h=-5;h<=5;h++){let u=J(re(1.4,.035,.03,.008),e,0,-1.1-h*.2*Math.sin(.46),2.62+h*.2*Math.cos(.46));s.add(u)}for(let h=0;h<4;h++){let u=new Lt;u.rotation.y=h*Math.PI/2+Math.PI/4;let d=(_,p,m)=>{let v=new I(..._),y=new I(...p),x=J(Li(m,m,v.distanceTo(y),20),e);x.position.copy(v).lerp(y,.5),x.quaternion.setFromUnitVectors(new I(0,1,0),y.sub(v).normalize()),u.add(x)};d([1.95,.7,0],[3.05,-1.72,0],.085),d([1.7,-.6,.45],[2.8,-1.2,0],.045),d([1.7,-.6,-.45],[2.8,-1.2,0],.045),d([2.45,-.4,0],[3.05,-1.72,0],.055),u.add(J(Ii([[.05,.12],[.2,.08],[.42,0],[.42,-.07],[.05,-.07]]),hi(11570511,.35),3.05,-1.8,0)),s.add(u);let f=Lr(.3,.55,8022620),g=h*Math.PI/2+Math.PI/4;f.position.set(Math.cos(g)*.9,-.72,Math.sin(g)*.9),s.add(f)}let o=J(Ii([[.02,0],[.25,.03],[.45,.12],[.47,.12],[.26,0],[.02,-.03]]),ss(15790837,{roughness:.35}),-.9,1.6,-.8);o.rotation.z=.5,s.add(o,J(Li(.03,.03,.5,12),e,-.9,1.35,-.8)),s.add(J(re(.5,.35,.4,.03),ss(1777446),.9,1.3,.7),J(Li(.12,.14,.24,24),hi(2106411,.2),.9,1.56,.7));let a=J(new Ai(.9,.6),new ii({map:Gn(),clearcoat:1}),.85,.55,1.512);s.add(a);let l=new Lt;l.position.set(.1,-1.36,5),l.add(J(re(.9,.3,.66,.03),t));let c=J(re(.9,.04,.9,.01),i,0,.42,-.3);c.rotation.x=1,l.add(c);for(let h of[1,-1]){for(let d of[-.42,0,.42]){let f=J(Li(.16,.16,.12,28),hi(9476517,.4),d,-.32,h*.45);f.rotation.x=Math.PI/2,l.add(f)}let u=J(re(.92,.05,.05,.015),e,0,-.16,h*.4);l.add(u)}return s.add(l),{group:s,ground:1.88,fly:2.6,plumes:[0,1,2,3].map(h=>({x:Math.cos(h*Math.PI/2+Math.PI/4)*.9,y:-1.25,z:Math.sin(h*Math.PI/2+Math.PI/4)*.9,r:.2})),core:[],length:8,kind:"lander"}}function j2(){let s=new Lt,t=ze(15131871,Ts(71,{cols:7,rows:14,tint:.07}),{roughness:.6}),e=new Lt;s.add(e),e.add(J(Ii([[1.75,-1.15],[1.78,-.98],[1.62,-.4],[.86,1.7],[.8,1.78]]),t)),e.add(J(Ii([[.8,1.78],[.8,2.02],[.72,2.1],[.02,2.12]]),ze(2764599,{}))),e.add(J(Ii([[.01,-1.62],[.7,-1.55],[1.3,-1.38],[1.68,-1.2],[1.76,-1.13]]),new ii({color:3482907,roughness:.62,metalness:.1,clearcoat:.25,clearcoatRoughness:.4}))),e.add(he(1.77,-1.06,.1,9080728));let i=(l,c)=>{let h=(c+.4)/2.1,u=1.62+(.86-1.62)*h;return[Math.cos(l)*u,c,Math.sin(l)*u]},n=Math.atan2(.76,2.1);for(let l of[.95,2.1,4.2]){let c=new Lt;c.position.set(...i(l,.45)),c.rotation.order="YXZ",c.rotation.y=-l;let h=new Lt;h.rotation.z=n,c.add(h);let u=J(new pr(.2,.04,16,48),hi(12041928,.25));u.rotation.y=Math.PI/2,h.add(u);let d=J(new ga(.18,40),new ii({color:329484,metalness:.4,roughness:.02,clearcoat:1}),.015,0,0);d.rotation.y=Math.PI/2,h.add(d),s.children[0].add(c)}let r=new Lt;r.position.set(...i(2.95,.2)),r.rotation.order="YXZ",r.rotation.y=-2.95;let o=new Lt;o.rotation.z=n,r.add(o),o.add(J(re(.05,.95,.72,.022),ze(15131871,{}),.02,0,0),J(re(.04,.05,.3,.012),hi(13225686,.2),.07,.05,0)),e.add(r);for(let l=0;l<6;l++){let c=l*Math.PI/3+.2,h=J(Li(.07,.04,.12,20),hi(5589828,.4),...i(c,-.55));h.rotation.z=-Math.PI/2,h.rotation.order="YXZ",h.rotation.y=-c,e.add(h)}let a=(l,c,h,u,d)=>{let f=p=>1.62+-.7600000000000001*((p+.4)/2.1)+.012,g=new Di(f(c+h/2),f(c-h/2),h,24,1,!0,u-d/2,d),_=new Jt(g,Eu(l));_.position.y=c,_.renderOrder=2,e.add(_)};for(let l of[.45,.45+Math.PI])a(Gn(),.95,.42,l,.6),a(Wn("GAGANYAAN"),-.12,.27,l,1.15);return s.scale.setScalar(1.5),{group:s,ground:2.45,fly:3.3,plumes:[],core:[],length:11,kind:"capsule"}}function Q2(){let s=new Lt,t=Em(),e=wm(),i=hi(13028564,.25);s.add(J(re(1.7,2.3,1.7,.05),t),J(re(1.78,.08,1.78,.02),i,0,1.17,0),J(re(1.78,.08,1.78,.02),i,0,-1.17,0));for(let a of[1,-1]){let l=J(Li(.05,.05,.9,16),i,0,0,a*1.25);l.rotation.x=Math.PI/2,s.add(l);for(let c=0;c<3;c++){let h=new Lt;h.position.set(0,0,a*(2.5+c*1.82)),h.rotation.z=.35;let u=J(new Ai(1.72,1.9),e,.032,0,0);u.rotation.y=Math.PI/2,h.add(u,J(re(.05,2,1.76,.015),i)),s.add(h)}}s.add(J(Ii([[.42,-1.2],[.5,-1.3],[.5,-2.1],[.45,-2.12],[.45,-1.4],[.02,-1.35]]),ss(1382430,{side:Pe})));let n=J(new Ui(.62,40,20,0,6.29,0,.75),hi(1713216,.03,{clearcoat:1}),0,-1.35,0);n.rotation.x=Math.PI,n.position.y=-1.3,s.add(n);let r=J(Ii([[.02,0],[.4,.06],[.75,.24],[.78,.24],[.42,.02],[.02,-.04]]),ze(15725044,{}),.7,1.75,.4);r.rotation.z=-.5,s.add(r,J(Li(.04,.04,.6,14),i,.65,1.45,.4));let o=J(new Ai(.8,.53),new ii({map:Gn(),clearcoat:1}),.861,.55,0);return o.rotation.y=Math.PI/2,s.add(o),{group:s,ground:3,fly:3.4,plumes:[],core:[],length:13,kind:"satellite"}}function wu(s,t,e,i,n=4,r=Math.PI/4){for(let o=0;o<n;o++){let a=new Lt,l=J(pn(t,{n:20}),i);l.rotation.z=Math.PI/2,a.add(l),a.position.y=e,a.rotation.y=r+o*Math.PI*2/n,s.add(a)}}function mv(s,t,e,i){let n=Lr(e,i);n.rotation.z=-Math.PI/2,n.position.x=t,s.add(n);let r=new Jt(new ga(e*.72,40),new Mi({color:1313286}));return r.position.x=t-i*.35,r.rotation.y=-Math.PI/2,s.add(r),r}var Tu=()=>new $i({color:329224,roughness:.95,side:Pe});function tA(){let s=new Lt,t=new Lt,e=.44;t.rotation.z=-Math.PI/2,s.add(t),t.updateMatrixWorld(!0);let i=15001579,n=ze(2106926,{}),r=ze(12173513,Ts(83,{cols:4,rows:4})),o=Ei([[.37,-5.42],[e,-5.05],[e,2.5],[.415,3.9],[.35,4.86],[.335,4.9],[.318,4.86],[.3,4.1]],i,81);t.add(o),t.add(J(new Di(.312,.29,.75,56,1,!0),Tu(),0,4.42,0),J(Ii([[.01,4.06],[.3,4.06]]),Tu())),t.add(J(Ii([[.23,4.06],[.225,4.66],[.2,4.9],[.105,5.4],[.012,5.86],[.001,5.87]]),n));for(let u=0;u<4;u++){let d=u*Math.PI/2,f=J(re(.11,.5,.018,.006),n,Math.cos(d)*.262,4.4,Math.sin(d)*.262);f.rotation.y=-d,t.add(f)}t.add(he(e,2.5,.05),he(e,.35,.05),he(e,2.05,.16,16750899),he(e,-2.75,.05),he(e,-3.5,.16,1214471),he(e,-5.02,.12)),wu(t,[{s:.4,le:2.25,te:0,t:.13},{s:1.06,le:.95,te:.06,t:.05},{s:1.1,le:.84,te:.08,t:.03}],-2.4,r),wu(t,[{s:.4,le:.92,te:0,t:.1},{s:.98,le:.42,te:.02,t:.04}],-5,r);for(let u of[Math.PI/4,-Math.PI*.75])for(let d of[-.09,.09]){let f=J(re(.03,2.1,.035,.01),n,Math.cos(u+d)*(e+.008),1.3,Math.sin(u+d)*(e+.008));f.rotation.y=-u-d,t.add(f)}for(let u of[1,-1])s.add(Ir(o,Wn("BRAHMOS"),new I(1.2,.03,u*e),new I(0,0,u),new I(1.55,.36,.5))),s.add(Ir(o,Gn(),new I(3,.03,u*.43),new I(0,0,u),new I(.54,.36,.5)));let a=mv(s,-5.35,.33,.42),l=new Lt,c=ze(2898501,{},{metalness:.4}),h=1.75;for(let u of[1.9,-3.5]){let d=J(new pr(e+.06,.05,14,48,Math.PI*.8),ss(1316635,{roughness:.9}),u,h,0);d.rotation.set(Math.PI*1.1,Math.PI/2,0,"YXZ"),d.scale.z=3,l.add(d);for(let f of[1,-1]){let g=J(re(.14,h-.38,.14,.03),c,u,(h-.38)/2,f*.42);g.rotation.x=f*-.12,l.add(g)}l.add(J(re(.3,.14,.95,.03),c,u,h-.58,0),J(re(.34,.1,1.7,.03),c,u,.05,0))}return l.add(J(re(5.4,.1,.16,.03),c,-.8,.06,0)),{group:s,stand:l,ground:h,fly:2.15,plumes:[{x:-5.7,y:0,z:0,r:.3}],core:[a],nose:5.87,length:8.6,kind:"missile",sea:!0,view:[.86,.13,.8],look:1.6,verbs:["Back to stand","Sea skim"]}}function eA(){let i=new Lt,n=new Lt;n.rotation.z=-Math.PI/2,i.add(n),n.updateMatrixWorld(!0);let r=ze(15132906,{}),o=ze(2106926,{}),a=ze(13028563,Ts(93,{cols:3,rows:3})),l=Ei([[.23,-4.3],[.27,-4.1],[.27,2.55]],15132906,91);n.add(l),n.add(J(Ii([[.27,2.56],...Rr(.27,2.6,1.9,18,.9)]),ze(3817544,{},{roughness:.4}))),n.add(he(.27,2.55,.05),he(.27,1.25,.1,16750899),he(.27,.62,.04),he(.27,-2.7,.04),he(.27,-4.08,.1));for(let p=0;p<4;p++){let m=p*Math.PI/2,v=new Lt;v.position.set(Math.cos(m)*.345,0,Math.sin(m)*.345),v.add(J(Ii([[.02,-3.35],[.1,-2.75],[.112,-2.5],[.112,.2],[.1,.4],[.088,.4],[.08,.1]],36),r),J(new Di(.086,.08,.34,32,1,!0),Tu(),0,.22,0),J(Ii([[.001,.06],[.082,.06]],32),Tu())),v.add(J(Ii([[.05,.06],[.045,.36],[.001,.56]],28),o)),n.add(v)}wu(n,[{s:.24,le:1.2,te:0,t:.1},{s:.92,le:.42,te:.1,t:.04},{s:.95,le:.36,te:.12,t:.03}],-1.15,a),wu(n,[{s:.24,le:.95,te:0,t:.09},{s:.82,le:.45,te:0,t:.035}],-4.1,a);for(let p of[1,-1])i.add(Ir(l,Wn("AKASH"),new I(1.88,.02,p*.27),new I(0,0,p),new I(.78,.23,.3))),i.add(Ir(l,Gn(),new I(.93,.02,p*.27),new I(0,0,p),new I(.3,.2,.3)));let c=mv(i,-4.25,.2,.3),h=new Lt,u=new Lt,d=ze(4870712,Ts(97,{cols:6,rows:5}),{roughness:.6,clearcoatRoughness:.25}),f=hi(9278878,.35),g=3.55;u.position.y=g,u.rotation.z=.66,h.add(u);for(let p of[-1.5,0,1.5]){u.add(J(re(7.4,.2,.2,.03),d,-.5,-.68,p));for(let m of[1,-3.75])u.add(J(re(.3,.34,.1,.02),f,m,-.43,p));if(p){let m=i.clone();m.position.z=p,m.traverse(v=>{v.material===c.material&&(v.material=c.material.clone())}),u.add(m)}}for(let p of[1.9,-1,-3.4])u.add(J(re(.24,.2,3.5,.03),d,p,-.86,0));for(let p of[1,-1]){let m=J(re(.7,1.75,.22,.05),d,-.35,1.55,p*.95);h.add(m);let v=new I(.9,.75,p*.5),y=new I(1.9,-.9,p*.5).applyAxisAngle(new I(0,0,1),.66).add(new I(0,g,0)),x=y.clone().sub(v);for(let[w,E,b]of[[.1,.55,d],[.06,1,f]]){let T=J(Li(w,w,x.length()*E,24),b);T.position.copy(v).addScaledVector(x,E/2),T.quaternion.setFromUnitVectors(new I(0,1,0),x.clone().normalize()),h.add(T)}}let _=J(Li(.16,.16,2.3,28),f,-.35,2.3,0);_.rotation.x=Math.PI/2,h.add(_),h.add(J(Ii([[.01,.42],[1.45,.42],[1.45,.72],[.01,.72]]),d),J(re(4.4,.34,3,.06),d,-.2,.27,0));for(let p of[-2.1,1.7])for(let m of[1,-1])h.add(J(re(.2,.2,1.1,.03),d,p,.28,m*1.9),J(Li(.08,.08,.5,20),f,p,.28,m*2.35),J(Li(.3,.34,.07,28),f,p,.035,m*2.35));return{group:i,stand:h,ground:g,fly:g,plumes:[{x:-4.5,y:0,z:0,r:.22}],core:[c],nose:4.5,length:11,kind:"missile",pitch:.66,view:[.5,.05,1],look:3.1,verbs:["Reload","Launch"]}}var Dm={tejas:W2,amca:X2,brahmos:tA,akash:eA,pslv:q2,lvm3:Z2,agnibaan:$2,vikram1:K2,lander:J2,capsule:j2,satellite:Q2};var bv=cc(gv(),1),Ev=cc(_v(),1),wv=cc(xv(),1),Tv=cc(vv(),1),Eo="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}",Xn=(s,t,e)=>new I(s,t,e),yv={runway:{sun:Xn(-.8,.085,-.4),zenith:[.018,.045,.15],horizon:[.62,.2,.075],glow:[1.5,.52,.15],clouds:1,stars:.25,hills:1,disc:1,key:[16754008,3.6],fill:[12177663,1.7],env:1,exposure:.92,wet:1},pad:{sun:Xn(.6,.02,-.8),zenith:[.012,.024,.075],horizon:[.34,.12,.09],glow:[1,.36,.13],clouds:.75,stars:.9,hills:1,disc:0,key:[16773338,3],keyAt:Xn(9,13,12),fill:[8825087,1.1],env:.8,exposure:.98,wet:1},moon:{sun:Xn(.78,.36,.4),zenith:[0,0,0],horizon:[0,0,0],glow:[0,0,0],clouds:0,stars:1,hills:0,disc:0,key:[16775920,5.2],fill:[14213876,.9],env:1.15,exposure:.92,wet:0},orbit:{sun:Xn(.62,.5,.6),zenith:[0,0,0],horizon:[0,0,0],glow:[0,0,0],clouds:0,stars:1,hills:0,disc:0,key:[16775404,2.5],fill:[8237311,.9],fillAt:Xn(4,-8,9),env:.95,exposure:.88,wet:0}},iA={jet:"runway",missile:"runway",rocket:"pad",lander:"moon",capsule:"orbit",satellite:"orbit",globe:"orbit"};function Mv(){return new me({side:fi,depthWrite:!1,uniforms:{sun:{value:Xn(0,1,0)},zenith:{value:new At},horizon:{value:new At},glow:{value:new At},uC:{value:0},uH:{value:0},uD:{value:0},uT:{value:0},uSpace:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sun,zenith,horizon,glow;uniform float uC,uH,uD,uT,uSpace;varying vec3 p;${Eo}
    void main(){
      vec3 d=normalize(p);float h=d.y,s=max(dot(d,sun),0.),side=.45+.55*smoothstep(-.6,1.,dot(normalize(d.xz+1e-4),normalize(sun.xz+1e-4)));
      vec3 c=mix(horizon*side,zenith,pow(smoothstep(-.02,.5,h),.55));
      c+=glow*(pow(s,5.)*.16+pow(s,40.)*.5+pow(s,300.)*1.2);
      c+=uD*vec3(30.,17.,7.)*smoothstep(.99955,.9998,s);
      if(uC>0.&&h>.005){
        vec2 q=d.xz/(h+.14)*1.15+vec2(uT*.006,0.);float n=fbm(q*1.1)+.25*fbm(q*4.7),m=fbm((q+normalize(sun.xz)*.22)*1.1)+.25*fbm(q*4.7+1.);
        float dens=smoothstep(.52,.86,n)*smoothstep(.01,.14,h)*uC,lit=clamp((n-m)*3.2+.42,0.,1.);
        vec3 cl=mix(zenith*1.4+horizon*.12*side,horizon*1.15*side+glow*(.16+.5*pow(s,6.)),lit);
        c=mix(c,cl,dens*.86);
      }
      if(uH>0.){
        vec2 a=normalize(d.xz);float r1=.018+.05*fbm(a*4.+3.)*(.5+vn(a*9.)),r2=.006+.032*fbm(a*8.+11.);
        c=mix(c,mix(zenith,horizon*side,.42)*.62,uH*(1.-uSpace)*smoothstep(r1+.0015,r1-.0015,h));
        c=mix(c,mix(zenith,horizon*side,.16)*.4,uH*(1.-uSpace)*smoothstep(r2+.001,r2-.001,h));
      }
      c=mix(c,vec3(.0015,.003,.009)+vec3(.05,.14,.4)*exp(-max(h+.25,0.)*7.),uSpace);
      gl_FragColor=vec4(c,1.);
    }`})}function nA(){let t=new Float32Array(9600),e=new Float32Array(3200),i=new Float32Array(3200*3),n=7,r=()=>(n=n*16807%2147483647)/2147483647;for(let c=0;c<3200;c++){let h=r()*2-1,u=r()*6.2832;c%3===0&&(h=Math.sin(u)*.55+(r()-.5)*r()*.5,h=Math.max(-1,Math.min(1,h)));let d=Math.sqrt(1-h*h);t.set([Math.cos(u)*d*176,h*176,Math.sin(u)*d*176],c*3),e[c]=1+Math.pow(r(),9)*4.2;let f=r();i.set(f<.2?[1,.82,.64]:f>.7?[.72,.84,1]:[1,1,1],c*3)}let o=new Le;o.setAttribute("position",new oi(t,3)),o.setAttribute("sz",new oi(e,1)),o.setAttribute("col",new oi(i,3));let a=new me({transparent:!0,depthWrite:!1,blending:on,uniforms:{uA:{value:1},uPx:{value:1},uT:{value:0},uLow:{value:0}},vertexShader:"attribute float sz;attribute vec3 col;uniform float uPx,uT,uA,uLow;varying vec3 c;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=sz*uPx;float h=normalize(position).y;c=col*(.35+.3*sz)*uA*(.85+.15*sin(uT*2.+position.x*9.))*mix(1.,smoothstep(.08,.5,h),uLow);}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.1,d),1.);}"}),l=new ml(o,a);return l.frustumCulled=!1,l.userData.fx=!0,l.renderOrder=-9,l}function sA(s=420){let t=new Float32Array(s*4);for(let r=0;r<s;r++)t.set([Math.random(),Math.random(),Math.random(),Math.random()],r*4);let e=new Le;e.setAttribute("position",new oi(new Float32Array(s*3),3)),e.setAttribute("seed",new oi(t,4));let i=new me({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uA:{value:0},uScale:{value:500},uSpread:{value:15},uRise:{value:3.4},uSize:{value:3.4},uRate:{value:.2},uTop:{value:new At(.5,.5,.58)},uHot:{value:new At(3.2,1.25,.4)}},vertexShader:`attribute vec4 seed;uniform float uT,uA,uScale,uSpread,uRise,uSize,uRate;varying float l,a,r;varying vec2 k;
    void main(){l=fract(seed.x+uT*uRate*(.7+.6*seed.y));float ang=seed.z*6.2832+l*.5,rad=1.1+pow(l,.62)*uSpread*(.45+.75*seed.w);
      vec3 q=vec3(cos(ang)*rad,.25+pow(l,1.35)*uRise*(.4+1.1*seed.y)+.35*sin(l*9.+seed.z*20.)*l,sin(ang)*rad);
      vec4 e=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(1000.,uSize*(.35+1.25*sqrt(l))*uScale/-e.z);
      a=uA*smoothstep(0.,.07,l)*pow(1.-l,1.4);r=seed.y*6.28+l*(seed.z-.5)*3.;k=seed.zw*40.;}`,fragmentShader:`uniform vec3 uTop,uHot;varying float l,a,r;varying vec2 k;${Eo}
    void main(){vec2 u=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 w=mat2(c,-s,s,c)*u;float d=length(u)*2.,n=fbm(w*4.5+k);
      float al=smoothstep(1.,.15,d+(n-.45)*1.1)*a;if(al<.004)discard;
      vec3 col=uTop*(.42+.85*smoothstep(.45,-.45,u.y)*(.55+n))+uHot*pow(1.-l,5.)*(.5+n);gl_FragColor=vec4(col,al*.6);}`}),n=new ml(e,i);return n.frustumCulled=!1,n.userData.fx=!0,n.renderOrder=4,n}function rA(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.06,"rgba(255,240,220,.7)"),e.addColorStop(.25,"rgba(255,200,150,.14)"),e.addColorStop(1,"rgba(255,160,90,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createLinearGradient(0,0,256,0),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(.5,"rgba(255,245,230,.55)"),e.addColorStop(1,"rgba(255,220,190,0)"),t.fillStyle=e,t.fillRect(0,126.5,256,3),new Qn(s)}function oA(){let s=91,t=()=>(s=s*16807%2147483647)/2147483647,e=[];for(let p=0;p<230;p++){let m=.7+Math.pow(t(),5)*17,v=t()*6.2832,y=9+m*1.5+t()*120;e.push([Math.cos(v)*y,Math.sin(v)*y,m])}let i=(p,m)=>{let v=Math.sin(p*127.1+m*311.7)*43758.5453;return v-Math.floor(v)},n=(p,m)=>{let v=Math.floor(p),y=Math.floor(m),x=p-v,w=m-y;return x=x*x*(3-2*x),w=w*w*(3-2*w),(i(v,y)*(1-x)+i(v+1,y)*x)*(1-w)+(i(v,y+1)*(1-x)+i(v+1,y+1)*x)*w},r=260,o=new Ai(2,2,r,r),a=o.attributes.position,l=o.attributes.uv;for(let p=0;p<a.count;p++){let m=a.getX(p),v=a.getY(p),y=Math.sign(m)*Math.pow(Math.abs(m),2.1)*170,x=-Math.sign(v)*Math.pow(Math.abs(v),2.1)*170,w=Math.hypot(y,x),E=Math.min(1,Math.max(0,(w-7)/26)),b=(n(y*.05+9,x*.05)-.5)*5*E+(n(y*.35,x*.35)-.5)*.5*E+(n(y*1.7,x*1.7)-.5)*.06+Math.pow(Math.max(0,(w-85)/85),1.5)*17*n(y*.03+4,x*.03+2);for(let[T,S,M]of e){let C=Math.hypot(y-T,x-S)/M;C<1.9&&(b+=M*(C<1?-.2*(1-C*C)+.055*C*C*C:.055*Math.pow(1-(C-1)/.9,2)))}a.setXYZ(p,y,b,x),l.setXY(p,y/9,x/9)}o.computeVertexNormals();let c=512,h=new Float32Array(c*c);for(let p=0;p<c*c;p++)h[p]=t()*.45;for(let p=0;p<420;p++){let m=2+Math.pow(t(),4)*34,v=t()*c,y=t()*c,x=Math.ceil(m*1.5);for(let w=-x;w<=x;w++)for(let E=-x;E<=x;E++){let b=Math.hypot(E,w)/m;b<1.5&&(h[(Math.floor(y+w)+c)%c*c+(Math.floor(v+E)+c)%c]+=m*(b<1?-.16*(1-b*b):.05*(1.5-b)))}}let u=document.createElement("canvas");u.width=u.height=c;let d=u.getContext("2d"),f=d.createImageData(c,c);for(let p=0;p<c;p++)for(let m=0;m<c;m++){let v=h[p*c+(m+c-1)%c]-h[p*c+(m+1)%c],y=h[(p+c-1)%c*c+m]-h[(p+1)%c*c+m],x=1/Math.hypot(v,y,1),w=(p*c+m)*4;f.data.set([(v*x*.5+.5)*255,(y*x*.5+.5)*255,(x*.5+.5)*255,255],w)}d.putImageData(f,0,0);let g=new Qn(u);g.wrapS=g.wrapT=dr,g.anisotropy=8;let _=new Jt(o,new $i({color:9407364,roughness:1,metalness:0,normalMap:g,normalScale:new ct(.5,.5),envMapIntensity:.1}));return _.receiveShadow=!0,_}var Cm=null;function aA(){if(Cm)return Cm;let s=new uh,t=(e,i)=>{let n=s.load(e);return n.wrapS=dr,n.anisotropy=8,i&&(n.colorSpace=wi),n};return Cm={day:{value:t(bv.default,!0)},night:{value:t(Ev.default)},cloud:{value:t(wv.default)},water:{value:t(Tv.default)}}}var bo=(s,t,e=1)=>{let i=s*Math.PI/180,n=t*Math.PI/180;return Xn(Math.cos(i)*Math.cos(n),Math.sin(i),-Math.cos(i)*Math.sin(n)).multiplyScalar(e)};function Rm(s,t){let e=new Lt,i={...aA(),sun:{value:t},uT:{value:0}},n="varying vec2 vUv;varying vec3 n,w;void main(){vUv=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",r=new Jt(new Ui(s,128,96),new me({uniforms:i,vertexShader:n,fragmentShader:`uniform sampler2D day,night,cloud,water;uniform vec3 sun;uniform float uT;varying vec2 vUv;varying vec3 n,w;
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float l=dot(N,sun),d=smoothstep(-.12,.35,l);vec2 cu=vUv+vec2(uT*.00022,0.);
      vec3 g=texture2D(day,vUv).rgb;float sea=texture2D(water,vUv).r,cl=texture2D(cloud,cu).r,sh=texture2D(cloud,cu+vec2(.0022,.0014)).r;
      vec3 c=pow(g,vec3(.92))*1.5*max(l,0.)*(1.-.55*sh);c+=vec3(1.,.88,.68)*sea*pow(max(dot(reflect(-sun,N),V),0.),38.)*.75*(1.-cl);
      c=mix(c,vec3(1.35,1.38,1.42)*(max(l,0.)*.92+.02),smoothstep(.12,.85,cl)*.92);
      c+=vec3(1.,.62,.28)*pow(max(texture2D(night,vUv).r-.2,0.)*1.25,1.25)*3.4*(1.-d)*(1.-.7*cl)+pow(g,vec3(.8))*vec3(.05,.085,.17)*(1.-d)*3.4;
      float f=pow(max(1.-max(dot(N,V),0.),0.),2.6);c=mix(c,vec3(.22,.5,1.15)*(.12+max(l+.12,0.)),f*.8);c+=vec3(.9,.32,.1)*exp(-l*l*81.)*.09;
      gl_FragColor=vec4(c,1.);}`})),o=new Jt(new Ui(s*1.045,96,64),new me({uniforms:{sun:i.sun},vertexShader:n,side:fi,transparent:!0,depthWrite:!1,blending:on,fragmentShader:"uniform vec3 sun;varying vec2 vUv;varying vec3 n,w;void main(){vec3 V=normalize(cameraPosition-w);float f=max(-dot(normalize(n),V),0.);float l=dot(normalize(n),sun);gl_FragColor=vec4(vec3(.2,.5,1.3)*pow(f,2.)*5.*smoothstep(-.3,.6,l)*smoothstep(0.,.32,f),1.);}"}));return o.userData.fx=!0,r.userData.fx=!0,e.add(r,o),e.userData.U=i,e}var Cu=class{constructor(t,e){this.app=t,this.g=new Lt,e.add(this.g),this.scene=e,this.sky=new Jt(new Ui(180,64,40),Mv()),this.sky.renderOrder=-10,this.sky.userData.fx=!0,this.sky.frustumCulled=!1,this.stars=nA(),this.smoke=sA(),this.flare=new fa(new qr({map:rA(),blending:on,depthWrite:!1,transparent:!0,color:new At(1.6,1.45,1.2)})),this.flare.userData.fx=!0,this.flare.renderOrder=-8,this.fill=new Kr(16777215,1),this.g.add(this.sky,this.stars,this.smoke,this.flare,this.fill),this.beams=this.floodlights(),this.g.add(this.beams),this.envs={}}floodlights(){let t=new Lt,e=new Di(.12,3.6,21,40,1,!0);e.translate(0,-10.5,0);let i=new me({transparent:!0,depthWrite:!1,side:Pe,blending:on,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(.75,.86,1.)*f*pow(max(u.y,0.),2.4)*.16,1.);}"});for(let[n,r]of[[-13,-9],[13,-11],[-15,7],[15,8]]){let o=new Jt(e,i);o.position.set(n,9.5,r),o.quaternion.setFromUnitVectors(Xn(0,-1,0),Xn(-n,-5.5,-r).normalize()),o.userData.fx=!0,o.frustumCulled=!1,t.add(o);let a=new Jt(new Ui(.2,16,12),new Mi({color:new At(1,.96,.88).multiplyScalar(9)}));a.position.copy(o.position),a.userData.fx=!0,t.add(a);let l=new Jt(new Di(.07,.12,9.5,10),new $i({color:3818064,metalness:.7,roughness:.4}));l.position.set(n,4.75,r),l.userData.fx=!0,t.add(l)}return t}environment(t){if(this.envs[t])return this.envs[t];let e=yv[t],i=new ua,n=Mv();this.paint(n,e),n.uniforms.uD.value=0,i.add(new Jt(new Ui(50,48,24),n));let r=(l,c,h,u,d,f,g)=>{let _=new Jt(new Ai(l,c),new Mi({color:new At(f).multiplyScalar(g),side:Pe}));_.position.set(h,u,d),_.lookAt(0,0,0),i.add(_)};if(t==="runway"||t==="pad"){for(let l of[-8,6])r(36,1.5,0,17,l,14674687,7);r(5,14,21,7,14,16769730,5),r(4,14,-22,7,13,12375807,4)}else t==="moon"?(r(80,80,0,-14,0,9407364,.42),r(6,6,e.sun.x*24,e.sun.y*24,e.sun.z*24,16777215,26),r(5,18,-22,8,12,13623551,5),r(9,5,6,9,22,16773340,7)):(r(90,90,0,-16,0,3108816,.9),r(7,7,e.sun.x*24,e.sun.y*24,e.sun.z*24,16777215,26),r(5,18,-22,8,12,14674687,5),r(9,5,6,7,22,16773340,8));let o=new ha(this.app.r),a=o.fromScene(i,.01).texture;return o.dispose(),this.envs[t]=a}paint(t,e){let i=t.uniforms;i.sun.value.copy(e.sun).normalize(),i.zenith.value.setRGB(...e.zenith),i.horizon.value.setRGB(...e.horizon),i.glow.value.setRGB(...e.glow),i.uC.value=e.clouds,i.uH.value=e.hills,i.uD.value=e.disc}set(t){let e=iA[t],i=this.look=yv[e],n=this.app;this.kind=t,this.name=e,this.wet=!!i.wet,this.paint(this.sky.material,i);let r=i.sun.clone().normalize();if(this.scene.environment=this.environment(e),this.scene.environmentIntensity=i.env,n.r.toneMappingExposure=i.exposure,n.key.color.set(i.key[0]),n.key.intensity=i.key[1],n.key.position.copy(i.keyAt||r.clone().multiplyScalar(22)),e==="runway"&&(n.key.position.y=Math.max(n.key.position.y,7)),this.fill.color.set(i.fill[0]),this.fill.intensity=i.fill[1],this.fill.position.copy(i.fillAt||Xn(8,7,14)),this.flare.visible=e==="runway"||e==="orbit"&&t!=="globe"||e==="moon",this.flare.position.copy(r).multiplyScalar(165),this.flare.scale.setScalar(e==="runway"?46:60),e==="moon"&&!this.moon){this.moon=oA(),this.g.add(this.moon);let c=this.moonEarth=Rm(9,r);c.position.set(-30,17,-136),c.rotation.set(.2,-2.5,.35),this.g.add(c)}this.moon&&(this.moon.visible=this.moonEarth.visible=e==="moon");let o=t==="capsule"||t==="satellite";if(o&&!this.below){let c=this.below=Rm(72,r);c.position.set(0,-86,-30),c.quaternion.setFromUnitVectors(bo(20,80),Xn(.12,.94,.3).normalize()),this.g.add(c)}this.below&&(this.below.visible=o),this.beams.visible=t==="rocket";let a=this.smoke.material.uniforms,l=e==="moon";this.smoke.visible=t==="rocket"||l,a.uSpread.value=l?12:15,a.uRise.value=l?.9:3.6,a.uSize.value=l?2:3.7,a.uRate.value=l?.42:.2,a.uTop.value.setRGB(...l?[.42,.4,.37]:[.46,.44,.52]),a.uHot.value.setRGB(...l?[.25,.2,.14]:[3.4,1.3,.42])}update(t,e,i,n,r,o,a){this.sky.position.copy(n.position),this.stars.position.copy(n.position);let l=this.sky.material.uniforms;l.uT.value=t,l.uSpace.value=this.kind==="rocket"?Math.pow(Math.max(0,i-.45)/.55,1.5)*.94:0;let c=this.stars.material.uniforms;c.uT.value=t,c.uPx.value=r*1.25,c.uLow.value=this.wet?1:0,c.uA.value=this.look.stars+l.uSpace.value*.5,this.flare.visible&&this.flare.position.copy(this.look.sun).normalize().multiplyScalar(165).add(n.position);for(let u of[this.below,this.moonEarth])u&&u.visible&&(u.userData.U.uT.value=t);this.below?.visible&&this.below.rotateY(this.kind==="capsule"?25e-5*e:4e-5);let h=this.smoke.material.uniforms;h.uT.value=t,h.uScale.value=o*r/(2*Math.tan(n.fov*Math.PI/360)),this.smoke.position.y=-i*13,h.uA.value=this.kind==="rocket"?Math.min(1,e*2.4)*(1-Math.max(0,i-.75)*4):e*.55,this.kind==="missile"?(this.smoke.visible=!!a&&e>.01&&e<.85,a&&(this.smoke.position.copy(a),h.uA.value=Math.min(1,e*7)*Math.min(1,(.85-e)*3))):this.smoke.position.x=0,this.beams.position.y=-i*26,this.kind==="rocket"&&(this.beams.visible=i<.8)}},Du={LEO:"#ff9a3d",SSO:"#ff9a3d",MEO:"#a79bff",GEO:"#35d695"},Pm=3.4,Sv=s=>Pm*(1.06+.8*Math.log10(1+Math.max(s,0)/700)/Math.log10(1+36e3/700));function lA(s){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,"#fff"),i.addColorStop(.2,"#fff"),i.addColorStop(.3,s),i.addColorStop(.42,s+"66"),i.addColorStop(1,s+"00"),e.fillStyle=i,e.fillRect(0,0,64,64),new Qn(t)}function cA(s){let t=document.createElement("canvas"),e=t.getContext("2d");e.font="600 30px Archivo, Segoe UI, sans-serif",t.width=Math.ceil(e.measureText(s).width)+12,t.height=42,e.font="600 30px Archivo, Segoe UI, sans-serif",e.shadowColor="#000",e.shadowBlur=6,e.fillStyle="#e9f0f8",e.fillText(s,6,31);let i=new Qn(t);return i.colorSpace=wi,[i,t.width/t.height]}function Av(){let s=new Date,t=(Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())-Date.UTC(s.getUTCFullYear(),0,0))/864e5,e=bo(-23.44*Math.cos(2*Math.PI/365*(t+10)),(12-s.getUTCHours()-s.getUTCMinutes()/60)*15),i=new Lt,n=Rm(Pm,e),r=new Lt;i.add(n,r);let o=[];for(let h=0;h<=256;h++)o.push(bo(0,h*360/256,Sv(35786)));let a=new pl(new Le().setFromPoints(o),new pa({color:3528341,transparent:!0,opacity:.28}));a.userData.fx=!0,i.add(a);let l={};for(let h in Du)l[h]=new qr({map:lA(Du[h]),transparent:!0,depthWrite:!1});return{group:i,ground:0,fly:0,plumes:[],core:[],length:11,kind:"globe",sats:h=>{for(let u of[...r.children])r.remove(u),u.isLine?(u.geometry.dispose(),u.material.dispose()):u.userData.own&&(u.material.map.dispose(),u.material.dispose());for(let u of h){if(u.alt>6e4)continue;let d=bo(u.lat,u.lon,Sv(u.alt)),f=new fa(l[u.type]||l.LEO);f.position.copy(d),f.scale.setScalar(.34),f.userData.fx=!0;let g=new pl(new Le().setFromPoints([bo(u.lat,u.lon,Pm*1.002),d]),new pa({color:Du[u.type]||Du.LEO,transparent:!0,opacity:.4}));if(g.userData.fx=!0,r.add(g,f),h.length<=24){let[_,p]=cA(u.name),m=new fa(new qr({map:_,transparent:!0,depthWrite:!1}));m.position.copy(d),m.center.set(-.09,.5),m.scale.set(.23*p,.23,1),m.userData={fx:!0,own:!0},r.add(m)}}}}}var Ru=.7,Xa=300,hA=s=>s>=1?1:1-Math.pow(2,-10*s),Pu=class{constructor(t){this.g=new Lt,t.add(this.g),this.letters=[],this.t=-1,this.ratio=1,this.dir=null,this.kind=""}place(t){this.kind=t}async set(t){if(this.word=t,this.clear(),!t)return;try{await document.fonts.load(`900 ${Xa}px "Vajra Display"`)}catch{}if(this.word!==t)return;this.clear();let e=`900 ${Xa}px "Vajra Display", "Arial Black", Arial, sans-serif`,i=document.createElement("canvas").getContext("2d");i.font=e;let n=o=>i.measureText(o).width,r=n(t);this.ratio=r/(Xa*Ru),[...t].forEach((o,a)=>{if(o===" ")return;let l=n(t.slice(0,a+1))-n(o),c=n(o),h=12,u=document.createElement("canvas");u.width=Math.ceil(c+h*2),u.height=Math.ceil(Xa*Ru+h*2);let d=u.getContext("2d");d.font=e,d.fillStyle="#fff",d.fillText(o,h,Xa*Ru+h);let f=new Qn(u);f.anisotropy=8,f.generateMipmaps=!0,f.minFilter=Ns;let g=Xa*Ru,_=new Ai(u.width/g,u.height/g);_.translate(0,.5,0);let p=new Jt(_,new Mi({map:f,transparent:!0,depthWrite:!1,opacity:0,fog:!1,side:Pe}));p.userData={fx:!0,x:(l+c/2-r/2)/g,go:0},p.frustumCulled=!1,p.renderOrder=-1,this.g.add(p),this.letters.push(p)})}clear(){for(let t of this.letters)this.g.remove(t),t.geometry.dispose(),t.material.map.dispose(),t.material.dispose();this.letters=[]}play(){this.t=0}update(t,e,i,n,r,o,a){if(!this.letters.length)return;this.t>=0&&(this.t+=t);let l=this.kind==="capsule"||this.kind==="satellite",c=new I,h=this.g;i.getWorldDirection(c);let u;l?u=i.position.distanceTo(n)+16:(c.y=0,c.normalize(),u=Math.hypot(i.position.x-n.x,i.position.z-n.z)+17);let d=2*u*Math.tan(16*Math.PI/180),f=d*i.aspect,g=Math.min(f*.9/this.ratio,d*(this.kind==="rocket"?.34:.3));h.position.copy(i.position).addScaledVector(c,u),h.scale.setScalar(g),l?(h.quaternion.copy(i.quaternion),h.position.add(new I(0,d*.06,0).applyQuaternion(i.quaternion))):(h.position.y=Math.max(r,-60)+(this.kind==="rocket"?d*.16:this.kind==="lander"?d*.12:d*.05),h.rotation.set(0,Math.atan2(-c.x,-c.z),0));let _=this.letters.length,p=f/g;this.letters.forEach((m,v)=>{let y=m.userData,x=this.t<0?0:a?Math.min(1,this.t*3):hA(Math.max(0,Math.min(1,(this.t-.15-v*.07)/1.25))),w=this.dir==="x"?v/_:Math.abs(v-(_-1)/2)/_,E=o&&this.dir?1:0;y.wait=E!==y.hit?0:(y.wait||0)+t,y.hit=E,y.wait>w*.35&&(y.go+=(E-y.go)*(1-Math.exp(-t*(E?3.4:2.6))));let b=y.go,T=a?0:b*b,S=y.x,M=(1-x)*(l||a?0:-1.25),C=1,P=l&&!a?.2+.8*x:1;this.dir==="x"?(S-=T*p*1.25,C+=b*5*(a?0:1)):this.dir&&(M+=T*5*(this.dir==="y"?1:-1),P+=(a?0:1)*b*2.4),m.position.set(S,M,0),m.scale.set(C,P,1),m.material.opacity=x*Math.max(0,1-b*1.15),m.visible=m.material.opacity>.004,m.material.color.setRGB(...this.kind==="lander"?[1,.27,.012]:[1.15,1.06,.94])})}};Dm.globe=Av;var er={ui(){},gauge(){},ready(){},step(){},HEIGHT:680},Dv=1/40,Qe=matchMedia("(prefers-reduced-motion: reduce)").matches,Ne={model:null,mach:.8,motion:!1,blur:!Qe,spin:!Qe,mirror:!0},uA={name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uShift:{value:0},uSmear:{value:0},uMirror:{value:1},uRunway:{value:1},uFade:{value:1},uSea:{value:0},uTime:{value:0},uTexel:{value:new ct(1/1024,1/512)}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uShift,uSmear,uMirror,uRunway,uFade,uSea,uTime;uniform vec2 uTexel;varying vec4 vUv;varying vec3 vW;${Eo}
  float swell(vec2 q){return vn(q*vec2(.3,.42)+uTime*.25)+.45*vn(q*1.15-uTime*.5)+.16*vn(q*3.7+uTime);}
  float bx(float x,float a,float b){return smoothstep(a-.03,a+.03,x)-smoothstep(b-.03,b+.03,x);}
  void main(){
    vec3 acc=vec3(0.);float wet=0.;
    for(int i=0;i<8;i++){
      float x=vW.x+uShift+(float(i)/7.-.5)*uSmear;vec2 q=vec2(x,vW.z);
      float n=fbm(q*.55),f=vn(q*34.);
      vec3 c=vec3(.021,.025,.032)*(.72+.45*n+.28*f);
      vec2 s=abs(fract(q/6.)-.5)*6.;c*=1.-.5*smoothstep(2.965,2.99,max(s.x,s.y))*(1.-smoothstep(20.,45.,length(vW.xz)));
      float dash=step(fract(x/18.),.5)*bx(abs(vW.z),-1.,.16),edge=bx(abs(vW.z),9.,9.25);
      c=mix(c,vec3(.55,.56,.55)*(.65+.35*f),uRunway*max(dash,edge)*.6);
      acc+=c/8.;wet+=smoothstep(.36,.62,n)/8.;
    }
    vec3 V=normalize(cameraPosition-vW);float fr=.05+.95*pow(1.-max(V.y,0.),4.);
    vec2 uv=vUv.xy/vUv.w;vec3 refl=vec3(0.);float rad=mix(5.5,.7,wet);
    float ripple=(vn(vW.xz*7.+uShift)-.5)*.0035*(1.-wet*.7);
    for(int i=0;i<12;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/12.)*rad;refl+=min(texture2D(tDiffuse,uv+ripple+vec2(cos(a),sin(a)*1.7)*r*uTexel).rgb,vec3(6.));}
    refl/=12.;
    vec3 c=acc+refl*uMirror*clamp(fr*.8+.07+.15*wet,0.,.85)*mix(.4,1.,wet);
    if(uSea>0.){
      // Open water: wave slopes bend the mirror image, crests and the pressure wake break white.
      vec3 h=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(vW.x+uShift+(float(i)/3.-.5)*uSmear,vW.z);h+=vec3(swell(q),swell(q+vec2(.12,0.)),swell(q+vec2(0.,.12)))/4.;}
      float far=1./(1.+length(cameraPosition-vW)*.045);vec2 g=(h.yz-h.x)/.12;vec3 N=normalize(vec3(-g.x*.62*far,1.,-g.y*.62*far));
      float f2=.03+.97*pow(1.-clamp(dot(N,V),0.,1.),5.);vec2 off=vec2(N.x,N.z*1.6)*.11;vec3 rs=vec3(0.);
      for(int i=0;i<6;i++){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/6.)*3.;rs+=min(texture2D(tDiffuse,clamp(uv+off+vec2(cos(a),sin(a)*2.)*r*uTexel,vec2(.002),vec2(.998))).rgb,vec3(5.))/6.;}
      vec3 w=mix(vec3(.004,.022,.034),vec3(.01,.07,.08),smoothstep(.7,1.35,h.x))+rs*uMirror*(f2*.72+.03)*vec3(.86,.95,1.);
      float back=max(4.5-vW.x,0.),wz=vW.z/(.45+back*.15),wake=exp(-wz*wz)*smoothstep(0.,3.,back)*exp(-back*.05),fm=vn(vec2((vW.x+uShift)*.5,vW.z*5.))*.6+vn(vec2((vW.x+uShift)*1.7,vW.z*11.))*.4;
      w+=vec3(.62,.55,.52)*(smoothstep(.3,.72,fm)*wake*1.15+smoothstep(1.05,1.36,h.x)*(.3+.7*fm)*.3*far);
      c=mix(c,w,uSea);
    }
    float d=length(vW.xz);float a=(1.-smoothstep(40.,170.,d))*uFade;
    gl_FragColor=vec4(c,a);
  }`},Cv={uniforms:{tDiffuse:{value:null},tVel:{value:null},uScale:{value:1},uHaze:{value:new Ie},uHeat:{value:0},uT:{value:0},uAspect:{value:1},uFocus:{value:10},uLens:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse,tVel;uniform float uScale,uHeat,uT,uAspect,uFocus,uLens;uniform vec4 uHaze;varying vec2 vUv;${Eo}
  // One NaN pixel would be smeared into a black rectangle by the bloom, so none may pass.
  // Windows' shader compiler may drop ordinary NaN comparisons, so this looks at the raw exponent bits.
  bool bad(float x){return (floatBitsToUint(x)&0x7f800000u)==0x7f800000u;}
  vec3 safe(vec2 u){vec3 c=texture2D(tDiffuse,u).rgb;if(bad(c.r)||bad(c.g)||bad(c.b))return vec3(-1.);return clamp(c,0.,400.);}
  float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  // Hot exhaust bends the light behind it: a wobble along the line from the nozzle back.
  vec2 haze(vec2 u){if(uHeat<.01)return u;vec2 s=vec2(uAspect,1.),ab=(uHaze.zw-uHaze.xy)*s,p=(u-uHaze.xy)*s;float n=max(dot(ab,ab),1e-4),t=clamp(dot(p,ab)/n,0.,1.),r=.012+sqrt(n)*.13*(.35+t);vec2 d=p-ab*t;
    float w=exp(-dot(d,d)/(r*r))*smoothstep(0.,.06,t)*(1.-t*.75)*uHeat;vec2 q=u*s*52.;return clamp(u+(vec2(vn(q+vec2(uT*7.,-uT*9.)),vn(q.yx+vec2(-uT*8.,uT*6.)))-.5)*.011*w,vec2(.001),vec2(.999));}
  float coc(vec2 u){float z=texture2D(tVel,u).b;if(bad(z))z=0.;return z<.1?1.:clamp(abs(z-uFocus)/max(uFocus,.1)*1.6-.12,0.,1.);}
  void main(){
    vec2 uv=haze(vUv);
    vec2 v=texture2D(tVel,uv).xy;if(bad(v.x)||bad(v.y))v=vec2(0.);
    for(int i=0;i<8;i++){float a=float(i)*.7853982;vec2 n=texture2D(tVel,uv+vec2(cos(a),sin(a))*.012).xy;if(!bad(n.x)&&!bad(n.y)&&dot(n,n)>dot(v,v)*1.6)v=n;}
    v*=uScale;float l=length(v);if(l>.07)v*=.07/l;
    vec3 c=safe(uv);float w=1.;
    if(c.r<0.){c=vec3(0.);w=0.;vec2 px=vec2(1.)/vec2(textureSize(tDiffuse,0));for(int i=0;i<8;i++){float a=float(i)*.7853982;vec3 s=safe(uv+vec2(cos(a),sin(a))*px*3.);if(s.r>=0.){c+=s;w+=1.;}}w=max(w,1.);c/=w;w=1.;}
    if(l>.0004){float j=ig(gl_FragCoord.xy)-.5;for(int i=0;i<16;i++){float t=(float(i)+.5+j)/16.-.5;vec3 s=safe(clamp(uv+v*t,vec2(.001),vec2(.999)));if(s.r>=0.){c+=s;w+=1.;}}}
    c/=w;
    // Depth of field. Depth comes with the velocity buffer; what is not in it counts as far away.
    if(uLens>.01){float k=coc(uv);if(k>.02){vec3 b=c;float n=1.;float j=ig(gl_FragCoord.xy)*6.2832;for(int i=0;i<18;i++){float r=sqrt((float(i)+.5)/18.),a=float(i)*2.39996+j;vec2 p=clamp(uv+vec2(cos(a)/uAspect,sin(a))*r*k*uLens*.016,vec2(.001),vec2(.999));vec3 s=safe(p);float g=coc(p);if(s.r>=0.&&g>=min(r*k,.3)*.6){b+=min(s,vec3(12.));n+=1.;}}c=b/n;}}
    gl_FragColor=vec4(c,1.);
  }`},fA={uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:Cv.vertexShader,fragmentShader:"uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;void main(){vec2 d=vUv-.5;float r=dot(d,d);vec3 c=vec3(texture2D(tDiffuse,vUv-d*r*.006).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+d*r*.006).b);c*=1.-r*.75;float g=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.014,1.);}"};function dA(s,t){let e=t==="jet"||t==="missile",i=e?5.2:s.r*13,n=new Di(s.r*(e?.95:.85),s.r*(e?.18:1.7),i,32,40,!0);n.translate(0,-i/2,0),n.rotateX(Math.PI);let r=new me({transparent:!0,depthWrite:!1,blending:on,side:Pe,uniforms:{uT:{value:0},uP:{value:0},uJet:{value:e?1:0}},vertexShader:"varying vec2 vUv;varying vec3 n,v;void main(){vUv=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform float uT,uP,uJet;varying vec2 vUv;varying vec3 n,v;${Eo}
    void main(){float t=1.-vUv.y;if(uJet<.5)t=1.-vUv.y;float f=pow(abs(dot(normalize(n),normalize(v))),1.6);
    float d=uJet*.9*pow(.5+.5*cos(t*46.),5.)*(1.-t);float nz=.65+.6*vn(vec2(vUv.x*14.,t*9.+uT*26.));
    vec3 c=mix(mix(vec3(1.,.72,.42),vec3(.35,.45,1.),uJet*.45),vec3(1.,.28,.06),smoothstep(0.,.75,t));
    gl_FragColor=vec4(c*(1.+d*4.)*3.4*uP,1.)*f*nz*pow(max(1.-t,0.),1.7);}`}),o=new Jt(n,r);return o.position.set(s.x,s.y,s.z),o.rotation.z=e?Math.PI/2:Math.PI,o.userData.fx=!0,o.frustumCulled=!1,o}function pA(){let s=new oh(1,1,96,1,!0);s.translate(0,-.5,0),s.rotateZ(-Math.PI/2);let t=new me({transparent:!0,depthWrite:!1,side:Pe,blending:on,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform float uA,uT;varying vec3 n,v,p;void main(){float f=pow(max(1.-abs(dot(normalize(n),normalize(v))),0.),2.4);float x=-p.x;float b=.8+.2*sin(x*26.-uT*9.);gl_FragColor=vec4(vec3(.62,.8,1.)*(f*.42+.012)*b*uA*(1.-smoothstep(.12,.92,x)),1.);}"}),e=new Jt(s,t);return e.userData.fx=!0,e.frustumCulled=!1,e}function mA(){let s=new Lt,t=new ii({color:10238757,metalness:.35,roughness:.5,clearcoat:.7,clearcoatRoughness:.15}),e=new $i({color:2830392,metalness:.6,roughness:.5}),i=[],n=(p,m,v)=>i.push([new I(...p),new I(...m),v]),r=-3.9,o=-1.7,a=.62,l=10.6,c=12,h=[[-a,-a],[a,-a],[a,a],[-a,a]];h.forEach(([p,m],v)=>{let[y,x]=h[(v+1)%4];n([r+p,0,o+m],[r+p,l,o+m],.075);for(let w=0;w<c;w++){let E=l*w/c,b=l*(w+1)/c;n([r+p,b,o+m],[r+y,b,o+x],.05),w%2?n([r+p,E,o+m],[r+y,b,o+x],.035):n([r+y,E,o+x],[r+p,b,o+m],.035)}});for(let p of[4.4,7.1])for(let m of[-.16,.16])n([r+a,p,o+m],[-1.15,p,o*.35+m],.05),n([r+a,p+.32,o+m],[-1.15,p+.2,o*.35+m],.04);n([r,l,o],[r,l+1.9,o],.03);let u=new da(new Gs(1,1,1),t,i.length),d=new bn,f=new jt,g=new I(0,1,0);i.forEach(([p,m,v],y)=>{let x=m.clone().sub(p),w=x.length();d.setFromUnitVectors(g,x.normalize()),u.setMatrixAt(y,f.compose(p.clone().lerp(m,.5),d,new I(v,w,v)))}),u.castShadow=u.receiveShadow=!0,u.userData.fx=!0,u.frustumCulled=!1,s.add(u);let _=new Jt(new Di(1.75,2,.42,8),e);return _.position.y=.21,_.castShadow=_.receiveShadow=!0,_.userData.fx=!0,s.add(_),s}var Iu=class{constructor(t){let e=this.r=new eh({antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Od,e.toneMapping=xl,e.toneMappingExposure=.92,t.appendChild(e.domElement),this.scene=new ua,this.cam=new Ti(32,2,.1,400),this.ctl=new mu(this.cam,e.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.06,enablePan:!1,maxPolarAngle:1.53,autoRotateSpeed:.55,enableZoom:!0,zoomSpeed:.6});let i=this.key=new Kr(16772306,1.9);i.position.set(9,17,10),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.radius=5,i.shadow.normalBias=.03,i.shadow.bias=-3e-4,Object.assign(i.shadow.camera,{left:-11,right:11,top:12,bottom:-11,near:1,far:45});let n=new Kr(9419007,.55);n.position.set(-12,7,-14),this.rim=n,this.scene.add(i,n),this.world=new Cu(this,this.scene),this.title=new Pu(this.scene),this.kick=0,this.shake=new I,this.sky=this.world.sky,this.floor=new nc(new Ai(420,420),{textureWidth:1024,textureHeight:560,clipBias:.002,multisample:4,shader:uA}),this.floor.rotation.x=-Math.PI/2,this.floor.material.transparent=!0,this.floor.userData.fx=!0,this.floor.renderOrder=-3,this.scene.add(this.floor),this.fu=this.floor.material.uniforms,this.shadow=new Jt(new Ai(60,60),new lh({opacity:.62})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.004,this.shadow.receiveShadow=!0,this.shadow.userData.fx=!0,this.shadow.renderOrder=-2,this.scene.add(this.shadow);let r=60,o=new Ui(1,12,8);this.lights=new da(o,new Mi({color:new At(1,.62,.3).multiplyScalar(5)}),r),this.lights.frustumCulled=!1,this.lights.userData.fx=!0,this.streaks=new da(o,new Mi({color:new At(.5,.66,.95),transparent:!0,opacity:.28,blending:on,depthWrite:!1}),90),this.streaks.frustumCulled=!1,this.streaks.userData.fx=!0,this.seeds=Array.from({length:90},(a,l)=>{let c=l*2.39996,h=4.5+l%13*.95;return[l*37%90/90,c,h]}),this.scene.add(this.lights,this.streaks),this.tower=mA(),this.scene.add(this.tower),this.cone=pA(),this.scene.add(this.cone),this.vel=new me({uniforms:{pM:{value:new jt},pVP:{value:new jt},cVP:{value:new jt}},vertexShader:"uniform mat4 pM,pVP,cVP;varying vec4 a,b;void main(){a=cVP*modelMatrix*vec4(position,1.);b=pVP*pM*vec4(position,1.);gl_Position=a;}",fragmentShader:"varying vec4 a,b;void main(){vec2 d=(a.w>.05&&b.w>.05)?clamp((a.xy/a.w-b.xy/b.w)*.5,-.5,.5):vec2(0.);gl_FragColor=vec4(d,max(a.w,0.),1.);}",side:Pe}),this.velRT=new ai(4,4,{type:Oi,minFilter:Mn,magFilter:Mn}),this.composer=new xu(e,new ai(4,4,{type:Oi,samples:4})),this.composer.addPass(new vu(this.scene,this.cam)),this.blur=new So(Cv),this.blur.uniforms.tVel.value=this.velRT.texture,this.composer.addPass(this.blur),this.bloom=new Va(new ct(256,256),.22,.5,1.6),this.composer.addPass(this.bloom),this.composer.addPass(new yu),this.grade=new So(fA),this.composer.addPass(this.grade),this.dpr=Math.min(devicePixelRatio||1,2),this.t=0,this.shift=0,this.speed=0,this.alt=0,this.pvp=new jt,this.slow=0,this.visible=!0,this.bank=0,this.drive=null,new ResizeObserver(()=>this.resize()).observe(t),this.root=t,this.resize(),new IntersectionObserver(a=>{this.visible=a[0].isIntersecting}).observe(t),this.ctl.addEventListener("start",()=>{Ne.spin=!1,this.intro=1,er.ui()}),this.last=performance.now(),e.setAnimationLoop(a=>this.frame(a))}resize(){let t=this.root.clientWidth||800,e=this.root.clientHeight||er.HEIGHT;this.r.setPixelRatio(this.dpr),this.r.setSize(t,e),this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e),this.velRT.setSize(Math.ceil(t*this.dpr/2),Math.ceil(e*this.dpr/2)),this.cam.setViewOffset(t,e,0,e*(this.m?.kind==="rocket"?.015:this.m?.kind==="lander"?.07:.04),t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.m&&this.frameModel(this.aspectWas&&Math.abs(this.aspectWas-this.cam.aspect)>.25),this.aspectWas=this.cam.aspect}load(t){if(this.m){this.scene.remove(this.rig,this.stand);for(let n of[this.rig,this.stand])n.traverse(r=>{if(r.geometry&&r.geometry.dispose(),r.material){for(let o of["map","normalMap","roughnessMap"])r.material[o]?.dispose();r.material.dispose()}})}let e=this.m=Dm[t](),i=this.rig=new Lt;i.add(e.group),this.plumes=e.plumes.map(n=>{let r=dA(n,e.kind);return i.add(r),r}),this.stand=e.stand||new Lt,this.scene.add(i,this.stand),this.world.set(e.kind),this.resize(),e.sats&&Ne.sats&&e.sats(Ne.sats),this.alt=e.ground,i.position.y=e.ground,this.fu.uRunway.value=e.kind==="jet"?1:0,this.ctl.autoRotate=Ne.spin,this.frameModel(!0),this.title.dir={jet:"x",missile:"x",rocket:"-y",capsule:"y",lander:"-y"}[e.kind]||null,this.title.place(e.kind,t),this.born=this.count||0}frameModel(t){if(!t)return;let e=this.m.kind,i=e==="rocket",n=Math.pow(Math.max(1,1.75/this.cam.aspect),.72),r={jet:[.98,.13,.8],rocket:[.55,-.02,1],lander:[.72,.17,1.05],capsule:[.3,.3,1],satellite:[.95,.3,.9],globe:bo(17,84).toArray(),missile:this.m.view}[e],o=(i?19.6:this.m.length*(e==="lander"?1.3:1.14)+3.4)*(i?1:n);this.ctl.target.set(0,i?5:e==="jet"?1.9:e==="lander"?2.2:this.m.look??this.m.ground*.9,0),this.cam.position.set(r[0],r[1],r[2]).normalize().multiplyScalar(o).add(this.ctl.target),this.ctl.minDistance=o*.35,this.ctl.maxDistance=o*1.7,this.ctl.maxPolarAngle=this.world.wet?1.555:e==="lander"?1.5:3,this.ctl.update(),this.intro=Qe?1:0,this.shot=this.cam.position.clone().sub(this.ctl.target)}frame(t){let e=(t-this.last)/1e3;if(this.last=t,!this.visible||document.hidden||!this.m)return;let i=Math.min(e,.05);this.t+=i,this.slow=e>.034?this.slow+1:Math.max(0,this.slow-.5),this.slow>45&&this.dpr>.75&&(this.dpr=Math.max(.75,this.dpr-.25),this.slow=0,this.resize());let n=this.m,r=n.kind==="jet",o=n.kind==="missile",a=r||o,l=n.pitch||0,c=n.kind==="rocket",h=this.t,u=Ne.motion?a?40+Math.min(Ne.mach,3)*190:c?150:n.kind==="capsule"?210:0:0,d=1-Math.exp(-i*(this.m.kind==="rocket"||this.m.pitch?.75:1.6));this.speed+=(u-this.speed)*d;let f=Ne.motion?1:0;this.pow=(this.pow||0)+(f-(this.pow||0))*d,this.shift+=this.speed*i;let g=Ne.blur?this.speed*Dv:0;this.alt+=((Ne.motion?n.fly:n.ground)-this.alt)*d;let _=this.rig;if(_.position.y=this.alt+this.pow*Math.sin(h*1.7)*.045,_.rotation.set((r?this.pow*Math.sin(h*.9)*.022:0)+this.bank,0,l+(r?this.pow*.035:0)),n.kind==="satellite"&&(_.rotation.y=h*.05*(Ne.spin?1:0)),n.legs&&(n.legs.visible=this.pow<.55,n.legs.position.y=Math.min(.9,this.pow*1.5)),this.intro<1){this.intro=Math.min(1,this.intro+i/3.2);let S=Math.pow(1-this.intro,3);this.cam.position.copy(this.shot).applyAxisAngle(this.cam.up,S*.95).multiplyScalar(1+S*.55).add(this.ctl.target)}this.cam.position.sub(this.shake),this.drive?this.drive(i,h):(this.ctl.autoRotate=Ne.spin&&this.intro>=1,this.ctl.update()),this.kick*=Math.exp(-i*1.5);let p=32+(Qe?0:this.pow*(a?5:c?3:1.5)+this.kick*5);Math.abs(p-this.cam.fov)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix());let m=Qe?0:this.kick*.085+(c||a?this.pow*.006:0);this.shake.set(Math.sin(h*61)+Math.sin(h*37),Math.sin(h*53+1)+Math.sin(h*31),Math.sin(h*47+2)).multiplyScalar(m*.5),this.cam.position.add(this.shake);let v=c||n.kind==="capsule"?this.pow:0;this.floor.position.y=-v*9,this.shadow.position.y=.004-v*9,this.tower.visible=c&&v<.8,this.tower.position.y=-v*26;let y=o?this.pow*this.pow*62:0,x=l?y*Math.sin(l):0;this.stand.position.set(-y*Math.cos(l),-x,0),this.stand.visible=this.pow<.75,o&&(this.floor.position.y=-x,this.shadow.position.y=.004-x),this.fu.uSea.value=n.sea?Math.min(1,Math.max(0,this.pow*2.2-.25)):0,this.fu.uTime.value=h%1e3,Object.assign(this.fu.uShift,{value:a?this.shift%3600:0}),this.fu.uSmear.value=a?g:0,this.fu.uFade.value=Math.max(0,1-v*1.25),this.fu.uMirror.value=Ne.mirror?1:0,this.floor.visible=this.shadow.visible=this.world.wet&&this.fu.uFade.value>.01,this.world.update(h,this.pow,v,this.cam,this.dpr,this.root.clientHeight||er.HEIGHT,l?this.stand.position:null),this.stream(r,a,g,l),this.title.update(i,h,this.cam,this.ctl.target,this.floor.position.y,Ne.motion,Qe),er.gauge(n,this.pow);let w=r?this.pow*Math.min(1,.35+Ne.mach*.6):this.pow;for(let S of this.plumes)S.visible=w>.02,S.material.uniforms.uP.value=w,S.material.uniforms.uT.value=h,S.scale.y=.25+.75*w*(.97+.03*Math.sin(h*60));for(let S of n.core)S.material.color.setRGB(.08+w*6,.04+w*2.4,.03+w*.9);let E=a&&Ne.mach>=1;if(this.cone.visible=E&&this.pow>.03,this.cone.visible){let M=Math.asin(1/Ne.mach);this.cone.scale.set(19,19*Math.tan(M),19*Math.tan(M)),this.cone.rotation.z=l,this.cone.position.set(n.nose*Math.cos(l),_.position.y+n.nose*Math.sin(l),0),this.cone.material.uniforms.uA.value=this.pow,this.cone.material.uniforms.uT.value=h}n.kind==="capsule"&&this.reentry(h),this.cam.updateMatrixWorld(),this.scene.updateMatrixWorld();let b=new jt().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(Ne.blur){let S=this.vel.uniforms;S.cVP.value.copy(b),S.pVP.value.copy(this.pvp);let M=[];this.scene.traverse(P=>{if(P.isPoints||P.isSprite||P.isLine){P.visible&&(P.visible=!1,M.push(P));return}if(P.isMesh){if(P.userData.fx||P===this.sky){P.visible&&(P.visible=!1,M.push(P));return}P.userData.prev||(P.userData.prev=P.matrixWorld.clone(),P.onBeforeRender=(U,F,z,k,q)=>{q===this.vel&&(q.uniforms.pM.value.copy(P.userData.prev),q.uniformsNeedUpdate=!0)})}}),this.scene.overrideMaterial=this.vel;let C=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,this.r.setRenderTarget(this.velRT),this.r.setClearColor(0,0),this.r.clear(),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.scene.overrideMaterial=null,this.r.shadowMap.autoUpdate=C,M.forEach(P=>{P.visible=!0}),this.scene.traverse(P=>{P.userData.prev&&P.userData.prev.copy(P.matrixWorld)}),this.blur.uniforms.uScale.value=Math.min(3,Dv/Math.max(i,.008))}let T=this.blur.uniforms;if(T.uT.value=h%100,T.uAspect.value=this.cam.aspect,T.uHeat.value=0,T.uLens.value=Ne.blur&&!Qe&&this.lens||0,T.uFocus.value=this.focus||10,a&&n.plumes[0]&&!Qe){let S=n.plumes[0],M=new I(S.x,S.y,S.z).applyMatrix4(_.matrixWorld),C=new I(S.x-8,S.y,S.z).applyMatrix4(_.matrixWorld),P=U=>U.clone().applyMatrix4(this.cam.matrixWorldInverse).z<-.5;P(M)&&P(C)&&(M.project(this.cam),C.project(this.cam),T.uHaze.value.set(M.x/2+.5,M.y/2+.5,C.x/2+.5,C.y/2+.5),T.uHeat.value=w)}Ne.blur||(this.blur.uniforms.uScale.value=0),this.pvp.copy(b),this.grade.uniforms.uT.value=h*60%97,this.composer.render(i),this.count=(this.count||0)+1,this.count===this.born+1&&er.step(),this.count===this.born+3&&er.ready(),document.body.dataset.frames=this.count}reentry(t){if(!this.m.glow){let i=new Ui(3.05,64,40,0,Math.PI*2,Math.PI*.5,Math.PI*.5);this.m.glow=new Jt(i,new me({transparent:!0,depthWrite:!1,blending:on,side:Pe,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec3 p,n,v;void main(){p=position/3.05;vec3 q=position;q.y=max(q.y*.62,-2.75)-1.0;float up=smoothstep(-.75,0.,p.y);q.y+=up*5.5;q.xz*=1.-up*.22;vec4 e=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}",fragmentShader:`uniform float uA,uT;varying vec3 p,n,v;${Eo} void main(){float up=smoothstep(-.95,0.,p.y);float a=atan(p.z,p.x);float s=fbm(vec2(a*5.,up*3.-uT*9.));vec3 c=mix(vec3(1.,.82,.6),vec3(1.,.25,.06),smoothstep(0.,.55,up));gl_FragColor=vec4(c*uA*(1.5*pow(1.-up,2.6)+.5*s*(1.-up))*(.35+.65*s),1.);}`})),this.m.glow.userData.fx=!0,this.m.glow.frustumCulled=!1,this.rig.add(this.m.glow)}let e=this.m.glow.material.uniforms;e.uA.value=this.pow,e.uT.value=t,this.m.glow.visible=this.pow>.02}stream(t,e,i,n){let r=new jt,o=new jt,a=new jt().makeRotationZ(n).setPosition(0,n?this.alt:0,0),l=12,c=this.lights.count/2;if(this.lights.visible=t,t){for(let u=0;u<c;u++)for(let d of[0,1]){let f=(u-c/2)*l/1-this.shift%l,g=Math.max(0,1-Math.abs(f)/88);r.makeScale(.075*g+i/2*g,.06*g,.06*g),r.setPosition(f,.13,d?9.9:-9.9),this.lights.setMatrixAt(u*2+d,r)}this.lights.material.color.setRGB(5,3.1,1.5).multiplyScalar(1/(1+i*.55)),this.lights.instanceMatrix.needsUpdate=!0}let h=this.speed>8&&this.m.kind!=="satellite";this.streaks.visible=h&&!(this.m.kind==="rocket"&&this.pow<.6),h&&(this.seeds.forEach(([u,d,f],g)=>{let _=this.m.kind==="capsule"?1:-1,p=70,m=(u*p+this.shift*1)%p-p/2,v=Math.max(.15,i*.75),y=.011;if(e){let C=n?Math.sin(d)*f:Math.abs(Math.sin(d))*f+.6;r.makeScale(v,y,y),r.setPosition(-m,C,Math.cos(d)*f),r.premultiply(a)}else r.makeScale(y,v,y),r.setPosition(Math.cos(d)*f,5+_*m,Math.sin(d)*f);let x=r.elements,w=e?0:4,E=new I(x[w],x[w+1],x[w+2]),b=E.length();E.divideScalar(b);let T=this.cam.position.clone().sub(new I(x[12],x[13],x[14])),S=Math.max(-b,Math.min(b,T.dot(E))),M=Math.min(1,Math.max(0,T.addScaledVector(E,-S).length()-1.2)/7);r.multiply(e?o.makeScale(1,M,M):o.makeScale(M,1,M)),this.streaks.setMatrixAt(g,r)}),this.streaks.instanceMatrix.needsUpdate=!0,this.streaks.material.opacity=.3*Math.min(1,this.speed/120))}};var Rv=matchMedia("(prefers-reduced-motion: reduce)").matches,Pv=matchMedia("(hover: hover) and (pointer: fine)").matches,wo=(s,t,e)=>Math.max(t,Math.min(e,s)),os=class{constructor(t,e,i=0){this.k=t,this.c=e,this.x=this.to=i,this.v=0}step(t){let e=Math.ceil(t/.004),i=t/e;for(let n=0;n<e;n++)this.v+=((this.to-this.x)*this.k-this.v*this.c)*i,this.x+=this.v*i}get still(){return Math.abs(this.to-this.x)<.002&&Math.abs(this.v)<.02}},Lu=new Set,Im=0,Lm=0;function Iv(s){let t=wo((s-Im)/1e3,.001,.04);Im=s;for(let e of Lu)e.step(t)===!1&&Lu.delete(e);Lm=Lu.size?requestAnimationFrame(Iv):0}function To(s){Lu.add(s),Lm||(Im=performance.now(),Lm=requestAnimationFrame(Iv))}function Fm(s,{pull:t=.28,reach:e=14,tilt:i=7}={}){if(s.dataset.feel||(s.dataset.feel="1",Rv))return;let n=new os(210,15),r=new os(210,15),o=new os(620,17),a={x:0,y:0},l={step(u){n.step(u),r.step(u),o.step(u);let d=wo(Math.hypot(n.v,r.v)/2600,0,.12),f=Math.atan2(r.v,n.v);s.style.translate=`${n.x.toFixed(2)}px ${r.x.toFixed(2)}px`,s.style.scale=`${(1-o.x*.05+d*Math.abs(Math.cos(f))).toFixed(4)} ${(1-o.x*.13+d*Math.abs(Math.sin(f))).toFixed(4)}`,s.style.rotate=`${wo(n.x*.09+n.v*.004,-4,4).toFixed(2)}deg`;let g=s.querySelector(":scope > .roll, :scope > .vj-roll");return g&&(g.style.translate=`${(n.x*.35).toFixed(2)}px ${(r.x*.35).toFixed(2)}px`),n.still&&r.still&&o.still?(!n.to&&!r.to&&!o.to&&(s.style.translate=s.style.scale=s.style.rotate=""),!1):!0}},c=()=>{let u=s.getBoundingClientRect();return{cx:u.left+u.width/2-n.x,cy:u.top+u.height/2-r.x,w:u.width,h:u.height,l:u.left,t:u.top}};Pv&&(s.addEventListener("pointermove",u=>{let d=c();n.to=wo((u.clientX-d.cx)*t,-e,e),r.to=wo((u.clientY-d.cy)*t,-e,e),s.style.setProperty("--hx",u.clientX-d.l+"px"),s.style.setProperty("--hy",u.clientY-d.t+"px"),To(l)}),s.addEventListener("pointerleave",()=>{n.to=r.to=0,o.to=0,To(l)})),s.addEventListener("pointerdown",u=>{let d=c();o.to=1,o.v+=16,a.x=u.clientX-d.cx,a.y=u.clientY-d.cy,To(l)});let h=()=>{o.to&&(o.to=0,o.v-=22,n.v-=a.x*2.2,r.v-=a.y*2.2,To(l))};addEventListener("pointerup",h),addEventListener("pointercancel",h)}function Nm(s){if(!Pv||Rv||document.getElementById("aim"))return;let t=document.createElement("style");t.textContent=`.aim,.aim *{cursor:none!important}#aim{position:fixed;inset:0;z-index:2147483000;pointer-events:none;--c:#fff;--e:#0a0b0d;opacity:0;transition:opacity .2s}#aim.ink{--c:#0a0b0d;--e:#fff}.aim #aim.on{opacity:1}
#aim b{position:absolute;left:-15px;top:0;width:30px;height:46px;transform-origin:15px 0}#aim svg{display:block;width:30px;height:46px;overflow:visible}#aim .jet{fill:var(--c);stroke:var(--e);stroke-width:1.4;stroke-linejoin:round}#aim .fire{transform-origin:15px 29px;transform:scaleY(0)}#aim u{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#ffb060}
#aim div{position:absolute;left:0;top:0}#aim i{position:absolute;width:9px;height:9px;border:2px solid var(--c);transition:width .25s,height .25s,border-color .2s}
#aim i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#aim i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}#aim i:nth-child(3){right:0;bottom:0;border-left:0;border-top:0}#aim i:nth-child(4){left:0;bottom:0;border-right:0;border-top:0}
#aim.lock i{width:14px;height:14px}#aim span{position:absolute;left:0;top:0;font:700 13px/1 Archivo,sans-serif;color:var(--c);white-space:nowrap;opacity:0;transition:opacity .2s}#aim.say span{opacity:1}`;let e=F=>{for(let z=F;z&&z.nodeType===1;z=z.parentElement){if(z.tagName==="CANVAS")return!1;if(z.classList.contains("live")||z.getAttribute("aria-pressed")==="true")return!0;let k=getComputedStyle(z).backgroundColor.match(/[\d.]+/g);if(k&&(k[3]===void 0||+k[3]>.5))return k[0]*.3+k[1]*.59+k[2]*.11>120}return!1},i=null,n=document.createElement("div");n.id="aim",n.setAttribute("aria-hidden","true"),n.innerHTML='<b><svg viewBox="0 0 30 46"><g class="fire"><path d="M11.6 28h6.8L15 46z" fill="#ff7a1a"/><path d="M13.2 28h3.6L15 38z" fill="#fff2d8"/></g><path class="jet" d="M15 0L17 8 18 13 28 25.5 27.4 27.5 18.2 27 17.6 29.5H12.4L11.8 27 2.6 27.5 2 25.5 12 13 13 8Z"/></svg></b><div><i></i><i></i><i></i><i></i></div><span></span>',document.head.append(t),document.body.append(n);let[r,o,a]=n.children,l=F=>new os(380,30,F),c=l(0),h=l(0),u=new os(420,24,50),d=new os(420,24,50),f=new os(700,20),g=-38,_=new os(190,20,g),p=new os(260,20),m=r.querySelector(".fire"),v=0,y=0,x=0,w=0,E=0,b=0,T=0,S=0,M=null,C=!1,P={step(F){let z=_.x/57.2958,k=T-Math.sin(z)*17,q=S+Math.cos(z)*17,H=50,et=50;if(M)if(!M.isConnected)M=null;else{let rt=M.getBoundingClientRect();rt.width<520&&rt.height<130&&(k=rt.left+rt.width/2+(T-rt.left-rt.width/2)*.06,q=rt.top+rt.height/2+(S-rt.top-rt.height/2)*.06,H=rt.width+16,et=rt.height+16)}c.to=k,h.to=q,u.to=H,d.to=et;for(let rt of[c,h,u,d,f])rt.step(F);let L=Math.hypot(c.v,h.v),nt=M?0:wo(L/3800,0,.55),Mt=Math.atan2(h.v,c.v),Nt=1-f.x*.22;x+=((T-v)/F-x)*(1-Math.exp(-F*16)),w+=((S-y)/F-w)*(1-Math.exp(-F*16)),v=T,y=S;let Z=Math.hypot(x,w);E=Z>90?0:E+F;let it=Z>90?Math.atan2(x,-w)*57.2958:E>.28?g:_.to;if(_.to=_.x+((it-_.x)%360+540)%360-180,_.step(F),p.to=Math.max(wo(Z/1500,0,1.25),f.to*1.1),p.step(F),r.style.transform=`translate(${T}px,${S}px) rotate(${_.x.toFixed(1)}deg) scale(${(1+f.x*.18).toFixed(3)})`,m.style.transform=`scaleY(${Math.max(0,p.x*(.86+Math.random()*.28)).toFixed(3)})`,b+=F,Z>700&&b>.03){b=0;let rt=_.x/57.2958,st=document.createElement("u"),Et=T-Math.sin(rt)*36,Ct=S+Math.cos(rt)*36;n.append(st),st.animate([{transform:`translate(${Et}px,${Ct}px) scale(1)`,opacity:.9},{transform:`translate(${Et-x*.05+(Math.random()-.5)*16}px,${Ct-w*.05+(Math.random()-.5)*16}px) scale(.1)`,opacity:0}],{duration:420,easing:"ease-out"}).onfinish=()=>st.remove()}return o.style.width=Math.max(8,u.x)+"px",o.style.height=Math.max(8,d.x)+"px",o.style.transform=`translate(${c.x}px,${h.x}px) translate(-50%,-50%) rotate(${nt>.02?Mt:0}rad) scale(${Nt*(1+nt)},${Nt*(1-nt*.55)})`,o.style.filter=nt>.2?`blur(${(nt*2.2).toFixed(1)}px)`:"",a.style.transform=`translate(${T+38}px,${S+30}px)`,!(c.still&&h.still&&u.still&&d.still&&f.still&&_.still&&p.still&&Z<5&&E>.3&&!M)}},U='button,a[href],summary,[role="option"],[data-testid="stSelectbox"] [data-baseweb="select"],[data-testid="stSlider"] [data-rac]:has(>div>input)';addEventListener("pointermove",F=>{if(F.pointerType==="touch")return;T=F.clientX,S=F.clientY,C||(C=!0,v=T,y=S,c.x=T,h.x=S,document.documentElement.classList.add("aim")),F.target!==i&&(i=F.target,n.classList.toggle("ink",e(i))),n.classList.add("on"),M=F.target.closest?.(U)||null,n.classList.toggle("lock",!!M);let z=s?.(F.target,M)||"";z&&(a.textContent=z),n.classList.toggle("say",!!z),To(P)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>n.classList.remove("on")),addEventListener("blur",()=>n.classList.remove("on")),document.addEventListener("pointerover",F=>{F.target.tagName==="IFRAME"&&n.classList.remove("on")}),addEventListener("pointerdown",()=>{f.to=1,f.v+=12,To(P)}),addEventListener("pointerup",()=>{f.to=0,f.v-=14,To(P)})}var gA=s=>document.getElementById(s),Fv=matchMedia("(prefers-reduced-motion: reduce)").matches,Um="cubic-bezier(.16,1,.3,1)",Lv="cubic-bezier(.65,.05,0,1)";function Nv(s,t,e=!1){if(s.dataset.text===t)return;s.dataset.text=t,s.setAttribute("aria-label",t);let i=s.querySelector(".w:last-child"),n=document.createElement("span");if(n.className="w",n.setAttribute("aria-hidden","true"),[...t].forEach(a=>{let l=document.createElement("span");l.className="l",l.textContent=a===" "?"\xA0":a,l.dataset.c=l.textContent,n.append(l)}),s.querySelectorAll(".w").forEach(a=>a!==i&&a.remove()),s.append(n),!i||e||Fv){i?.remove();return}let r=s.offsetWidth;i.style.position="absolute";let o=n.offsetWidth;s.animate([{width:i.offsetWidth+"px"},{width:o+"px"}],{duration:520,easing:Lv}),[...i.children].forEach((a,l)=>a.animate([{transform:"none"},{transform:"translateY(-115%) rotate(-8deg)"}],{duration:420,delay:l*18,easing:Lv,fill:"forwards"})),[...n.children].forEach((a,l)=>a.animate([{transform:"translateY(115%) rotate(8deg)"},{transform:"none"}],{duration:620,delay:90+l*22,easing:Um,fill:"backwards"})),setTimeout(()=>i.remove(),900)}function Uv(s,t){if(Fv)return;let e=gA("fx");for(let n=0;n<26;n++){let r=document.createElement("i"),o=-Math.PI*(.04+.92*Math.random()),a=70+Math.random()*230,l=10+Math.random()*34;r.className="spark",r.style.cssText=`left:${s}px;top:${t}px;width:${l}px`,e.append(r);let c=`rotate(${o}rad)`;r.animate([{transform:`${c} translateX(10px) scaleX(.3)`,opacity:1},{transform:`${c} translateX(${a}px) scaleX(1)`,opacity:1,offset:.45},{transform:`${c} translateX(${a*1.25}px) scaleX(0)`,opacity:0}],{duration:520+Math.random()*420,easing:Um}).onfinish=()=>r.remove()}let i=document.createElement("i");i.className="ring",i.style.cssText=`left:${s}px;top:${t}px`,e.append(i),i.animate([{transform:"translate(-50%,-50%) scale(0)",opacity:.9},{transform:"translate(-50%,-50%) scale(1)",opacity:0}],{duration:900,easing:Um}).onfinish=()=>i.remove()}var _A=(s,t)=>{let e=s.getBoundingClientRect(),i=!t.clientX&&!t.clientY;return[i?e.left+e.width/2:t.clientX,i?e.top+e.height/2:t.clientY,e]};function Om(s,t){let[e,i,n]=_A(s,t),r=s.querySelector(".ink");r.style.left=e-n.left+"px",r.style.top=i-n.top+"px"}Ze.registerPlugin(ee,tc,vm,ec);var ti=(s,t=document)=>t.querySelector(s),hs=(s,t=document)=>[...t.querySelectorAll(s)],Do=s=>{parent!==window&&parent.postMessage(s,"*")},As=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Nu=(s,t,e)=>s+(t-s)*e,In=ti("#scroll"),Ge=null,si=null,Ao=null,Fu=(s,t)=>Do({vajra:"load",value:s,label:t}),Ln=(s,t,e,i,n,r=0,o={})=>({az:s,el:t,d:e,x:i,y:n,z:r,lens:0,fov:32,ox:0,oy:0,...o}),Ov=Ln(39,6,18.4,0,1.9),xA=[Ln(118,40,21,-.6,2,0,{ox:.2,oy:.1}),Ln(66,9,30,-1,2.2,0,{ox:.18,oy:.14}),Ln(212,10,19,-2,2.2,0,{ox:.22,oy:.12}),Ln(296,4,27,0,2.2,0,{ox:.17,oy:.2})],vA=Ln(52,8,30,0,2,0,{ox:-.24,oy:-.1}),yA=Ln(64,7,26,0,2,0,{ox:.14,oy:.2}),Fr=[{name:"Nose and probe",say:"The thin boom at the front meets clean air first. It measures airspeed and altitude before the jet itself disturbs the flow.",at:[6.9,0,0],cam:Ln(24,7,6.6,5.4,1.7,0,{lens:1})},{name:"Canopy",say:"The pilot sits high and well forward, with a clear view over the nose.",at:[3.6,.95,0],cam:Ln(48,22,6.4,3.3,2.3,0,{lens:1})},{name:"Air intakes",say:"Two intakes, one on each side of the body, feed a single engine.",at:[2,-.1,.95],cam:Ln(36,3,6.6,1.6,1.7,.5,{lens:1})},{name:"Delta wing",say:"The Tejas has no tailplane. Moving surfaces along the back edge of this wing both pitch and roll the jet.",at:[-2.6,.1,2.9],cam:Ln(128,32,12,-2.2,1.6,1.2,{lens:.5})},{name:"Tail fin",say:"The single fin keeps the nose pointing forward. Its rudder swings the nose left or right.",at:[-4.5,2.2,0],cam:Ln(142,12,8.4,-4,2.9,0,{lens:.9})},{name:"Engine nozzle",say:"The ring of metal petals opens and closes to suit the thrust. In this simulator the engine gives up to 89 kN.",at:[-6.2,.1,0],cam:Ln(203,8,6.4,-5.2,1.8,0,{lens:1})}],MA=()=>Math.pow(Math.max(1,1.75/Ge.cam.aspect),.72),SA=s=>s*s*(3-2*s);function bA(s,t){let e=s.length-1,i=Math.min(e-1,Math.floor(t*e)),n=SA(As((t*e-i-.18)/.64)),r=s[i],o=s[i+1],a={};for(let l in r)a[l]=Nu(r[l],o[l],n);return a}var Po={flight:0,parts:0,try:0,over:!1},ls={x:0,y:0,sx:0,sy:0},Co={to:0,x:0},mn=null,Vm=0,Ya=.1,Ro=.1,as=.8,Oe="hero";function EA(s){let t=Ge.cam,e=Ov;Oe==="flight"?e=bA([Ov,...xA],Po.flight):Oe==="parts"?e=Fr[Vm].cam:Oe==="try"?e=vA:Oe==="end"&&(e=yA);let i=Oe==="parts",n=t.aspect<1;e={...e,d:e.d*MA()*(i?1.06:1),ox:n?0:e.ox+(i?.1:0),oy:n?Oe==="hero"?.02:Oe==="try"?.1:i?.03:.14:e.oy},mn||(mn={...e});let r=Qe?1:1-Math.exp(-s*(i?3:3.6));for(let f in e){let g=e[f]-mn[f];f==="az"&&(g=(g+540)%360-180),mn[f]+=g*r}ls.sx+=(ls.x-ls.sx)*(1-Math.exp(-s*4)),ls.sy+=(ls.y-ls.sy)*(1-Math.exp(-s*4)),Co.x+=((Oe==="parts"?Co.to:0)-Co.x)*(1-Math.exp(-s*7));let o=(mn.az+(Qe?0:ls.sx*4)+Co.x)*Math.PI/180,a=Math.max(1.5,mn.el-(Qe?0:ls.sy*2.5))*Math.PI/180,l=Ge.cam,c=Ge.ctl.target;c.set(mn.x,mn.y,mn.z),l.position.set(Math.cos(o)*Math.cos(a),Math.sin(a),Math.sin(o)*Math.cos(a)).multiplyScalar(mn.d).add(c),l.position.y=Math.max(.45,l.position.y),l.lookAt(c);let h=Ge.root.clientWidth,u=Ge.root.clientHeight;l.setViewOffset(h,u,-mn.ox*h,(.04+mn.oy)*u,h,u),l.updateMatrixWorld(),Ge.rig.updateMatrixWorld(),Ge.title.g.visible=Oe==="hero"||Oe==="flight"&&Po.flight<.2,Ge.focus=mn.d,Ge.lens=mn.lens;let d=Ne.motion?As(ls.sx*.1+(Ao?.velocity||0)*.0035,-.28,.28):0;Ge.bank+=(d-Ge.bank)*(1-Math.exp(-s*3)),Ya+=(Ro-Ya)*(1-Math.exp(-s*5)),Math.abs(Ro-Ya)<.002&&(Ya=Ro),Ne.mach=Math.max(.1,Ya),wA(),AA()}var km=s=>As(Math.round((s-si.mach[0])*100),0,si.mach.length-1),cs=(s,t)=>s.toLocaleString("en-US",{minimumFractionDigits:t,maximumFractionDigits:t}),zm=-1,Gm=[];function wA(){let s=km(Ya);if(s===zm)return;zm=s;let t={mach:cs(si.mach[s],2),speed:cs(si.speed[s],0),drag:cs(si.drag[s],1),weight:cs(si.weight,1),cl:cs(si.cl[s],2),cone:si.mach[s]>1?cs(Math.asin(1/si.mach[s])*180/Math.PI,0)+"\xB0":"none yet"};for(let e of Gm){let i=t[e.dataset.v]+(e.dataset.u||"");e.textContent!==i&&(e.textContent=i)}}var TA={0:[{p:[-1.6,.1,3],dx:90,dy:-110,t:"Lift coefficient ",v:"cl"},{p:[-3.4,.1,-2.6],dx:-60,dy:-90,t:"Wing area 38.4 m\xB2"}],1:[{p:[6.7,0,0],dx:-40,dy:-150,t:"Cone half-angle ",v:"cone"}],2:[{p:[-6.5,0,0],dx:110,dy:-120,t:"Drag to beat ",v:"drag",u:" kN"}],3:[]},Uu=[],Bv=-1,kv="http://www.w3.org/2000/svg";function Wm(s){for(let e of Uu)e.tag.classList.remove("on"),Ze.to(e.path,{drawSVG:"100% 100%",duration:.35,onComplete:()=>{e.path.remove(),e.dot.remove(),e.tag.remove()}}),Ze.to(e.dot,{attr:{r:0},duration:.3});let t=Uu;Uu=s.map(e=>{let i=document.createElementNS(kv,"path"),n=document.createElementNS(kv,"circle"),r=document.createElement("div");n.setAttribute("r",0),r.className="tag";let o=document.createElement("span");if(o.textContent=e.t,e.v){let a=document.createElement("b");a.dataset.v=e.v,e.u&&(a.dataset.u=e.u),o.append(a)}return r.append(o),ti("#lines").append(i,n),ti("#tags").append(r),{...e,path:i,dot:n,tag:r,born:!1}}),Gm=hs("[data-v]"),zm=-1,t.forEach(e=>{e.dead=!0}),Ou=t.filter(e=>e.path.isConnected)}var Ou=[],Bm=new I;function AA(){let s=innerWidth,t=innerHeight,e=s<760?.62:1;for(let i of[...Uu,...Ou]){Bm.set(...i.p).applyMatrix4(Ge.rig.matrixWorld).project(Ge.cam);let n=(Bm.x+1)/2*s,r=(1-Bm.y)/2*t,o=i.tag.offsetWidth+14,a=As(n+i.dx*e,14,s-14),l=As(r+i.dy*e,92,t-30),c=i.dx>0;c?a=Math.min(a,s-o-26):a=Math.max(a,o+26);let h=a+(c?22:-22);i.path.setAttribute("d",`M${n.toFixed(1)} ${r.toFixed(1)}L${a.toFixed(1)} ${l.toFixed(1)}H${h.toFixed(1)}`),i.dot.setAttribute("cx",n),i.dot.setAttribute("cy",r),i.tag.style.transform=`translate(${c?h+8:h-8-i.tag.offsetWidth}px,${l-11}px)`,!i.born&&!i.dead&&(i.born=!0,Ze.fromTo(i.path,{drawSVG:"0% 0%"},{drawSVG:"0% 100%",duration:Qe?0:.8,ease:"power3.inOut"}),Ze.fromTo(i.dot,{attr:{r:0}},{attr:{r:5},duration:Qe?0:.5,ease:"back.out(3)"}),i.tag.classList.add("on"))}Ou=Ou.filter(i=>i.path.isConnected)}function DA(s){s!==Oe&&(Oe=s,Ne.motion=Oe==="flight"?Po.flight>.03:Oe==="try"||Oe==="end",Oe!=="flight"&&Wv(-1),Wm(Oe==="parts"?[Gv(Vm)]:[]),(Oe==="try"||Oe==="end")&&(Ro=as),Oe==="hero"&&(Ro=.1))}var Gv=s=>({p:Fr[s].at,dx:90,dy:-90,t:Fr[s].name});function Wv(s){s!==Bv&&(Bv=s,hs(".beat").forEach((t,e)=>t.classList.toggle("on",e===s)),Oe==="flight"&&Wm(TA[s]||[]))}function zv(s){Vm=s,Co.to=0,hs("#partlist button").forEach((i,n)=>i.setAttribute("aria-pressed",n===s)),Oe==="parts"&&Wm([Gv(s)]);let t=ti(".about h3"),e=ti(".about p");if(Qe){t.textContent=Fr[s].name,e.textContent=Fr[s].say;return}Ze.to(t,{duration:.7,scrambleText:{text:Fr[s].name,chars:"upperCase",speed:.6}}),Ze.fromTo(e,{clipPath:"inset(0 0 100% 0)",y:24},{clipPath:"inset(0 0 0% 0)",y:0,duration:.8,ease:"power4.out",onStart:()=>{e.textContent=Fr[s].say}})}var ac=(s,t)=>ee.create({trigger:s,scroller:In,...t});function Hm(){let s=(r,o="top 50%",a="bottom 50%")=>ac(r,{start:o,end:a,onToggle:l=>{l.isActive&&DA(r.slice(1))}});s("#hero","top top"),s("#flight"),s("#parts"),s("#try"),s("#end","top 60%","bottom top"),ac("#flight",{start:"top 60%",end:"bottom bottom",onUpdate:r=>{if(Po.flight=r.progress,Oe!=="flight")return;Ne.motion=r.progress>.03;let o=r.progress*4;Wv(o<.55?-1:Math.min(3,Math.floor(o-.45))),Ro=o<1.5?Nu(.3,.75,As(o/1.5)):o<2.5?Nu(.9,1.45,As((o-1.5)/.8)):Nu(1.45,1.8,As((o-2.5)/1.2))}}),Qe||hs(".beat h2").forEach((r,o)=>Ze.fromTo(r,{fontVariationSettings:'"wdth" 62'},{fontVariationSettings:`"wdth" ${innerWidth<760?70:92}`,ease:"none",scrollTrigger:{trigger:"#flight",scroller:In,start:`${(.14+o*.22)*100}% bottom`,end:`${(.52+o*.22)*100}% bottom`,scrub:.6}})),ac("#fleet",{start:"top top",endTrigger:"#maths",end:"bottom bottom",onToggle:r=>{Po.over=r.isActive}}),ac("#fleet",{start:"top 60px",end:"bottom 60px",onToggle:r=>Do({vajra:"tone",ink:r.isActive})});let t=0,e=!1;In.addEventListener("scroll",()=>{let r=In.scrollTop;if(Math.abs(r-t)<8)return;let o=r>t&&r>innerHeight*.6;t=r,o!==e&&(e=o,Do({vajra:"bar",away:e}))},{passive:!0});let i=ti(".track"),n=()=>Math.max(0,i.scrollWidth-innerWidth);if(Ze.to(i,{x:()=>-n(),ease:"none",scrollTrigger:{trigger:"#fleet",scroller:In,start:"top top",end:"bottom bottom",scrub:Qe?!0:.5,invalidateOnRefresh:!0}}),!Qe){let r=hs(".card"),o=Ze.quickTo(r,"skewX",{duration:.5,ease:"power3"});ac("#fleet",{start:"top bottom",end:"bottom top",onUpdate:c=>{o(As(c.getVelocity()/-260,-9,9)),clearTimeout(Hm.q),Hm.q=setTimeout(()=>o(0),90)}}),Ze.fromTo(".card img",{xPercent:-13},{xPercent:0,ease:"none",scrollTrigger:{trigger:"#fleet",scroller:In,start:"top bottom",end:"bottom top",scrub:!0}}),Ze.fromTo("#fleet",{clipPath:"ellipse(70% 0% at 50% 100%)"},{clipPath:"ellipse(150% 130% at 50% 100%)",ease:"none",scrollTrigger:{trigger:"#fleet",scroller:In,start:"top 90%",end:"top 15%",scrub:!0,onLeave:()=>Ze.set("#fleet",{clipPath:"none"})}});let a=new tc("#maths h2",{type:"chars,lines",mask:"lines"});Ze.from(a.chars,{yPercent:115,rotate:12,transformOrigin:"0 100%",duration:1,stagger:.022,ease:"power4.out",scrollTrigger:{trigger:"#maths h2",scroller:In,start:"top 78%"}}),hs("#eqs li").forEach(c=>Ze.from(c.firstElementChild,{xPercent:-30,clipPath:"inset(0 100% 0 0)",duration:1,ease:"power4.out",scrollTrigger:{trigger:c,scroller:In,start:"top 92%"}}));let l=new tc("#end h2 span",{type:"chars"});Ze.fromTo(l.chars,{scaleY:0,transformOrigin:"50% 100%"},{scaleY:1,ease:"none",stagger:.05,scrollTrigger:{trigger:"#end",scroller:In,start:"top 65%",end:"bottom bottom",scrub:.4}})}hs("#eqs li").forEach(r=>r.addEventListener("pointerenter",o=>{let a=r.getBoundingClientRect();r.style.setProperty("--from",o.clientY<a.top+a.height/2?"0%":"100%")}))}function CA(){let s=f=>44+(f-.1)/1.7*546,t=Math.max(...si.drag),e=Math.ceil(t/20)*20,i=f=>186-f/e*166,n=ti("#curve"),r=si.mach.map((f,g)=>`${g?"L":"M"}${s(f).toFixed(1)} ${i(si.drag[g]).toFixed(1)}`).join("");n.innerHTML=`${[0,e/2,e].map(f=>`<path d="M44 ${i(f)}H590" stroke="rgba(246,241,231,.18)"/><text x="36" y="${i(f)+5}" text-anchor="end">${f}</text>`).join("")}${[.5,1,1.5].map(f=>`<text x="${s(f)}" y="210" text-anchor="middle">${f}</text>`).join("")}<text x="590" y="210" text-anchor="end">Mach</text><text x="44" y="12">Drag, kN</text><path id="dr" d="${r}" fill="none" stroke="#e07b1f" stroke-width="3" stroke-linejoin="round"/><path id="drop" stroke="#f6f1e7" stroke-width="1.5"/><circle id="dot" r="7" fill="#f6f1e7" stroke="#0a0b0d" stroke-width="3"/>`,Qe||Ze.from("#dr",{drawSVG:0,duration:1.8,ease:"power2.inOut",scrollTrigger:{trigger:"#try",scroller:In,start:"top 30%"}});let o=ti("#mach"),a=ti("#bigmach"),l=ti(".say"),c={m:.8},h=null,u=()=>{let f=km(c.m),g=s(c.m),_=i(si.drag[f]);ti("#dot").setAttribute("cx",g),ti("#dot").setAttribute("cy",_),ti("#drop").setAttribute("d",`M${g} ${_}V186`),a.textContent=c.m.toFixed(2)},d=()=>{as=+o.value,o.style.setProperty("--f",(as-.1)/1.7*100+"%"),Oe==="try"&&(Ro=as),Qe?(c.m=as,u()):Ze.to(c,{m:as,duration:.55,ease:"back.out(1.6)",overwrite:!0,onUpdate:()=>{c.m=As(c.m,.1,1.8),u()}});let f=km(as),g=`The jet needs ${cs(si.drag[f],1)} kN of thrust to hold ${cs(si.speed[f],0)} km/h at ${cs(si.alt,0)} m.`;if(l.textContent=si.drag[f]>si.thrust?`${g} The engine gives ${cs(si.thrust,0)} kN, so this simple drag formula is too high at this speed.`:g,o.setAttribute("aria-valuetext",`Mach ${as}`),h!==null&&h!==as>1&&!Qe){let _=a.getBoundingClientRect();as>1&&(Ge&&(Ge.kick=1),RA(_.left+_.width/2,_.top+_.height/2),Ze.fromTo(a,{skewX:-14,scaleX:1.12},{skewX:0,scaleX:1,duration:1.1,ease:"elastic.out(1,.35)",transformOrigin:"0 50%"}))}h=as>1};o.addEventListener("input",d),d(),u()}function RA(s,t){let e=document.createElement("i");e.className="ring",e.style.cssText=`left:${s}px;top:${t}px`,ti("#fx").append(e),e.animate([{transform:"translate(-50%,-50%) scale(0)",opacity:.9},{transform:"translate(-50%,-50%) scale(1)",opacity:0}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}).onfinish=()=>e.remove()}var PA=[["Lift = weight","Gives the lift coefficient a jet needs at each speed and height."],["D = \xBD\u03C1v<sup>2</sup> S C<sub>D</sub>","Drag on the Tejas. The drag coefficient climbs steeply near Mach 1."],["sin \u03BC = 1 / M","The half-angle of the shock cone."],["a = (T \u2212 D) / m \u2212 g","Steps a rocket upward, losing mass as its fuel burns."],["v = \u221A(GM / r)","Speed of a circular orbit."],["R = (P G<sup>2</sup> \u03BB<sup>2</sup> \u03C3 / (4\u03C0)<sup>3</sup> P<sub>min</sub>)<sup>1/4</sup>","How far away a radar can see a target."]],Hv=!1,Vv=!1;function Xv(){Hv||(Hv=!0,document.body.classList.add("on"),Ge?.title.play())}function IA(s){if(Vv)return;Vv=!0,si=s.flight,ti("#alt").textContent=cs(si.alt,0),Gm=hs("[data-v]"),ti(".track").innerHTML=s.fleet.map(i=>`<button class="card" type="button" data-go="${i.page}"><span class="pic"><img src="photos/${i.img}.webp" alt="" loading="lazy"></span><strong>${i.label}</strong><small>${i.group}</small></button>`).join(""),ti("#eqs").innerHTML=PA.map(([i,n])=>`<li><b>${i}</b><span>${n}</span></li>`).join(""),Fr.forEach((i,n)=>{let r=document.createElement("li"),o=document.createElement("button");o.type="button",o.textContent=i.name,o.onclick=()=>zv(n),r.append(o),ti("#partlist").append(r)}),hs(".roll").forEach(i=>{let n=i.textContent;i.textContent="",Nv(i,n,!0),hs(".l",i).forEach((r,o)=>r.style.setProperty("--i",o))}),hs(".btn").forEach(i=>{Fm(i),i.addEventListener("pointerenter",n=>Om(i,n)),i.addEventListener("click",n=>{Om(i,n),Uv(n.clientX||innerWidth/2,n.clientY||innerHeight/2)})}),document.addEventListener("click",i=>{let n=i.target.closest("[data-go]"),r=i.target.closest("[data-to]");if(n&&Do({vajra:"go",page:n.dataset.go}),i.target.closest("[data-menu]")&&Do({vajra:"menu"}),r){let o=ti("#"+r.dataset.to).offsetTop+innerHeight*.95;Ao?Ao.scrollTo(o,{duration:2.6}):In.scrollTo({top:o})}}),Nm((i,n)=>n?.classList.contains("card")?"Open":Oe==="parts"&&!n?"Drag to look around":"");let t=Promise.all([document.fonts.load('900 100px "Vajra Display"'),document.fonts.load("900 100px Archivo")]).catch(()=>{});Fu(.2,"Loading type"),t.then(()=>{Fu(.35,"Starting 3D"),Qe||(Ao=new nv({wrapper:In,content:ti("#flow"),lerp:.11}),Ao.on("scroll",ee.update),Ze.ticker.add(i=>Ao.raf(i*1e3)),Ze.ticker.lagSmoothing(0)),CA(),Hm(),zv(0),setTimeout(()=>{try{Ge=new Iu(ti("#stage"))}catch(n){console.error(n),document.body.classList.add("flat"),Do({vajra:"ready"});return}Fu(.55,"Building the Tejas"),Ne.model="tejas",Ne.spin=!1,Ge.load("tejas"),Ge.intro=1,Ge.title.set("VAJRA"),Ge.drive=EA,er.step=()=>Fu(.85,"Drawing the first frame"),er.ready=()=>{Do({vajra:"ready",model:"home"}),setTimeout(Xv,parent===window?0:2500)};let i=()=>{Ge.visible=!Po.over,requestAnimationFrame(i)};i()},30)}),addEventListener("pointermove",i=>{ls.x=i.clientX/innerWidth*2-1,ls.y=i.clientY/innerHeight*2-1},{passive:!0});let e=null;ti("#parts").addEventListener("pointerdown",i=>{i.pointerType!=="touch"&&!i.target.closest("button")&&(e={x:i.clientX,from:Co.to})}),addEventListener("pointermove",i=>{e&&(Co.to=e.from+(i.clientX-e.x)*.32)}),addEventListener("pointerup",()=>{e=null}),window.__home={at:Po,state:Ne,get zone(){return Oe},get app(){return Ge},get lenis(){return Ao}}}var LA=()=>{let s=innerHeight;try{s=parent.innerHeight}catch{}parent.postMessage({isStreamlitMessage:!0,type:"streamlit:setFrameHeight",height:s},"*")};addEventListener("message",s=>{s.source===parent&&(s.data?.type==="streamlit:render"&&IA(s.data.args||{}),s.data?.vajra==="show"&&Xv())});parent.postMessage({isStreamlitMessage:!0,type:"streamlit:componentReady",apiVersion:1},"*");LA();addEventListener("resize",()=>ee.refresh());})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/SplitText.js:
  (*!
   * SplitText 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle
  *)

gsap/DrawSVGPlugin.js:
  (*!
   * DrawSVGPlugin 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/utils/strings.js:
  (*!
   * strings: 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrambleTextPlugin.js:
  (*!
   * ScrambleTextPlugin 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
