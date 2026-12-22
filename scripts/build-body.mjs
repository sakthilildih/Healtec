// Sculpts the person in the story and saves it as a cloud of points.
// Run with: npm run body
// The shape is a blend of soft volumes, each tied to a bone. Points are spread
// evenly over the surface, so no outside 3D model is needed.
import { writeFileSync, mkdirSync } from 'node:fs';

const TARGET = 46000;

/* ---------- small vector helpers ---------- */
const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const flip = (a) => [-a[0], a[1], a[2]];
let seed = 7;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

/* ---------- bones ---------- */
const NAMES = ['pelvis', 'spine', 'chest', 'neck', 'head',
  'armL', 'foreL', 'handL', 'fingL', 'tipL', 'thumbL', 'armR', 'foreR', 'handR', 'fingR', 'tipR', 'thumbR',
  'thighL', 'shinL', 'footL', 'toeL', 'thighR', 'shinR', 'footR', 'toeR'];
const PARENT = { pelvis: null, spine: 'pelvis', chest: 'spine', neck: 'chest', head: 'neck' };
for (const s of ['L', 'R']) Object.assign(PARENT, {
  ['arm' + s]: 'chest', ['fore' + s]: 'arm' + s, ['hand' + s]: 'fore' + s, ['fing' + s]: 'hand' + s, ['tip' + s]: 'fing' + s, ['thumb' + s]: 'hand' + s,
  ['thigh' + s]: 'pelvis', ['shin' + s]: 'thigh' + s, ['foot' + s]: 'shin' + s, ['toe' + s]: 'foot' + s
});
const S = [.176, 1.405, -.018], E = add(S, unit([.205, -.975, -.02]), .295), W = add(E, unit([.12, -.985, .12]), .25);
const D = unit([.03, -.985, .15]), KN = add(W, D, .095);
const H = [.092, .918, -.002], K = [.098, .496, .008], A = [.1, .084, -.024], T = [.106, .028, .108];
const PIVOT = { pelvis: [0, .95, 0], spine: [0, 1.05, -.01], chest: [0, 1.2, -.018], neck: [0, 1.455, -.028], head: [0, 1.555, -.008] };
const left = { arm: S, fore: E, hand: W, fing: KN, tip: add(KN, D, .044), thumb: add(add(W, D, .03), [-.004, 0, .026]), thigh: H, shin: K, foot: A, toe: T };
for (const [n, p] of Object.entries(left)) { PIVOT[n + 'L'] = p; PIVOT[n + 'R'] = flip(p); }

/* ---------- soft volumes ---------- */
const prims = [];
const ell = (bone, c, r, k = .025, cut = false) => prims.push({ bone, t: 0, c, r, k, cut });
const cone = (bone, a, b, r1, r2, k = .025, cut = false) => {
  const ba = sub(b, a), l2 = ba[0] ** 2 + ba[1] ** 2 + ba[2] ** 2, rr = r1 - r2, a2 = l2 - rr * rr;
  prims.push({ bone, t: 1, a, b, r1, r2, ba, l2, rr, a2, il2: 1 / l2, k, cut });
};
const pair = (fn) => { fn('L', (p) => p); fn('R', flip); };

// head
ell('head', [0, 1.652, -.016], [.075, .09, .096]);
ell('head', [0, 1.628, .02], [.064, .08, .07], .03);
ell('head', [0, 1.566, .028], [.049, .047, .052], .03);
ell('head', [0, 1.533, .064], [.022, .017, .019], .022);
ell('head', [0, 1.657, .078], [.046, .011, .015], .02);
cone('head', [0, 1.643, .088], [0, 1.606, .108], .0065, .0105, .012);
ell('head', [0, 1.601, .097], [.0165, .0085, .013], .01);
ell('head', [0, 1.576, .086], [.021, .0065, .0095], .008);
ell('head', [0, 1.564, .084], [.019, .007, .0095], .008);
pair((s, m) => {
  ell('head', m([.042, 1.61, .056]), [.024, .018, .024], .025);
  ell('head', m([.031, 1.638, .1]), [.018, .012, .017], .016, true);
  ell('head', m([.077, 1.622, -.012]), [.0085, .03, .018], .008);
  cone('neck', m([.02, 1.43, .012]), m([.054, 1.565, -.018]), .012, .014, .02);
  cone('chest', m([.03, 1.485, -.034]), m([.125, 1.43, -.03]), .032, .034, .035);
});
cone('neck', [0, 1.44, -.032], [0, 1.555, -.014], .058, .052, .03);

