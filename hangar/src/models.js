import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { loft, surface, lathe, ogive } from './geometry.js';
import { panelMaps, clearCoat, metal, matte, glass, goldFoil, solarCells, roundel, flag, lettering, decalMaterial } from './materials.js';

const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const box = (x, y, z, r = 0.02) => new RoundedBoxGeometry(x, y, z, 3, Math.min(r, x / 2.1, y / 2.1, z / 2.1));
const cyl = (r1, r2, h, s = 40) => new THREE.CylinderGeometry(r1, r2, h, s);

function decal(target, map, pos, normal, size, spin = 0) {
  target.updateMatrixWorld(true);
  const m = new THREE.Object3D(); m.position.copy(pos); m.lookAt(pos.clone().add(normal)); m.rotateZ(spin);
  const g = new DecalGeometry(target, pos, m.rotation, size);
  const d = new THREE.Mesh(g, decalMaterial(map)); d.receiveShadow = true; d.renderOrder = 2;
  return d;
}

// Convergent divergent nozzle with separate overlapping petals.
function nozzle(r, len, petals = 18) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: 0x6f6a66, metalness: 1, roughness: 0.36, side: THREE.DoubleSide });
  const hot = new THREE.MeshPhysicalMaterial({ color: 0x8a6a55, metalness: 1, roughness: 0.42, side: THREE.DoubleSide });
  for (let i = 0; i < petals; i++) {
    const a = i / petals * Math.PI * 2, w = Math.PI * 2 / petals * 1.16;
    const pg = new THREE.CylinderGeometry(r * 0.78, r, len, 4, 6, true, a, w);
    const p = mesh(pg, i % 2 ? m : hot); p.rotation.z = Math.PI / 2; p.scale.setScalar(i % 2 ? 1 : 0.982); p.rotation.y = 0; g.add(p);
  }
  const ring = mesh(new THREE.TorusGeometry(r * 1.0, 0.03, 12, 64), metal(0x3a3d42, 0.35), len / 2, 0, 0); ring.rotation.y = Math.PI / 2; g.add(ring);
  const inner = mesh(new THREE.CylinderGeometry(r * 0.6, r * 0.93, len * 1.1, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x1b1512, side: THREE.BackSide, roughness: 0.8 }), 0.05, 0, 0);
  inner.rotation.z = Math.PI / 2; g.add(inner);
  const core = new THREE.Mesh(new THREE.CircleGeometry(r * 0.62, 40), new THREE.MeshBasicMaterial({ color: 0x140a06 }));
  core.position.x = len * 0.45; core.rotation.y = -Math.PI / 2; g.add(core);
  g.userData.core = core;
  return g;
}

function gear(x, z, y, h, r, twin) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const steel = metal(0xc9ced6, 0.22), rubber = matte(0x15161a, { roughness: 0.9 });
  g.add(mesh(cyl(0.055, 0.055, h * 0.6), matte(0xe8ebef, { roughness: 0.4 }), 0, -h * 0.25, 0));
  g.add(mesh(cyl(0.035, 0.035, h * 0.9), steel, 0, -h * 0.5, 0));
  const drag = mesh(cyl(0.022, 0.022, h * 0.75), steel, 0.17, -h * 0.35, 0); drag.rotation.z = -0.5; g.add(drag);
  for (const s of twin ? [-0.11, 0.11] : [0]) {
    const w = mesh(new THREE.TorusGeometry(r * 0.7, r * 0.31, 20, 48), rubber, 0, -h + r, s); g.add(w);
    const hub = mesh(cyl(r * 0.52, r * 0.52, r * 0.42, 32), metal(0xa9b0ba, 0.3), 0, -h + r, s); hub.rotation.x = Math.PI / 2; g.add(hub);
  }
  const door = mesh(box(0.5, h * 0.42, 0.018), matte(0xdfe3e8, { roughness: 0.4 }), 0.02, -h * 0.16, z === 0 ? 0.2 : Math.sign(z) * 0.18); g.add(door);
  return g;
}

function pilotAndCockpit(x, y, scale = 1) {
  const g = new THREE.Group(); g.position.set(x, y, 0); g.scale.setScalar(scale);
  const dark = matte(0x14171c);
  const seat = mesh(box(0.16, 0.7, 0.42, 0.04), dark, -0.32, 0.1, 0); seat.rotation.z = 0.24; g.add(seat);
  g.add(mesh(new THREE.SphereGeometry(0.135, 28, 20), new THREE.MeshPhysicalMaterial({ color: 0xe9ecef, clearcoat: 1, roughness: 0.35 }), -0.14, 0.4, 0));
  g.add(mesh(new THREE.SphereGeometry(0.128, 28, 20, 0, Math.PI * 2, 0.6, 1.1), metal(0x18130a, 0.08), -0.115, 0.395, 0));
  g.add(mesh(box(0.26, 0.34, 0.4, 0.09), matte(0x4b5440), -0.16, 0.08, 0));
  const hud = mesh(box(0.02, 0.22, 0.2, 0.005), glass(0x1e3a2c), 0.52, 0.34, 0); hud.rotation.z = 0.5; g.add(hud);
  g.add(mesh(box(0.4, 0.2, 0.5, 0.05), dark, 0.55, 0.12, 0));
  return g;
}

