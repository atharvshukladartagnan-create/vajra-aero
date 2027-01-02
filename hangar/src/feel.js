// Shared touch-and-feel: spring-driven buttons and the targeting cursor.
// Used by the 3D stage (inside its frame) and by the page shell (outside it).
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Damped spring, stepped at a fixed rate so it feels the same on every screen.
class Spring {
  constructor(k, c, x = 0) { this.k = k; this.c = c; this.x = this.to = x; this.v = 0; }
  step(dt) { const n = Math.ceil(dt / 0.004), h = dt / n; for (let i = 0; i < n; i++) { this.v += ((this.to - this.x) * this.k - this.v * this.c) * h; this.x += this.v * h; } }
  get still() { return Math.abs(this.to - this.x) < 0.002 && Math.abs(this.v) < 0.02; }
}
const live = new Set(); let last = 0, raf = 0;
function tick(now) { const dt = clamp((now - last) / 1000, 0.001, 0.04); last = now; for (const o of live) if (o.step(dt) === false) live.delete(o); raf = live.size ? requestAnimationFrame(tick) : 0; }
function wake(o) { live.add(o); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }

// Buttons lean toward the pointer, tilt, compress under a press and overshoot on release.
export function physical(el, { pull = 0.28, reach = 14, tilt = 7 } = {}) {
  if (el.dataset.feel) return; el.dataset.feel = '1'; if (calm) return;
  const x = new Spring(210, 15), y = new Spring(210, 15), p = new Spring(620, 17), hot = { x: 0, y: 0 };
  const o = { step(dt) {
    x.step(dt); y.step(dt); p.step(dt); const s = clamp(Math.hypot(x.v, y.v) / 2600, 0, 0.12), a = Math.atan2(y.v, x.v);
    el.style.translate = `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px`;
    // Squash sideways as it is pressed, stretch along the direction it is travelling.
    el.style.scale = `${(1 - p.x * 0.05 + s * Math.abs(Math.cos(a))).toFixed(4)} ${(1 - p.x * 0.13 + s * Math.abs(Math.sin(a))).toFixed(4)}`;
    el.style.rotate = `${clamp(x.x * 0.09 + x.v * 0.004, -4, 4).toFixed(2)}deg`;
    const r = el.querySelector(':scope > .roll, :scope > .vj-roll'); if (r) r.style.translate = `${(x.x * 0.35).toFixed(2)}px ${(y.x * 0.35).toFixed(2)}px`;
    if (x.still && y.still && p.still) { if (!x.to && !y.to && !p.to) el.style.translate = el.style.scale = el.style.rotate = ''; return false; } return true;
  } };
  const box = () => { const b = el.getBoundingClientRect(); return { cx: b.left + b.width / 2 - x.x, cy: b.top + b.height / 2 - y.x, w: b.width, h: b.height, l: b.left, t: b.top }; };
  if (fine) {
    el.addEventListener('pointermove', (e) => { const b = box(); x.to = clamp((e.clientX - b.cx) * pull, -reach, reach); y.to = clamp((e.clientY - b.cy) * pull, -reach, reach); el.style.setProperty('--hx', e.clientX - b.l + 'px'); el.style.setProperty('--hy', e.clientY - b.t + 'px'); wake(o); });
    el.addEventListener('pointerleave', () => { x.to = y.to = 0; p.to = 0; wake(o); });
  }
  el.addEventListener('pointerdown', (e) => { const b = box(); p.to = 1; p.v += 16; hot.x = e.clientX - b.cx; hot.y = e.clientY - b.cy; wake(o); });
  const up = () => { if (!p.to) return; p.to = 0; p.v -= 22; x.v -= hot.x * 2.2; y.v -= hot.y * 2.2; wake(o); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}

// A targeting reticle: a dot locked to the pointer, and four brackets that trail it, stretch
// with speed, lock on to whatever can be pressed, and name what pressing it does.
export function reticle(label) {
  if (!fine || calm || document.getElementById('aim')) return;
  const css = document.createElement('style');
  css.textContent = `.aim,.aim *{cursor:none!important}#aim{position:fixed;inset:0;z-index:2147483000;pointer-events:none;--c:#fff;opacity:0;transition:opacity .2s}#aim.ink{--c:#0a0b0d}.aim #aim.on{opacity:1}
#aim b{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:var(--c)}
#aim div{position:absolute;left:0;top:0}#aim i{position:absolute;width:9px;height:9px;border:2px solid var(--c);transition:width .25s,height .25s,border-color .2s}
#aim i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#aim i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}#aim i:nth-child(3){right:0;bottom:0;border-left:0;border-top:0}#aim i:nth-child(4){left:0;bottom:0;border-right:0;border-top:0}
#aim.lock i{width:14px;height:14px}#aim span{position:absolute;left:0;top:0;font:700 13px/1 Archivo,sans-serif;color:var(--c);white-space:nowrap;opacity:0;transition:opacity .2s}#aim.say span{opacity:1}`;
  // Dark on light or saffron surfaces, white on everything else.
  const bright = (t) => { for (let e = t; e && e.nodeType === 1; e = e.parentElement) { if (e.tagName === 'CANVAS') return false; if (e.classList.contains('live') || e.getAttribute('aria-pressed') === 'true') return true; const c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g); if (c && (c[3] === undefined || +c[3] > 0.5)) return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 > 120; } return false; };
  let under = null; const box = document.createElement('div'); box.id = 'aim'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = '<b></b><div><i></i><i></i><i></i><i></i></div><span></span>';
  document.head.append(css); document.body.append(box);
  const [dot, frame, text] = box.children, S = (v) => new Spring(380, 30, v), x = S(0), y = S(0), w = new Spring(420, 24, 34), h = new Spring(420, 24, 34), press = new Spring(700, 20);
  let mx = 0, my = 0, aim = null, seen = false;
  const o = { step(dt) {
    let tx = mx, ty = my, tw = 34, th = 34;
    if (aim) { if (!aim.isConnected) aim = null; else { const b = aim.getBoundingClientRect(); if (b.width < 520 && b.height < 130) { tx = b.left + b.width / 2 + (mx - b.left - b.width / 2) * 0.06; ty = b.top + b.height / 2 + (my - b.top - b.height / 2) * 0.06; tw = b.width + 16; th = b.height + 16; } } }
    x.to = tx; y.to = ty; w.to = tw; h.to = th; for (const s of [x, y, w, h, press]) s.step(dt);
    const sp = Math.hypot(x.v, y.v), st = aim ? 0 : clamp(sp / 3800, 0, 0.55), a = Math.atan2(y.v, x.v), k = 1 - press.x * 0.22;
    dot.style.transform = `translate(${mx}px,${my}px) scale(${1 + press.x * 1.6})`;
    frame.style.width = Math.max(8, w.x) + 'px'; frame.style.height = Math.max(8, h.x) + 'px';
    frame.style.transform = `translate(${x.x}px,${y.x}px) translate(-50%,-50%) rotate(${st > 0.02 ? a : 0}rad) scale(${k * (1 + st)},${k * (1 - st * 0.55)})`;
    frame.style.filter = st > 0.2 ? `blur(${(st * 2.2).toFixed(1)}px)` : '';
    text.style.transform = `translate(${mx + 26}px,${my + 24}px)`;
    return !(x.still && y.still && w.still && h.still && press.still && !aim);
  } };
  const SEL = 'button,a[href],summary,[role="option"],[data-testid="stSelectbox"] [data-baseweb="select"],[data-testid="stSlider"] [data-rac]:has(>div>input)';
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; if (!seen) { seen = true; x.x = mx; y.x = my; document.documentElement.classList.add('aim'); }
    if (e.target !== under) { under = e.target; box.classList.toggle('ink', bright(under)); }
    box.classList.add('on'); aim = e.target.closest?.(SEL) || null; box.classList.toggle('lock', !!aim);
    const say = label?.(e.target, aim) || ''; if (say) text.textContent = say; box.classList.toggle('say', !!say); wake(o);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => box.classList.remove('on')); addEventListener('blur', () => box.classList.remove('on'));
  // Over an embedded frame the page gets no pointer events; the frame draws its own reticle.
  document.addEventListener('pointerover', (e) => { if (e.target.tagName === 'IFRAME') box.classList.remove('on'); });
  addEventListener('pointerdown', () => { press.to = 1; press.v += 12; wake(o); }); addEventListener('pointerup', () => { press.to = 0; press.v -= 14; wake(o); });
}