// torso
ell('chest', [0, 1.3, -.012], [.142, .15, .098], .03);
ell('spine', [0, 1.195, -.004], [.13, .12, .091], .035);
ell('spine', [0, 1.09, .002], [.121, .12, .085], .035);
ell('spine', [0, 1.075, .026], [.088, .1, .06], .035);
ell('pelvis', [0, .975, -.004], [.15, .095, .096], .035);
pair((s, m) => {
  ell('chest', m([.068, 1.322, .056]), [.074, .06, .027], .04);
  cone('chest', m([.045, 1.422, -.025]), m([.16, 1.412, -.022]), .04, .042, .035);
  ell('chest', m([.106, 1.245, -.034]), [.043, .12, .058], .035);
  ell('chest', m([.076, 1.33, -.08]), [.054, .078, .026], .03);
  ell('pelvis', m([.104, .935, -.002]), [.066, .08, .08], .035);
  ell('pelvis', m([.068, .908, -.064]), [.076, .082, .066], .03);
});
cone('chest', [0, 1.4, -.13], [0, 1.03, -.112], .013, .013, .03, true);
cone('chest', [0, 1.36, .108], [0, 1.24, .106], .007, .007, .02, true);

// arms
const U = unit(sub(E, S)), F = unit(sub(W, E));
pair((s, m) => {
  const at = (o, d, l, x = 0, z = 0) => m(add(add(o, d, l), [x, 0, z]));
  ell('arm' + s, m([.19, 1.384, -.018]), [.05, .068, .055], .035);
  cone('arm' + s, m(S), m(E), .045, .035);
  ell('arm' + s, at(S, U, .165, 0, .014), [.036, .08, .036]);
  ell('arm' + s, at(S, U, .15, .002, -.018), [.036, .09, .035]);
  cone('fore' + s, m(E), m(W), .0365, .0235);
  ell('fore' + s, at(E, F, .07, .002, .002), [.04, .076, .041]);
  ell('hand' + s, m(W), [.019, .024, .027], .015);
  ell('hand' + s, at(W, D, .056), [.0145, .053, .04], .014);
  ell('hand' + s, at(W, D, .044, -.006, .024), [.0155, .032, .019], .012);
  const d1 = unit(add(D, [-.12, 0, 0])), d2 = unit(add(D, [-.3, 0, 0]));
  [[.029, .038, .037, .0092], [.0095, .044, .041, .0094], [-.0105, .041, .039, .009], [-.029, .032, .031, .008]].forEach(([z, l1, l2, r]) => {
    const b = add(add(W, D, .096 - Math.abs(z) * .12), [0, 0, z]), j = add(b, d1, l1), t = add(j, d2, l2);
    cone('fing' + s, m(b), m(j), r, r * .9, .005);
    cone('tip' + s, m(j), m(t), r * .9, r * .72, .004);
  });
  const t0 = add(add(W, D, .03), [-.005, 0, .03]), t1 = add(add(W, D, .072), [-.012, 0, .054]), t2 = add(t1, unit(add(D, [-.22, 0, .22])), .03);
  cone('thumb' + s, m(t0), m(t1), .0135, .0108, .01);
  cone('thumb' + s, m(t1), m(t2), .0108, .0085, .004);
});

