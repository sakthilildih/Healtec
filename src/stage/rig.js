// The skeleton of the person: poses, hands and feet that find their place, walking and jogging.
import { Euler, MathUtils, Matrix4, Quaternion, Vector3 } from 'three';
import data from './rig.json';

const RAD = Math.PI / 180, V = (...a) => new Vector3(...a);
export const BONES = data.bones.map((b) => ({ ...b, at: new Vector3(...b.at) }));
export const ID = Object.fromEntries(BONES.map((b, i) => [b.name, i]));
const ROUTE = data.route;
for (const b of BONES) { b.off = b.parent < 0 ? V() : b.at.clone().sub(BONES[b.parent].at); b.back = new Matrix4().makeTranslation(-b.at.x, -b.at.y, -b.at.z); }

export const mix = MathUtils.lerp;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------- a pose is one rotation per bone ---------- */
const euler = new Euler();
export const turn = (q, x = 0, y = 0, z = 0) => q.setFromEuler(euler.set(x * RAD, y * RAD, z * RAD, 'YXZ'));
// { thigh: [x, y, z] } sets both sides, mirrored. { thighL: … } sets one side.
export function pose(spec, base) {
  const q = base ? base.map((x) => x.clone()) : BONES.map(() => new Quaternion());
  for (const [name, r] of Object.entries(spec)) {
    if (ID[name] !== undefined) turn(q[ID[name]], ...r);
    else { turn(q[ID[name + 'L']], ...r); turn(q[ID[name + 'R']], r[0], -(r[1] ?? 0), -(r[2] ?? 0)); }
  }
  return q;
}
export const blend = (out, a, b, t) => { for (let i = 0; i < out.length; i++) out[i].slerpQuaternions(a[i], b[i], t); return out; };
export const grip = (a, b, thumb = 0) => ({ fing: [0, 0, -a], tip: [0, 0, -b], thumb: [0, 0, thumb] });

/* ---------- bones to matrices ---------- */
const ONE = V(1, 1, 1), local = new Matrix4(), va = V(), vb = V();
export class Rig {
  constructor() {
    this.q = BONES.map(() => new Quaternion()); this.root = V(0, .95, 0);
    this.world = BONES.map(() => new Matrix4()); this.skin = BONES.map(() => new Matrix4());
  }
  set(q) { this.q.forEach((x, i) => x.copy(q[i])); return this; }
  solve() {
    BONES.forEach((b, i) => {
      if (b.parent < 0) this.world[i].compose(this.root, this.q[i], ONE);
      else this.world[i].multiplyMatrices(this.world[b.parent], local.compose(b.off, this.q[i], ONE));
      this.skin[i].multiplyMatrices(this.world[i], b.back);
    });
    return this;
  }
  at(name, out = V()) { return out.setFromMatrixPosition(this.world[ID[name]]); }
  // Where a spot on the body, given as it is when standing straight, is right now
  spot(name, x, y, z, out = V()) { return out.set(x, y, z).applyMatrix4(this.skin[ID[name]]); }
  // The same for a point stored as [x, y, z, boneA, boneB, weight]
  point(s, out = V()) {
    va.set(s[0], s[1], s[2]).applyMatrix4(this.skin[s[3]]);
    return out.set(s[0], s[1], s[2]).applyMatrix4(this.skin[s[4]]).lerp(va, s[5]);
  }
  lowest() { let y = 9; for (const [bone, p] of FEET) y = Math.min(y, vb.copy(p).applyMatrix4(this.skin[ID[bone]]).y); return y; }
  land(floor = 0) { this.solve(); this.root.y += floor - this.lowest(); return this.solve(); }
  // Bends an arm or a leg so that the wrist or ankle reaches a place. `way` is where the elbow or knee points.
  reach(limb, to, way) {
    const [a, b, c, parent] = LIMB[limb], inv = R.inv.copy(this.world[parent]).invert();
    const dir = R.dir.copy(to).applyMatrix4(inv).sub(BONES[a].off), hint = R.hint.copy(way).transformDirection(inv);
    const l1 = BONES[b].off.length(), l2 = BONES[c].off.length(), d = clamp(dir.length(), .1, (l1 + l2) * .998); dir.normalize();
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    hint.addScaledVector(dir, -hint.dot(dir)).normalize();
    const joint = R.joint.copy(dir).multiplyScalar(along).addScaledVector(hint, out), end = R.end.copy(dir).multiplyScalar(d).sub(joint).normalize();
    this.q[a].setFromUnitVectors(R.u.copy(BONES[b].off).normalize(), joint.normalize());
    R.g.setFromUnitVectors(R.u.copy(BONES[c].off).normalize(), end);
    this.q[b].copy(this.q[a]).invert().multiply(R.g); return this;
  }
  // Turns a hand, foot or head to a direction in the room. Call solve() first.
  aim(name, q) { const i = ID[name]; this.world[BONES[i].parent].decompose(R.dir, R.g, R.u); this.q[i].copy(R.g).invert().multiply(q); return this; }
}
const R = { inv: new Matrix4(), g: new Quaternion(), dir: V(), hint: V(), joint: V(), end: V(), u: V() };
const LIMB = Object.fromEntries(['L', 'R'].flatMap((s) => [['arm' + s, ['arm' + s, 'fore' + s, 'hand' + s, 'chest'].map((n) => ID[n])], ['leg' + s, ['thigh' + s, 'shin' + s, 'foot' + s, 'pelvis'].map((n) => ID[n])]]));
const FEET = ['L', 'R'].flatMap((s) => { const x = s === 'L' ? .1 : -.1; return [['foot' + s, V(x, .002, -.075)], ['foot' + s, V(x, .004, .11)], ['toe' + s, V(x, .002, .165)]]; });

