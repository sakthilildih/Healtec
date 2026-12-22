// What the person does at each of the seven groups, and the equipment drawn around them.
// The person faces +z. Their left side is +x. Sizes are in metres.
import { Euler, Matrix4, Quaternion, Vector3, Vector4 } from 'three';
import { ID, STRIDE, breathe, clamp, gait, grip, jog, kneeBend, message, mix, pose, smooth, stand, stride, turn } from './rig.js';
import { KIND, bent } from './kit.js';

const V = (...a) => new Vector3(...a), Q = (...a) => turn(new Quaternion(), ...a), TAU = Math.PI * 2, wrap = (x) => ((x % 1) + 1) % 1;
const v1 = V(), v2 = V(), v3 = V(), q1 = new Quaternion(), q2 = new Quaternion(), ONE = V(1, 1, 1), Y = V(0, 1, 0);
const both = (fn) => { fn(1, 'L'); fn(-1, 'R'); };
const still = (rig) => { rig.root.set(0, .95, 0); return rig.land(); };

/* ---------- 0. Standing: the opening ---------- */
const standing = {
  nerves: 1,
  pose(rig, t, calm) { rig.set(stand); if (!calm) breathe(rig, t); still(rig); },
  light: (rig, t, out) => rig.spot('chest', 0, 1.3, .02, out)
};

/* ---------- 1. Neuro rehabilitation: walking again, held by a support frame and guided by robot legs ---------- */
const slowly = (p, q) => gait(p, q, .74), SLOW = stride(slowly);
const railL = Q(-14, 10, 8), railR = Q(-14, -10, -8);
const neuro = {
  view: { at: [0, 1.06, -.02], turn: .72, up: .1, wide: 1.6, tall: 2.44 }, still: 1.25, nerves: 1,
  skins: ['chest', 'pelvis', 'thighL', 'shinL', 'footL', 'thighR', 'shinR'],
  gear(k) {
    const wide = k.gap, fine = wide * .8;
    both((s) => {
      k.tube(bent([[s * .39, .075, -.64], [s * .39, .075, .62]]), .024);
      for (const z of [-.6, .58]) k.hoop([s * .39, .05, z], 'x', .045, .012).disc([s * .39, .05, z], 'x', .03);
      k.tube(bent([[s * .39, .075, -.5], [s * .39, 2.16, -.46], [s * .13, 2.2, -.2], [s * .13, 2.2, .1]], .22), .023);
      k.tube(bent([[s * .39, .99, -.49], [s * .39, .99, .46], [s * .39, .1, .56]], .14), .019);
      k.tube([[s * .19, 2.13, 0], [s * .125, 1.475, -.015]], .0075, { a: 1, b: 0, w: (e) => e, kind: KIND.tool }); // strap to the shoulder
      k.tube(bent([[s * .075, 1.2, .112], [s * .1, 1.38, .1], [s * .105, 1.482, -.01], [s * .1, 1.38, -.125], [s * .075, 1.2, -.125]], .08), .0095, { a: 1, kind: KIND.tool });
      // robot leg: hip, thigh, knee, shin, ankle
      const [th, sh] = s > 0 ? [{ a: 3, kind: KIND.tool }, { a: 4, kind: KIND.tool }] : [{ a: 6, kind: KIND.tool }, { a: 7, kind: KIND.tool }], x = (d) => s * d;
      k.gap = fine; k.tube([[x(.192), .93, 0], [x(.176), .5, .008]], .017, th).tube([[x(.176), .5, .008], [x(.158), .1, -.022]], .015, sh);
      k.hoop([x(.205), .93, 0], 'x', .046, .008, th).disc([x(.21), .93, 0], 'x', .04, th).hoop([x(.188), .5, .008], 'x', .042, .008, th).disc([x(.194), .5, .008], 'x', .036, th).hoop([x(.166), .095, -.022], 'x', .028, .007, sh).disc([x(.17), .095, -.022], 'x', .023, sh);
      k.hoop([x(.1), .7, .002], 'y', .09, .011, th).hoop([x(.101), .3, -.024], 'y', .066, .011, sh); k.gap = wide;
    });
    for (const y of [.42, 1.5]) k.tube([[-.39, y, -.485], [.39, y, -.485]], .018);
    k.tube([[-.24, 2.17, 0], [.24, 2.17, 0]], .017).tube([[-.13, 2.2, .1], [.13, 2.2, .1]], .02);
    for (const y of [1.185, 1.21]) k.hoop([0, y, -.008], 'y', .165, .012, { a: 1, kind: KIND.tool }, .121); for (const y of [.96, .99]) k.hoop([0, y, -.006], 'y', .179, .012, { a: 2, kind: KIND.tool }, .129);
  },
  pose(rig, t) {
    const p = this.p = t * .3; slowly(p, rig.q); rig.root.set(0, .95, 0); rig.land();
    both((s, n) => rig.reach('arm' + n, v1.set(s * .385, 1.045, .17), v2.set(s * .5, -.7, -1))); rig.solve();
    rig.aim('handL', railL).aim('handR', railR); both((s, n) => { turn(rig.q[ID['fing' + n]], 0, 0, -s * 58); turn(rig.q[ID['tip' + n]], 0, 0, -s * 62); }); rig.solve();
  },
  roll: (t) => t * .3 * SLOW,
  tie: (rig, t, out) => rig.spot('head', 0, 1.65, 0, out),
  // The message to move runs from the brain to the leg that is about to step
  light(rig, t, out) {
    const f = wrap(this.p - .3) * 2, side = f < 1 ? 'R' : 'L', k = f % 1; this.on = smooth(0, .12, k) * (1 - smooth(.86, 1, k)); this.k = k;
    return message(rig, side, k, out);
  },
  glow(G) { G[ID.head] = .3 + .5 * (1 - smooth(.05, .5, this.k)) + .3 * smooth(.8, 1, this.k); }
};