export function tejas() {
  const G = new THREE.Group();
  const grey = 0x6f7f90, maps = panelMaps(11, { cols: 20, rows: 8 }), wmaps = panelMaps(23, { cols: 9, rows: 9 });
  const paint = clearCoat(grey, maps), wing = clearCoat(grey, wmaps), dark = clearCoat(0x343b45, {}, { roughness: 0.45 });
  const body = mesh(loft([
    [5.35, 0.0, 0.33, 0.34], [4.6, 0.03, 0.47, 0.5], [3.7, 0.06, 0.55, 0.62, 2.1], [2.7, 0.06, 0.6, 0.7, 2.2], [1.5, 0.03, 0.72, 0.74, 2.5],
    [0.2, 0.0, 0.88, 0.74, 2.8], [-1.6, 0.0, 0.92, 0.74, 2.7], [-3.4, 0.0, 0.8, 0.7, 2.4], [-4.8, 0.0, 0.63, 0.61, 2.1], [-5.7, 0.0, 0.54, 0.54, 2],
  ]), paint);
  G.add(body);
  G.add(mesh(loft([[6.62, -0.05, 0.012, 0.012], [6.45, -0.045, 0.07, 0.07], [6.1, -0.03, 0.17, 0.175], [5.7, -0.015, 0.265, 0.27], [5.365, 0, 0.332, 0.342]]), dark));
  const pitot = mesh(cyl(0.008, 0.02, 0.9), metal(0xd5dae0, 0.2), 7.0, -0.05, 0); pitot.rotation.z = -Math.PI / 2; G.add(pitot);
  // Canopy: glass, frame and cockpit interior
  G.add(pilotAndCockpit(3.55, 0.42));
  G.add(mesh(loft([[4.72, 0.42, 0.03, 0.03], [4.35, 0.5, 0.26, 0.22], [3.85, 0.56, 0.37, 0.42], [3.3, 0.56, 0.39, 0.5], [2.75, 0.55, 0.35, 0.42], [2.25, 0.53, 0.27, 0.3]], { cap: false }), glass()));
  const bow = mesh(new THREE.TorusGeometry(0.4, 0.028, 12, 48, Math.PI), dark, 3.92, 0.52, 0); bow.rotation.y = Math.PI / 2; bow.scale.set(0.95, 1.13, 1); G.add(bow);
  G.add(mesh(loft([[2.4, 0.5, 0.26, 0.3], [1.6, 0.48, 0.27, 0.34], [0.2, 0.44, 0.24, 0.34], [-1.6, 0.42, 0.18, 0.3], [-3.2, 0.4, 0.1, 0.22]]), paint));
  for (const s of [1, -1]) {
    // Bifurcated intake with a real lip, splitter gap and dark duct
    G.add(mesh(loft([[2.05, -0.13, 0.255, 0.43, 3.4, s * 0.92], [1.4, -0.12, 0.27, 0.45, 3.4, s * 0.93], [0.2, -0.1, 0.27, 0.46, 3.2, s * 0.86], [-1.4, -0.08, 0.2, 0.42, 2.8, s * 0.74], [-2.8, -0.05, 0.08, 0.3, 2.4, s * 0.62]], { cap: false }), paint));
    G.add(mesh(loft([[2.06, -0.13, 0.215, 0.39, 3.4, s * 0.92], [1.5, -0.12, 0.2, 0.36, 3.2, s * 0.9]], { smooth: false }), new THREE.MeshStandardMaterial({ color: 0x07090c, roughness: 0.9, side: THREE.DoubleSide })));
    const splitter = mesh(box(0.7, 0.78, 0.02, 0.008), dark, 2.05, -0.12, s * 0.655); G.add(splitter);
    // Compound delta wing: 50 deg inboard, 62.5 deg outboard sweep
    const W = [{ s: 0.62, le: 1.95, te: -4.92, t: 0.3, o: 0.1 }, { s: 1.95, le: 0.36, te: -4.84, t: 0.2, o: 0.07 }, { s: 3.95, le: -3.48, te: -4.7, t: 0.055, o: 0.01 }, { s: 4.1, le: -3.95, te: -4.69, t: 0.035, o: 0.01 }];
    const main = W.map(w => ({ ...w, te: w.te + 0.72 }));
    const wm = mesh(surface(main, { sign: s, n: 22 }), wing); G.add(wm);
    const ev = (a, b) => [a, b].map(([z, t]) => ({ s: z, le: -4.18 + (z - 0.6) * 0.045, te: -4.92 + (z - 0.6) * 0.065, t, o: 0.09 - z * 0.02 }));
    G.add(mesh(surface(ev([0.72, 0.11], [2.18, 0.075]), { sign: s }), wing), mesh(surface(ev([2.22, 0.075], [3.82, 0.045]), { sign: s }), wing));
    // Leading edge slat line as a separate strip, plus wingtip rail and pylons
    const rail = mesh(loft([[-3.1, 0, 0.02, 0.02], [-3.3, 0, 0.05, 0.05], [-4.7, 0, 0.05, 0.05], [-4.9, 0, 0.03, 0.03]]), dark, 0, 0.01, s * 4.13); G.add(rail);
    for (const [z, x] of [[1.75, -1.7], [2.75, -2.9]]) G.add(mesh(loft([[x + 1, -0.12, 0.012, 0.05], [x + 0.7, -0.13, 0.045, 0.14], [x - 0.7, -0.13, 0.045, 0.14], [x - 1, -0.1, 0.012, 0.06]]), paint, 0, 0.05, s * z));
    const tank = mesh(loft([[0.95, 0, 0.01, 0.01], [0.6, 0, 0.13, 0.13], [0, 0, 0.225, 0.225], [-1.6, 0, 0.225, 0.225], [-2.3, 0, 0.13, 0.13], [-2.75, 0, 0.01, 0.01]]), clearCoat(grey, {}), -0.9, -0.44, s * 1.75); G.add(tank);
    G.add(decal(wm, roundel(), new THREE.Vector3(-2.5, 0.16, s * 2.15), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.85, 0.85, 0.5)));
    // Airbrake seams, formation strip and nav light
    G.add(mesh(box(1.1, 0.02, 0.36, 0.008), paint, -3.35, 0.555, s * 0.38));
    const nav = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(s > 0 ? 0x18ff66 : 0xff2a1f).multiplyScalar(5) })); nav.position.set(-3.55, 0.05, s * 4.12); G.add(nav);
    G.add(mesh(box(0.16, 0.012, 0.5, 0.004), dark, 0.9, 0.62, s * 0.45));
  }
  const F = [{ s: 0.45, le: -1.35, te: -5.3, t: 0.24 }, { s: 0.95, le: -2.2, te: -5.42, t: 0.19 }, { s: 2.75, le: -4.35, te: -5.98, t: 0.09 }, { s: 2.86, le: -4.62, te: -6.02, t: 0.06 }];
  const fin = mesh(surface(F.map(f => ({ ...f, te: f.te + 0.62 })), { axis: 'y' }), wing); G.add(fin);
  G.add(mesh(surface([{ s: 0.98, le: -4.83, te: -5.43, t: 0.1 }, { s: 2.6, le: -5.32, te: -5.94, t: 0.05 }], { axis: 'y' }), wing));
  for (const s of [1, -1]) {
    G.add(decal(fin, flag(true), new THREE.Vector3(-4.1, 1.75, s * 0.06), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.7, 0.45, 0.4)));
    G.add(decal(body, roundel(), new THREE.Vector3(-3.7, 0.12, s * 0.75), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.5, 0.5, 0.5)));
    const t = lettering('TEJAS'); G.add(decal(body, t, new THREE.Vector3(3.55, -0.12, s * 0.58), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.95, 0.27, 0.5)));
  }
  const nz = nozzle(0.5, 0.95); nz.position.x = -6.12; G.add(nz);
  const legs = new THREE.Group(); legs.add(gear(3.0, 0, -0.55, 1.2, 0.24, true), gear(-1.75, 1.05, -0.45, 1.3, 0.33), gear(-1.75, -1.05, -0.45, 1.3, 0.33)); G.add(legs);
  return { group: G, legs, ground: 1.75, fly: 2.1, plumes: [{ x: -6.6, y: 0, z: 0, r: 0.42 }], core: [nz.userData.core], nose: 6.7, length: 13.2, kind: 'jet' };
}

