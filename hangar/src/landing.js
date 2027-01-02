// The opening screen. A machine flies in front of the giant word VAJRA; the pointer tears the picture open like liquid
// and shows the same moment as an engineering drawing, with the equation behind it. Letters change the machine with a
// shockwave, and holding the button builds up speed until the page breaks through into the Tejas story.
import { reduced } from './engine.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, soft = (t) => t * t * (3 - 2 * t);
// light: how the scene's light falls on the letters. eq: an equation that page of the simulator works with.
export const LETTERS = [
  { c: 'V', film: 'vikram', name: 'Vikram lander', page: 'Chandrayaan 3', say: 'Raise the orbit, reach the Moon, land softly.', eq: ['v² = μ(2/r − 1/a)'], light: [0.93, 0.92, 0.9] },
  { c: 'A', film: 'akash', name: 'Akash missile', page: 'Akash Missile', say: 'Steer towards where the target is going to be.', eq: ['a = N V λ̇'], light: [1, 0.9, 0.8] },
  { c: 'J', film: 'tejas', name: 'Tejas fighter', page: 'HAL Tejas Mk1A', say: 'Push past Mach 1 and watch the air pile up.', eq: ['D = ½ρv²SC'], light: [1, 0.9, 0.79] },
  { c: 'R', film: 'reentry', name: 'Re-entry capsule', page: 'Gaganyaan Re-entry', say: 'Bring the crew home through the heat.', eq: ['q = k√(ρ/r) v³'], light: [1, 0.93, 0.86] },
  { c: 'A', film: 'agnibaan', name: 'Agnibaan rocket', page: 'Agnikul Cosmos — Agnibaan', say: 'Burn fuel, drop a stage, reach orbit.', eq: ['a = (T − D)/m − g'], light: [0.9, 0.94, 1] },
];
// Archivo Black outlines at its narrowest and widest settings; anything between is a blend of the two.
const GLYPH = {"V":{"w":[490,938],"d":[["M",[117,0],[343,0]],["L",[0,688],[8,688]],["L",[193,688],[282,688]],["L",[232,337],[408,399]],["Q",[234,319,238,269,242,220,243,201],[415,384,437,327,461,264,470,238]],["L",[252,201],[477,238]],["Q",[254,220,257,269,261,319,263,337],[485,261,507,321,530,379,539,399]],["L",[302,688],[667,688]],["L",[490,688],[930,688]],["L",[373,0],[595,0]],["Z",[],[]]]},"A":{"w":[530,954],"d":[["M",[0,0],[8,0]],["L",[137,688],[341,688]],["L",[393,688],[613,688]],["L",[530,0],[946,0]],["L",[337,0],[681,0]],["L",[323,101],[640,91]],["L",[201,101],[303,91]],["L",[188,0],[263,0]],["Z",[],[]],["M",[222,253],[378,262]],["L",[303,253],[565,262]],["L",[282,407],[517,378]],["Q",[281,416,278,446,274,483,269,520,267,535],[514,386,504,413,492,447,481,481,476,495]],["L",[258,535],[469,495]],["Q",[256,516,251,469,246,424,243,407],[463,478,447,434,432,392,426,378]],["Z",[],[]]]},"J":{"w":[453,764],"d":[["M",[208,-12],[358,-12]],["Q",[149,-12,57,27,5,116,5,190],[250,-12,100,42,22,159,22,251]],["L",[5,242],[22,267]],["L",[182,242],[255,267]],["L",[182,200],[255,248]],["Q",[182,175,192,145,211,145],[255,200,303,159,349,159]],["Q",[231,145,241,175,241,200],[402,159,451,208,451,266]],["L",[241,688],[451,688]],["L",[424,688],[699,688]],["L",[424,191],[699,273]],["Q",[424,117,366,27,268,-12,208,-12],[699,173,617,47,465,-12,358,-12]],["Z",[],[]]]},"R":{"w":[509,943],"d":[["M",[40,0],[74,0]],["L",[40,688],[74,688]],["L",[289,688],[670,688]],["Q",[366,688,452,632,487,536,487,477],[747,688,850,624,902,520,902,460]],["Q",[487,423,465,328,431,293],[902,391,841,284,782,252]],["L",[507,0],[918,0]],["L",[318,0],[639,0]],["L",[271,231],[535,215]],["L",[223,231],[321,215]],["L",[223,0],[321,0]],["Z",[],[]],["M",[223,376],[321,386]],["L",[265,376],[583,386]],["Q",[289,376,304,427,304,459],[611,386,649,421,649,452]],["Q",[304,481,297,516,281,538,265,538],[649,473,631,502,602,517,583,517]],["L",[223,538],[321,517]],["Z",[],[]]]}};
const CAP = 0.686, GAP = 0.022, FIRST = 4, JET = 2, adv = (c, w) => mix(GLYPH[c].w[0], GLYPH[c].w[1], w) / 1000, gain = (c) => (GLYPH[c].w[1] - GLYPH[c].w[0]) / 1000;
// Draw a letter with its left edge at x and its foot at y. TrueType curves leave out the points halfway between handles.
function outline(g, c, w, x, y, sx, sy, lean) {
  const Y = (v) => y - v * sy / 1000, X = (v, u) => x + v * sx / 1000 + lean * u * sy / 1000; g.beginPath();
  for (const [op, a, b] of GLYPH[c].d) {
    const v = a.map((n, i) => mix(n, b[i], w)); if (op === 'M') g.moveTo(X(v[0], v[1]), Y(v[1])); else if (op === 'L') g.lineTo(X(v[0], v[1]), Y(v[1])); else if (op === 'Z') g.closePath();
    else for (let i = 0; i < v.length - 2; i += 2) { const last = i === v.length - 4, ex = last ? v[i + 2] : (v[i] + v[i + 2]) / 2, ey = last ? v[i + 3] : (v[i + 1] + v[i + 3]) / 2; g.quadraticCurveTo(X(v[i], v[i + 1]), Y(v[i + 1]), X(ex, ey), Y(ey)); }
  }
}

