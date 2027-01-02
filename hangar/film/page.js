// Draws each landing film frame three ways from one moment: the real scene, an engineering drawing, and a mask of the machine.
import * as THREE from 'three';
import { Hangar, state } from '../src/engine.js';

const quad = (frag, uniforms) => { const s = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;' + frag, depthTest: false })); m.frustumCulled = false; s.add(m); return s; };
const flat = new THREE.Camera(), SS = 2;
window.film = {
  start({ model, mach, w, h, warm = 150 }, cam) {
    const a = this.a = new Hangar(document.getElementById('stage')); this.w = w; this.h = h; this.clock = 1000; this.cam = cam; a.r.setAnimationLoop(null); a.visible = true;
    state.model = model; state.motion = true; state.mach = mach || 0.8; state.hasMach = false; state.spin = false; a.load(model); a.title.set(''); a.title.g.visible = false; a.dpr = 1; a.resize(); a.intro = 1; a.last = this.clock; a.pow = 1;
    const o = { type: THREE.HalfFloatType, samples: 4 }; this.nT = new THREE.WebGLRenderTarget(w * SS, h * SS, { type: THREE.HalfFloatType }); this.dT = new THREE.WebGLRenderTarget(w * SS, h * SS, { type: THREE.HalfFloatType }); this.fT = new THREE.WebGLRenderTarget(w, h, o);
    this.depth = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float z;void main(){vec4 e=modelViewMatrix*vec4(position,1.);z=-e.z;gl_Position=projectionMatrix*e;}', fragmentShader: 'varying float z;void main(){gl_FragColor=vec4(z,1.,0.,1.);}' });
    const U = { n: { value: this.nT.texture }, d: { value: this.dT.texture }, f: { value: this.fT.texture }, px: { value: new THREE.Vector2(1 / (w * SS), 1 / (h * SS)) } };
    this.ink = quad(`uniform sampler2D n,d,f;uniform vec2 px;
      float edge(vec2 p){vec4 c=texture2D(d,p);float e=0.;vec3 N=texture2D(n,p).xyz;for(int i=0;i<4;i++){vec2 o=(i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(1,1):vec2(1,-1))*px*1.15;vec4 a=texture2D(d,p+o),b=texture2D(d,p-o);vec3 A=texture2D(n,p+o).xyz,B=texture2D(n,p-o).xyz;
        e=max(e,step(.5,abs(a.g-b.g))*1.);float dz=abs(a.r+b.r-2.*c.r)*min(min(a.g,b.g),c.g);e=max(e,smoothstep(.05,.16,dz));e=max(e,smoothstep(.16,.5,length(A-B))*min(a.g,b.g)*.95);}return e;}
      void main(){float ink=0.,m=0.;for(int y=0;y<3;y++)for(int x=0;x<3;x++){vec2 p=u+(vec2(x,y)-1.)*px*.8;ink+=edge(p);m+=texture2D(d,p).g;}ink/=9.;m/=9.;vec3 N=texture2D(n,u).xyz*2.-1.;float l=dot(normalize(N+1e-4),normalize(vec3(.35,.8,.5)));vec2 g=gl_FragCoord.xy;
        float h1=smoothstep(.55,.95,abs(fract((g.x+g.y)/7.)-.5)*2.)*smoothstep(.15,-.35,l),h2=smoothstep(.6,.95,abs(fract((g.x-g.y)/7.)-.5)*2.)*smoothstep(-.25,-.7,l);float v=1.-clamp(ink*1.5,0.,1.);v*=1.-m*max(h1,h2)*.75;v=min(v,1.-m*.0);float s=dot(texture2D(f,u).rgb,vec3(.33));v*=1.-clamp(s*2.2,0.,.8)*(1.-m);gl_FragColor=vec4(vec3(v),1.);}`, U);
    this.mask = quad(`uniform sampler2D n,d,f;uniform vec2 px;void main(){float m=0.;for(int y=0;y<3;y++)for(int x=0;x<3;x++)m+=texture2D(d,u+(vec2(x,y)-1.)*px*.9).g;gl_FragColor=vec4(vec3(max(m/9.,clamp(dot(texture2D(f,u).rgb,vec3(.45)),0.,1.))),1.);}`, U);
    a.drive = () => { const g = this.cam(this.n / this.of), A = g.az * Math.PI / 180, E = g.el * Math.PI / 180, t = a.ctl.target; t.set(g.x || 0, g.y ?? a.rig.position.y, g.z || 0); a.cam.position.set(Math.cos(A) * Math.cos(E), Math.sin(E), Math.sin(A) * Math.cos(E)).multiplyScalar(g.d).add(t); a.cam.position.y = Math.max(0.5, a.cam.position.y); a.cam.up.set(0, 1, 0); a.cam.lookAt(t); a.cam.rotateZ((g.roll || 0) * Math.PI / 180); a.cam.setViewOffset(w, h, -(g.ox || 0) * w, -(g.oy || 0) * h, w, h); };
    this.n = 0; this.of = 1; const keep = a.composer.render; a.composer.render = () => {}; for (let i = 0; i < warm; i++) { this.clock += 50; a.slow = 0; a.frame(this.clock); } a.composer.render = keep; a.t = 2;
  },
  seek(n, of) { this.n = n; this.of = of; this.a.t = 2 + n / 24; this.a.shift += this.a.speed * n / 24; },
  shot() {
    const a = this.a, r = a.r, out = []; this.clock += 1000 / 24; a.slow = 0; a.kick = 0; a.visible = true; a.frame(this.clock); this.n++; out.push(r.domElement.toDataURL('image/jpeg', 0.95));
    // Everything except the machine steps aside for the drawing.
    const body = [], fx = [], hid = [], own = (o) => { for (let p = o; p; p = p.parent) if (p === a.rig || p === a.stand) return true; return false; };
    a.scene.traverse((o) => { if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.visible) return; const mine = own(o); if (mine && o.isMesh && !o.userData.fx && !a.plumes.includes(o) && !(o.material.blending === THREE.AdditiveBlending)) body.push(o); else if (o === a.streaks || a.plumes.includes(o) || o === a.m.glow) fx.push(o); else { o.visible = false; hid.push(o); } });
    const bg = a.scene.background, fog = a.scene.fog; a.scene.background = null; a.scene.fog = null; r.shadowMap.autoUpdate = false; r.setClearColor(0, 0); const draw = (t) => { r.setRenderTarget(t); r.clear(); r.render(a.scene, a.cam); };
    for (const o of fx) o.visible = false; const was = body.map((o) => o.material);
    for (const o of body) { const m = Array.isArray(o.material) ? o.material[0] : o.material; o.userData.nm ||= new THREE.MeshNormalMaterial({ normalMap: m.normalMap || null, normalScale: m.normalScale ? m.normalScale.clone().multiplyScalar(1.6) : undefined, side: THREE.DoubleSide }); o.material = o.userData.nm; } draw(this.nT);
    for (const o of body) o.material = this.depth; draw(this.dT); body.forEach((o, i) => { o.material = was[i]; o.visible = false; });
    for (const o of fx) o.visible = true; draw(this.fT); for (const o of [...body, ...hid]) o.visible = true; a.scene.background = bg; a.scene.fog = fog; r.shadowMap.autoUpdate = true; r.setRenderTarget(null);
    const tone = r.toneMapping, cs = r.outputColorSpace; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; for (const s of [this.ink, this.mask]) { r.render(s, flat); out.push(r.domElement.toDataURL('image/jpeg', 0.95)); } r.toneMapping = tone; r.outputColorSpace = cs; return out;
  },
};