// legs
pair((s, m) => {
  const th = 'thigh' + s, sh = 'shin' + s, ft = 'foot' + s;
  cone(th, m([.1, .87, -.002]), m([.098, .52, .006]), .081, .052, .03);
  ell(th, m([.102, .715, .028]), [.061, .165, .053], .03);
  ell(th, m([.07, .8, -.004]), [.046, .11, .057], .02);
  ell(th, m([.096, .7, -.028]), [.055, .15, .049], .03);
  ell(th, m([.077, .565, .028]), [.026, .045, .027], .02);
  ell(sh, m(K), [.049, .052, .05], .025);
  ell(sh, m([.098, .503, .05]), [.024, .031, .013], .018);
  cone(sh, m([.098, .47, 0]), m(A), .046, .031, .02);
  ell(sh, m([.103, .365, -.032]), [.046, .105, .041], .03);
  ell(sh, m([.085, .345, -.026]), [.028, .085, .031], .025);
  cone(sh, m([.1, .2, -.05]), m([.1, .07, -.064]), .013, .012, .02);
  ell(ft, m(A), [.033, .034, .036], .02);
  ell(ft, m([.129, .08, -.022]), [.011, .012, .012], .012);
  ell(ft, m([.071, .088, -.018]), [.011, .012, .012], .012);
  ell(ft, m([.1, .036, -.048]), [.032, .036, .037], .02);
  cone(ft, m([.102, .056, -.005]), m([.106, .03, .1]), .033, .024, .02);
  ell(ft, m([.108, .026, .098]), [.046, .021, .045], .015);
  [[.084, .135, .083, .172, .0135], [.103, .14, .103, .176, .0095], [.118, .135, .119, .166, .0088], [.131, .126, .133, .154, .0082], [.143, .112, .146, .137, .0078]]
    .forEach(([x0, z0, x1, z1, r]) => cone('toe' + s, m([x0, r + .003, z0]), m([x1, r, z1]), r, r * .86, .006));
});
prims.forEach((p) => { p.b = NAMES.indexOf(p.bone); });

