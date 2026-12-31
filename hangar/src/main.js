import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { MODELS } from './models.js';

const send = (type, data = {}) => window.parent.postMessage({ isStreamlitMessage: true, type, ...data }, '*');
const $ = (id) => document.getElementById(id);
const HEIGHT = 560, SHUTTER = 1 / 40;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const state = { model: null, mach: 0.8, motion: false, blur: !reduced, spin: !reduced, mirror: true };
let app = null;

function studioEnvironment(renderer) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.05,.07,.1),vec3(.1,.15,.24),smoothstep(-.1,.7,h));c+=vec3(.5,.26,.1)*exp(-pow((h-.02)*9.,2.))*.5;gl_FragColor=vec4(c,1.);}' })));
  const panel = (w, h, x, y, z, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  for (const z of [-9, 0, 9]) panel(34, 2.2, 0, 17, z, 0xf3f7ff, 11);
  panel(5, 13, 23, 7, 13, 0xffd2a0, 7); panel(4, 14, -23, 7, 12, 0xbcd6ff, 6); panel(26, 3.2, 0, 7, -24, 0xffffff, 5); panel(3, 12, 20, 6, -16, 0x9cc2ff, 5);
  const g = new THREE.PMREMGenerator(renderer), t = g.fromScene(s, 0.012).texture; g.dispose(); return t;
}

const NOISE = 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}';

// Planar mirror floor. The scene is rendered again from the mirrored camera, then
// blended by Fresnel with a wet tarmac roughness mask. Tarmac detail is box filtered
// along the direction of travel, which is analytic motion blur for the ground.
const floorShader = {
  name: 'WetFloor',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uShift: { value: 0 }, uSmear: { value: 0 }, uMirror: { value: 1 }, uRunway: { value: 1 }, uFade: { value: 1 }, uTexel: { value: new THREE.Vector2(1 / 1024, 1 / 512) } },
  vertexShader: 'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uShift,uSmear,uMirror,uRunway,uFade;uniform vec2 uTexel;varying vec4 vUv;varying vec3 vW;${NOISE}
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
    vec3 c=acc+refl*uMirror*clamp(fr+.13+.2*wet,0.,.92)*mix(.62,1.,wet);
    float d=length(vW.xz);float a=(1.-smoothstep(40.,170.,d))*uFade;
    gl_FragColor=vec4(c,a);
  }`,
};

const blurShader = {
  uniforms: { tDiffuse: { value: null }, tVel: { value: null }, uScale: { value: 1 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse,tVel;uniform float uScale;varying vec2 vUv;
  float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){
    vec2 v=texture2D(tVel,vUv).xy;
    for(int i=0;i<8;i++){float a=float(i)*.7853982;vec2 n=texture2D(tVel,vUv+vec2(cos(a),sin(a))*.012).xy;if(dot(n,n)>dot(v,v)*1.6)v=n;}
    v*=uScale;float l=length(v);if(l>.07)v*=.07/l;
    vec4 c=texture2D(tDiffuse,vUv);float w=1.;
    if(l>.0004){float j=ig(gl_FragCoord.xy)-.5;for(int i=0;i<16;i++){float t=(float(i)+.5+j)/16.-.5;c+=texture2D(tDiffuse,clamp(vUv+v*t,vec2(.001),vec2(.999)));w+=1.;}}
    gl_FragColor=c/w;
  }`,
};
const gradeShader = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 } },
  vertexShader: blurShader.vertexShader,
  fragmentShader: 'uniform sampler2D tDiffuse;uniform float uT;varying vec2 vUv;void main(){vec2 d=vUv-.5;float r=dot(d,d);vec3 c=vec3(texture2D(tDiffuse,vUv-d*r*.006).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+d*r*.006).b);c*=1.-r*.75;float g=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453)-.5;gl_FragColor=vec4(c+g*.014,1.);}',
};