/* ---------- standing ---------- */
export const stand = pose({ neck: [2], arm: [2, 0, -6], fore: [-10], hand: [0, 18, 0], ...grip(14, 20), thigh: [-1, 3], shin: [2], foot: [-1, 4] });
const greet = pose({ pelvis: [2], chest: [3, 10], head: [0, -6] }, stand);
{ // the right hand held out to the reader
  const r = new Rig().set(greet); r.solve().reach('armR', V(-.36, 1.09, .42), V(-.6, -1, -.4)); greet.forEach((x, i) => x.copy(r.q[i]));
  turn(greet[ID.handR], -6, -80); turn(greet[ID.fingR], 0, 0, 4); turn(greet[ID.tipR], 0, 0, 8); turn(greet[ID.thumbR], 0, 0, -10);
}
const sway = new Quaternion();
export function breathe(rig, time, deep = .35) { // a small movement of the chest
  const b = Math.sin(time * 1.7) * deep;
  rig.q[ID.chest].multiply(turn(sway, -b)); rig.q[ID.neck].multiply(turn(sway, b * .8));
}

/* ---------- walking and jogging, from standard human gait angles ---------- */
const WALK = { hip: [30, 25, 16, 6, -4, -10, -3, 14, 28, 33], knee: [5, 16, 16, 9, 5, 10, 35, 61, 50, 18], ankle: [0, -4, 2, 7, 10, 5, -16, -8, 0, 1], toe: [0, 0, 0, 0, 6, 24, 22, 4, 0, 0] };
const JOG = { hip: [32, 27, 16, 3, -9, -7, 12, 33, 42, 38], knee: [15, 33, 37, 25, 15, 36, 76, 92, 68, 28], ankle: [2, 9, 15, 6, -15, -20, -8, 0, 3, 3], toe: [0, 0, 0, 8, 18, 6, 0, 0, 0, 0] };
export function cycle(t, v) { // a smooth curve through ten samples, once round per step pair
  const n = v.length, f = ((t % 1) + 1) % 1 * n, i = Math.floor(f), x = f - i, a = v[(i + n - 1) % n], b = v[i], c = v[(i + 1) % n], d = v[(i + 2) % n];
  return .5 * (2 * b + (c - a) * x + (2 * a - 5 * b + 4 * c - d) * x * x + (3 * b - a - 3 * c + d) * x ** 3);
}
export const kneeBend = (phase) => cycle(phase, WALK.knee);
const SIDES = [['R', 0, -1], ['L', .5, 1]];
export function gait(phase, q, size = 1) {
  const c = Math.cos(phase * Math.PI * 2) * size, two = Math.cos(phase * Math.PI * 4 - .6), set = (n, ...a) => turn(q[ID[n]], ...a);
  set('pelvis', 3, 5 * c, 1.6 * Math.sin(phase * Math.PI * 2)); set('spine', 1, -4 * c); set('chest', 1 + two, -7 * c); set('neck', -2, 3 * c); set('head', -1 - two, 3 * c);
  for (const [s, k, m] of SIDES) {
    const p = phase + k, sw = Math.cos(p * Math.PI * 2 - .15) * size;
    set('thigh' + s, -cycle(p, WALK.hip) * size - 3, 2 * m); set('shin' + s, cycle(p, WALK.knee) * mix(1, size, .6)); set('foot' + s, -cycle(p, WALK.ankle) * size, 4 * m); set('toe' + s, -cycle(p, WALK.toe));
    set('arm' + s, 2 + 19 * sw, 0, -5 * m); set('fore' + s, -20 + 11 * sw); set('hand' + s, 0, 18 * m); set('fing' + s, 0, 0, -18 * m); set('tip' + s, 0, 0, -22 * m); set('thumb' + s);
  }
  return q;
}
export function jog(phase, q) {
  const c = Math.cos(phase * Math.PI * 2), two = Math.cos(phase * Math.PI * 4 - .9), set = (n, ...a) => turn(q[ID[n]], ...a);
  set('pelvis', 8, 7 * c, 2 * Math.sin(phase * Math.PI * 2)); set('spine', 2, -6 * c); set('chest', 2 + two, -11 * c); set('neck', -5, 5 * c); set('head', -4 - two, 5 * c);
  for (const [s, k, m] of SIDES) {
    const p = phase + k, sw = Math.cos(p * Math.PI * 2 - .1);
    set('thigh' + s, -cycle(p, JOG.hip) - 8, 2 * m); set('shin' + s, cycle(p, JOG.knee)); set('foot' + s, -cycle(p, JOG.ankle), 3 * m); set('toe' + s, -cycle(p, JOG.toe));
    set('arm' + s, 14 + 33 * sw, 0, -9 * m); set('fore' + s, -84 + 14 * sw, 0, 12 * m); set('hand' + s, 0, 10 * m); set('fing' + s, 0, 0, -48 * m); set('tip' + s, 0, 0, -58 * m); set('thumb' + s, 0, 0, 10 * m);
  }
  return q;
}
// How far the floor moves back during one full cycle, so that feet do not slide
export function stride(fn, a = .1, b = .4) {
  const r = new Rig(), z = (p) => { fn(p, r.q); r.root.set(0, 0, 0); return r.solve().at('footR').z; };
  return (z(a) - z(b)) / (b - a);
}
export const STRIDE = 1.16;