/* ---- the picture: three stacked panels of film, one liquid, one sheet of type ---- */
const VS = '#version 300 es\nin vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}', HEAD = '#version 300 es\nprecision highp float;in vec2 u;out vec4 o;';
const MOVE = HEAD + 'uniform sampler2D v,s;uniform float dt,fade,asp;void main(){vec2 q=u-texture(v,u).xy*dt/vec2(asp,1.);o=texture(s,q)*fade;}';
const PUSH = HEAD + 'uniform sampler2D s;uniform vec2 a,b;uniform vec3 c;uniform float r,asp;void main(){vec2 k=vec2(asp,1.),d=(b-a)*k,e=(u-a)*k;float h=clamp(dot(e,d)/max(dot(d,d),1e-6),0.,1.);vec2 q=e-d*h;o=texture(s,u)+vec4(c*exp(-dot(q,q)/(r*r)),0.);}';
const SWIRL = HEAD + 'uniform sampler2D v;uniform vec2 t;uniform float asp,dt;float w(vec2 p){return texture(v,p+vec2(t.x,0)).y-texture(v,p-vec2(t.x,0)).y-texture(v,p+vec2(0,t.y)).x+texture(v,p-vec2(0,t.y)).x;}void main(){float c=w(u);vec2 f=vec2(abs(w(u+vec2(0,t.y)))-abs(w(u-vec2(0,t.y))),abs(w(u-vec2(t.x,0)))-abs(w(u+vec2(t.x,0))));f=f/(length(f)+1e-4)*c*9.;o=vec4(texture(v,u).xy+f*dt,0.,1.);}';
const DIV = HEAD + 'uniform sampler2D v;uniform vec2 t;void main(){o=vec4(.5*(texture(v,u+vec2(t.x,0)).x-texture(v,u-vec2(t.x,0)).x+texture(v,u+vec2(0,t.y)).y-texture(v,u-vec2(0,t.y)).y));}';
const PRES = HEAD + 'uniform sampler2D s,d;uniform vec2 t;void main(){o=vec4((texture(s,u+vec2(t.x,0)).x+texture(s,u-vec2(t.x,0)).x+texture(s,u+vec2(0,t.y)).x+texture(s,u-vec2(0,t.y)).x-texture(d,u).x)*.25);}';
const GRAD = HEAD + 'uniform sampler2D v,s;uniform vec2 t;void main(){o=vec4(texture(v,u).xy-.5*vec2(texture(s,u+vec2(t.x,0)).x-texture(s,u-vec2(t.x,0)).x,texture(s,u+vec2(0,t.y)).x-texture(s,u-vec2(0,t.y)).x),0.,1.);}';
const SHOW = HEAD + `uniform sampler2D fa,fb,type,dye,vel;uniform vec2 res,ca,cb,pan,at,lead;uniform vec3 la,lb;uniform float wave,thrust,boom,t,zoom,low;
  float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  // Film panels from the top: picture, drawing, mask.
  vec4 pick(sampler2D f,vec2 q,float row){q=clamp(q,vec2(.002),vec2(.998));return texture(f,vec2(q.x,(q.y+2.-row)/3.));}
  vec2 cover(vec2 q,vec2 c){return (q-.5)*c/zoom+.5;}
  vec3 scene(sampler2D f,vec2 c,vec3 light,vec2 q,vec2 w,float ink,float split){
    vec2 a=cover(q+pan*.012,c),b=q-pan*.02+w;vec2 s=(q-at)*split;vec3 pic=vec3(pick(f,a+s,0.).r,pick(f,a,0.).g,pick(f,a-s,0.).b);float m=pick(f,a,2.).g;vec4 ty=texture(type,b);
    vec3 letter=vec3(.965,.945,.906)*light*mix(.74,1.02,smoothstep(.3,.95,q.y));pic=mix(pic,mix(pic,letter,ty.r),1.-m);
    float line=pick(f,a,1.).g;vec3 sheet=vec3(1.,.6,.2);vec2 g=abs(fract(q*vec2(res.x/res.y,1.)*14.)-.5);float grid=smoothstep(.485,.5,max(g.x,g.y))*.16;
    float back=max(grid,ty.g)*(1.-m);sheet=mix(sheet,vec3(.039,.043,.051),max(max(back,(1.-line)*.96),ty.b));return mix(pic,sheet,ink);}
  void main(){
    vec2 q=u,k=vec2(res.x/res.y,1.),d=(q-at)*k;float far=length(d)+1e-4,R=wave*2.5,ring=exp(-pow((far-R)/.085,2.))*step(.001,wave)*(1.-wave);
    q-=d/far/k*ring*.085;float B=boom*2.6,bl=exp(-pow((length((u-.5)*k)-B)/.16,2.))*step(.001,boom)*(1.-boom);q-=normalize(u-.5+1e-4)*bl*.12;
    vec2 flow=texture(vel,q).xy;float sea=low+.022*sin(q.x*8.+t*1.6)+.012*sin(q.x*21.-t*2.3);float raw=min(texture(dye,q).x,1.)*smoothstep(sea,sea+.06,q.y);float sky=lead.y+.008*sin(q.x*19.+t*1.9)+.3*smoothstep(lead.x,lead.x+.16,q.x);raw*=smoothstep(sky,sky-.03,q.y);float ink=smoothstep(.2,.29,raw),rim=smoothstep(.1,.2,raw)*(1.-ink);vec2 w=-flow*.012;q+=w*.5*rim;
    float split=.0025+thrust*.03+ring*.05+bl*.06;vec3 c=vec3(0.);int N=thrust>.02?7:1;for(int i=0;i<N;i++){float s=N>1?(float(i)+n(gl_FragCoord.xy+t))/float(N):0.;vec2 z=.5+(q-.5)*(1.-s*thrust*.16);
      float other=smoothstep(R+.02,R-.02,far)*step(.001,wave);vec3 v=other<1.?scene(fa,ca,la,z,w,ink,split):vec3(0.);if(other>0.)v=mix(v,scene(fb,cb,lb,z,w,ink,split),other);c+=v;}c/=float(N);
    c+=vec3(1.,.72,.4)*(ring*.55+rim*.5+bl*.9);c*=1.+thrust*.35;float vg=smoothstep(1.25,.35,length((u-.5)*vec2(1.1,1.)));c*=mix(mix(.55,1.,vg),1.,ink);c*=mix(1.,mix(.3,1.,smoothstep(0.,.42,u.y)),1.-ink);
    c+=(n(gl_FragCoord.xy+fract(t)*91.)-.5)*.035;c=mix(c,vec3(1.,.95,.88),clamp(smoothstep(.22,0.,abs(boom-.1))*step(.001,boom),0.,1.)*.85);o=vec4(c,1.);}`;