/* ---------- 2. Pain management: on the treatment table, a hand-piece working along the back ---------- */
const prone = pose({ pelvis: [90], chest: [-2], neck: [-3], head: [3], arm: [-92, 0, 9], fore: [-86], hand: [0, 90, 0], ...grip(8, 12), thigh: [1, -3, 2], shin: [7], foot: [54, -8] });
const TOP = .665;
const pain = {
  view: { at: [0, .7, -.05], turn: 1.08, up: .42, wide: 2.06, tall: 1.66 }, still: 1.2, size: .9, nerves: .5,
  parts: 1,
  gear(k) {
    k.box([0, TOP - .04, -.66], [.56, .08, 1.02], .034).box([0, TOP - .04, .165], [.56, .08, .58], .034);
    k.tube(bent([[.1, TOP - .03, .49], [.115, TOP - .03, .8], [-.115, TOP - .03, .8], [-.1, TOP - .03, .49]], .11), .036);
    both((s) => {
      k.box([s * .235, .405, .56], [.12, .045, .4], .02).tube(bent([[s * .235, .385, .5], [s * .2, .3, .2], [s * .1, .3, .1]], .08), .013);
      k.tube([[s * .22, TOP - .1, -1.14], [s * .22, TOP - .1, .46]], .015);
    });
    k.box([0, .33, -.2], [.26, .46, .46], .05).box([0, .045, -.2], [.52, .07, 1.2], .03);
    // the unit, its screen and the hand-piece
    k.disc([.66, .02, .02], 'y', .2).hoop([.66, .025, .02], 'y', .2, .014).tube([[.66, .03, .02], [.66, .94, .02]], .022);
    const tilt = new Euler(0, 0, .3); k.box([.66, 1.08, .02], [.05, .27, .4], .022, { tilt }).screen([.628, 1.09, .02], [.32, .2], 'x', tilt, 22, 13);
    k.tube(bent([[.66, 1.2, .02], [.6, 1.55, .04], [.2, 1.5, .06], [0, 1.28, .06], [0, 1.1, .06]], .3), .012, { a: 1, b: 0, w: (e) => e ** 1.6 });
    const tool = { a: 1, kind: KIND.tool }; k.tube([[0, 1.13, .06], [0, .965, .06]], .029, tool).tube([[0, .965, .06], [0, .905, .06]], (e) => .031 + .024 * e, tool).hoop([0, .9, .06], 'y', .056, .009, tool);
  },
  pose(rig, t, calm) { rig.set(prone); if (!calm) breathe(rig, t, .5); rig.root.set(0, TOP + .098, -.06); rig.solve(); this.z = .19 * Math.sin(t * .55); },
  move(M) { M[1].makeTranslation(0, .03 * smooth(0, .19, this.z) - .008, this.z); },
  light(rig, t, out) { return out.set(0, .872 + .03 * smooth(0, .19, this.z), .06 + this.z); },
  glow(G) { G[ID.spine] = .16; G[ID.chest] = .12; }, wave: 1
};

