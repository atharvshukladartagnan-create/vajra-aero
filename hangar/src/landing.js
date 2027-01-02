// The opening screen: five giant letters, each a window on a film of a different machine.
// Letters stretch under the pointer, and scrolling flies through the J until its film fills the screen.
import { reduced } from './engine.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const LETTERS = [
  { c: 'V', film: 'vikram', name: 'Vikram lander', page: 'Chandrayaan 3' }, { c: 'A', film: 'akash', name: 'Akash missile', page: 'Akash Missile' }, { c: 'J', film: 'tejas', name: 'Tejas fighter', page: 'HAL Tejas Mk1A' },
  { c: 'R', film: 'reentry', name: 'Re-entry capsule', page: 'Gaganyaan Re-entry' }, { c: 'A', film: 'agnibaan', name: 'Agnibaan rocket', page: 'Agnikul Cosmos — Agnibaan' },
];
// Archivo Black outlines at its narrowest and widest settings; anything between is a blend of the two.
const GLYPH = {"V":{"w":[490,938],"d":[["M",[117,0],[343,0]],["L",[0,688],[8,688]],["L",[193,688],[282,688]],["L",[232,337],[408,399]],["Q",[234,319,238,269,242,220,243,201],[415,384,437,327,461,264,470,238]],["L",[252,201],[477,238]],["Q",[254,220,257,269,261,319,263,337],[485,261,507,321,530,379,539,399]],["L",[302,688],[667,688]],["L",[490,688],[930,688]],["L",[373,0],[595,0]],["Z",[],[]]]},"A":{"w":[530,954],"d":[["M",[0,0],[8,0]],["L",[137,688],[341,688]],["L",[393,688],[613,688]],["L",[530,0],[946,0]],["L",[337,0],[681,0]],["L",[323,101],[640,91]],["L",[201,101],[303,91]],["L",[188,0],[263,0]],["Z",[],[]],["M",[222,253],[378,262]],["L",[303,253],[565,262]],["L",[282,407],[517,378]],["Q",[281,416,278,446,274,483,269,520,267,535],[514,386,504,413,492,447,481,481,476,495]],["L",[258,535],[469,495]],["Q",[256,516,251,469,246,424,243,407],[463,478,447,434,432,392,426,378]],["Z",[],[]]]},"J":{"w":[453,764],"d":[["M",[208,-12],[358,-12]],["Q",[149,-12,57,27,5,116,5,190],[250,-12,100,42,22,159,22,251]],["L",[5,242],[22,267]],["L",[182,242],[255,267]],["L",[182,200],[255,248]],["Q",[182,175,192,145,211,145],[255,200,303,159,349,159]],["Q",[231,145,241,175,241,200],[402,159,451,208,451,266]],["L",[241,688],[451,688]],["L",[424,688],[699,688]],["L",[424,191],[699,273]],["Q",[424,117,366,27,268,-12,208,-12],[699,173,617,47,465,-12,358,-12]],["Z",[],[]]]},"R":{"w":[509,943],"d":[["M",[40,0],[74,0]],["L",[40,688],[74,688]],["L",[289,688],[670,688]],["Q",[366,688,452,632,487,536,487,477],[747,688,850,624,902,520,902,460]],["Q",[487,423,465,328,431,293],[902,391,841,284,782,252]],["L",[507,0],[918,0]],["L",[318,0],[639,0]],["L",[271,231],[535,215]],["L",[223,231],[321,215]],["L",[223,0],[321,0]],["Z",[],[]],["M",[223,376],[321,386]],["L",[265,376],[583,386]],["Q",[289,376,304,427,304,459],[611,386,649,421,649,452]],["Q",[304,481,297,516,281,538,265,538],[649,473,631,502,602,517,583,517]],["L",[223,538],[321,517]],["Z",[],[]]]}};
const CAP = 0.686, GAP = 0.022, J = 2, adv = (c, w) => mix(GLYPH[c].w[0], GLYPH[c].w[1], w) / 1000, gain = (c) => (GLYPH[c].w[1] - GLYPH[c].w[0]) / 1000;
// Draw a letter with its left edge at x and its foot at y. TrueType curves leave out the points halfway between handles.
function outline(c, w, x, y, sx, sy) {
  const p = new Path2D(), X = (v) => x + v * sx / 1000, Y = (v) => y - v * sy / 1000;
  for (const [op, a, b] of GLYPH[c].d) {
    const v = a.map((n, i) => mix(n, b[i], w)); if (op === 'M') p.moveTo(X(v[0]), Y(v[1])); else if (op === 'L') p.lineTo(X(v[0]), Y(v[1])); else if (op === 'Z') p.closePath();
    else for (let i = 0; i < v.length - 2; i += 2) { const last = i === v.length - 4, ex = last ? v[i + 2] : (v[i] + v[i + 2]) / 2, ey = last ? v[i + 3] : (v[i + 1] + v[i + 3]) / 2; p.quadraticCurveTo(X(v[i]), Y(v[i + 1]), X(ex), Y(ey)); }
  } return p;
}

