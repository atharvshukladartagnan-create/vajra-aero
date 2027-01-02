(()=>{var Lc="170",Nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,Ol=1,nd=2;var Lh=1,Kc=2,Ki=3,Oi=0,Ee=1,re=2,Ci=0,ps=1,Ye=2,bl=3,Gl=4,sd=5,Rn=100,rd=101,od=102,ad=103,cd=104,ld=200,hd=201,ud=202,dd=203,Sa=204,wa=205,pd=206,fd=207,md=208,gd=209,Md=210,vd=211,Id=212,yd=213,xd=214,Aa=0,Ha=1,Ta=2,Ms=3,Ra=4,ka=5,Fa=6,Ca=7,Kh=0,_d=1,Ed=2,pn=0,Wc=1,zc=2,Qc=3,hr=4,$d=5,Yc=6,Xc=7;var Wh=300,vs=301,Is=302,Oa=303,ba=304,Eo=306,fn=1e3,Fn=1001,Ga=1002,ai=1003,Sd=1004;var vr=1005;var oi=1006,zo=1007;var Wi=1008;var Xi=1009,zh=1010,Qh=1011,ir=1012,jc=1013,Cn=1014,Fi=1015,Ze=1016,Jc=1017,tl=1018,ys=1020,Yh=35902,Xh=1021,jh=1022,Ei=1023,Jh=1024,tu=1025,fs=1026,xs=1027,el=1028,il=1029,eu=1030,nl=1031;var sl=1033,zr=33776,Qr=33777,Yr=33778,Xr=33779,Pa=35840,Ua=35841,Na=35842,Da=35843,qa=36196,Za=37492,Va=37496,Ba=37808,La=37809,Ka=37810,Wa=37811,za=37812,Qa=37813,Ya=37814,Xa=37815,ja=37816,Ja=37817,tc=37818,ec=37819,ic=37820,nc=37821,jr=36492,sc=36494,rc=36495,iu=36283,oc=36284,ac=36285,cc=36286;var Jr=2300,lc=2301,Qo=2302,Pl=2400,Ul=2401,Nl=2402;var wd=3200,Ad=3201;var nu=0,Hd=1,un="",Fe="srgb",Fs="srgb-linear",$o="linear",ee="srgb";var Wn=7680;var Dl=519,Td=512,Rd=513,kd=514,su=515,Fd=516,Cd=517,Od=518,bd=519,hc=35044;var ql="300 es",zi=2e3,to=2001,ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zl=1234567,Js=Math.PI/180,nr=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function rl(n,t){return(n%t+t)%t}function Gd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Pd(n,t,e){return n!==t?(e-n)/(t-n):0}function tr(n,t,e){return(1-e)*n+e*t}function Ud(n,t,e,i){return tr(n,t,1-Math.exp(-e*i))}function Nd(n,t=1){return t-Math.abs(rl(n,t*2)-t)}function Dd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function qd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vd(n,t){return n+Math.random()*(t-n)}function Bd(n){return n*(.5-Math.random())}function Ld(n){n!==void 0&&(Zl=n);let t=Zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kd(n){return n*Js}function Wd(n){return n*nr}function zd(n){return(n&n-1)===0&&n!==0}function Qd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xd(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ru={DEG2RAD:Js,RAD2DEG:nr,generateUUID:Qi,clamp:Te,euclideanModulo:rl,mapLinear:Gd,inverseLerp:Pd,lerp:tr,damp:Ud,pingpong:Nd,smoothstep:Dd,smootherstep:qd,randInt:Zd,randFloat:Vd,randFloatSpread:Bd,seededRandom:Ld,degToRad:Kd,radToDeg:Wd,isPowerOfTwo:zd,ceilPowerOfTwo:Qd,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:Xd,normalize:ne,denormalize:_i},tt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],v=s[0],p=s[3],d=s[6],I=s[1],y=s[4],M=s[7],A=s[2],$=s[5],w=s[8];return r[0]=o*v+a*I+c*A,r[3]=o*p+a*y+c*$,r[6]=o*d+a*M+c*w,r[1]=l*v+u*I+h*A,r[4]=l*p+u*y+h*$,r[7]=l*d+u*M+h*w,r[2]=f*v+m*I+g*A,r[5]=f*p+m*y+g*$,r[8]=f*d+m*M+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,m=l*r-o*c,g=e*h+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new kt;function ou(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=sr("canvas");return n.style.display="block",n}var Vl={};function Xs(n){n in Vl||(Vl[n]=!0,console.warn(n))}function Jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function tp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ep(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vt={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?$o:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bl=[.64,.33,.3,.6,.15,.06],Ll=[.2126,.7152,.0722],Kl=[.3127,.329],Wl=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Fs]:{primaries:Bl,whitePoint:Kl,transfer:$o,toXYZ:Wl,fromXYZ:zl,luminanceCoefficients:Ll,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:Bl,whitePoint:Kl,transfer:ee,toXYZ:Wl,fromXYZ:zl,luminanceCoefficients:Ll,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var zn,uc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zn===void 0&&(zn=sr("canvas")),zn.width=t.width,zn.height=t.height;let i=zn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=zn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xo(s[o].image)):r.push(Xo(s[o]))}else r=Xo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,Ke=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fn,s=Fn,r=oi,o=Wi,a=Ei,c=Xi,l=n.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Qi(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Wh;Ke.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(m+1)/2,A=(d+1)/2,$=(u+f)/4,w=(h+v)/4,H=(g+p)/4;return y>M&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=$/i,r=w/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=$/s,r=H/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=H/r),this.set(i,s,r,e),this}let I=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(I)<.001&&(I=1),this.x=(p-g)/I,this.y=(h-v)/I,this.z=(f-u)/I,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xe=class extends dc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==f||l!==m||u!==g){let p=1-a,d=c*f+l*m+u*g+h*v,I=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),$=Math.atan2(A,d*I);p=Math.sin(p*$)/A,a=Math.sin(a*$)/A}let M=a*I;if(c=c*p+f*M,l=l*p+m*M,u=u*p+g*M,h=h*p+v*M,p===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*m-l*f,t[e+1]=c*g+u*f+l*h-a*m,t[e+2]=l*g+u*m+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new T,Ql=new ci,Ji=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ir.copy(i.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),yr.subVectors(this.max,qs),Qn.subVectors(t.a,qs),Yn.subVectors(t.b,qs),Xn.subVectors(t.c,qs),rn.subVectors(Yn,Qn),on.subVectors(Xn,Yn),En.subVectors(Qn,Xn);let e=[0,-rn.z,rn.y,0,-on.z,on.y,0,-En.z,En.y,rn.z,0,-rn.x,on.z,0,-on.x,En.z,0,-En.x,-rn.y,rn.x,0,-on.y,on.x,0,-En.y,En.x,0];return!Jo(e,Qn,Yn,Xn,yr)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,Qn,Yn,Xn,yr))?!1:(xr.crossVectors(rn,on),e=[xr.x,xr.y,xr.z],Jo(e,Qn,Yn,Xn,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qi=[new T,new T,new T,new T,new T,new T,new T,new T],Ii=new T,Ir=new Ji,Qn=new T,Yn=new T,Xn=new T,rn=new T,on=new T,En=new T,qs=new T,yr=new T,xr=new T,$n=new T;function Jo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$n.fromArray(n,r);let a=s.x*Math.abs($n.x)+s.y*Math.abs($n.y)+s.z*Math.abs($n.z),c=t.dot($n),l=e.dot($n),u=i.dot($n);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sp=new Ji,Zs=new T,ta=new T,tn=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(ta)),this.expandByPoint(Zs.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new T,ea=new T,_r=new T,an=new T,ia=new T,Er=new T,na=new T,On=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ea.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),an.copy(this.origin).sub(ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=an.dot(this.direction),c=-an.dot(_r),l=an.lengthSq(),u=Math.abs(1-o*o),h,f,m,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ea).addScaledVector(_r,f),m}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){ia.subVectors(e,t),Er.subVectors(i,t),na.crossVectors(ia,Er);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;an.subVectors(this.origin,t);let c=a*this.direction.dot(Er.crossVectors(an,Er));if(c<0)return null;let l=a*this.direction.dot(ia.cross(an));if(l<0||c+l>o)return null;let u=-a*an.dot(na);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(t,e,i,s,r,o,a,c,l,u,h,f,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,m,g,v,p)}set(t,e,i,s,r,o,a,c,l,u,h,f,m,g,v,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/jn.setFromMatrixColumn(t,0).length(),r=1/jn.setFromMatrixColumn(t,1).length(),o=1/jn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,m=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,m=c*h,g=l*u,v=l*h;e[0]=f+v*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,m=c*h,g=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,m=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-m,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=g*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*h+g,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),cn.crossVectors(i,ni),cn.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),cn.crossVectors(i,ni)),cn.normalize(),$r.crossVectors(ni,cn),s[0]=cn.x,s[4]=$r.x,s[8]=ni.x,s[1]=cn.y,s[5]=$r.y,s[9]=ni.y,s[2]=cn.z,s[6]=$r.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],v=i[6],p=i[10],d=i[14],I=i[3],y=i[7],M=i[11],A=i[15],$=s[0],w=s[4],H=s[8],_=s[12],x=s[1],k=s[5],C=s[9],P=s[13],U=s[2],V=s[6],Z=s[10],j=s[14],B=s[3],ot=s[7],dt=s[11],Mt=s[15];return r[0]=o*$+a*x+c*U+l*B,r[4]=o*w+a*k+c*V+l*ot,r[8]=o*H+a*C+c*Z+l*dt,r[12]=o*_+a*P+c*j+l*Mt,r[1]=u*$+h*x+f*U+m*B,r[5]=u*w+h*k+f*V+m*ot,r[9]=u*H+h*C+f*Z+m*dt,r[13]=u*_+h*P+f*j+m*Mt,r[2]=g*$+v*x+p*U+d*B,r[6]=g*w+v*k+p*V+d*ot,r[10]=g*H+v*C+p*Z+d*dt,r[14]=g*_+v*P+p*j+d*Mt,r[3]=I*$+y*x+M*U+A*B,r[7]=I*w+y*k+M*V+A*ot,r[11]=I*H+y*C+M*Z+A*dt,r[15]=I*_+y*P+M*j+A*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],d=t[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*m-i*c*m)+v*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*u-r*c*u)+p*(+e*l*h-e*a*m-r*o*h+i*o*m+r*a*u-i*l*u)+d*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],d=t[15],I=h*p*l-v*f*l+v*c*m-a*p*m-h*c*d+a*f*d,y=g*f*l-u*p*l-g*c*m+o*p*m+u*c*d-o*f*d,M=u*v*l-g*h*l+g*a*m-o*v*m-u*a*d+o*h*d,A=g*h*c-u*v*c-g*a*f+o*v*f+u*a*p-o*h*p,$=e*I+i*y+s*M+r*A;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/$;return t[0]=I*w,t[1]=(v*f*r-h*p*r-v*s*m+i*p*m+h*s*d-i*f*d)*w,t[2]=(a*p*r-v*c*r+v*s*l-i*p*l-a*s*d+i*c*d)*w,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*m-i*c*m)*w,t[4]=y*w,t[5]=(u*p*r-g*f*r+g*s*m-e*p*m-u*s*d+e*f*d)*w,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*d-e*c*d)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*m+e*c*m)*w,t[8]=M*w,t[9]=(g*h*r-u*v*r-g*i*m+e*v*m+u*i*d-e*h*d)*w,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*d+e*a*d)*w,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*m-e*a*m)*w,t[12]=A*w,t[13]=(u*v*s-g*h*s+g*i*f-e*v*f-u*i*p+e*h*p)*w,t[14]=(g*a*s-o*v*s-g*i*c+e*v*c+o*i*p-e*a*p)*w,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,m=r*u,g=r*h,v=o*u,p=o*h,d=a*h,I=c*l,y=c*u,M=c*h,A=i.x,$=i.y,w=i.z;return s[0]=(1-(v+d))*A,s[1]=(m+M)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(m-M)*$,s[5]=(1-(f+d))*$,s[6]=(p+I)*$,s[7]=0,s[8]=(g+y)*w,s[9]=(p-I)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=jn.set(s[0],s[1],s[2]).length(),o=jn.set(s[4],s[5],s[6]).length(),a=jn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let l=1/r,u=1/o,h=1/a;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,e.setFromRotationMatrix(yi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=zi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(a===zi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===to)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=zi){let c=this.elements,l=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*l,m=(i+s)*u,g,v;if(a===zi)g=(o+r)*h,v=-2*h;else if(a===to)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},jn=new T,yi=new Ct,rp=new T(0,0,0),op=new T(1,1,1),cn=new T,$r=new T,ni=new T,Yl=new Ct,Xl=new ci,bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,jl=new T,Jn=new ci,Vi=new Ct,Sr=new T,Vs=new T,cp=new T,lp=new ci,Jl=new T(1,0,0),th=new T(0,1,0),eh=new T(0,0,1),ih={type:"added"},hp={type:"removed"},ts={type:"childadded",child:null},sa={type:"childremoved",child:null},$e=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new T,e=new bi,i=new ci,s=new T(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new kt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jn.setFromAxisAngle(t,e),this.quaternion.multiply(Jn),this}rotateOnWorldAxis(t,e){return Jn.setFromAxisAngle(t,e),this.quaternion.premultiply(Jn),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jl.copy(t).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Vs,Sr,this.up):Vi.lookAt(Sr,Vs,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Jn.setFromRotationMatrix(Vi),this.quaternion.premultiply(Jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),sa.child=t,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};$e.DEFAULT_UP=new T(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new T,Bi=new T,ra=new T,Li=new T,es=new T,is=new T,nh=new T,oa=new T,aa=new T,ca=new T,la=new oe,ha=new oe,ua=new oe,dn=class n{constructor(t=new T,e=new T,i=new T){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){xi.subVectors(s,e),Bi.subVectors(i,e),ra.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Bi),c=xi.dot(ra),l=Bi.dot(Bi),u=Bi.dot(ra),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return la.setScalar(0),ha.setScalar(0),ua.setScalar(0),la.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,i),ua.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(ha,r.y),o.addScaledVector(ua,r.z),o}static isFrontFacing(t,e,i,s){return xi.subVectors(i,e),Bi.subVectors(t,e),xi.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),xi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,i),is.subVectors(r,i),oa.subVectors(t,i);let c=es.dot(oa),l=is.dot(oa);if(c<=0&&l<=0)return e.copy(i);aa.subVectors(t,s);let u=es.dot(aa),h=is.dot(aa);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(es,o);ca.subVectors(t,r);let m=es.dot(ca),g=is.dot(ca);if(g>=0&&m<=g)return e.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(is,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return nh.subVectors(r,s),a=(h-u)/(h-u+(m-g)),e.copy(s).addScaledVector(nh,a);let d=1/(p+v+f);return o=v*d,a=f*d,e.copy(i).addScaledVector(es,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},wr={h:0,s:0,l:0};function da(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Vt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Vt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Vt.workingColorSpace){if(t=rl(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=da(o,r,t+1/3),this.g=da(o,r,t),this.b=da(o,r,t-1/3)}return Vt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=au[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Vt.fromWorkingColorSpace(De.copy(this),t),Math.round(Te(De.r*255,0,255))*65536+Math.round(Te(De.g*255,0,255))*256+Math.round(Te(De.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vt.workingColorSpace){Vt.fromWorkingColorSpace(De.copy(this),e);let i=De.r,s=De.g,r=De.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Fe){Vt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,i=De.g,s=De.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(wr);let i=tr(ln.h,wr.h,e),s=tr(ln.s,wr.s,e),r=tr(ln.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new ft;ft.NAMES=au;var up=0,$i=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Qi(),this.name="",this.blending=ps,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=wa,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wn,this.stencilZFail=Wn,this.stencilZPass=Wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sa&&(i.blendSrc=this.blendSrc),this.blendDst!==wa&&(i.blendDst=this.blendDst),this.blendEquation!==Rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Re=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new T,Ar=new tt,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}};var so=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Dt=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},dp=0,di=new Ct,pa=new $e,ns=new T,si=new Ji,Bs=new Ji,He=new T,ae=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(si.min,Bs.min),si.expandByPoint(He),He.addVectors(si.max,Bs.max),si.expandByPoint(He)):(si.expandByPoint(Bs.min),si.expandByPoint(Bs.max))}si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)He.fromBufferAttribute(a,l),c&&(ns.fromBufferAttribute(t,l),He.add(ns)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<i.count;H++)a[H]=new T,c[H]=new T;let l=new T,u=new T,h=new T,f=new tt,m=new tt,g=new tt,v=new T,p=new T;function d(H,_,x){l.fromBufferAttribute(i,H),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,x),f.fromBufferAttribute(r,H),m.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),u.sub(l),h.sub(l),m.sub(f),g.sub(f);let k=1/(m.x*g.y-g.x*m.y);isFinite(k)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(k),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(k),a[H].add(v),a[_].add(v),a[x].add(v),c[H].add(p),c[_].add(p),c[x].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let H=0,_=I.length;H<_;++H){let x=I[H],k=x.start,C=x.count;for(let P=k,U=k+C;P<U;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new T,M=new T,A=new T,$=new T;function w(H){A.fromBufferAttribute(s,H),$.copy(A);let _=a[H];y.copy(_),y.sub(A.multiplyScalar(A.dot(_))).normalize(),M.crossVectors($,_);let k=M.dot(c[H])<0?-1:1;o.setXYZW(H,y.x,y.y,y.z,k)}for(let H=0,_=I.length;H<_;++H){let x=I[H],k=x.start,C=x.count;for(let P=k,U=k+C;P<U;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,u=new T,h=new T;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[m++]}return new ye(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=t(f,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new Ct,Sn=new On,Hr=new tn,rh=new T,Tr=new T,Rr=new T,kr=new T,fa=new T,Fr=new T,oh=new T,Cr=new T,Ft=class extends $e{constructor(t=new ae,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(fa.fromBufferAttribute(h,t),o?Fr.addScaledVector(fa,u):Fr.addScaledVector(fa.sub(e),u))}e.add(Fr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Sn.copy(t.ray).recast(t.near),!(Hr.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(Hr,rh)===null||Sn.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),Sn.copy(t.ray).applyMatrix4(sh),!(i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sn)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=o[p.materialIndex],I=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=I,A=y;M<A;M+=3){let $=a.getX(M),w=a.getX(M+1),H=a.getX(M+2);s=Or(this,d,t,i,l,u,h,$,w,H),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let I=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=Or(this,o,t,i,l,u,h,I,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=o[p.materialIndex],I=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=I,A=y;M<A;M+=3){let $=M,w=M+1,H=M+2;s=Or(this,d,t,i,l,u,h,$,w,H),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let I=p,y=p+1,M=p+2;s=Or(this,o,t,i,l,u,h,I,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pp(n,t,e,i,s,r,o,a){let c;if(t.side===Ee?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Cr.copy(a),Cr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Cr);return l<e.near||l>e.far?null:{distance:l,point:Cr.clone(),object:n}}function Or(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Tr),n.getVertexPosition(c,Rr),n.getVertexPosition(l,kr);let u=pp(n,t,e,i,Tr,Rr,kr,oh);if(u){let h=new T;dn.getBarycoord(oh,Tr,Rr,kr,h),s&&(u.uv=dn.getInterpolatedAttribute(s,a,c,l,h,new tt)),r&&(u.uv1=dn.getInterpolatedAttribute(r,a,c,l,h,new tt)),o&&(u.normal=dn.getInterpolatedAttribute(o,a,c,l,h,new T),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new T,materialIndex:0};dn.getNormal(Tr,Rr,kr,f.normal),u.face=f,u.barycoord=h}return u}var en=class n extends ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function g(v,p,d,I,y,M,A,$,w,H,_){let x=M/w,k=A/H,C=M/2,P=A/2,U=$/2,V=w+1,Z=H+1,j=0,B=0,ot=new T;for(let dt=0;dt<Z;dt++){let Mt=dt*k-P;for(let Nt=0;Nt<V;Nt++){let jt=Nt*x-C;ot[v]=jt*I,ot[p]=Mt*y,ot[d]=U,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[p]=0,ot[d]=$>0?1:-1,u.push(ot.x,ot.y,ot.z),h.push(Nt/w),h.push(1-dt/H),j+=1}}for(let dt=0;dt<H;dt++)for(let Mt=0;Mt<w;Mt++){let Nt=f+Mt+V*dt,jt=f+Mt+V*(dt+1),W=f+(Mt+1)+V*(dt+1),et=f+(Mt+1)+V*dt;c.push(Nt,jt,et),c.push(jt,W,et),B+=6}a.addGroup(m,B,_),m+=B,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Le(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function fp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Gi={clone:_s,merge:Le},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hn=new T,ah=new tt,ch=new tt,Ce=class extends oo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hn.x,hn.y).multiplyScalar(-t/hn.z),hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hn.x,hn.y).multiplyScalar(-t/hn.z)}getViewSize(t,e){return this.getViewBounds(t,ah,ch),e.subVectors(ch,ah)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,fc=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Ce(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Ce(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Ce(ss,rs,t,e);a.layers=this.layers,this.add(a);let c=new Ce(ss,rs,t,e);c.layers=this.layers,this.add(c);let l=new Ce(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ao=class extends Ke{constructor(t,e,i,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mc=class extends xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ee,blending:Ci});r.uniforms.tEquirect.value=e;let o=new Ft(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=oi),new fc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ma=new T,Mp=new T,vp=new kt,ri=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ma.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ma),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vp.getNormalMatrix(t),s=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wn=new tn,br=new T,rr=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,o=new ri){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],I=s[13],y=s[14],M=s[15];if(i[0].setComponents(c-r,f-l,p-m,M-d).normalize(),i[1].setComponents(c+r,f+l,p+m,M+d).normalize(),i[2].setComponents(c+o,f+u,p+g,M+I).normalize(),i[3].setComponents(c-o,f-u,p-g,M-I).normalize(),i[4].setComponents(c-a,f-h,p-v,M-y).normalize(),e===zi)i[5].setComponents(c+a,f+h,p+v,M+y).normalize();else if(e===to)i[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){return wn.center.set(0,0,0),wn.radius=.7071067811865476,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ip(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let v=h[m];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Oe=class n extends ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,m=[],g=[],v=[],p=[];for(let d=0;d<u;d++){let I=d*f-o;for(let y=0;y<l;y++){let M=y*h-r;g.push(M,-I,0),v.push(0,0,1),p.push(y/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let I=0;I<a;I++){let y=I+l*d,M=I+l*(d+1),A=I+1+l*(d+1),$=I+1+l*d;m.push(y,M,$),m.push(M,A,$)}this.setIndex(m),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cf=`#ifdef USE_GRADIENTMAP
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
}`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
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
#endif`,If=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rm=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Nm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,qm=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Wm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:yp,alphahash_pars_fragment:xp,alphamap_fragment:_p,alphamap_pars_fragment:Ep,alphatest_fragment:$p,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Ap,batching_pars_vertex:Hp,batching_vertex:Tp,begin_vertex:Rp,beginnormal_vertex:kp,bsdfs:Fp,iridescence_fragment:Cp,bumpmap_pars_fragment:Op,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Up,color_fragment:Np,color_pars_fragment:Dp,color_pars_vertex:qp,color_vertex:Zp,common:Vp,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Wp,emissivemap_fragment:zp,emissivemap_pars_fragment:Qp,colorspace_fragment:Yp,colorspace_pars_fragment:Xp,envmap_fragment:jp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:tf,envmap_pars_vertex:ef,envmap_physical_pars_fragment:pf,envmap_vertex:nf,fog_vertex:sf,fog_pars_vertex:rf,fog_fragment:of,fog_pars_fragment:af,gradientmap_pars_fragment:cf,lightmap_pars_fragment:lf,lights_lambert_fragment:hf,lights_lambert_pars_fragment:uf,lights_pars_begin:df,lights_toon_fragment:ff,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:Mf,lights_physical_fragment:vf,lights_physical_pars_fragment:If,lights_fragment_begin:yf,lights_fragment_maps:xf,lights_fragment_end:_f,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:$f,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:wf,map_fragment:Af,map_pars_fragment:Hf,map_particle_fragment:Tf,map_particle_pars_fragment:Rf,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Ff,morphinstance_vertex:Cf,morphcolor_vertex:Of,morphnormal_vertex:bf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Pf,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Df,normal_pars_vertex:qf,normal_vertex:Zf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Wf,opaque_fragment:zf,packing:Qf,premultiplied_alpha_fragment:Yf,project_vertex:Xf,dithering_fragment:jf,dithering_pars_fragment:Jf,roughnessmap_fragment:tm,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:im,shadowmap_pars_vertex:nm,shadowmap_vertex:sm,shadowmask_pars_fragment:rm,skinbase_vertex:om,skinning_pars_vertex:am,skinning_vertex:cm,skinnormal_vertex:lm,specularmap_fragment:hm,specularmap_pars_fragment:um,tonemapping_fragment:dm,tonemapping_pars_fragment:pm,transmission_fragment:fm,transmission_pars_fragment:mm,uv_pars_fragment:gm,uv_pars_vertex:Mm,uv_vertex:vm,worldpos_vertex:Im,background_vert:ym,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:Em,cube_vert:$m,cube_frag:Sm,depth_vert:wm,depth_frag:Am,distanceRGBA_vert:Hm,distanceRGBA_frag:Tm,equirect_vert:Rm,equirect_frag:km,linedashed_vert:Fm,linedashed_frag:Cm,meshbasic_vert:Om,meshbasic_frag:bm,meshlambert_vert:Gm,meshlambert_frag:Pm,meshmatcap_vert:Um,meshmatcap_frag:Nm,meshnormal_vert:Dm,meshnormal_frag:qm,meshphong_vert:Zm,meshphong_frag:Vm,meshphysical_vert:Bm,meshphysical_frag:Lm,meshtoon_vert:Km,meshtoon_frag:Wm,points_vert:zm,points_frag:Qm,shadow_vert:Ym,shadow_frag:Xm,sprite_vert:jm,sprite_frag:Jm},rt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ki={basic:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Le([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Le([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Le([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Le([rt.points,rt.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Le([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Le([rt.common,rt.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Le([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Le([rt.sprite,rt.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Le([rt.common,rt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Le([rt.lights,rt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ki.physical={uniforms:Le([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Gr={r:0,b:0,g:0},An=new bi,t0=new Ct;function e0(n,t,e,i,s,r,o){let a=new ft(0),c=r===!0?0:1,l,u,h=null,f=0,m=null;function g(I){let y=I.isScene===!0?I.background:null;return y&&y.isTexture&&(y=(I.backgroundBlurriness>0?e:t).get(y)),y}function v(I){let y=!1,M=g(I);M===null?d(a,c):M&&M.isColor&&(d(M,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(I,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Eo)?(u===void 0&&(u=new Ft(new en(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:_s(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,$,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),An.copy(y.backgroundRotation),An.x*=-1,An.y*=-1,An.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(An.y*=-1,An.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(An)),u.material.toneMapped=Vt.getTransfer(M.colorSpace)!==ee,(h!==M||f!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,m=n.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ft(new Oe(2,2),new Qt({name:"BackgroundMaterial",uniforms:_s(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Vt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,m=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function d(I,y){I.getRGB(Gr,cu(n)),i.buffers.color.setClear(Gr.r,Gr.g,Gr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(I,y=1){a.set(I),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,d(a,c)},render:v,addToRenderList:p}}function i0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(x,k,C,P,U){let V=!1,Z=h(P,C,k);r!==Z&&(r=Z,l(r.object)),V=m(x,P,C,U),V&&g(x,P,C,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(x,k,C,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,k,C){let P=C.wireframe===!0,U=i[x.id];U===void 0&&(U={},i[x.id]=U);let V=U[k.id];V===void 0&&(V={},U[k.id]=V);let Z=V[P];return Z===void 0&&(Z=f(c()),V[P]=Z),Z}function f(x){let k=[],C=[],P=[];for(let U=0;U<e;U++)k[U]=0,C[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:C,attributeDivisors:P,object:x,attributes:{},index:null}}function m(x,k,C,P){let U=r.attributes,V=k.attributes,Z=0,j=C.getAttributes();for(let B in j)if(j[B].location>=0){let dt=U[B],Mt=V[B];if(Mt===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(Mt=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(Mt=x.instanceColor)),dt===void 0||dt.attribute!==Mt||Mt&&dt.data!==Mt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==P}function g(x,k,C,P){let U={},V=k.attributes,Z=0,j=C.getAttributes();for(let B in j)if(j[B].location>=0){let dt=V[B];dt===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor));let Mt={};Mt.attribute=dt,dt&&dt.data&&(Mt.data=dt.data),U[B]=Mt,Z++}r.attributes=U,r.attributesNum=Z,r.index=P}function v(){let x=r.newAttributes;for(let k=0,C=x.length;k<C;k++)x[k]=0}function p(x){d(x,0)}function d(x,k){let C=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;C[x]=1,P[x]===0&&(n.enableVertexAttribArray(x),P[x]=1),U[x]!==k&&(n.vertexAttribDivisor(x,k),U[x]=k)}function I(){let x=r.newAttributes,k=r.enabledAttributes;for(let C=0,P=k.length;C<P;C++)k[C]!==x[C]&&(n.disableVertexAttribArray(C),k[C]=0)}function y(x,k,C,P,U,V,Z){Z===!0?n.vertexAttribIPointer(x,k,C,U,V):n.vertexAttribPointer(x,k,C,P,U,V)}function M(x,k,C,P){v();let U=P.attributes,V=C.getAttributes(),Z=k.defaultAttributeValues;for(let j in V){let B=V[j];if(B.location>=0){let ot=U[j];if(ot===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){let dt=ot.normalized,Mt=ot.itemSize,Nt=t.get(ot);if(Nt===void 0)continue;let jt=Nt.buffer,W=Nt.type,et=Nt.bytesPerElement,nt=W===n.INT||W===n.UNSIGNED_INT||ot.gpuType===jc;if(ot.isInterleavedBufferAttribute){let st=ot.data,$t=st.stride,Ht=ot.offset;if(st.isInstancedInterleavedBuffer){for(let qt=0;qt<B.locationSize;qt++)d(B.location+qt,st.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let qt=0;qt<B.locationSize;qt++)p(B.location+qt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let qt=0;qt<B.locationSize;qt++)y(B.location+qt,Mt/B.locationSize,W,dt,$t*et,(Ht+Mt/B.locationSize*qt)*et,nt)}else{if(ot.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)d(B.location+st,ot.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<B.locationSize;st++)p(B.location+st);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let st=0;st<B.locationSize;st++)y(B.location+st,Mt/B.locationSize,W,dt,Mt*et,Mt/B.locationSize*st*et,nt)}}else if(Z!==void 0){let dt=Z[j];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(B.location,dt);break;case 3:n.vertexAttrib3fv(B.location,dt);break;case 4:n.vertexAttrib4fv(B.location,dt);break;default:n.vertexAttrib1fv(B.location,dt)}}}}I()}function A(){H();for(let x in i){let k=i[x];for(let C in k){let P=k[C];for(let U in P)u(P[U].object),delete P[U];delete k[C]}delete i[x]}}function $(x){if(i[x.id]===void 0)return;let k=i[x.id];for(let C in k){let P=k[C];for(let U in P)u(P[U].object),delete P[U];delete k[C]}delete i[x.id]}function w(x){for(let k in i){let C=i[k];if(C[x.id]===void 0)continue;let P=C[x.id];for(let U in P)u(P[U].object),delete P[U];delete C[x.id]}}function H(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:$,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:p,disableUnusedAttributes:I}}function n0(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,i,1)}function c(l,u,h,f){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Ei&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let H=w===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Xi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Fi&&!H)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,$=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:I,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:A,maxSamples:$}}function r0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ri,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let I=r?0:i,y=I*4,M=d.clippingState||null;c.value=M,M=u(g,f,y,m);for(let A=0;A!==y;++A)M[A]=e[A];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,g){let v=h!==null?h.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let d=m+v*4,I=f.matrixWorldInverse;a.getNormalMatrix(I),(p===null||p.length<d)&&(p=new Float32Array(d));for(let y=0,M=m;y!==v;++y,M+=4)o.copy(h[y]).applyMatrix4(I,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function o0(n){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=vs:a===ba&&(o.mapping=Is),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===ba)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Es=class extends oo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,lh=[.125,.215,.35,.446,.526,.582],kn=20,ga=new Es,hh=new ft,Ma=null,va=0,Ia=0,ya=!1,Tn=(1+Math.sqrt(5))/2,os=1/Tn,uh=[new T(-Tn,os,0),new T(Tn,os,0),new T(-os,0,Tn),new T(os,0,Tn),new T(0,Tn,-os),new T(0,Tn,os),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],$s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ma=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,va,Ia),this._renderer.xr.enabled=ya,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),va=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Ze,format:Ei,colorSpace:Fs,depthBuffer:!1},s=dh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a0(r)),this._blurMaterial=c0(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,ga)}_sceneToCubeUV(t,e,i,s){let a=new Ce(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(hh),u.toneMapping=pn,u.autoClear=!1;let m=new Re({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),g=new Ft(new en,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(hh),v=!0);for(let d=0;d<6;d++){let I=d%3;I===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):I===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;Pr(s,I*y,d>2?y:0,y,y),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vs||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Pr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ga)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=uh[(s-r-1)%uh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ft(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*kn-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):kn;p>kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${kn}`);let d=[],I=0;for(let w=0;w<kn;++w){let H=w/v,_=Math.exp(-H*H/2);d.push(_),w===0?I+=_:w<p&&(I+=2*_)}for(let w=0;w<d.length;w++)d[w]=d[w]/I;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let M=this._sizeLods[s],A=3*M*(s>y-ds?s-y+ds:0),$=4*(this._cubeSize-M);Pr(e,A,$,3*M,2*M),c.setRenderTarget(e),c.render(h,ga)}};function a0(n){let t=[],e=[],i=[],s=n,r=n-ds+1+lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ds?c=lh[o-n+ds-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,p=2,d=1,I=new Float32Array(v*g*m),y=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let $=0;$<m;$++){let w=$%3*2/3-1,H=$>2?0:-1,_=[w,H,0,w+2/3,H,0,w+2/3,H+1,0,w,H,0,w+2/3,H+1,0,w,H+1,0];I.set(_,v*g*$),y.set(f,p*g*$);let x=[$,$,$,$,$,$];M.set(x,d*g*$)}let A=new ae;A.setAttribute("position",new ye(I,v)),A.setAttribute("uv",new ye(y,p)),A.setAttribute("faceIndex",new ye(M,d)),t.push(A),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function dh(n,t,e){let i=new xe(n,t,e);return i.texture.mapping=Eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c0(n,t,e){let i=new Float32Array(kn),s=new T(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ph(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function fh(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function l0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===ba,u=c===vs||c===Is;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new $s(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new $s(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function h0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u0(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let v=m[g];for(let p=0,d=v.length;p<d;p++)t.update(v[p],n.ARRAY_BUFFER)}}function l(h){let f=[],m=h.index,g=h.attributes.position,v=0;if(m!==null){let I=m.array;v=m.version;for(let y=0,M=I.length;y<M;y+=3){let A=I[y+0],$=I[y+1],w=I[y+2];f.push(A,$,$,w,w,A)}}else if(g!==void 0){let I=g.array;v=g.version;for(let y=0,M=I.length/3-1;y<M;y+=3){let A=y+0,$=y+1,w=y+2;f.push(A,$,$,w,w,A)}}else return;let p=new(ou(f)?ro:so)(f,1);p.version=v;let d=r.get(h);d&&t.remove(d),r.set(h,p)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function d0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function l(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),e.update(m,i,g))}function u(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,i,1)}function h(f,m,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,v,0,g);let d=0;for(let I=0;I<g;I++)d+=m[I]*v[I];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function p0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function f0(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let _=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let $=new Float32Array(M*A*4*h),w=new io($,M,A,h);w.type=Fi,w.needsUpdate=!0;let H=y*4;for(let x=0;x<h;x++){let k=p[x],C=d[x],P=I[x],U=M*A*4*x;for(let V=0;V<k.count;V++){let Z=V*H;m===!0&&(s.fromBufferAttribute(k,V),$[U+Z+0]=s.x,$[U+Z+1]=s.y,$[U+Z+2]=s.z,$[U+Z+3]=0),g===!0&&(s.fromBufferAttribute(C,V),$[U+Z+4]=s.x,$[U+Z+5]=s.y,$[U+Z+6]=s.z,$[U+Z+7]=0),v===!0&&(s.fromBufferAttribute(P,V),$[U+Z+8]=s.x,$[U+Z+9]=s.y,$[U+Z+10]=s.z,$[U+Z+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new tt(M,A)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function m0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var co=class extends Ke{constructor(t,e,i,s,r,o,a,c,l,u=fs){if(u!==fs&&u!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===fs&&(i=Cn),i===void 0&&u===xs&&(i=ys),super(null,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ai,this.minFilter=c!==void 0?c:ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hu=new Ke,mh=new co(1,1),uu=new io,du=new pc,pu=new ao,gh=[],Mh=[],vh=new Float32Array(16),Ih=new Float32Array(9),yh=new Float32Array(4);function Cs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function we(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function So(n,t){let e=Mh[t];e===void 0&&(e=new Int32Array(t),Mh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function g0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function M0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),we(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),we(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),we(e,t)}}function y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;yh.set(i),n.uniformMatrix2fv(this.addr,!1,yh),we(e,i)}}function x0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),we(e,i)}}function _0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;vh.set(i),n.uniformMatrix4fv(this.addr,!1,vh),we(e,i)}}function E0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),we(e,t)}}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),we(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),we(e,t)}}function A0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),we(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),we(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),we(e,t)}}function k0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mh.compareFunction=su,r=mh):r=hu,e.setTexture2D(t||r,s)}function F0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||du,s)}function C0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||pu,s)}function O0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uu,s)}function b0(n){switch(n){case 5126:return g0;case 35664:return M0;case 35665:return v0;case 35666:return I0;case 35674:return y0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return E0;case 35667:case 35671:return $0;case 35668:case 35672:return S0;case 35669:case 35673:return w0;case 5125:return A0;case 36294:return H0;case 36295:return T0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return O0}}function G0(n,t){n.uniform1fv(this.addr,t)}function P0(n,t){let e=Cs(t,this.size,2);n.uniform2fv(this.addr,e)}function U0(n,t){let e=Cs(t,this.size,3);n.uniform3fv(this.addr,e)}function N0(n,t){let e=Cs(t,this.size,4);n.uniform4fv(this.addr,e)}function D0(n,t){let e=Cs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function q0(n,t){let e=Cs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z0(n,t){let e=Cs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V0(n,t){n.uniform1iv(this.addr,t)}function B0(n,t){n.uniform2iv(this.addr,t)}function L0(n,t){n.uniform3iv(this.addr,t)}function K0(n,t){n.uniform4iv(this.addr,t)}function W0(n,t){n.uniform1uiv(this.addr,t)}function z0(n,t){n.uniform2uiv(this.addr,t)}function Q0(n,t){n.uniform3uiv(this.addr,t)}function Y0(n,t){n.uniform4uiv(this.addr,t)}function X0(n,t,e){let i=this.cache,s=t.length,r=So(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hu,r[o])}function j0(n,t,e){let i=this.cache,s=t.length,r=So(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||du,r[o])}function J0(n,t,e){let i=this.cache,s=t.length,r=So(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pu,r[o])}function tg(n,t,e){let i=this.cache,s=t.length,r=So(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uu,r[o])}function eg(n){switch(n){case 5126:return G0;case 35664:return P0;case 35665:return U0;case 35666:return N0;case 35674:return D0;case 35675:return q0;case 35676:return Z0;case 5124:case 35670:return V0;case 35667:case 35671:return B0;case 35668:case 35672:return L0;case 35669:case 35673:return K0;case 5125:return W0;case 36294:return z0;case 36295:return Q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return tg}}var gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=b0(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xa=/(\w+)(\])?(\[|\.)?/g;function xh(n,t){n.seq.push(t),n.map[t.id]=t}function ig(n,t,e){let i=n.name,s=i.length;for(xa.lastIndex=0;;){let r=xa.exec(i),o=xa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xh(e,l===void 0?new gc(a,n,t):new Mc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new vc(a),xh(e,h)),e=h}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function _h(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ng=37297,sg=0;function rg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Eh=new kt;function og(n){Vt._getMatrix(Eh,Vt.workingColorSpace,n);let t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(n)){case $o:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $h(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rg(n.getShaderSource(t),o)}else return s}function ag(n,t){let e=og(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cg(n,t){let e;switch(t){case Wc:e="Linear";break;case zc:e="Reinhard";break;case Qc:e="Cineon";break;case hr:e="ACESFilmic";break;case Yc:e="AgX";break;case Xc:e="Neutral";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ur=new T;function lg(){Vt.getLuminanceCoefficients(Ur);let n=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function ug(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function js(n){return n!==""}function Sh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(pg,mg)}var fg=new Map;function mg(n,t){let e=Pt[t];if(e===void 0){let i=fg.get(t);if(i!==void 0)e=Pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(n){return n.replace(gg,Mg)}function Mg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function vg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case Is:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function _g(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Eg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vg(e),l=Ig(e),u=yg(e),h=xg(e),f=_g(e),m=hg(e),g=ug(r),v=s.createProgram(),p,d,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),d.length>0&&(d+=`
`)):(p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),d=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?Pt.tonemapping_pars_fragment:"",e.toneMapping!==pn?cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Ic(o),o=Sh(o,e),o=wh(o,e),a=Ic(a),a=Sh(a,e),a=wh(a,e),o=Ah(o),a=Ah(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=I+p+o,M=I+d+a,A=_h(s,s.VERTEX_SHADER,y),$=_h(s,s.FRAGMENT_SHADER,M);s.attachShader(v,A),s.attachShader(v,$),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(k){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog($).trim(),V=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,$);else{let j=$h(s,A,"vertex"),B=$h(s,$,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+C+`
`+j+`
`+B)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||U==="")&&(Z=!1);Z&&(k.diagnostics={runnable:V,programLog:C,vertexShader:{log:P,prefix:p},fragmentShader:{log:U,prefix:d}})}s.deleteShader(A),s.deleteShader($),H=new gs(s,v),_=dg(s,v)}let H;this.getUniforms=function(){return H===void 0&&w(this),H};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,ng)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=$,this}var $g=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xc(t),e.set(t,i)),i}},xc=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Sg(n,t,e,i,s,r,o){let a=new no,c=new yc,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,x,k,C,P){let U=C.fog,V=P.geometry,Z=_.isMeshStandardMaterial?C.environment:null,j=(_.isMeshStandardMaterial?e:t).get(_.envMap||Z),B=j&&j.mapping===Eo?j.image.height:null,ot=g[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=dt!==void 0?dt.length:0,Nt=0;V.morphAttributes.position!==void 0&&(Nt=1),V.morphAttributes.normal!==void 0&&(Nt=2),V.morphAttributes.color!==void 0&&(Nt=3);let jt,W,et,nt;if(ot){let ie=ki[ot];jt=ie.vertexShader,W=ie.fragmentShader}else jt=_.vertexShader,W=_.fragmentShader,c.update(_),et=c.getVertexShaderID(_),nt=c.getFragmentShaderID(_);let st=n.getRenderTarget(),$t=n.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,qt=P.isBatchedMesh===!0,me=!!_.map,Wt=!!_.matcap,Me=!!j,G=!!_.aoMap,hi=!!_.lightMap,Bt=!!_.bumpMap,Lt=!!_.normalMap,wt=!!_.displacementMap,he=!!_.emissiveMap,St=!!_.metalnessMap,R=!!_.roughnessMap,E=_.anisotropy>0,N=_.clearcoat>0,Q=_.dispersion>0,X=_.iridescence>0,z=_.sheen>0,_t=_.transmission>0,ct=E&&!!_.anisotropyMap,pt=N&&!!_.clearcoatMap,zt=N&&!!_.clearcoatNormalMap,J=N&&!!_.clearcoatRoughnessMap,mt=X&&!!_.iridescenceMap,At=X&&!!_.iridescenceThicknessMap,Tt=z&&!!_.sheenColorMap,gt=z&&!!_.sheenRoughnessMap,Kt=!!_.specularMap,Gt=!!_.specularColorMap,ce=!!_.specularIntensityMap,F=_t&&!!_.transmissionMap,at=_t&&!!_.thicknessMap,L=!!_.gradientMap,Y=!!_.alphaMap,ut=_.alphaTest>0,lt=!!_.alphaHash,Ot=!!_.extensions,ge=pn;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Ue={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:jt,fragmentShader:W,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:qt,batchingColor:qt&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Fs,alphaToCoverage:!!_.alphaToCoverage,map:me,matcap:Wt,envMap:Me,envMapMode:Me&&j.mapping,envMapCubeUVHeight:B,aoMap:G,lightMap:hi,bumpMap:Bt,normalMap:Lt,displacementMap:f&&wt,emissiveMap:he,normalMapObjectSpace:Lt&&_.normalMapType===Hd,normalMapTangentSpace:Lt&&_.normalMapType===nu,metalnessMap:St,roughnessMap:R,anisotropy:E,anisotropyMap:ct,clearcoat:N,clearcoatMap:pt,clearcoatNormalMap:zt,clearcoatRoughnessMap:J,dispersion:Q,iridescence:X,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:z,sheenColorMap:Tt,sheenRoughnessMap:gt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:ce,transmission:_t,transmissionMap:F,thicknessMap:at,gradientMap:L,opaque:_.transparent===!1&&_.blending===ps&&_.alphaToCoverage===!1,alphaMap:Y,alphaTest:ut,alphaHash:lt,combine:_.combine,mapUv:me&&v(_.map.channel),aoMapUv:G&&v(_.aoMap.channel),lightMapUv:hi&&v(_.lightMap.channel),bumpMapUv:Bt&&v(_.bumpMap.channel),normalMapUv:Lt&&v(_.normalMap.channel),displacementMapUv:wt&&v(_.displacementMap.channel),emissiveMapUv:he&&v(_.emissiveMap.channel),metalnessMapUv:St&&v(_.metalnessMap.channel),roughnessMapUv:R&&v(_.roughnessMap.channel),anisotropyMapUv:ct&&v(_.anisotropyMap.channel),clearcoatMapUv:pt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:At&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(_.sheenRoughnessMap.channel),specularMapUv:Kt&&v(_.specularMap.channel),specularColorMapUv:Gt&&v(_.specularColorMap.channel),specularIntensityMapUv:ce&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:at&&v(_.thicknessMap.channel),alphaMapUv:Y&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Lt||E),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(me||Y),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:$t,skinning:P.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:me&&_.map.isVideoTexture===!0&&Vt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===re,flipSided:_.side===Ee,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ot&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&_.extensions.multiDraw===!0||qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function d(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)x.push(k),x.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(I(x,_),y(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function I(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function y(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let x=g[_.type],k;if(x){let C=ki[x];k=Gi.clone(C.uniforms)}else k=_.uniforms;return k}function A(_,x){let k;for(let C=0,P=u.length;C<P;C++){let U=u[C];if(U.cacheKey===x){k=U,++k.usedTimes;break}}return k===void 0&&(k=new Eg(n,x,_,r),u.push(k)),k}function $(_){if(--_.usedTimes===0){let x=u.indexOf(_);u[x]=u[u.length-1],u.pop(),_.destroy()}}function w(_){c.remove(_)}function H(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:A,releaseProgram:$,releaseShaderCache:w,programs:u,dispose:H}}function wg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ag(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Th(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,m,g,v,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=p),t++,d}function a(h,f,m,g,v,p){let d=o(h,f,m,g,v,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(h,f,m,g,v,p){let d=o(h,f,m,g,v,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||Ag),i.length>1&&i.sort(f||Th),s.length>1&&s.sort(f||Th)}function u(){for(let h=t,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Hg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rh,n.set(i,[o])):s>=r.length?(o=new Rh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new ft};break;case"SpotLight":e={position:new T,direction:new T,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new T,halfWidth:new T,halfHeight:new T};break}return n[t.id]=e,e}}}function Rg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kg=0;function Fg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cg(n){let t=new Tg,e=Rg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new T);let s=new T,r=new Ct,o=new Ct;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,I=0,y=0,M=0,A=0,$=0,w=0;l.sort(Fg);for(let _=0,x=l.length;_<x;_++){let k=l[_],C=k.color,P=k.intensity,U=k.distance,V=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=C.r*P,h+=C.g*P,f+=C.b*P;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(k.sh.coefficients[Z],P);w++}else if(k.isDirectionalLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,B=e.get(k);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=k.shadow.matrix,I++}i.directional[m]=Z,m++}else if(k.isSpotLight){let Z=t.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(C).multiplyScalar(P),Z.distance=U,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,i.spot[v]=Z;let j=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,j.updateMatrices(k),k.castShadow&&$++),i.spotLightMatrix[v]=j.matrix,k.castShadow){let B=e.get(k);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=V,M++}v++}else if(k.isRectAreaLight){let Z=t.get(k);Z.color.copy(C).multiplyScalar(P),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),i.rectArea[p]=Z,p++}else if(k.isPointLight){let Z=t.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){let j=k.shadow,B=e.get(k);B.shadowIntensity=j.intensity,B.shadowBias=j.bias,B.shadowNormalBias=j.normalBias,B.shadowRadius=j.radius,B.shadowMapSize=j.mapSize,B.shadowCameraNear=j.camera.near,B.shadowCameraFar=j.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=k.shadow.matrix,y++}i.point[g]=Z,g++}else if(k.isHemisphereLight){let Z=t.get(k);Z.skyColor.copy(k.color).multiplyScalar(P),Z.groundColor.copy(k.groundColor).multiplyScalar(P),i.hemi[d]=Z,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let H=i.hash;(H.directionalLength!==m||H.pointLength!==g||H.spotLength!==v||H.rectAreaLength!==p||H.hemiLength!==d||H.numDirectionalShadows!==I||H.numPointShadows!==y||H.numSpotShadows!==M||H.numSpotMaps!==A||H.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+A-$,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=$,i.numLightProbes=w,H.directionalLength=m,H.pointLength=g,H.spotLength=v,H.rectAreaLength=p,H.hemiLength=d,H.numDirectionalShadows=I,H.numPointShadows=y,H.numSpotShadows=M,H.numSpotMaps=A,H.numLightProbes=w,i.version=kg++)}function c(l,u){let h=0,f=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let d=0,I=l.length;d<I;d++){let y=l[d];if(y.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),h++}else if(y.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:i}}function kh(n){let t=new Cg(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Og(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kh(n),t.set(s,[a])):r>=o.length?(a=new kh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _c=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Pg(n,t,e){let i=new rr,s=new tt,r=new tt,o=new oe,a=new _c({depthPacking:Ad}),c=new Ec,l={},u=e.maxTextureSize,h={[Oi]:Ee,[Ee]:Oi,[re]:re},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:bg,fragmentShader:Gg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new ae;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let d=this.type;this.render=function($,w,H){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||$.length===0)return;let _=n.getRenderTarget(),x=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ci),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=d!==Ki&&this.type===Ki,U=d===Ki&&this.type!==Ki;for(let V=0,Z=$.length;V<Z;V++){let j=$[V],B=j.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ot=B.getFrameExtents();if(s.multiply(ot),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ot.x),s.x=r.x*ot.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ot.y),s.y=r.y*ot.y,B.mapSize.y=r.y)),B.map===null||P===!0||U===!0){let Mt=this.type!==Ki?{minFilter:ai,magFilter:ai}:{};B.map!==null&&B.map.dispose(),B.map=new xe(s.x,s.y,Mt),B.map.texture.name=j.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let dt=B.getViewportCount();for(let Mt=0;Mt<dt;Mt++){let Nt=B.getViewport(Mt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),C.viewport(o),B.updateMatrices(j,Mt),i=B.getFrustum(),M(w,H,B.camera,j,this.type)}B.isPointLightShadow!==!0&&this.type===Ki&&I(B,H),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(_,x,k)};function I($,w){let H=t.update(v);f.defines.VSM_SAMPLES!==$.blurSamples&&(f.defines.VSM_SAMPLES=$.blurSamples,m.defines.VSM_SAMPLES=$.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),$.mapPass===null&&($.mapPass=new xe(s.x,s.y)),f.uniforms.shadow_pass.value=$.map.texture,f.uniforms.resolution.value=$.mapSize,f.uniforms.radius.value=$.radius,n.setRenderTarget($.mapPass),n.clear(),n.renderBufferDirect(w,null,H,f,v,null),m.uniforms.shadow_pass.value=$.mapPass.texture,m.uniforms.resolution.value=$.mapSize,m.uniforms.radius.value=$.radius,n.setRenderTarget($.map),n.clear(),n.renderBufferDirect(w,null,H,m,v,null)}function y($,w,H,_){let x=null,k=H.isPointLight===!0?$.customDistanceMaterial:$.customDepthMaterial;if(k!==void 0)x=k;else if(x=H.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let C=x.uuid,P=w.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let V=U[P];V===void 0&&(V=x.clone(),U[P]=V,w.addEventListener("dispose",A)),x=V}if(x.visible=w.visible,x.wireframe=w.wireframe,_===Ki?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:h[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,H.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let C=n.properties.get(x);C.light=H}return x}function M($,w,H,_,x){if($.visible===!1)return;if($.layers.test(w.layers)&&($.isMesh||$.isLine||$.isPoints)&&($.castShadow||$.receiveShadow&&x===Ki)&&(!$.frustumCulled||i.intersectsObject($))){$.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,$.matrixWorld);let P=t.update($),U=$.material;if(Array.isArray(U)){let V=P.groups;for(let Z=0,j=V.length;Z<j;Z++){let B=V[Z],ot=U[B.materialIndex];if(ot&&ot.visible){let dt=y($,ot,_,x);$.onBeforeShadow(n,$,w,H,P,dt,B),n.renderBufferDirect(H,null,P,dt,$,B),$.onAfterShadow(n,$,w,H,P,dt,B)}}}else if(U.visible){let V=y($,U,_,x);$.onBeforeShadow(n,$,w,H,P,V,null),n.renderBufferDirect(H,null,P,V,$,null),$.onAfterShadow(n,$,w,H,P,V,null)}}let C=$.children;for(let P=0,U=C.length;P<U;P++)M(C[P],w,H,_,x)}function A($){$.target.removeEventListener("dispose",A);for(let H in l){let _=l[H],x=$.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Ug={[Aa]:Ha,[Ta]:Fa,[Ra]:Ca,[Ms]:ka,[Ha]:Aa,[Fa]:Ta,[Ca]:Ra,[ka]:Ms};function Ng(n,t){function e(){let F=!1,at=new oe,L=null,Y=new oe(0,0,0,0);return{setMask:function(ut){L!==ut&&!F&&(n.colorMask(ut,ut,ut,ut),L=ut)},setLocked:function(ut){F=ut},setClear:function(ut,lt,Ot,ge,Ue){Ue===!0&&(ut*=ge,lt*=ge,Ot*=ge),at.set(ut,lt,Ot,ge),Y.equals(at)===!1&&(n.clearColor(ut,lt,Ot,ge),Y.copy(at))},reset:function(){F=!1,L=null,Y.set(-1,0,0,0)}}}function i(){let F=!1,at=!1,L=null,Y=null,ut=null;return{setReversed:function(lt){if(at!==lt){let Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let ge=ut;ut=null,this.setClear(ge)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?st(n.DEPTH_TEST):$t(n.DEPTH_TEST)},setMask:function(lt){L!==lt&&!F&&(n.depthMask(lt),L=lt)},setFunc:function(lt){if(at&&(lt=Ug[lt]),Y!==lt){switch(lt){case Aa:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Ta:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Ra:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Ca:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=lt}},setLocked:function(lt){F=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),n.clearDepth(lt),ut=lt)},reset:function(){F=!1,L=null,Y=null,ut=null,at=!1}}}function s(){let F=!1,at=null,L=null,Y=null,ut=null,lt=null,Ot=null,ge=null,Ue=null;return{setTest:function(ie){F||(ie?st(n.STENCIL_TEST):$t(n.STENCIL_TEST))},setMask:function(ie){at!==ie&&!F&&(n.stencilMask(ie),at=ie)},setFunc:function(ie,Mi,Ni){(L!==ie||Y!==Mi||ut!==Ni)&&(n.stencilFunc(ie,Mi,Ni),L=ie,Y=Mi,ut=Ni)},setOp:function(ie,Mi,Ni){(lt!==ie||Ot!==Mi||ge!==Ni)&&(n.stencilOp(ie,Mi,Ni),lt=ie,Ot=Mi,ge=Ni)},setLocked:function(ie){F=ie},setClear:function(ie){Ue!==ie&&(n.clearStencil(ie),Ue=ie)},reset:function(){F=!1,at=null,L=null,Y=null,ut=null,lt=null,Ot=null,ge=null,Ue=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,I=null,y=null,M=null,A=null,$=null,w=new ft(0,0,0),H=0,_=!1,x=null,k=null,C=null,P=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,j=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(B)[1]),Z=j>=1):B.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Z=j>=2);let ot=null,dt={},Mt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),jt=new oe().fromArray(Mt),W=new oe().fromArray(Nt);function et(F,at,L,Y){let ut=new Uint8Array(4),lt=n.createTexture();n.bindTexture(F,lt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<L;Ot++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(at+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return lt}let nt={};nt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(Ms),Bt(!1),Lt(Ol),st(n.CULL_FACE),G(Ci);function st(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function $t(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ht(F,at){return h[F]!==at?(n.bindFramebuffer(F,at),h[F]=at,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=at),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=at),!0):!1}function qt(F,at){let L=m,Y=!1;if(F){L=f.get(at),L===void 0&&(L=[],f.set(at,L));let ut=F.textures;if(L.length!==ut.length||L[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Ot=ut.length;lt<Ot;lt++)L[lt]=n.COLOR_ATTACHMENT0+lt;L.length=ut.length,Y=!0}}else L[0]!==n.BACK&&(L[0]=n.BACK,Y=!0);Y&&n.drawBuffers(L)}function me(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Wt={[Rn]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};Wt[ad]=n.MIN,Wt[cd]=n.MAX;let Me={[ld]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[Sa]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[pd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[wa]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[vd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[yd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(F,at,L,Y,ut,lt,Ot,ge,Ue,ie){if(F===Ci){v===!0&&($t(n.BLEND),v=!1);return}if(v===!1&&(st(n.BLEND),v=!0),F!==sd){if(F!==p||ie!==_){if((d!==Rn||M!==Rn)&&(n.blendEquation(n.FUNC_ADD),d=Rn,M=Rn),ie)switch(F){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ye:n.blendFunc(n.ONE,n.ONE);break;case bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ye:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}I=null,y=null,A=null,$=null,w.set(0,0,0),H=0,p=F,_=ie}return}ut=ut||at,lt=lt||L,Ot=Ot||Y,(at!==d||ut!==M)&&(n.blendEquationSeparate(Wt[at],Wt[ut]),d=at,M=ut),(L!==I||Y!==y||lt!==A||Ot!==$)&&(n.blendFuncSeparate(Me[L],Me[Y],Me[lt],Me[Ot]),I=L,y=Y,A=lt,$=Ot),(ge.equals(w)===!1||Ue!==H)&&(n.blendColor(ge.r,ge.g,ge.b,Ue),w.copy(ge),H=Ue),p=F,_=!1}function hi(F,at){F.side===re?$t(n.CULL_FACE):st(n.CULL_FACE);let L=F.side===Ee;at&&(L=!L),Bt(L),F.blending===ps&&F.transparent===!1?G(Ci):G(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Y=F.stencilWrite;a.setTest(Y),Y&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),he(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):$t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(F){x!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),x=F)}function Lt(F){F!==id?(st(n.CULL_FACE),F!==k&&(F===Ol?n.cullFace(n.BACK):F===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$t(n.CULL_FACE),k=F}function wt(F){F!==C&&(Z&&n.lineWidth(F),C=F)}function he(F,at,L){F?(st(n.POLYGON_OFFSET_FILL),(P!==at||U!==L)&&(n.polygonOffset(at,L),P=at,U=L)):$t(n.POLYGON_OFFSET_FILL)}function St(F){F?st(n.SCISSOR_TEST):$t(n.SCISSOR_TEST)}function R(F){F===void 0&&(F=n.TEXTURE0+V-1),ot!==F&&(n.activeTexture(F),ot=F)}function E(F,at,L){L===void 0&&(ot===null?L=n.TEXTURE0+V-1:L=ot);let Y=dt[L];Y===void 0&&(Y={type:void 0,texture:void 0},dt[L]=Y),(Y.type!==F||Y.texture!==at)&&(ot!==L&&(n.activeTexture(L),ot=L),n.bindTexture(F,at||nt[F]),Y.type=F,Y.texture=at)}function N(){let F=dt[ot];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(F){jt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function gt(F){W.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),W.copy(F))}function Kt(F,at){let L=l.get(at);L===void 0&&(L=new WeakMap,l.set(at,L));let Y=L.get(F);Y===void 0&&(Y=n.getUniformBlockIndex(at,F.name),L.set(F,Y))}function Gt(F,at){let Y=l.get(at).get(F);c.get(at)!==Y&&(n.uniformBlockBinding(at,Y,F.__bindingPointIndex),c.set(at,Y))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ot=null,dt={},h={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,I=null,y=null,M=null,A=null,$=null,w=new ft(0,0,0),H=0,_=!1,x=null,k=null,C=null,P=null,U=null,jt.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:$t,bindFramebuffer:Ht,drawBuffers:qt,useProgram:me,setBlending:G,setMaterial:hi,setFlipSided:Bt,setCullFace:Lt,setLineWidth:wt,setPolygonOffset:he,setScissorTest:St,activeTexture:R,bindTexture:E,unbindTexture:N,compressedTexImage2D:Q,compressedTexImage3D:X,texImage2D:mt,texImage3D:At,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:zt,texStorage3D:J,texSubImage2D:z,texSubImage3D:_t,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Tt,viewport:gt,reset:ce}}function Fh(n,t,e,i){let s=Dg(i);switch(e){case Xh:return n*t;case Jh:return n*t;case tu:return n*t*2;case el:return n*t/s.components*s.byteLength;case il:return n*t/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case nl:return n*t*2/s.components*s.byteLength;case jh:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case sl:return n*t*4/s.components*s.byteLength;case zr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Da:return Math.max(n,16)*Math.max(t,8)/4;case Pa:case Na:return Math.max(n,8)*Math.max(t,8)/2;case qa:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jr:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case iu:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ac:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dg(n){switch(n){case Xi:case zh:return{byteLength:1,components:1};case ir:case Qh:case Ze:return{byteLength:2,components:1};case Jc:case tl:return{byteLength:2,components:4};case Cn:case jc:case Fi:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qg(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):sr("canvas")}function v(R,E,N){let Q=1,X=St(R);if((X.width>N||X.height>N)&&(Q=N/Math.max(X.width,X.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let z=Math.floor(Q*X.width),_t=Math.floor(Q*X.height);h===void 0&&(h=g(z,_t));let ct=E?g(z,_t):h;return ct.width=z,ct.height=_t,ct.getContext("2d").drawImage(R,0,0,z,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+z+"x"+_t+")."),ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,E,N,Q,X=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let z=E;if(E===n.RED&&(N===n.FLOAT&&(z=n.R32F),N===n.HALF_FLOAT&&(z=n.R16F),N===n.UNSIGNED_BYTE&&(z=n.R8)),E===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.R8UI),N===n.UNSIGNED_SHORT&&(z=n.R16UI),N===n.UNSIGNED_INT&&(z=n.R32UI),N===n.BYTE&&(z=n.R8I),N===n.SHORT&&(z=n.R16I),N===n.INT&&(z=n.R32I)),E===n.RG&&(N===n.FLOAT&&(z=n.RG32F),N===n.HALF_FLOAT&&(z=n.RG16F),N===n.UNSIGNED_BYTE&&(z=n.RG8)),E===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RG8UI),N===n.UNSIGNED_SHORT&&(z=n.RG16UI),N===n.UNSIGNED_INT&&(z=n.RG32UI),N===n.BYTE&&(z=n.RG8I),N===n.SHORT&&(z=n.RG16I),N===n.INT&&(z=n.RG32I)),E===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RGB8UI),N===n.UNSIGNED_SHORT&&(z=n.RGB16UI),N===n.UNSIGNED_INT&&(z=n.RGB32UI),N===n.BYTE&&(z=n.RGB8I),N===n.SHORT&&(z=n.RGB16I),N===n.INT&&(z=n.RGB32I)),E===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),N===n.UNSIGNED_INT&&(z=n.RGBA32UI),N===n.BYTE&&(z=n.RGBA8I),N===n.SHORT&&(z=n.RGBA16I),N===n.INT&&(z=n.RGBA32I)),E===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),E===n.RGBA){let _t=X?$o:Vt.getTransfer(Q);N===n.FLOAT&&(z=n.RGBA32F),N===n.HALF_FLOAT&&(z=n.RGBA16F),N===n.UNSIGNED_BYTE&&(z=_t===ee?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function M(R,E){let N;return R?E===null||E===Cn||E===ys?N=n.DEPTH24_STENCIL8:E===Fi?N=n.DEPTH32F_STENCIL8:E===ir&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cn||E===ys?N=n.DEPTH_COMPONENT24:E===Fi?N=n.DEPTH_COMPONENT32F:E===ir&&(N=n.DEPTH_COMPONENT16),N}function A(R,E){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==ai&&R.minFilter!==oi?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function $(R){let E=R.target;E.removeEventListener("dispose",$),H(E),E.isVideoTexture&&u.delete(E)}function w(R){let E=R.target;E.removeEventListener("dispose",w),x(E)}function H(R){let E=i.get(R);if(E.__webglInit===void 0)return;let N=R.source,Q=f.get(N);if(Q){let X=Q[E.__cacheKey];X.usedTimes--,X.usedTimes===0&&_(R),Object.keys(Q).length===0&&f.delete(N)}i.remove(R)}function _(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let N=R.source,Q=f.get(N);delete Q[E.__cacheKey],o.memory.textures--}function x(R){let E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let X=0;X<E.__webglFramebuffer[Q].length;X++)n.deleteFramebuffer(E.__webglFramebuffer[Q][X]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let N=R.textures;for(let Q=0,X=N.length;Q<X;Q++){let z=i.get(N[Q]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(N[Q])}i.remove(R)}let k=0;function C(){k=0}function P(){let R=k;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function U(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function V(R,E){let N=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(N,R,E);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+E)}function Z(R,E){let N=i.get(R);if(R.version>0&&N.__version!==R.version){W(N,R,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+E)}function j(R,E){let N=i.get(R);if(R.version>0&&N.__version!==R.version){W(N,R,E);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+E)}function B(R,E){let N=i.get(R);if(R.version>0&&N.__version!==R.version){et(N,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+E)}let ot={[fn]:n.REPEAT,[Fn]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},dt={[ai]:n.NEAREST,[Sd]:n.NEAREST_MIPMAP_NEAREST,[vr]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[zo]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Mt={[Td]:n.NEVER,[bd]:n.ALWAYS,[Rd]:n.LESS,[su]:n.LEQUAL,[kd]:n.EQUAL,[Od]:n.GEQUAL,[Fd]:n.GREATER,[Cd]:n.NOTEQUAL};function Nt(R,E){if(E.type===Fi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===oi||E.magFilter===zo||E.magFilter===vr||E.magFilter===Wi||E.minFilter===oi||E.minFilter===zo||E.minFilter===vr||E.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ot[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ot[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ot[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,dt[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,dt[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ai||E.minFilter!==vr&&E.minFilter!==Wi||E.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function jt(R,E){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",$));let Q=E.source,X=f.get(Q);X===void 0&&(X={},f.set(Q,X));let z=U(E);if(z!==R.__cacheKey){X[z]===void 0&&(X[z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),X[z].usedTimes++;let _t=X[R.__cacheKey];_t!==void 0&&(X[R.__cacheKey].usedTimes--,_t.usedTimes===0&&_(E)),R.__cacheKey=z,R.__webglTexture=X[z].texture}return N}function W(R,E,N){let Q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=n.TEXTURE_3D);let X=jt(R,E),z=E.source;e.bindTexture(Q,R.__webglTexture,n.TEXTURE0+N);let _t=i.get(z);if(z.version!==_t.__version||X===!0){e.activeTexture(n.TEXTURE0+N);let ct=Vt.getPrimaries(Vt.workingColorSpace),pt=E.colorSpace===un?null:Vt.getPrimaries(E.colorSpace),zt=E.colorSpace===un||ct===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let J=v(E.image,!1,s.maxTextureSize);J=he(E,J);let mt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),Tt=y(E.internalFormat,mt,At,E.colorSpace,E.isVideoTexture);Nt(Q,E);let gt,Kt=E.mipmaps,Gt=E.isVideoTexture!==!0,ce=_t.__version===void 0||X===!0,F=z.dataReady,at=A(E,J);if(E.isDepthTexture)Tt=M(E.format===xs,E.type),ce&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Tt,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,Tt,J.width,J.height,0,mt,At,null));else if(E.isDataTexture)if(Kt.length>0){Gt&&ce&&e.texStorage2D(n.TEXTURE_2D,at,Tt,Kt[0].width,Kt[0].height);for(let L=0,Y=Kt.length;L<Y;L++)gt=Kt[L],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(n.TEXTURE_2D,L,Tt,gt.width,gt.height,0,mt,At,gt.data);E.generateMipmaps=!1}else Gt?(ce&&e.texStorage2D(n.TEXTURE_2D,at,Tt,J.width,J.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,mt,At,J.data)):e.texImage2D(n.TEXTURE_2D,0,Tt,J.width,J.height,0,mt,At,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Tt,Kt[0].width,Kt[0].height,J.depth);for(let L=0,Y=Kt.length;L<Y;L++)if(gt=Kt[L],E.format!==Ei)if(mt!==null)if(Gt){if(F)if(E.layerUpdates.size>0){let ut=Fh(gt.width,gt.height,E.format,E.type);for(let lt of E.layerUpdates){let Ot=gt.data.subarray(lt*ut/gt.data.BYTES_PER_ELEMENT,(lt+1)*ut/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,lt,gt.width,gt.height,1,mt,Ot)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,gt.width,gt.height,J.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,L,Tt,gt.width,gt.height,J.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,gt.width,gt.height,J.depth,mt,At,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,L,Tt,gt.width,gt.height,J.depth,0,mt,At,gt.data)}else{Gt&&ce&&e.texStorage2D(n.TEXTURE_2D,at,Tt,Kt[0].width,Kt[0].height);for(let L=0,Y=Kt.length;L<Y;L++)gt=Kt[L],E.format!==Ei?mt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,L,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,L,Tt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,gt.width,gt.height,mt,At,gt.data):e.texImage2D(n.TEXTURE_2D,L,Tt,gt.width,gt.height,0,mt,At,gt.data)}else if(E.isDataArrayTexture)if(Gt){if(ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Tt,J.width,J.height,J.depth),F)if(E.layerUpdates.size>0){let L=Fh(J.width,J.height,E.format,E.type);for(let Y of E.layerUpdates){let ut=J.data.subarray(Y*L/J.data.BYTES_PER_ELEMENT,(Y+1)*L/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,J.width,J.height,1,mt,At,ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,mt,At,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,J.width,J.height,J.depth,0,mt,At,J.data);else if(E.isData3DTexture)Gt?(ce&&e.texStorage3D(n.TEXTURE_3D,at,Tt,J.width,J.height,J.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,mt,At,J.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,J.width,J.height,J.depth,0,mt,At,J.data);else if(E.isFramebufferTexture){if(ce)if(Gt)e.texStorage2D(n.TEXTURE_2D,at,Tt,J.width,J.height);else{let L=J.width,Y=J.height;for(let ut=0;ut<at;ut++)e.texImage2D(n.TEXTURE_2D,ut,Tt,L,Y,0,mt,At,null),L>>=1,Y>>=1}}else if(Kt.length>0){if(Gt&&ce){let L=St(Kt[0]);e.texStorage2D(n.TEXTURE_2D,at,Tt,L.width,L.height)}for(let L=0,Y=Kt.length;L<Y;L++)gt=Kt[L],Gt?F&&e.texSubImage2D(n.TEXTURE_2D,L,0,0,mt,At,gt):e.texImage2D(n.TEXTURE_2D,L,Tt,mt,At,gt);E.generateMipmaps=!1}else if(Gt){if(ce){let L=St(J);e.texStorage2D(n.TEXTURE_2D,at,Tt,L.width,L.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,At,J)}else e.texImage2D(n.TEXTURE_2D,0,Tt,mt,At,J);p(E)&&d(Q),_t.__version=z.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function et(R,E,N){if(E.image.length!==6)return;let Q=jt(R,E),X=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+N);let z=i.get(X);if(X.version!==z.__version||Q===!0){e.activeTexture(n.TEXTURE0+N);let _t=Vt.getPrimaries(Vt.workingColorSpace),ct=E.colorSpace===un?null:Vt.getPrimaries(E.colorSpace),pt=E.colorSpace===un||_t===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let zt=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let Y=0;Y<6;Y++)!zt&&!J?mt[Y]=v(E.image[Y],!0,s.maxCubemapSize):mt[Y]=J?E.image[Y].image:E.image[Y],mt[Y]=he(E,mt[Y]);let At=mt[0],Tt=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Kt=y(E.internalFormat,Tt,gt,E.colorSpace),Gt=E.isVideoTexture!==!0,ce=z.__version===void 0||Q===!0,F=X.dataReady,at=A(E,At);Nt(n.TEXTURE_CUBE_MAP,E);let L;if(zt){Gt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Kt,At.width,At.height);for(let Y=0;Y<6;Y++){L=mt[Y].mipmaps;for(let ut=0;ut<L.length;ut++){let lt=L[ut];E.format!==Ei?Tt!==null?Gt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,lt.width,lt.height,Tt,lt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Kt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,lt.width,lt.height,Tt,gt,lt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,Kt,lt.width,lt.height,0,Tt,gt,lt.data)}}}else{if(L=E.mipmaps,Gt&&ce){L.length>0&&at++;let Y=St(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Kt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(J){Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,mt[Y].width,mt[Y].height,Tt,gt,mt[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Kt,mt[Y].width,mt[Y].height,0,Tt,gt,mt[Y].data);for(let ut=0;ut<L.length;ut++){let Ot=L[ut].image[Y].image;Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Ot.width,Ot.height,Tt,gt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Kt,Ot.width,Ot.height,0,Tt,gt,Ot.data)}}else{Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Tt,gt,mt[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Kt,Tt,gt,mt[Y]);for(let ut=0;ut<L.length;ut++){let lt=L[ut];Gt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Tt,gt,lt.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,Kt,Tt,gt,lt.image[Y])}}}p(E)&&d(n.TEXTURE_CUBE_MAP),z.__version=X.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function nt(R,E,N,Q,X,z){let _t=r.convert(N.format,N.colorSpace),ct=r.convert(N.type),pt=y(N.internalFormat,_t,ct,N.colorSpace),zt=i.get(E),J=i.get(N);if(J.__renderTarget=E,!zt.__hasExternalTextures){let mt=Math.max(1,E.width>>z),At=Math.max(1,E.height>>z);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?e.texImage3D(X,z,pt,mt,At,E.depth,0,_t,ct,null):e.texImage2D(X,z,pt,mt,At,0,_t,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,X,J.__webglTexture,0,Bt(E)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,X,J.__webglTexture,z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,E,N){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let Q=E.depthTexture,X=Q&&Q.isDepthTexture?Q.type:null,z=M(E.stencilBuffer,X),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=Bt(E);Lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,z,E.width,E.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,R)}else{let Q=E.textures;for(let X=0;X<Q.length;X++){let z=Q[X],_t=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),pt=y(z.internalFormat,_t,ct,z.colorSpace),zt=Bt(E);N&&Lt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,pt,E.width,E.height):Lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let X=Q.__webglTexture,z=Bt(E);if(E.depthTexture.format===fs)Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0);else if(E.depthTexture.format===xs)Lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let E=i.get(R),N=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let X=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",X)};Q.addEventListener("dispose",X),E.__depthDisposeCallback=X}E.__boundDepthTexture=Q}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");$t(E.__webglFramebuffer,R)}else if(N){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=n.createRenderbuffer(),st(E.__webglDepthbuffer[Q],R,!1);else{let X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),st(E.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,X)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(R,E,N){let Q=i.get(R);E!==void 0&&nt(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ht(R)}function me(R){let E=R.texture,N=i.get(R),Q=i.get(E);R.addEventListener("dispose",w);let X=R.textures,z=R.isWebGLCubeRenderTarget===!0,_t=X.length>1;if(_t||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=E.version,o.memory.textures++),z){N.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer[ct]=[];for(let pt=0;pt<E.mipmaps.length;pt++)N.__webglFramebuffer[ct][pt]=n.createFramebuffer()}else N.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){N.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)N.__webglFramebuffer[ct]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(_t)for(let ct=0,pt=X.length;ct<pt;ct++){let zt=i.get(X[ct]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Lt(R)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ct=0;ct<X.length;ct++){let pt=X[ct];N.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ct]);let zt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),mt=y(pt.internalFormat,zt,J,pt.colorSpace,R.isXRRenderTarget===!0),At=Bt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,mt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,N.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),st(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)nt(N.__webglFramebuffer[ct][pt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else nt(N.__webglFramebuffer[ct],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(E)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ct=0,pt=X.length;ct<pt;ct++){let zt=X[ct],J=i.get(zt);e.bindTexture(n.TEXTURE_2D,J.__webglTexture),Nt(n.TEXTURE_2D,zt),nt(N.__webglFramebuffer,R,zt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),p(zt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),Nt(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let pt=0;pt<E.mipmaps.length;pt++)nt(N.__webglFramebuffer[pt],R,E,n.COLOR_ATTACHMENT0,ct,pt);else nt(N.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,ct,0);p(E)&&d(ct),e.unbindTexture()}R.depthBuffer&&Ht(R)}function Wt(R){let E=R.textures;for(let N=0,Q=E.length;N<Q;N++){let X=E[N];if(p(X)){let z=I(R),_t=i.get(X).__webglTexture;e.bindTexture(z,_t),d(z),e.unbindTexture()}}}let Me=[],G=[];function hi(R){if(R.samples>0){if(Lt(R)===!1){let E=R.textures,N=R.width,Q=R.height,X=n.COLOR_BUFFER_BIT,z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(R),ct=E.length>1;if(ct)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let zt=i.get(E[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,N,Q,0,0,N,Q,X,n.NEAREST),c===!0&&(Me.length=0,G.length=0,Me.push(n.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Me.push(z),G.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let zt=i.get(E[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Bt(R){return Math.min(s.maxSamples,R.samples)}function Lt(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function he(R,E){let N=R.colorSpace,Q=R.format,X=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Fs&&N!==un&&(Vt.getTransfer(N)===ee?(Q!==Ei||X!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),E}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=Z,this.setTexture3D=j,this.setTextureCube=B,this.rebindTextures=qt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=hi,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Lt}function Zg(n,t){function e(i,s=un){let r,o=Vt.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Ze)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===jh)return n.RGB;if(i===Ei)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===tu)return n.LUMINANCE_ALPHA;if(i===fs)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===el)return n.RED;if(i===il)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===nl)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===zr||i===Qr||i===Yr||i===Xr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pa||i===Ua||i===Na||i===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qa||i===Za||i===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qa||i===Za)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Va)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ba||i===La||i===Ka||i===Wa||i===za||i===Qa||i===Ya||i===Xa||i===ja||i===Ja||i===tc||i===ec||i===ic||i===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ba)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===La)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===za)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ja)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ja)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===oc||i===ac||i===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $c=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xt=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qt({vertexShader:Bg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Oe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null,v=new Sc,p=e.getContextAttributes(),d=null,I=null,y=[],M=[],A=new tt,$=null,w=new Ce;w.viewport=new oe;let H=new Ce;H.viewport=new oe;let _=[w,H],x=new $c,k=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=y[W];return et===void 0&&(et=new er,y[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=y[W];return et===void 0&&(et=new er,y[W]=et),et.getGripSpace()},this.getHand=function(W){let et=y[W];return et===void 0&&(et=new er,y[W]=et),et.getHandSpace()};function P(W){let et=M.indexOf(W.inputSource);if(et===-1)return;let nt=y[et];nt!==void 0&&(nt.update(W.inputSource,W.frame,l||o),nt.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let W=0;W<y.length;W++){let et=M[W];et!==null&&(M[W]=null,y[W].disconnect(et))}k=null,C=null,v.reset(),t.setRenderTarget(d),m=null,f=null,h=null,s=null,I=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio($),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),$=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),I=new xe(m.framebufferWidth,m.framebufferHeight,{format:Ei,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,nt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?xs:fs,nt=p.stencil?ys:Cn);let $t={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),I=new xe(f.textureWidth,f.textureHeight,{format:Ei,type:Xi,depthTexture:new co(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(W){for(let et=0;et<W.removed.length;et++){let nt=W.removed[et],st=M.indexOf(nt);st>=0&&(M[st]=null,y[st].disconnect(nt))}for(let et=0;et<W.added.length;et++){let nt=W.added[et],st=M.indexOf(nt);if(st===-1){for(let Ht=0;Ht<y.length;Ht++)if(Ht>=M.length){M.push(nt),st=Ht;break}else if(M[Ht]===null){M[Ht]=nt,st=Ht;break}if(st===-1)break}let $t=y[st];$t&&$t.connect(nt)}}let Z=new T,j=new T;function B(W,et,nt){Z.setFromMatrixPosition(et.matrixWorld),j.setFromMatrixPosition(nt.matrixWorld);let st=Z.distanceTo(j),$t=et.projectionMatrix.elements,Ht=nt.projectionMatrix.elements,qt=$t[14]/($t[10]-1),me=$t[14]/($t[10]+1),Wt=($t[9]+1)/$t[5],Me=($t[9]-1)/$t[5],G=($t[8]-1)/$t[0],hi=(Ht[8]+1)/Ht[0],Bt=qt*G,Lt=qt*hi,wt=st/(-G+hi),he=wt*-G;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(he),W.translateZ(wt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),$t[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let St=qt+wt,R=me+wt,E=Bt-he,N=Lt+(st-he),Q=Wt*me/R*St,X=Me*me/R*St;W.projectionMatrix.makePerspective(E,N,Q,X,St,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ot(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,nt=W.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(nt=v.depthFar)),x.near=H.near=w.near=et,x.far=H.far=w.far=nt,(k!==x.near||C!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),k=x.near,C=x.far),w.layers.mask=W.layers.mask|2,H.layers.mask=W.layers.mask|4,x.layers.mask=w.layers.mask|H.layers.mask;let st=W.parent,$t=x.cameras;ot(x,st);for(let Ht=0;Ht<$t.length;Ht++)ot($t[Ht],st);$t.length===2?B(x,w,H):x.projectionMatrix.copy(w.projectionMatrix),dt(W,x,st)};function dt(W,et,nt){nt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(nt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=nr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Mt=null;function Nt(W,et){if(u=et.getViewerPose(l||o),g=et,u!==null){let nt=u.views;m!==null&&(t.setRenderTargetFramebuffer(I,m.framebuffer),t.setRenderTarget(I));let st=!1;nt.length!==x.cameras.length&&(x.cameras.length=0,st=!0);for(let Ht=0;Ht<nt.length;Ht++){let qt=nt[Ht],me=null;if(m!==null)me=m.getViewport(qt);else{let Me=h.getViewSubImage(f,qt);me=Me.viewport,Ht===0&&(t.setRenderTargetTextures(I,Me.colorTexture,f.ignoreDepthValues?void 0:Me.depthStencilTexture),t.setRenderTarget(I))}let Wt=_[Ht];Wt===void 0&&(Wt=new Ce,Wt.layers.enable(Ht),Wt.viewport=new oe,_[Ht]=Wt),Wt.matrix.fromArray(qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(me.x,me.y,me.width,me.height),Ht===0&&(x.matrix.copy(Wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),st===!0&&x.cameras.push(Wt)}let $t=s.enabledFeatures;if($t&&$t.includes("depth-sensing")){let Ht=h.getDepthInformation(nt[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let nt=0;nt<y.length;nt++){let st=M[nt],$t=y[nt];st!==null&&$t!==void 0&&$t.update(st,et,l||o)}Mt&&Mt(W,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let jt=new lu;jt.setAnimationLoop(Nt),this.setAnimationLoop=function(W){Mt=W},this.dispose=function(){}}},Hn=new bi,Kg=new Ct;function Wg(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,cu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,I,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,I,y):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ee&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ee&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let I=t.get(d),y=I.envMap,M=I.envMapRotation;y&&(p.envMap.value=y,Hn.copy(M),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),p.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Hn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,I,y){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*I,p.scale.value=y*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,I){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ee&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let I=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zg(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,y){let M=y.program;i.uniformBlockBinding(I,M)}function l(I,y){let M=s[I.id];M===void 0&&(g(I),M=u(I),s[I.id]=M,I.addEventListener("dispose",p));let A=y.program;i.updateUBOMapping(I,A);let $=t.render.frame;r[I.id]!==$&&(f(I),r[I.id]=$)}function u(I){let y=h();I.__bindingPointIndex=y;let M=n.createBuffer(),A=I.__size,$=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,$),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function h(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(I){let y=s[I.id],M=I.uniforms,A=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let $=0,w=M.length;$<w;$++){let H=Array.isArray(M[$])?M[$]:[M[$]];for(let _=0,x=H.length;_<x;_++){let k=H[_];if(m(k,$,_,A)===!0){let C=k.__offset,P=Array.isArray(k.value)?k.value:[k.value],U=0;for(let V=0;V<P.length;V++){let Z=P[V],j=v(Z);typeof Z=="number"||typeof Z=="boolean"?(k.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,C+U,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=0,k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=0,k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=0):(Z.toArray(k.__data,U),U+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(I,y,M,A){let $=I.value,w=y+"_"+M;if(A[w]===void 0)return typeof $=="number"||typeof $=="boolean"?A[w]=$:A[w]=$.clone(),!0;{let H=A[w];if(typeof $=="number"||typeof $=="boolean"){if(H!==$)return A[w]=$,!0}else if(H.equals($)===!1)return H.copy($),!0}return!1}function g(I){let y=I.uniforms,M=0,A=16;for(let w=0,H=y.length;w<H;w++){let _=Array.isArray(y[w])?y[w]:[y[w]];for(let x=0,k=_.length;x<k;x++){let C=_[x],P=Array.isArray(C.value)?C.value:[C.value];for(let U=0,V=P.length;U<V;U++){let Z=P[U],j=v(Z),B=M%A,ot=B%j.boundary,dt=B+ot;M+=ot,dt!==0&&A-dt<j.storage&&(M+=A-dt),C.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=j.storage}}}let $=M%A;return $>0&&(M+=A-$),I.__size=M,I.__cache={},this}function v(I){let y={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(y.boundary=4,y.storage=4):I.isVector2?(y.boundary=8,y.storage=8):I.isVector3||I.isColor?(y.boundary=16,y.storage=12):I.isVector4?(y.boundary=16,y.storage=16):I.isMatrix3?(y.boundary=48,y.storage=48):I.isMatrix4?(y.boundary=64,y.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),y}function p(I){let y=I.target;y.removeEventListener("dispose",p);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let I in s)n.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var lo=class{constructor(t={}){let{canvas:e=jd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,I=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=pn,this.toneMappingExposure=1;let M=this,A=!1,$=0,w=0,H=null,_=-1,x=null,k=new oe,C=new oe,P=null,U=new ft(0),V=0,Z=e.width,j=e.height,B=1,ot=null,dt=null,Mt=new oe(0,0,Z,j),Nt=new oe(0,0,Z,j),jt=!1,W=new rr,et=!1,nt=!1,st=new Ct,$t=new Ct,Ht=new T,qt=new oe,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Me(){return H===null?B:1}let G=i;function hi(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),G===null){let O="webgl2";if(G=hi(O,S),G===null)throw hi(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Bt,Lt,wt,he,St,R,E,N,Q,X,z,_t,ct,pt,zt,J,mt,At,Tt,gt,Kt,Gt,ce,F;function at(){Bt=new h0(G),Bt.init(),Gt=new Zg(G,Bt),Lt=new s0(G,Bt,t,Gt),wt=new Ng(G,Bt),Lt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),he=new p0(G),St=new wg,R=new qg(G,Bt,wt,St,Lt,Gt,he),E=new o0(M),N=new l0(M),Q=new Ip(G),ce=new i0(G,Q),X=new u0(G,Q,he,ce),z=new m0(G,X,Q,he),Tt=new f0(G,Lt,R),J=new r0(St),_t=new Sg(M,E,N,Bt,Lt,ce,J),ct=new Wg(M,St),pt=new Hg,zt=new Og(Bt),At=new e0(M,E,N,wt,z,m,c),mt=new Pg(M,z,Lt),F=new zg(G,he,Lt,wt),gt=new n0(G,Bt,he),Kt=new d0(G,Bt,he),he.programs=_t.programs,M.capabilities=Lt,M.extensions=Bt,M.properties=St,M.renderLists=pt,M.shadowMap=mt,M.state=wt,M.info=he}at();let L=new wc(M,G);this.xr=L,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=Bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(Z,j,!1))},this.getSize=function(S){return S.set(Z,j)},this.setSize=function(S,O,D=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,j=O,e.width=Math.floor(S*B),e.height=Math.floor(O*B),D===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Z*B,j*B).floor()},this.setDrawingBufferSize=function(S,O,D){Z=S,j=O,B=D,e.width=Math.floor(S*D),e.height=Math.floor(O*D),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(k)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,O,D,q){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,O,D,q),wt.viewport(k.copy(Mt).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,O,D,q){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,O,D,q),wt.scissor(C.copy(Nt).multiplyScalar(B).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(S){wt.setScissorTest(jt=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(S=!0,O=!0,D=!0){let q=0;if(S){let b=!1;if(H!==null){let it=H.texture.format;b=it===sl||it===nl||it===il}if(b){let it=H.texture.type,ht=it===Xi||it===Cn||it===ir||it===ys||it===Jc||it===tl,vt=At.getClearColor(),It=At.getClearAlpha(),Rt=vt.r,bt=vt.g,yt=vt.b;ht?(g[0]=Rt,g[1]=bt,g[2]=yt,g[3]=It,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Rt,v[1]=bt,v[2]=yt,v[3]=It,G.clearBufferiv(G.COLOR,0,v))}else q|=G.COLOR_BUFFER_BIT}O&&(q|=G.DEPTH_BUFFER_BIT),D&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),pt.dispose(),zt.dispose(),St.dispose(),E.dispose(),N.dispose(),z.dispose(),ce.dispose(),F.dispose(),_t.dispose(),L.dispose(),L.removeEventListener("sessionstart",wl),L.removeEventListener("sessionend",Al),_n.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=he.autoReset,O=mt.enabled,D=mt.autoUpdate,q=mt.needsUpdate,b=mt.type;at(),he.autoReset=S,mt.enabled=O,mt.autoUpdate=D,mt.needsUpdate=q,mt.type=b}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ot(S){let O=S.target;O.removeEventListener("dispose",Ot),ge(O)}function ge(S){Ue(S),St.remove(S)}function Ue(S){let O=St.get(S).programs;O!==void 0&&(O.forEach(function(D){_t.releaseProgram(D)}),S.isShaderMaterial&&_t.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,D,q,b,it){O===null&&(O=me);let ht=b.isMesh&&b.matrixWorld.determinant()<0,vt=Ju(S,O,D,q,b);wt.setMaterial(q,ht);let It=D.index,Rt=1;if(q.wireframe===!0){if(It=X.getWireframeAttribute(D),It===void 0)return;Rt=2}let bt=D.drawRange,yt=D.attributes.position,Yt=bt.start*Rt,le=(bt.start+bt.count)*Rt;it!==null&&(Yt=Math.max(Yt,it.start*Rt),le=Math.min(le,(it.start+it.count)*Rt)),It!==null?(Yt=Math.max(Yt,0),le=Math.min(le,It.count)):yt!=null&&(Yt=Math.max(Yt,0),le=Math.min(le,yt.count));let ue=le-Yt;if(ue<0||ue===1/0)return;ce.setup(b,q,vt,D,It);let Qe,Jt=gt;if(It!==null&&(Qe=Q.get(It),Jt=Kt,Jt.setIndex(Qe)),b.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*Me()),Jt.setMode(G.LINES)):Jt.setMode(G.TRIANGLES);else if(b.isLine){let Et=q.linewidth;Et===void 0&&(Et=1),wt.setLineWidth(Et*Me()),b.isLineSegments?Jt.setMode(G.LINES):b.isLineLoop?Jt.setMode(G.LINE_LOOP):Jt.setMode(G.LINE_STRIP)}else b.isPoints?Jt.setMode(G.POINTS):b.isSprite&&Jt.setMode(G.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)Jt.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{let Et=b._multiDrawStarts,Di=b._multiDrawCounts,te=b._multiDrawCount,vi=It?Q.get(It).bytesPerElement:1,Kn=St.get(q).currentProgram.getUniforms();for(let ii=0;ii<te;ii++)Kn.setValue(G,"_gl_DrawID",ii),Jt.render(Et[ii]/vi,Di[ii])}else if(b.isInstancedMesh)Jt.renderInstances(Yt,ue,b.count);else if(D.isInstancedBufferGeometry){let Et=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Di=Math.min(D.instanceCount,Et);Jt.renderInstances(Yt,ue,Di)}else Jt.render(Yt,ue)};function ie(S,O,D){S.transparent===!0&&S.side===re&&S.forceSinglePass===!1?(S.side=Ee,S.needsUpdate=!0,Mr(S,O,D),S.side=Oi,S.needsUpdate=!0,Mr(S,O,D),S.side=re):Mr(S,O,D)}this.compile=function(S,O,D=null){D===null&&(D=S),d=zt.get(D),d.init(O),y.push(d),D.traverseVisible(function(b){b.isLight&&b.layers.test(O.layers)&&(d.pushLight(b),b.castShadow&&d.pushShadow(b))}),S!==D&&S.traverseVisible(function(b){b.isLight&&b.layers.test(O.layers)&&(d.pushLight(b),b.castShadow&&d.pushShadow(b))}),d.setupLights();let q=new Set;return S.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let it=b.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){let vt=it[ht];ie(vt,D,b),q.add(vt)}else ie(it,D,b),q.add(it)}),y.pop(),d=null,q},this.compileAsync=function(S,O,D=null){let q=this.compile(S,O,D);return new Promise(b=>{function it(){if(q.forEach(function(ht){St.get(ht).currentProgram.isReady()&&q.delete(ht)}),q.size===0){b(S);return}setTimeout(it,10)}Bt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Mi=null;function Ni(S){Mi&&Mi(S)}function wl(){_n.stop()}function Al(){_n.start()}let _n=new lu;_n.setAnimationLoop(Ni),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(S){Mi=S,L.setAnimationLoop(S),S===null?_n.stop():_n.start()},L.addEventListener("sessionstart",wl),L.addEventListener("sessionend",Al),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(O),O=L.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,O,H),d=zt.get(S,y.length),d.init(O),y.push(d),$t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix($t),nt=this.localClippingEnabled,et=J.init(this.clippingPlanes,nt),p=pt.get(S,I.length),p.init(),I.push(p),L.enabled===!0&&L.isPresenting===!0){let it=M.xr.getDepthSensingMesh();it!==null&&Wo(it,O,-1/0,M.sortObjects)}Wo(S,O,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(ot,dt),Wt=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Wt&&At.addToRenderList(p,S),this.info.render.frame++,et===!0&&J.beginShadows();let D=d.state.shadowsArray;mt.render(D,S,O),et===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,b=p.transmissive;if(d.setupLights(),O.isArrayCamera){let it=O.cameras;if(b.length>0)for(let ht=0,vt=it.length;ht<vt;ht++){let It=it[ht];Tl(q,b,S,It)}Wt&&At.render(S);for(let ht=0,vt=it.length;ht<vt;ht++){let It=it[ht];Hl(p,S,It,It.viewport)}}else b.length>0&&Tl(q,b,S,O),Wt&&At.render(S),Hl(p,S,O);H!==null&&(R.updateMultisampleRenderTarget(H),R.updateRenderTargetMipmap(H)),S.isScene===!0&&S.onAfterRender(M,S,O),ce.resetDefaultState(),_=-1,x=null,y.pop(),y.length>0?(d=y[y.length-1],et===!0&&J.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,I.pop(),I.length>0?p=I[I.length-1]:p=null};function Wo(S,O,D,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)D=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||W.intersectsSprite(S)){q&&qt.setFromMatrixPosition(S.matrixWorld).applyMatrix4($t);let ht=z.update(S),vt=S.material;vt.visible&&p.push(S,ht,vt,D,qt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||W.intersectsObject(S))){let ht=z.update(S),vt=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qt.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),qt.copy(ht.boundingSphere.center)),qt.applyMatrix4(S.matrixWorld).applyMatrix4($t)),Array.isArray(vt)){let It=ht.groups;for(let Rt=0,bt=It.length;Rt<bt;Rt++){let yt=It[Rt],Yt=vt[yt.materialIndex];Yt&&Yt.visible&&p.push(S,ht,Yt,D,qt.z,yt)}}else vt.visible&&p.push(S,ht,vt,D,qt.z,null)}}let it=S.children;for(let ht=0,vt=it.length;ht<vt;ht++)Wo(it[ht],O,D,q)}function Hl(S,O,D,q){let b=S.opaque,it=S.transmissive,ht=S.transparent;d.setupLightsView(D),et===!0&&J.setGlobalState(M.clippingPlanes,D),q&&wt.viewport(k.copy(q)),b.length>0&&gr(b,O,D),it.length>0&&gr(it,O,D),ht.length>0&&gr(ht,O,D),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Tl(S,O,D,q){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new xe(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Ze:Xi,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let it=d.state.transmissionRenderTarget[q.id],ht=q.viewport||k;it.setSize(ht.z,ht.w);let vt=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(U),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&At.render(D);let It=M.toneMapping;M.toneMapping=pn;let Rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),et===!0&&J.setGlobalState(M.clippingPlanes,q),gr(S,D,q),R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let yt=0,Yt=O.length;yt<Yt;yt++){let le=O[yt],ue=le.object,Qe=le.geometry,Jt=le.material,Et=le.group;if(Jt.side===re&&ue.layers.test(q.layers)){let Di=Jt.side;Jt.side=Ee,Jt.needsUpdate=!0,Rl(ue,D,q,Qe,Jt,Et),Jt.side=Di,Jt.needsUpdate=!0,bt=!0}}bt===!0&&(R.updateMultisampleRenderTarget(it),R.updateRenderTargetMipmap(it))}M.setRenderTarget(vt),M.setClearColor(U,V),Rt!==void 0&&(q.viewport=Rt),M.toneMapping=It}function gr(S,O,D){let q=O.isScene===!0?O.overrideMaterial:null;for(let b=0,it=S.length;b<it;b++){let ht=S[b],vt=ht.object,It=ht.geometry,Rt=q===null?ht.material:q,bt=ht.group;vt.layers.test(D.layers)&&Rl(vt,O,D,It,Rt,bt)}}function Rl(S,O,D,q,b,it){S.onBeforeRender(M,O,D,q,b,it),S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),b.onBeforeRender(M,O,D,q,S,it),b.transparent===!0&&b.side===re&&b.forceSinglePass===!1?(b.side=Ee,b.needsUpdate=!0,M.renderBufferDirect(D,O,q,b,S,it),b.side=Oi,b.needsUpdate=!0,M.renderBufferDirect(D,O,q,b,S,it),b.side=re):M.renderBufferDirect(D,O,q,b,S,it),S.onAfterRender(M,O,D,q,b,it)}function Mr(S,O,D){O.isScene!==!0&&(O=me);let q=St.get(S),b=d.state.lights,it=d.state.shadowsArray,ht=b.state.version,vt=_t.getParameters(S,b.state,it,O,D),It=_t.getProgramCacheKey(vt),Rt=q.programs;q.environment=S.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(S.isMeshStandardMaterial?N:E).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",Ot),Rt=new Map,q.programs=Rt);let bt=Rt.get(It);if(bt!==void 0){if(q.currentProgram===bt&&q.lightsStateVersion===ht)return Fl(S,vt),bt}else vt.uniforms=_t.getUniforms(S),S.onBeforeCompile(vt,M),bt=_t.acquireProgram(vt,It),Rt.set(It,bt),q.uniforms=vt.uniforms;let yt=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(yt.clippingPlanes=J.uniform),Fl(S,vt),q.needsLights=ed(S),q.lightsStateVersion=ht,q.needsLights&&(yt.ambientLightColor.value=b.state.ambient,yt.lightProbe.value=b.state.probe,yt.directionalLights.value=b.state.directional,yt.directionalLightShadows.value=b.state.directionalShadow,yt.spotLights.value=b.state.spot,yt.spotLightShadows.value=b.state.spotShadow,yt.rectAreaLights.value=b.state.rectArea,yt.ltc_1.value=b.state.rectAreaLTC1,yt.ltc_2.value=b.state.rectAreaLTC2,yt.pointLights.value=b.state.point,yt.pointLightShadows.value=b.state.pointShadow,yt.hemisphereLights.value=b.state.hemi,yt.directionalShadowMap.value=b.state.directionalShadowMap,yt.directionalShadowMatrix.value=b.state.directionalShadowMatrix,yt.spotShadowMap.value=b.state.spotShadowMap,yt.spotLightMatrix.value=b.state.spotLightMatrix,yt.spotLightMap.value=b.state.spotLightMap,yt.pointShadowMap.value=b.state.pointShadowMap,yt.pointShadowMatrix.value=b.state.pointShadowMatrix),q.currentProgram=bt,q.uniformsList=null,bt}function kl(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=gs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Fl(S,O){let D=St.get(S);D.outputColorSpace=O.outputColorSpace,D.batching=O.batching,D.batchingColor=O.batchingColor,D.instancing=O.instancing,D.instancingColor=O.instancingColor,D.instancingMorph=O.instancingMorph,D.skinning=O.skinning,D.morphTargets=O.morphTargets,D.morphNormals=O.morphNormals,D.morphColors=O.morphColors,D.morphTargetsCount=O.morphTargetsCount,D.numClippingPlanes=O.numClippingPlanes,D.numIntersection=O.numClipIntersection,D.vertexAlphas=O.vertexAlphas,D.vertexTangents=O.vertexTangents,D.toneMapping=O.toneMapping}function Ju(S,O,D,q,b){O.isScene!==!0&&(O=me),R.resetTextureUnits();let it=O.fog,ht=q.isMeshStandardMaterial?O.environment:null,vt=H===null?M.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Fs,It=(q.isMeshStandardMaterial?N:E).get(q.envMap||ht),Rt=q.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,bt=!!D.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),yt=!!D.morphAttributes.position,Yt=!!D.morphAttributes.normal,le=!!D.morphAttributes.color,ue=pn;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ue=M.toneMapping);let Qe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Jt=Qe!==void 0?Qe.length:0,Et=St.get(q),Di=d.state.lights;if(et===!0&&(nt===!0||S!==x)){let ui=S===x&&q.id===_;J.setState(q,S,ui)}let te=!1;q.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Di.state.version||Et.outputColorSpace!==vt||b.isBatchedMesh&&Et.batching===!1||!b.isBatchedMesh&&Et.batching===!0||b.isBatchedMesh&&Et.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&Et.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&Et.instancing===!1||!b.isInstancedMesh&&Et.instancing===!0||b.isSkinnedMesh&&Et.skinning===!1||!b.isSkinnedMesh&&Et.skinning===!0||b.isInstancedMesh&&Et.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&Et.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&Et.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&Et.instancingMorph===!1&&b.morphTexture!==null||Et.envMap!==It||q.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Rt||Et.vertexTangents!==bt||Et.morphTargets!==yt||Et.morphNormals!==Yt||Et.morphColors!==le||Et.toneMapping!==ue||Et.morphTargetsCount!==Jt)&&(te=!0):(te=!0,Et.__version=q.version);let vi=Et.currentProgram;te===!0&&(vi=Mr(q,O,b));let Kn=!1,ii=!1,Ns=!1,de=vi.getUniforms(),Ri=Et.uniforms;if(wt.useProgram(vi.program)&&(Kn=!0,ii=!0,Ns=!0),q.id!==_&&(_=q.id,ii=!0),Kn||x!==S){wt.buffers.depth.getReversed()?(st.copy(S.projectionMatrix),tp(st),ep(st),de.setValue(G,"projectionMatrix",st)):de.setValue(G,"projectionMatrix",S.projectionMatrix),de.setValue(G,"viewMatrix",S.matrixWorldInverse);let nn=de.map.cameraPosition;nn!==void 0&&nn.setValue(G,Ht.setFromMatrixPosition(S.matrixWorld)),Lt.logarithmicDepthBuffer&&de.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&de.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,ii=!0,Ns=!0)}if(b.isSkinnedMesh){de.setOptional(G,b,"bindMatrix"),de.setOptional(G,b,"bindMatrixInverse");let ui=b.skeleton;ui&&(ui.boneTexture===null&&ui.computeBoneTexture(),de.setValue(G,"boneTexture",ui.boneTexture,R))}b.isBatchedMesh&&(de.setOptional(G,b,"batchingTexture"),de.setValue(G,"batchingTexture",b._matricesTexture,R),de.setOptional(G,b,"batchingIdTexture"),de.setValue(G,"batchingIdTexture",b._indirectTexture,R),de.setOptional(G,b,"batchingColorTexture"),b._colorsTexture!==null&&de.setValue(G,"batchingColorTexture",b._colorsTexture,R));let Ds=D.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Tt.update(b,D,vi),(ii||Et.receiveShadow!==b.receiveShadow)&&(Et.receiveShadow=b.receiveShadow,de.setValue(G,"receiveShadow",b.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ri.envMap.value=It,Ri.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Ri.envMapIntensity.value=O.environmentIntensity),ii&&(de.setValue(G,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&td(Ri,Ns),it&&q.fog===!0&&ct.refreshFogUniforms(Ri,it),ct.refreshMaterialUniforms(Ri,q,B,j,d.state.transmissionRenderTarget[S.id]),gs.upload(G,kl(Et),Ri,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gs.upload(G,kl(Et),Ri,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&de.setValue(G,"center",b.center),de.setValue(G,"modelViewMatrix",b.modelViewMatrix),de.setValue(G,"normalMatrix",b.normalMatrix),de.setValue(G,"modelMatrix",b.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ui=q.uniformsGroups;for(let nn=0,sn=ui.length;nn<sn;nn++){let Cl=ui[nn];F.update(Cl,vi),F.bind(Cl,vi)}}return vi}function td(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ed(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(S,O,D){St.get(S.texture).__webglTexture=O,St.get(S.depthTexture).__webglTexture=D;let q=St.get(S);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=D===void 0,q.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let D=St.get(S);D.__webglFramebuffer=O,D.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,D=0){H=S,$=O,w=D;let q=!0,b=null,it=!1,ht=!1;if(S){let It=St.get(S);if(It.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(G.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(It.__hasExternalTextures)R.rebindTextures(S,St.get(S.texture).__webglTexture,St.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let yt=S.depthTexture;if(It.__boundDepthTexture!==yt){if(yt!==null&&St.has(yt)&&(S.width!==yt.image.width||S.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);let bt=St.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(bt[O])?b=bt[O][D]:b=bt[O],it=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?b=St.get(S).__webglMultisampledFramebuffer:Array.isArray(bt)?b=bt[D]:b=bt,k.copy(S.viewport),C.copy(S.scissor),P=S.scissorTest}else k.copy(Mt).multiplyScalar(B).floor(),C.copy(Nt).multiplyScalar(B).floor(),P=jt;if(wt.bindFramebuffer(G.FRAMEBUFFER,b)&&q&&wt.drawBuffers(S,b),wt.viewport(k),wt.scissor(C),wt.setScissorTest(P),it){let It=St.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,It.__webglTexture,D)}else if(ht){let It=St.get(S.texture),Rt=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,D||0,Rt)}_=-1},this.readRenderTargetPixels=function(S,O,D,q,b,it,ht){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){wt.bindFramebuffer(G.FRAMEBUFFER,vt);try{let It=S.texture,Rt=It.format,bt=It.type;if(!Lt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&D>=0&&D<=S.height-b&&G.readPixels(O,D,q,b,Gt.convert(Rt),Gt.convert(bt),it)}finally{let It=H!==null?St.get(H).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,O,D,q,b,it,ht){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(vt=vt[ht]),vt){let It=S.texture,Rt=It.format,bt=It.type;if(!Lt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-q&&D>=0&&D<=S.height-b){wt.bindFramebuffer(G.FRAMEBUFFER,vt);let yt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,yt),G.bufferData(G.PIXEL_PACK_BUFFER,it.byteLength,G.STREAM_READ),G.readPixels(O,D,q,b,Gt.convert(Rt),Gt.convert(bt),0);let Yt=H!==null?St.get(H).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Yt);let le=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Jd(G,le,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,yt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,it),G.deleteBuffer(yt),G.deleteSync(le),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,D=0){S.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let q=Math.pow(2,-D),b=Math.floor(S.image.width*q),it=Math.floor(S.image.height*q),ht=O!==null?O.x:0,vt=O!==null?O.y:0;R.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,D,0,0,ht,vt,b,it),wt.unbindTexture()},this.copyTextureToTexture=function(S,O,D=null,q=null,b=0){S.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1],O=arguments[2],b=arguments[3]||0,D=null);let it,ht,vt,It,Rt,bt,yt,Yt,le,ue=S.isCompressedTexture?S.mipmaps[b]:S.image;D!==null?(it=D.max.x-D.min.x,ht=D.max.y-D.min.y,vt=D.isBox3?D.max.z-D.min.z:1,It=D.min.x,Rt=D.min.y,bt=D.isBox3?D.min.z:0):(it=ue.width,ht=ue.height,vt=ue.depth||1,It=0,Rt=0,bt=0),q!==null?(yt=q.x,Yt=q.y,le=q.z):(yt=0,Yt=0,le=0);let Qe=Gt.convert(O.format),Jt=Gt.convert(O.type),Et;O.isData3DTexture?(R.setTexture3D(O,0),Et=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Et=G.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Et=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let Di=G.getParameter(G.UNPACK_ROW_LENGTH),te=G.getParameter(G.UNPACK_IMAGE_HEIGHT),vi=G.getParameter(G.UNPACK_SKIP_PIXELS),Kn=G.getParameter(G.UNPACK_SKIP_ROWS),ii=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ue.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ue.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,It),G.pixelStorei(G.UNPACK_SKIP_ROWS,Rt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,bt);let Ns=S.isDataArrayTexture||S.isData3DTexture,de=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ri=St.get(S),Ds=St.get(O),ui=St.get(Ri.__renderTarget),nn=St.get(Ds.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,ui.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let sn=0;sn<vt;sn++)Ns&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,St.get(S).__webglTexture,b,bt+sn),S.isDepthTexture?(de&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,St.get(O).__webglTexture,b,le+sn),G.blitFramebuffer(It,Rt,it,ht,yt,Yt,it,ht,G.DEPTH_BUFFER_BIT,G.NEAREST)):de?G.copyTexSubImage3D(Et,b,yt,Yt,le+sn,It,Rt,it,ht):G.copyTexSubImage2D(Et,b,yt,Yt,le+sn,It,Rt,it,ht);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else de?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Et,b,yt,Yt,le,it,ht,vt,Qe,Jt,ue.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Et,b,yt,Yt,le,it,ht,vt,Qe,ue.data):G.texSubImage3D(Et,b,yt,Yt,le,it,ht,vt,Qe,Jt,ue):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,b,yt,Yt,it,ht,Qe,Jt,ue.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,b,yt,Yt,ue.width,ue.height,Qe,ue.data):G.texSubImage2D(G.TEXTURE_2D,b,yt,Yt,it,ht,Qe,Jt,ue);G.pixelStorei(G.UNPACK_ROW_LENGTH,Di),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,te),G.pixelStorei(G.UNPACK_SKIP_PIXELS,vi),G.pixelStorei(G.UNPACK_SKIP_ROWS,Kn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ii),b===0&&O.generateMipmaps&&G.generateMipmap(Et),wt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,D=null,q=null,b=0){return S.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),D=arguments[0]||null,q=arguments[1]||null,S=arguments[2],O=arguments[3],b=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,D,q,b)},this.initRenderTarget=function(S){St.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),wt.unbindTexture()},this.resetState=function(){$=0,w=0,H=null,wt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Vt._getUnpackColorSpace()}};var Ss=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ac=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hc,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Be=new T,ho=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_i(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bn=class extends $i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},as,Ls=new T,cs=new T,ls=new T,hs=new tt,Ks=new tt,fu=new Ct,Nr=new T,Ws=new T,Dr=new T,Ch=new tt,_a=new tt,Oh=new tt,ws=class extends $e{constructor(t=new bn){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ac(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new ho(i,3,0,!1)),as.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=as,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;qr(Nr.set(-.5,-.5,0),ls,o,cs,s,r),qr(Ws.set(.5,-.5,0),ls,o,cs,s,r),qr(Dr.set(.5,.5,0),ls,o,cs,s,r),Ch.set(0,0),_a.set(1,0),Oh.set(1,1);let a=t.ray.intersectTriangle(Nr,Ws,Dr,!1,Ls);if(a===null&&(qr(Ws.set(-.5,.5,0),ls,o,cs,s,r),_a.set(0,1),a=t.ray.intersectTriangle(Nr,Dr,Ws,!1,Ls),a===null))return;let c=t.ray.origin.distanceTo(Ls);c<t.near||c>t.far||e.push({distance:c,point:Ls.clone(),uv:dn.getInterpolation(Ls,Nr,Ws,Dr,Ch,_a,Oh,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qr(n,t,e,i,s,r){hs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ks.x=r*hs.x-s*hs.y,Ks.y=s*hs.x+r*hs.y):Ks.copy(hs),n.copy(t),n.x+=Ks.x,n.y+=Ks.y,n.applyMatrix4(fu)}var Hc=class extends Ke{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ai,u=ai,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new Ct,bh=new Ct,Zr=[],Gh=new Ji,Qg=new Ct,zs=new Ft,Qs=new tn,As=class extends Ft{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,us),Gh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,us),Qs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),bh.multiplyMatrices(i,us),zs.matrixWorld=bh,zs.raycast(t,Zr);for(let o=0,a=Zr.length;o<a;o++){let c=Zr[o];c.instanceId=r,c.object=this,e.push(c)}Zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(s*this.count),s,this.count,el,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hs=class extends $i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},po=new T,fo=new T,Ph=new Ct,Ys=new On,Vr=new tn,Ea=new T,Uh=new T,or=class extends $e{constructor(t=new ae,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)po.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=po.distanceTo(fo);t.setAttribute("lineDistance",new Dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Ph.copy(s).invert(),Ys.copy(t.ray).applyMatrix4(Ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=l){let d=u.getX(v),I=u.getX(v+1),y=Br(this,t,Ys,c,d,I);y&&e.push(y)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),d=Br(this,t,Ys,c,v,p);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=l){let d=Br(this,t,Ys,c,v,v+1);d&&e.push(d)}if(this.isLineLoop){let v=Br(this,t,Ys,c,g-1,m);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Br(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(po.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),e.distanceSqToSegment(po,fo,Ea,Uh)>i)return;Ea.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ea);if(!(c<t.near||c>t.far))return{distance:c,point:Uh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Tc=class extends $i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nh=new Ct,Rc=new On,Lr=new tn,Kr=new T,ar=class extends $e{constructor(t=new ae,e=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Nh.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=f,v=m;g<v;g++){let p=l.getX(g);Kr.fromBufferAttribute(h,p),Dh(Kr,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,v=m;g<v;g++)Kr.fromBufferAttribute(h,g),Dh(Kr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dh(n,t,e,i,s,r,o){let a=Rc.distanceSqToPoint(n);if(a<e){let c=new T;Rc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Si=class extends Ke{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class n extends ae{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,h=new T,f=new tt,m=new T,g=new T,v=new T,p=0,d=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:p=t[I+1].x-t[I].x,d=t[I+1].y-t[I].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[I+1].x-t[I].x,d=t[I+1].y-t[I].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(g)}for(let I=0;I<=e;I++){let y=i+I*u*s,M=Math.sin(y),A=Math.cos(y);for(let $=0;$<=t.length-1;$++){h.x=t[$].x*M,h.y=t[$].y,h.z=t[$].x*A,o.push(h.x,h.y,h.z),f.x=I/e,f.y=$/(t.length-1),a.push(f.x,f.y);let w=c[3*$+0]*M,H=c[3*$+1],_=c[3*$+0]*A;l.push(w,H,_)}}for(let I=0;I<e;I++)for(let y=0;y<t.length-1;y++){let M=y+I*t.length,A=M,$=M+t.length,w=M+t.length+1,H=M+1;r.push(A,$,H),r.push(w,H,$)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Rs=class n extends ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new T,u=new tt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let m=i+h/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class n extends ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],g=0,v=[],p=i/2,d=0;I(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(m,2));function I(){let M=new T,A=new T,$=0,w=(e-t)/i;for(let H=0;H<=r;H++){let _=[],x=H/r,k=x*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,U=P*c+a,V=Math.sin(U),Z=Math.cos(U);A.x=k*V,A.y=-x*i+p,A.z=k*Z,h.push(A.x,A.y,A.z),M.set(V,w,Z).normalize(),f.push(M.x,M.y,M.z),m.push(P,1-x),_.push(g++)}v.push(_)}for(let H=0;H<s;H++)for(let _=0;_<r;_++){let x=v[_][H],k=v[_+1][H],C=v[_+1][H+1],P=v[_][H+1];(t>0||_!==0)&&(u.push(x,k,P),$+=3),(e>0||_!==r-1)&&(u.push(k,C,P),$+=3)}l.addGroup(d,$,0),d+=$}function y(M){let A=g,$=new tt,w=new T,H=0,_=M===!0?t:e,x=M===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),g++;let k=g;for(let C=0;C<=s;C++){let U=C/s*c+a,V=Math.cos(U),Z=Math.sin(U);w.x=_*Z,w.y=p*x,w.z=_*V,h.push(w.x,w.y,w.z),f.push(0,x,0),$.x=V*.5+.5,$.y=Z*.5*x+.5,m.push($.x,$.y),g++}for(let C=0;C<s;C++){let P=A+C,U=k+C;M===!0?u.push(U,U+1,P):u.push(U+1,U,P),H+=3}l.addGroup(d,H,M===!0?1:2),d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class n extends be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kc=class n extends ae{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(I){let y=new T,M=new T,A=new T;for(let $=0;$<e.length;$+=3)m(e[$+0],y),m(e[$+1],M),m(e[$+2],A),c(y,M,A,I)}function c(I,y,M,A){let $=A+1,w=[];for(let H=0;H<=$;H++){w[H]=[];let _=I.clone().lerp(M,H/$),x=y.clone().lerp(M,H/$),k=$-H;for(let C=0;C<=k;C++)C===0&&H===$?w[H][C]=_:w[H][C]=_.clone().lerp(x,C/k)}for(let H=0;H<$;H++)for(let _=0;_<2*($-H)-1;_++){let x=Math.floor(_/2);_%2===0?(f(w[H][x+1]),f(w[H+1][x]),f(w[H][x])):(f(w[H][x+1]),f(w[H+1][x+1]),f(w[H+1][x]))}}function l(I){let y=new T;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(I),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let I=new T;for(let y=0;y<r.length;y+=3){I.x=r[y+0],I.y=r[y+1],I.z=r[y+2];let M=p(I)/2/Math.PI+.5,A=d(I)/Math.PI+.5;o.push(M,1-A)}g(),h()}function h(){for(let I=0;I<o.length;I+=6){let y=o[I+0],M=o[I+2],A=o[I+4],$=Math.max(y,M,A),w=Math.min(y,M,A);$>.9&&w<.1&&(y<.2&&(o[I+0]+=1),M<.2&&(o[I+2]+=1),A<.2&&(o[I+4]+=1))}}function f(I){r.push(I.x,I.y,I.z)}function m(I,y){let M=I*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let I=new T,y=new T,M=new T,A=new T,$=new tt,w=new tt,H=new tt;for(let _=0,x=0;_<r.length;_+=9,x+=6){I.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),$.set(o[x+0],o[x+1]),w.set(o[x+2],o[x+3]),H.set(o[x+4],o[x+5]),A.copy(I).add(y).add(M).divideScalar(3);let k=p(A);v($,x+0,I,k),v(w,x+2,y,k),v(H,x+4,M,k)}}function v(I,y,M,A){A<0&&I.x===1&&(o[y]=I.x-1),M.x===0&&M.z===0&&(o[y]=A/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function d(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var go=class n extends kc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qe=class n extends ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new T,f=new T,m=[],g=[],v=[],p=[];for(let d=0;d<=i;d++){let I=[],y=d/i,M=0;d===0&&o===0?M=.5/e:d===i&&c===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let $=A/e;h.x=-t*Math.cos(s+$*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+$*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push($+M,1-y),I.push(l++)}u.push(I)}for(let d=0;d<i;d++)for(let I=0;I<e;I++){let y=u[d][I+1],M=u[d][I],A=u[d+1][I],$=u[d+1][I+1];(d!==0||o>0)&&m.push(y,M,$),(d!==i-1||c<Math.PI)&&m.push(M,A,$)}this.setIndex(m),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mn=class n extends ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new T,h=new T,f=new T;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let v=g/s*r,p=m/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,I=(s+1)*m+g;o.push(v,p,I),o.push(p,d,I)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Mo=class extends $i{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},vo=class extends Qt{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},We=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ve=class extends We{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Wr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,a=2*e-i;break;case Nl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ul:o=t,c=2*i-e;break;case Nl:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,d=-f*p+2*f*v-f*g,I=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-m)*p+(1.5+m)*v+.5*g,M=m*p-m*v;for(let A=0;A!==a;++A)r[A]=d*o[u+A]+I*o[l+A]+y*o[c+A]+M*o[h+A];return r}},Cc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Oc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case lc:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return lc;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Yg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,m=h+i;for(let g=0;g!==i;++g){let v=e[h+g];if(v!==e[f+g]||v!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=lc;var Gn=class extends wi{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Jr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends wi{};bc.prototype.ValueTypeName="color";var Gc=class extends wi{};Gc.prototype.ValueTypeName="number";var Pc=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},Io=class extends wi{InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends wi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=Jr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends wi{};Uc.prototype.ValueTypeName="vector";var qh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},Xg=new Nc,cr=class{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dc=class extends cr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=qh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=sr("img");function c(){u(),qh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var yo=class extends cr{constructor(t){super(t)}load(t,e,i,s){let r=new Ke,o=new Dc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},qc=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var $a=new Ct,Zh=new T,Vh=new T,Zc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vc=class extends Zc{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Bh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Bh(){return performance.now()}var al="\\[\\]\\.:\\/",jg=new RegExp("["+al+"]","g"),cl="[^"+al+"]",Jg="[^"+al.replace("\\.","")+"]",tM=/((?:WC+[\/:])*)/.source.replace("WC",cl),eM=/(WCOD+)?/.source.replace("WCOD",Jg),iM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),nM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),sM=new RegExp("^"+tM+eM+iM+nM+"$"),rM=["material","materials","bones","map"],Bc=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(t){let e=sM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Bc;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ev=new Float32Array(1);var lr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _o=class extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);var mu={type:"change"},hl={type:"start"},Mu={type:"end"},wo=new On,gu=new ri,oM=Math.cos(70*ru.DEG2RAD),Ae=new T,Xe=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ll=1e-6,Ao=class extends _o{constructor(t,e=null){super(t,e),this.state=se.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nn.ROTATE,MIDDLE:Nn.DOLLY,RIGHT:Nn.PAN},this.touches={ONE:Dn.ROTATE,TWO:Dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new ci,this._lastTargetPosition=new T,this._quat=new ci().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lr,this._sphericalDelta=new lr,this._scale=1,this._panOffset=new T,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new T,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cM.bind(this),this._onPointerDown=aM.bind(this),this._onPointerUp=lM.bind(this),this._onContextMenu=gM.bind(this),this._onMouseWheel=dM.bind(this),this._onKeyDown=pM.bind(this),this._onTouchStart=fM.bind(this),this._onTouchMove=mM.bind(this),this._onMouseDown=hM.bind(this),this._onMouseMove=uM.bind(this),this._interceptControlDown=MM.bind(this),this._interceptControlUp=vM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mu),this.update(),this.state=se.NONE}update(t=null){let e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),s<-Math.PI?s+=Xe:s>Math.PI&&(s-=Xe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ae.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(wo.origin.copy(this.object.position),wo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wo.direction))<oM?this.object.lookAt(this.target):(gu.setFromNormalAndCoplanarPoint(this.object.up,this.target),wo.intersectPlane(gu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ll||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ll||this._lastTargetPosition.distanceToSquared(this.target)>ll?(this.dispatchEvent(mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ae.copy(s).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Xe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function aM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function cM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mu),this.state=se.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=se.DOLLY;break;case Nn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}break;case Nn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(hl)}function uM(n){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function dM(n){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(n.preventDefault(),this.dispatchEvent(hl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Mu))}function pM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function fM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Dn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=se.TOUCH_ROTATE;break;case Dn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case Dn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=se.TOUCH_DOLLY_PAN;break;case Dn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(hl)}function mM(n){switch(this._trackPointer(n),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=se.NONE}}function gM(n){this.enabled!==!1&&n.preventDefault()}function MM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ur=class n extends Ft{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ce;let i=this,s=e.color!==void 0?new ft(e.color):new ft(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new ri,h=new T,f=new T,m=new T,g=new Ct,v=new T(0,0,-1),p=new oe,d=new T,I=new T,y=new oe,M=new Ct,A=this.camera,$=new xe(r,o,{samples:l,type:Ze}),w=new Qt({name:c.name!==void 0?c.name:"unspecified",uniforms:Gi.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=$.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(H,_,x){if(f.setFromMatrixPosition(i.matrixWorld),m.setFromMatrixPosition(x.matrixWorld),g.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),d.subVectors(f,m),d.dot(h)>0)return;d.reflect(h).negate(),d.add(f),g.extractRotation(x.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(m),I.subVectors(f,v),I.reflect(h).negate(),I.add(f),A.position.copy(d),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(h),A.lookAt(I),A.far=x.far,A.updateMatrixWorld(),A.projectionMatrix.copy(x.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(A.projectionMatrix),M.multiply(A.matrixWorldInverse),M.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(A.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let k=A.projectionMatrix;y.x=(Math.sign(p.x)+k.elements[8])/k.elements[0],y.y=(Math.sign(p.y)+k.elements[9])/k.elements[5],y.z=-1,y.w=(1+k.elements[10])/k.elements[14],p.multiplyScalar(2/p.dot(y)),k.elements[2]=p.x,k.elements[6]=p.y,k.elements[10]=p.z+1-a,k.elements[14]=p.w,i.visible=!1;let C=H.getRenderTarget(),P=H.xr.enabled,U=H.shadowMap.autoUpdate;H.xr.enabled=!1,H.shadowMap.autoUpdate=!1,H.setRenderTarget($),H.state.buffers.depth.setMask(!0),H.autoClear===!1&&H.clear(),H.render(_,A),H.xr.enabled=P,H.shadowMap.autoUpdate=U,H.setRenderTarget(C);let V=x.viewport;V!==void 0&&H.state.viewport(V),i.visible=!0},this.getRenderTarget=function(){return $},this.dispose=function(){$.dispose(),i.material.dispose()}}};ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},IM=new Es(-1,1,1,-1,0,1),ul=class extends ae{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},yM=new ul,gn=class{constructor(t){this._mesh=new Ft(yM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,IM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qn=class extends li{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gi.clone(t.uniforms),this.material=new Qt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gn(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var dr=class extends li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},To=class extends li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ro=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new tt);this._width=i.width,this._height=i.height,e=new xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qn(Ho),this.copyPass.material.blending=Ci,this.clock=new xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}dr!==void 0&&(o instanceof dr?i=!0:o instanceof To&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ko=class extends li{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ft}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var vu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var bs=class n extends li{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xe(r,o,{type:Ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new xe(r,o,{type:Ze});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new xe(r,o,{type:Ze});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=vu;this.highPassUniforms=Gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Ho;this.copyUniforms=Gi.clone(u.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ye,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ft,this.oldClearAlpha=1,this.basic=new Re,this.fsQuad=new gn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Qt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Qt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};bs.BlurDirectionX=new tt(1,0);bs.BlurDirectionY=new tt(0,1);var Iu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Fo=class extends li{constructor(){super();let t=Iu;this.uniforms=Gi.clone(t.uniforms),this.material=new vo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Vt.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co=class extends ae{constructor(t,e,i,s){super();let r=[],o=[],a=[],c=new T,l=new kt().getNormalMatrix(t.matrixWorld),u=new Ct;u.makeRotationFromEuler(i),u.setPosition(e);let h=new Ct;h.copy(u).invert(),f(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("uv",new Dt(a,2)),o.length>0&&this.setAttribute("normal",new Dt(o,3));function f(){let p=[],d=new T,I=new T,y=t.geometry,M=y.attributes.position,A=y.attributes.normal;if(y.index!==null){let $=y.index;for(let w=0;w<$.count;w++)d.fromBufferAttribute(M,$.getX(w)),A?(I.fromBufferAttribute(A,$.getX(w)),m(p,d,I)):m(p,d)}else for(let $=0;$<M.count;$++)d.fromBufferAttribute(M,$),A?(I.fromBufferAttribute(A,$),m(p,d,I)):m(p,d);p=g(p,c.set(1,0,0)),p=g(p,c.set(-1,0,0)),p=g(p,c.set(0,1,0)),p=g(p,c.set(0,-1,0)),p=g(p,c.set(0,0,1)),p=g(p,c.set(0,0,-1));for(let $=0;$<p.length;$++){let w=p[$];a.push(.5+w.position.x/s.x,.5+w.position.y/s.y),w.position.applyMatrix4(u),r.push(w.position.x,w.position.y,w.position.z),w.normal!==null&&o.push(w.normal.x,w.normal.y,w.normal.z)}}function m(p,d,I=null){d.applyMatrix4(t.matrixWorld),d.applyMatrix4(h),I?(I.applyNormalMatrix(l),p.push(new pr(d.clone(),I.clone()))):p.push(new pr(d.clone()))}function g(p,d){let I=[],y=.5*Math.abs(s.dot(d));for(let M=0;M<p.length;M+=3){let A=0,$,w,H,_,x=p[M+0].position.dot(d)-y,k=p[M+1].position.dot(d)-y,C=p[M+2].position.dot(d)-y,P=x>0,U=k>0,V=C>0;switch(A=(P?1:0)+(U?1:0)+(V?1:0),A){case 0:{I.push(p[M]),I.push(p[M+1]),I.push(p[M+2]);break}case 1:{if(P&&($=p[M+1],w=p[M+2],H=v(p[M],$,d,y),_=v(p[M],w,d,y)),U){$=p[M],w=p[M+2],H=v(p[M+1],$,d,y),_=v(p[M+1],w,d,y),I.push(H),I.push(w.clone()),I.push($.clone()),I.push(w.clone()),I.push(H.clone()),I.push(_);break}V&&($=p[M],w=p[M+1],H=v(p[M+2],$,d,y),_=v(p[M+2],w,d,y)),I.push($.clone()),I.push(w.clone()),I.push(H),I.push(_),I.push(H.clone()),I.push(w.clone());break}case 2:{P||($=p[M].clone(),w=v($,p[M+1],d,y),H=v($,p[M+2],d,y),I.push($),I.push(w),I.push(H)),U||($=p[M+1].clone(),w=v($,p[M+2],d,y),H=v($,p[M],d,y),I.push($),I.push(w),I.push(H)),V||($=p[M+2].clone(),w=v($,p[M],d,y),H=v($,p[M+1],d,y),I.push($),I.push(w),I.push(H));break}case 3:break}}return I}function v(p,d,I,y){let M=p.position.dot(I)-y,A=d.position.dot(I)-y,$=M/(M-A),w=new T(p.position.x+$*(d.position.x-p.position.x),p.position.y+$*(d.position.y-p.position.y),p.position.z+$*(d.position.z-p.position.z)),H=null;return p.normal!==null&&d.normal!==null&&(H=new T(p.normal.x+$*(d.normal.x-p.normal.x),p.normal.y+$*(d.normal.y-p.normal.y),p.normal.z+$*(d.normal.z-p.normal.z))),new pr(w,H)}}},pr=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}};var fr=new T;function pi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;fr.copy(t),fr[i]=0,fr.normalize();let l=.5*o/(o+a),u=1-fr.angleTo(n)/c;return Math.sign(fr[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Oo=class extends en{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new T,c=new T,l=new T(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,g=new T,v=.5/s;for(let p=0,d=0;p<u.length;p+=3,d+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[p+0]=l.x*Math.sign(a.x)+c.x*r,u[p+1]=l.y*Math.sign(a.y)+c.y*r,u[p+2]=l.z*Math.sign(a.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[d+0]=pi(g,c,"z","y",r,i),f[d+1]=1-pi(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[d+0]=1-pi(g,c,"z","y",r,i),f[d+1]=1-pi(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[d+0]=1-pi(g,c,"x","z",r,t),f[d+1]=pi(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[d+0]=1-pi(g,c,"x","z",r,t),f[d+1]=1-pi(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[d+0]=1-pi(g,c,"x","y",r,t),f[d+1]=1-pi(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[d+0]=pi(g,c,"x","y",r,t),f[d+1]=1-pi(g,c,"y","x",r,e);break}}};var Gs=(n,t,e)=>n+(t-n)*e;function xu(n,{cap:t=!0}={}){let e=n.length,i=n[0].length,s=[],r=[],o=[],a=[],c=(I,y)=>n[Math.min(e-1,Math.max(0,I))][(y+i)%i],l=new T,u=new T,h=new T,f=new T,m=n.map(I=>I.reduce((y,M)=>[y[0]+M[0]/i,y[1]+M[1]/i,y[2]+M[2]/i],[0,0,0])),g=0;for(let I=0;I<e;I++)for(let y=0;y<=i;y++){let M=c(I,y);l.fromArray(c(I+1,y)).sub(u.fromArray(c(I-1,y)));let A=l.clone();l.fromArray(c(I,y+1)).sub(u.fromArray(c(I,y-1))),h.crossVectors(l,A),h.lengthSq()<1e-14&&h.fromArray(M).sub(f.fromArray(m[I])),h.normalize(),f.fromArray(M).sub(u.fromArray(m[I])),g+=Math.sign(h.dot(f)),s.push(...M),r.push(h.x,h.y,h.z),o.push(I/(e-1),y/i)}let v=g<0;if(v)for(let I=0;I<r.length;I++)r[I]=-r[I];let p=i+1;for(let I=0;I<e-1;I++)for(let y=0;y<i;y++){let M=I*p+y,A=v?[M,M+p,M+1,M+1,M+p,M+p+1]:[M,M+1,M+p,M+1,M+p+1,M+p];a.push(...A)}if(t)for(let[I,y]of[[0,-1],[e-1,1]]){let M=m[I],A=s.length/3,$=m[I===0?1:e-2];h.set(M[0]-$[0],M[1]-$[1],M[2]-$[2]).normalize(),s.push(...M),r.push(h.x,h.y,h.z),o.push(.5,.5);for(let w=0;w<=i;w++)s.push(...c(I,w)),r.push(h.x,h.y,h.z),o.push(.5,.5);for(let w=0;w<i;w++){let H=y>0===v?[A,A+2+w,A+1+w]:[A,A+1+w,A+2+w];a.push(...H)}}let d=new ae;return d.setAttribute("position",new Dt(s,3)),d.setAttribute("normal",new Dt(r,3)),d.setAttribute("uv",new Dt(o,2)),d.setIndex(a),d}function yu(n,t,e,i,s){let r=s*s,o=r*s;return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*r+(3*t-n-3*e+i)*o)}function ze(n,{seg:t=56,steps:e=8,cap:i=!0,smooth:s=!0}={}){let r=[],o=n.map(l=>[l[0],l[1],l[2],l[3],l[4]??2,l[5]??0]),a=l=>o[Math.min(o.length-1,Math.max(0,l))],c=l=>{let u=[],h=2/l[4];for(let f=0;f<t;f++){let m=f/t*Math.PI*2,g=Math.cos(m),v=Math.sin(m);u.push([l[0],l[1]+Math.sign(v)*Math.abs(v)**h*l[3],l[5]+Math.sign(g)*Math.abs(g)**h*l[2]])}return u};for(let l=0;l<o.length-1;l++)for(let u=0;u<e;u++){let h=u/e;r.push(c(o[l].map((f,m)=>s&&m>0?m===2||m===3?Math.max(.001,yu(a(l-1)[m],a(l)[m],a(l+1)[m],a(l+2)[m],h)):yu(a(l-1)[m],a(l)[m],a(l+1)[m],a(l+2)[m],h):Gs(o[l][m],o[l+1][m],h))))}return r.push(c(o[o.length-1])),xu(r,{cap:i})}function je(n,{c0:t=0,c1:e=1,axis:i="z",sign:s=1,n:r=18,sub:o=6}={}){let a=h=>2.6*(.2969*Math.sqrt(h)*.55-.02*h+.36*h*(1-h)*.9-.135*h**4)*.5+.004,c=[],l=[];for(let h=0;h<n.length-1;h++)for(let f=0;f<o;f++){let m=f/o,g=n[h],v=n[h+1];l.push({s:Gs(g.s,v.s,m),le:Gs(g.le,v.le,m),te:Gs(g.te,v.te,m),t:Gs(g.t,v.t,m),o:Gs(g.o||0,v.o||0,m)})}let u=n[n.length-1];l.push({o:0,...u});for(let h of l){let f=[],m=h.le-h.te,g=(v,p)=>{let d=h.le-m*v,I=p*Math.max(.004,a(v)*h.t)+h.o;return i==="z"?[d,I,s*h.s]:[d,h.s,I]};for(let v=0;v<=r;v++){let p=v/r;f.push(g(t+(e-t)*(t===0?p*p:p),1))}for(let v=r;v>=0;v--){let p=v/r;f.push(g(t+(e-t)*(t===0?p*p:p),-1))}c.push(f)}return xu(c)}function Ge(n,t=72){let e=[];return n.forEach(([i,s],r)=>{let o=new tt(Math.max(i,1e-4),s);if(r>0&&r<n.length-1){let a=new tt(...n[r-1]).sub(o),c=new tt(...n[r+1]).sub(o);if(Math.abs(a.angleTo(c))<Math.PI*.93){let u=Math.min(.012,a.length()*.3,c.length()*.3);e.push(o.clone().add(a.setLength(u)),o.clone().add(c.setLength(u)));return}}e.push(o)}),new Ts(e,t)}function Mn(n,t,e,i=18,s=.62){let r=[];for(let o=0;o<=i;o++){let a=o/i;r.push([n*Math.pow(1-a,s),t+e*(1-Math.pow(1-a,1.25))])}return r}function _u(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}function Pi(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}function vn(n,t,e=8){let i=new Si(n);return i.wrapS=i.wrapT=fn,i.anisotropy=e,t&&(i.colorSpace=Fe),i}function Ui(n,{cols:t=14,rows:e=8,w:i=1024,h:s=1024,rivets:r=!0,tint:o=.05}={}){let a=_u(n),[c,l]=Pi(i,s),[u,h]=Pi(i,s),[f,m]=Pi(i,s);l.fillStyle="#c0c0c0",l.fillRect(0,0,i,s),h.fillStyle="#fff",h.fillRect(0,0,i,s),m.fillStyle="#d0d0d0",m.fillRect(0,0,i,s);let g=[0];for(;g.length<t;)g.push(g[g.length-1]+i/t*(.7+a()*.6));g.push(i);for(let M=0;M<g.length-1;M++){let A=g[M],$=Math.min(i,g[M+1]);if($<=A)continue;let w=2+Math.floor(a()*e*.7);for(let H=0;H<w;H++){let _=s*H/w,x=s*(H+1)/w,k=Math.round(255*(1-a()*o));h.fillStyle=`rgb(${k},${k},${k})`,h.fillRect(A,_,$-A,x-_);let C=Math.round(180+a()*60);if(m.fillStyle=`rgb(${C},${C},${C})`,m.fillRect(A,_,$-A,x-_),l.strokeStyle="#303030",l.lineWidth=2.2,l.strokeRect(A,_,$-A,x-_),h.strokeStyle="rgba(20,24,30,.3)",h.lineWidth=1.4,h.strokeRect(A,_,$-A,x-_),r){l.fillStyle="#8a8a8a";for(let P=A+8;P<$-4;P+=13)l.fillRect(P,_+6,2,2),l.fillRect(P,x-8,2,2)}if(a()>.72){let P=($-A)*.4,U=(x-_)*.28,V=A+($-A)*.3,Z=_+(x-_)*.36;l.strokeStyle="#404040",l.lineWidth=1.6,l.beginPath(),l.roundRect(V,Z,P,U,5),l.stroke(),h.strokeStyle="rgba(20,24,30,.25)",h.beginPath(),h.roundRect(V,Z,P,U,5),h.stroke()}}}let v=l.getImageData(0,0,i,s).data,[p,d]=Pi(i,s),I=d.createImageData(i,s),y=(M,A)=>v[((A+s)%s*i+(M+i)%i)*4]/255;for(let M=0;M<s;M++)for(let A=0;A<i;A++){let $=(y(A-1,M)-y(A+1,M))*1.6,w=(y(A,M-1)-y(A,M+1))*1.6,H=1/Math.hypot($,w,1),_=(M*i+A)*4;I.data[_]=($*H*.5+.5)*255,I.data[_+1]=(-w*H*.5+.5)*255,I.data[_+2]=(H*.5+.5)*255,I.data[_+3]=255}return d.putImageData(I,0,0),{map:vn(u,!0),normalMap:vn(p),roughnessMap:vn(f)}}function pe(n,t,e={}){return new ve({color:n,metalness:.15,roughness:.55,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,normalScale:new tt(.8,.8),...t,...e})}var _e=(n,t=.3,e={})=>new ve({color:n,metalness:1,roughness:t,...e}),Ai=(n,t={})=>new We({color:n,metalness:.1,roughness:.75,...t}),bo=(n=1182982)=>new ve({color:n,metalness:.35,roughness:.03,clearcoat:1,clearcoatRoughness:.01,transparent:!0,opacity:.72,envMapIntensity:1.9,side:Oi});function dl(){let t=_u(77),[e,i]=Pi(512,512);i.fillStyle="rgb(128,128,255)",i.fillRect(0,0,512,512);for(let r=0;r<1500;r++){let o=t()*6.28,a=10+t()*46,c=t()*512,l=t()*512;i.fillStyle=`rgba(${90+t()*80},${90+t()*80},235,.5)`,i.beginPath(),i.moveTo(c,l),i.lineTo(c+Math.cos(o)*a,l+Math.sin(o)*a),i.lineTo(c+Math.cos(o+.9)*a*.7,l+Math.sin(o+.9)*a*.7),i.fill()}let s=vn(e);return s.repeat.set(2,2),new ve({color:16757575,metalness:1,roughness:.24,normalMap:s,normalScale:new tt(1.1,1.1),clearcoat:.6,clearcoatRoughness:.1})}function pl(){let[n,t]=Pi(512,256);t.fillStyle="#0a1430",t.fillRect(0,0,512,256);for(let e=0;e<16;e++)for(let i=0;i<8;i++)t.fillStyle=(e+i)%2?"#12245a":"#0f1e4c",t.fillRect(e*32+1.5,i*32+1.5,29,29),t.fillStyle="rgba(200,215,255,.22)",t.fillRect(e*32+10,i*32+1,1,30),t.fillRect(e*32+21,i*32+1,1,30);return new ve({map:vn(n,!0),metalness:.5,roughness:.28,clearcoat:1,clearcoatRoughness:.02})}function fl(){let[n,t]=Pi(256,256);for(let[e,i]of[[126,"#ff9933"],[86,"#ffffff"],[46,"#128807"]])t.fillStyle=i,t.beginPath(),t.arc(128,128,e,0,7),t.fill();return vn(n,!0)}function fi(n=!1){let[t,e]=Pi(300,200);if(["#ff9933","#ffffff","#128807"].forEach((s,r)=>{e.fillStyle=s,n?e.fillRect(r*100,0,100,200):e.fillRect(0,r*67,300,67)}),!n){e.strokeStyle="#000080",e.lineWidth=3,e.beginPath(),e.arc(150,100,28,0,7),e.stroke();for(let s=0;s<24;s++)e.lineWidth=1.2,e.beginPath(),e.moveTo(150,100),e.lineTo(150+28*Math.cos(s*Math.PI/12),100+28*Math.sin(s*Math.PI/12)),e.stroke()}return vn(t,!0)}function mi(n,{color:t="#16243c",vertical:e=!1,size:i=150}={}){let s=n.length,[r,o]=e?Pi(200,s*i*1.02):Pi(s*i*.72+40,200);o.fillStyle=t,o.font=`800 ${i}px Arial, Helvetica, sans-serif`,o.textAlign="center",o.textBaseline="middle",e?[...n].forEach((c,l)=>o.fillText(c,100,(l+.52)*i*1.02)):o.fillText(n,r.width/2,104,r.width-20);let a=vn(r,!0);return a.userData={aspect:r.width/r.height},a}var Go=n=>new ve({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,roughness:.5,clearcoat:1,clearcoatRoughness:.05});var K=(n,t,e=0,i=0,s=0)=>{let r=new Ft(n,t);return r.position.set(e,i,s),r.castShadow=r.receiveShadow=!0,r},Ut=(n,t,e,i=.02)=>new Oo(n,t,e,3,Math.min(i,n/2.1,t/2.1,e/2.1)),Pe=(n,t,e,i=40)=>new be(n,t,e,i);function In(n,t,e,i,s,r=0){n.updateMatrixWorld(!0);let o=new $e;o.position.copy(e),o.lookAt(e.clone().add(i)),o.rotateZ(r);let a=new Co(n,e,o.rotation,s),c=new Ft(a,Go(t));return c.receiveShadow=!0,c.renderOrder=2,c}function Eu(n,t,e=18){let i=new xt,s=new ve({color:7301734,metalness:1,roughness:.36,side:re}),r=new ve({color:9071189,metalness:1,roughness:.42,side:re});for(let l=0;l<e;l++){let u=l/e*Math.PI*2,h=Math.PI*2/e*1.16,f=new be(n*.78,n,t,4,6,!0,u,h),m=K(f,l%2?s:r);m.rotation.z=Math.PI/2,m.scale.setScalar(l%2?1:.982),m.rotation.y=0,i.add(m)}let o=K(new mn(n*1,.03,12,64),_e(3816770,.35),t/2,0,0);o.rotation.y=Math.PI/2,i.add(o);let a=K(new be(n*.6,n*.93,t*1.1,48,1,!0),new We({color:1774866,side:Ee,roughness:.8}),.05,0,0);a.rotation.z=Math.PI/2,i.add(a);let c=new Ft(new Rs(n*.62,40),new Re({color:1313286}));return c.position.x=t*.45,c.rotation.y=-Math.PI/2,i.add(c),i.userData.core=c,i}function Ps(n,t,e,i,s,r){let o=new xt;o.position.set(n,e,t);let a=_e(13225686,.22),c=Ai(1381914,{roughness:.9});o.add(K(Pe(.055,.055,i*.6),Ai(15264751,{roughness:.4}),0,-i*.25,0)),o.add(K(Pe(.035,.035,i*.9),a,0,-i*.5,0));let l=K(Pe(.022,.022,i*.75),a,.17,-i*.35,0);l.rotation.z=-.5,o.add(l);for(let h of r?[-.11,.11]:[0]){let f=K(new mn(s*.7,s*.31,20,48),c,0,-i+s,h);o.add(f);let m=K(Pe(s*.52,s*.52,s*.42,32),_e(11120826,.3),0,-i+s,h);m.rotation.x=Math.PI/2,o.add(m)}let u=K(Ut(.5,i*.42,.018),Ai(14672872,{roughness:.4}),.02,-i*.16,t===0?.2:Math.sign(t)*.18);return o.add(u),o}function $u(n,t,e=1){let i=new xt;i.position.set(n,t,0),i.scale.setScalar(e);let s=Ai(1316636),r=K(Ut(.16,.7,.42,.04),s,-.32,.1,0);r.rotation.z=.24,i.add(r),i.add(K(new qe(.135,28,20),new ve({color:15330543,clearcoat:1,roughness:.35}),-.14,.4,0)),i.add(K(new qe(.128,28,20,0,Math.PI*2,.6,1.1),_e(1577738,.08),-.115,.395,0)),i.add(K(Ut(.26,.34,.4,.09),Ai(4936768),-.16,.08,0));let o=K(Ut(.02,.22,.2,.005),bo(1980972),.52,.34,0);return o.rotation.z=.5,i.add(o),i.add(K(Ut(.4,.2,.5,.05),s,.55,.12,0)),i}function xM(){let n=new xt,t=7307152,e=Ui(11,{cols:20,rows:8}),i=Ui(23,{cols:9,rows:9}),s=pe(t,e),r=pe(t,i),o=pe(3423045,{},{roughness:.45}),a=K(ze([[5.35,0,.33,.34],[4.6,.03,.47,.5],[3.7,.06,.55,.62,2.1],[2.7,.06,.6,.7,2.2],[1.5,.03,.72,.74,2.5],[.2,0,.88,.74,2.8],[-1.6,0,.92,.74,2.7],[-3.4,0,.8,.7,2.4],[-4.8,0,.63,.61,2.1],[-5.7,0,.54,.54,2]]),s);n.add(a),n.add(K(ze([[6.62,-.05,.012,.012],[6.45,-.045,.07,.07],[6.1,-.03,.17,.175],[5.7,-.015,.265,.27],[5.365,0,.332,.342]]),o));let c=K(Pe(.008,.02,.9),_e(14015200,.2),7,-.05,0);c.rotation.z=-Math.PI/2,n.add(c),n.add($u(3.55,.42)),n.add(K(ze([[4.72,.42,.03,.03],[4.35,.5,.26,.22],[3.85,.56,.37,.42],[3.3,.56,.39,.5],[2.75,.55,.35,.42],[2.25,.53,.27,.3]],{cap:!1}),bo()));let l=K(new mn(.4,.028,12,48,Math.PI),o,3.92,.52,0);l.rotation.y=Math.PI/2,l.scale.set(.95,1.13,1),n.add(l),n.add(K(ze([[2.4,.5,.26,.3],[1.6,.48,.27,.34],[.2,.44,.24,.34],[-1.6,.42,.18,.3],[-3.2,.4,.1,.22]]),s));for(let g of[1,-1]){n.add(K(ze([[2.05,-.13,.255,.43,3.4,g*.92],[1.4,-.12,.27,.45,3.4,g*.93],[.2,-.1,.27,.46,3.2,g*.86],[-1.4,-.08,.2,.42,2.8,g*.74],[-2.8,-.05,.08,.3,2.4,g*.62]],{cap:!1}),s)),n.add(K(ze([[2.06,-.13,.215,.39,3.4,g*.92],[1.5,-.12,.2,.36,3.2,g*.9]],{smooth:!1}),new We({color:461068,roughness:.9,side:re})));let v=K(Ut(.7,.78,.02,.008),o,2.05,-.12,g*.655);n.add(v);let d=[{s:.62,le:1.95,te:-4.92,t:.3,o:.1},{s:1.95,le:.36,te:-4.84,t:.2,o:.07},{s:3.95,le:-3.48,te:-4.7,t:.055,o:.01},{s:4.1,le:-3.95,te:-4.69,t:.035,o:.01}].map(w=>({...w,te:w.te+.72})),I=K(je(d,{sign:g,n:22}),r);n.add(I);let y=(w,H)=>[w,H].map(([_,x])=>({s:_,le:-4.18+(_-.6)*.045,te:-4.92+(_-.6)*.065,t:x,o:.09-_*.02}));n.add(K(je(y([.72,.11],[2.18,.075]),{sign:g}),r),K(je(y([2.22,.075],[3.82,.045]),{sign:g}),r));let M=K(ze([[-3.1,0,.02,.02],[-3.3,0,.05,.05],[-4.7,0,.05,.05],[-4.9,0,.03,.03]]),o,0,.01,g*4.13);n.add(M);for(let[w,H]of[[1.75,-1.7],[2.75,-2.9]])n.add(K(ze([[H+1,-.12,.012,.05],[H+.7,-.13,.045,.14],[H-.7,-.13,.045,.14],[H-1,-.1,.012,.06]]),s,0,.05,g*w));let A=K(ze([[.95,0,.01,.01],[.6,0,.13,.13],[0,0,.225,.225],[-1.6,0,.225,.225],[-2.3,0,.13,.13],[-2.75,0,.01,.01]]),pe(t,{}),-.9,-.44,g*1.75);n.add(A),n.add(In(I,fl(),new T(-2.5,.16,g*2.15),new T(0,1,0),new T(.85,.85,.5))),n.add(K(Ut(1.1,.02,.36,.008),s,-3.35,.555,g*.38));let $=new Ft(new qe(.035,16,12),new Re({color:new ft(g>0?1638246:16722463).multiplyScalar(5)}));$.position.set(-3.55,.05,g*4.12),n.add($),n.add(K(Ut(.16,.012,.5,.004),o,.9,.62,g*.45))}let h=K(je([{s:.45,le:-1.35,te:-5.3,t:.24},{s:.95,le:-2.2,te:-5.42,t:.19},{s:2.75,le:-4.35,te:-5.98,t:.09},{s:2.86,le:-4.62,te:-6.02,t:.06}].map(g=>({...g,te:g.te+.62})),{axis:"y"}),r);n.add(h),n.add(K(je([{s:.98,le:-4.83,te:-5.43,t:.1},{s:2.6,le:-5.32,te:-5.94,t:.05}],{axis:"y"}),r));for(let g of[1,-1]){n.add(In(h,fi(!0),new T(-4.1,1.75,g*.06),new T(0,0,g),new T(.7,.45,.4))),n.add(In(a,fl(),new T(-3.7,.12,g*.75),new T(0,0,g),new T(.5,.5,.5)));let v=mi("TEJAS");n.add(In(a,v,new T(3.55,-.12,g*.58),new T(0,0,g),new T(.95,.27,.5)))}let f=Eu(.5,.95);f.position.x=-6.12,n.add(f);let m=new xt;return m.add(Ps(3,0,-.55,1.2,.24,!0),Ps(-1.75,1.05,-.45,1.3,.33),Ps(-1.75,-1.05,-.45,1.3,.33)),n.add(m),{group:n,legs:m,ground:1.75,fly:2.1,plumes:[{x:-6.6,y:0,z:0,r:.42}],core:[f.userData.core],nose:6.7,length:13.2,kind:"jet"}}function _M(){let n=new xt,t=5857900,e=pe(t,Ui(41,{cols:13,rows:6,tint:.09}),{metalness:.45,roughness:.48,clearcoatRoughness:.09}),i=pe(t,Ui(47,{cols:7,rows:7,tint:.09}),{metalness:.45,roughness:.48,clearcoatRoughness:.09}),s=pe(2304046,{});n.add(K(ze([[8.1,-.08,.015,.01,1.5],[7.4,-.06,.28,.17,1.45],[6.2,0,.62,.4,1.45],[4.9,.05,.88,.58,1.5],[3.4,.05,1.2,.7,1.7],[1.8,.02,1.62,.72,2.3],[-.6,0,1.75,.7,2.8],[-3.2,0,1.6,.64,2.9],[-5.6,0,1.38,.53,2.9],[-6.7,0,1.22,.44,2.9]],{steps:10}),e)),n.add($u(5,.5)),n.add(K(ze([[6.5,.38,.03,.03],[6,.5,.29,.24],[5.3,.58,.42,.46],[4.6,.58,.43,.52],[3.8,.56,.36,.38],[3.1,.52,.2,.24]],{cap:!1}),bo(2759174))),n.add(K(ze([[3.7,.5,.3,.3],[2,.46,.52,.42],[-1,.4,.62,.42],[-5,.2,.5,.36]]),e));let r=[],o=[];for(let c of[1,-1]){n.add(K(ze([[3.55,-.12,.33,.42,3.2,c*1.34],[2.9,-.12,.38,.47,3.2,c*1.4],[1.2,-.08,.36,.5,3,c*1.4],[-1.6,-.05,.2,.42,2.6,c*1.4]],{cap:!1}),e)),n.add(K(ze([[3.56,-.12,.285,.375,3.2,c*1.34],[2.9,-.12,.25,.33,3,c*1.32]],{smooth:!1}),new We({color:329224,roughness:.95,side:re})));let l=[{s:1.35,le:1.7,te:-4.2,t:.3},{s:5.3,le:-2.25,te:-3.25,t:.05},{s:5.55,le:-2.75,te:-3.2,t:.03}];n.add(K(je(l.map(m=>({...m,te:m.te+(m.le-m.te)*.2})),{sign:c,n:22}),i)),n.add(K(je([{s:1.5,le:-3.06,te:-4.17,t:.07},{s:3.3,le:-3,te:-3.73,t:.05}],{sign:c}),i),K(je([{s:3.34,le:-3,te:-3.72,t:.05},{s:5.2,le:-2.98,te:-3.27,t:.03}],{sign:c}),i)),n.add(K(je([{s:1.35,le:-4.7,te:-7.35,t:.14},{s:3.55,le:-6.9,te:-7.9,t:.04},{s:3.7,le:-7.2,te:-7.85,t:.03}],{sign:c}),i));let u=new xt;u.position.set(0,.42,c*1.15),u.rotation.x=c*.46,u.add(K(je([{s:0,le:-2.9,te:-6,t:.2},{s:2.15,le:-4.9,te:-6.35,t:.06},{s:2.3,le:-5.2,te:-6.35,t:.04}],{axis:"y"}),i)),n.add(u);let h=K(Ut(.55,.34,.012,.004),new ve({map:fi(!0),clearcoat:1}),-5.25,1.2,c*.075);u.add(h);let f=Eu(.52,1);f.position.set(-7,0,c*.66),n.add(f),o.push(f.userData.core),r.push({x:-7.5,y:0,z:c*.66,r:.43}),n.add(K(Ut(2.6,.02,.42,.006),e,.5,-.71,c*.42))}n.add(K(new go(.16),_e(12159548,.12),6.3,-.42,0));let a=new xt;return a.add(Ps(4.7,0,-.45,1.35,.27,!0),Ps(-1.9,1.5,-.4,1.4,.38),Ps(-1.9,-1.5,-.4,1.4,.38)),n.add(a),{group:n,legs:a,ground:1.8,fly:2.2,plumes:r,core:o,nose:8.1,length:17.6,kind:"jet"}}function Hi(n,t,e,i,s,r){let o=new be(t+.004,t+.004,i,24,1,!0,s-r/2,r),a=new Ft(o,Go(n));return a.position.y=e,a.renderOrder=2,a}function yn(n,t,e=7037788){let i=[];for(let s=0;s<=16;s++){let r=s/16;i.push(new tt(n*(.38+.62*Math.sqrt(r)),-t*r))}return K(new Ts(i,48),new ve({color:e,metalness:1,roughness:.32,side:re}))}function ke(n,t,e,i={}){let s=Ui(e,{cols:12,rows:10,tint:.035});return K(Ge(n),pe(t,s,{metalness:.05,normalScale:new tt(.5,.5),...i}))}function Zt(n,t,e,i=1909548){return K(Ge([[n-.02,t-e/2],[n+.018,t-e/2],[n+.018,t+e/2],[n-.02,t+e/2]]),pe(i,{}))}function EM(n,t,e,i=20){let s=new xt,r=_e(11186876,.35),o=e-t;for(let a=0;a<i;a++)for(let c of[1,-1]){let l=a/i*Math.PI*2,u=l+c*Math.PI/i,h=new T(Math.cos(l)*n,t,Math.sin(l)*n),f=new T(Math.cos(u)*n,e,Math.sin(u)*n),m=K(Pe(.022,.022,h.distanceTo(f),8),r);m.position.copy(h).lerp(f,.5),m.quaternion.setFromUnitVectors(new T(0,1,0),f.sub(h).normalize()),s.add(m)}return s}function ml(n,t,e,i){let s=K(Ut(.1,i-e,.16,.03),pe(14278115,{}),Math.cos(t)*(n+.03),(e+i)/2,Math.sin(t)*(n+.03));return s.rotation.y=-t,s}function No(n,t,e,i={}){let s=9.6/t,r=new xt;return n.scale.setScalar(s),r.add(n),{group:r,ground:.55,fly:.55,plumes:e.map(o=>({x:o.x*s,y:o.y*s,z:o.z*s,r:o.r*s})),core:[],length:9.6,kind:"rocket",...i}}function $M(){let n=new xt,t=15330286,e=1.4;n.add(ke([[e,1.6],[e,21.2]],12166282,3),Zt(e,1.6,.3),Zt(e,8,.12),Zt(e,14.4,.12),Zt(e,21.2,.3)),n.add(EM(e-.05,21.35,22.9)),n.add(ke([[e*.8,21.3],[e*.8,23]],2764341,5)),n.add(ke([[e,22.9],[e,33]],t,7),Zt(e,23,.2),Zt(e,33,.2)),n.add(ke([[e,33.1],[1.6,34.6],[1.6,39.4],...Mn(1.6,39.5,4.8)],t,9),Zt(1.6,34.7,.12));let i=yn(1.15,1.7);i.position.y=1.6,n.add(i);let s=[{x:0,y:0,z:0,r:1}];for(let r=0;r<6;r++){let o=r*Math.PI/3+.26,a=Math.cos(o)*1.95,c=Math.sin(o)*1.95,l=new xt;l.position.set(a,0,c),l.add(ke([[.5,1.1],[.5,12.6],...Mn(.5,12.65,1.9)],t,20+r),Zt(.5,1.2,.2),Zt(.5,6.8,.1));let u=yn(.42,1);u.position.y=1.1,l.add(u);for(let h of[2,11.6]){let f=K(Ut(.5,.18,.2,.03),_e(10134446,.3),-Math.cos(o)*.55,h,-Math.sin(o)*.55);f.rotation.y=-o,l.add(f)}n.add(l),s.push({x:a,y:.1,z:c,r:.38})}for(let r of[.5,3.6])n.add(ml(e,r,2,21),ml(e,r,23.2,32.8));for(let r of[.35,.35+Math.PI])n.add(Hi(fi(),1.6,38,1.5,r,1.4),Hi(mi("ISRO",{vertical:!0}),e,28.2,6.2,r,1.05),Hi(mi("PSLV",{vertical:!0,color:"#26221e"}),e,17.6,4.8,r,.95));return No(n,44.4,s)}function SM(){let n=new xt,t=15527665,e=2;n.add(ke([[e,1.4],[e,22.8]],9333581,13),Zt(e,1.5,.3),Zt(e,12,.14),Zt(e,22.8,.3)),n.add(ke([[e,22.9],[e,31]],t,15),Zt(e,24.2,.12)),n.add(ke([[e,31],[2.5,32.4],[2.5,38.2],...Mn(2.5,38.3,5.1)],t,17),Zt(2.5,32.5,.14));let i=[];for(let s of[1,-1]){let r=yn(.72,1.6);r.position.set(0,1.5,s*.85),n.add(r),i.push({x:0,y:0,z:s*.85,r:.55});let o=new xt;o.position.x=s*3.75,o.add(ke([[1.6,1.8],[1.6,21.4],...Mn(1.6,21.5,3.9)],t,60+s),Zt(1.6,1.9,.3),Zt(1.6,8.6,.12),Zt(1.6,15.2,.12),Zt(1.6,21.4,.16));let a=yn(1.45,1.9);a.position.y=1.8,o.add(a),i.push({x:s*3.75,y:0,z:0,r:1.2});for(let c of[3.4,20.2])o.add(K(Ut(.75,.34,.5,.06),_e(10134446,.3),-s*1.85,c,0));for(let c of[Math.PI/2-1.57,Math.PI/2+1.57])o.add(Hi(mi("ISRO",{vertical:!0}),1.6,12.2,7.2,c,1.05));o.add(ml(1.6,s>0?.6:2.5,2.4,21)),n.add(o)}for(let s of[0,Math.PI])n.add(Hi(fi(),2.5,37,1.9,s,1.2),Hi(mi("LVM3",{vertical:!0}),e,27.4,5.4,s,.95));return No(n,43.4,i)}function wM(){let n=new xt,t=2040876;n.add(ke([[.65,1.1],[.65,11.4]],t,31,{roughness:.4}),Zt(.65,1.2,.2,16750899),Zt(.65,6.1,.08,16750899),Zt(.65,11.4,.16,16750899)),n.add(ke([[.65,11.5],[.65,14.6]],t,33,{roughness:.4}),ke([[.65,14.65],[.72,15],[.72,16],...Mn(.72,16.02,2)],15330286,35),Zt(.65,14.6,.1,16750899));let e=[];for(let i=0;i<7;i++){let s=i*Math.PI/3,r=i===6?0:.42,o=yn(.16,.5,10782314);o.position.set(Math.cos(s)*r,1.1,Math.sin(s)*r),n.add(o),e.push({x:Math.cos(s)*r,y:.6,z:Math.sin(s)*r,r:.14})}for(let i=0;i<4;i++){let s=K(je([{s:.6,le:.9,te:0,t:.1},{s:1.15,le:.35,te:0,t:.05}],{}),pe(16750899,{})),r=new xt;s.rotation.z=Math.PI/2,r.add(s),r.position.y=1.2,r.rotation.y=i*Math.PI/2+.6,n.add(r)}for(let i of[.35,.35+Math.PI])n.add(Hi(mi("AGNIBAAN",{vertical:!0,color:"#f4f6f8"}),.65,8.6,4.8,i,.95),Hi(fi(),.65,13,.75,i,1.4));return No(n,18,e)}function AM(){let n=new xt,t=15198700;n.add(ke([[.85,1.4],[.85,11.6]],2237997,51,{roughness:.36}),Zt(.85,1.5,.24,12729130),Zt(.85,11.6,.2,12729130)),n.add(ke([[.85,11.7],[.85,16.4]],t,53),Zt(.85,16.4,.14,12729130),ke([[.85,16.5],[.85,18.4]],2237997,55),ke([[.85,18.45],[.98,19],[.98,20.8],...Mn(.98,20.85,3)],t,57));let e=yn(.62,1.2);e.position.y=1.4,n.add(e);for(let i=0;i<4;i++){let s=new xt,r=K(je([{s:.8,le:1.6,te:0,t:.14},{s:1.7,le:.6,te:.05,t:.06}],{}),pe(12729130,{}));r.rotation.z=Math.PI/2,s.add(r),s.position.y=1.5,s.rotation.y=i*Math.PI/2+.6,n.add(s)}for(let i of[.35,.35+Math.PI])n.add(Hi(mi("VIKRAM",{vertical:!0,color:"#f4f6f8"}),.85,7.3,5.8,i,.95),Hi(fi(),.85,14.4,.95,i,1.3),Hi(mi("SKYROOT"),.98,19.9,.5,i,1.6));return No(n,24,[{x:0,y:.2,z:0,r:.55}])}function HM(){let n=new xt,t=dl(),e=_e(13028564,.25),i=pl(),s=K(Ut(3,1.7,3,.07),t,0,.2,0);n.add(s),n.add(K(Ut(3.12,.09,3.12,.02),e,0,1.08,0),K(Ut(3.12,.09,3.12,.02),e,0,-.68,0));for(let[u,h,f]of[[1.53,0,Math.PI/2],[-1.53,0,-Math.PI/2],[0,-1.53,Math.PI]]){let m=K(new Oe(2.6,1.4),i,u,.22,h);m.rotation.y=f,n.add(m)}let r=K(Ut(1.5,.05,2.5,.015),Ai(12173256,{roughness:.4,metalness:.7}),0,-1.12,2.62);r.rotation.x=.46,n.add(r);for(let u=-5;u<=5;u++){let h=K(Ut(1.4,.035,.03,.008),e,0,-1.1-u*.2*Math.sin(.46),2.62+u*.2*Math.cos(.46));n.add(h)}for(let u=0;u<4;u++){let h=new xt;h.rotation.y=u*Math.PI/2+Math.PI/4;let f=(v,p,d)=>{let I=new T(...v),y=new T(...p),M=K(Pe(d,d,I.distanceTo(y),20),e);M.position.copy(I).lerp(y,.5),M.quaternion.setFromUnitVectors(new T(0,1,0),y.sub(I).normalize()),h.add(M)};f([1.95,.7,0],[3.05,-1.72,0],.085),f([1.7,-.6,.45],[2.8,-1.2,0],.045),f([1.7,-.6,-.45],[2.8,-1.2,0],.045),f([2.45,-.4,0],[3.05,-1.72,0],.055),h.add(K(Ge([[.05,.12],[.2,.08],[.42,0],[.42,-.07],[.05,-.07]]),_e(11570511,.35),3.05,-1.8,0)),n.add(h);let m=yn(.3,.55,8022620),g=u*Math.PI/2+Math.PI/4;m.position.set(Math.cos(g)*.9,-.72,Math.sin(g)*.9),n.add(m)}let o=K(Ge([[.02,0],[.25,.03],[.45,.12],[.47,.12],[.26,0],[.02,-.03]]),Ai(15790837,{roughness:.35}),-.9,1.6,-.8);o.rotation.z=.5,n.add(o,K(Pe(.03,.03,.5,12),e,-.9,1.35,-.8)),n.add(K(Ut(.5,.35,.4,.03),Ai(1777446),.9,1.3,.7),K(Pe(.12,.14,.24,24),_e(2106411,.2),.9,1.56,.7));let a=K(new Oe(.9,.6),new ve({map:fi(),clearcoat:1}),.85,.55,1.512);n.add(a);let c=new xt;c.position.set(.1,-1.36,5),c.add(K(Ut(.9,.3,.66,.03),t));let l=K(Ut(.9,.04,.9,.01),i,0,.42,-.3);l.rotation.x=1,c.add(l);for(let u of[1,-1]){for(let f of[-.42,0,.42]){let m=K(Pe(.16,.16,.12,28),_e(9476517,.4),f,-.32,u*.45);m.rotation.x=Math.PI/2,c.add(m)}let h=K(Ut(.92,.05,.05,.015),e,0,-.16,u*.4);c.add(h)}return n.add(c),{group:n,ground:1.88,fly:2.6,plumes:[0,1,2,3].map(u=>({x:Math.cos(u*Math.PI/2+Math.PI/4)*.9,y:-1.25,z:Math.sin(u*Math.PI/2+Math.PI/4)*.9,r:.2})),core:[],length:8,kind:"lander"}}function TM(){let n=new xt,t=pe(15131871,Ui(71,{cols:7,rows:14,tint:.07}),{roughness:.6}),e=new xt;n.add(e),e.add(K(Ge([[1.75,-1.15],[1.78,-.98],[1.62,-.4],[.86,1.7],[.8,1.78]]),t)),e.add(K(Ge([[.8,1.78],[.8,2.02],[.72,2.1],[.02,2.12]]),pe(2764599,{}))),e.add(K(Ge([[.01,-1.62],[.7,-1.55],[1.3,-1.38],[1.68,-1.2],[1.76,-1.13]]),new ve({color:3482907,roughness:.62,metalness:.1,clearcoat:.25,clearcoatRoughness:.4}))),e.add(Zt(1.77,-1.06,.1,9080728));let i=(c,l)=>{let u=(l+.4)/2.1,h=1.62+(.86-1.62)*u;return[Math.cos(c)*h,l,Math.sin(c)*h]},s=Math.atan2(.76,2.1);for(let c of[.95,2.1,4.2]){let l=new xt;l.position.set(...i(c,.45)),l.rotation.order="YXZ",l.rotation.y=-c;let u=new xt;u.rotation.z=s,l.add(u);let h=K(new mn(.2,.04,16,48),_e(12041928,.25));h.rotation.y=Math.PI/2,u.add(h);let f=K(new Rs(.18,40),new ve({color:329484,metalness:.4,roughness:.02,clearcoat:1}),.015,0,0);f.rotation.y=Math.PI/2,u.add(f),n.children[0].add(l)}let r=new xt;r.position.set(...i(2.95,.2)),r.rotation.order="YXZ",r.rotation.y=-2.95;let o=new xt;o.rotation.z=s,r.add(o),o.add(K(Ut(.05,.95,.72,.022),pe(15131871,{}),.02,0,0),K(Ut(.04,.05,.3,.012),_e(13225686,.2),.07,.05,0)),e.add(r);for(let c=0;c<6;c++){let l=c*Math.PI/3+.2,u=K(Pe(.07,.04,.12,20),_e(5589828,.4),...i(l,-.55));u.rotation.z=-Math.PI/2,u.rotation.order="YXZ",u.rotation.y=-l,e.add(u)}let a=(c,l,u,h,f)=>{let m=p=>1.62+-.7600000000000001*((p+.4)/2.1)+.012,g=new be(m(l+u/2),m(l-u/2),u,24,1,!0,h-f/2,f),v=new Ft(g,Go(c));v.position.y=l,v.renderOrder=2,e.add(v)};for(let c of[.45,.45+Math.PI])a(fi(),.95,.42,c,.6),a(mi("GAGANYAAN"),-.12,.27,c,1.15);return n.scale.setScalar(1.5),{group:n,ground:2.45,fly:3.3,plumes:[],core:[],length:11,kind:"capsule"}}function RM(){let n=new xt,t=dl(),e=pl(),i=_e(13028564,.25);n.add(K(Ut(1.7,2.3,1.7,.05),t),K(Ut(1.78,.08,1.78,.02),i,0,1.17,0),K(Ut(1.78,.08,1.78,.02),i,0,-1.17,0));for(let a of[1,-1]){let c=K(Pe(.05,.05,.9,16),i,0,0,a*1.25);c.rotation.x=Math.PI/2,n.add(c);for(let l=0;l<3;l++){let u=new xt;u.position.set(0,0,a*(2.5+l*1.82)),u.rotation.z=.35;let h=K(new Oe(1.72,1.9),e,.032,0,0);h.rotation.y=Math.PI/2,u.add(h,K(Ut(.05,2,1.76,.015),i)),n.add(u)}}n.add(K(Ge([[.42,-1.2],[.5,-1.3],[.5,-2.1],[.45,-2.12],[.45,-1.4],[.02,-1.35]]),Ai(1382430,{side:re})));let s=K(new qe(.62,40,20,0,6.29,0,.75),_e(1713216,.03,{clearcoat:1}),0,-1.35,0);s.rotation.x=Math.PI,s.position.y=-1.3,n.add(s);let r=K(Ge([[.02,0],[.4,.06],[.75,.24],[.78,.24],[.42,.02],[.02,-.04]]),pe(15725044,{}),.7,1.75,.4);r.rotation.z=-.5,n.add(r,K(Pe(.04,.04,.6,14),i,.65,1.45,.4));let o=K(new Oe(.8,.53),new ve({map:fi(),clearcoat:1}),.861,.55,0);return o.rotation.y=Math.PI/2,n.add(o),{group:n,ground:3,fly:3.4,plumes:[],core:[],length:13,kind:"satellite"}}function Po(n,t,e,i,s=4,r=Math.PI/4){for(let o=0;o<s;o++){let a=new xt,c=K(je(t,{n:20}),i);c.rotation.z=Math.PI/2,a.add(c),a.position.y=e,a.rotation.y=r+o*Math.PI*2/s,n.add(a)}}function Su(n,t,e,i){let s=yn(e,i);s.rotation.z=-Math.PI/2,s.position.x=t,n.add(s);let r=new Ft(new Rs(e*.72,40),new Re({color:1313286}));return r.position.x=t-i*.35,r.rotation.y=-Math.PI/2,n.add(r),r}var Uo=()=>new We({color:329224,roughness:.95,side:re});function kM(){let n=new xt,t=new xt,e=.44;t.rotation.z=-Math.PI/2,n.add(t),t.updateMatrixWorld(!0);let i=15001579,s=pe(2106926,{}),r=pe(12173513,Ui(83,{cols:4,rows:4})),o=ke([[.37,-5.42],[e,-5.05],[e,2.5],[.415,3.9],[.35,4.86],[.335,4.9],[.318,4.86],[.3,4.1]],i,81);t.add(o),t.add(K(new be(.312,.29,.75,56,1,!0),Uo(),0,4.42,0),K(Ge([[.01,4.06],[.3,4.06]]),Uo())),t.add(K(Ge([[.23,4.06],[.225,4.66],[.2,4.9],[.105,5.4],[.012,5.86],[.001,5.87]]),s));for(let h=0;h<4;h++){let f=h*Math.PI/2,m=K(Ut(.11,.5,.018,.006),s,Math.cos(f)*.262,4.4,Math.sin(f)*.262);m.rotation.y=-f,t.add(m)}t.add(Zt(e,2.5,.05),Zt(e,.35,.05),Zt(e,2.05,.16,16750899),Zt(e,-2.75,.05),Zt(e,-3.5,.16,1214471),Zt(e,-5.02,.12)),Po(t,[{s:.4,le:2.25,te:0,t:.13},{s:1.06,le:.95,te:.06,t:.05},{s:1.1,le:.84,te:.08,t:.03}],-2.4,r),Po(t,[{s:.4,le:.92,te:0,t:.1},{s:.98,le:.42,te:.02,t:.04}],-5,r);for(let h of[Math.PI/4,-Math.PI*.75])for(let f of[-.09,.09]){let m=K(Ut(.03,2.1,.035,.01),s,Math.cos(h+f)*(e+.008),1.3,Math.sin(h+f)*(e+.008));m.rotation.y=-h-f,t.add(m)}for(let h of[1,-1])n.add(In(o,mi("BRAHMOS"),new T(1.2,.03,h*e),new T(0,0,h),new T(1.55,.36,.5))),n.add(In(o,fi(),new T(3,.03,h*.43),new T(0,0,h),new T(.54,.36,.5)));let a=Su(n,-5.35,.33,.42),c=new xt,l=pe(2898501,{},{metalness:.4}),u=1.75;for(let h of[1.9,-3.5]){let f=K(new mn(e+.06,.05,14,48,Math.PI*.8),Ai(1316635,{roughness:.9}),h,u,0);f.rotation.set(Math.PI*1.1,Math.PI/2,0,"YXZ"),f.scale.z=3,c.add(f);for(let m of[1,-1]){let g=K(Ut(.14,u-.38,.14,.03),l,h,(u-.38)/2,m*.42);g.rotation.x=m*-.12,c.add(g)}c.add(K(Ut(.3,.14,.95,.03),l,h,u-.58,0),K(Ut(.34,.1,1.7,.03),l,h,.05,0))}return c.add(K(Ut(5.4,.1,.16,.03),l,-.8,.06,0)),{group:n,stand:c,ground:u,fly:2.15,plumes:[{x:-5.7,y:0,z:0,r:.3}],core:[a],nose:5.87,length:8.6,kind:"missile",sea:!0,view:[.86,.13,.8],look:1.6,verbs:["Back to stand","Sea skim"]}}function FM(){let i=new xt,s=new xt;s.rotation.z=-Math.PI/2,i.add(s),s.updateMatrixWorld(!0);let r=pe(15132906,{}),o=pe(2106926,{}),a=pe(13028563,Ui(93,{cols:3,rows:3})),c=ke([[.23,-4.3],[.27,-4.1],[.27,2.55]],15132906,91);s.add(c),s.add(K(Ge([[.27,2.56],...Mn(.27,2.6,1.9,18,.9)]),pe(3817544,{},{roughness:.4}))),s.add(Zt(.27,2.55,.05),Zt(.27,1.25,.1,16750899),Zt(.27,.62,.04),Zt(.27,-2.7,.04),Zt(.27,-4.08,.1));for(let p=0;p<4;p++){let d=p*Math.PI/2,I=new xt;I.position.set(Math.cos(d)*.345,0,Math.sin(d)*.345),I.add(K(Ge([[.02,-3.35],[.1,-2.75],[.112,-2.5],[.112,.2],[.1,.4],[.088,.4],[.08,.1]],36),r),K(new be(.086,.08,.34,32,1,!0),Uo(),0,.22,0),K(Ge([[.001,.06],[.082,.06]],32),Uo())),I.add(K(Ge([[.05,.06],[.045,.36],[.001,.56]],28),o)),s.add(I)}Po(s,[{s:.24,le:1.2,te:0,t:.1},{s:.92,le:.42,te:.1,t:.04},{s:.95,le:.36,te:.12,t:.03}],-1.15,a),Po(s,[{s:.24,le:.95,te:0,t:.09},{s:.82,le:.45,te:0,t:.035}],-4.1,a);for(let p of[1,-1])i.add(In(c,mi("AKASH"),new T(1.88,.02,p*.27),new T(0,0,p),new T(.78,.23,.3))),i.add(In(c,fi(),new T(.93,.02,p*.27),new T(0,0,p),new T(.3,.2,.3)));let l=Su(i,-4.25,.2,.3),u=new xt,h=new xt,f=pe(4870712,Ui(97,{cols:6,rows:5}),{roughness:.6,clearcoatRoughness:.25}),m=_e(9278878,.35),g=3.55;h.position.y=g,h.rotation.z=.66,u.add(h);for(let p of[-1.5,0,1.5]){h.add(K(Ut(7.4,.2,.2,.03),f,-.5,-.68,p));for(let d of[1,-3.75])h.add(K(Ut(.3,.34,.1,.02),m,d,-.43,p));if(p){let d=i.clone();d.position.z=p,d.traverse(I=>{I.material===l.material&&(I.material=l.material.clone())}),h.add(d)}}for(let p of[1.9,-1,-3.4])h.add(K(Ut(.24,.2,3.5,.03),f,p,-.86,0));for(let p of[1,-1]){let d=K(Ut(.7,1.75,.22,.05),f,-.35,1.55,p*.95);u.add(d);let I=new T(.9,.75,p*.5),y=new T(1.9,-.9,p*.5).applyAxisAngle(new T(0,0,1),.66).add(new T(0,g,0)),M=y.clone().sub(I);for(let[A,$,w]of[[.1,.55,f],[.06,1,m]]){let H=K(Pe(A,A,M.length()*$,24),w);H.position.copy(I).addScaledVector(M,$/2),H.quaternion.setFromUnitVectors(new T(0,1,0),M.clone().normalize()),u.add(H)}}let v=K(Pe(.16,.16,2.3,28),m,-.35,2.3,0);v.rotation.x=Math.PI/2,u.add(v),u.add(K(Ge([[.01,.42],[1.45,.42],[1.45,.72],[.01,.72]]),f),K(Ut(4.4,.34,3,.06),f,-.2,.27,0));for(let p of[-2.1,1.7])for(let d of[1,-1])u.add(K(Ut(.2,.2,1.1,.03),f,p,.28,d*1.9),K(Pe(.08,.08,.5,20),m,p,.28,d*2.35),K(Pe(.3,.34,.07,28),m,p,.035,d*2.35));return{group:i,stand:u,ground:g,fly:g,plumes:[{x:-4.5,y:0,z:0,r:.22}],core:[l],nose:4.5,length:11,kind:"missile",pitch:.66,view:[.5,.05,1],look:3.1,verbs:["Reload","Launch"]}}var gl={tejas:xM,amca:_M,brahmos:kM,akash:FM,pslv:$M,lvm3:SM,agnibaan:wM,vikram1:AM,lander:HM,capsule:TM,satellite:RM};var wu="./earth-day.jpg";var Au="./earth-night.jpg";var Hu="./earth-clouds.jpg";var Tu="./earth-water.jpg";var Vn="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}",gi=(n,t,e)=>new T(n,t,e),Ru={runway:{sun:gi(-.8,.085,-.4),zenith:[.018,.045,.15],horizon:[.62,.2,.075],glow:[1.5,.52,.15],clouds:1,stars:.25,hills:1,disc:1,key:[16754008,3.6],fill:[12177663,1.7],env:1,exposure:.92,wet:1},pad:{sun:gi(.6,.02,-.8),zenith:[.012,.024,.075],horizon:[.34,.12,.09],glow:[1,.36,.13],clouds:.75,stars:.9,hills:1,disc:0,key:[16773338,3],keyAt:gi(9,13,12),fill:[8825087,1.1],env:.8,exposure:.98,wet:1},moon:{sun:gi(.78,.36,.4),zenith:[0,0,0],horizon:[0,0,0],glow:[0,0,0],clouds:0,stars:1,hills:0,disc:0,key:[16775920,5.2],fill:[14213876,.9],env:1.15,exposure:.92,wet:0},orbit:{sun:gi(.62,.5,.6),zenith:[0,0,0],horizon:[0,0,0],glow:[0,0,0],clouds:0,stars:1,hills:0,disc:0,key:[16775404,2.5],fill:[8237311,.9],fillAt:gi(4,-8,9),env:.95,exposure:.88,wet:0}},PM={jet:"runway",missile:"runway",rocket:"pad",lander:"moon",capsule:"orbit",satellite:"orbit",globe:"orbit"};function ku(){return new Qt({side:Ee,depthWrite:!1,uniforms:{sun:{value:gi(0,1,0)},zenith:{value:new ft},horizon:{value:new ft},glow:{value:new ft},uC:{value:0},uH:{value:0},uD:{value:0},uT:{value:0},uSpace:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 sun,zenith,horizon,glow;uniform float uC,uH,uD,uT,uSpace;varying vec3 p;${Vn}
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
    }`})}function UM(){let t=new Float32Array(9600),e=new Float32Array(3200),i=new Float32Array(3200*3),s=7,r=()=>(s=s*16807%2147483647)/2147483647;for(let l=0;l<3200;l++){let u=r()*2-1,h=r()*6.2832;l%3===0&&(u=Math.sin(h)*.55+(r()-.5)*r()*.5,u=Math.max(-1,Math.min(1,u)));let f=Math.sqrt(1-u*u);t.set([Math.cos(h)*f*176,u*176,Math.sin(h)*f*176],l*3),e[l]=1+Math.pow(r(),9)*4.2;let m=r();i.set(m<.2?[1,.82,.64]:m>.7?[.72,.84,1]:[1,1,1],l*3)}let o=new ae;o.setAttribute("position",new ye(t,3)),o.setAttribute("sz",new ye(e,1)),o.setAttribute("col",new ye(i,3));let a=new Qt({transparent:!0,depthWrite:!1,blending:Ye,uniforms:{uA:{value:1},uPx:{value:1},uT:{value:0},uLow:{value:0}},vertexShader:"attribute float sz;attribute vec3 col;uniform float uPx,uT,uA,uLow;varying vec3 c;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=sz*uPx;float h=normalize(position).y;c=col*(.35+.3*sz)*uA*(.85+.15*sin(uT*2.+position.x*9.))*mix(1.,smoothstep(.08,.5,h),uLow);}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.1,d),1.);}"}),c=new ar(o,a);return c.frustumCulled=!1,c.userData.fx=!0,c.renderOrder=-9,c}function NM(n=420){let t=new Float32Array(n*4);for(let r=0;r<n;r++)t.set([Math.random(),Math.random(),Math.random(),Math.random()],r*4);let e=new ae;e.setAttribute("position",new ye(new Float32Array(n*3),3)),e.setAttribute("seed",new ye(t,4));let i=new Qt({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uA:{value:0},uScale:{value:500},uSpread:{value:15},uRise:{value:3.4},uSize:{value:3.4},uRate:{value:.2},uTop:{value:new ft(.5,.5,.58)},uHot:{value:new ft(3.2,1.25,.4)}},vertexShader:`attribute vec4 seed;uniform float uT,uA,uScale,uSpread,uRise,uSize,uRate;varying float l,a,r;varying vec2 k;
    void main(){l=fract(seed.x+uT*uRate*(.7+.6*seed.y));float ang=seed.z*6.2832+l*.5,rad=1.1+pow(l,.62)*uSpread*(.45+.75*seed.w);
      vec3 q=vec3(cos(ang)*rad,.25+pow(l,1.35)*uRise*(.4+1.1*seed.y)+.35*sin(l*9.+seed.z*20.)*l,sin(ang)*rad);
      vec4 e=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(1000.,uSize*(.35+1.25*sqrt(l))*uScale/-e.z);
      a=uA*smoothstep(0.,.07,l)*pow(1.-l,1.4);r=seed.y*6.28+l*(seed.z-.5)*3.;k=seed.zw*40.;}`,fragmentShader:`uniform vec3 uTop,uHot;varying float l,a,r;varying vec2 k;${Vn}
    void main(){vec2 u=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 w=mat2(c,-s,s,c)*u;float d=length(u)*2.,n=fbm(w*4.5+k);
      float al=smoothstep(1.,.15,d+(n-.45)*1.1)*a;if(al<.004)discard;
      vec3 col=uTop*(.42+.85*smoothstep(.45,-.45,u.y)*(.55+n))+uHot*pow(1.-l,5.)*(.5+n);gl_FragColor=vec4(col,al*.6);}`}),s=new ar(e,i);return s.frustumCulled=!1,s.userData.fx=!0,s.renderOrder=4,s}function DM(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createRadialGradient(128,128,0,128,128,128);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.06,"rgba(255,240,220,.7)"),e.addColorStop(.25,"rgba(255,200,150,.14)"),e.addColorStop(1,"rgba(255,160,90,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createLinearGradient(0,0,256,0),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(.5,"rgba(255,245,230,.55)"),e.addColorStop(1,"rgba(255,220,190,0)"),t.fillStyle=e,t.fillRect(0,126.5,256,3),new Si(n)}function qM(){let n=91,t=()=>(n=n*16807%2147483647)/2147483647,e=[];for(let p=0;p<230;p++){let d=.7+Math.pow(t(),5)*17,I=t()*6.2832,y=9+d*1.5+t()*120;e.push([Math.cos(I)*y,Math.sin(I)*y,d])}let i=(p,d)=>{let I=Math.sin(p*127.1+d*311.7)*43758.5453;return I-Math.floor(I)},s=(p,d)=>{let I=Math.floor(p),y=Math.floor(d),M=p-I,A=d-y;return M=M*M*(3-2*M),A=A*A*(3-2*A),(i(I,y)*(1-M)+i(I+1,y)*M)*(1-A)+(i(I,y+1)*(1-M)+i(I+1,y+1)*M)*A},r=260,o=new Oe(2,2,r,r),a=o.attributes.position,c=o.attributes.uv;for(let p=0;p<a.count;p++){let d=a.getX(p),I=a.getY(p),y=Math.sign(d)*Math.pow(Math.abs(d),2.1)*170,M=-Math.sign(I)*Math.pow(Math.abs(I),2.1)*170,A=Math.hypot(y,M),$=Math.min(1,Math.max(0,(A-7)/26)),w=(s(y*.05+9,M*.05)-.5)*5*$+(s(y*.35,M*.35)-.5)*.5*$+(s(y*1.7,M*1.7)-.5)*.06+Math.pow(Math.max(0,(A-85)/85),1.5)*17*s(y*.03+4,M*.03+2);for(let[H,_,x]of e){let k=Math.hypot(y-H,M-_)/x;k<1.9&&(w+=x*(k<1?-.2*(1-k*k)+.055*k*k*k:.055*Math.pow(1-(k-1)/.9,2)))}a.setXYZ(p,y,w,M),c.setXY(p,y/9,M/9)}o.computeVertexNormals();let l=512,u=new Float32Array(l*l);for(let p=0;p<l*l;p++)u[p]=t()*.45;for(let p=0;p<420;p++){let d=2+Math.pow(t(),4)*34,I=t()*l,y=t()*l,M=Math.ceil(d*1.5);for(let A=-M;A<=M;A++)for(let $=-M;$<=M;$++){let w=Math.hypot($,A)/d;w<1.5&&(u[(Math.floor(y+A)+l)%l*l+(Math.floor(I+$)+l)%l]+=d*(w<1?-.16*(1-w*w):.05*(1.5-w)))}}let h=document.createElement("canvas");h.width=h.height=l;let f=h.getContext("2d"),m=f.createImageData(l,l);for(let p=0;p<l;p++)for(let d=0;d<l;d++){let I=u[p*l+(d+l-1)%l]-u[p*l+(d+1)%l],y=u[(p+l-1)%l*l+d]-u[(p+1)%l*l+d],M=1/Math.hypot(I,y,1),A=(p*l+d)*4;m.data.set([(I*M*.5+.5)*255,(y*M*.5+.5)*255,(M*.5+.5)*255,255],A)}f.putImageData(m,0,0);let g=new Si(h);g.wrapS=g.wrapT=fn,g.anisotropy=8;let v=new Ft(o,new We({color:9407364,roughness:1,metalness:0,normalMap:g,normalScale:new tt(.5,.5),envMapIntensity:.1}));return v.receiveShadow=!0,v}var Ml=null;function ZM(){if(Ml)return Ml;let n=new yo,t=(e,i)=>{let s=n.load(e);return s.wrapS=fn,s.anisotropy=8,i&&(s.colorSpace=Fe),s};return Ml={day:{value:t(wu,!0)},night:{value:t(Au)},cloud:{value:t(Hu)},water:{value:t(Tu)}}}var Zn=(n,t,e=1)=>{let i=n*Math.PI/180,s=t*Math.PI/180;return gi(Math.cos(i)*Math.cos(s),Math.sin(i),-Math.cos(i)*Math.sin(s)).multiplyScalar(e)};function vl(n,t){let e=new xt,i={...ZM(),sun:{value:t},uT:{value:0}},s="varying vec2 vUv;varying vec3 n,w;void main(){vUv=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",r=new Ft(new qe(n,128,96),new Qt({uniforms:i,vertexShader:s,fragmentShader:`uniform sampler2D day,night,cloud,water;uniform vec3 sun;uniform float uT;varying vec2 vUv;varying vec3 n,w;
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float l=dot(N,sun),d=smoothstep(-.12,.35,l);vec2 cu=vUv+vec2(uT*.00022,0.);
      vec3 g=texture2D(day,vUv).rgb;float sea=texture2D(water,vUv).r,cl=texture2D(cloud,cu).r,sh=texture2D(cloud,cu+vec2(.0022,.0014)).r;
      vec3 c=pow(g,vec3(.92))*1.5*max(l,0.)*(1.-.55*sh);c+=vec3(1.,.88,.68)*sea*pow(max(dot(reflect(-sun,N),V),0.),38.)*.75*(1.-cl);
      c=mix(c,vec3(1.35,1.38,1.42)*(max(l,0.)*.92+.02),smoothstep(.12,.85,cl)*.92);
      c+=vec3(1.,.62,.28)*pow(max(texture2D(night,vUv).r-.2,0.)*1.25,1.25)*3.4*(1.-d)*(1.-.7*cl)+pow(g,vec3(.8))*vec3(.05,.085,.17)*(1.-d)*3.4;
      float f=pow(max(1.-max(dot(N,V),0.),0.),2.6);c=mix(c,vec3(.22,.5,1.15)*(.12+max(l+.12,0.)),f*.8);c+=vec3(.9,.32,.1)*exp(-l*l*81.)*.09;
      gl_FragColor=vec4(c,1.);}`})),o=new Ft(new qe(n*1.045,96,64),new Qt({uniforms:{sun:i.sun},vertexShader:s,side:Ee,transparent:!0,depthWrite:!1,blending:Ye,fragmentShader:"uniform vec3 sun;varying vec2 vUv;varying vec3 n,w;void main(){vec3 V=normalize(cameraPosition-w);float f=max(-dot(normalize(n),V),0.);float l=dot(normalize(n),sun);gl_FragColor=vec4(vec3(.2,.5,1.3)*pow(f,2.)*5.*smoothstep(-.3,.6,l)*smoothstep(0.,.32,f),1.);}"}));return o.userData.fx=!0,r.userData.fx=!0,e.add(r,o),e.userData.U=i,e}var qo=class{constructor(t,e){this.app=t,this.g=new xt,e.add(this.g),this.scene=e,this.sky=new Ft(new qe(180,64,40),ku()),this.sky.renderOrder=-10,this.sky.userData.fx=!0,this.sky.frustumCulled=!1,this.stars=UM(),this.smoke=NM(),this.flare=new ws(new bn({map:DM(),blending:Ye,depthWrite:!1,transparent:!0,color:new ft(1.6,1.45,1.2)})),this.flare.userData.fx=!0,this.flare.renderOrder=-8,this.fill=new Un(16777215,1),this.g.add(this.sky,this.stars,this.smoke,this.flare,this.fill),this.beams=this.floodlights(),this.g.add(this.beams),this.envs={}}floodlights(){let t=new xt,e=new be(.12,3.6,21,40,1,!0);e.translate(0,-10.5,0);let i=new Qt({transparent:!0,depthWrite:!1,side:re,blending:Ye,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(.75,.86,1.)*f*pow(max(u.y,0.),2.4)*.16,1.);}"});for(let[s,r]of[[-13,-9],[13,-11],[-15,7],[15,8]]){let o=new Ft(e,i);o.position.set(s,9.5,r),o.quaternion.setFromUnitVectors(gi(0,-1,0),gi(-s,-5.5,-r).normalize()),o.userData.fx=!0,o.frustumCulled=!1,t.add(o);let a=new Ft(new qe(.2,16,12),new Re({color:new ft(1,.96,.88).multiplyScalar(9)}));a.position.copy(o.position),a.userData.fx=!0,t.add(a);let c=new Ft(new be(.07,.12,9.5,10),new We({color:3818064,metalness:.7,roughness:.4}));c.position.set(s,4.75,r),c.userData.fx=!0,t.add(c)}return t}environment(t){if(this.envs[t])return this.envs[t];let e=Ru[t],i=new Ss,s=ku();this.paint(s,e),s.uniforms.uD.value=0,i.add(new Ft(new qe(50,48,24),s));let r=(c,l,u,h,f,m,g)=>{let v=new Ft(new Oe(c,l),new Re({color:new ft(m).multiplyScalar(g),side:re}));v.position.set(u,h,f),v.lookAt(0,0,0),i.add(v)};if(t==="runway"||t==="pad"){for(let c of[-8,6])r(36,1.5,0,17,c,14674687,7);r(5,14,21,7,14,16769730,5),r(4,14,-22,7,13,12375807,4)}else t==="moon"?(r(80,80,0,-14,0,9407364,.42),r(6,6,e.sun.x*24,e.sun.y*24,e.sun.z*24,16777215,26),r(5,18,-22,8,12,13623551,5),r(9,5,6,9,22,16773340,7)):(r(90,90,0,-16,0,3108816,.9),r(7,7,e.sun.x*24,e.sun.y*24,e.sun.z*24,16777215,26),r(5,18,-22,8,12,14674687,5),r(9,5,6,7,22,16773340,8));let o=new $s(this.app.r),a=o.fromScene(i,.01).texture;return o.dispose(),this.envs[t]=a}paint(t,e){let i=t.uniforms;i.sun.value.copy(e.sun).normalize(),i.zenith.value.setRGB(...e.zenith),i.horizon.value.setRGB(...e.horizon),i.glow.value.setRGB(...e.glow),i.uC.value=e.clouds,i.uH.value=e.hills,i.uD.value=e.disc}set(t){let e=PM[t],i=this.look=Ru[e],s=this.app;this.kind=t,this.name=e,this.wet=!!i.wet,this.paint(this.sky.material,i);let r=i.sun.clone().normalize();if(this.scene.environment=this.environment(e),this.scene.environmentIntensity=i.env,s.r.toneMappingExposure=i.exposure,s.key.color.set(i.key[0]),s.key.intensity=i.key[1],s.key.position.copy(i.keyAt||r.clone().multiplyScalar(22)),e==="runway"&&(s.key.position.y=Math.max(s.key.position.y,7)),this.fill.color.set(i.fill[0]),this.fill.intensity=i.fill[1],this.fill.position.copy(i.fillAt||gi(8,7,14)),this.flare.visible=e==="runway"||e==="orbit"&&t!=="globe"||e==="moon",this.flare.position.copy(r).multiplyScalar(165),this.flare.scale.setScalar(e==="runway"?46:60),e==="moon"&&!this.moon){this.moon=qM(),this.g.add(this.moon);let l=this.moonEarth=vl(9,r);l.position.set(-30,17,-136),l.rotation.set(.2,-2.5,.35),this.g.add(l)}this.moon&&(this.moon.visible=this.moonEarth.visible=e==="moon");let o=t==="capsule"||t==="satellite";if(o&&!this.below){let l=this.below=vl(72,r);l.position.set(0,-86,-30),l.quaternion.setFromUnitVectors(Zn(20,80),gi(.12,.94,.3).normalize()),this.g.add(l)}this.below&&(this.below.visible=o),this.beams.visible=t==="rocket";let a=this.smoke.material.uniforms,c=e==="moon";this.smoke.visible=t==="rocket"||c,a.uSpread.value=c?12:15,a.uRise.value=c?.9:3.6,a.uSize.value=c?2:3.7,a.uRate.value=c?.42:.2,a.uTop.value.setRGB(...c?[.42,.4,.37]:[.46,.44,.52]),a.uHot.value.setRGB(...c?[.25,.2,.14]:[3.4,1.3,.42])}update(t,e,i,s,r,o,a){this.sky.position.copy(s.position),this.stars.position.copy(s.position);let c=this.sky.material.uniforms;c.uT.value=t,c.uSpace.value=this.kind==="rocket"?Math.pow(Math.max(0,i-.45)/.55,1.5)*.94:0;let l=this.stars.material.uniforms;l.uT.value=t,l.uPx.value=r*1.25,l.uLow.value=this.wet?1:0,l.uA.value=this.look.stars+c.uSpace.value*.5,this.flare.visible&&this.flare.position.copy(this.look.sun).normalize().multiplyScalar(165).add(s.position);for(let h of[this.below,this.moonEarth])h&&h.visible&&(h.userData.U.uT.value=t);this.below?.visible&&this.below.rotateY(this.kind==="capsule"?25e-5*e:4e-5);let u=this.smoke.material.uniforms;u.uT.value=t,u.uScale.value=o*r/(2*Math.tan(s.fov*Math.PI/360)),this.smoke.position.y=-i*13,u.uA.value=this.kind==="rocket"?Math.min(1,e*2.4)*(1-Math.max(0,i-.75)*4):e*.55,this.kind==="missile"?(this.smoke.visible=!!a&&e>.01&&e<.85,a&&(this.smoke.position.copy(a),u.uA.value=Math.min(1,e*7)*Math.min(1,(.85-e)*3))):this.smoke.position.x=0,this.beams.position.y=-i*26,this.kind==="rocket"&&(this.beams.visible=i<.8)}},Do={LEO:"#ff9a3d",SSO:"#ff9a3d",MEO:"#a79bff",GEO:"#35d695"},Il=3.4,Fu=n=>Il*(1.06+.8*Math.log10(1+Math.max(n,0)/700)/Math.log10(1+36e3/700));function VM(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,"#fff"),i.addColorStop(.2,"#fff"),i.addColorStop(.3,n),i.addColorStop(.42,n+"66"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,64,64),new Si(t)}function BM(n){let t=document.createElement("canvas"),e=t.getContext("2d");e.font="600 30px Archivo, Segoe UI, sans-serif",t.width=Math.ceil(e.measureText(n).width)+12,t.height=42,e.font="600 30px Archivo, Segoe UI, sans-serif",e.shadowColor="#000",e.shadowBlur=6,e.fillStyle="#e9f0f8",e.fillText(n,6,31);let i=new Si(t);return i.colorSpace=Fe,[i,t.width/t.height]}function Cu(){let n=new Date,t=(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(n.getUTCFullYear(),0,0))/864e5,e=Zn(-23.44*Math.cos(2*Math.PI/365*(t+10)),(12-n.getUTCHours()-n.getUTCMinutes()/60)*15),i=new xt,s=vl(Il,e),r=new xt;i.add(s,r);let o=[];for(let u=0;u<=256;u++)o.push(Zn(0,u*360/256,Fu(35786)));let a=new or(new ae().setFromPoints(o),new Hs({color:3528341,transparent:!0,opacity:.28}));a.userData.fx=!0,i.add(a);let c={};for(let u in Do)c[u]=new bn({map:VM(Do[u]),transparent:!0,depthWrite:!1});return{group:i,ground:0,fly:0,plumes:[],core:[],length:11,kind:"globe",sats:u=>{for(let h of[...r.children])r.remove(h),h.isLine?(h.geometry.dispose(),h.material.dispose()):h.userData.own&&(h.material.map.dispose(),h.material.dispose());for(let h of u){if(h.alt>6e4)continue;let f=Zn(h.lat,h.lon,Fu(h.alt)),m=new ws(c[h.type]||c.LEO);m.position.copy(f),m.scale.setScalar(.34),m.userData.fx=!0;let g=new or(new ae().setFromPoints([Zn(h.lat,h.lon,Il*1.002),f]),new Hs({color:Do[h.type]||Do.LEO,transparent:!0,opacity:.4}));if(g.userData.fx=!0,r.add(g,m),u.length<=24){let[v,p]=BM(h.name),d=new ws(new bn({map:v,transparent:!0,depthWrite:!1}));d.position.copy(f),d.center.set(-.09,.5),d.scale.set(.23*p,.23,1),d.userData={fx:!0,own:!0},r.add(d)}}}}}var Zo=.7,Us=300,LM=n=>n>=1?1:1-Math.pow(2,-10*n),Vo=class{constructor(t){this.g=new xt,t.add(this.g),this.letters=[],this.t=-1,this.ratio=1,this.dir=null,this.kind=""}place(t){this.kind=t}async set(t){if(this.word=t,this.clear(),!t)return;try{await document.fonts.load(`900 ${Us}px "Vajra Display"`)}catch{}if(this.word!==t)return;this.clear();let e=`900 ${Us}px "Vajra Display", "Arial Black", Arial, sans-serif`,i=document.createElement("canvas").getContext("2d");i.font=e;let s=o=>i.measureText(o).width,r=s(t);this.ratio=r/(Us*Zo),[...t].forEach((o,a)=>{if(o===" ")return;let c=s(t.slice(0,a+1))-s(o),l=s(o),u=12,h=document.createElement("canvas");h.width=Math.ceil(l+u*2),h.height=Math.ceil(Us*Zo+u*2);let f=h.getContext("2d");f.font=e,f.fillStyle="#fff",f.fillText(o,u,Us*Zo+u);let m=new Si(h);m.anisotropy=8,m.generateMipmaps=!0,m.minFilter=Wi;let g=Us*Zo,v=new Oe(h.width/g,h.height/g);v.translate(0,.5,0);let p=new Ft(v,new Re({map:m,transparent:!0,depthWrite:!1,opacity:0,fog:!1,side:re}));p.userData={fx:!0,x:(c+l/2-r/2)/g,go:0},p.frustumCulled=!1,p.renderOrder=-1,this.g.add(p),this.letters.push(p)})}clear(){for(let t of this.letters)this.g.remove(t),t.geometry.dispose(),t.material.map.dispose(),t.material.dispose();this.letters=[]}play(){this.t=0}update(t,e,i,s,r,o,a){if(!this.letters.length)return;this.t>=0&&(this.t+=t);let c=this.kind==="capsule"||this.kind==="satellite",l=new T,u=this.g;i.getWorldDirection(l);let h;c?h=i.position.distanceTo(s)+16:(l.y=0,l.normalize(),h=Math.hypot(i.position.x-s.x,i.position.z-s.z)+17);let f=2*h*Math.tan(16*Math.PI/180),m=f*i.aspect,g=Math.min(m*.9/this.ratio,f*(this.kind==="rocket"?.34:.3));u.position.copy(i.position).addScaledVector(l,h),u.scale.setScalar(g),c?(u.quaternion.copy(i.quaternion),u.position.add(new T(0,f*.06,0).applyQuaternion(i.quaternion))):(u.position.y=Math.max(r,-60)+(this.kind==="rocket"?f*.16:this.kind==="lander"?f*.12:f*.05),u.rotation.set(0,Math.atan2(-l.x,-l.z),0));let v=this.letters.length,p=m/g;this.letters.forEach((d,I)=>{let y=d.userData,M=this.t<0?0:a?Math.min(1,this.t*3):LM(Math.max(0,Math.min(1,(this.t-.15-I*.07)/1.25))),A=this.dir==="x"?I/v:Math.abs(I-(v-1)/2)/v,$=o&&this.dir?1:0;y.wait=$!==y.hit?0:(y.wait||0)+t,y.hit=$,y.wait>A*.35&&(y.go+=($-y.go)*(1-Math.exp(-t*($?3.4:2.6))));let w=y.go,H=a?0:w*w,_=y.x,x=(1-M)*(c||a?0:-1.25),k=1,C=c&&!a?.2+.8*M:1;this.dir==="x"?(_-=H*p*1.25,k+=w*5*(a?0:1)):this.dir&&(x+=H*5*(this.dir==="y"?1:-1),C+=(a?0:1)*w*2.4),d.position.set(_,x,0),d.scale.set(k,C,1),d.material.opacity=M*Math.max(0,1-w*1.15),d.visible=d.material.opacity>.004,d.material.color.setRGB(...this.kind==="lander"?[1,.27,.012]:[1.15,1.06,.94])})}};gl.globe=Cu;var Ve={ui(){},gauge(){},ready(){},step(){},lost(){},HEIGHT:680},Ou=1/40,xn=matchMedia("(prefers-reduced-motion: reduce)").matches,Xt={model:null,mach:.8,motion:!1,blur:!xn,spin:!xn,mirror:!0},KM={name:"WetFloor",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uShift:{value:0},uSmear:{value:0},uMirror:{value:1},uRunway:{value:1},uFade:{value:1},uSea:{value:0},uTime:{value:0},uTexel:{value:new tt(1/1024,1/512)}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uShift,uSmear,uMirror,uRunway,uFade,uSea,uTime;uniform vec2 uTexel;varying vec4 vUv;varying vec3 vW;${Vn}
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
  }`},bu={uniforms:{tDiffuse:{value:null},tVel:{value:null},uScale:{value:1},uHaze:{value:new oe},uHeat:{value:0},uT:{value:0},uAspect:{value:1},uFocus:{value:10},uLens:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse,tVel;uniform float uScale,uHeat,uT,uAspect,uFocus,uLens;uniform vec4 uHaze;varying vec2 vUv;${Vn}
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
  }`},WM={uniforms:{tDiffuse:{value:null},uT:{value:0}},vertexShader:bu.vertexShader,fragmentShader:"uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;void main(){vec2 d=vUv-.5;float r=dot(d,d);vec3 c=vec3(texture2D(tDiffuse,vUv-d*r*.006).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+d*r*.006).b);c*=1.-r*.75;float g=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.014,1.);}"};function zM(n,t){let e=t==="jet"||t==="missile",i=e?5.2:n.r*13,s=new be(n.r*(e?.95:.85),n.r*(e?.18:1.7),i,32,40,!0);s.translate(0,-i/2,0),s.rotateX(Math.PI);let r=new Qt({transparent:!0,depthWrite:!1,blending:Ye,side:re,uniforms:{uT:{value:0},uP:{value:0},uJet:{value:e?1:0}},vertexShader:"varying vec2 vUv;varying vec3 n,v;void main(){vUv=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform float uT,uP,uJet;varying vec2 vUv;varying vec3 n,v;${Vn}
    void main(){float t=1.-vUv.y;if(uJet<.5)t=1.-vUv.y;float f=pow(abs(dot(normalize(n),normalize(v))),1.6);
    float d=uJet*.9*pow(.5+.5*cos(t*46.),5.)*(1.-t);float nz=.65+.6*vn(vec2(vUv.x*14.,t*9.+uT*26.));
    vec3 c=mix(mix(vec3(1.,.72,.42),vec3(.35,.45,1.),uJet*.45),vec3(1.,.28,.06),smoothstep(0.,.75,t));
    gl_FragColor=vec4(c*(1.+d*4.)*3.4*uP,1.)*f*nz*pow(max(1.-t,0.),1.7);}`}),o=new Ft(s,r);return o.position.set(n.x,n.y,n.z),o.rotation.z=e?Math.PI/2:Math.PI,o.userData.fx=!0,o.frustumCulled=!1,o}function QM(){let n=new mo(1,1,96,1,!0);n.translate(0,-.5,0),n.rotateZ(-Math.PI/2);let t=new Qt({transparent:!0,depthWrite:!1,side:re,blending:Ye,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform float uA,uT;varying vec3 n,v,p;void main(){float f=pow(max(1.-abs(dot(normalize(n),normalize(v))),0.),2.4);float x=-p.x;float b=.8+.2*sin(x*26.-uT*9.);gl_FragColor=vec4(vec3(.62,.8,1.)*(f*.42+.012)*b*uA*(1.-smoothstep(.12,.92,x)),1.);}"}),e=new Ft(n,t);return e.userData.fx=!0,e.frustumCulled=!1,e}function YM(){let n=new xt,t=new ve({color:10238757,metalness:.35,roughness:.5,clearcoat:.7,clearcoatRoughness:.15}),e=new We({color:2830392,metalness:.6,roughness:.5}),i=[],s=(p,d,I)=>i.push([new T(...p),new T(...d),I]),r=-3.9,o=-1.7,a=.62,c=10.6,l=12,u=[[-a,-a],[a,-a],[a,a],[-a,a]];u.forEach(([p,d],I)=>{let[y,M]=u[(I+1)%4];s([r+p,0,o+d],[r+p,c,o+d],.075);for(let A=0;A<l;A++){let $=c*A/l,w=c*(A+1)/l;s([r+p,w,o+d],[r+y,w,o+M],.05),A%2?s([r+p,$,o+d],[r+y,w,o+M],.035):s([r+y,$,o+M],[r+p,w,o+d],.035)}});for(let p of[4.4,7.1])for(let d of[-.16,.16])s([r+a,p,o+d],[-1.15,p,o*.35+d],.05),s([r+a,p+.32,o+d],[-1.15,p+.2,o*.35+d],.04);s([r,c,o],[r,c+1.9,o],.03);let h=new As(new en(1,1,1),t,i.length),f=new ci,m=new Ct,g=new T(0,1,0);i.forEach(([p,d,I],y)=>{let M=d.clone().sub(p),A=M.length();f.setFromUnitVectors(g,M.normalize()),h.setMatrixAt(y,m.compose(p.clone().lerp(d,.5),f,new T(I,A,I)))}),h.castShadow=h.receiveShadow=!0,h.userData.fx=!0,h.frustumCulled=!1,n.add(h);let v=new Ft(new be(1.75,2,.42,8),e);return v.position.y=.21,v.castShadow=v.receiveShadow=!0,v.userData.fx=!0,n.add(v),n}var Bo=class{constructor(t){let e=this.r=new lo({antialias:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Kc,e.toneMapping=hr,e.toneMappingExposure=.92,t.appendChild(e.domElement),addEventListener("pagehide",()=>{e.setAnimationLoop(null),e.dispose(),e.forceContextLoss()}),e.domElement.addEventListener("webglcontextlost",()=>{this.lost=!0,Ve.lost(!0)}),e.domElement.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.born=this.count||0,Ve.lost(!1)}),this.scene=new Ss,this.cam=new Ce(32,2,.1,400),this.ctl=new Ao(this.cam,e.domElement),Object.assign(this.ctl,{enableDamping:!0,dampingFactor:.06,enablePan:!1,maxPolarAngle:1.53,autoRotateSpeed:.55,enableZoom:!0,zoomSpeed:.6});let i=this.key=new Un(16772306,1.9);i.position.set(9,17,10),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.radius=5,i.shadow.normalBias=.03,i.shadow.bias=-3e-4,Object.assign(i.shadow.camera,{left:-11,right:11,top:12,bottom:-11,near:1,far:45});let s=new Un(9419007,.55);s.position.set(-12,7,-14),this.rim=s,this.scene.add(i,s),this.world=new qo(this,this.scene),this.title=new Vo(this.scene),this.kick=0,this.shake=new T,this.sky=this.world.sky,this.floor=new ur(new Oe(420,420),{textureWidth:1024,textureHeight:560,clipBias:.002,multisample:4,shader:KM}),this.floor.rotation.x=-Math.PI/2,this.floor.material.transparent=!0,this.floor.userData.fx=!0,this.floor.renderOrder=-3,this.scene.add(this.floor),this.fu=this.floor.material.uniforms,this.shadow=new Ft(new Oe(60,60),new Mo({opacity:.62})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.004,this.shadow.receiveShadow=!0,this.shadow.userData.fx=!0,this.shadow.renderOrder=-2,this.scene.add(this.shadow);let r=60,o=new qe(1,12,8);this.lights=new As(o,new Re({color:new ft(1,.62,.3).multiplyScalar(5)}),r),this.lights.frustumCulled=!1,this.lights.userData.fx=!0,this.streaks=new As(o,new Re({color:new ft(.5,.66,.95),transparent:!0,opacity:.28,blending:Ye,depthWrite:!1}),90),this.streaks.frustumCulled=!1,this.streaks.userData.fx=!0,this.seeds=Array.from({length:90},(a,c)=>{let l=c*2.39996,u=4.5+c%13*.95;return[c*37%90/90,l,u]}),this.scene.add(this.lights,this.streaks),this.tower=YM(),this.scene.add(this.tower),this.cone=QM(),this.scene.add(this.cone),this.vel=new Qt({uniforms:{pM:{value:new Ct},pVP:{value:new Ct},cVP:{value:new Ct}},vertexShader:"uniform mat4 pM,pVP,cVP;varying vec4 a,b;void main(){a=cVP*modelMatrix*vec4(position,1.);b=pVP*pM*vec4(position,1.);gl_Position=a;}",fragmentShader:"varying vec4 a,b;void main(){vec2 d=(a.w>.05&&b.w>.05)?clamp((a.xy/a.w-b.xy/b.w)*.5,-.5,.5):vec2(0.);gl_FragColor=vec4(d,max(a.w,0.),1.);}",side:re}),this.velRT=new xe(4,4,{type:Ze,minFilter:oi,magFilter:oi}),this.composer=new Ro(e,new xe(4,4,{type:Ze,samples:4})),this.composer.addPass(new ko(this.scene,this.cam)),this.blur=new qn(bu),this.blur.uniforms.tVel.value=this.velRT.texture,this.composer.addPass(this.blur),this.bloom=new bs(new tt(256,256),.22,.5,1.6),this.composer.addPass(this.bloom),this.composer.addPass(new Fo),this.grade=new qn(WM),this.composer.addPass(this.grade),this.dpr=Math.min(devicePixelRatio||1,2),this.t=0,this.shift=0,this.speed=0,this.alt=0,this.pvp=new Ct,this.slow=0,this.visible=!0,this.bank=0,this.drive=null,new ResizeObserver(()=>this.resize()).observe(t),this.root=t,this.resize(),new IntersectionObserver(a=>{this.visible=a[0].isIntersecting}).observe(t),this.ctl.addEventListener("start",()=>{Xt.spin=!1,this.intro=1,Ve.ui()}),this.last=performance.now(),e.setAnimationLoop(a=>this.frame(a))}resize(){let t=this.root.clientWidth||800,e=this.root.clientHeight||Ve.HEIGHT;this.r.setPixelRatio(this.dpr),this.r.setSize(t,e),this.composer.setPixelRatio(this.dpr),this.composer.setSize(t,e),this.velRT.setSize(Math.ceil(t*this.dpr/2),Math.ceil(e*this.dpr/2)),this.cam.setViewOffset(t,e,0,e*(this.m?.kind==="rocket"?.015:this.m?.kind==="lander"?.07:.04),t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.m&&this.frameModel(this.aspectWas&&Math.abs(this.aspectWas-this.cam.aspect)>.25),this.aspectWas=this.cam.aspect}load(t){if(this.m){this.scene.remove(this.rig,this.stand);for(let s of[this.rig,this.stand])s.traverse(r=>{if(r.geometry&&r.geometry.dispose(),r.material){for(let o of["map","normalMap","roughnessMap"])r.material[o]?.dispose();r.material.dispose()}})}let e=this.m=gl[t](),i=this.rig=new xt;i.add(e.group),this.plumes=e.plumes.map(s=>{let r=zM(s,e.kind);return i.add(r),r}),this.stand=e.stand||new xt,this.scene.add(i,this.stand),this.world.set(e.kind),this.resize(),e.sats&&Xt.sats&&e.sats(Xt.sats),this.alt=e.ground,i.position.y=e.ground,this.fu.uRunway.value=e.kind==="jet"?1:0,this.ctl.autoRotate=Xt.spin,this.frameModel(!0),this.title.dir={jet:"x",missile:"x",rocket:"-y",capsule:"y",lander:"-y"}[e.kind]||null,this.title.place(e.kind,t),this.born=this.count||0}frameModel(t){if(!t)return;let e=this.m.kind,i=e==="rocket",s=Math.pow(Math.max(1,1.75/this.cam.aspect),.72),r={jet:[.98,.13,.8],rocket:[.55,-.02,1],lander:[.72,.17,1.05],capsule:[.3,.3,1],satellite:[.95,.3,.9],globe:Zn(17,84).toArray(),missile:this.m.view}[e],o=(i?19.6:this.m.length*(e==="lander"?1.3:1.14)+3.4)*(i?1:s);this.ctl.target.set(0,i?5:e==="jet"?1.9:e==="lander"?2.2:this.m.look??this.m.ground*.9,0),this.cam.position.set(r[0],r[1],r[2]).normalize().multiplyScalar(o).add(this.ctl.target),this.ctl.minDistance=o*.35,this.ctl.maxDistance=o*1.7,this.ctl.maxPolarAngle=this.world.wet?1.555:e==="lander"?1.5:3,this.ctl.update(),this.intro=xn?1:0,this.shot=this.cam.position.clone().sub(this.ctl.target)}frame(t){let e=(t-this.last)/1e3;if(this.last=t,!this.visible||this.lost||document.hidden||!this.m)return;let i=Math.min(e,.05);this.t+=i,this.slow=e>.034?this.slow+1:Math.max(0,this.slow-.5),this.slow>45&&this.dpr>.75&&(this.dpr=Math.max(.75,this.dpr-.25),this.slow=0,this.resize());let s=this.m,r=s.kind==="jet",o=s.kind==="missile",a=r||o,c=s.pitch||0,l=s.kind==="rocket",u=this.t,h=Xt.motion?a?40+Math.min(Xt.mach,3)*190:l?150:s.kind==="capsule"?210:0:0,f=1-Math.exp(-i*(this.m.kind==="rocket"||this.m.pitch?.75:1.6));this.speed+=(h-this.speed)*f;let m=Xt.motion?1:0;this.pow=(this.pow||0)+(m-(this.pow||0))*f,this.shift+=this.speed*i;let g=Xt.blur?this.speed*Ou:0;this.alt+=((Xt.motion?s.fly:s.ground)-this.alt)*f;let v=this.rig;if(v.position.y=this.alt+this.pow*Math.sin(u*1.7)*.045,v.rotation.set((r?this.pow*Math.sin(u*.9)*.022:0)+this.bank,0,c+(r?this.pow*.035:0)),s.kind==="satellite"&&(v.rotation.y=u*.05*(Xt.spin?1:0)),s.legs&&(s.legs.visible=this.pow<.55,s.legs.position.y=Math.min(.9,this.pow*1.5)),this.intro<1){this.intro=Math.min(1,this.intro+i/3.2);let _=Math.pow(1-this.intro,3);this.cam.position.copy(this.shot).applyAxisAngle(this.cam.up,_*.95).multiplyScalar(1+_*.55).add(this.ctl.target)}this.cam.position.sub(this.shake),this.drive?this.drive(i,u):(this.ctl.autoRotate=Xt.spin&&this.intro>=1,this.ctl.update()),this.kick*=Math.exp(-i*1.5);let p=32+(xn?0:this.pow*(a?5:l?3:1.5)+this.kick*5);Math.abs(p-this.cam.fov)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix());let d=xn?0:this.kick*.085+(l||a?this.pow*.006:0);this.shake.set(Math.sin(u*61)+Math.sin(u*37),Math.sin(u*53+1)+Math.sin(u*31),Math.sin(u*47+2)).multiplyScalar(d*.5),this.cam.position.add(this.shake);let I=l||s.kind==="capsule"?this.pow:0;this.floor.position.y=-I*9,this.shadow.position.y=.004-I*9,this.tower.visible=l&&I<.8,this.tower.position.y=-I*26;let y=o?this.pow*this.pow*62:0,M=c?y*Math.sin(c):0;this.stand.position.set(-y*Math.cos(c),-M,0),this.stand.visible=this.pow<.75,o&&(this.floor.position.y=-M,this.shadow.position.y=.004-M),this.fu.uSea.value=s.sea?Math.min(1,Math.max(0,this.pow*2.2-.25)):0,this.fu.uTime.value=u%1e3,Object.assign(this.fu.uShift,{value:a?this.shift%3600:0}),this.fu.uSmear.value=a?g:0,this.fu.uFade.value=Math.max(0,1-I*1.25),this.fu.uMirror.value=Xt.mirror?1:0,this.floor.visible=this.shadow.visible=this.world.wet&&this.fu.uFade.value>.01,this.world.update(u,this.pow,I,this.cam,this.dpr,this.root.clientHeight||Ve.HEIGHT,c?this.stand.position:null),this.stream(r,a,g,c),this.title.update(i,u,this.cam,this.ctl.target,this.floor.position.y,Xt.motion,xn),Ve.gauge(s,this.pow);let A=r?this.pow*Math.min(1,.35+Xt.mach*.6):this.pow;for(let _ of this.plumes)_.visible=A>.02,_.material.uniforms.uP.value=A,_.material.uniforms.uT.value=u,_.scale.y=.25+.75*A*(.97+.03*Math.sin(u*60));for(let _ of s.core)_.material.color.setRGB(.08+A*6,.04+A*2.4,.03+A*.9);let $=a&&Xt.mach>=1;if(this.cone.visible=$&&this.pow>.03,this.cone.visible){let x=Math.asin(1/Xt.mach);this.cone.scale.set(19,19*Math.tan(x),19*Math.tan(x)),this.cone.rotation.z=c,this.cone.position.set(s.nose*Math.cos(c),v.position.y+s.nose*Math.sin(c),0),this.cone.material.uniforms.uA.value=this.pow,this.cone.material.uniforms.uT.value=u}s.kind==="capsule"&&this.reentry(u),this.cam.updateMatrixWorld(),this.scene.updateMatrixWorld();let w=new Ct().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(Xt.blur){let _=this.vel.uniforms;_.cVP.value.copy(w),_.pVP.value.copy(this.pvp);let x=[];this.scene.traverse(C=>{if(C.isPoints||C.isSprite||C.isLine){C.visible&&(C.visible=!1,x.push(C));return}if(C.isMesh){if(C.userData.fx||C===this.sky){C.visible&&(C.visible=!1,x.push(C));return}C.userData.prev||(C.userData.prev=C.matrixWorld.clone(),C.onBeforeRender=(P,U,V,Z,j)=>{j===this.vel&&(j.uniforms.pM.value.copy(C.userData.prev),j.uniformsNeedUpdate=!0)})}}),this.scene.overrideMaterial=this.vel;let k=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,this.r.setRenderTarget(this.velRT),this.r.setClearColor(0,0),this.r.clear(),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null),this.scene.overrideMaterial=null,this.r.shadowMap.autoUpdate=k,x.forEach(C=>{C.visible=!0}),this.scene.traverse(C=>{C.userData.prev&&C.userData.prev.copy(C.matrixWorld)}),this.blur.uniforms.uScale.value=Math.min(3,Ou/Math.max(i,.008))}let H=this.blur.uniforms;if(H.uT.value=u%100,H.uAspect.value=this.cam.aspect,H.uHeat.value=0,H.uLens.value=Xt.blur&&!xn&&this.lens||0,H.uFocus.value=this.focus||10,a&&s.plumes[0]&&!xn){let _=s.plumes[0],x=new T(_.x,_.y,_.z).applyMatrix4(v.matrixWorld),k=new T(_.x-8,_.y,_.z).applyMatrix4(v.matrixWorld),C=P=>P.clone().applyMatrix4(this.cam.matrixWorldInverse).z<-.5;C(x)&&C(k)&&(x.project(this.cam),k.project(this.cam),H.uHaze.value.set(x.x/2+.5,x.y/2+.5,k.x/2+.5,k.y/2+.5),H.uHeat.value=A)}Xt.blur||(this.blur.uniforms.uScale.value=0),this.pvp.copy(w),this.grade.uniforms.uT.value=u*60%97,this.composer.render(i),this.count=(this.count||0)+1,this.count===this.born+1&&Ve.step(),this.count===this.born+3&&Ve.ready(),document.body.dataset.frames=this.count}reentry(t){if(!this.m.glow){let i=new qe(3.05,64,40,0,Math.PI*2,Math.PI*.5,Math.PI*.5);this.m.glow=new Ft(i,new Qt({transparent:!0,depthWrite:!1,blending:Ye,side:re,uniforms:{uA:{value:0},uT:{value:0}},vertexShader:"varying vec3 p,n,v;void main(){p=position/3.05;vec3 q=position;q.y=max(q.y*.62,-2.75)-1.0;float up=smoothstep(-.75,0.,p.y);q.y+=up*5.5;q.xz*=1.-up*.22;vec4 e=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}",fragmentShader:`uniform float uA,uT;varying vec3 p,n,v;${Vn} void main(){float up=smoothstep(-.95,0.,p.y);float a=atan(p.z,p.x);float s=fbm(vec2(a*5.,up*3.-uT*9.));vec3 c=mix(vec3(1.,.82,.6),vec3(1.,.25,.06),smoothstep(0.,.55,up));gl_FragColor=vec4(c*uA*(1.5*pow(1.-up,2.6)+.5*s*(1.-up))*(.35+.65*s),1.);}`})),this.m.glow.userData.fx=!0,this.m.glow.frustumCulled=!1,this.rig.add(this.m.glow)}let e=this.m.glow.material.uniforms;e.uA.value=this.pow,e.uT.value=t,this.m.glow.visible=this.pow>.02}stream(t,e,i,s){let r=new Ct,o=new Ct,a=new Ct().makeRotationZ(s).setPosition(0,s?this.alt:0,0),c=12,l=this.lights.count/2;if(this.lights.visible=t,t){for(let h=0;h<l;h++)for(let f of[0,1]){let m=(h-l/2)*c/1-this.shift%c,g=Math.max(0,1-Math.abs(m)/88);r.makeScale(.075*g+i/2*g,.06*g,.06*g),r.setPosition(m,.13,f?9.9:-9.9),this.lights.setMatrixAt(h*2+f,r)}this.lights.material.color.setRGB(5,3.1,1.5).multiplyScalar(1/(1+i*.55)),this.lights.instanceMatrix.needsUpdate=!0}let u=this.speed>8&&this.m.kind!=="satellite";this.streaks.visible=u&&!(this.m.kind==="rocket"&&this.pow<.6),u&&(this.seeds.forEach(([h,f,m],g)=>{let v=this.m.kind==="capsule"?1:-1,p=70,d=(h*p+this.shift*1)%p-p/2,I=Math.max(.15,i*.75),y=.011;if(e){let k=s?Math.sin(f)*m:Math.abs(Math.sin(f))*m+.6;r.makeScale(I,y,y),r.setPosition(-d,k,Math.cos(f)*m),r.premultiply(a)}else r.makeScale(y,I,y),r.setPosition(Math.cos(f)*m,5+v*d,Math.sin(f)*m);let M=r.elements,A=e?0:4,$=new T(M[A],M[A+1],M[A+2]),w=$.length();$.divideScalar(w);let H=this.cam.position.clone().sub(new T(M[12],M[13],M[14])),_=Math.max(-w,Math.min(w,H.dot($))),x=Math.min(1,Math.max(0,H.addScaledVector($,-_).length()-1.2)/7);r.multiply(e?o.makeScale(1,x,x):o.makeScale(x,1,x)),this.streaks.setMatrixAt(g,r)}),this.streaks.instanceMatrix.needsUpdate=!0,this.streaks.material.opacity=.3*Math.min(1,this.speed/120))}};var Gu=matchMedia("(prefers-reduced-motion: reduce)").matches,Pu=matchMedia("(hover: hover) and (pointer: fine)").matches,Bn=(n,t,e)=>Math.max(t,Math.min(e,n)),Ti=class{constructor(t,e,i=0){this.k=t,this.c=e,this.x=this.to=i,this.v=0}step(t){let e=Math.ceil(t/.004),i=t/e;for(let s=0;s<e;s++)this.v+=((this.to-this.x)*this.k-this.v*this.c)*i,this.x+=this.v*i}get still(){return Math.abs(this.to-this.x)<.002&&Math.abs(this.v)<.02}},Lo=new Set,yl=0,xl=0;function Uu(n){let t=Bn((n-yl)/1e3,.001,.04);yl=n;for(let e of Lo)e.step(t)===!1&&Lo.delete(e);xl=Lo.size?requestAnimationFrame(Uu):0}function Ln(n){Lo.add(n),xl||(yl=performance.now(),xl=requestAnimationFrame(Uu))}function _l(n,{pull:t=.28,reach:e=14,tilt:i=7}={}){if(n.dataset.feel||(n.dataset.feel="1",Gu))return;let s=new Ti(210,15),r=new Ti(210,15),o=new Ti(620,17),a={x:0,y:0},c={step(h){s.step(h),r.step(h),o.step(h);let f=Bn(Math.hypot(s.v,r.v)/2600,0,.12),m=Math.atan2(r.v,s.v);n.style.translate=`${s.x.toFixed(2)}px ${r.x.toFixed(2)}px`,n.style.scale=`${(1-o.x*.05+f*Math.abs(Math.cos(m))).toFixed(4)} ${(1-o.x*.13+f*Math.abs(Math.sin(m))).toFixed(4)}`,n.style.rotate=`${Bn(s.x*.09+s.v*.004,-4,4).toFixed(2)}deg`;let g=n.querySelector(":scope > .roll, :scope > .vj-roll");return g&&(g.style.translate=`${(s.x*.35).toFixed(2)}px ${(r.x*.35).toFixed(2)}px`),s.still&&r.still&&o.still?(!s.to&&!r.to&&!o.to&&(n.style.translate=n.style.scale=n.style.rotate=""),!1):!0}},l=()=>{let h=n.getBoundingClientRect();return{cx:h.left+h.width/2-s.x,cy:h.top+h.height/2-r.x,w:h.width,h:h.height,l:h.left,t:h.top}};Pu&&(n.addEventListener("pointermove",h=>{let f=l();s.to=Bn((h.clientX-f.cx)*t,-e,e),r.to=Bn((h.clientY-f.cy)*t,-e,e),n.style.setProperty("--hx",h.clientX-f.l+"px"),n.style.setProperty("--hy",h.clientY-f.t+"px"),Ln(c)}),n.addEventListener("pointerleave",()=>{s.to=r.to=0,o.to=0,Ln(c)})),n.addEventListener("pointerdown",h=>{let f=l();o.to=1,o.v+=16,a.x=h.clientX-f.cx,a.y=h.clientY-f.cy,Ln(c)});let u=()=>{o.to&&(o.to=0,o.v-=22,s.v-=a.x*2.2,r.v-=a.y*2.2,Ln(c))};addEventListener("pointerup",u),addEventListener("pointercancel",u)}function Nu(n){if(!Pu||Gu||document.getElementById("aim"))return;let t=document.createElement("style");t.textContent=`.aim,.aim *{cursor:none!important}#aim{position:fixed;inset:0;z-index:2147483000;pointer-events:none;--c:#fff;--e:#0a0b0d;opacity:0;transition:opacity .2s}#aim.ink{--c:#0a0b0d;--e:#fff}.aim #aim.on{opacity:1}
#aim b{position:absolute;left:-15px;top:0;width:30px;height:46px;transform-origin:15px 0}#aim svg{display:block;width:30px;height:46px;overflow:visible}#aim .jet{fill:var(--c);stroke:var(--e);stroke-width:1.4;stroke-linejoin:round}#aim .fire{transform-origin:15px 29px;transform:scaleY(0)}#aim u{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#ffb060}
#aim div{position:absolute;left:0;top:0}#aim i{position:absolute;width:9px;height:9px;border:2px solid var(--c);transition:width .25s,height .25s,border-color .2s}
#aim i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#aim i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}#aim i:nth-child(3){right:0;bottom:0;border-left:0;border-top:0}#aim i:nth-child(4){left:0;bottom:0;border-right:0;border-top:0}
#aim.lock i{width:14px;height:14px}#aim span{position:absolute;left:0;top:0;font:700 13px/1 Archivo,sans-serif;color:var(--c);white-space:nowrap;opacity:0;transition:opacity .2s}#aim.say span{opacity:1}`;let e=U=>{for(let V=U;V&&V.nodeType===1;V=V.parentElement){if(V.tagName==="CANVAS")return!1;if(V.dataset.pale==="1"||V.classList.contains("live")||V.getAttribute("aria-pressed")==="true")return!0;let Z=getComputedStyle(V).backgroundColor.match(/[\d.]+/g);if(Z&&(Z[3]===void 0||+Z[3]>.5))return Z[0]*.3+Z[1]*.59+Z[2]*.11>120}return!1},i=null,s=document.createElement("div");s.id="aim",s.setAttribute("aria-hidden","true"),s.innerHTML='<b><svg viewBox="0 0 30 46"><g class="fire"><path d="M11.6 28h6.8L15 46z" fill="#ff7a1a"/><path d="M13.2 28h3.6L15 38z" fill="#fff2d8"/></g><path class="jet" d="M15 0L17 8 18 13 28 25.5 27.4 27.5 18.2 27 17.6 29.5H12.4L11.8 27 2.6 27.5 2 25.5 12 13 13 8Z"/></svg></b><div><i></i><i></i><i></i><i></i></div><span></span>',document.head.append(t),document.body.append(s);let[r,o,a]=s.children,c=U=>new Ti(380,30,U),l=c(0),u=c(0),h=new Ti(420,24,50),f=new Ti(420,24,50),m=new Ti(700,20),g=-38,v=new Ti(190,20,g),p=new Ti(260,20),d=r.querySelector(".fire"),I=0,y=0,M=0,A=0,$=0,w=0,H=0,_=0,x=null,k=!1,C={step(U){let V=v.x/57.2958,Z=H-Math.sin(V)*17,j=_+Math.cos(V)*17,B=50,ot=50;if(x)if(!x.isConnected)x=null;else{let nt=x.getBoundingClientRect();nt.width<520&&nt.height<130&&(Z=nt.left+nt.width/2+(H-nt.left-nt.width/2)*.06,j=nt.top+nt.height/2+(_-nt.top-nt.height/2)*.06,B=nt.width+16,ot=nt.height+16)}l.to=Z,u.to=j,h.to=B,f.to=ot;for(let nt of[l,u,h,f,m])nt.step(U);let dt=Math.hypot(l.v,u.v),Mt=x?0:Bn(dt/3800,0,.55),Nt=Math.atan2(u.v,l.v),jt=1-m.x*.22;M+=((H-I)/U-M)*(1-Math.exp(-U*16)),A+=((_-y)/U-A)*(1-Math.exp(-U*16)),I=H,y=_;let W=Math.hypot(M,A);$=W>90?0:$+U;let et=W>90?Math.atan2(M,-A)*57.2958:$>.28?g:v.to;if(v.to=v.x+((et-v.x)%360+540)%360-180,v.step(U),p.to=Math.max(Bn(W/1500,0,1.25),m.to*1.1),p.step(U),r.style.transform=`translate(${H}px,${_}px) rotate(${v.x.toFixed(1)}deg) scale(${(1+m.x*.18).toFixed(3)})`,d.style.transform=`scaleY(${Math.max(0,p.x*(.86+Math.random()*.28)).toFixed(3)})`,w+=U,W>700&&w>.03){w=0;let nt=v.x/57.2958,st=document.createElement("u"),$t=H-Math.sin(nt)*36,Ht=_+Math.cos(nt)*36;s.append(st),st.animate([{transform:`translate(${$t}px,${Ht}px) scale(1)`,opacity:.9},{transform:`translate(${$t-M*.05+(Math.random()-.5)*16}px,${Ht-A*.05+(Math.random()-.5)*16}px) scale(.1)`,opacity:0}],{duration:420,easing:"ease-out"}).onfinish=()=>st.remove()}return o.style.width=Math.max(8,h.x)+"px",o.style.height=Math.max(8,f.x)+"px",o.style.transform=`translate(${l.x}px,${u.x}px) translate(-50%,-50%) rotate(${Mt>.02?Nt:0}rad) scale(${jt*(1+Mt)},${jt*(1-Mt*.55)})`,o.style.filter=Mt>.2?`blur(${(Mt*2.2).toFixed(1)}px)`:"",a.style.transform=`translate(${H+38}px,${_+30}px)`,!(l.still&&u.still&&h.still&&f.still&&m.still&&v.still&&p.still&&W<5&&$>.3&&!x)}},P='button,a[href],summary,[role="option"],[data-testid="stSelectbox"] [data-baseweb="select"],[data-testid="stSlider"] [data-rac]:has(>div>input)';addEventListener("pointermove",U=>{if(U.pointerType==="touch")return;H=U.clientX,_=U.clientY,k||(k=!0,I=H,y=_,l.x=H,u.x=_,document.documentElement.classList.add("aim")),U.target!==i&&(i=U.target,s.classList.toggle("ink",e(i))),s.classList.add("on"),x=U.target.closest?.(P)||null,s.classList.toggle("lock",!!x);let V=n?.(U.target,x)||"";V&&(a.textContent=V),s.classList.toggle("say",!!V),Ln(C)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>s.classList.remove("on")),addEventListener("blur",()=>s.classList.remove("on")),document.addEventListener("pointerover",U=>{U.target.tagName==="IFRAME"&&s.classList.remove("on")}),addEventListener("pointerdown",()=>{m.to=1,m.v+=12,Ln(C)}),addEventListener("pointerup",()=>{m.to=0,m.v-=14,Ln(C)})}var Je=n=>document.getElementById(n),$l=matchMedia("(prefers-reduced-motion: reduce)").matches,El="cubic-bezier(.16,1,.3,1)",Du="cubic-bezier(.65,.05,0,1)";function qu(n,t,e=!1){if(n.dataset.text===t)return;n.dataset.text=t,n.setAttribute("aria-label",t);let i=n.querySelector(".w:last-child"),s=document.createElement("span");if(s.className="w",s.setAttribute("aria-hidden","true"),[...t].forEach(a=>{let c=document.createElement("span");c.className="l",c.textContent=a===" "?"\xA0":a,c.dataset.c=c.textContent,s.append(c)}),n.querySelectorAll(".w").forEach(a=>a!==i&&a.remove()),n.append(s),!i||e||$l){i?.remove();return}let r=n.offsetWidth;i.style.position="absolute";let o=s.offsetWidth;n.animate([{width:i.offsetWidth+"px"},{width:o+"px"}],{duration:520,easing:Du}),[...i.children].forEach((a,c)=>a.animate([{transform:"none"},{transform:"translateY(-115%) rotate(-8deg)"}],{duration:420,delay:c*18,easing:Du,fill:"forwards"})),[...s.children].forEach((a,c)=>a.animate([{transform:"translateY(115%) rotate(8deg)"},{transform:"none"}],{duration:620,delay:90+c*22,easing:El,fill:"backwards"})),setTimeout(()=>i.remove(),900)}function XM(n,t){if($l)return;let e=Je("fx");for(let s=0;s<26;s++){let r=document.createElement("i"),o=-Math.PI*(.04+.92*Math.random()),a=70+Math.random()*230,c=10+Math.random()*34;r.className="spark",r.style.cssText=`left:${n}px;top:${t}px;width:${c}px`,e.append(r);let l=`rotate(${o}rad)`;r.animate([{transform:`${l} translateX(10px) scaleX(.3)`,opacity:1},{transform:`${l} translateX(${a}px) scaleX(1)`,opacity:1,offset:.45},{transform:`${l} translateX(${a*1.25}px) scaleX(0)`,opacity:0}],{duration:520+Math.random()*420,easing:El}).onfinish=()=>r.remove()}let i=document.createElement("i");i.className="ring",i.style.cssText=`left:${n}px;top:${t}px`,e.append(i),i.animate([{transform:"translate(-50%,-50%) scale(0)",opacity:.9},{transform:"translate(-50%,-50%) scale(1)",opacity:0}],{duration:900,easing:El}).onfinish=()=>i.remove()}var Zu=(n,t)=>{let e=n.getBoundingClientRect(),i=!t.clientX&&!t.clientY;return[i?e.left+e.width/2:t.clientX,i?e.top+e.height/2:t.clientY,e]};function Ko(n,t){let[e,i,s]=Zu(n,t),r=n.querySelector(".ink");r.style.left=e-s.left+"px",r.style.top=i-s.top+"px"}function Vu(n,t){let e=Je("go"),i=e.querySelector(".roll"),s=null,r=()=>{let o=t.verbs();if(!o)return;e.hidden=!o[1];let a=s!==n.model;s=n.model,o[1]&&qu(i,n.motion?o[0]:o[1],a),e.classList.toggle("live",n.motion);for(let c of["spin","blur","mirror"])Je(c).setAttribute("aria-pressed",n[c])};e.onclick=o=>{let[a,c]=Zu(e,o);n.motion=!n.motion,Ko(e,o),r(),n.motion&&(t.press(),XM(a,c),$l||(document.body.classList.remove("hit"),document.body.offsetWidth,document.body.classList.add("hit")))};for(let o of["spin","blur","mirror"])Je(o).onclick=a=>{Ko(Je(o),a),n[o]=!n[o],r()};Je("reset").onclick=o=>{Ko(Je("reset"),o),Je("reset").classList.remove("tap"),Je("reset").offsetWidth,Je("reset").classList.add("tap"),t.reset()};for(let o of["spin","blur","mirror","reset"]){let a=Je(o).querySelector(".roll"),c=a.textContent;a.textContent="",qu(a,c,!0),Je(o).addEventListener("pointerenter",l=>Ko(Je(o),l))}_l(e);for(let o of["spin","blur","mirror","reset"])_l(Je(o),{pull:.22,reach:8});return Nu((o,a)=>a===e||a?"":o.tagName==="CANVAS"?"Drag to rotate":""),r}var Ku=(n,t={})=>window.parent.postMessage({isStreamlitMessage:!0,type:n,...t},"*"),ei=n=>document.getElementById(n),ti=null,jM={jet:["Hangar","Low pass"],rocket:["Back to pad","Launch"],lander:["Land","Hover"],capsule:["Back to orbit","Re-entry"],satellite:["",null],globe:["",null]},mr=n=>{window.parent!==window&&window.parent.postMessage(n,"*")},Wu=Vu(Xt,{verbs:()=>ti?.m?.verbs||jM[ti?.m?.kind],press:()=>{ti.kick=1},reset:()=>ti.frameModel(!0)}),Sl=!1;function zu(){Sl||(Sl=!0,ti?.title.play(),document.body.classList.add("on"))}Ve.ui=()=>Wu();Ve.step=()=>mr({vajra:"load",value:.8,label:"Drawing the first frame"});Ve.ready=()=>{mr({vajra:"ready",model:Xt.model}),setTimeout(zu,window.parent===window?0:2500)};var Bu="";Ve.gauge=function(n,t){let e=Xt.hasMach&&(n.kind==="jet"||n.kind==="missile")&&t>.34,i=(Xt.mach*t).toFixed(2);ei("gauge").classList.toggle("on",e),e&&i!==Bu&&(Bu=i,ei("mach").textContent=i,ei("needle").style.transform=`scaleX(${Math.min(1,t)})`)};function Qu(n){if(!ti){Yu&&(ju(n.model),ei("title").textContent=n.title||"",ei("sub").textContent="");return}n.model&&n.model!==Xt.model&&(mr({vajra:"load",value:.55,label:"Building the model"}),Xt.model=n.model,Xt.motion=!!n.motion,Sl=!1,document.body.classList.remove("on"),ti.title.t=-1,ti.speed=0,ti.pow=0,ti.load(n.model),ti.title.set(n.word||"")),ei("title").textContent=n.title||"",ei("sub").textContent=n.subtitle||"",n.sats&&(Xt.sats=n.sats,ti.m?.sats?.(n.sats)),Xt.hasMach=typeof n.mach=="number",Xt.hasMach&&(Xt.mach=n.mach),Wu()}function Lu(){let n=680;try{n=window.parent===window?innerHeight:window.parent.innerHeight*.94}catch{}Ve.HEIGHT=Math.round(Math.max(540,Math.min(1100,n))),Ku("streamlit:setFrameHeight",{height:Ve.HEIGHT})}var JM={off:"This browser has 3D graphics (WebGL) turned off, so here is a still picture. In Chrome, switch on \u201CUse graphics acceleration\u201D under Settings, System, then restart it.",error:"The 3D view hit an error, so here is a still picture. Reloading the page may fix it.",lost:"The graphics driver restarted. The 3D view will come back by itself, or reload the page."},Yu=!1;function Xu(n){Yu=n!=="lost",ei("fail").textContent=JM[n],ei("fail").hidden=!1}function ju(n){ei("stage").style.cssText+=`;background:url(menu/${n}.webp) 50% 45%/cover`}Ve.lost=n=>{n?(Xu("lost"),ju(Xt.model)):(ei("fail").hidden=!0,ei("stage").style.backgroundImage="")};function tv(){Ku("streamlit:componentReady",{apiVersion:1}),Lu();let n=innerWidth;addEventListener("resize",()=>{innerWidth!==n&&(n=innerWidth,Lu())}),mr({vajra:"load",value:.3,label:"Starting 3D"});try{ti=new Bo(ei("stage"))}catch(e){Xu(/webgl/i.test(e?.message)?"off":"error"),ei("bar").hidden=!0,document.body.classList.add("on"),mr({vajra:"ready"}),console.error(e);return}let t=new URLSearchParams(location.search);t.get("model")&&Qu({model:t.get("model"),mach:+(t.get("mach")||.8),motion:t.get("motion")==="1",title:t.get("model"),word:t.get("word")??t.get("model").toUpperCase()})}window.addEventListener("message",n=>{n.source===window.parent&&(n.data?.type==="streamlit:render"&&Qu(n.data.args||{}),n.data?.vajra==="show"&&zu())});window.__hangar=()=>ti;tv();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
