// Draws the story. The page tells it where we are in the story; it does the rest.
import { BufferAttribute, BufferGeometry, Mesh, PerspectiveCamera, PlaneGeometry, Points, Scene, Vector2, Vector3, WebGLRenderer } from 'three';
import { material } from './base.js';
import { UPRIGHT } from './layout.js';
import { createPlay } from './play.js';
import { Rig, STRIDE, along, blend, clamp, leave, mix, smooth, stroll } from './rig.js';
import * as glsl from './shaders.js';
import { frame } from './view.js';

const V = (...a) => new Vector3(...a), FOV = 28, TAN = Math.tan(FOV * Math.PI / 360);
export const DAY = [0.922, 0.941, 0.984]; // same colour as --day in global.css

// Camera for each part of the story: where it stands, what it looks at (z follows the person),
// and where the subject sits on a wide screen and on a phone (0.5 is the middle).
// At the seven stops the movement itself says how it is best seen, see `view` in acts.js.
const SHOTS = [
  { s: -1, pos: [-2.2, 1.2, 4.3], at: [0, .86, 0], tall: [.5, .63], tallZoom: 1.95 },
  { s: -.75, pos: [-2.2, 1.2, 4.3], at: [0, .86, 0], tall: [.5, .63], tallZoom: 1.95 },
  ...[1, 2, 3, 4, 5, 6, 7].map((act) => ({ s: act, act })),
  { s: 8, pos: [-4.4, .78, 1.28], at: [0, .86, .12], wide: [.745, .47], tall: [.5, .625], tallZoom: 1.35 },
  { s: 9, pos: [-4.8, 2.6, 4.8], at: [0, .72, -.1], wide: [.72, .47], tall: [.42, .62], tallZoom: 1.45 },
  { s: 10, pos: [-5.6, 3.4, 4.8], at: [0, .6, -.2], wide: [.68, .5], tall: [.5, .68], tallZoom: 1.5 },
  { s: 10.6, pos: [-1.7, 1.45, 3.12], at: [-.08, 1.14, .1], wide: [.78, .47], tall: [.52, .66], tallZoom: 1.45 },
  { s: 11, pos: [-1.55, 1.42, 2.92], at: [-.08, 1.14, .1], wide: [.78, .47], tall: [.52, .66], tallZoom: 1.45 }
];

// The first picture on wide screens: the standing person between the words and the list of groups, clear of the white header
const STAND = { at: [0, .84, 0], turn: .473, up: .07, wide: .8, tall: 2.12 };
// The last picture on upright screens: the person from the head to the offered hand, in the space above the words
const GREET = { at: [-.08, 1.3, .1], turn: .477, up: .094, wide: .86, tall: 1.06 };