class Picture {
  constructor(canvas) {
    const g = this.g = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) throw new Error('no WebGL2'); if (!g.getExtension('EXT_color_buffer_float') && !g.getExtension('EXT_color_buffer_half_float')) throw new Error('no float targets'); g.getExtension('OES_texture_float_linear');
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    const make = (fs) => { const p = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, fs]]) { const h = g.createShader(k); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); if (!g.getShaderParameter(h, g.COMPILE_STATUS) && !g.isContextLost()) throw new Error(g.getShaderInfoLog(h)); } g.bindAttribLocation(p, 0, 'p'); g.linkProgram(p); const loc = {}; return { p, at: (n) => (n in loc ? loc[n] : (loc[n] = g.getUniformLocation(p, n))) }; };
    this.P = { move: make(MOVE), push: make(PUSH), swirl: make(SWIRL), div: make(DIV), pres: make(PRES), grad: make(GRAD), show: make(SHOW) }; this.size(1);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
  }
  tex(src) { const g = this.g, t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); if (src) this.fill(t, src); return t; }
  fill(t, src) { const g = this.g; g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); }
  target(w, h) { const g = this.g, t = this.tex(); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, w, h, 0, g.RGBA, g.HALF_FLOAT, null); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) throw new Error('no float targets'); g.viewport(0, 0, w, h); g.clearColor(0, 0, 0, 1); g.clear(g.COLOR_BUFFER_BIT); return { t, f, w, h }; }
  size(asp) { const pair = (h) => { const w = Math.round(h * asp); return [this.target(w, h), this.target(w, h)]; }; for (const q of [this.vel, this.dye, this.pre, this.dv && [this.dv]]) q?.forEach((x) => { this.g.deleteTexture(x.t); this.g.deleteFramebuffer(x.f); }); this.asp = asp; this.vel = pair(128); this.dye = pair(360); this.pre = pair(128); this.dv = pair(128)[0]; }
  run(name, to, u) {
    const g = this.g, q = this.P[name]; g.useProgram(q.p); g.bindFramebuffer(g.FRAMEBUFFER, to ? to.f : null); g.viewport(0, 0, to ? to.w : g.canvas.width, to ? to.h : g.canvas.height); let n = 0;
    for (const k in u) { const v = u[k], l = q.at(k); if (v instanceof WebGLTexture) { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, v); g.uniform1i(l, n++); } else if (typeof v === 'number') g.uniform1f(l, v); else if (v.length === 2) g.uniform2f(l, ...v); else g.uniform3f(l, ...v); } g.activeTexture(g.TEXTURE0); g.drawArrays(g.TRIANGLES, 0, 3);
  }
  step(dt, pokes) {
    const { asp, vel, dye, pre, dv } = this, t = [1 / vel[0].w, 1 / vel[0].h], go = (p, name, u) => { this.run(name, p[1], u); p.reverse(); };
    for (const k of pokes) { go(vel, 'push', { s: vel[0].t, a: k.a, b: k.b, c: [k.vx, k.vy, 0], r: k.r * 1.1, asp }); go(dye, 'push', { s: dye[0].t, a: k.a, b: k.b, c: [k.ink, 0, 0], r: k.r, asp }); }
    go(vel, 'swirl', { v: vel[0].t, t, asp, dt }); this.run('div', dv, { v: vel[0].t, t }); for (let i = 0; i < 14; i++) go(pre, 'pres', { s: pre[0].t, d: dv.t, t }); go(vel, 'grad', { v: vel[0].t, s: pre[0].t, t });
    go(vel, 'move', { v: vel[0].t, s: vel[0].t, dt, fade: Math.exp(-dt * 1.1), asp }); go(dye, 'move', { v: vel[0].t, s: dye[0].t, dt, fade: Math.exp(-dt * 1.55), asp });
  }
}