function plume(p, kind) {
  const jet = kind === 'jet', L = jet ? 5.2 : p.r * 13;
  const g = new THREE.CylinderGeometry(p.r * (jet ? 0.95 : 0.85), p.r * (jet ? 0.18 : 1.7), L, 32, 40, true); g.translate(0, -L / 2, 0); g.rotateX(Math.PI);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uT: { value: 0 }, uP: { value: 0 }, uJet: { value: jet ? 1 : 0 } },
    vertexShader: 'varying vec2 vUv;varying vec3 n,v;void main(){vUv=uv;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: `uniform float uT,uP,uJet;varying vec2 vUv;varying vec3 n,v;${NOISE}
    void main(){float t=1.-vUv.y;if(uJet<.5)t=1.-vUv.y;float f=pow(abs(dot(normalize(n),normalize(v))),1.6);
    float d=uJet*.9*pow(.5+.5*cos(t*46.),5.)*(1.-t);float nz=.65+.6*vn(vec2(vUv.x*14.,t*9.+uT*26.));
    vec3 c=mix(mix(vec3(1.,.72,.42),vec3(.35,.45,1.),uJet*.45),vec3(1.,.28,.06),smoothstep(0.,.75,t));
    gl_FragColor=vec4(c*(1.+d*4.)*3.4*uP,1.)*f*nz*pow(1.-t,1.7);}`,
  });
  const o = new THREE.Mesh(g, m);
  o.position.set(p.x, p.y, p.z); o.rotation.z = jet ? Math.PI / 2 : Math.PI; o.userData.fx = true; o.frustumCulled = false;
  return o;
}

function mach() {
  const g = new THREE.ConeGeometry(1, 1, 96, 1, true); g.translate(0, -0.5, 0); g.rotateZ(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 0 }, uT: { value: 0 } },
    vertexShader: 'varying vec3 n,v,p;void main(){p=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform float uA,uT;varying vec3 n,v,p;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);float x=-p.x;float b=.8+.2*sin(x*26.-uT*9.);gl_FragColor=vec4(vec3(.62,.8,1.)*(f*.42+.012)*b*uA*(1.-smoothstep(.12,.92,x)),1.);}' });
  const o = new THREE.Mesh(g, m); o.userData.fx = true; o.frustumCulled = false; return o;
}

// Umbilical tower and hold down plinth for scale beside the launch vehicles.
function tower() {
  const g = new THREE.Group(), m = new THREE.MeshPhysicalMaterial({ color: 0x9c3b25, metalness: 0.35, roughness: 0.5, clearcoat: 0.7, clearcoatRoughness: 0.15 }), dark = new THREE.MeshStandardMaterial({ color: 0x2b3038, metalness: 0.6, roughness: 0.5 });
  const bars = [], add = (a, b, w) => bars.push([new THREE.Vector3(...a), new THREE.Vector3(...b), w]);
  const X = -3.9, Z = -1.7, h = 0.62, H = 10.6, n = 12, c = [[-h, -h], [h, -h], [h, h], [-h, h]];
  c.forEach(([x, z], i) => { const [x2, z2] = c[(i + 1) % 4]; add([X + x, 0, Z + z], [X + x, H, Z + z], 0.075);
    for (let k = 0; k < n; k++) { const y = H * k / n, y2 = H * (k + 1) / n; add([X + x, y2, Z + z], [X + x2, y2, Z + z2], 0.05); k % 2 ? add([X + x, y, Z + z], [X + x2, y2, Z + z2], 0.035) : add([X + x2, y, Z + z2], [X + x, y2, Z + z], 0.035); } });
  for (const y of [4.4, 7.1]) for (const s of [-0.16, 0.16]) { add([X + h, y, Z + s], [-1.15, y, Z * 0.35 + s], 0.05); add([X + h, y + 0.32, Z + s], [-1.15, y + 0.2, Z * 0.35 + s], 0.04); }
  add([X, H, Z], [X, H + 1.9, Z], 0.03);
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, bars.length), q = new THREE.Quaternion(), M = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0);
  bars.forEach(([a, b, w], i) => { const d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(up, d.normalize()); im.setMatrixAt(i, M.compose(a.clone().lerp(b, 0.5), q, new THREE.Vector3(w, l, w))); });
  im.castShadow = im.receiveShadow = true; im.userData.fx = true; im.frustumCulled = false; g.add(im);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.0, 0.42, 8), dark); base.position.y = 0.21; base.castShadow = base.receiveShadow = true; base.userData.fx = true; g.add(base);
  return g;
}

class Hangar {
  constructor(root) {
    const r = this.r = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.92;
    root.appendChild(r.domElement);
    this.scene = new THREE.Scene(); this.scene.environment = studioEnvironment(r); this.scene.environmentIntensity = 0.95;
    this.cam = new THREE.PerspectiveCamera(32, 2, 0.1, 400);
    this.ctl = new OrbitControls(this.cam, r.domElement);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.06, enablePan: false, maxPolarAngle: 1.53, autoRotateSpeed: 0.55, enableZoom: true, zoomSpeed: 0.6 });
    const key = this.key = new THREE.DirectionalLight(0xffecd2, 1.9); key.position.set(9, 17, 10); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.normalBias = 0.03; key.shadow.bias = -0.0003;
    Object.assign(key.shadow.camera, { left: -11, right: 11, top: 12, bottom: -11, near: 1, far: 45 });
    const rim = new THREE.DirectionalLight(0x8fb8ff, 0.55); rim.position.set(-12, 7, -14); this.scene.add(key, rim);
    this.scene.add(this.sky = new THREE.Mesh(new THREE.SphereGeometry(180, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 p;void main(){float h=normalize(p).y;vec3 c=mix(vec3(.014,.022,.036),vec3(.003,.006,.013),smoothstep(0.,.5,abs(h)));c+=vec3(.16,.075,.025)*exp(-pow((h+.01)*15.,2.))*.42;gl_FragColor=vec4(c,1.);}' })));
    this.floor = new Reflector(new THREE.PlaneGeometry(420, 420), { textureWidth: 1024, textureHeight: 560, clipBias: 0.002, multisample: 4, shader: floorShader });
    this.floor.rotation.x = -Math.PI / 2; this.floor.material.transparent = true; this.floor.userData.fx = true; this.floor.renderOrder = -3; this.scene.add(this.floor);
    this.fu = this.floor.material.uniforms;
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.62 })); this.shadow.rotation.x = -Math.PI / 2; this.shadow.position.y = 0.004; this.shadow.receiveShadow = true; this.shadow.userData.fx = true; this.shadow.renderOrder = -2; this.scene.add(this.shadow);
    // Edge lights / wind streaks: capsules whose length follows shutter time times speed.
    const N = 60, lg = new THREE.SphereGeometry(1, 12, 8);
    this.lights = new THREE.InstancedMesh(lg, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.62, 0.3).multiplyScalar(5) }), N); this.lights.frustumCulled = false; this.lights.userData.fx = true;
    this.streaks = new THREE.InstancedMesh(lg, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.66, 0.95), transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }), 90); this.streaks.frustumCulled = false; this.streaks.userData.fx = true;
    this.seeds = Array.from({ length: 90 }, (_, i) => { const a = i * 2.39996, q = 4.5 + (i % 13) * 0.95; return [((i * 37) % 90) / 90, a, q]; });
    this.scene.add(this.lights, this.streaks);
    this.tower = tower(); this.scene.add(this.tower);
    this.cone = mach(); this.scene.add(this.cone);
    this.vel = new THREE.ShaderMaterial({ uniforms: { pM: { value: new THREE.Matrix4() }, pVP: { value: new THREE.Matrix4() }, cVP: { value: new THREE.Matrix4() } },
      vertexShader: 'uniform mat4 pM,pVP,cVP;varying vec4 a,b;void main(){a=cVP*modelMatrix*vec4(position,1.);b=pVP*pM*vec4(position,1.);gl_Position=a;}',
      fragmentShader: 'varying vec4 a,b;void main(){gl_FragColor=vec4((a.xy/a.w-b.xy/b.w)*.5,0.,1.);}', side: THREE.DoubleSide });
    this.velRT = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.composer = new EffectComposer(r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
    this.composer.addPass(new RenderPass(this.scene, this.cam));
    this.blur = new ShaderPass(blurShader); this.blur.uniforms.tVel.value = this.velRT.texture; this.composer.addPass(this.blur);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.22, 0.5, 1.6); this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass()); this.grade = new ShaderPass(gradeShader); this.composer.addPass(this.grade);
    this.dpr = Math.min(devicePixelRatio || 1, 2); this.t = 0; this.shift = 0; this.speed = 0; this.alt = 0; this.pvp = new THREE.Matrix4(); this.slow = 0; this.visible = true;
    new ResizeObserver(() => this.resize()).observe(root); this.root = root; this.resize();
    new IntersectionObserver((e) => { this.visible = e[0].isIntersecting; }).observe(root);
    this.ctl.addEventListener('start', () => { state.spin = false; ui(); });
    this.last = performance.now(); r.setAnimationLoop((n) => this.frame(n));
  }
  resize() {
    const w = this.root.clientWidth || 800, h = this.root.clientHeight || HEIGHT;
    this.r.setPixelRatio(this.dpr); this.r.setSize(w, h); this.composer.setPixelRatio(this.dpr); this.composer.setSize(w, h);
    this.velRT.setSize(Math.ceil(w * this.dpr / 2), Math.ceil(h * this.dpr / 2));
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    if (this.m) this.frameModel(this.aspectWas && Math.abs(this.aspectWas - this.cam.aspect) > 0.25); this.aspectWas = this.cam.aspect;
  }
  load(name) {
    if (this.m) { this.scene.remove(this.rig); this.rig.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { for (const k of ['map', 'normalMap', 'roughnessMap']) o.material[k]?.dispose(); o.material.dispose(); } }); }
    const m = this.m = MODELS[name](), rig = this.rig = new THREE.Group(); rig.add(m.group);
    this.plumes = m.plumes.map(p => { const o = plume(p, m.kind); rig.add(o); return o; });
    this.scene.add(rig); this.alt = m.ground; rig.position.y = m.ground;
    this.fu.uRunway.value = m.kind === 'jet' ? 1 : 0; this.ctl.autoRotate = state.spin; this.frameModel(true);
  }
  frameModel(reset) {
    if (!reset) return;
    const k = this.m.kind, tall = k === 'rocket', wide = Math.max(1, 1.75 / this.cam.aspect);
    const v = { jet: [0.86, 0.3, 0.95], rocket: [0.62, 0.05, 1], lander: [0.75, 0.33, 1.05], capsule: [0.3, 0.14, 1], satellite: [0.95, 0.12, 0.62] }[k];
    const d = (tall ? 18.4 : this.m.length * 1.14 + 3.4) * (tall ? 1 : wide);
    this.ctl.target.set(0, tall ? 5.1 : k === 'jet' ? 1.55 : this.m.ground * 0.82, 0);
    this.cam.position.set(v[0], v[1], v[2]).normalize().multiplyScalar(d).add(this.ctl.target);
    this.ctl.minDistance = d * 0.35; this.ctl.maxDistance = d * 1.7; this.ctl.update();
  }
  frame(now) {
    const raw = (now - this.last) / 1000; this.last = now;
    if (!this.visible || document.hidden || !this.m) return;
    const dt = Math.min(raw, 0.05); this.t += dt;
    // Lower the resolution on slower GPUs rather than dropping frames.
    this.slow = raw > 0.034 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 45 && this.dpr > 0.75) { this.dpr = Math.max(0.75, this.dpr - 0.25); this.slow = 0; this.resize(); }
    const m = this.m, jet = m.kind === 'jet', rocket = m.kind === 'rocket', T = this.t;
    const want = state.motion ? (jet ? 40 + state.mach * 190 : rocket ? 150 : m.kind === 'capsule' ? 210 : 0) : 0;
    const e = 1 - Math.exp(-dt * 1.6); this.speed += (want - this.speed) * e;
    const go = state.motion ? 1 : 0; this.pow = (this.pow || 0) + (go - (this.pow || 0)) * e;
    this.shift += this.speed * dt; const smear = state.blur ? this.speed * SHUTTER : 0;
    this.alt += ((state.motion ? m.fly : m.ground) - this.alt) * e;
    const rig = this.rig; rig.position.y = this.alt + this.pow * Math.sin(T * 1.7) * 0.045;
    rig.rotation.set(jet ? this.pow * Math.sin(T * 0.9) * 0.022 : 0, 0, jet ? this.pow * 0.035 : 0);
    if (m.kind === 'satellite') rig.rotation.y = T * 0.05 * (state.spin ? 1 : 0);
    if (m.legs) { m.legs.visible = this.pow < 0.55; m.legs.position.y = Math.min(0.9, this.pow * 1.5); }
    this.ctl.autoRotate = state.spin; this.ctl.update();
    const drop = rocket || m.kind === 'capsule' ? this.pow : 0; this.floor.position.y = -drop * 9; this.shadow.position.y = 0.004 - drop * 9; this.tower.visible = rocket && drop < 0.8; this.tower.position.y = -drop * 26;
    Object.assign(this.fu.uShift, { value: jet ? this.shift % 3600 : 0 }); this.fu.uSmear.value = jet ? smear : 0; this.fu.uFade.value = Math.max(0, 1 - drop * 1.25); this.fu.uMirror.value = state.mirror ? 1 : 0;
    this.floor.visible = this.shadow.visible = this.fu.uFade.value > 0.01;
    this.stream(jet, smear);
    const heat = jet ? this.pow * Math.min(1, 0.35 + state.mach * 0.6) : this.pow;
    for (const p of this.plumes) { p.visible = heat > 0.02; p.material.uniforms.uP.value = heat; p.material.uniforms.uT.value = T; p.scale.y = 0.25 + 0.75 * heat * (0.97 + 0.03 * Math.sin(T * 60)); }
    for (const c of m.core) c.material.color.setRGB(0.08 + heat * 6, 0.04 + heat * 2.4, 0.03 + heat * 0.9);
    const super_ = jet && state.mach >= 1; this.cone.visible = super_ && this.pow > 0.03;
    if (this.cone.visible) { const L = 19, a = Math.asin(1 / state.mach); this.cone.scale.set(L, L * Math.tan(a), L * Math.tan(a)); this.cone.position.set(m.nose, rig.position.y, 0); this.cone.material.uniforms.uA.value = this.pow; this.cone.material.uniforms.uT.value = T; }
    if (m.kind === 'capsule') this.reentry(T);
    // Per object velocity buffer
    this.cam.updateMatrixWorld(); this.scene.updateMatrixWorld();
    const vp = new THREE.Matrix4().multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse);
    if (state.blur) {
      const U = this.vel.uniforms; U.cVP.value.copy(vp); U.pVP.value.copy(this.pvp); const hid = [];
      this.scene.traverse(o => { if (!o.isMesh) return; if (o.userData.fx || o === this.sky) { if (o.visible) { o.visible = false; hid.push(o); } return; }
        if (!o.userData.prev) { o.userData.prev = o.matrixWorld.clone(); o.onBeforeRender = (r, s, c, g, mat) => { if (mat === this.vel) { mat.uniforms.pM.value.copy(o.userData.prev); mat.uniformsNeedUpdate = true; } }; } });
      this.scene.overrideMaterial = this.vel; const sm = this.r.shadowMap.autoUpdate; this.r.shadowMap.autoUpdate = false;
      this.r.setRenderTarget(this.velRT); this.r.setClearColor(0, 0); this.r.clear(); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null);
      this.scene.overrideMaterial = null; this.r.shadowMap.autoUpdate = sm; hid.forEach(o => { o.visible = true; });
      this.scene.traverse(o => { if (o.userData.prev) o.userData.prev.copy(o.matrixWorld); });
      this.blur.uniforms.uScale.value = Math.min(3, SHUTTER / Math.max(dt, 0.008));
    }
    this.blur.enabled = state.blur; this.pvp.copy(vp); this.grade.uniforms.uT.value = (T * 60) % 97;
    this.composer.render(dt);
    this.count = (this.count || 0) + 1; document.body.dataset.frames = this.count;
  }
  reentry(T) {
    if (!this.m.glow) {
      const g = new THREE.SphereGeometry(3.05, 64, 40, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
      this.m.glow = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uA: { value: 0 }, uT: { value: 0 } },
        vertexShader: 'varying vec3 p,n,v;void main(){p=position/3.05;vec3 q=position;q.y=max(q.y*.62,-2.75)-1.0;float up=smoothstep(-.75,0.,p.y);q.y+=up*5.5;q.xz*=1.-up*.22;vec4 e=modelViewMatrix*vec4(q,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}',
        fragmentShader: `uniform float uA,uT;varying vec3 p,n,v;${NOISE} void main(){float up=smoothstep(-.95,0.,p.y);float a=atan(p.z,p.x);float s=fbm(vec2(a*5.,up*3.-uT*9.));vec3 c=mix(vec3(1.,.82,.6),vec3(1.,.25,.06),smoothstep(0.,.55,up));gl_FragColor=vec4(c*uA*(1.5*pow(1.-up,2.6)+.5*s*(1.-up))*(.35+.65*s),1.);}` }));
      this.m.glow.userData.fx = true; this.m.glow.frustumCulled = false; this.rig.add(this.m.glow);
    }
    const u = this.m.glow.material.uniforms; u.uA.value = this.pow; u.uT.value = T; this.m.glow.visible = this.pow > 0.02;
  }
  stream(jet, smear) {
    const M = new THREE.Matrix4(), S = 12, n = this.lights.count / 2;
    this.lights.visible = jet;
    if (jet) { for (let i = 0; i < n; i++) for (const s of [0, 1]) {
      const x = (i - n / 2) * S / 1 - (this.shift % S), f = Math.max(0, 1 - Math.abs(x) / 88);
      M.makeScale(0.075 * f + smear / 2 * f, 0.06 * f, 0.06 * f); M.setPosition(x, 0.13, s ? 9.9 : -9.9); this.lights.setMatrixAt(i * 2 + s, M); }
      this.lights.material.color.setRGB(5, 3.1, 1.5).multiplyScalar(1 / (1 + smear * 0.55)); this.lights.instanceMatrix.needsUpdate = true; }
    const on = this.speed > 8 && this.m.kind !== 'satellite'; this.streaks.visible = on;
    if (on) { this.seeds.forEach(([u, a, q], i) => {
      const up = this.m.kind === 'capsule' ? 1 : -1, span = 70, k = ((u * span + this.shift * 1.0) % span) - span / 2, L = Math.max(0.15, smear * 0.75), w = 0.011;
      if (jet) { const y = Math.abs(Math.sin(a)) * q + 0.6; M.makeScale(L, w, w); M.setPosition(-k, y, Math.cos(a) * q); }
      else { M.makeScale(w, L, w); M.setPosition(Math.cos(a) * q, 5 + up * k, Math.sin(a) * q); }
      this.streaks.setMatrixAt(i, M); }); this.streaks.instanceMatrix.needsUpdate = true; this.streaks.material.opacity = 0.3 * Math.min(1, this.speed / 120); }
  }
}

const VERB = { jet: ['Hangar', 'Low pass'], rocket: ['On pad', 'Ascent'], lander: ['Landed', 'Hover'], capsule: ['Display', 'Re-entry'], satellite: ['Display', null] };
function ui() {
  const k = app?.m?.kind; if (!k) return;
  $('still').textContent = VERB[k][0]; $('move').textContent = VERB[k][1] || ''; $('move').hidden = !VERB[k][1];
  $('still').setAttribute('aria-pressed', !state.motion); $('move').setAttribute('aria-pressed', state.motion);
  $('spin').setAttribute('aria-pressed', state.spin); $('blur').setAttribute('aria-pressed', state.blur); $('mirror').setAttribute('aria-pressed', state.mirror);
}
function apply(a) {
  if (!app) return;
  if (a.model && a.model !== state.model) { state.model = a.model; state.motion = !!a.motion; app.speed = 0; app.pow = 0; app.load(a.model); $('title').textContent = a.title || ''; $('sub').textContent = a.subtitle || ''; }
  if (typeof a.mach === 'number') state.mach = a.mach;
  ui();
}
function start() {
  send('streamlit:componentReady', { apiVersion: 1 }); send('streamlit:setFrameHeight', { height: HEIGHT });
  try { app = new Hangar($('stage')); } catch (err) { $('fail').hidden = false; $('bar').hidden = true; console.error(err); return; }
  $('still').onclick = () => { state.motion = false; ui(); }; $('move').onclick = () => { state.motion = true; ui(); };
  $('spin').onclick = () => { state.spin = !state.spin; ui(); }; $('blur').onclick = () => { state.blur = !state.blur; ui(); }; $('mirror').onclick = () => { state.mirror = !state.mirror; ui(); };
  $('reset').onclick = () => app.frameModel(true);
  const q = new URLSearchParams(location.search); if (q.get('model')) apply({ model: q.get('model'), mach: +(q.get('mach') || 0.8), motion: q.get('motion') === '1', title: q.get('model') });
}
window.addEventListener('message', (e) => { if (e.source === window.parent && e.data?.type === 'streamlit:render') apply(e.data.args || {}); });
window.__hangar = () => app;
start();