export function amca() {
  const G = new THREE.Group(), c = 0x59626c;
  const paint = clearCoat(c, panelMaps(41, { cols: 13, rows: 6, tint: 0.09 }), { metalness: 0.45, roughness: 0.48, clearcoatRoughness: 0.09 });
  const wing = clearCoat(c, panelMaps(47, { cols: 7, rows: 7, tint: 0.09 }), { metalness: 0.45, roughness: 0.48, clearcoatRoughness: 0.09 });
  const dark = clearCoat(0x23282e, {});
  // Faceted, chined fuselage: squareness below 2 pulls the section into a diamond edge
  G.add(mesh(loft([
    [8.1, -0.08, 0.015, 0.01, 1.5], [7.4, -0.06, 0.28, 0.17, 1.45], [6.2, 0, 0.62, 0.4, 1.45], [4.9, 0.05, 0.88, 0.58, 1.5], [3.4, 0.05, 1.2, 0.7, 1.7], [1.8, 0.02, 1.62, 0.72, 2.3],
    [-0.6, 0, 1.75, 0.7, 2.8], [-3.2, 0, 1.6, 0.64, 2.9], [-5.6, 0, 1.38, 0.53, 2.9], [-6.7, 0, 1.22, 0.44, 2.9]], { steps: 10 }), paint));
  G.add(pilotAndCockpit(5.0, 0.5));
  G.add(mesh(loft([[6.5, 0.38, 0.03, 0.03], [6.0, 0.5, 0.29, 0.24], [5.3, 0.58, 0.42, 0.46], [4.6, 0.58, 0.43, 0.52], [3.8, 0.56, 0.36, 0.38], [3.1, 0.52, 0.2, 0.24]], { cap: false }), glass(0x2a1a06)));
  G.add(mesh(loft([[3.7, 0.5, 0.3, 0.3], [2.0, 0.46, 0.52, 0.42], [-1, 0.4, 0.62, 0.42], [-5, 0.2, 0.5, 0.36]]), paint));
  const plumes = [], core = [];
  for (const s of [1, -1]) {
    // Diverterless intake lip with serrated edge
    G.add(mesh(loft([[3.55, -0.12, 0.33, 0.42, 3.2, s * 1.34], [2.9, -0.12, 0.38, 0.47, 3.2, s * 1.4], [1.2, -0.08, 0.36, 0.5, 3, s * 1.4], [-1.6, -0.05, 0.2, 0.42, 2.6, s * 1.4]], { cap: false }), paint));
    G.add(mesh(loft([[3.56, -0.12, 0.285, 0.375, 3.2, s * 1.34], [2.9, -0.12, 0.25, 0.33, 3, s * 1.32]], { smooth: false }), new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.95, side: THREE.DoubleSide })));
    const W = [{ s: 1.35, le: 1.7, te: -4.2, t: 0.3 }, { s: 5.3, le: -2.25, te: -3.25, t: 0.05 }, { s: 5.55, le: -2.75, te: -3.2, t: 0.03 }];
    G.add(mesh(surface(W.map(w => ({ ...w, te: w.te + (w.le - w.te) * 0.2 })), { sign: s, n: 22 }), wing));
    G.add(mesh(surface([{ s: 1.5, le: -3.06, te: -4.17, t: 0.07 }, { s: 3.3, le: -3.0, te: -3.73, t: 0.05 }], { sign: s }), wing), mesh(surface([{ s: 3.34, le: -3.0, te: -3.72, t: 0.05 }, { s: 5.2, le: -2.98, te: -3.27, t: 0.03 }], { sign: s }), wing));
    G.add(mesh(surface([{ s: 1.35, le: -4.7, te: -7.35, t: 0.14 }, { s: 3.55, le: -6.9, te: -7.9, t: 0.04 }, { s: 3.7, le: -7.2, te: -7.85, t: 0.03 }], { sign: s }), wing));
    const f = new THREE.Group(); f.position.set(0, 0.42, s * 1.15); f.rotation.x = s * 0.46;
    f.add(mesh(surface([{ s: 0, le: -2.9, te: -6.0, t: 0.2 }, { s: 2.15, le: -4.9, te: -6.35, t: 0.06 }, { s: 2.3, le: -5.2, te: -6.35, t: 0.04 }], { axis: 'y' }), wing)); G.add(f);
    const flash = mesh(box(0.55, 0.34, 0.012, 0.004), new THREE.MeshPhysicalMaterial({ map: flag(true), clearcoat: 1 }), -5.25, 1.2, s * 0.075); f.add(flash);
    const nz = nozzle(0.52, 1.0); nz.position.set(-7.0, 0, s * 0.66); G.add(nz); core.push(nz.userData.core);
    plumes.push({ x: -7.5, y: 0, z: s * 0.66, r: 0.43 });
    G.add(mesh(box(2.6, 0.02, 0.42, 0.006), paint, 0.5, -0.71, s * 0.42));
  }
  G.add(mesh(new THREE.OctahedronGeometry(0.16), metal(0xb98a3c, 0.12), 6.3, -0.42, 0));
  const legs = new THREE.Group(); legs.add(gear(4.7, 0, -0.45, 1.35, 0.27, true), gear(-1.9, 1.5, -0.4, 1.4, 0.38), gear(-1.9, -1.5, -0.4, 1.4, 0.38)); G.add(legs);
  void dark;
  return { group: G, legs, ground: 1.8, fly: 2.2, plumes, core, nose: 8.1, length: 17.6, kind: 'jet' };
}