function dist(p, q) {
  if (p.t === 0) {
    const x = (q[0] - p.c[0]) / p.r[0], y = (q[1] - p.c[1]) / p.r[1], z = (q[2] - p.c[2]) / p.r[2];
    const k0 = Math.sqrt(x * x + y * y + z * z), k1 = Math.hypot(x / p.r[0], y / p.r[1], z / p.r[2]);
    return k1 < 1e-6 ? -Math.min(...p.r) : k0 * (k0 - 1) / k1;
  }
  const pa = sub(q, p.a), bEnd = p.b0 ?? (p.b0 = add(p.a, p.ba));
  const y = pa[0] * p.ba[0] + pa[1] * p.ba[1] + pa[2] * p.ba[2], z = y - p.l2;
  const w = [pa[0] * p.l2 - p.ba[0] * y, pa[1] * p.l2 - p.ba[1] * y, pa[2] * p.l2 - p.ba[2] * y];
  const x2 = w[0] ** 2 + w[1] ** 2 + w[2] ** 2, y2 = y * y * p.l2, z2 = z * z * p.l2, k = Math.sign(p.rr) * p.rr * p.rr * x2;
  if (Math.sign(z) * p.a2 * z2 > k) return Math.sqrt(x2 + z2) * p.il2 - p.r2;
  if (Math.sign(y) * p.a2 * y2 < k) return Math.sqrt(x2 + y2) * p.il2 - p.r1;
  return (Math.sqrt(x2 * p.a2 * p.il2) + y * p.rr) * p.il2 - p.r1;
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const solids = prims.filter((p) => !p.cut), cuts = prims.filter((p) => p.cut);
function body(q) {
  let d = 9;
  for (const p of solids) d = smin(d, dist(p, q), p.k);
  if (q[1] > 1) for (const p of cuts) d = -smin(-d, dist(p, q), p.k);
  return d;
}
function grad(q) {
  const e = .0015;
  return unit([body([q[0] + e, q[1], q[2]]) - body([q[0] - e, q[1], q[2]]), body([q[0], q[1] + e, q[2]]) - body([q[0], q[1] - e, q[2]]), body([q[0], q[1], q[2] + e]) - body([q[0], q[1], q[2] - e])]);
}

/* ---------- which bones move a point ---------- */
function skin(q) {
  const d = new Array(NAMES.length).fill(9);
  for (const p of solids) d[p.b] = Math.min(d[p.b], dist(p, q));
  let a = 0; for (let i = 1; i < d.length; i++) if (d[i] < d[a]) a = i;
  let b = a, best = 9;
  for (let i = 0; i < d.length; i++) {
    if (i === a) continue;
    if ((PARENT[NAMES[i]] === NAMES[a] || PARENT[NAMES[a]] === NAMES[i]) && d[i] < best) { best = d[i]; b = i; }
  }
  const reach = /fing|tip|thumb|toe|hand/.test(NAMES[a]) ? .012 : .055;
  const w = Math.max(0, 1 - (best - d[a]) / reach);
  return [a, b, 1 - .5 * w * w * (3 - 2 * w)];
}

/* ---------- when each part wakes up, in story stops (0 to 8) ---------- */
const lerp = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
function wake(q, bone) {
  const n = NAMES[bone];
  if (n === 'head') return lerp(.25, .85, len(sub(q, [0, 1.66, 0])) / .13);
  if (n === 'neck') return lerp(.95, 1.2, (1.56 - q[1]) / .14);
  if (n === 'pelvis' && q[1] < .97) return lerp(3.2, 4.6, (.97 - q[1]) / .1);
  if (n === 'chest' || n === 'spine' || n === 'pelvis') {
    const back = lerp(1.15, 1.85, (1.48 - q[1]) / .55), front = lerp(2.1, 2.8, (q[1] - .9) / .4);
    return lerp(back, front, (q[2] + .05) / .07);
  }
  if (/arm|fore|hand|fing|tip|thumb/.test(n)) return lerp(3.05, 3.8, (1.44 - q[1]) / .75);
  if (/thigh/.test(n)) return lerp(4.55, 4.95, Math.abs(q[1] - .72) / .22);
  if (/shin/.test(n)) return lerp(5.0, 5.35, (.52 - q[1]) / .42);
  return lerp(6.2, 6.8, (q[2] + .08) / .26);
}

/* ---------- spread points evenly ---------- */
const fine = (q) => q[1] > 1.5 ? .0044 : (q[1] < .13 ? .0043 : (Math.abs(q[0]) > .245 && q[1] < .9 ? .0034 : .0063));
const cell = .0063, grid = new Map(), pts = [];
const key = (a, b, c) => ((a + 512) << 20) | ((b + 16) << 10) | (c + 512);
const area = solids.map((p) => p.t === 0 ? (p.r[0] * p.r[1] + p.r[1] * p.r[2] + p.r[0] * p.r[2]) * 4.2 : 6.283 * (p.r1 + p.r2) / 2 * (Math.sqrt(p.l2) + p.r1 + p.r2));
const boost = solids.map((p) => /head|hand|fing|tip|thumb|foot|toe/.test(p.bone) ? 3.2 : 1);
const weight = area.map((a, i) => a * boost[i]), total = weight.reduce((a, b) => a + b, 0);
const started = Date.now();
solids.forEach((p, i) => { p.share = Math.ceil(weight[i] / total * TARGET * 7.5); });
const jobs = [];
solids.forEach((p) => { for (let i = 0; i < p.share; i++) jobs.push(p); });
for (let i = jobs.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [jobs[i], jobs[j]] = [jobs[j], jobs[i]]; }
for (const p of jobs) {
  const z = rnd() * 2 - 1, th = rnd() * 6.2832, s = Math.sqrt(1 - z * z), dir = [s * Math.cos(th), s * Math.sin(th), z];
  let q;
  if (p.t === 0) q = [p.c[0] + dir[0] * p.r[0], p.c[1] + dir[1] * p.r[1], p.c[2] + dir[2] * p.r[2]];
  else { const t = rnd(); q = add(add(p.a, p.ba, t), dir, p.r1 + (p.r2 - p.r1) * t); }
  let d = body(q);
  if (d < -.02) continue;
  for (let i = 0; i < 4 && Math.abs(d) > .0004; i++) { q = add(q, grad(q), -d * .95); d = body(q); }
  if (Math.abs(d) > .0012) continue;
  const r = fine(q), c = q.map((x) => Math.floor(x / cell)); let ok = true;
  for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1 && ok; b++) for (let e = -1; e <= 1 && ok; e++) {
    const g = grid.get(key(c[0] + a, c[1] + b, c[2] + e));
    if (g) for (const o of g) if (len(sub(o, q)) < r) { ok = false; break; }
  }
  if (!ok) continue;
  const id = key(...c); (grid.get(id) ?? grid.set(id, []).get(id)).push(q); pts.push(q);
}