/* ---------- 3. Cardio pulmonary rehab: cycling with a breathing mask while heart and lungs are read ---------- */
const CRANK = V(0, .345, .1), ARM = .15, SADDLE = V(0, 1.055, -.2), BEAT = 1.2;
const ride = pose({ pelvis: [15], spine: [9], chest: [7], neck: [-12], head: [-10], ...grip(58, 64, 12) });
const barL = Q(-62, 0, 62), barR = Q(-62, 0, -62);
const foot = new Quaternion(), ankle = V();
const beat = (x) => { const h = (c, w) => Math.exp(-(((x - c) / w) ** 2)); return .1 * h(.14, .03) - .1 * h(.262, .012) + h(.3, .014) - .24 * h(.338, .014) + .22 * h(.56, .052); }; // the shape of one heartbeat
const cardio = {
  view: { at: [0, .95, .1], turn: 1.02, up: .1, wide: 1.7, tall: 1.98 }, still: .3, size: .42,
  parts: 4, skins: ['head', 'chest'],
  gear(k) {
    both((s) => { k.tube([[s * .01, .075, -.5], [s * .25, .075, -.5]], .022).tube([[s * .01, .075, .66], [s * .25, .075, .66]], .022).disc([s * .27, .06, -.5], 'x', .035).disc([s * .27, .06, .66], 'x', .035); });
    k.tube([[0, .085, -.5], [0, .085, .66]], .026).tube(bent([[0, .1, -.04], [0, .345, .02], [0, .985, -.21]], .1), .028);
    k.box([0, .345, .27], [.13, .32, .62], .06).hoop([0, .345, .44], 'x', .235, .014).hoop([0, .345, .44], 'x', .06, .01);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; k.tube([[-.075, .345 + .06 * Math.sin(a), .44 + .06 * Math.cos(a)], [-.075, .345 + .225 * Math.sin(a), .44 + .225 * Math.cos(a)]], .007, { a: 3 }); }
    k.box([0, 1.0, -.22], [.17, .055, .27], .027).box([0, 1.0, -.1], [.075, .045, .16], .022);
    k.tube(bent([[0, .46, .42], [0, 1.16, .33]], .1), .024);
    both((s) => k.tube(bent([[0, 1.16, .33], [s * .2, 1.17, .33], [s * .22, 1.2, .22], [s * .215, 1.215, .12]], .06), .0135));
    const tilt = new Euler(-.5, 0, 0); k.box([0, 1.3, .39], [.27, .19, .035], .016, { tilt }).screen([0, 1.31, .366], [.22, .14], 'z', tilt, 18, 11);
    // cranks and pedals
    k.disc([.07, .345, .1], 'x', .05, { a: 1 }).disc([-.07, .345, .1], 'x', .05, { a: 1 }).tube([[.085, .345, .1], [.085, .345 + ARM, .1]], .012, { a: 1 }).tube([[-.085, .345, .1], [-.085, .345 - ARM, .1]], .012, { a: 1 });
    k.box([.125, 0, 0], [.085, .02, .1], .009, { a: 2 }).box([-.125, 0, 0], [.085, .02, .1], .009, { a: 4 });
    // mask, hose and the reading that runs behind
    const m = { a: 5, kind: KIND.tool }, p = V(), n = V(); for (let i = 0; i < 240; i++) { const y = 1 - (i + .5) / 240, r = Math.sqrt(1 - y * y), a = i * 2.39996; n.set(Math.cos(a) * r, Math.sin(a) * r, y); p.set(n.x * .043, 1.578 + n.y * .05, .078 + n.z * .066); k.put(p, n, m); }
    both((s) => k.tube([[s * .042, 1.585, .085], [s * .078, 1.61, .01], [s * .05, 1.63, -.105]], .0055, m));
    k.tube(bent([[0, 1.565, .14], [.0, 1.5, .26], [.3, 1.2, .42], [.42, .98, .4]], .16), .0135, { a: 5, b: 0, w: (e) => 1 - smooth(0, .7, e), kind: KIND.flow });
    // lungs, windpipe and heart, inside the chest
    const c = { a: 6 }; both((s) => { k.egg([s * .07, 1.275, -.008], [.047, .235, .058], 620, (v) => v < .3 ? .8 + .2 * Math.sin(v / .3 * Math.PI / 2) : Math.sqrt(Math.max(0, 1 - ((v - .3) / .7) ** 2.4)), { ...c, kind: KIND.lung }); k.tube(bent([[0, 1.36, .004], [s * .03, 1.325, .0], [s * .066, 1.27, -.004]], .03), .0055, { ...c, kind: KIND.lung }); });
    k.tube([[0, 1.49, .02], [0, 1.36, .004]], .009, { ...c, kind: KIND.lung }).egg([.02, 1.252, .042], [.034, .082, .03], 300, (v) => Math.sin(Math.PI * Math.min(1, v * .8 + .16)) ** .7, { ...c, kind: KIND.heart });
    const none = V(0, 0, 0), Z = 2.7, wire = []; for (let i = 0; i <= 900; i++) wire.push([.62, 1.34 + .34 * beat(i / 300 % 1), Z * (i / 900 - .5)]); k.walk(wire, .0052, (p) => k.put(p, none, { kind: KIND.trace }, p.z / Z + .5));
  },
  pose(rig, t, calm) {
    const a = this.a = t * .82 * TAU; rig.set(ride); rig.root.copy(SADDLE); if (!calm) { rig.root.x = .008 * Math.sin(a); breathe(rig, t * 1.5, .9); } rig.solve();
    both((s, n) => {
      const b = a + (s > 0 ? 0 : Math.PI), pitch = 14 + 13 * Math.sin(b - .5); turn(foot, pitch); v1.set(0, .07, -.13).applyQuaternion(foot);
      ankle.set(s * .122, CRANK.y + ARM * Math.cos(b), CRANK.z + ARM * Math.sin(b)).add(v1); rig.reach('leg' + n, ankle, v2.set(s * .06, .25, 1));
      rig.reach('arm' + n, v1.set(s * .222, 1.262, .1), v2.set(s * .7, -.8, -.5));
    });
    rig.solve(); both((s, n) => { const b = a + (s > 0 ? 0 : Math.PI); rig.aim('foot' + n, turn(foot, 14 + 13 * Math.sin(b - .5))); }); rig.aim('handL', barL).aim('handR', barR); rig.solve();
  },
  move(M) {
    const a = this.a; M[1].makeTranslation(CRANK.x, CRANK.y, CRANK.z).multiply(m1.makeRotationX(a)).multiply(m2.makeTranslation(-CRANK.x, -CRANK.y, -CRANK.z));
    M[2].makeTranslation(0, CRANK.y + ARM * Math.cos(a), CRANK.z + ARM * Math.sin(a)); M[4].makeTranslation(0, CRANK.y - ARM * Math.cos(a), CRANK.z - ARM * Math.sin(a));
    M[3].makeTranslation(0, .345, .44).multiply(m1.makeRotationX(a * 1.6)).multiply(m2.makeTranslation(0, -.345, -.44));
  },
  phase: (t) => t * BEAT,
  light(rig, t, out) { const b = wrap(t * BEAT - .3); this.pulse = Math.exp(-b * 9) + .55 * Math.exp(-(((b - .28) * 9) ** 2)); this.swell = 1 + .34 * this.pulse; return rig.spot('chest', .028, 1.29, .03, out); },
  xray: 1, breath: (t) => .5 + .5 * Math.sin(t * 1.5 * 1.7),
  glow(G) { G[ID.chest] = .08; for (const n of ['thighL', 'thighR']) G[ID[n]] = .1; }
};
const m1 = new Matrix4(), m2 = new Matrix4();

