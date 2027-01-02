// The 3D stage on each page: wires the engine to Streamlit and to the buttons over it.
import { Hangar, hooks, state } from './engine.js';
import { controls } from './controls.js';

const send = (type, data = {}) => window.parent.postMessage({ isStreamlitMessage: true, type, ...data }, '*');
const $ = (id) => document.getElementById(id);
let app = null;

const VERB = { jet: ['Hangar', 'Low pass'], rocket: ['Back to pad', 'Launch'], lander: ['Land', 'Hover'], capsule: ['Back to orbit', 'Re-entry'], satellite: ['', null], globe: ['', null] };
const send2 = (d) => { if (window.parent !== window) window.parent.postMessage(d, '*'); };
const ui = controls(state, { verbs: () => app?.m?.verbs || VERB[app?.m?.kind], press: () => { app.kick = 1; }, reset: () => app.frameModel(true) });
// The title and controls wait for the page curtain to lift.
let shown = false; function reveal() { if (shown) return; shown = true; app?.title.play(); document.body.classList.add('on'); }
hooks.ui = () => ui(); hooks.step = () => send2({ vajra: 'load', value: 0.8, label: 'Drawing the first frame' }); hooks.ready = () => { send2({ vajra: 'ready', model: state.model }); setTimeout(reveal, window.parent === window ? 0 : 2500); };
let lastGauge = ''; hooks.gauge = function (m, pow) {
  const on = state.hasMach && (m.kind === 'jet' || m.kind === 'missile') && pow > 0.34, v = (state.mach * pow).toFixed(2); $('gauge').classList.toggle('on', on);
  if (on && v !== lastGauge) { lastGauge = v; $('mach').textContent = v; $('needle').style.transform = `scaleX(${Math.min(1, pow)})`; }
};
function apply(a) {
  if (!app) { if (failed) { still(a.model); $('title').textContent = a.title || ''; $('sub').textContent = ''; } return; }
  if (a.model && a.model !== state.model) { send2({ vajra: 'load', value: 0.55, label: 'Building the model' }); state.model = a.model; state.motion = !!a.motion; shown = false; document.body.classList.remove('on'); app.title.t = -1; app.speed = 0; app.pow = 0; app.load(a.model); app.title.set(a.word || ''); }
  $('title').textContent = a.title || ''; $('sub').textContent = a.subtitle || '';
  if (a.sats) { state.sats = a.sats; app.m?.sats?.(a.sats); }
  state.hasMach = typeof a.mach === 'number'; if (state.hasMach) state.mach = a.mach;
  ui();
}
// Fill most of the visitor's screen. Width changes only, so a phone's address bar cannot make it jump.
function fit() { let h = 680; try { h = window.parent === window ? innerHeight : window.parent.innerHeight * 0.94; } catch { /* sandboxed */ } hooks.HEIGHT = Math.round(Math.max(540, Math.min(1100, h))); send('streamlit:setFrameHeight', { height: hooks.HEIGHT }); }
// Without 3D the page still gets a picture of the machine, and a note that says what really happened.
const NOTE = { off: 'This browser has 3D graphics (WebGL) turned off, so here is a still picture. In Chrome, switch on “Use graphics acceleration” under Settings, System, then restart it.', error: 'The 3D view hit an error, so here is a still picture. Reloading the page may fix it.', lost: 'The graphics driver restarted. The 3D view will come back by itself, or reload the page.' };
let failed = false; function fail(why) { failed = why !== 'lost'; $('fail').textContent = NOTE[why]; $('fail').hidden = false; }
function still(model) { $('stage').style.cssText += `;background:url(menu/${model}.webp) 50% 45%/cover`; }
hooks.lost = (on) => { if (on) { fail('lost'); still(state.model); } else { $('fail').hidden = true; $('stage').style.backgroundImage = ''; } };
function start() {
  send('streamlit:componentReady', { apiVersion: 1 }); fit(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; fit(); } });
  send2({ vajra: 'load', value: 0.3, label: 'Starting 3D' });
  try { app = new Hangar($('stage')); } catch (err) { fail(/webgl/i.test(err?.message) ? 'off' : 'error'); $('bar').hidden = true; document.body.classList.add('on'); send2({ vajra: 'ready' }); console.error(err); return; }
  const q = new URLSearchParams(location.search); if (q.get('model')) apply({ model: q.get('model'), mach: +(q.get('mach') || 0.8), motion: q.get('motion') === '1', title: q.get('model'), word: q.get('word') ?? q.get('model').toUpperCase() });
}
window.addEventListener('message', (e) => { if (e.source !== window.parent) return; if (e.data?.type === 'streamlit:render') apply(e.data.args || {}); if (e.data?.vajra === 'show') reveal(); });
window.__hangar = () => app;
start();