// Curved label that wraps a cylindrical stage.
function wrap(map, r, y, h, a, arc) {
  const g = new THREE.CylinderGeometry(r + 0.004, r + 0.004, h, 24, 1, true, a - arc / 2, arc);
  const m = new THREE.Mesh(g, decalMaterial(map)); m.position.y = y; m.renderOrder = 2; return m;
}
function bell(r, h, color = 0x6b635c) {
  const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(r * (0.38 + 0.62 * Math.sqrt(t)), -h * t)); }
  return mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.32, side: THREE.DoubleSide }));
}
function body(profile, color, seed, o = {}) {
  const maps = panelMaps(seed, { cols: 12, rows: 10, tint: 0.035 });
  return mesh(lathe(profile), clearCoat(color, maps, { metalness: 0.05, normalScale: new THREE.Vector2(0.5, 0.5), ...o }));
}
function ringBand(r, y, h, color = 0x1d232c) { return mesh(lathe([[r - 0.02, y - h / 2], [r + 0.018, y - h / 2], [r + 0.018, y + h / 2], [r - 0.02, y + h / 2]]), clearCoat(color, {})); }
function lattice(r, y0, y1, n = 20) {
  const g = new THREE.Group(), m = metal(0xaab2bc, 0.35), h = y1 - y0;
  for (let i = 0; i < n; i++) for (const d of [1, -1]) {
    const a = i / n * Math.PI * 2, b = a + d * Math.PI / n;
    const p = new THREE.Vector3(Math.cos(a) * r, y0, Math.sin(a) * r), q = new THREE.Vector3(Math.cos(b) * r, y1, Math.sin(b) * r);
    const s = mesh(cyl(0.022, 0.022, p.distanceTo(q), 8), m); s.position.copy(p).lerp(q, 0.5); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize()); g.add(s);
  }
  void h; return g;
}
function duct(r, a, y0, y1) { const d = mesh(box(0.1, y1 - y0, 0.16, 0.03), clearCoat(0xd9dde3, {}), Math.cos(a) * (r + 0.03), (y0 + y1) / 2, Math.sin(a) * (r + 0.03)); d.rotation.y = -a; return d; }

function rocket(G, height, plumes, extra = {}) {
  const k = 9.6 / height, H = new THREE.Group(); G.scale.setScalar(k); H.add(G);
  return { group: H, ground: 0.55, fly: 0.55, plumes: plumes.map(p => ({ x: p.x * k, y: p.y * k, z: p.z * k, r: p.r * k })), core: [], length: 9.6, kind: 'rocket', ...extra };
}

export function pslv() {
  const G = new THREE.Group(), white = 0xe9ebee, A = 1.4;
  G.add(body([[A, 1.6], [A, 21.2]], 0xb9a48a, 3), ringBand(A, 1.6, 0.3), ringBand(A, 8, 0.12), ringBand(A, 14.4, 0.12), ringBand(A, 21.2, 0.3));
  G.add(lattice(A - 0.05, 21.35, 22.9)); G.add(body([[A * 0.8, 21.3], [A * 0.8, 23]], 0x2a2e35, 5));
  G.add(body([[A, 22.9], [A, 33.0]], white, 7), ringBand(A, 23, 0.2), ringBand(A, 33, 0.2));
  G.add(body([[A, 33.1], [1.6, 34.6], [1.6, 39.4], ...ogive(1.6, 39.5, 4.8)], white, 9), ringBand(1.6, 34.7, 0.12));
  const b = bell(1.15, 1.7); b.position.y = 1.6; G.add(b);
  const plumes = [{ x: 0, y: 0, z: 0, r: 1.0 }];
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.26, x = Math.cos(a) * 1.95, z = Math.sin(a) * 1.95, s = new THREE.Group(); s.position.set(x, 0, z);
    s.add(body([[0.5, 1.1], [0.5, 12.6], ...ogive(0.5, 12.65, 1.9)], white, 20 + i), ringBand(0.5, 1.2, 0.2), ringBand(0.5, 6.8, 0.1));
    const n = bell(0.42, 1.0); n.position.y = 1.1; s.add(n);
    for (const y of [2, 11.6]) { const st = mesh(box(0.5, 0.18, 0.2, 0.03), metal(0x9aa3ae, 0.3), -Math.cos(a) * 0.55, y, -Math.sin(a) * 0.55); st.rotation.y = -a; s.add(st); }
    G.add(s); plumes.push({ x, y: 0.1, z, r: 0.38 });
  }
  for (const a of [0.5, 3.6]) G.add(duct(A, a, 2, 21), duct(A, a, 23.2, 32.8));
  for (const a of [0.35, 0.35 + Math.PI]) {
    G.add(wrap(flag(), 1.6, 38.0, 1.5, a, 1.4), wrap(lettering('ISRO', { vertical: true }), A, 28.2, 6.2, a, 1.05), wrap(lettering('PSLV', { vertical: true, color: '#26221e' }), A, 17.6, 4.8, a, 0.95));
  }
  return rocket(G, 44.4, plumes);
}

export function lvm3() {
  const G = new THREE.Group(), white = 0xeceef1, A = 2.0;
  G.add(body([[A, 1.4], [A, 22.8]], 0x8e6b4d, 13), ringBand(A, 1.5, 0.3), ringBand(A, 12, 0.14), ringBand(A, 22.8, 0.3));
  G.add(body([[A, 22.9], [A, 31.0]], white, 15), ringBand(A, 24.2, 0.12));
  G.add(body([[A, 31], [2.5, 32.4], [2.5, 38.2], ...ogive(2.5, 38.3, 5.1)], white, 17), ringBand(2.5, 32.5, 0.14));
  const plumes = [];
  for (const s of [1, -1]) {
    const e = bell(0.72, 1.6); e.position.set(0, 1.5, s * 0.85); G.add(e); plumes.push({ x: 0, y: 0, z: s * 0.85, r: 0.55 });
    const S = new THREE.Group(); S.position.x = s * 3.75;
    S.add(body([[1.6, 1.8], [1.6, 21.4], ...ogive(1.6, 21.5, 3.9)], white, 60 + s), ringBand(1.6, 1.9, 0.3), ringBand(1.6, 8.6, 0.12), ringBand(1.6, 15.2, 0.12), ringBand(1.6, 21.4, 0.16));
    const n = bell(1.45, 1.9); n.position.y = 1.8; S.add(n); plumes.push({ x: s * 3.75, y: 0, z: 0, r: 1.2 });
    for (const y of [3.4, 20.2]) S.add(mesh(box(0.75, 0.34, 0.5, 0.06), metal(0x9aa3ae, 0.3), -s * 1.85, y, 0));
    for (const a of [Math.PI / 2 - 1.57, Math.PI / 2 + 1.57]) S.add(wrap(lettering('ISRO', { vertical: true }), 1.6, 12.2, 7.2, a, 1.05));
    S.add(duct(1.6, s > 0 ? 0.6 : 2.5, 2.4, 21)); G.add(S);
  }
  for (const a of [0, Math.PI]) G.add(wrap(flag(), 2.5, 37.0, 1.9, a, 1.2), wrap(lettering('LVM3', { vertical: true }), A, 27.4, 5.4, a, 0.95));
  return rocket(G, 43.4, plumes);
}

