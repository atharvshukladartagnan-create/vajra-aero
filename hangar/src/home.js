// Home page. It opens on the living picture in landing.js, then scrolling flies the camera round the Tejas; the numbers come from Python, which
// works out the whole Mach sweep once with the same function the simulator page uses.
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import Lenis from 'lenis';
import { Hangar, hooks, state, reduced } from './engine.js';
import { roll, flood, sparks } from './controls.js';
import { physical, reticle } from './feel.js';
import { Landing } from './landing.js';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const post = (d) => { if (parent !== window) parent.postMessage(d, '*'); };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const scroller = $('#scroll'); let app = null, D = null, lenis = null, land = null, live = false;
const step = (value, label) => post({ vajra: 'load', value, label });

/* ---- camera: every stop is a bearing, height angle, distance and aim point ---- */
const S = (az, el, d, x, y, z = 0, o = {}) => ({ az, el, d, x, y, z, lens: 0, fov: 32, ox: 0, oy: 0, ...o });
const HERO = S(50, 8, 16.4, 0, 2.2);
const FLIGHT = [S(118, 40, 21, -0.6, 2, 0, { ox: 0.2, oy: 0.1 }), S(66, 9, 30, -1, 2.2, 0, { ox: 0.18, oy: 0.14 }), S(212, 10, 19, -2, 2.2, 0, { ox: 0.22, oy: 0.12 }), S(296, 4, 27, 0, 2.2, 0, { ox: 0.17, oy: 0.2 })];
const TRY = S(52, 8, 30, 0, 2, 0, { ox: -0.24, oy: -0.1 }), END = S(64, 7, 26, 0, 2, 0, { ox: 0.14, oy: 0.2 });
const PARTS = [
  { name: 'Nose and probe', say: 'The thin boom at the front meets clean air first. It measures airspeed and altitude before the jet itself disturbs the flow.', at: [6.9, 0, 0], cam: S(24, 7, 6.6, 5.4, 1.7, 0, { lens: 1 }) },
  { name: 'Canopy', say: 'The pilot sits high and well forward, with a clear view over the nose.', at: [3.6, 0.95, 0], cam: S(48, 22, 6.4, 3.3, 2.3, 0, { lens: 1 }) },
  { name: 'Air intakes', say: 'Two intakes, one on each side of the body, feed a single engine.', at: [2, -0.1, 0.95], cam: S(36, 3, 6.6, 1.6, 1.7, 0.5, { lens: 1 }) },
  { name: 'Delta wing', say: 'The Tejas has no tailplane. Moving surfaces along the back edge of this wing both pitch and roll the jet.', at: [-2.6, 0.1, 2.9], cam: S(128, 32, 12, -2.2, 1.6, 1.2, { lens: 0.5 }) },
  { name: 'Tail fin', say: 'The single fin keeps the nose pointing forward. Its rudder swings the nose left or right.', at: [-4.5, 2.2, 0], cam: S(142, 12, 8.4, -4, 2.9, 0, { lens: 0.9 }) },
  { name: 'Engine nozzle', say: 'The ring of metal petals opens and closes to suit the thrust. In this simulator the engine gives up to 89 kN.', at: [-6.2, 0.1, 0], cam: S(203, 8, 6.4, -5.2, 1.8, 0, { lens: 1 }) },
];
const wide = () => Math.pow(Math.max(1, 1.75 / app.cam.aspect), 0.72);
const ease = (t) => t * t * (3 - 2 * t);
function between(list, p) {
  const n = list.length - 1, i = Math.min(n - 1, Math.floor(p * n)), t = ease(clamp((p * n - i - 0.18) / 0.64)), a = list[i], b = list[i + 1], o = {};
  for (const k in a) o[k] = mix(a[k], b[k], t); return o;
}
const at = { zoom: 0, flight: 0, parts: 0, try: 0, over: false }, mouse = { x: 0, y: 0, sx: 0, sy: 0 }, turn = { to: 0, x: 0 };
let now = null, part = 0, mach = 0.1, want = 0.1, chosen = 0.8, zone = 'hero';
function direct(dt) {
  const c0 = app.cam; let g = HERO; if (zone === 'flight') g = between([HERO, ...FLIGHT], at.flight); else if (zone === 'parts') g = PARTS[part].cam; else if (zone === 'try') g = TRY; else if (zone === 'end') g = END;
  const near = zone === 'parts'; const slim = c0.aspect < 1; g = { ...g, d: g.d * wide() * (near ? 1.06 : 1), ox: slim ? 0 : g.ox + (near ? 0.1 : 0), oy: slim ? (zone === 'hero' ? 0.02 : zone === 'try' ? 0.1 : near ? 0.03 : 0.14) : g.oy };
  if (!now) now = { ...g }; const k = reduced ? 1 : 1 - Math.exp(-dt * (near ? 3 : 3.6));
  for (const q in g) { let d = g[q] - now[q]; if (q === 'az') d = ((d + 540) % 360) - 180; now[q] += d * k; }
  mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 4)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 4)); turn.x += ((zone === 'parts' ? turn.to : 0) - turn.x) * (1 - Math.exp(-dt * 7));
  const az = (now.az + (reduced ? 0 : mouse.sx * 4) + turn.x) * Math.PI / 180, el = Math.max(1.5, now.el - (reduced ? 0 : mouse.sy * 2.5)) * Math.PI / 180, c = app.cam, t = app.ctl.target;
  t.set(now.x, now.y, now.z); c.position.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)).multiplyScalar(now.d).add(t); c.position.y = Math.max(0.45, c.position.y); c.lookAt(t);
  // Slide the picture sideways or up so the jet never sits behind the words.
  const w = app.root.clientWidth, h = app.root.clientHeight; c.setViewOffset(w, h, -now.ox * w, (0.04 + now.oy) * h, w, h); c.updateMatrixWorld(); app.rig.updateMatrixWorld();
  app.title.g.visible = false; app.focus = now.d; app.lens = now.lens;
  // Roll into the turn as the camera swings, and follow the pointer a little.
  const lean = state.motion ? clamp(mouse.sx * 0.1 + (lenis?.velocity || 0) * 0.0035, -0.28, 0.28) : 0; app.bank += (lean - app.bank) * (1 - Math.exp(-dt * 3));
  lines();
}

