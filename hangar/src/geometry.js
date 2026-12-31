// Hard surface modelling helpers. Every body is a lofted grid of rings, so edges,
// panel gaps and cut faces are real geometry rather than painted on.
import * as THREE from 'three';

const lerp = (a, b, t) => a + (b - a) * t;

// rings: array of rings, each an array of [x, y, z]. closed: ring wraps around.
export function gridGeometry(rings, { cap = true } = {}) {
  const R = rings.length, M = rings[0].length;
  const pos = [], nor = [], uv = [], idx = [];
  const P = (i, j) => rings[Math.min(R - 1, Math.max(0, i))][(j + M) % M];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), out = new THREE.Vector3();
  const centers = rings.map(r => r.reduce((s, p) => [s[0] + p[0] / M, s[1] + p[1] / M, s[2] + p[2] / M], [0, 0, 0]));
  let vote = 0;
  for (let i = 0; i < R; i++) for (let j = 0; j <= M; j++) {
    const p = P(i, j);
    a.fromArray(P(i + 1, j)).sub(b.fromArray(P(i - 1, j)));
    const along = a.clone();
    a.fromArray(P(i, j + 1)).sub(b.fromArray(P(i, j - 1)));
    n.crossVectors(a, along);
    if (n.lengthSq() < 1e-14) n.fromArray(p).sub(out.fromArray(centers[i]));
    n.normalize();
    out.fromArray(p).sub(b.fromArray(centers[i]));
    vote += Math.sign(n.dot(out));
    pos.push(...p); nor.push(n.x, n.y, n.z); uv.push(i / (R - 1), j / M);
  }
  const flip = vote < 0;
  if (flip) for (let k = 0; k < nor.length; k++) nor[k] = -nor[k];
  const W = M + 1;
  for (let i = 0; i < R - 1; i++) for (let j = 0; j < M; j++) {
    const q = i * W + j;
    const t = !flip ? [q, q + 1, q + W, q + 1, q + W + 1, q + W] : [q, q + W, q + 1, q + 1, q + W, q + W + 1];
    idx.push(...t);
  }
  if (cap) for (const [i, s] of [[0, -1], [R - 1, 1]]) {
    const c = centers[i], base = pos.length / 3;
    const inner = centers[i === 0 ? 1 : R - 2];
    n.set(c[0] - inner[0], c[1] - inner[1], c[2] - inner[2]).normalize();
    pos.push(...c); nor.push(n.x, n.y, n.z); uv.push(0.5, 0.5);
    for (let j = 0; j <= M; j++) { pos.push(...P(i, j)); nor.push(n.x, n.y, n.z); uv.push(0.5, 0.5); }
    for (let j = 0; j < M; j++) {
      const t = (s > 0) === flip ? [base, base + 2 + j, base + 1 + j] : [base, base + 1 + j, base + 2 + j];
      idx.push(...t);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function cr(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (3 * p1 - p0 - 3 * p2 + p3) * t3);
}

// Fuselage style body along x. section: [x, centreY, halfWidth, halfHeight, squareness, centreZ]
export function loft(sections, { seg = 56, steps = 8, cap = true, smooth = true } = {}) {
  const rings = [];
  const S = sections.map(s => [s[0], s[1], s[2], s[3], s[4] ?? 2, s[5] ?? 0]);
  const at = (i) => S[Math.min(S.length - 1, Math.max(0, i))];
  const ring = (s) => {
    const r = [], e = 2 / s[4];
    for (let j = 0; j < seg; j++) {
      const th = j / seg * Math.PI * 2, c = Math.cos(th), q = Math.sin(th);
      r.push([s[0], s[1] + Math.sign(q) * Math.abs(q) ** e * s[3], s[5] + Math.sign(c) * Math.abs(c) ** e * s[2]]);
    }
    return r;
  };
  for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < steps; k++) {
    const t = k / steps;
    rings.push(ring(S[i].map((_, d) => smooth && d > 0
      ? (d === 2 || d === 3 ? Math.max(0.001, cr(at(i - 1)[d], at(i)[d], at(i + 1)[d], at(i + 2)[d], t)) : cr(at(i - 1)[d], at(i)[d], at(i + 1)[d], at(i + 2)[d], t))
      : lerp(S[i][d], S[i + 1][d], t))));
  }
  rings.push(ring(S[S.length - 1]));
  return gridGeometry(rings, { cap });
}

// Wing or fin. station: {s: span position, le, te, t: thickness, o: offset along thickness}
// c0..c1 is the chord range, which is how elevons and rudders get a real cut gap.
export function surface(stations, { c0 = 0, c1 = 1, axis = 'z', sign = 1, n = 18, sub = 6 } = {}) {
  const thick = (c) => 2.6 * (0.2969 * Math.sqrt(c) * 0.55 - 0.02 * c + 0.36 * c * (1 - c) * 0.9 - 0.135 * c ** 4) * 0.5 + 0.004;
  const rings = [];
  const full = [];
  for (let i = 0; i < stations.length - 1; i++) for (let k = 0; k < sub; k++) {
    const t = k / sub, A = stations[i], B = stations[i + 1];
    full.push({ s: lerp(A.s, B.s, t), le: lerp(A.le, B.le, t), te: lerp(A.te, B.te, t), t: lerp(A.t, B.t, t), o: lerp(A.o || 0, B.o || 0, t) });
  }
  const last = stations[stations.length - 1];
  full.push({ o: 0, ...last });
  for (const st of full) {
    const r = [], chord = st.le - st.te;
    const pt = (c, side) => {
      const x = st.le - chord * c, h = side * Math.max(0.004, thick(c) * st.t) + st.o;
      return axis === 'z' ? [x, h, sign * st.s] : [x, st.s, h];
    };
    for (let k = 0; k <= n; k++) { const u = k / n; r.push(pt(c0 + (c1 - c0) * (c0 === 0 ? u * u : u), 1)); }
    for (let k = n; k >= 0; k--) { const u = k / n; r.push(pt(c0 + (c1 - c0) * (c0 === 0 ? u * u : u), -1)); }
    rings.push(r);
  }
  return gridGeometry(rings);
}

// Rocket body from a radius profile: [[radius, height], ...] with crisp bevelled edges.
export function lathe(profile, seg = 72) {
  const pts = [];
  profile.forEach(([r, y], i) => {
    const p = new THREE.Vector2(Math.max(r, 0.0001), y);
    if (i > 0 && i < profile.length - 1) {
      const a = new THREE.Vector2(...profile[i - 1]).sub(p), b = new THREE.Vector2(...profile[i + 1]).sub(p);
      const ang = Math.abs(a.angleTo(b));
      if (ang < Math.PI * 0.93) {
        const d = Math.min(0.012, a.length() * 0.3, b.length() * 0.3);
        pts.push(p.clone().add(a.setLength(d)), p.clone().add(b.setLength(d)));
        return;
      }
    }
    pts.push(p);
  });
  return new THREE.LatheGeometry(pts, seg);
}

export function ogive(r, y0, h, n = 18, power = 0.62) {
  const out = [];
  for (let i = 0; i <= n; i++) { const t = i / n; out.push([r * Math.pow(1 - t, power), y0 + h * (1 - Math.pow(1 - t, 1.25))]); }
  return out;
}