export function agnibaan() {
  const G = new THREE.Group(), c = 0x1f242c;
  G.add(body([[0.65, 1.1], [0.65, 11.4]], c, 31, { roughness: 0.4 }), ringBand(0.65, 1.2, 0.2, 0xff9933), ringBand(0.65, 6.1, 0.08, 0xff9933), ringBand(0.65, 11.4, 0.16, 0xff9933));
  G.add(body([[0.65, 11.5], [0.65, 14.6]], c, 33, { roughness: 0.4 }), body([[0.65, 14.65], [0.72, 15.0], [0.72, 16], ...ogive(0.72, 16.02, 2)], 0xe9ebee, 35), ringBand(0.65, 14.6, 0.1, 0xff9933));
  const plumes = [];
  for (let i = 0; i < 7; i++) { const a = i * Math.PI / 3, r = i === 6 ? 0 : 0.42, e = bell(0.16, 0.5, 0xa4866a); e.position.set(Math.cos(a) * r, 1.1, Math.sin(a) * r); G.add(e); plumes.push({ x: Math.cos(a) * r, y: 0.6, z: Math.sin(a) * r, r: 0.14 }); }
  for (let i = 0; i < 4; i++) { const f = mesh(surface([{ s: 0.6, le: 0.9, te: 0, t: 0.1 }, { s: 1.15, le: 0.35, te: 0, t: 0.05 }], {}), clearCoat(0xff9933, {})); const h = new THREE.Group(); f.rotation.z = Math.PI / 2; h.add(f); h.position.y = 1.2; h.rotation.y = i * Math.PI / 2 + 0.6; G.add(h); }
  for (const a of [0.35, 0.35 + Math.PI]) G.add(wrap(lettering('AGNIBAAN', { vertical: true, color: '#f4f6f8' }), 0.65, 8.6, 4.8, a, 0.95), wrap(flag(), 0.65, 13, 0.75, a, 1.4));
  return rocket(G, 18, plumes);
}

export function vikram1() {
  const G = new THREE.Group(), c = 0xe7e9ec;
  G.add(body([[0.85, 1.4], [0.85, 11.6]], 0x22262d, 51, { roughness: 0.36 }), ringBand(0.85, 1.5, 0.24, 0xc23b2a), ringBand(0.85, 11.6, 0.2, 0xc23b2a));
  G.add(body([[0.85, 11.7], [0.85, 16.4]], c, 53), ringBand(0.85, 16.4, 0.14, 0xc23b2a), body([[0.85, 16.5], [0.85, 18.4]], 0x22262d, 55), body([[0.85, 18.45], [0.98, 19], [0.98, 20.8], ...ogive(0.98, 20.85, 3)], c, 57));
  const e = bell(0.62, 1.2); e.position.y = 1.4; G.add(e);
  for (let i = 0; i < 4; i++) { const h = new THREE.Group(), f = mesh(surface([{ s: 0.8, le: 1.6, te: 0, t: 0.14 }, { s: 1.7, le: 0.6, te: 0.05, t: 0.06 }], {}), clearCoat(0xc23b2a, {})); f.rotation.z = Math.PI / 2; h.add(f); h.position.y = 1.5; h.rotation.y = i * Math.PI / 2 + 0.6; G.add(h); }
  for (const a of [0.35, 0.35 + Math.PI]) G.add(wrap(lettering('VIKRAM', { vertical: true, color: '#f4f6f8' }), 0.85, 7.3, 5.8, a, 0.95), wrap(flag(), 0.85, 14.4, 0.95, a, 1.3), wrap(lettering('SKYROOT'), 0.98, 19.9, 0.5, a, 1.6));
  return rocket(G, 24, [{ x: 0, y: 0.2, z: 0, r: 0.55 }]);
}

export function lander() {
  const G = new THREE.Group(), gold = goldFoil(), steel = metal(0xc6ccd4, 0.25), cells = solarCells();
  const bus = mesh(box(3.0, 1.7, 3.0, 0.07), gold, 0, 0.2, 0); G.add(bus);
  G.add(mesh(box(3.12, 0.09, 3.12, 0.02), steel, 0, 1.08, 0), mesh(box(3.12, 0.09, 3.12, 0.02), steel, 0, -0.68, 0));
  for (const [x, z, r] of [[1.53, 0, Math.PI / 2], [-1.53, 0, -Math.PI / 2], [0, -1.53, Math.PI]]) { const p = mesh(new THREE.PlaneGeometry(2.6, 1.4), cells, x, 0.22, z); p.rotation.y = r; G.add(p); }
  const ramp = mesh(box(1.5, 0.05, 2.5, 0.015), matte(0xb9bfc8, { roughness: 0.4, metalness: 0.7 }), 0, -1.12, 2.62); ramp.rotation.x = 0.46; G.add(ramp);
  for (let i = -5; i <= 5; i++) { const t = mesh(box(1.4, 0.035, 0.03, 0.008), steel, 0, -1.1 - i * 0.2 * Math.sin(0.46), 2.62 + i * 0.2 * Math.cos(0.46)); G.add(t); }
  for (let i = 0; i < 4; i++) {
    const L = new THREE.Group(); L.rotation.y = i * Math.PI / 2 + Math.PI / 4;
    const strut = (a, b, r) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), s = mesh(cyl(r, r, p.distanceTo(q), 20), steel); s.position.copy(p).lerp(q, 0.5); s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize()); L.add(s); };
    strut([1.95, 0.7, 0], [3.05, -1.72, 0], 0.085); strut([1.7, -0.6, 0.45], [2.8, -1.2, 0], 0.045); strut([1.7, -0.6, -0.45], [2.8, -1.2, 0], 0.045); strut([2.45, -0.4, 0], [3.05, -1.72, 0], 0.055);
    L.add(mesh(lathe([[0.05, 0.12], [0.2, 0.08], [0.42, 0], [0.42, -0.07], [0.05, -0.07]]), metal(0xb08d4f, 0.35), 3.05, -1.8, 0)); G.add(L);
    const e = bell(0.3, 0.55, 0x7a6a5c); const a = i * Math.PI / 2 + Math.PI / 4; e.position.set(Math.cos(a) * 0.9, -0.72, Math.sin(a) * 0.9); G.add(e);
  }
  const dish = mesh(lathe([[0.02, 0], [0.25, 0.03], [0.45, 0.12], [0.47, 0.12], [0.26, 0.0], [0.02, -0.03]]), matte(0xf0f2f5, { roughness: 0.35 }), -0.9, 1.6, -0.8); dish.rotation.z = 0.5; G.add(dish, mesh(cyl(0.03, 0.03, 0.5, 12), steel, -0.9, 1.35, -0.8));
  G.add(mesh(box(0.5, 0.35, 0.4, 0.03), matte(0x1b1f26), 0.9, 1.3, 0.7), mesh(cyl(0.12, 0.14, 0.24, 24), metal(0x20242b, 0.2), 0.9, 1.56, 0.7));
  const f = mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshPhysicalMaterial({ map: flag(), clearcoat: 1 }), 0.85, 0.55, 1.512); G.add(f);
  // Pragyan rover at the foot of the ramp
  const R = new THREE.Group(); R.position.set(0.1, -1.36, 5.0);
  R.add(mesh(box(0.9, 0.3, 0.66, 0.03), gold)); const pv = mesh(box(0.9, 0.04, 0.9, 0.01), cells, 0, 0.42, -0.3); pv.rotation.x = 1.0; R.add(pv);
  for (const s of [1, -1]) { for (const x of [-0.42, 0, 0.42]) { const w = mesh(cyl(0.16, 0.16, 0.12, 28), metal(0x9099a5, 0.4), x, -0.32, s * 0.45); w.rotation.x = Math.PI / 2; R.add(w); } const arm = mesh(box(0.92, 0.05, 0.05, 0.015), steel, 0, -0.16, s * 0.4); R.add(arm); }
  G.add(R);
  return { group: G, ground: 1.88, fly: 2.6, plumes: [0, 1, 2, 3].map(i => ({ x: Math.cos(i * Math.PI / 2 + Math.PI / 4) * 0.9, y: -1.25, z: Math.sin(i * Math.PI / 2 + Math.PI / 4) * 0.9, r: 0.2 })), core: [], length: 8, kind: 'lander' };
}