/* ---------- the ending: one step, then walking away, then the greeting ---------- */
const stepQ = BONES.map(() => new Quaternion()), foot = V(); let gone = 0;
export function leave(rig, S, walked) {
  if (S > 10.5) { rig.set(greet).root.set(0, .95, 0); return rig.land(); }
  const step = smooth(7.3, 7.62, S), phase = S < 8 ? mix(.6, 1, smooth(7.28, 7.98, S)) : 1 + walked;
  blend(rig.q, stand, gait(phase, stepQ), step);
  if (S < 8) { rig.root.set(0, 0, 0); rig.solve().at('footL', foot); rig.root.set(0, 0, -.024 - foot.z); return rig.land(); } // the left foot stays planted
  if (!gone) { const r = new Rig(); leave(r, 7.9999, 0); gone = r.root.z; }
  rig.root.set(0, 0, gone + walked * STRIDE); return rig.land();
}
// One of the other walkers
export function stroll(rig, phase, x, z) { gait(phase, rig.q); rig.root.set(x, 0, z); return rig.land(); }

/* ---------- the way of the light inside the body: .5 brain, 2 spine, 3 heart, 4 hand, 5 thigh, 6 whole body, 7 foot ---------- */
const tmp = V();
export function along(rig, S, out) {
  const s = clamp(S, 0, 7), r = ROUTE.find((k) => s >= k.u[0] && s <= k.u[1]);
  if (r) {
    const f = (s - r.u[0]) / (r.u[1] - r.u[0]) * (r.pts.length - 1), i = Math.min(r.pts.length - 2, Math.floor(f));
    rig.point(r.pts[i], out); return out.lerp(rig.point(r.pts[i + 1], tmp), f - i);
  }
  // From the hand to the thigh
  rig.point(ROUTE[3].pts.at(-1), out); return out.lerp(rig.point(ROUTE[4].pts[0], tmp), smooth(4.05, 4.95, s));
}
// The message to move: from the brain, down the back, into one leg. k runs from 0 to 1.
const WAY = [['head', 0, 1.66, .0], ['neck', 0, 1.5, -.02], ['chest', 0, 1.33, -.05], ['spine', 0, 1.12, -.05], ['pelvis', .02, .98, -.03], ['thigh', .092, .86, 0], ['thigh', .098, .56, .01], ['shin', .1, .42, .01], ['shin', .1, .12, -.01], ['foot', .104, .03, .07]];
const near = V(), far = V();
export function message(rig, side, k, out) {
  const m = side === 'L' ? 1 : -1, put = (i, v) => { const [b, x, y, z] = WAY[clamp(i, 0, WAY.length - 1)]; return rig.spot(ID[b] === undefined ? b + side : b, x * m, y, z, v); };
  const f = clamp(k) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(f)); return out.copy(put(i, near)).lerp(put(i + 1, far), f - i);
}