/* ---------- 4. Occupational therapies: seated at a table, picking up a cup, drinking, putting it back ---------- */
const DESK = .715, CUP = V(-.13, DESK, .47), HIGH = .1;
const seated = pose({ pelvis: [-3], spine: [5], chest: [4], neck: [6], head: [6], ...grip(20, 26), thigh: [-84, 5], shin: [84], foot: [0, 2] });
const flat = Q(-90, 0, 0), restL = new Quaternion().setFromAxisAngle(V(0, 0, 1), 1.35).multiply(Q(-90, -8, 0));
const fingers = V(0, -1, 0), palm = V(1, 0, 0);
const hand = {
  view: { at: [-.02, .62, .3], turn: .8, up: .3, wide: 1.58, tall: 1.8 }, still: 3.6, size: .36,
  parts: 1,
  gear(k) {
    // chair
    k.box([0, .425, -.01], [.42, .05, .42], .022).box([0, .82, -.235], [.4, .3, .035], .017);
    both((s) => { k.tube(bent([[s * .19, 0, -.2], [s * .19, .42, -.2], [s * .17, .95, -.255]], .1), .013).tube([[s * .19, .41, .17], [s * .19, 0, .19]], .013); });
    // table
    k.box([0, DESK - .014, .59], [1.12, .028, .58], .013);
    both((s) => { for (const z of [.34, .84]) k.tube([[s * .5, DESK - .03, z], [s * .52, 0, z]], .015); });
    // peg board, cones and blocks
    k.box([.3, DESK + .012, .58], [.3, .024, .3], .01);
    for (let i = 0; i < 9; i++) { const x = .205 + (i % 3) * .095, z = .485 + Math.floor(i / 3) * .095, h = [.1, .05, .1, .05, .1, .05, .1, .1, .05][i]; k.tube([[x, DESK + .024, z], [x, DESK + .024 + h, z]], .0165).disc([x, DESK + .024 + h, z], 'y', .0165, {}, .008); }
    for (let i = 0; i < 4; i++) { const y = DESK + i * .034; k.tube([[-.42, y, .68], [-.42, y + .1, .68]], (e) => .05 - .036 * e); }
    for (const [x, y, z, a] of [[-.17, 0, .77, .3], [-.05, 0, .81, -.2], [-.105, .064, .79, .1]]) k.box([x, DESK + .032 + y, z], [.062, .062, .062], .008, { tilt: new Euler(0, a, 0) }, .0125);
    // the cup, drawn at the origin and carried by its own part
    const c = { a: 1, kind: KIND.tool }; k.tube([[0, .004, 0], [0, HIGH, 0]], .04, c).disc([0, .004, 0], 'y', .038, c, .009).hoop([0, HIGH, 0], 'y', .04, .004, c); k.tube(bent([[.038, .084, 0], [.076, .082, 0], [.076, .028, 0], [.038, .026, 0]], .028), .006, c);
  },
  cup: V(), tip: new Quaternion(),
  pose(rig, t, calm) {
    const T = 8.4, k = t % T, near = smooth(0, 1.3, k) - smooth(7, 8.2, k), hold = smooth(1.15, 1.6, k) - smooth(6.4, 6.9, k), up = smooth(1.6, 3.3, k) - smooth(4.7, 6.4, k), sip = smooth(3.1, 3.7, k) - smooth(4.4, 5, k);
    this.busy = Math.max(near * .6, up); rig.set(seated).root.set(0, .555, 0); turn(rig.q[ID.neck], 8 - 6 * up); turn(rig.q[ID.head], 9 - 8 * up - 7 * sip, -7 * near * (1 - up)); turn(rig.q[ID.chest], 4 + 4 * near * (1 - up), -5 * near * (1 - up)); if (!calm) breathe(rig, t); rig.solve();
    const lips = rig.spot('head', 0, 1.566, .101, v3); this.lift = up;
    // where the cup is, and how far it tips
    turn(this.tip, -17 * sip); v1.set(-.012, -HIGH + .012, .108 - .04 * sip).applyQuaternion(this.tip).add(lips); this.cup.copy(CUP).lerp(v1, up); this.cup.y += .05 * Math.sin(Math.PI * up) * (1 - up); this.cup.z += .05 * Math.sin(Math.PI * up);
    // the right hand comes from the side, thumb up
    q1.setFromAxisAngle(Y, mix(.35, .95, up)).multiply(turn(flat, -90 - 27 * up)); q2.copy(this.tip).multiply(q1); this.hand = q2;
    v1.set(0, .052, 0).applyQuaternion(this.tip).add(this.cup).addScaledVector(v2.copy(fingers).applyQuaternion(q2), -.092).addScaledVector(v2.copy(palm).applyQuaternion(q2), -mix(.09, .052, Math.max(near * near, hold)));
    v2.set(-.235, DESK + .035, .3); v1.lerpVectors(v2, v1, near); rig.reach('armR', v1, v2.set(mix(-.75, -.42, up), mix(-.75, -1, up), mix(-.25, .12, up))); rig.reach('armL', v1.set(.25, DESK + .032, .37), v2.set(.8, -.7, -.4)); rig.solve();
    rig.aim('handR', q2).aim('handL', restL); turn(rig.q[ID.fingR], 0, 0, mix(16, 46, hold)); turn(rig.q[ID.tipR], 0, 0, mix(20, 52, hold)); turn(rig.q[ID.thumbR], 0, 0, mix(-8, 30, hold)); rig.solve();
  },
  move(M) { M[1].compose(this.cup, this.tip, ONE); },
  light(rig, t, out) { return out.set(0, .055, 0).applyQuaternion(this.tip).add(this.cup); },
  glow(G) { const a = .12 + .5 * this.busy; G[ID.armR] = a * .8; G[ID.foreR] = a; for (const n of ['handR', 'fingR', 'tipR', 'thumbR']) G[ID[n]] = a; }
};

