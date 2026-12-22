// Plays the seven movements: takes the person from one to the next and builds or clears the equipment on the way.
// Used by the landing story and by the person beside the product list.
import { Matrix4, Points, Vector2, Vector3, Vector4 } from 'three';
import { ACTS } from './acts.js';
import { cloud, material } from './base.js';
import { Kit } from './kit.js';
import { ID, Rig, blend } from './rig.js';
import * as glsl from './shaders.js';

const SLOTS = 13, BONES = 25, none = Array.from({ length: 6 }, () => new Vector4());
export async function createPlay(scene, { calm = false, gap = .0125 } = {}) {
  const [bodyGeo, nerveGeo] = await Promise.all([cloud('/story/body.bin'), cloud('/story/nerves.bin')]);
  const rig = new Rig(), glow = new Float32Array(BONES);
  // Shared by everything drawn from points
  const u = { uTime: { value: 0 }, uDay: { value: 0 }, uPix: { value: 1 }, uLight: { value: new Vector3() }, uOn: { value: 1 } };
  const person = { ...u, uB: { value: rig.skin }, uG: { value: glow }, uTone: { value: 0 }, uDust: { value: 0 }, uBurst: { value: 0 }, uFlip: { value: 0 }, uLung: { value: 0 }, uXray: { value: 0 }, uWave: { value: 0 }, uRing: { value: -1 } };
  const nerves = { ...u, uB: person.uB, uBurst: person.uBurst, uS: { value: 9 }, uShown: { value: 0 } };
  const show = (obj, order) => { obj.frustumCulled = false; obj.renderOrder = order; scene.add(obj); return obj; };
  // Order: solid equipment hides the person behind it, then the person hides the equipment behind them
  const depth = { depthWrite: true, depthTest: true, colorWrite: false }, web = show(new Points(nerveGeo, material(glsl.nerve, nerves)), 2), figure = show(new Points(bodyGeo, material(glsl.body, person, { depthTest: true })), 3);
  show(new Points(bodyGeo, material(glsl.shadow, { ...u, uB: person.uB, uBurst: person.uBurst }, depth)), 4);

  // One stage hand for each movement: its own skeleton, clock and equipment
  const crew = ACTS.map((act) => ({ act, rig: new Rig(), t: calm ? act.still ?? 0 : 0, seen: false, glow: new Float32Array(BONES), light: new Vector3(), M: Array.from({ length: SLOTS }, () => new Matrix4()), set: null }));
  function build(i) {
    const c = crew[i]; if (c.set || !c.act.gear) return;
    const kit = new Kit(gap); c.act.gear(kit);
    c.u = { ...u, uM: { value: c.M }, uPrint: { value: c.act.steps ?? none }, uLoop: { value: new Vector2(...(c.act.loop ?? [0, 1])) }, uShow: { value: 0 }, uRoll: { value: 0 }, uPhase: { value: 0 }, uLung: { value: 0 }, uBeat: { value: 0 } };
    const g = kit.geometry(); c.set = show(new Points(g, material(glsl.gear, c.u, { depthTest: true })), 6); c.veil = show(new Points(g, material(glsl.veil, c.u, depth)), 1);
  }
  // Prepares the equipment while nothing else is going on
  const idle = globalThis.requestIdleCallback ?? ((fn) => setTimeout(fn, 60)); let next = 1;
  const prepare = () => { if (next < ACTS.length) { build(next++); idle(prepare); } }; idle(prepare);

  function run(i, dt, shown) { // one movement, at its own moment
    const c = crew[i], act = c.act; if (c.ran) { if (c.u) c.u.uShow.value = Math.max(c.u.uShow.value, shown); return c; }
    if (!c.seen) { c.seen = true; c.t = calm || !dt ? act.still ?? 0 : act.from ?? 0; } if (!calm) c.t += dt;
    act.pose(c.rig, c.t, calm); act.light(c.rig, c.t, c.light); c.glow.fill(0); act.glow?.(c.glow, c.t); c.ran = true;
    if (!act.gear) return c;
    build(i); const own = act.parts ?? 0; act.move?.(c.M); act.skins?.forEach((n, k) => c.M[own + 1 + k].copy(c.rig.skin[ID[n]]));
    c.u.uShow.value = shown; c.u.uRoll.value = act.roll?.(c.t) ?? 0; c.u.uPhase.value = act.phase?.(c.t) ?? 0; c.u.uLung.value = act.breath?.(c.t) ?? 0; c.u.uBeat.value = act.pulse ?? 0; return c;
  }
  // Layers of movements: [number, how far the person has gone over to it, how much of its equipment is in place]
  const TRAITS = { lung: (c) => c.act.breath?.(c.t) ?? 0, xray: (c) => c.act.xray ?? 0, wave: (c) => c.act.wave ?? 0, nerves: (c) => c.act.nerves ?? 0, on: (c) => c.act.on ?? 1, size: (c) => (c.act.size ?? 1) * (c.act.swell ?? 1) }, now = {};
  function draw(layers, dt) {
    for (const c of crew) c.ran = false; let ring = -1;
    layers.forEach(([i, f, shown], n) => {
      const c = run(i, dt, shown), k = n ? f : 1;
      if (!n) { rig.set(c.rig.q).root.copy(c.rig.root); u.uLight.value.copy(c.light); }
      else if (k > 0) { blend(rig.q, rig.q, c.rig.q, k); rig.root.lerp(c.rig.root, k); u.uLight.value.lerp(c.light, k); }
      for (let b = 0; b < BONES; b++) glow[b] = n ? glow[b] + (c.glow[b] - glow[b]) * k : c.glow[b];
      for (const t in TRAITS) now[t] = n ? now[t] + (TRAITS[t](c) - now[t]) * k : TRAITS[t](c);
      if (k > .8) ring = c.act.rings ? c.act.phase(c.t) : -1; else if (k > .2) ring = -1;
    });
    rig.solve(); person.uLung.value = now.lung; person.uXray.value = now.xray; person.uWave.value = now.wave; nerves.uShown.value = now.nerves; person.uRing.value = ring;
    for (const c of crew) { if (!c.ran) c.seen = false; if (c.set) c.veil.visible = c.set.visible = c.ran && c.u.uShow.value > 0; }
    return now;
  }
  // The place on the body a line from the group name points to
  const tie = (i, out) => { const c = crew[i]; return (c.act.tie ?? c.act.light).call(c.act, c.rig, c.t, out); };
  // For tests: puts one movement at a fixed moment
  const count = () => crew.map((c) => c.set?.geometry.attributes.position.count);
  const freeze = (t) => { for (const c of crew) c.t = t; };
  return { draw, rig, u, person, nerves, figure, web, bodyGeo, show, tie, freeze, count, views: ACTS.map((a) => a.view), clear() { glow.fill(0); for (const c of crew) { c.seen = false; if (c.set) c.veil.visible = c.set.visible = false; } } };
}