/* ---------- the path of the light, and the finer nerves ---------- */
function curve(cs, step = .0028) {
  const out = [], n = cs.length;
  for (let i = 0; i < n - 1; i++) {
    const a = cs[Math.max(0, i - 1)], b = cs[i], c = cs[i + 1], d = cs[Math.min(n - 1, i + 2)], m = Math.max(2, Math.ceil(len(sub(c, b)) / step));
    for (let j = 0; j < m; j++) {
      const t = j / m, f = (k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([f(0), f(1), f(2)]);
    }
  }
  out.push(cs[n - 1]); return out;
}
const arm = (m) => [[.09, 1.4, -.03], S, add(S, U, .15), E, add(E, F, .13), W, add(W, D, .06), add(KN, [0, 0, .012]), add(add(KN, D, .07), [-.012, 0, .02])].map(m);
const leg = (m) => [[.045, .95, -.03], [.085, .88, -.01], [.1, .72, .012], [.098, .56, .014], K, [.098, .33, .008], A, [.103, .05, .045], [.1, .024, .14]].map(m);
const id = (p) => p;
const route = [
  { u: [0, 1], pts: curve([[0, 1.665, .01], [-.03, 1.69, .03], [-.035, 1.7, -.03], [0, 1.68, -.06], [.028, 1.66, -.02], [.01, 1.64, .005], [0, 1.61, -.012], [0, 1.575, -.018]]) },
  { u: [1, 2], pts: curve([[0, 1.575, -.018], [0, 1.5, -.045], [0, 1.4, -.06], [0, 1.28, -.078], [0, 1.16, -.066], [0, 1.07, -.05]]) },
  { u: [2, 3], pts: curve([[0, 1.07, -.05], [0, 1.09, .01], [.012, 1.17, .035], [.024, 1.25, .035], [.024, 1.3, .03]]) },
  { u: [3, 4], pts: curve([[.024, 1.3, .03], [-.03, 1.37, .015], ...arm(flip)]) },
  { u: [5, 6], pts: curve([[-.1, .7, .02], [-.098, .8, .005], [-.07, .9, -.01], [0, 1.0, 0]]) },
  { u: [6, 7], pts: curve([[0, 1.0, 0], ...leg(flip)]) }
];
const nerve = [];
const lay = (cs, u0, u1, rank) => { const n = cs.length; cs.forEach((q, i) => nerve.push({ q, u: u0 + (u1 - u0) * i / (n - 1), rank })); };
for (const r of route) lay(r.pts, r.u[0], r.u[1], 0);
lay(curve([[0, 1.07, -.05], [0, .99, -.055], [0, .94, -.045]]), 1.9, 2.1, 1);
lay(curve(arm(id)), 3.2, 4, 1);
lay(curve([[0, .96, -.05], ...leg(id)]), 5.9, 7, 1);
for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
  const y = 1.4 - i * .032, w = .085 + .045 * Math.sin((i + 1.5) / 9 * 2.4);
  lay(curve([[0, y, -.07], [s * w * .7, y - .01, -.075], [s * w, y - .035, -.005], [s * w * .75, y - .055, .06], [s * w * .28, y - .05, .082]], .004), 1.2 + i * .07, 2.7 + i * .02, 2);
}
for (let i = 0; i < 26; i++) {
  const a = i / 26 * 6.283 * 2.4, h = -.9 + 1.7 * ((i * 7) % 26) / 26, r = Math.sqrt(1 - h * h);
  const tip = [Math.cos(a) * r * .062, 1.655 + h * .075, -.012 + Math.sin(a) * r * .082];
  lay(curve([[0, 1.625, -.01], [tip[0] * .45 + (rnd() - .5) * .02, 1.65 + h * .03, tip[2] * .5], tip], .0035), .1, .85, 2);
}
pair((s, m) => {
  const twig = (o, n, spread, long, u) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283, d = [Math.cos(a) * spread, -long, Math.sin(a) * spread]; lay(curve([o, add(add(o, d, .5), [d[0] * .25, 0, d[2] * .25]), add(o, d)].map(m), .004), u, u + .3, 2); } };
  twig(add(S, U, .04), 5, .024, .19, 3.3); twig(add(E, F, .02), 5, .018, .17, 3.6);
  twig([.1, .83, 0], 7, .04, .26, s === 'R' ? 4.7 : 5.1); twig([.1, .45, -.012], 6, .024, .27, s === 'R' ? 6.4 : 6.4);
  for (const z of [.03, .01, -.01, -.029]) lay(curve([W, add(add(W, D, .06), [0, 0, z * .6]), add(add(W, D, .1), [-.003, 0, z]), add(add(W, D, .165), [-.018, 0, z])].map(m), .003), 3.8, 4, 2);
  for (const x of [.084, .103, .119, .133]) lay(curve([A, [x, .045, .05], [x, .018, .13]].map(m), .004), 6.8, 7, 2);
});