/* ---------- 5. Fitness and exercise therapy: jogging on a rehab treadmill, the whole body working ---------- */
const DECK = .175, PACE = 1.12, BELT = stride(jog, .08, .3);
const fitness = {
  view: { at: [0, 1.0, .02], turn: .98, up: .13, wide: 1.98, tall: 2.12 }, still: .2, size: .7,
  loop: [-.86, 1.62],
  gear(k) {
    const o = V(), n = V(0, 1, 0); for (let x = -.2; x <= .201; x += .034) for (let z = 0; z < 1.62; z += .034) k.put(o.set(x, DECK, z), n, { kind: KIND.belt });
    both((s) => {
      k.box([s * .265, .12, -.05], [.09, .1, 1.68], .03).tube(bent([[s * .33, .06, .66], [s * .33, 1.24, .74]], .1), .024);
      k.tube(bent([[s * .33, .06, -.62], [s * .33, 1.0, -.62], [s * .33, 1.0, .71]], .13), .0185).tube([[s * .33, .62, -.62], [s * .33, .62, .69]], .0125);
    });
    k.box([0, .15, .83], [.62, .2, .28], .06).box([0, .09, -.88], [.6, .07, .06], .02).tube([[-.33, 1.1, .73], [.33, 1.1, .73]], .016);
    const tilt = new Euler(-.55, 0, 0); k.box([0, 1.3, .77], [.52, .3, .05], .022, { tilt }).screen([0, 1.312, .738], [.42, .21], 'z', tilt, 26, 13);
  },
  pose(rig, t, calm) { const p = this.p = t * PACE; jog(p, rig.q); rig.root.set(0, .95, 0); rig.land(DECK); const f = wrap(p * 2); if (f > .72) { rig.root.y += .034 * Math.sin((f - .72) / .28 * Math.PI); rig.solve(); } },
  roll: (t) => t * PACE * BELT,
  light: (rig, t, out) => rig.spot('spine', 0, 1.1, .01, out),
  // Muscles light up as each leg lands and pushes off
  glow(G) {
    for (const [s, k] of [['R', 0], ['L', .5]]) {
      const p = wrap(this.p + k), bump = (c, w) => { const d = Math.abs(p - c), e = Math.min(d, 1 - d) / w; return Math.exp(-e * e); };
      G[ID['thigh' + s]] = .18 + .75 * bump(.1, .15); G[ID['shin' + s]] = .12 + .8 * bump(.3, .11); G[ID['foot' + s]] = .1 + .5 * bump(.34, .1); G[ID['arm' + s]] = .12 + .3 * bump(.5, .2); G[ID['fore' + s]] = .1 + .2 * bump(.5, .2);
    }
    G[ID.pelvis] = .24; G[ID.spine] = .22; G[ID.chest] = .16;
  }
};

