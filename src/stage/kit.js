// Draws equipment as evenly spread points: tubes, pads, rings, sheets. No models are loaded.
import { BufferAttribute, BufferGeometry, Vector3 } from 'three';

const TAU = Math.PI * 2, V = (a) => a.isVector3 ? a.clone() : new Vector3(...a);
// What a point does (the shader reads this number)
export const KIND = { solid: 0, belt: 1, trace: 2, flow: 3, mist: 4, scan: 5, print: 6, graph: 7, joint: 8, thin: 9, lung: 10, heart: 11, screen: 12, tool: 13, bond: 14, glass: 15 };

// Rounds the corners of a path
export function bent(points, r = .1) {
  const p = points.map(V), out = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const a = p[i - 1].clone().sub(p[i]), b = p[i + 1].clone().sub(p[i]), k = Math.min(r, a.length() / 2, b.length() / 2);
    const from = p[i].clone().addScaledVector(a.normalize(), k), to = p[i].clone().addScaledVector(b.normalize(), k);
    for (let n = 0; n <= 8; n++) { const t = n / 8; out.push(from.clone().multiplyScalar((1 - t) ** 2).addScaledVector(p[i], 2 * t * (1 - t)).addScaledVector(to, t * t)); }
  }
  out.push(p.at(-1)); return out;
}