/* ---------- save ---------- */
function pack(list, normalOf, metaOf) {
  const n = list.length, pos = new Int16Array(n * 3), nor = new Int8Array(n * 4), meta = new Uint8Array(n * 4);
  list.forEach((o, i) => {
    const q = o.q ?? o, [a, b, w] = skin(q), g = normalOf(o, q);
    for (let k = 0; k < 3; k++) { pos[i * 3 + k] = Math.round(q[k] / 2 * 32767); nor[i * 4 + k] = Math.round(g[k] * 127); }
    nor[i * 4 + 3] = o.rank ?? 0;
    meta.set([a, b, Math.round(w * 255), Math.round(metaOf(o, q, a) / 8 * 255)], i * 4);
  });
  const padded = Buffer.alloc(Math.ceil(n * 6 / 4) * 4); Buffer.from(pos.buffer).copy(padded);
  return Buffer.concat([padded, Buffer.from(nor.buffer), Buffer.from(meta.buffer)]);
}
mkdirSync('public/story', { recursive: true }); mkdirSync('src/stage', { recursive: true });
writeFileSync('public/story/body.bin', pack(pts, (o, q) => grad(q), (o, q, b) => wake(q, b)));
writeFileSync('public/story/nerves.bin', pack(nerve, () => [0, 0, 0], (o) => o.u));
const thin = (r) => r.pts.filter((_, i) => i % 5 === 0 || i === r.pts.length - 1).map((q) => { const [a, b, w] = skin(q); return [...q.map((x) => +x.toFixed(4)), a, b, +w.toFixed(3)]; });
writeFileSync('src/stage/rig.json', JSON.stringify({
  bones: NAMES.map((n) => ({ name: n, parent: PARENT[n] ? NAMES.indexOf(PARENT[n]) : -1, at: PIVOT[n].map((x) => +x.toFixed(4)) })),
  route: route.map((r) => ({ u: r.u, pts: thin(r) })), points: pts.length, nerves: nerve.length
}));
console.log(`${pts.length} body points, ${nerve.length} nerve points, ${((Date.now() - started) / 1000).toFixed(1)}s`);