/* ---------- 6. Specialised therapies: inside a cabin of cold air, rings of light passing over the body ---------- */
const open = pose({ arm: [4, 0, 11], fore: [-13], hand: [0, 8, 0], ...grip(8, 12), neck: [0], head: [-3], thigh: [0, 4, 2.4], foot: [-1, 6] }, stand);
const special = {
  view: { at: [0, 1.1, 0], turn: .56, up: .07, wide: 1.6, tall: 2.5 }, still: 2, size: .8, rings: true,
  gear(k) {
    const face = Math.PI / 2 + .56, gapHalf = 1.02, from = face + gapHalf, to = face - gapHalf + TAU, r = .57; // the door side faces the reader
    k.wall([0, 0], r, .16, 2.06, from, to, { kind: KIND.glass }, .03);
    for (const a of [from, to]) k.tube([[Math.cos(a) * r, .1, Math.sin(a) * r], [Math.cos(a) * r, 2.1, Math.sin(a) * r]], .022);
    k.tube(k.loop([0, .1, 0], 'y', r, r, from, to), .024).tube(k.loop([0, 2.1, 0], 'y', r, r, 0, TAU), .026).tube(k.loop([0, 2.17, 0], 'y', r * .8), .012).disc([0, 2.19, 0], 'y', r * .78, {}, .03);
    k.tube(k.loop([0, .035, 0], 'y', .66), .024).disc([0, .06, 0], 'y', .63, {}, .024);
    for (let i = 0; i < 3; i++) k.tube(k.loop([0, i / 3, 0], 'y', .43), .006, { kind: KIND.scan });
    const p = V(), n = V(0, 0, 0); for (let i = 0; i < 2600; i++) k.put(p.set(Math.random(), Math.random(), Math.random()), n, { kind: KIND.mist }, i / 2600);
  },
  pose(rig, t, calm) { rig.set(open); if (!calm) { breathe(rig, t, .7); turn(rig.q[ID.pelvis], 0, 0, .5 * Math.sin(t * .6)); } rig.root.set(0, .95, 0); rig.land(.062); },
  phase: (t) => t * .07,
  light: (rig, t, out) => rig.spot('chest', 0, 1.28, .03, out),
  glow(G) { G.fill(.06); G[ID.chest] = .2; }
};