export class Kit {
  constructor(gap = .0125) { this.gap = gap; this.p = []; this.n = []; this.m = []; this.e = []; }
  // `a` and `b` are the moving parts a point hangs on, `w` how much it follows `a`. `e` is a free number for the shader.
  put(p, n, o = {}, e = 0) {
    const w = o.w ?? 1; this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z);
    this.m.push(o.a ?? 0, o.b ?? 0, typeof w === 'function' ? w(e) : w, o.kind ?? 0); this.e.push(e); return this;
  }
  // Walks along a path in even steps
  walk(path, gap, fn) {
    const pts = path.map(V), len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const total = len.at(-1), n = Math.max(1, Math.round(total / gap)); let i = 1; const p = new Vector3(), t = new Vector3();
    for (let k = 0; k <= n; k++) {
      const d = total * k / n; while (i < pts.length - 1 && len[i] < d) i++;
      t.subVectors(pts[i], pts[i - 1]); const f = (d - len[i - 1]) / (len[i] - len[i - 1] || 1); p.copy(pts[i - 1]).addScaledVector(t, f); fn(p, t.normalize(), k / n, k);
    }
    return this;
  }
  tube(path, r, o) {
    const around = Math.max(5, Math.round(TAU * r / this.gap)), u = new Vector3(), v = new Vector3(), n = new Vector3(), q = new Vector3();
    return this.walk(path, this.gap, (p, t, e, k) => {
      u.set(0, 1, 0); if (Math.abs(t.y) > .8) u.set(1, 0, 0); u.cross(t).normalize(); v.crossVectors(t, u);
      const rr = typeof r === 'function' ? r(e) : r;
      for (let i = 0; i < around; i++) { const a = (i + (k % 2) / 2) / around * TAU; n.copy(u).multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a)); this.put(q.copy(p).addScaledVector(n, rr), n, o, e); }
    });
  }
  // A single row of points
  line(path, o, gap = this.gap) { const n = new Vector3(0, 0, 0); return this.walk(path, gap, (p, t, e) => this.put(p, n, o, e)); }
  // A ring or an ellipse. `axis` is x, y or z.
  loop(c, axis, r, r2 = r, from = 0, to = TAU) {
    const pts = [], n = 64; for (let i = 0; i <= n; i++) { const a = from + (to - from) * i / n, x = Math.cos(a) * r, y = Math.sin(a) * r2; pts.push(axis === 'y' ? [c[0] + x, c[1], c[2] + y] : axis === 'x' ? [c[0], c[1] + y, c[2] + x] : [c[0] + x, c[1] + y, c[2]]); }
    return pts;
  }
  hoop(c, axis, r, thick, o, r2) { return this.tube(this.loop(c, axis, r, r2), thick, o); }
  disc(c, axis, r, o, gap = this.gap) {
    const n = Math.round((r / gap) ** 2 * 2.6), p = new Vector3(), s = new Vector3(axis === 'x' ? 1 : 0, axis === 'y' ? 1 : 0, axis === 'z' ? 1 : 0);
    for (let i = 0; i < n; i++) { const a = i * 2.39996, d = r * Math.sqrt((i + .5) / n), x = Math.cos(a) * d, y = Math.sin(a) * d; axis === 'y' ? p.set(c[0] + x, c[1], c[2] + y) : axis === 'x' ? p.set(c[0], c[1] + y, c[2] + x) : p.set(c[0] + x, c[1] + y, c[2]); this.put(p, s, o, d / r); }
    return this;
  }
  // A block with rounded edges
  box(c, size, r = .02, o = {}, gap = this.gap * 1.35) {
    const h = size.map((x) => x / 2), q = new Vector3(), n = new Vector3(), p = new Vector3(), tilt = o.tilt;
    for (const [i, j, k] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [-1, 1]) {
      const nu = Math.max(1, Math.round(size[j] / gap)), nv = Math.max(1, Math.round(size[k] / gap));
      for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) {
        if ((a === 0 || a === nu) && i > 0 && r === 0) continue;
        const x = []; x[i] = s * h[i]; x[j] = -h[j] + size[j] * a / nu; x[k] = -h[k] + size[k] * b / nv;
        const m = x.map((v, t) => Math.min(h[t] - r, Math.max(-(h[t] - r), v))); q.set(...m); n.set(...x).sub(q); if (n.lengthSq() < 1e-9) n.setComponent(i, s); n.normalize(); p.copy(q).addScaledVector(n, r);
        if (tilt) { p.applyEuler(tilt); n.applyEuler(tilt); }
        p.x += c[0]; p.y += c[1]; p.z += c[2]; this.put(p, n, o, 0);
      }
    }
    return this;
  }
  // A standing round wall, from one angle to another
  wall(c, r, y0, y1, from, to, o, gap = this.gap * 2.4) {
    const rows = Math.round((y1 - y0) / gap), cols = Math.round(r * (to - from) / gap), p = new Vector3(), n = new Vector3();
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { const a = from + (to - from) * (i + (j % 2) / 2) / cols; n.set(Math.cos(a), 0, Math.sin(a)); p.set(c[0] + n.x * r, y0 + (y1 - y0) * j / rows, c[1] + n.z * r); this.put(p, n, o, j / rows); }
    return this;
  }
  // A display with a moving reading. `axis` is the side it is seen from.
  screen(c, [w, h], axis, tilt, cols, rows, o = {}) {
    const p = new Vector3(), n = new Vector3(0, 0, 0);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const x = ((i + .5) / cols - .5) * w, y = ((j + .5) / rows - .5) * h; axis === 'x' ? p.set(0, y, x) : p.set(x, y, 0); p.applyEuler(tilt); p.x += c[0]; p.y += c[1]; p.z += c[2]; this.put(p, n, { ...o, kind: KIND.screen }, i + (j + .5) / rows * .97); }
    return this;
  }
  // A closed round shape whose width changes from bottom (0) to top (1)
  egg(c, [x, y, z], n, width, o) {
    const p = new Vector3(), m = new Vector3(); for (let i = 0; i < n; i++) { const v = (i + .5) / n, a = i * 2.39996, r = width(v); m.set(Math.cos(a) * z, 0, Math.sin(a) * x).normalize(); m.y = (v - .5) * .9; m.normalize(); p.set(c[0] + Math.cos(a) * r * x, c[1] + (v - .5) * y, c[2] + Math.sin(a) * r * z); this.put(p, m, o, v); }
    return this;
  }
  geometry() {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3)); g.setAttribute('nrm', new BufferAttribute(new Float32Array(this.n), 3));
    g.setAttribute('meta', new BufferAttribute(new Float32Array(this.m), 4)); g.setAttribute('e', new BufferAttribute(new Float32Array(this.e), 1)); return g;
  }
}
