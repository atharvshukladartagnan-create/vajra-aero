import * as THREE from 'three';

function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }

function tex(c, srgb, aniso = 8) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Panel lines, access hatches and fasteners as a height field, converted to a normal map.
export function panelMaps(seed, { cols = 14, rows = 8, w = 1024, h = 1024, rivets = true, tint = 0.05 } = {}) {
  const R = rng(seed);
  const [hc, H] = canvas(w, h), [cc, C] = canvas(w, h), [rc, G] = canvas(w, h);
  H.fillStyle = '#c0c0c0'; H.fillRect(0, 0, w, h);
  C.fillStyle = '#fff'; C.fillRect(0, 0, w, h);
  G.fillStyle = '#d0d0d0'; G.fillRect(0, 0, w, h);
  const xs = [0]; while (xs.length < cols) xs.push(xs[xs.length - 1] + w / cols * (0.7 + R() * 0.6));
  xs.push(w);
  for (let i = 0; i < xs.length - 1; i++) {
    const x0 = xs[i], x1 = Math.min(w, xs[i + 1]);
    if (x1 <= x0) continue;
    const parts = 2 + Math.floor(R() * rows * 0.7);
    for (let k = 0; k < parts; k++) {
      const y0 = h * k / parts, y1 = h * (k + 1) / parts;
      const v = Math.round(255 * (1 - R() * tint));
      C.fillStyle = `rgb(${v},${v},${v})`; C.fillRect(x0, y0, x1 - x0, y1 - y0);
      const g = Math.round(180 + R() * 60);
      G.fillStyle = `rgb(${g},${g},${g})`; G.fillRect(x0, y0, x1 - x0, y1 - y0);
      H.strokeStyle = '#303030'; H.lineWidth = 2.2; H.strokeRect(x0, y0, x1 - x0, y1 - y0);
      C.strokeStyle = 'rgba(20,24,30,.3)'; C.lineWidth = 1.4; C.strokeRect(x0, y0, x1 - x0, y1 - y0);
      if (rivets) {
        H.fillStyle = '#8a8a8a';
        for (let x = x0 + 8; x < x1 - 4; x += 13) { H.fillRect(x, y0 + 6, 2, 2); H.fillRect(x, y1 - 8, 2, 2); }
      }
      if (R() > 0.72) {
        const pw = (x1 - x0) * 0.4, ph = (y1 - y0) * 0.28, px = x0 + (x1 - x0) * 0.3, py = y0 + (y1 - y0) * 0.36;
        H.strokeStyle = '#404040'; H.lineWidth = 1.6; H.beginPath(); H.roundRect(px, py, pw, ph, 5); H.stroke();
        C.strokeStyle = 'rgba(20,24,30,.25)'; C.beginPath(); C.roundRect(px, py, pw, ph, 5); C.stroke();
      }
    }
  }
  const src = H.getImageData(0, 0, w, h).data, [nc, N] = canvas(w, h), out = N.createImageData(w, h);
  const hh = (x, y) => src[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (hh(x - 1, y) - hh(x + 1, y)) * 1.6, dy = (hh(x, y - 1) - hh(x, y + 1)) * 1.6;
    const l = 1 / Math.hypot(dx, dy, 1), k = (y * w + x) * 4;
    out.data[k] = (dx * l * 0.5 + 0.5) * 255; out.data[k + 1] = (-dy * l * 0.5 + 0.5) * 255; out.data[k + 2] = (l * 0.5 + 0.5) * 255; out.data[k + 3] = 255;
  }
  N.putImageData(out, 0, 0);
  return { map: tex(cc, true), normalMap: tex(nc), roughnessMap: tex(rc) };
}