export function capsule() {
  const G = new THREE.Group(), white = clearCoat(0xe6e4df, panelMaps(71, { cols: 7, rows: 14, tint: 0.07 }), { roughness: 0.6 });
  const T = new THREE.Group(); G.add(T);
  T.add(mesh(lathe([[1.75, -1.15], [1.78, -0.98], [1.62, -0.4], [0.86, 1.7], [0.8, 1.78]]), white));
  T.add(mesh(lathe([[0.8, 1.78], [0.8, 2.02], [0.72, 2.1], [0.02, 2.12]]), clearCoat(0x2a2f37, {})));
  T.add(mesh(lathe([[0.01, -1.62], [0.7, -1.55], [1.3, -1.38], [1.68, -1.2], [1.76, -1.13]]), new THREE.MeshPhysicalMaterial({ color: 0x35251b, roughness: 0.62, metalness: 0.1, clearcoat: 0.25, clearcoatRoughness: 0.4 })));
  T.add(ringBand(1.77, -1.06, 0.1, 0x8a8f98));
  const at = (a, y) => { const t = (y + 0.4) / 2.1, r = 1.62 + (0.86 - 1.62) * t; return [Math.cos(a) * r, y, Math.sin(a) * r]; };
  const tilt = Math.atan2(0.76, 2.1);
  for (const a of [0.95, 2.1, 4.2]) { const w = new THREE.Group(); w.position.set(...at(a, 0.45)); w.rotation.order = 'YXZ'; w.rotation.y = -a; const q = new THREE.Group(); q.rotation.z = tilt; w.add(q);
    const rim = mesh(new THREE.TorusGeometry(0.2, 0.04, 16, 48), metal(0xb7bec8, 0.25)); rim.rotation.y = Math.PI / 2; q.add(rim); const gl = mesh(new THREE.CircleGeometry(0.18, 40), new THREE.MeshPhysicalMaterial({ color: 0x05070c, metalness: 0.4, roughness: 0.02, clearcoat: 1 }), 0.015, 0, 0); gl.rotation.y = Math.PI / 2; q.add(gl); G.children[0].add(w); }
  const hatch = new THREE.Group(); hatch.position.set(...at(2.95, 0.2)); hatch.rotation.order = 'YXZ'; hatch.rotation.y = -2.95; const hq = new THREE.Group(); hq.rotation.z = tilt; hatch.add(hq); hq.add(mesh(box(0.05, 0.95, 0.72, 0.022), clearCoat(0xe6e4df, {}), 0.02, 0, 0), mesh(box(0.04, 0.05, 0.3, 0.012), metal(0xc9ced6, 0.2), 0.07, 0.05, 0)); T.add(hatch);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.2, n = mesh(cyl(0.07, 0.04, 0.12, 20), metal(0x554b44, 0.4), ...at(a, -0.55)); n.rotation.z = -Math.PI / 2; n.rotation.order = 'YXZ'; n.rotation.y = -a; T.add(n); }
  const cone = (map, y, h, a, arc) => { const r = (v) => 1.62 + (0.86 - 1.62) * ((v + 0.4) / 2.1) + 0.012; const g = new THREE.CylinderGeometry(r(y + h / 2), r(y - h / 2), h, 24, 1, true, a - arc / 2, arc); const m = new THREE.Mesh(g, decalMaterial(map)); m.position.y = y; m.renderOrder = 2; T.add(m); };
  for (const a of [0.45, 0.45 + Math.PI]) { cone(flag(), 0.95, 0.42, a, 0.6); cone(lettering('GAGANYAAN'), -0.12, 0.27, a, 1.15); }
  G.scale.setScalar(1.5);
  return { group: G, ground: 2.45, fly: 3.3, plumes: [], core: [], length: 11, kind: 'capsule' };
}