export async function createStage(canvas, { calm = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, .05, 60), small = innerWidth < 800;
  const play = await createPlay(scene, { calm, gap: small ? .014 : .0125 }), { rig, u, person, nerves, show } = play;

  const sky = { ...u, uRes: { value: new Vector2(1, 1) }, uGlow: { value: new Vector2(.6, .5) }, uDayCol: { value: V(...DAY) } };
  show(new Mesh(new PlaneGeometry(2, 2), material(glsl.sky, sky)), 0);

  const dots = []; for (let x = -5.6; x <= 5.6; x += .14) for (let z = -5.6; z <= 5.6; z += .14) if (x * x + z * z < 31) dots.push(x, 0, z);
  const floorGeo = new BufferGeometry(); floorGeo.setAttribute('position', new BufferAttribute(new Float32Array(dots), 3));
  const floor = { ...u, uZ: { value: 0 }, uFloor: { value: 0 }, uHit: { value: V() }, uStep: { value: 0 } };
  show(new Points(floorGeo, material(glsl.ground, floor, { depthTest: true })), 5);

  const lineGeo = new PlaneGeometry(2, 1, 1, 1); lineGeo.rotateX(-Math.PI / 2); lineGeo.translate(0, 0, .5);
  const trail = { ...u, uFrom: { value: 0 }, uTo: { value: 0 }, uOn: { value: 0 } };
  show(new Mesh(lineGeo, material(glsl.line, trail, { side: 2 })), 1);
  const mirror = show(new Points(play.bodyGeo, material(glsl.body, { ...person, uFlip: { value: 1 } })), 1);

  // the others
  const thin = play.bodyGeo.clone(); thin.setDrawRange(0, small ? 5000 : 11000); const dull = { value: new Float32Array(25) };
  const others = [[1.25, .9, .3, .95], [4.3, -2.9, .62, 1.02], [2.3, -.7, .12, 1], [.95, -2.1, .8, .98], [-1.1, 1.75, .45, 1.03], [3.2, 1.3, .55, .97], [2.1, 2.7, .9, 1.01], [3.4, -2.5, .2, 1], [4.6, .2, .75, .96]].slice(0, small ? 6 : 9).map(([x, z, phase, pace], i) => {
    const r = new Rig(), dust = { value: 1 };
    const p = show(new Points(thin, material(glsl.body, { ...person, uB: { value: r.skin }, uG: dull, uDust: dust, uBurst: { value: 0 }, uTone: { value: .35 + .3 * Math.abs(Math.sin(i * 2.4)) } })), 4);
    return { r, x, z, phase, pace, dust, p };
  });

  const lamp = { ...u, uAt: u.uLight, uSize: { value: .5 }, uBeat: { value: 0 } };
  const one = new BufferGeometry(); one.setAttribute('position', new BufferAttribute(new Float32Array(3), 3));
  show(new Points(one, material(glsl.light, lamp)), 7);

  let W = 1, H = 1, tall = false, walked = 0, time = 0, began = null, on = 0, rooms = [], front = [0, 1, 0, 1], end = null;
  let want = 0, act = 0, past = 0, turned = 1; // the opening: the person stands (0), or shows the movement of the group the reader points at
  const hit = V(), next = new Rig(), mouse = { x: 0, y: 0, gx: 0, gy: 0 };
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight; tall = matchMedia(UPRIGHT).matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    camera.aspect = W / H; renderer.getDrawingBufferSize(sky.uRes.value);
  }
  addEventListener('resize', resize); resize();
  if (!calm && matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { mouse.gx = e.clientX / innerWidth - .5; mouse.gy = e.clientY / innerHeight - .5; }, { passive: true });

  /* ---------- the opening ---------- */
  // What the page needs to draw the line from a group name to the person: which movement they are in, and where to end
  const state = { act: 0, x: 0, y: 0 };
  function tell() {
    state.act = turned < 1 ? 0 : act; if (!state.act) return state;
    play.tie(act, hit).project(camera); state.x = (hit.x * .5 + .5) * W; state.y = (.5 - hit.y * .5) * H; return state;
  }

  /* ---------- the camera ---------- */
  // Upright screens: the page says where there is room for the standing person, middle, top and bottom in pixels
  function fit(x, top, bottom) {
    const w = canvas.clientWidth, full = canvas.clientHeight, h = bottom - top, y = (top + bottom) / 2 - .025 * h;
    for (const shot of SHOTS.slice(0, 2)) { shot.tall = [x / w, 1 - y / full]; shot.tallZoom = .791 * full / h; }
  }
  const eyes = [0, 1, 2].map(() => ({ pos: V(), at: V(), x: .5, y: .5 }));
  const mixEyes = (a, b, t) => { a.at.lerp(b.at, t); a.pos.lerp(b.pos, t); a.x = mix(a.x, b.x, t); a.y = mix(a.y, b.y, t); return a; };
  const place = (view, room, out, sway) => { frame(view, room, H, FOV, sway, out); out.x /= W; out.y = 1 - out.y / H; return out; };
  // the whole scene of a movement, as big as the free space beside the words allows
  const whole = (n, room, out, sway) => place(play.views[n], room ?? (tall ? [0, W, 62, H * .45] : [W * .5, W * .95, 80, H * .97]), out, sway);
  function aim(shot, out, pz, sway) {
    if (shot.act) return whole(shot.act, rooms[shot.act - 1], out, sway);
    if (shot.s < 0 && !tall) return place(STAND, front, out, sway);
    if (end && shot.s > 10.5) { place(GREET, end, out, sway); out.at.z += pz; out.pos.z += pz; return out; }
    out.at.set(...shot.at); out.pos.set(...shot.pos).sub(out.at).multiplyScalar(tall ? shot.tallZoom : Math.max(1, 1.5 / camera.aspect)).add(out.at); out.at.z += pz; out.pos.z += pz;
    [out.x, out.y] = shot[tall ? 'tall' : 'wide']; return out;
  }

  function draw(S, dt, hush = false) { // hush: the reader has paused everything that moves by itself
    const tick = calm || hush ? 0 : dt; time += tick;
    // Walking runs by itself once the first step is done, and settles again if you scroll back
    const go = smooth(8.12, 8.45, S) * (S < 10.5 ? 1 : 0);
    if (calm) walked = Math.max(0, S - 8); else if (go > 0) walked += tick * .82 * go; else walked += (Math.round(walked) - walked) * Math.min(1, dt * 5);
    if (S < 7.9) walked = 0;

    // The first seconds: points gather into a person, then the light runs once from head to foot
    if (began === null) began = calm || S > -.6 ? -99 : time; const since = S > -.6 || hush ? 99 : time - began;
    const gather = 1 - (1 - clamp(since / 1.9)) ** 3, run = clamp((since - 1.1) / 3.3), lead = 7.1 * run * run * (3 - 2 * run), stands = S < 0;
    const day = smooth(7.45, 7.86, S), meet = S > 10.5; u.uTime.value = time; u.uDay.value = day;

    // The opening: pointing at a group turns the person to its movement, one slow change at a time
    const goal = S < -.88 && run >= 1 && !tall ? want : 0; if (turned >= 1 && goal !== act) { past = act; act = goal; turned = 0; }
    turned = calm ? 1 : Math.min(1, turned + dt / 1.5); const over = turned < 1 ? smooth(.12, .7, turned) : 1;

    // The movements. Between two of them the person loosens a little and settles into the next.
    const L = u.uLight.value; let now = { on: 1, size: 1 };
    if (S < 7.5) {
      const a = S < 1 ? 0 : Math.min(7, Math.floor(S)), q = S - a, layers = [];
      if (a === 0) {
        if (turned < 1) layers.push([past, 1, 1 - smooth(0, .34, turned)]);
        layers.push([act, over, smooth(.5, 1, turned)]); if (S > -.3) layers.push([1, smooth(-.3, .5, S), smooth(.24, .9, S)]);
      } else if (a === 7) layers.push([7, 1, 1 - smooth(7.12, 7.4, S)]);
      else { layers.push([a, 1, 1 - smooth(.12, .44, q)]); if (q > .12) layers.push([a + 1, smooth(.3, .72, q), smooth(.54, .92, q)]); }
      now = play.draw(layers, tick);
      person.uBurst.value = a === 0 ? Math.max(1 - gather, .42 * Math.sin(Math.PI * clamp((S + .84) / 1.62)) ** 2, turned < 1 ? .3 * Math.sin(Math.PI * turned) ** 2 : 0) : a === 7 ? 0 : .34 * Math.sin(Math.PI * clamp((q - .14) / .76)) ** 2;
      if (S > 7.12) { leave(next, S, walked); const f = smooth(7.12, 7.44, S); blend(rig.q, rig.q, next.q, f); rig.root.lerp(next.root, f); rig.solve(); person.uG.value.forEach((g, i, all) => { all[i] = g * (1 - f); }); }
    } else { play.clear(); leave(rig, S, walked); person.uBurst.value = 0; person.uLung.value = person.uXray.value = person.uWave.value = 0; person.uRing.value = -1; }
    const pz = S < 7.12 ? 0 : rig.root.z, start = S < 7.12 ? 0 : pz;
    nerves.uS.value = stands && run < 1 ? lead : 9; nerves.uShown.value = S < 7.5 ? nerves.uShown.value * (1 - smooth(7.1, 7.4, S)) : 0; mirror.visible = S < -.1 && act === 0 && turned >= 1;

    // The light
    if (meet) { rig.at('fingR', L); L.y += .075 + (calm ? 0 : Math.sin(time * 1.3) * .008); }
    else if (stands) { if (run < 1) along(rig, lead, L); }
    else if (S > 7) { const f = S < 7.5 ? smooth(7.1, 7.5, S) : 1; hit.set(-.1, .012, mix(pz + .3, pz + .62, smooth(7.9, 8.3, S))); L.lerp(hit, f); L.y += Math.sin(f * Math.PI) * .05; }
    lamp.uBeat.value = calm ? .2 : (time * .42) % 1; lamp.uSize.value = mix(.62, .4, day) * (stands && run < 1 ? .8 : mix(1, now.size, 1 - smooth(7.1, 7.5, S)));
    const lit = !stands || (run < 1 ? run > 0 : act > 0) ? 1 : 0; on = calm ? lit : on + (lit - on) * Math.min(1, dt * 5);
    u.uOn.value = on * (stands ? 1 - smooth(-.86, -.5, S) : smooth(.3, .8, S)) * (run >= 1 && S < 7.5 ? now.on : 1);
    trail.uFrom.value = .3; trail.uTo.value = Math.max(trail.uFrom.value, L.z); trail.uOn.value = meet ? 0 : smooth(7.5, 7.9, S);

    floor.uZ.value = start; floor.uFloor.value = S < 0 ? .5 * gather : .5; floor.uHit.value.copy(rig.at(S < 7.5 ? 'footR' : 'toeR', hit));
    floor.uStep.value = stands ? clamp((since - 4.1) / 1.5) % 1 : smooth(7.9, 8.6, S) % 1;

    others.forEach((o, i) => {
      const inn = smooth(8.35 + i * .04, 8.75 + i * .04, S); o.p.visible = inn > .01 && !meet; if (!o.p.visible) return;
      o.dust.value = 1 - inn; stroll(o.r, o.phase + walked * o.pace, o.x, pz + o.z + Math.sin(time * .13 + i * 2) * .16 + walked * STRIDE * (o.pace - 1) * .15);
    });

    let i = 0; while (i < SHOTS.length - 2 && S >= SHOTS[i + 1].s) i++;
    const sway = calm ? 0 : Math.sin(time * .23) * .055, from = SHOTS[i], to = SHOTS[i + 1], a = aim(from, eyes[0], start, sway);
    if (i < 2 && (act > 0 || turned < 1)) { // the opening, while the person shows something
      const look = (n, out) => n ? whole(n, front, out, sway) : aim(SHOTS[0], out, 0, sway); if (turned < 1) mixEyes(look(past, a), look(act, eyes[2]), smooth(.08, .92, turned)); else look(act, a);
    }
    const t = smooth(from.act ? from.s + .1 : from.s, to.act ? to.s - .06 : to.s, S), { at, pos, x, y } = mixEyes(a, aim(to, eyes[1], start, sway), t);
    if (dt) { mouse.x += (mouse.gx - mouse.x) * Math.min(1, dt * 2.5); mouse.y += (mouse.gy - mouse.y) * Math.min(1, dt * 2.5); }
    const far = pos.distanceTo(at); camera.position.copy(pos); camera.lookAt(at);
    camera.translateX(mouse.x * far * .09); camera.translateY(-mouse.y * far * .06); camera.lookAt(at);
    camera.setViewOffset(W, H, (.5 - x) * W, (y - .5) * H, W, H); camera.updateMatrixWorld();
    u.uPix.value = sky.uRes.value.y / (2 * TAN); sky.uGlow.value.set(x, y);
    renderer.render(scene, camera);
    return tell();
  }
  return { draw, fit, show: (n) => { want = n; }, room: (list, first, last) => { rooms = list; front = first; end = last; }, freeze: play.freeze, count: play.count };
}