export class Landing {
  constructor(canvas, box) {
    this.cv = canvas; this.g = canvas.getContext('2d'); this.p = 0; this.on = false; this.hover = -1; this.auto = J; this.idle = 0; this.t = 0; this.mx = 0; this.my = 0; this.zx = 0; this.zy = 0;
    this.L = LETTERS.map((l) => ({ ...l, w: 0, vw: 0, h: 0.001, vh: 0, press: 0 }));
    box.innerHTML = this.L.map((l) => `<button type="button" class="letter" data-go="${l.page}"><span>${l.name}</span></button>`).join('');
    this.L.forEach((l, i) => { const b = l.b = box.children[i]; b.onpointerenter = (e) => { if (e.pointerType !== 'touch') this.hover = i; }; b.onpointerleave = () => { if (this.hover === i) this.hover = -1; l.press = 0; }; b.onfocus = () => { if (b.matches(':focus-visible')) this.hover = i; }; b.onblur = () => { this.hover = -1; }; b.onpointerdown = () => { l.press = 1; this.hover = i; }; b.onpointerup = () => { l.press = 0; l.vh += 5; }; });
    addEventListener('resize', () => this.measure()); this.measure();
  }
  // Stills first, then the films. `tell` hears how much has really arrived.
  async load(tell) {
    let n = 0; const tick = () => tell(++n / (this.L.length * 2)), type = document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    const films = this.L.map(async (l) => {
      if (reduced) { tick(); return; }
      // Fetched whole, because Safari will not play a film from a server that cannot send parts of it.
      try { const r = await fetch(`film/${l.film}.${type}`); if (!r.ok) throw new Error(r.status); const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: URL.createObjectURL(await r.blob()) }); v.setAttribute('playsinline', ''); await v.play(); l.v = v; } catch { /* the still stays */ } tick();
    });
    await Promise.all(this.L.map((l) => new Promise((r) => { const im = new Image(); im.onload = () => { l.im = im; r(); }; im.onerror = r; im.src = `film/${l.film}.webp`; }).then(tick)));
    return Promise.race([Promise.all(films), new Promise((r) => setTimeout(r, 4000))]);
  }
  play(on) { if (on === this.playing) return; this.playing = on; for (const l of this.L) if (l.v) on ? l.v.play().catch(() => {}) : l.v.pause(); }
  measure() {
    const W = this.W = innerWidth, H = this.H = innerHeight, d = this.d = Math.min(devicePixelRatio || 1, 2); this.cv.width = W * d; this.cv.height = H * d; this.pad = clamp(W * 0.03, 18, 48);
    const slim = W < 760 && H > W, rows = slim ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]], room = W - this.pad * 2, top = slim ? 92 : clamp(H * 0.125, 74, 120), low = slim ? 250 : clamp(H * 0.31, 190, 290), line = slim ? 34 : 0;
    const tall = (H - top - low - line * (rows.length - 1)) / rows.length; this.rows = rows.map((r, k) => {
      const narrow = r.reduce((n, i) => n + adv(this.L[i].c, 0.1), GAP * (r.length - 1)), em = Math.min(room / narrow, tall / CAP), rest = r.reduce((n, i) => n + adv(this.L[i].c, 0), GAP * (r.length - 1)), more = r.reduce((n, i) => n + gain(this.L[i].c), 0), w = Math.min(1.25, (room / em - rest) / more);
      const wide = rest + more * w; return { ids: r, em, w, sx: Math.min(1.35, room / em / wide), cap: clamp(tall, em * CAP, em * CAP * (slim ? 1.3 : 1.42)), y: 0, k };
    });
    let y = top; for (const r of this.rows) { y += r.cap; r.y = y; y += line; } const spare = H - low - (y - line); if (!slim && spare > 0) for (const r of this.rows) r.y += spare * 0.5;
    for (const r of this.rows) { let x = this.pad; const u = r.em * r.sx, all = r.ids.reduce((n, i) => n + adv(this.L[i].c, r.w), GAP * (r.ids.length - 1)) * u; x = (W - all) / 2; for (const i of r.ids) { const l = this.L[i], aw = adv(l.c, r.w) * u, g = GAP * u / 2; l.home = x + aw / 2; l.b.style.cssText = `left:${(x - g).toFixed(1)}px;width:${(aw + g * 2).toFixed(1)}px;top:${(r.y - r.cap).toFixed(1)}px;height:${r.cap.toFixed(1)}px`; x += aw + g * 2; } }
    if (!this.on) for (const r of this.rows) for (const i of r.ids) this.L[i].w = r.w;
  }
  frame(dt) {
    dt = Math.min(dt, 0.05); this.t += dt; const g = this.g, { W, H, d, p } = this;
    // Left alone, the letters take turns to open up.
    if (this.hover >= 0) { this.idle = -1.4; this.auto = this.hover; } else if (this.on && !reduced) { this.idle += dt; if (this.idle > 2.6) { this.idle = 0; this.auto = (this.auto + 1) % 5; } }
    const act = p > 0.02 ? J : this.hover >= 0 ? this.hover : reduced ? -1 : this.auto;
    for (const r of this.rows) for (const i of r.ids) {
      const l = this.L[i], open = r.ids.includes(act), push = (act === this.hover ? 0.7 : 0.48) * (r.ids.length < 3 ? 0.5 : 1), rest = r.ids.reduce((n, k) => n + (k === act ? 0 : gain(this.L[k].c)), 0), want = !open ? r.w : i === act ? r.w + push : r.w - push * gain(this.L[act].c) / rest;
      const up = this.on ? (l.press ? 0.9 : 1) : 0.001;
      if (reduced) { l.w = want; l.h = this.on ? 1 : 0.001; continue; }
      const late = this.on && this.t - this.t0 < i * 0.07; for (let s = 0; s < 4; s++) { const q = dt / 4; l.vw += ((want - l.w) * 120 - l.vw * 13) * q; l.w += l.vw * q; if (!late) { l.vh += ((up - l.h) * 150 - l.vh * 15) * q; l.h += l.vh * q; } }
    }
    this.zx += (this.mx - this.zx) * (1 - Math.exp(-dt * 5)); this.zy += (this.my - this.zy) * (1 - Math.exp(-dt * 5));
    const jr = this.rows.find((r) => r.ids.includes(J)), e = clamp(p / 0.86), k = e * e * (3 - 2 * e); let fx = W / 2, fy = H / 2, s = 1, sx0 = 0;
    for (const r of this.rows) { const used = r.ids.reduce((n, i) => n + adv(this.L[i].c, this.L[i].w), GAP * (r.ids.length - 1)) * r.em * r.sx; let x = (W - used) / 2; for (const i of r.ids) { const l = this.L[i]; l.x = x; l.aw = adv(l.c, l.w) * r.em * r.sx; l.r = r; x += l.aw + GAP * r.em * r.sx; } }
    { // Aim at the middle of the J's stem, its widest solid part.
      const l = this.L[J], tops = []; for (const [, a, b] of GLYPH.J.d) for (let i = 0; i < a.length; i += 2) if (a[i + 1] > 680) tops.push(mix(a[i], b[i], l.w)); const a = Math.min(...tops), b = Math.max(...tops), u = jr.em * jr.sx / 1000; fx = l.x + (a + b) / 2 * u; fy = jr.y - jr.cap * 0.6; sx0 = (b - a) * u; s = Math.exp(Math.log(Math.max(W / sx0, H / (jr.cap * 0.66)) * 1.25) * k); }
    const mx = mix(fx, W / 2, k), my = mix(fy, H / 2, k), PX = (x) => mx + (x - fx) * s, PY = (y) => my + (y - fy) * s;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#f6f1e7'; g.fillRect(0, 0, W, H);
    for (const l of this.L) {
      const r = l.r, hh = r.cap, x0 = Math.max(0, PX(l.x)), x1 = Math.min(W, PX(l.x + l.aw)), y0 = Math.max(0, PY(r.y - hh * Math.max(1, l.h))), y1 = Math.min(H, PY(r.y)); if (x1 <= x0 || y1 <= y0 || l.h < 0.01) continue;
      const src = l.v && l.v.readyState >= 2 ? l.v : l.im; if (!src) continue; g.save(); if (k < 1 || l.c !== 'J') g.clip(outline(l.c, l.w, PX(l.x), PY(r.y), r.em * r.sx * s, hh / CAP * s * l.h));
      const vw = src.videoWidth || src.naturalWidth, vh = src.videoHeight || src.naturalHeight, bw = x1 - x0, bh = y1 - y0, m = Math.max(bw / vw, bh / vh) * mix(1.07, 1, k), ox = this.zx * (vw * m - bw) * -0.3, oy = this.zy * (vh * m - bh) * -0.3;
      g.drawImage(src, x0 + (bw - vw * m) / 2 + clamp(ox, -(vw * m - bw) / 2, (vw * m - bw) / 2), y0 + (bh - vh * m) / 2 + clamp(oy, -(vh * m - bh) / 2, (vh * m - bh) / 2), vw * m, vh * m); g.restore();
    }
    // The press areas stay where the letters rest, so a stretching letter never slides under the pointer. Only the names follow.
    for (const l of this.L) { l.b.firstElementChild.style.translate = `${(l.x + l.aw / 2 - l.home).toFixed(1)}px`; l.b.classList.toggle('hot', this.L[act] === l && this.on); }
  }
  enter() { this.on = true; this.t0 = this.t; }
}