/* ---- live numbers, which keep working without 3D ---- */
function settle(dt) { mach += (want - mach) * (1 - Math.exp(-dt * 5)); if (Math.abs(want - mach) < 0.002) mach = want; state.mach = Math.max(0.1, mach); numbers(); }
const row = (m) => clamp(Math.round((m - D.mach[0]) * 100), 0, D.mach.length - 1), fmt = (v, d) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
let shownRow = -1, slots = [];
function numbers() {
  const i = row(mach); if (i === shownRow) return; shownRow = i;
  const v = { mach: fmt(D.mach[i], 2), speed: fmt(D.speed[i], 0), drag: fmt(D.drag[i], 1), weight: fmt(D.weight, 1), cl: fmt(D.cl[i], 2), cone: D.mach[i] > 1 ? fmt(Math.asin(1 / D.mach[i]) * 180 / Math.PI, 0) + '°' : 'none yet' };
  for (const e of slots) { const t = v[e.dataset.v] + (e.dataset.u || ''); if (e.textContent !== t) e.textContent = t; }
}

/* ---- callouts pinned to points on the aircraft ---- */
const CALL = { 0: [{ p: [-1.6, 0.1, 3], dx: 90, dy: -110, t: 'Lift coefficient ', v: 'cl' }, { p: [-3.4, 0.1, -2.6], dx: -60, dy: -90, t: 'Wing area 38.4 m²' }], 1: [{ p: [6.7, 0, 0], dx: -40, dy: -150, t: 'Cone half-angle ', v: 'cone' }], 2: [{ p: [-6.5, 0, 0], dx: 110, dy: -120, t: 'Drag to beat ', v: 'drag', u: ' kN' }], 3: [] };
let calls = [], beat = -1; const NS = 'http://www.w3.org/2000/svg';
function annotate(list) {
  for (const c of calls) { c.tag.classList.remove('on'); gsap.to(c.path, { drawSVG: '100% 100%', duration: 0.35, onComplete: () => { c.path.remove(); c.dot.remove(); c.tag.remove(); } }); gsap.to(c.dot, { attr: { r: 0 }, duration: 0.3 }); }
  const old = calls; calls = list.map((c) => {
    const path = document.createElementNS(NS, 'path'), dot = document.createElementNS(NS, 'circle'), tag = document.createElement('div'); dot.setAttribute('r', 0); tag.className = 'tag'; const s = document.createElement('span'); s.textContent = c.t;
    if (c.v) { const b = document.createElement('b'); b.dataset.v = c.v; if (c.u) b.dataset.u = c.u; s.append(b); } tag.append(s); $('#lines').append(path, dot); $('#tags').append(tag);
    return { ...c, path, dot, tag, born: false };
  }); slots = $$('[data-v]'); shownRow = -1; old.forEach((c) => { c.dead = true; }); leaving = old.filter((c) => c.path.isConnected);
}
let leaving = []; const P = new THREE.Vector3();
function lines() {
  const w = innerWidth, h = innerHeight, small = w < 760 ? 0.62 : 1;
  for (const c of [...calls, ...leaving]) {
    P.set(...c.p).applyMatrix4(app.rig.matrixWorld).project(app.cam); const x = (P.x + 1) / 2 * w, y = (1 - P.y) / 2 * h, room = c.tag.offsetWidth + 14; let tx = clamp(x + c.dx * small, 14, w - 14), ty = clamp(y + c.dy * small, 92, h - 30); const right = c.dx > 0;
    if (right) tx = Math.min(tx, w - room - 26); else tx = Math.max(tx, room + 26); const end = tx + (right ? 22 : -22);
    c.path.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}H${end.toFixed(1)}`); c.dot.setAttribute('cx', x); c.dot.setAttribute('cy', y); c.tag.style.transform = `translate(${right ? end + 8 : end - 8 - c.tag.offsetWidth}px,${ty - 11}px)`;
    if (!c.born && !c.dead) { c.born = true; gsap.fromTo(c.path, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: reduced ? 0 : 0.8, ease: 'power3.inOut' }); gsap.fromTo(c.dot, { attr: { r: 0 } }, { attr: { r: 5 }, duration: reduced ? 0 : 0.5, ease: 'back.out(3)' }); c.tag.classList.add('on'); }
  }
  leaving = leaving.filter((c) => c.path.isConnected);
}

/* ---- sections ---- */
function enter(next) {
  if (next === zone) return; zone = next; state.motion = zone !== 'parts'; if (zone !== 'flight') setBeat(-1);
  annotate(zone === 'parts' ? [callFor(part)] : []); if (zone === 'try' || zone === 'end') want = chosen; if (zone === 'hero') want = 0.3; $('#word').classList.toggle('under', zone !== 'hero');
}
const callFor = (i) => ({ p: PARTS[i].at, dx: 90, dy: -90, t: PARTS[i].name });
function setBeat(i) { if (i === beat) return; beat = i; $$('.beat').forEach((b, n) => b.classList.toggle('on', n === i)); if (zone === 'flight') annotate(CALL[i] || []); }
function pick(i) {
  part = i; turn.to = 0; $$('#partlist button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); if (zone === 'parts') annotate([callFor(i)]); const h = $('.about h3'), p = $('.about p');
  if (reduced) { h.textContent = PARTS[i].name; p.textContent = PARTS[i].say; return; }
  gsap.to(h, { duration: 0.7, scrambleText: { text: PARTS[i].name, chars: 'upperCase', speed: 0.6 } }); gsap.fromTo(p, { clipPath: 'inset(0 0 100% 0)', y: 24 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, ease: 'power4.out', onStart: () => { p.textContent = PARTS[i].say; } });
}
const trig = (trigger, o) => ScrollTrigger.create({ trigger, scroller, ...o });
function story() {
  const T = (id, start = 'top 50%', end = 'bottom 50%') => trig(id, { start, end, onToggle: (s) => { if (s.isActive) enter(id.slice(1)); } });
  T('#hero', 'top top'); T('#flight'); let bare = null;
  trig('#hero', { start: 'top top', end: 'bottom bottom', onUpdate: (s) => { land.p = at.zoom = s.progress; } });
  // The small VAJRA mark waits until the big one has gone.
  const look = () => { const hide = zone === 'hero' && at.zoom < 0.4; if (hide !== bare) { bare = hide; post({ vajra: 'mark', hide }); } $('#hero .pin').classList.toggle('gone', at.zoom > 0.04); }; gsap.ticker.add(look); T('#parts'); T('#try'); T('#end', 'top 60%', 'bottom top');
  trig('#flight', { start: 'top 60%', end: 'bottom bottom', onUpdate: (s) => {
    at.flight = s.progress; if (zone !== 'flight') return; const n = s.progress * 4; setBeat(n < 0.55 ? -1 : Math.min(3, Math.floor(n - 0.45)));
    want = n < 1.5 ? mix(0.3, 0.75, clamp(n / 1.5)) : n < 2.5 ? mix(0.9, 1.45, clamp((n - 1.5) / 0.8)) : mix(1.45, 1.8, clamp((n - 2.5) / 1.2));
  } });
  // Headlines open from condensed to wide as the jet gains speed.
  if (!reduced) $$('.beat h2').forEach((h, i) => gsap.fromTo(h, { fontVariationSettings: '"wdth" 62' }, { fontVariationSettings: `"wdth" ${innerWidth < 760 ? 70 : 92}`, ease: 'none', scrollTrigger: { trigger: '#flight', scroller, start: `${(0.14 + i * 0.22) * 100}% bottom`, end: `${(0.52 + i * 0.22) * 100}% bottom`, scrub: 0.6 } }));
  // The solid sections hide the 3D view completely, so stop drawing it there.
  trig('#fleet', { start: 'top top', endTrigger: '#maths', end: 'bottom bottom', onToggle: (s) => { at.over = s.isActive; } });
  trig('#fleet', { start: 'top 60px', end: 'bottom 60px', onToggle: (s) => post({ vajra: 'tone', ink: s.isActive }) });
  // The top bar steps aside while reading down and returns on the way up.
  let y0 = 0, away = false; scroller.addEventListener('scroll', () => { const y = scroller.scrollTop; if (Math.abs(y - y0) < 8) return; const a = y > y0 && y > innerHeight * 0.6; y0 = y; if (a !== away) { away = a; post({ vajra: 'bar', away }); } }, { passive: true });
  // The gallery runs sideways and leans with the speed of the scroll.
  const track = $('.track'), run = () => Math.max(0, track.scrollWidth - innerWidth);
  gsap.to(track, { x: () => -run(), ease: 'none', scrollTrigger: { trigger: '#fleet', scroller, start: 'top top', end: 'bottom bottom', scrub: reduced ? true : 0.5, invalidateOnRefresh: true } });
  if (!reduced) {
    const cards = $$('.card'), skew = gsap.quickTo(cards, 'skewX', { duration: 0.5, ease: 'power3' }); trig('#fleet', { start: 'top bottom', end: 'bottom top', onUpdate: (s) => { skew(clamp(s.getVelocity() / -260, -9, 9)); clearTimeout(story.q); story.q = setTimeout(() => skew(0), 90); } });
    gsap.fromTo('.card img', { xPercent: -13 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '#fleet', scroller, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('#fleet', { clipPath: 'ellipse(70% 0% at 50% 100%)' }, { clipPath: 'ellipse(150% 130% at 50% 100%)', ease: 'none', scrollTrigger: { trigger: '#fleet', scroller, start: 'top 90%', end: 'top 15%', scrub: true, onLeave: () => gsap.set('#fleet', { clipPath: 'none' }) } });
    const m = new SplitText('#maths h2', { type: 'chars,lines', mask: 'lines' }); gsap.from(m.chars, { yPercent: 115, rotate: 12, transformOrigin: '0 100%', duration: 1, stagger: 0.022, ease: 'power4.out', scrollTrigger: { trigger: '#maths h2', scroller, start: 'top 78%' } });
    $$('#eqs li').forEach((li) => gsap.from(li.firstElementChild, { xPercent: -30, clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power4.out', scrollTrigger: { trigger: li, scroller, start: 'top 92%' } }));
    const end = new SplitText('#end h2 span', { type: 'chars' }); gsap.fromTo(end.chars, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '#end', scroller, start: 'top 65%', end: 'bottom bottom', scrub: 0.4 } });
  }
  $$('#eqs li').forEach((li) => li.addEventListener('pointerenter', (e) => { const b = li.getBoundingClientRect(); li.style.setProperty('--from', e.clientY < b.top + b.height / 2 ? '0%' : '100%'); }));
}

/* ---- opening screen ---- */
function announce(l) {
  const h = $('#now strong'), p = $('#now p'); $('#now').dataset.go = l.page; if (reduced) { h.textContent = l.name; p.textContent = l.say; return; }
  gsap.to(h, { duration: 0.75, overwrite: true, scrambleText: { text: l.name, chars: 'upperCase', speed: 0.7 } }); gsap.fromTo(h, { fontVariationSettings: '"wdth" 122' }, { fontVariationSettings: '"wdth" 72', duration: 1.1, ease: 'elastic.out(1,.55)' }); p.textContent = l.say; gsap.fromTo(p, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power3.out', delay: 0.12 });
}
// Hold to build up speed, or press once and it runs by itself.
function takeoff() {
  const b = $('#launch'), bar = $('.fuel', b); let down = 0, auto = false, done = false; const fly = () => { const y = $('#flight').offsetTop + innerHeight * 0.95; lenis ? lenis.scrollTo(y, { duration: 2.9, easing: (q) => 1 - (1 - q) ** 3.2 }) : scroller.scrollTo({ top: y }); };
  const start = () => { if (reduced) { fly(); return; } auto = done = false; down = performance.now(); land.hold(true); }, stop = () => { if (!down || auto || done) return; if (performance.now() - down < 260) auto = true; else land.hold(false); down = 0; };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; b.setPointerCapture?.(e.pointerId); start(); }); b.addEventListener('pointerup', stop); b.addEventListener('pointercancel', stop); b.addEventListener('contextmenu', (e) => e.preventDefault()); b.addEventListener('click', (e) => { if (e.detail === 0) { start(); auto = true; } });
  const tick = () => { const t = land.thrust; bar.style.transform = `scaleX(${t.toFixed(3)})`; if (!done && land.held && t >= 1) { done = true; down = 0; land.hold(false); land.blast(); const r = b.getBoundingClientRect(); sparks(r.left + r.width / 2, r.top + r.height / 2); fly(); } }; gsap.ticker.add(tick);
  const hero = $('#hero'); hero.addEventListener('pointermove', (e) => land.touch(e.clientX, e.clientY)); hero.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') land.touch(e.clientX, e.clientY); });
}

/* ---- throttle ---- */
function throttle() {
  const X = (m) => 44 + (m - 0.1) / 1.7 * 546, from = row(D.slow), top = Math.max(...D.drag.slice(from)), nice = Math.ceil(top / 20) * 20, Y = (v) => 186 - v / nice * 166, svg = $('#curve'), d = D.mach.slice(from).map((m, i) => `${i ? 'L' : 'M'}${X(m).toFixed(1)} ${Y(D.drag[from + i]).toFixed(1)}`).join('');
  svg.innerHTML = `${[0, nice / 2, nice].map((v) => `<path d="M44 ${Y(v)}H590" stroke="rgba(246,241,231,.18)"/><text x="36" y="${Y(v) + 5}" text-anchor="end">${v}</text>`).join('')}${[0.5, 1, 1.5].map((m) => `<text x="${X(m)}" y="210" text-anchor="middle">${m}</text>`).join('')}<text x="590" y="210" text-anchor="end">Mach</text><text x="44" y="12">Drag, kN</text><rect x="44" y="20" width="${X(D.slow) - 44}" height="166" fill="rgba(246,241,231,.1)"/><text x="${(44 + X(D.slow)) / 2}" y="108" text-anchor="middle">Stall</text><path id="dr" d="${d}" fill="none" stroke="#e07b1f" stroke-width="3" stroke-linejoin="round"/><path id="drop" stroke="#f6f1e7" stroke-width="1.5"/><circle id="dot" r="7" fill="#f6f1e7" stroke="#0a0b0d" stroke-width="3"/>`;
  if (!reduced) gsap.from('#dr', { drawSVG: 0, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: '#try', scroller, start: 'top 30%' } });
  const input = $('#mach'), big = $('#bigmach'), say = $('.say'), s = { m: 0.8 }; let fast = null;
  const draw = () => { const i = row(s.m), x = X(s.m), y = Y(Math.min(D.drag[i], nice)); $('#dot').style.opacity = $('#drop').style.opacity = i < from ? 0 : 1; $('#dot').setAttribute('cx', x); $('#dot').setAttribute('cy', y); $('#drop').setAttribute('d', `M${x} ${y}V186`); big.textContent = s.m.toFixed(2); };
  const set = () => {
    chosen = +input.value; input.style.setProperty('--f', (chosen - 0.1) / 1.7 * 100 + '%'); if (zone === 'try') want = chosen; if (reduced) { s.m = chosen; draw(); } else gsap.to(s, { m: chosen, duration: 0.55, ease: 'back.out(1.6)', overwrite: true, onUpdate: () => { s.m = clamp(s.m, 0.1, 1.8); draw(); } });
    const i = row(chosen), t = `The jet needs ${fmt(D.drag[i], 1)} kN of thrust to hold ${fmt(D.speed[i], 0)} km/h at ${fmt(D.alt, 0)} m.`; say.textContent = i < from ? `Too slow to stay up. At ${fmt(D.speed[i], 0)} km/h and ${fmt(D.alt, 0)} m the wing can’t carry the jet.` : D.drag[i] > D.thrust ? `${t} That is more than the engine’s ${fmt(D.thrust, 0)} kN.` : t; input.setAttribute('aria-valuetext', `Mach ${chosen}`);
    if (fast !== null && fast !== chosen > 1 && !reduced) { const r = big.getBoundingClientRect(); if (chosen > 1) { app && (app.kick = 1); ring(r.left + r.width / 2, r.top + r.height / 2); gsap.fromTo(big, { skewX: -14, scaleX: 1.12 }, { skewX: 0, scaleX: 1, duration: 1.1, ease: 'elastic.out(1,.35)', transformOrigin: '0 50%' }); } } fast = chosen > 1;
  };
  input.addEventListener('input', set); set(); draw();
}
function ring(x, y) { const r = document.createElement('i'); r.className = 'ring'; r.style.cssText = `left:${x}px;top:${y}px`; $('#fx').append(r); r.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 0.9 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => r.remove(); }

const EQS = [
  ['Lift = weight', 'Gives the lift coefficient a jet needs at each speed and height.'], ['D = ½ρv<sup>2</sup> S C<sub>D</sub>', 'Drag on the Tejas. The drag coefficient climbs steeply near Mach 1.'], ['sin μ = 1 / M', 'The half-angle of the shock cone.'],
  ['a = (T − D) / m − g', 'Steps a rocket upward, losing mass as its fuel burns.'], ['v = √(GM / r)', 'Speed of a circular orbit.'], ['R = (P G<sup>2</sup> λ<sup>2</sup> σ / (4π)<sup>3</sup> P<sub>min</sub>)<sup>1/4</sup>', 'How far away a radar can see a target.'],
];

/* ---- start ---- */
let shown = false, begun = false; function reveal() { if (shown) return; shown = true; document.body.classList.add('on'); land.enter(); }
function begin(args) {
  if (begun) return; begun = true; D = args.flight; land = new Landing($('#word'), $('#letters'), announce); takeoff(); $('#alt').textContent = fmt(D.alt, 0); slots = $$('[data-v]');
  $('.track').innerHTML = args.fleet.map((f) => `<button class="card" type="button" data-go="${f.page}"><span class="pic"><img src="photos/${f.img}.webp" alt="" loading="lazy"></span><strong>${f.label}</strong><small>${f.group}</small></button>`).join('');
  $('#eqs').innerHTML = EQS.map(([e, t]) => `<li><b>${e}</b><span>${t}</span></li>`).join('');
  PARTS.forEach((p, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.onclick = () => pick(i); li.append(b); $('#partlist').append(li); });
  $$('.roll').forEach((r) => { const t = r.textContent; r.textContent = ''; roll(r, t, true); $$('.l', r).forEach((l, i) => l.style.setProperty('--i', i)); });
  $$('.btn').forEach((b) => { physical(b); b.addEventListener('pointerenter', (e) => flood(b, e)); b.addEventListener('click', (e) => { flood(b, e); sparks(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2); }); });
  document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'), t = e.target.closest('[data-to]'); if (g) post({ vajra: 'go', page: g.dataset.go }); if (e.target.closest('[data-menu]')) post({ vajra: 'menu' }); if (t) { const y = $('#' + t.dataset.to).offsetTop + (t.dataset.to === 'fleet' ? 0 : innerHeight * 0.95); lenis ? lenis.scrollTo(y, { duration: t.dataset.to === 'fleet' ? 1.6 : 3.4, easing: (q) => (q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2) }) : scroller.scrollTo({ top: y }); } });
  reticle((t, b) => (b?.classList.contains('card') || b?.classList.contains('letter') ? 'Open' : zone === 'parts' && !b ? 'Drag to look around' : ''));
  // The film fills in behind everything until the 3D is running, and stays if it never starts.
  let t0 = performance.now(), fade = 1, opened = false; const open = () => { if (opened) return; opened = true; post({ vajra: 'ready', model: 'home' }); setTimeout(reveal, parent === window ? 0 : 2500); };
  const show = () => { const n = performance.now(), dt = (n - t0) / 1000; t0 = n; const to = live && !app.lost ? 1 - clamp((at.zoom - 0.88) / 0.12) : 1; fade = at.zoom < 0.88 ? 1 : fade + (to - fade) * (1 - Math.exp(-dt * 9)); const need = fade > 0.01 && !at.over; $('#word').style.opacity = fade > 0.99 ? 1 : fade.toFixed(3); $('#word').style.visibility = need ? '' : 'hidden'; settle(Math.min(dt, 0.05)); land.mx = mouse.x; land.my = mouse.y; land.play(need && !document.hidden); if (need) land.frame(dt); requestAnimationFrame(show); }; show();
  const frame = Promise.all([land.load((v) => step(0.1 + v * 0.45, 'Loading the films')), document.fonts.load('900 100px "Vajra Display"'), document.fonts.load('900 100px Archivo'), document.fonts.load('900 100px "Vajra Sums"', 'ρ')]).catch(() => {}); step(0.1, 'Loading the films');
  frame.then(() => {
    step(0.6, 'Starting 3D'); if (!reduced) { lenis = new Lenis({ wrapper: scroller, content: $('#flow'), lerp: 0.11 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    throttle(); story(); pick(0);
    setTimeout(() => {
      try { app = new Hangar($('#stage')); } catch (err) { console.error(err); app = null; open(); return; }
      step(0.7, 'Building the Tejas'); state.model = 'tejas'; state.spin = false; state.motion = true; app.load('tejas'); app.intro = 1; app.drive = direct; hooks.step = () => step(0.85, 'Drawing the first frame'); hooks.ready = () => { live = true; open(); };
      const see = () => { app.visible = !live || (!at.over && (zone !== 'hero' || at.zoom > 0.6)); requestAnimationFrame(see); }; see(); setTimeout(open, 3500);
    }, 30);
  });
  addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  let grab = null; $('#parts').addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && !e.target.closest('button')) grab = { x: e.clientX, from: turn.to }; }); addEventListener('pointermove', (e) => { if (grab) turn.to = grab.from + (e.clientX - grab.x) * 0.32; }); addEventListener('pointerup', () => { grab = null; });
  window.__home = { at, state, get zone() { return zone; }, get app() { return app; }, get lenis() { return lenis; } };
}
const size = () => { let h = innerHeight; try { h = parent.innerHeight; } catch { /* sandboxed */ } parent.postMessage({ isStreamlitMessage: true, type: 'streamlit:setFrameHeight', height: h }, '*'); };
addEventListener('message', (e) => { if (e.source !== parent) return; if (e.data?.type === 'streamlit:render') begin(e.data.args || {}); if (e.data?.vajra === 'show') reveal(); });
parent.postMessage({ isStreamlitMessage: true, type: 'streamlit:componentReady', apiVersion: 1 }, '*'); size(); addEventListener('resize', () => ScrollTrigger.refresh());
