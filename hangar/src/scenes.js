import * as THREE from 'three';
import dayUrl from '../assets/earth-day.jpg';
import nightUrl from '../assets/earth-night.jpg';
import cloudUrl from '../assets/earth-clouds.jpg';
import waterUrl from '../assets/earth-water.jpg';

export const NOISE = 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Where each vehicle lives, and how that place is lit.
const LOOKS = {
  runway: { sun: V3(-0.8, 0.085, -0.4), zenith: [0.018, 0.045, 0.15], horizon: [0.62, 0.2, 0.075], glow: [1.5, 0.52, 0.15], clouds: 1, stars: 0.25, hills: 1, disc: 1,
    key: [0xffa558, 3.6], fill: [0xb9d0ff, 1.7], env: 1.0, exposure: 0.92, wet: 1 },
  pad: { sun: V3(0.6, 0.02, -0.8), zenith: [0.012, 0.024, 0.075], horizon: [0.34, 0.12, 0.09], glow: [1.0, 0.36, 0.13], clouds: 0.75, stars: 0.9, hills: 1, disc: 0,
    key: [0xfff0da, 3.0], keyAt: V3(9, 13, 12), fill: [0x86a8ff, 1.1], env: 0.8, exposure: 0.98, wet: 1 },
  moon: { sun: V3(0.78, 0.36, 0.4), zenith: [0, 0, 0], horizon: [0, 0, 0], glow: [0, 0, 0], clouds: 0, stars: 1, hills: 0, disc: 0,
    key: [0xfffaf0, 5.2], fill: [0xd8e2f4, 0.9], env: 1.15, exposure: 0.92, wet: 0 },
  orbit: { sun: V3(0.62, 0.5, 0.6), zenith: [0, 0, 0], horizon: [0, 0, 0], glow: [0, 0, 0], clouds: 0, stars: 1, hills: 0, disc: 0,
    key: [0xfff8ec, 2.5], fill: [0x7db0ff, 0.9], fillAt: V3(4, -8, 9), env: 0.95, exposure: 0.88, wet: 0 },
};
const PLACE = { jet: 'runway', missile: 'runway', rocket: 'pad', lander: 'moon', capsule: 'orbit', satellite: 'orbit', globe: 'orbit' };

function skyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { sun: { value: V3(0, 1, 0) }, zenith: { value: new THREE.Color() }, horizon: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, uC: { value: 0 }, uH: { value: 0 }, uD: { value: 0 }, uT: { value: 0 }, uSpace: { value: 0 } },
    vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 sun,zenith,horizon,glow;uniform float uC,uH,uD,uT,uSpace;varying vec3 p;${NOISE}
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
    }`,
  });
}

function starField() {
  const n = 3200, P = new Float32Array(n * 3), S = new Float32Array(n), C = new Float32Array(n * 3);
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    let y = R() * 2 - 1, a = R() * 6.2832;
    if (i % 3 === 0) { y = Math.sin(a) * 0.55 + (R() - 0.5) * (R()) * 0.5; y = Math.max(-1, Math.min(1, y)); } // Milky Way band
    const r = Math.sqrt(1 - y * y); P.set([Math.cos(a) * r * 176, y * 176, Math.sin(a) * r * 176], i * 3);
    S[i] = 1 + Math.pow(R(), 9) * 4.2; const t = R(); C.set(t < 0.2 ? [1, 0.82, 0.64] : t > 0.7 ? [0.72, 0.84, 1] : [1, 1, 1], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('sz', new THREE.BufferAttribute(S, 1)); g.setAttribute('col', new THREE.BufferAttribute(C, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 1 }, uPx: { value: 1 }, uT: { value: 0 }, uLow: { value: 0 } },
    vertexShader: 'attribute float sz;attribute vec3 col;uniform float uPx,uT,uA,uLow;varying vec3 c;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=sz*uPx;float h=normalize(position).y;c=col*(.35+.3*sz)*uA*(.85+.15*sin(uT*2.+position.x*9.))*mix(1.,smoothstep(.08,.5,h),uLow);}',
    fragmentShader: 'varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*smoothstep(.5,.1,d),1.);}' });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.fx = true; o.renderOrder = -9; return o;
}

// Billowing exhaust, cryogenic venting and moon dust: one GPU particle system.
function smoke(n = 420) {
  const seed = new Float32Array(n * 4); for (let i = 0; i < n; i++) seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uT: { value: 0 }, uA: { value: 0 }, uScale: { value: 500 }, uSpread: { value: 15 }, uRise: { value: 3.4 }, uSize: { value: 3.4 }, uRate: { value: 0.2 }, uTop: { value: new THREE.Color(0.5, 0.5, 0.58) }, uHot: { value: new THREE.Color(3.2, 1.25, 0.4) } },
    vertexShader: `attribute vec4 seed;uniform float uT,uA,uScale,uSpread,uRise,uSize,uRate;varying float l,a,r;varying vec2 k;
    void main(){l=fract(seed.x+uT*uRate*(.7+.6*seed.y));float ang=seed.z*6.2832+l*.5,rad=1.1+pow(l,.62)*uSpread*(.45+.75*seed.w);
      vec3 q=vec3(cos(ang)*rad,.25+pow(l,1.35)*uRise*(.4+1.1*seed.y)+.35*sin(l*9.+seed.z*20.)*l,sin(ang)*rad);
      vec4 e=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;gl_PointSize=min(1000.,uSize*(.35+1.25*sqrt(l))*uScale/-e.z);
      a=uA*smoothstep(0.,.07,l)*pow(1.-l,1.4);r=seed.y*6.28+l*(seed.z-.5)*3.;k=seed.zw*40.;}`,
    fragmentShader: `uniform vec3 uTop,uHot;varying float l,a,r;varying vec2 k;${NOISE}
    void main(){vec2 u=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 w=mat2(c,-s,s,c)*u;float d=length(u)*2.,n=fbm(w*4.5+k);
      float al=smoothstep(1.,.15,d+(n-.45)*1.1)*a;if(al<.004)discard;
      vec3 col=uTop*(.42+.85*smoothstep(.45,-.45,u.y)*(.55+n))+uHot*pow(1.-l,5.)*(.5+n);gl_FragColor=vec4(col,al*.6);}` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.userData.fx = true; o.renderOrder = 4; return o;
}

function flare() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); let g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.06, 'rgba(255,240,220,.7)'); g.addColorStop(0.25, 'rgba(255,200,150,.14)'); g.addColorStop(1, 'rgba(255,160,90,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,220,190,0)'); g.addColorStop(0.5, 'rgba(255,245,230,.55)'); g.addColorStop(1, 'rgba(255,220,190,0)'); x.fillStyle = g; x.fillRect(0, 126.5, 256, 3);
  return new THREE.CanvasTexture(c);
}

function moonGround() {
  let s = 91; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const cr = []; for (let i = 0; i < 230; i++) { const r = 0.7 + Math.pow(R(), 5) * 17, a = R() * 6.2832, d = 9 + r * 1.5 + R() * 120; cr.push([Math.cos(a) * d, Math.sin(a) * d, r]); }
  const hash = (x, z) => { const v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return v - Math.floor(v); };
  const vn = (x, z) => { const i = Math.floor(x), j = Math.floor(z); let f = x - i, g = z - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (hash(i, j) * (1 - f) + hash(i + 1, j) * f) * (1 - g) + (hash(i, j + 1) * (1 - f) + hash(i + 1, j + 1) * f) * g; };
  const N = 260, g = new THREE.PlaneGeometry(2, 2, N, N), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i), v = p.getY(i), x = Math.sign(u) * Math.pow(Math.abs(u), 2.1) * 170, z = -Math.sign(v) * Math.pow(Math.abs(v), 2.1) * 170, d = Math.hypot(x, z), out = Math.min(1, Math.max(0, (d - 7) / 26));
    let h = (vn(x * 0.05 + 9, z * 0.05) - 0.5) * 5 * out + (vn(x * 0.35, z * 0.35) - 0.5) * 0.5 * out + (vn(x * 1.7, z * 1.7) - 0.5) * 0.06 + Math.pow(Math.max(0, (d - 85) / 85), 1.5) * 17 * vn(x * 0.03 + 4, z * 0.03 + 2);
    for (const [cx, cz, r] of cr) { const q = Math.hypot(x - cx, z - cz) / r; if (q < 1.9) h += r * (q < 1 ? -0.2 * (1 - q * q) + 0.055 * q * q * q : 0.055 * Math.pow(1 - (q - 1) / 0.9, 2)); }
    p.setXYZ(i, x, h, z); uv.setXY(i, x / 9, z / 9);
  }
  g.computeVertexNormals();
  // Regolith: thousands of tiny craters and grains as a tiling normal map.
  const w = 512, H = new Float32Array(w * w); for (let i = 0; i < w * w; i++) H[i] = R() * 0.45;
  for (let k = 0; k < 420; k++) { const r = 2 + Math.pow(R(), 4) * 34, cx = R() * w, cy = R() * w, b = Math.ceil(r * 1.5); for (let y = -b; y <= b; y++) for (let x = -b; x <= b; x++) { const q = Math.hypot(x, y) / r; if (q < 1.5) H[((Math.floor(cy + y) + w) % w) * w + ((Math.floor(cx + x) + w) % w)] += r * (q < 1 ? -0.16 * (1 - q * q) : 0.05 * (1.5 - q)); } }
  const c = document.createElement('canvas'); c.width = c.height = w; const X = c.getContext('2d'), D = X.createImageData(w, w);
  for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const a = H[y * w + (x + w - 1) % w] - H[y * w + (x + 1) % w], b = H[((y + w - 1) % w) * w + x] - H[((y + 1) % w) * w + x], l = 1 / Math.hypot(a, b, 1), i = (y * w + x) * 4; D.data.set([(a * l * 0.5 + 0.5) * 255, (b * l * 0.5 + 0.5) * 255, (l * 0.5 + 0.5) * 255, 255], i); }
  X.putImageData(D, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x8f8b84, roughness: 1, metalness: 0, normalMap: t, normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 0.1 }));
  m.receiveShadow = true; return m;
}

let maps = null;
function earthMaps() {
  if (maps) return maps; const L = new THREE.TextureLoader(), f = (u, srgb) => { const t = L.load(u); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return (maps = { day: { value: f(dayUrl, true) }, night: { value: f(nightUrl) }, cloud: { value: f(cloudUrl) }, water: { value: f(waterUrl) } });
}
export const onGlobe = (lat, lon, r = 1) => { const a = lat * Math.PI / 180, o = lon * Math.PI / 180; return V3(Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o)).multiplyScalar(r); };

export function earth(R, sun) {
  const G = new THREE.Group(), U = { ...earthMaps(), sun: { value: sun }, uT: { value: 0 } }, vs = 'varying vec2 vUv;varying vec3 n,w;void main(){vUv=uv;n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: `uniform sampler2D day,night,cloud,water;uniform vec3 sun;uniform float uT;varying vec2 vUv;varying vec3 n,w;
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float l=dot(N,sun),d=smoothstep(-.12,.35,l);vec2 cu=vUv+vec2(uT*.00022,0.);
      vec3 g=texture2D(day,vUv).rgb;float sea=texture2D(water,vUv).r,cl=texture2D(cloud,cu).r,sh=texture2D(cloud,cu+vec2(.0022,.0014)).r;
      vec3 c=pow(g,vec3(.92))*1.5*max(l,0.)*(1.-.55*sh);c+=vec3(1.,.88,.68)*sea*pow(max(dot(reflect(-sun,N),V),0.),38.)*.75*(1.-cl);
      c=mix(c,vec3(1.35,1.38,1.42)*(max(l,0.)*.92+.02),smoothstep(.12,.85,cl)*.92);
      c+=vec3(1.,.62,.28)*pow(max(texture2D(night,vUv).r-.2,0.)*1.25,1.25)*3.4*(1.-d)*(1.-.7*cl)+pow(g,vec3(.8))*vec3(.05,.085,.17)*(1.-d)*3.4;
      float f=pow(max(1.-max(dot(N,V),0.),0.),2.6);c=mix(c,vec3(.22,.5,1.15)*(.12+max(l+.12,0.)),f*.8);c+=vec3(.9,.32,.1)*exp(-l*l*81.)*.09;
      gl_FragColor=vec4(c,1.);}` }));
  const air = new THREE.Mesh(new THREE.SphereGeometry(R * 1.045, 96, 64), new THREE.ShaderMaterial({ uniforms: { sun: U.sun }, vertexShader: vs, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    fragmentShader: 'uniform vec3 sun;varying vec2 vUv;varying vec3 n,w;void main(){vec3 V=normalize(cameraPosition-w);float f=max(-dot(normalize(n),V),0.);float l=dot(normalize(n),sun);gl_FragColor=vec4(vec3(.2,.5,1.3)*pow(f,2.)*5.*smoothstep(-.3,.6,l)*smoothstep(0.,.32,f),1.);}' }));
  air.userData.fx = true; ball.userData.fx = true; G.add(ball, air); G.userData.U = U; return G;
}

export class World {
  constructor(app, scene) {
    this.app = app; this.g = new THREE.Group(); scene.add(this.g); this.scene = scene;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(180, 64, 40), skyMaterial()); this.sky.renderOrder = -10; this.sky.userData.fx = true; this.sky.frustumCulled = false;
    this.stars = starField(); this.smoke = smoke();
    this.flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: flare(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: new THREE.Color(1.6, 1.45, 1.2) })); this.flare.userData.fx = true; this.flare.renderOrder = -8;
    this.fill = new THREE.DirectionalLight(0xffffff, 1); this.g.add(this.sky, this.stars, this.smoke, this.flare, this.fill);
    this.beams = this.floodlights(); this.g.add(this.beams); this.envs = {};
  }
  floodlights() {
    const G = new THREE.Group(), g = new THREE.CylinderGeometry(0.12, 3.6, 21, 40, 1, true); g.translate(0, -10.5, 0);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'varying vec2 u;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(.75,.86,1.)*f*pow(max(u.y,0.),2.4)*.16,1.);}' });
    for (const [x, z] of [[-13, -9], [13, -11], [-15, 7], [15, 8]]) {
      const b = new THREE.Mesh(g, m); b.position.set(x, 9.5, z); b.quaternion.setFromUnitVectors(V3(0, -1, 0), V3(-x, -5.5, -z).normalize()); b.userData.fx = true; b.frustumCulled = false; G.add(b);
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.96, 0.88).multiplyScalar(9) })); l.position.copy(b.position); l.userData.fx = true; G.add(l);
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 9.5, 10), new THREE.MeshStandardMaterial({ color: 0x3a4250, metalness: 0.7, roughness: 0.4 })); p.position.set(x, 4.75, z); p.userData.fx = true; G.add(p);
    }
    return G;
  }
  // Reflections come from the actual sky plus a few studio softboxes to model the paint.
  environment(name) {
    if (this.envs[name]) return this.envs[name];
    const L = LOOKS[name], s = new THREE.Scene(), m = skyMaterial(); this.paint(m, L); m.uniforms.uD.value = 0; s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), m));
    const panel = (w, h, x, y, z, c, i) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); };
    if (name === 'runway' || name === 'pad') { for (const z of [-8, 6]) panel(36, 1.5, 0, 17, z, 0xdfeaff, 7); panel(5, 14, 21, 7, 14, 0xffe2c2, 5); panel(4, 14, -22, 7, 13, 0xbcd6ff, 4); }
    else if (name === 'moon') { panel(80, 80, 0, -14, 0, 0x8f8b84, 0.42); panel(6, 6, L.sun.x * 24, L.sun.y * 24, L.sun.z * 24, 0xffffff, 26); panel(5, 18, -22, 8, 12, 0xcfe0ff, 5); panel(9, 5, 6, 9, 22, 0xfff0dc, 7); }
    else { panel(90, 90, 0, -16, 0, 0x2f6fd0, 0.9); panel(7, 7, L.sun.x * 24, L.sun.y * 24, L.sun.z * 24, 0xffffff, 26); panel(5, 18, -22, 8, 12, 0xdfeaff, 5); panel(9, 5, 6, 7, 22, 0xfff0dc, 8); }
    const g = new THREE.PMREMGenerator(this.app.r), t = g.fromScene(s, 0.01).texture; g.dispose(); return (this.envs[name] = t);
  }
  paint(m, L) { const u = m.uniforms; u.sun.value.copy(L.sun).normalize(); u.zenith.value.setRGB(...L.zenith); u.horizon.value.setRGB(...L.horizon); u.glow.value.setRGB(...L.glow); u.uC.value = L.clouds; u.uH.value = L.hills; u.uD.value = L.disc; }
  set(kind) {
    const name = PLACE[kind], L = this.look = LOOKS[name], a = this.app; this.kind = kind; this.name = name; this.wet = !!L.wet;
    this.paint(this.sky.material, L); const sun = L.sun.clone().normalize();
    this.scene.environment = this.environment(name); this.scene.environmentIntensity = L.env; a.r.toneMappingExposure = L.exposure;
    a.key.color.set(L.key[0]); a.key.intensity = L.key[1]; a.key.position.copy(L.keyAt || sun.clone().multiplyScalar(22)); if (name === 'runway') a.key.position.y = Math.max(a.key.position.y, 7);
    this.fill.color.set(L.fill[0]); this.fill.intensity = L.fill[1]; this.fill.position.copy(L.fillAt || V3(8, 7, 14));
    this.flare.visible = name === 'runway' || (name === 'orbit' && kind !== 'globe') || name === 'moon'; this.flare.position.copy(sun).multiplyScalar(165); this.flare.scale.setScalar(name === 'runway' ? 46 : 60);
    if (name === 'moon' && !this.moon) { this.moon = moonGround(); this.g.add(this.moon); const e = this.moonEarth = earth(9, sun); e.position.set(-30, 17, -136); e.rotation.set(0.2, -2.5, 0.35); this.g.add(e); }
    if (this.moon) this.moon.visible = this.moonEarth.visible = name === 'moon';
    const under = kind === 'capsule' || kind === 'satellite';
    if (under && !this.below) { const e = this.below = earth(72, sun); e.position.set(0, -86, -30); e.quaternion.setFromUnitVectors(onGlobe(20, 80), V3(0.12, 0.94, 0.3).normalize()); this.g.add(e); }
    if (this.below) this.below.visible = under;
    this.beams.visible = kind === 'rocket';
    const S = this.smoke.material.uniforms, dust = name === 'moon'; this.smoke.visible = kind === 'rocket' || dust;
    S.uSpread.value = dust ? 12 : 15; S.uRise.value = dust ? 0.9 : 3.6; S.uSize.value = dust ? 2 : 3.7; S.uRate.value = dust ? 0.42 : 0.2; S.uTop.value.setRGB(...(dust ? [0.42, 0.4, 0.37] : [0.46, 0.44, 0.52])); S.uHot.value.setRGB(...(dust ? [0.25, 0.2, 0.14] : [3.4, 1.3, 0.42]));
  }
  update(T, pow, drop, cam, dpr, h, launch) {
    this.sky.position.copy(cam.position); this.stars.position.copy(cam.position);
    const u = this.sky.material.uniforms; u.uT.value = T; u.uSpace.value = this.kind === 'rocket' ? Math.pow(Math.max(0, drop - 0.45) / 0.55, 1.5) * 0.94 : 0;
    const st = this.stars.material.uniforms; st.uT.value = T; st.uPx.value = dpr * 1.25; st.uLow.value = this.wet ? 1 : 0; st.uA.value = this.look.stars + u.uSpace.value * 0.5;
    if (this.flare.visible) this.flare.position.copy(this.look.sun).normalize().multiplyScalar(165).add(cam.position);
    for (const e of [this.below, this.moonEarth]) if (e && e.visible) e.userData.U.uT.value = T;
    if (this.below?.visible) this.below.rotateY(this.kind === 'capsule' ? 0.00025 * pow : 0.00004);
    const s = this.smoke.material.uniforms; s.uT.value = T; s.uScale.value = h * dpr / (2 * Math.tan(cam.fov * Math.PI / 360)); this.smoke.position.y = -drop * 13; s.uA.value = this.kind === 'rocket' ? Math.min(1, pow * 2.4) * (1 - Math.max(0, drop - 0.75) * 4) : pow * 0.55;
    // Ground launched missile: a burst of smoke that stays behind at the launcher.
    if (this.kind === 'missile') { this.smoke.visible = !!launch && pow > 0.01 && pow < 0.85; if (launch) { this.smoke.position.copy(launch); s.uA.value = Math.min(1, pow * 7) * Math.min(1, (0.85 - pow) * 3); } } else this.smoke.position.x = 0;
    this.beams.position.y = -drop * 26; if (this.kind === 'rocket') this.beams.visible = drop < 0.8;
  }
}

// Live tracker globe. Heights are compressed so low and geostationary orbits both fit.
const ORBIT = { LEO: '#ff9a3d', SSO: '#ff9a3d', MEO: '#a79bff', GEO: '#35d695' }, RG = 3.4;
const lift = (alt) => RG * (1.06 + 0.8 * Math.log10(1 + Math.max(alt, 0) / 700) / Math.log10(1 + 36000 / 700));
function dot(color) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.2, '#fff'); g.addColorStop(0.3, color); g.addColorStop(0.42, color + '66'); g.addColorStop(1, color + '00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
function label(text) { const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = '600 30px Archivo, Segoe UI, sans-serif'; c.width = Math.ceil(x.measureText(text).width) + 12; c.height = 42; x.font = '600 30px Archivo, Segoe UI, sans-serif'; x.shadowColor = '#000'; x.shadowBlur = 6; x.fillStyle = '#e9f0f8'; x.fillText(text, 6, 31); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return [t, c.width / c.height]; }
export function globe() {
  const d = new Date(), day = (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5;
  const sun = onGlobe(-23.44 * Math.cos(2 * Math.PI / 365 * (day + 10)), (12 - d.getUTCHours() - d.getUTCMinutes() / 60) * 15), G = new THREE.Group(), E = earth(RG, sun), S = new THREE.Group(); G.add(E, S);
  const pts = []; for (let i = 0; i <= 256; i++) pts.push(onGlobe(0, i * 360 / 256, lift(35786)));
  const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x35d695, transparent: true, opacity: 0.28 })); ring.userData.fx = true; G.add(ring);
  const mats = {}; for (const k in ORBIT) mats[k] = new THREE.SpriteMaterial({ map: dot(ORBIT[k]), transparent: true, depthWrite: false });
  const sats = (list) => {
    for (const o of [...S.children]) { S.remove(o); if (o.isLine) { o.geometry.dispose(); o.material.dispose(); } else if (o.userData.own) { o.material.map.dispose(); o.material.dispose(); } }
    for (const q of list) {
      if (q.alt > 60000) continue; const p = onGlobe(q.lat, q.lon, lift(q.alt)), s = new THREE.Sprite(mats[q.type] || mats.LEO); s.position.copy(p); s.scale.setScalar(0.34); s.userData.fx = true;
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([onGlobe(q.lat, q.lon, RG * 1.002), p]), new THREE.LineBasicMaterial({ color: ORBIT[q.type] || ORBIT.LEO, transparent: true, opacity: 0.4 })); l.userData.fx = true; S.add(l, s);
      if (list.length <= 24) { const [t, a] = label(q.name), n = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); n.position.copy(p); n.center.set(-0.09, 0.5); n.scale.set(0.23 * a, 0.23, 1); n.userData = { fx: true, own: true }; S.add(n); }
    }
  };
  return { group: G, ground: 0, fly: 0, plumes: [], core: [], length: 11, kind: 'globe', sats };
}