export class Landing {
  constructor(canvas, box, tell) {
    this.cv = canvas; this.tell = tell; this.p = 0; this.on = false; this.hover = -1; this.now = FIRST; this.next = -1; this.wave = 0; this.idle = 0; this.t = 0; this.mx = this.my = this.zx = this.zy = 0; this.thrust = 0; this.vt = 0; this.boom = 0; this.held = false; this.pokes = []; this.last = null; this.rest = 9; this.at = [0.5, 0.5];
    try { this.pic = new Picture(canvas); } catch (e) { console.warn('Landing page is using the simple picture:', e.message); this.pic = null; const c = canvas.cloneNode(); canvas.replaceWith(c); this.cv = c; this.g = c.getContext('2d'); }
    this.sheet = document.createElement('canvas'); this.s = this.sheet.getContext('2d'); if (this.pic) this.type = this.pic.tex(this.blank());
    this.L = LETTERS.map((l) => ({ ...l, w: 0, vw: 0, h: 0.001, vh: 0 }));
    box.innerHTML = this.L.map((l) => `<button type="button" class="letter" data-go="${l.page}" aria-label="Open ${l.name}"></button>`).join('');
    this.L.forEach((l, i) => { const b = l.b = box.children[i]; b.onpointerenter = (e) => { if (e.pointerType === 'touch') return; this.hover = i; clearTimeout(this.soon); this.soon = setTimeout(() => this.go(i, e.clientX, e.clientY), 90); }; b.onpointerleave = () => { if (this.hover === i) this.hover = -1; clearTimeout(this.soon); }; b.onfocus = () => { if (b.matches(':focus-visible')) { this.hover = i; this.go(i); } }; b.onblur = () => { this.hover = -1; }; });
    addEventListener('resize', () => this.measure()); this.measure();
  }
  blank() { const c = document.createElement('canvas'); c.width = c.height = 2; return c; }
  // The first film decides when the page may open. The others arrive behind it.
  async load(tell) {
    const kind = document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4', form = this.form = innerHeight > innerWidth ? 'tall' : 'wide', get = async (i, seen) => {
      const l = this.L[i]; await new Promise((r) => { const im = new Image(); im.onload = () => { l.im = im; if (this.pic) l.tex = this.pic.tex(im); r(); }; im.onerror = r; im.src = `film/${l.film}-${form}.webp`; }); seen?.(0.5); if (reduced) return;
      // Fetched whole, because Safari will not play a film from a server that cannot send parts of it.
      try { const r = await fetch(`film/${l.film}-${form}.${kind}`); if (!r.ok) throw new Error(r.status); const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: URL.createObjectURL(await r.blob()) }); v.setAttribute('playsinline', ''); await v.play(); l.v = v; if (v.requestVideoFrameCallback) { const mark = () => { l.fresh = true; v.requestVideoFrameCallback(mark); }; mark(); } if (i !== this.now && i !== this.next) v.pause(); } catch { /* the still stays */ } seen?.(1);
    };
    await Promise.race([get(FIRST, tell), new Promise((r) => setTimeout(r, 6000))]); (async () => { for (const i of [0, 1, 2, 3]) await get(i); this.all = true; })();
  }
  play(on) { this.playing = on; for (const [i, l] of this.L.entries()) { if (!l.v) continue; const want = on && (i === this.now || i === this.next); if (want && l.v.paused) l.v.play().catch(() => {}); else if (!want && !l.v.paused) l.v.pause(); } }
  measure() {
    // The drawing stays clear of the sentence at the top and the controls at the bottom.
    const r = document.querySelector('#hero .lead'); this.lead = [(r.offsetLeft + r.offsetWidth) / innerWidth, 1 - (r.offsetTop + r.offsetHeight + 8) / innerHeight];
    const W = this.W = innerWidth, H = this.H = innerHeight, d = Math.min(devicePixelRatio || 1, this.pic ? 1.5 : 1.25); this.cv.width = Math.round(W * d); this.cv.height = Math.round(H * d); if (this.pic && !this.pic.lost) this.pic.size(clamp(W / H, 0.4, 2.6)); const pad = clamp(W * 0.03, 18, 48);
    const k = Math.min(1.25, Math.max(0.6, 1500 / W)); this.k = k; this.sheet.width = W * k; this.sheet.height = H * k;
    const slim = this.slim = W < 760 && H > W, rows = slim ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]], room = W - pad * 2, top = slim ? 104 : clamp(H * 0.135, 84, 130), tall = slim ? Math.min(H * 0.225, 215) : H * 0.47, line = slim ? 12 : 0;
    this.rows = rows.map((r) => {
      const narrow = r.reduce((n, i) => n + adv(this.L[i].c, 0.1), GAP * (r.length - 1)), em = Math.min(room / narrow, tall / CAP), rest = r.reduce((n, i) => n + adv(this.L[i].c, 0), GAP * (r.length - 1)), more = r.reduce((n, i) => n + gain(this.L[i].c), 0), w = Math.min(1.25, (room / em - rest) / more);
      return { ids: r, em, w, sx: Math.min(1.35, room / em / (rest + more * w)), cap: clamp(tall, em * CAP, em * CAP * 1.42), y: 0 };
    });
    let y = top; for (const r of this.rows) { y += r.cap; r.y = y; y += line; } this.foot = y;
    for (const r of this.rows) { const u = r.em * r.sx, all = r.ids.reduce((n, i) => n + adv(this.L[i].c, r.w), GAP * (r.ids.length - 1)) * u; let x = (W - all) / 2; for (const i of r.ids) { const l = this.L[i], aw = adv(l.c, r.w) * u, g = GAP * u / 2; l.r = r; l.home = x + aw / 2; l.b.style.cssText = `left:${(x - g).toFixed(1)}px;width:${(aw + g * 2).toFixed(1)}px;top:${(r.y - r.cap).toFixed(1)}px;height:${r.cap.toFixed(1)}px`; x += aw + g * 2; } }
    if (!this.on) for (const r of this.rows) for (const i of r.ids) this.L[i].w = r.w;
  }
  // Change machine: a shockwave runs out from the pointer and leaves the new scene behind it.
  go(i, x, y) {
    if (i === this.now && this.next < 0) return; if (this.next >= 0) { if (i === this.next) return; if (this.wave > 0.35) { this.now = this.next; } this.next = -1; if (i === this.now) { this.wave = 0; this.tell(this.L[i]); return; } }
    if (!this.L[i].im) return; this.next = i; this.wave = reduced ? 1 : 0.02; this.idle = 0; const l = this.L[i]; this.at = [(x ?? l.home) / this.W, 1 - (y ?? (l.r.y - l.r.cap / 2)) / this.H]; this.tell(l); for (const q of this.L) q.vh += (q === l ? 3.4 : -1.6); this.play(this.playing);
  }
  touch(x, y, strong = 1) { this.rest = 0; this.poke(x / this.W, 1 - y / this.H, strong); }
  poke(x, y, strong) {
    const l = this.last; this.last = { x, y, t: this.t }; if (!l || this.t - l.t > 0.25 || !this.pic) return; const dt = Math.max(0.008, this.t - l.t), dx = (x - l.x) * this.pic.asp, dy = y - l.y, far = Math.hypot(dx, dy); if (far < 0.0006) return;
    const c = 2.6 / Math.max(far / dt, 1e-4), cut = Math.min(1, c); this.pokes.push({ a: [l.x, l.y], b: [x, y], vx: dx / dt * cut * 0.55, vy: dy / dt * cut * 0.55, r: (this.slim ? 0.062 : 0.078) * strong, ink: Math.min(0.5, 0.1 + far * 5) });
  }
  hold(on) { this.held = on; }
  blast() { this.boom = reduced ? 0 : 0.01; for (const l of this.L) l.vh += 7; }
  lettering(act, k) {
    const { s, W, H } = this, K = this.k; s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-over'; s.fillStyle = '#000'; s.fillRect(0, 0, this.sheet.width, this.sheet.height); s.globalCompositeOperation = 'lighter';
    // Red holds the solid letters of the real scene, green their outlines in the drawing, blue the equation.
    const big = 1 + k * k * 9, cx = W / 2, cy = this.foot * 0.55, sh = this.thrust * (reduced ? 0 : 7); s.setTransform(K * big, 0, 0, K * big, K * (cx - cx * big + (Math.random() - 0.5) * sh), K * (cy - cy * big + (Math.random() - 0.5) * sh)); s.globalAlpha = 1 - soft(clamp((k - 0.72) / 0.28)); s.lineJoin = 'round'; s.lineWidth = (this.slim ? 2 : 3) / Math.sqrt(big);
    for (const l of this.L) { if (l.h < 0.01) continue; outline(s, l.c, l.w, l.x, l.r.y, l.r.em * l.r.sx, l.r.cap / CAP * l.h, this.thrust * 0.22 + clamp(l.vw * 0.05, -0.12, 0.12)); s.fillStyle = '#f00'; s.fill(); s.strokeStyle = '#0c0'; s.stroke(); }
    const l = this.L[act], size = this.slim ? W * 0.13 : Math.min(W * 0.095, H * 0.145); s.fillStyle = '#00f'; s.textAlign = 'center'; s.textBaseline = 'alphabetic'; s.font = `900 ${size}px "Vajra Sums", Archivo, sans-serif`; s.globalAlpha = this.on ? 1 : 0; l.eq.forEach((e, i) => s.fillText(e, W / 2, this.foot + size * (0.94 + i), W * 0.94)); s.globalAlpha = 1;
  }
  frame(dt) {
    dt = Math.min(dt, 0.05); this.t += dt; this.rest += dt; const { W, H, p } = this, k = soft(clamp(p / 0.8)), act = this.next >= 0 ? this.next : this.now;
    if (this.wave > 0) { this.wave += dt * (0.5 + this.wave * 0.75); if (this.wave >= 1) { this.wave = 0; if (this.next >= 0) { this.now = this.next; this.next = -1; } this.play(this.playing); } }
    // Left alone, the page shows itself off: another machine every few seconds and a wandering tear in the picture.
    const free = this.on && !reduced && this.hover < 0 && p < 0.02 && this.thrust < 0.02; if (free) { this.idle += dt; if (this.idle > 5.2 && this.rest > 2.5) this.go((act + 1) % 5); } if (p > 0.03 && act !== JET && this.L[JET].im) this.go(JET, W / 2, H / 2);
    if (free && this.rest > 1.6) { const a = this.t * 1.15; this.poke(0.5 + Math.sin(a) * 0.3 + Math.sin(a * 2.3) * 0.07, 0.6 + Math.sin(a * 1.7 + 1) * 0.16, 1.15); }
    const to = this.held ? 1 : 0; this.thrust = this.held ? Math.min(1, this.thrust + dt * 0.95) : this.thrust * Math.exp(-dt * 4.5); void to; if (this.boom > 0) { this.boom += dt * 0.85; if (this.boom >= 1) this.boom = 0; }
    for (const r of this.rows) for (const i of r.ids) {
      const l = this.L[i], open = r.ids.includes(act), push = (act === this.hover ? 0.7 : 0.5) * (r.ids.length < 3 ? 0.5 : 1), others = r.ids.reduce((n, q) => n + (q === act ? 0 : gain(this.L[q].c)), 0), want = !open ? r.w : i === act ? r.w + push : r.w - push * gain(this.L[act].c) / others, up = this.on ? 1 : 0.001;
      if (reduced) { l.w = want; l.h = up; continue; } const late = this.on && this.t - this.t0 < i * 0.08; for (let s = 0; s < 4; s++) { const q = dt / 4; l.vw += ((want - l.w) * 110 - l.vw * 11) * q; l.w += l.vw * q; if (!late) { l.vh += ((up - l.h) * 170 - l.vh * 13) * q; l.h = Math.max(0, l.h + l.vh * q); } }
    }
    for (const r of this.rows) { const used = (r.ids.reduce((n, i) => n + adv(this.L[i].c, this.L[i].w), 0) + GAP * (r.ids.length - 1)) * r.em * r.sx; let x = (W - used) / 2; for (const i of r.ids) { const l = this.L[i]; l.x = x; x += (adv(l.c, l.w) + GAP) * r.em * r.sx; } }
    this.zx += (this.mx - this.zx) * (1 - Math.exp(-dt * 4)); this.zy += (this.my - this.zy) * (1 - Math.exp(-dt * 4)); this.lettering(act, k); const A = this.L[this.now], B = this.L[act];
    if (this.pic) {
      const P = this.pic; if (P.lost) return; P.fill(this.type, this.sheet); for (const l of new Set([A, B])) if (l.v && l.v.readyState >= 2 && (l.fresh || !l.v.requestVideoFrameCallback)) { l.fresh = false; P.fill(l.tex, l.v); } if (!A.tex) return;
      const c = (l) => { const i = l.im, r = (W / H) / (i.naturalWidth / (i.naturalHeight / 3)); return r > 1 ? [1, 1 / r] : [r, 1]; }; if (!reduced) P.step(Math.max(dt, 0.008), this.pokes.splice(0, 6)); else this.pokes.length = 0; this.pokes.length = 0;
      const rush = reduced ? 0 : Math.max(this.thrust, soft(clamp((p - 0.5) / 0.42))), j = this.thrust * (reduced ? 0 : 0.006); P.run('show', null, { fa: A.tex, fb: B.tex || A.tex, type: this.type, dye: P.dye[0].t, vel: P.vel[0].t, res: [W, H], ca: c(A), cb: c(B), la: A.light, lb: B.light, pan: [this.zx + (Math.random() - 0.5) * j * 90, this.zy + (Math.random() - 0.5) * j * 90], at: this.at, wave: this.wave, thrust: rush, boom: this.boom, t: this.t % 60, zoom: 1.05 + k * 0.35 + this.thrust * 0.1, low: (this.slim ? 0.34 : 0.185) * (1 - k), lead: [this.lead[0], this.lead[1] + k] });
    } else this.simple(B, k);
  }
  // Without WebGL: the same film, flat letters over it and a round window on the drawing.
  simple(l, k) {
    const { g, W, H } = this, d = this.cv.width / W, f = l.v && l.v.readyState >= 2 ? l.v : l.im; if (!f) return; const fw = f.videoWidth || f.naturalWidth, fh = (f.videoHeight || f.naturalHeight) / 3, m = Math.max(W / fw, H / fh) * (1.04 + k * 0.3), x = (W - fw * m) / 2, y = (H - fh * m) / 2, put = (row) => g.drawImage(f, 0, fh * row, fw, fh, x, y, fw * m, fh * m);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; put(0); const word = (fill) => { const b = 1 + k * k * 9, cx = W / 2, cy = this.foot * 0.55; g.save(); g.globalAlpha = 1 - soft(clamp((k - 0.72) / 0.28)); g.translate(cx - cx * b, cy - cy * b); g.scale(b, b); g.lineJoin = 'round'; g.lineWidth = 3; for (const q of this.L) if (q.h > 0.01) { outline(g, q.c, q.w, q.x, q.r.y, q.r.em * q.r.sx, q.r.cap / CAP * q.h, 0); fill ? g.fill() : g.stroke(); } g.restore(); };
    g.globalCompositeOperation = 'overlay'; g.fillStyle = '#f6f1e7'; word(true); g.globalCompositeOperation = 'source-over'; g.strokeStyle = 'rgba(246,241,231,.9)'; word(false);
    if (k < 0.05 && this.on) { const a = this.t * 0.9, px = this.rest < 3 ? (this.mx + 1) / 2 * W : W * (0.5 + Math.sin(a) * 0.3), py = this.rest < 3 ? (this.my + 1) / 2 * H : H * (0.4 + Math.sin(a * 1.7) * 0.14); this.qx = mix(this.qx ?? px, px, 0.14); this.qy = mix(this.qy ?? py, py, 0.14); g.save(); g.beginPath(); g.arc(this.qx, Math.min(this.qy, H * 0.62), Math.min(W, H) * 0.19, 0, 7); g.clip(); g.fillStyle = '#ff9933'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; put(1); g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#0a0b0d'; word(false); g.restore(); }
    const s = g.createLinearGradient(0, H * 0.5, 0, H); s.addColorStop(0, 'rgba(5,7,11,0)'); s.addColorStop(1, 'rgba(5,7,11,.86)'); g.fillStyle = s; g.fillRect(0, 0, W, H);
  }
  enter() { this.on = true; this.t0 = this.t; this.tell(this.L[this.now]); this.boom = reduced ? 0 : 0.16; }
}