// Two layer paint: a satin base with panel relief under a smooth, sharp clear coat.
export function clearCoat(color, maps, o = {}) {
  return new THREE.MeshPhysicalMaterial({
    color, metalness: 0.15, roughness: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1,
    normalScale: new THREE.Vector2(0.8, 0.8), ...maps, ...o,
  });
}
export const metal = (color, roughness = 0.3, o = {}) => new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness, ...o });
export const matte = (color, o = {}) => new THREE.MeshStandardMaterial({ color, metalness: 0.1, roughness: 0.75, ...o });
export const glass = (color = 0x120d06) => new THREE.MeshPhysicalMaterial({
  color, metalness: 0.35, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.01, transparent: true, opacity: 0.72, envMapIntensity: 1.9, side: THREE.FrontSide,
});

// Crinkled gold thermal blanket used on landers and satellites.
export function goldFoil() {
  const w = 512, R = rng(77), [c, x] = canvas(w, w);
  x.fillStyle = 'rgb(128,128,255)'; x.fillRect(0, 0, w, w);
  for (let i = 0; i < 1500; i++) {
    const a = R() * 6.28, l = 10 + R() * 46, px = R() * w, py = R() * w;
    x.fillStyle = `rgba(${90 + R() * 80},${90 + R() * 80},235,.5)`;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.lineTo(px + Math.cos(a + 0.9) * l * 0.7, py + Math.sin(a + 0.9) * l * 0.7); x.fill();
  }
  const n = tex(c); n.repeat.set(2, 2);
  return new THREE.MeshPhysicalMaterial({ color: 0xffb347, metalness: 1, roughness: 0.24, normalMap: n, normalScale: new THREE.Vector2(1.1, 1.1), clearcoat: 0.6, clearcoatRoughness: 0.1 });
}

export function solarCells() {
  const [c, x] = canvas(512, 256);
  x.fillStyle = '#0a1430'; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) {
    x.fillStyle = (i + j) % 2 ? '#12245a' : '#0f1e4c'; x.fillRect(i * 32 + 1.5, j * 32 + 1.5, 29, 29);
    x.fillStyle = 'rgba(200,215,255,.22)'; x.fillRect(i * 32 + 10, j * 32 + 1, 1, 30); x.fillRect(i * 32 + 21, j * 32 + 1, 1, 30);
  }
  return new THREE.MeshPhysicalMaterial({ map: tex(c, true), metalness: 0.5, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.02 });
}

export function roundel() {
  const [c, x] = canvas(256, 256);
  for (const [r, col] of [[126, '#ff9933'], [86, '#ffffff'], [46, '#128807']]) { x.fillStyle = col; x.beginPath(); x.arc(128, 128, r, 0, 7); x.fill(); }
  return tex(c, true);
}
export function flag(vertical = false) {
  const [c, x] = canvas(300, 200);
  const cols = ['#ff9933', '#ffffff', '#128807'];
  cols.forEach((k, i) => { x.fillStyle = k; vertical ? x.fillRect(i * 100, 0, 100, 200) : x.fillRect(0, i * 67, 300, 67); });
  if (!vertical) {
    x.strokeStyle = '#000080'; x.lineWidth = 3; x.beginPath(); x.arc(150, 100, 28, 0, 7); x.stroke();
    for (let i = 0; i < 24; i++) { x.lineWidth = 1.2; x.beginPath(); x.moveTo(150, 100); x.lineTo(150 + 28 * Math.cos(i * Math.PI / 12), 100 + 28 * Math.sin(i * Math.PI / 12)); x.stroke(); }
  }
  return tex(c, true);
}
export function lettering(text, { color = '#16243c', vertical = false, size = 150 } = {}) {
  const n = text.length;
  const [c, x] = vertical ? canvas(200, n * size * 1.02) : canvas(n * size * 0.72 + 40, 200);
  x.fillStyle = color; x.font = `800 ${size}px Arial, Helvetica, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  if (vertical) [...text].forEach((ch, i) => x.fillText(ch, 100, (i + 0.52) * size * 1.02)); else x.fillText(text, c.width / 2, 104, c.width - 20);
  const t = tex(c, true); t.userData = { aspect: c.width / c.height };
  return t;
}
export const decalMaterial = (map) => new THREE.MeshPhysicalMaterial({
  map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.05,
});
