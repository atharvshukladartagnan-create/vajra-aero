// The buttons over the 3D stage and everything that happens when they are pressed.
const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.16,1,.3,1)', SWING = 'cubic-bezier(.65,.05,0,1)';

// Letters roll through a clipped line: the old word leaves upward, the new one follows.
export function roll(el, text, now = false) {
  if (el.dataset.text === text) return; el.dataset.text = text; el.setAttribute('aria-label', text);
  const old = el.querySelector('.w:last-child'), w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
  [...text].forEach((c) => { const s = document.createElement('span'); s.className = 'l'; s.textContent = c === ' ' ? '\u00a0' : c; s.dataset.c = s.textContent; w.append(s); });
  el.querySelectorAll('.w').forEach((e) => e !== old && e.remove()); el.append(w);
  if (!old || now || calm) { old?.remove(); return; }
  const from = el.offsetWidth; old.style.position = 'absolute'; const to = w.offsetWidth; el.animate([{ width: old.offsetWidth + 'px' }, { width: to + 'px' }], { duration: 520, easing: SWING }); void from;
  [...old.children].forEach((s, i) => s.animate([{ transform: 'none' }, { transform: 'translateY(-115%) rotate(-8deg)' }], { duration: 420, delay: i * 18, easing: SWING, fill: 'forwards' }));
  [...w.children].forEach((s, i) => s.animate([{ transform: 'translateY(115%) rotate(8deg)' }, { transform: 'none' }], { duration: 620, delay: 90 + i * 22, easing: OUT, fill: 'backwards' }));
  setTimeout(() => old.remove(), 900);
}
function sparks(x, y) {
  if (calm) return; const box = $('fx');
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i'), a = -Math.PI * (0.04 + 0.92 * Math.random()), d = 70 + Math.random() * 230, w = 10 + Math.random() * 34; s.className = 'spark'; s.style.cssText = `left:${x}px;top:${y}px;width:${w}px`; box.append(s);
    const r = `rotate(${a}rad)`; s.animate([{ transform: `${r} translateX(10px) scaleX(.3)`, opacity: 1 }, { transform: `${r} translateX(${d}px) scaleX(1)`, opacity: 1, offset: 0.45 }, { transform: `${r} translateX(${d * 1.25}px) scaleX(0)`, opacity: 0 }], { duration: 520 + Math.random() * 420, easing: OUT }).onfinish = () => s.remove();
  }
  const r = document.createElement('i'); r.className = 'ring'; r.style.cssText = `left:${x}px;top:${y}px`; box.append(r);
  r.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 0.9 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 900, easing: OUT }).onfinish = () => r.remove();
}
const at = (el, e) => { const b = el.getBoundingClientRect(), key = !e.clientX && !e.clientY; return [key ? b.left + b.width / 2 : e.clientX, key ? b.top + b.height / 2 : e.clientY, b]; };
function squash(el) { if (!calm) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.9,.84)', offset: 0.16 }, { transform: 'scale(1.06,1.1)', offset: 0.42 }, { transform: 'scale(.985,.97)', offset: 0.68 }, { transform: 'scale(1)' }], { duration: 620, easing: 'ease-out' }); }
// Colour floods the button from the exact point that was touched.
function flood(el, e) { const [x, y, b] = at(el, e), k = el.querySelector('.ink'); k.style.left = x - b.left + 'px'; k.style.top = y - b.top + 'px'; }

export function controls(state, api) {
  const go = $('go'), word = go.querySelector('.roll'); let model = null;
  const ui = () => {
    const v = api.verbs(); if (!v) return; go.hidden = !v[1]; const fresh = model !== state.model; model = state.model;
    if (v[1]) roll(word, state.motion ? v[0] : v[1], fresh); go.classList.toggle('live', state.motion);
    for (const k of ['spin', 'blur', 'mirror']) $(k).setAttribute('aria-pressed', state[k]);
  };
  go.onclick = (e) => {
    const [x, y] = at(go, e); state.motion = !state.motion; flood(go, e); squash(go); ui();
    if (state.motion) { api.press(); sparks(x, y); if (!calm) { document.body.classList.remove('hit'); void document.body.offsetWidth; document.body.classList.add('hit'); } }
  };
  for (const k of ['spin', 'blur', 'mirror']) $(k).onclick = (e) => { flood($(k), e); squash($(k)); state[k] = !state[k]; ui(); };
  $('reset').onclick = (e) => { flood($('reset'), e); squash($('reset')); $('reset').classList.remove('tap'); void $('reset').offsetWidth; $('reset').classList.add('tap'); api.reset(); };
  for (const k of ['spin', 'blur', 'mirror', 'reset']) { const r = $(k).querySelector('.roll'), t = r.textContent; r.textContent = ''; roll(r, t, true); $(k).addEventListener('pointerenter', (e) => flood($(k), e)); }
  return ui;
}