export function satellite() {
  const G = new THREE.Group(), gold = goldFoil(), cells = solarCells(), steel = metal(0xc6ccd4, 0.25);
  G.add(mesh(box(1.7, 2.3, 1.7, 0.05), gold), mesh(box(1.78, 0.08, 1.78, 0.02), steel, 0, 1.17, 0), mesh(box(1.78, 0.08, 1.78, 0.02), steel, 0, -1.17, 0));
  for (const s of [1, -1]) {
    const boom = mesh(cyl(0.05, 0.05, 0.9, 16), steel, 0, 0, s * 1.25); boom.rotation.x = Math.PI / 2; G.add(boom);
    for (let i = 0; i < 3; i++) { const P = new THREE.Group(); P.position.set(0, 0, s * (2.5 + i * 1.82)); P.rotation.z = 0.35; const c = mesh(new THREE.PlaneGeometry(1.72, 1.9), cells, 0.032, 0, 0); c.rotation.y = Math.PI / 2; P.add(c, mesh(box(0.05, 2, 1.76, 0.015), steel)); G.add(P); }
  }
  G.add(mesh(lathe([[0.42, -1.2], [0.5, -1.3], [0.5, -2.1], [0.45, -2.12], [0.45, -1.4], [0.02, -1.35]]), matte(0x15181e, { side: THREE.DoubleSide })));
  const lens = mesh(new THREE.SphereGeometry(0.62, 40, 20, 0, 6.29, 0, 0.75), metal(0x1a2440, 0.03, { clearcoat: 1 }), 0, -1.35, 0); lens.rotation.x = Math.PI; lens.position.y = -1.3; G.add(lens);
  const dish = mesh(lathe([[0.02, 0], [0.4, 0.06], [0.75, 0.24], [0.78, 0.24], [0.42, 0.02], [0.02, -0.04]]), clearCoat(0xeff1f4, {}), 0.7, 1.75, 0.4); dish.rotation.z = -0.5; G.add(dish, mesh(cyl(0.04, 0.04, 0.6, 14), steel, 0.65, 1.45, 0.4));
  const f = mesh(new THREE.PlaneGeometry(0.8, 0.53), new THREE.MeshPhysicalMaterial({ map: flag(), clearcoat: 1 }), 0.861, 0.55, 0); f.rotation.y = Math.PI / 2; G.add(f);
  return { group: G, ground: 3.0, fly: 3.4, plumes: [], core: [], length: 13, kind: 'satellite' };
}

// Missiles are built upright with the rocket helpers, then laid along +x like the jets.
function finSet(H, stations, y, mat, n = 4, turn = Math.PI / 4) {
  for (let i = 0; i < n; i++) { const h = new THREE.Group(), f = mesh(surface(stations, { n: 20 }), mat); f.rotation.z = Math.PI / 2; h.add(f); h.position.y = y; h.rotation.y = turn + i * Math.PI * 2 / n; H.add(h); }
}
function rearNozzle(G, x, r, len) {
  const b = bell(r, len); b.rotation.z = -Math.PI / 2; b.position.x = x; G.add(b);
  const core = new THREE.Mesh(new THREE.CircleGeometry(r * 0.72, 40), new THREE.MeshBasicMaterial({ color: 0x140a06 })); core.position.x = x - len * 0.35; core.rotation.y = -Math.PI / 2; G.add(core);
  return core;
}
const darkDuct = () => new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.95, side: THREE.DoubleSide });

export function brahmos() {
  const G = new THREE.Group(), H = new THREE.Group(), R = 0.44; H.rotation.z = -Math.PI / 2; G.add(H); H.updateMatrixWorld(true);
  const white = 0xe4e7eb, dark = clearCoat(0x20262e, {}), fins = clearCoat(0xb9c0c9, panelMaps(83, { cols: 4, rows: 4 }));
  const hull = body([[0.37, -5.42], [R, -5.05], [R, 2.5], [0.415, 3.9], [0.35, 4.86], [0.335, 4.9], [0.318, 4.86], [0.3, 4.1]], white, 81); H.add(hull);
  // Annular ramjet intake: dark duct around a pointed centre body
  H.add(mesh(new THREE.CylinderGeometry(0.312, 0.29, 0.75, 56, 1, true), darkDuct(), 0, 4.42, 0), mesh(lathe([[0.01, 4.06], [0.3, 4.06]]), darkDuct()));
  H.add(mesh(lathe([[0.23, 4.06], [0.225, 4.66], [0.2, 4.9], [0.105, 5.4], [0.012, 5.86], [0.001, 5.87]]), dark));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, v = mesh(box(0.11, 0.5, 0.018, 0.006), dark, Math.cos(a) * 0.262, 4.4, Math.sin(a) * 0.262); v.rotation.y = -a; H.add(v); }
  H.add(ringBand(R, 2.5, 0.05), ringBand(R, 0.35, 0.05), ringBand(R, 2.05, 0.16, 0xff9933), ringBand(R, -2.75, 0.05), ringBand(R, -3.5, 0.16, 0x128807), ringBand(R, -5.02, 0.12));
  finSet(H, [{ s: 0.4, le: 2.25, te: 0, t: 0.13 }, { s: 1.06, le: 0.95, te: 0.06, t: 0.05 }, { s: 1.1, le: 0.84, te: 0.08, t: 0.03 }], -2.4, fins);
  finSet(H, [{ s: 0.4, le: 0.92, te: 0, t: 0.1 }, { s: 0.98, le: 0.42, te: 0.02, t: 0.04 }], -5.0, fins);
  for (const a of [Math.PI / 4, -Math.PI * 0.75]) for (const o of [-0.09, 0.09]) { const d = mesh(box(0.03, 2.1, 0.035, 0.01), dark, Math.cos(a + o) * (R + 0.008), 1.3, Math.sin(a + o) * (R + 0.008)); d.rotation.y = -a - o; H.add(d); }
  for (const s of [1, -1]) {
    G.add(decal(hull, lettering('BRAHMOS'), new THREE.Vector3(1.2, 0.03, s * R), new THREE.Vector3(0, 0, s), new THREE.Vector3(1.55, 0.36, 0.5)));
    G.add(decal(hull, flag(), new THREE.Vector3(3.0, 0.03, s * 0.43), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.54, 0.36, 0.5)));
  }
  const core = rearNozzle(G, -5.35, 0.33, 0.42);
  // Two padded display cradles
  const stand = new THREE.Group(), frame = clearCoat(0x2c3a45, {}, { metalness: 0.4 }), y = 1.75;
  for (const x of [1.9, -3.5]) {
    const arc = mesh(new THREE.TorusGeometry(R + 0.06, 0.05, 14, 48, Math.PI * 0.8), matte(0x14171b, { roughness: 0.9 }), x, y, 0); arc.rotation.set(Math.PI * 1.1, Math.PI / 2, 0, 'YXZ'); arc.scale.z = 3; stand.add(arc);
    for (const s of [1, -1]) { const leg = mesh(box(0.14, y - 0.38, 0.14, 0.03), frame, x, (y - 0.38) / 2, s * 0.42); leg.rotation.x = s * -0.12; stand.add(leg); }
    stand.add(mesh(box(0.3, 0.14, 0.95, 0.03), frame, x, y - 0.58, 0), mesh(box(0.34, 0.1, 1.7, 0.03), frame, x, 0.05, 0));
  }
  stand.add(mesh(box(5.4, 0.1, 0.16, 0.03), frame, -0.8, 0.06, 0));
  return { group: G, stand, ground: y, fly: 2.15, plumes: [{ x: -5.7, y: 0, z: 0, r: 0.3 }], core: [core], nose: 5.87, length: 8.6, kind: 'missile', sea: true, view: [0.86, 0.13, 0.8], look: 1.6, verbs: ['Back to stand', 'Sea skim'] };
}

