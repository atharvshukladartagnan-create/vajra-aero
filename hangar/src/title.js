// The vehicle's name as a giant sign standing in the scene, behind the model. Every letter is
// its own plane, so it can rise out of the ground, catch the floor reflection and be blown away.
import * as THREE from 'three';

const CAP = 0.7, PX = 300; // cap height of the face, and glyph size in the texture
const expo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export class Title {
  constructor(scene) { this.g = new THREE.Group(); scene.add(this.g); this.letters = []; this.t = -1; this.ratio = 1; this.dir = null; this.kind = ''; }
  place(kind) { this.kind = kind; }
  async set(word) {
    this.word = word; this.clear(); if (!word) return;
    try { await document.fonts.load(`900 ${PX}px "Vajra Display"`); } catch { /* system face is fine */ }
    if (this.word !== word) return; this.clear();
    const font = `900 ${PX}px "Vajra Display", "Arial Black", Arial, sans-serif`, m = document.createElement('canvas').getContext('2d'); m.font = font;
    const width = (s) => m.measureText(s).width, total = width(word); this.ratio = total / (PX * CAP);
    [...word].forEach((ch, i) => {
      if (ch === ' ') return;
      const x0 = width(word.slice(0, i + 1)) - width(ch), w = width(ch), pad = 12, c = document.createElement('canvas'); c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(PX * CAP + pad * 2);
      const x = c.getContext('2d'); x.font = font; x.fillStyle = '#fff'; x.fillText(ch, pad, PX * CAP + pad);
      const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
      const u = PX * CAP, geo = new THREE.PlaneGeometry(c.width / u, c.height / u); geo.translate(0, 0.5, 0);
      const o = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0, fog: false, side: THREE.DoubleSide }));
      o.userData = { fx: true, x: (x0 + w / 2 - total / 2) / u, go: 0 }; o.frustumCulled = false; o.renderOrder = -1; this.g.add(o); this.letters.push(o);
    });
  }
  clear() { for (const o of this.letters) { this.g.remove(o); o.geometry.dispose(); o.material.map.dispose(); o.material.dispose(); } this.letters = []; }
  play() { this.t = 0; }
  update(dt, T, cam, target, floorY, motion, reduced) {
    if (!this.letters.length) return; if (this.t >= 0) this.t += dt;
    const space = this.kind === 'capsule' || this.kind === 'satellite', f = new THREE.Vector3(), g = this.g;
    cam.getWorldDirection(f); let D;
    if (space) { D = cam.position.distanceTo(target) + 16; }
    else { f.y = 0; f.normalize(); D = Math.hypot(cam.position.x - target.x, cam.position.z - target.z) + 17; }
    const H = 2 * D * Math.tan(16 * Math.PI / 180), W = H * cam.aspect, cap = Math.min(W * 0.9 / this.ratio, H * (this.kind === 'rocket' ? 0.34 : 0.3));
    g.position.copy(cam.position).addScaledVector(f, D); g.scale.setScalar(cap);
    if (space) { g.quaternion.copy(cam.quaternion); g.position.add(new THREE.Vector3(0, H * 0.06, 0).applyQuaternion(cam.quaternion)); }
    else { g.position.y = Math.max(floorY, -60) + (this.kind === 'rocket' ? H * 0.16 : this.kind === 'lander' ? H * 0.12 : H * 0.05); g.rotation.set(0, Math.atan2(-f.x, -f.z), 0); }
    const n = this.letters.length, span = W / cap;
    this.letters.forEach((o, i) => {
      const u = o.userData, a = this.t < 0 ? 0 : reduced ? Math.min(1, this.t * 3) : expo(Math.max(0, Math.min(1, (this.t - 0.15 - i * 0.07) / 1.25)));
      // On the button press letters leave one after another, from the side the vehicle came from.
      const order = this.dir === 'x' ? i / n : Math.abs(i - (n - 1) / 2) / n, hit = motion && this.dir ? 1 : 0;
      u.wait = hit !== u.hit ? 0 : (u.wait || 0) + dt; u.hit = hit; if (u.wait > order * 0.35) u.go += (hit - u.go) * (1 - Math.exp(-dt * (hit ? 3.4 : 2.6)));
      const q = u.go, p = reduced ? 0 : q * q; let x = u.x, y = (1 - a) * (space || reduced ? 0 : -1.25), sx = 1, sy = space && !reduced ? 0.2 + 0.8 * a : 1;
      if (this.dir === 'x') { x -= p * span * 1.25; sx += q * 5 * (reduced ? 0 : 1); } else if (this.dir) { y += p * 5 * (this.dir === 'y' ? 1 : -1); sy += (reduced ? 0 : 1) * q * 2.4; }
      o.position.set(x, y, 0); o.scale.set(sx, sy, 1); o.material.opacity = a * Math.max(0, 1 - q * 1.15); o.visible = o.material.opacity > 0.004;
      o.material.color.setRGB(...(this.kind === "lander" ? [1.0, 0.27, 0.012] : [1.15, 1.06, 0.94]));
    });
  }
}