/* ---------- 7. Assessment: walking over a sensor mat with markers on the joints ---------- */
const TEMPO = .74, STANCE = .62;
const PRINT = [[0, -.024, .03, .036], [.012, .03, .017, .04], [.008, .122, .043, .04], [-.016, .196, .0145, .018], [.004, .2, .0095, .011], [.02, .19, .009, .01], [.034, .178, .0085, .0095], [.047, .161, .008, .009]];
const assess = {
  view: { at: [0, .93, .12], turn: 1.0, up: .2, wide: 2.0, tall: 2.06 }, still: .16, size: .66,
  skins: ['head', 'chest', 'pelvis', 'armR', 'foreR', 'thighR', 'shinR', 'footR', 'armL', 'thighL', 'shinL', 'footL'],
  loop: [-1.7, 3.4], steps: Array.from({ length: 6 }, () => new Vector4()),
  gear(k) {
    const p = V(), up = V(0, 1, 0), none = V(0, 0, 0);
    for (let x = -.36; x <= .361; x += .045) for (let z = 0; z < 3.4; z += .0425) k.put(p.set(x, .004, z), up, { kind: KIND.belt });
    both((s) => k.tube([[s * .41, .008, -1.7], [s * .41, .008, 1.7]], .009, {}));
    // footprints: heel, outer edge, ball and five toes
    for (let i = 0; i < 6; i++) for (const [x, z, a, b] of PRINT) { const n = Math.max(4, Math.round(a * b / .0000165)); for (let j = 0; j < n; j++) { const g = j * 2.39996, d = Math.sqrt((j + .5) / n); k.put(p.set(x + Math.cos(g) * d * a, .008, z + Math.sin(g) * d * b), up, { a: i, kind: KIND.print }, (z + Math.sin(g) * d * b + .06) / .274); } }
    // markers and the lines between them, on the side the reader sees
    const mark = { ear: [1, -.083, 1.62, 0], shoulder: [2, -.235, 1.4, -.018], elbow: [5, -.283, 1.115, -.02], wrist: [5, -.305, .875, .01], hip: [3, -.182, .93, 0], knee: [7, -.158, .5, .006], ankle: [8, -.137, .085, -.022], toe: [8, -.138, .035, .11] };
    for (const [a, x, y, z] of Object.values(mark)) k.put(p.set(x, y, z), none, { a, kind: KIND.joint });
    for (const [a, x, y, z] of [[9, .235, 1.4, -.018], [11, .158, .5, .006], [12, .137, .085, -.022]]) k.put(p.set(x, y, z), none, { a, kind: KIND.joint });
    const tie = (from, to, a, b) => k.line([mark[from].slice(1), mark[to].slice(1)], { a, b, w: (e) => 1 - e, kind: KIND.bond }, .0085);
    tie('ear', 'shoulder', 1, 2); tie('shoulder', 'elbow', 4, 4); tie('elbow', 'wrist', 5, 5); tie('shoulder', 'hip', 2, 3); tie('hip', 'knee', 6, 6); tie('knee', 'ankle', 7, 7); tie('ankle', 'toe', 8, 8);
    k.line([[0, 0, 0], [0, 1.95, 0]], { kind: KIND.thin }, .02);
    // the reading: how far the knee bends during a step
    const X0 = .8, z0 = .06, z1 = .74, y0 = 1.3, h = .34, curve = []; for (let i = 0; i <= 90; i++) curve.push([X0, y0 + .03 + h * kneeBend(i / 90) / 61, z0 + (z1 - z0) * i / 90]);
    k.line([[X0, y0, z0], [X0, y0, z1]], { kind: KIND.thin }, .011).line([[X0, y0, z0], [X0, y0 + h + .09, z0]], { kind: KIND.thin }, .011); for (let i = 1; i < 5; i++) k.line([[X0, y0 + i * .1, z0], [X0, y0 + i * .1, z1]], { kind: KIND.thin }, .034);
    k.line(curve, { kind: KIND.graph }, .0045);
  },
  pose(rig, t) {
    const p = this.p = t * TEMPO; gait(p, rig.q); still(rig);
    if (!this.mid) { this.mid = {}; both((s, n) => { gait(.15 - (s > 0 ? .5 : 0), rig.q); still(rig); const f = rig.at('foot' + n, V()); this.mid[n] = [f.x, f.z + STRIDE * .15]; }); gait(p, rig.q); still(rig); }
    const c = Math.floor(p * 2); this.steps.forEach((o, i) => { const n = c - i, side = n % 2 ? 1 : -1, age = p - n / 2, [x, z] = this.mid[side > 0 ? 'L' : 'R']; o.x = x; o.y = z - STRIDE * age; o.z = age / STANCE; o.w = side; });
  },
  roll: (t) => t * TEMPO * STRIDE, phase: (t) => t * TEMPO,
  tie: (rig, t, out) => rig.spot('pelvis', -.182, .93, 0, out),
  light(rig, t, out) { // under the foot that carries the weight, rolling from heel to toe
    const a = this.steps[0], b = this.steps[1], f = smooth(.06, .3, a.z), roll = (s) => s.y - .03 + .19 * clamp(s.z); return out.set(mix(b.x, a.x, f), .012, mix(roll(b), roll(a), f));
  },
  glow(G) { for (const s of [this.steps[0], this.steps[1]]) { const n = s.w > 0 ? 'L' : 'R', k = smooth(0, .12, s.z) * (1 - smooth(.85, 1.02, s.z)); G[ID['foot' + n]] = .15 + .6 * k; G[ID['toe' + n]] = .15 + .6 * k * smooth(.4, .8, s.z); G[ID['shin' + n]] = .1 + .2 * k; } }
};

export const ACTS = [standing, neuro, pain, cardio, hand, fitness, special, assess];
export const LAST = ACTS.length - 1;