export function akash() {
  const R = 0.27, white = 0xe6e8ea, pitch = 0.66, M = new THREE.Group(), H = new THREE.Group(); H.rotation.z = -Math.PI / 2; M.add(H); H.updateMatrixWorld(true);
  const paint = clearCoat(white, {}), dark = clearCoat(0x20262e, {}), fins = clearCoat(0xc6ccd3, panelMaps(93, { cols: 3, rows: 3 }));
  const hull = body([[0.23, -4.3], [R, -4.1], [R, 2.55]], white, 91); H.add(hull);
  H.add(mesh(lathe([[R, 2.56], ...ogive(R, 2.6, 1.9, 18, 0.9)]), clearCoat(0x3a4048, {}, { roughness: 0.4 })));
  H.add(ringBand(R, 2.55, 0.05), ringBand(R, 1.25, 0.1, 0xff9933), ringBand(R, 0.62, 0.04), ringBand(R, -2.7, 0.04), ringBand(R, -4.08, 0.1));
  // Four ramjet air ducts run down the body between the wings
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2, T = new THREE.Group(); T.position.set(Math.cos(a) * 0.345, 0, Math.sin(a) * 0.345);
    T.add(mesh(lathe([[0.02, -3.35], [0.1, -2.75], [0.112, -2.5], [0.112, 0.2], [0.1, 0.4], [0.088, 0.4], [0.08, 0.1]], 36), paint), mesh(new THREE.CylinderGeometry(0.086, 0.08, 0.34, 32, 1, true), darkDuct(), 0, 0.22, 0), mesh(lathe([[0.001, 0.06], [0.082, 0.06]], 32), darkDuct()));
    T.add(mesh(lathe([[0.05, 0.06], [0.045, 0.36], [0.001, 0.56]], 28), dark)); H.add(T);
  }
  finSet(H, [{ s: 0.24, le: 1.2, te: 0, t: 0.1 }, { s: 0.92, le: 0.42, te: 0.1, t: 0.04 }, { s: 0.95, le: 0.36, te: 0.12, t: 0.03 }], -1.15, fins);
  finSet(H, [{ s: 0.24, le: 0.95, te: 0, t: 0.09 }, { s: 0.82, le: 0.45, te: 0, t: 0.035 }], -4.1, fins);
  for (const s of [1, -1]) {
    M.add(decal(hull, lettering('AKASH'), new THREE.Vector3(1.88, 0.02, s * R), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.78, 0.23, 0.3)));
    M.add(decal(hull, flag(), new THREE.Vector3(0.93, 0.02, s * R), new THREE.Vector3(0, 0, s), new THREE.Vector3(0.3, 0.2, 0.3)));
  }
  const core = rearNozzle(M, -4.25, 0.2, 0.3);
  // Triple launcher. The outer rounds stay on their rails when the middle one leaves.
  const stand = new THREE.Group(), arm = new THREE.Group(), olive = clearCoat(0x4a5238, panelMaps(97, { cols: 6, rows: 5 }), { roughness: 0.6, clearcoatRoughness: 0.25 }), steel = metal(0x8d959e, 0.35), y = 3.55;
  arm.position.y = y; arm.rotation.z = pitch; stand.add(arm);
  for (const z of [-1.5, 0, 1.5]) {
    arm.add(mesh(box(7.4, 0.2, 0.2, 0.03), olive, -0.5, -0.68, z));
    for (const x of [1.0, -3.75]) arm.add(mesh(box(0.3, 0.34, 0.1, 0.02), steel, x, -0.43, z));
    if (z) { const c = M.clone(); c.position.z = z; c.traverse(o => { if (o.material === core.material) o.material = core.material.clone(); }); arm.add(c); }
  }
  for (const x of [1.9, -1.0, -3.4]) arm.add(mesh(box(0.24, 0.2, 3.5, 0.03), olive, x, -0.86, 0));
  for (const s of [1, -1]) {
    const yoke = mesh(box(0.7, 1.75, 0.22, 0.05), olive, -0.35, 1.55, s * 0.95); stand.add(yoke);
    const a = new THREE.Vector3(0.9, 0.75, s * 0.5), b = new THREE.Vector3(1.9, -0.9, s * 0.5).applyAxisAngle(new THREE.Vector3(0, 0, 1), pitch).add(new THREE.Vector3(0, y, 0)), d = b.clone().sub(a);
    for (const [r, k, m] of [[0.1, 0.55, olive], [0.06, 1, steel]]) { const c = mesh(cyl(r, r, d.length() * k, 24), m); c.position.copy(a).addScaledVector(d, k / 2); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); stand.add(c); }
  }
  const pin = mesh(cyl(0.16, 0.16, 2.3, 28), steel, -0.35, 2.3, 0); pin.rotation.x = Math.PI / 2; stand.add(pin);
  stand.add(mesh(lathe([[0.01, 0.42], [1.45, 0.42], [1.45, 0.72], [0.01, 0.72]]), olive), mesh(box(4.4, 0.34, 3.0, 0.06), olive, -0.2, 0.27, 0));
  for (const x of [-2.1, 1.7]) for (const s of [1, -1]) stand.add(mesh(box(0.2, 0.2, 1.1, 0.03), olive, x, 0.28, s * 1.9), mesh(cyl(0.08, 0.08, 0.5, 20), steel, x, 0.28, s * 2.35), mesh(cyl(0.3, 0.34, 0.07, 28), steel, x, 0.035, s * 2.35));
  return { group: M, stand, ground: y, fly: y, plumes: [{ x: -4.5, y: 0, z: 0, r: 0.22 }], core: [core], nose: 4.5, length: 11, kind: 'missile', pitch, view: [0.5, 0.05, 1], look: 3.1, verbs: ['Reload', 'Launch'] };
}

export const MODELS = { tejas, amca, brahmos, akash, pslv, lvm3, agnibaan, vikram1, lander, capsule, satellite };
