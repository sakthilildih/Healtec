// The person in daylight, beside the product list and on some product pages: they do the movement of one product group.
import { BufferAttribute, BufferGeometry, PerspectiveCamera, Points, Scene, Vector3, WebGLRenderer } from 'three';
import { material } from './base.js';
import { createPlay } from './play.js';
import { mix, smooth } from './rig.js';
import * as glsl from './shaders.js';
import { frame } from './view.js';

// act: 1 neuro, 2 pain, 3 cardio, 4 occupational, 5 fitness, 6 specialised, 7 assessment
// room: the free part of the canvas (left, right, top, bottom). hush.on: the reader has stopped everything that moves by itself
export async function createGuide(canvas, { calm = false, act = 1, room = (w, h) => [0, w, 0, h], hush = { on: calm } } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, 0);
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, .05, 60), play = await createPlay(scene, { calm }), { u } = play;
  const lamp = { ...u, uAt: u.uLight, uSize: { value: .4 }, uBeat: { value: 0 } }, one = new BufferGeometry();
  one.setAttribute('position', new BufferAttribute(new Float32Array(3), 3)); play.show(new Points(one, material(glsl.light, lamp)), 7);
  u.uDay.value = 1;

  let W = 1, H = 1, time = 0, from = act, to = act, want = act, t = 1;
  const eyes = [0, 1].map(() => ({ pos: new Vector3(), at: new Vector3(), x: .5, y: .5 })), mouse = { x: 0, gx: 0 };
  function resize() {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false); camera.aspect = W / H;
  }
  addEventListener('resize', resize); resize();
  if (!calm && matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { mouse.gx = e.clientX / innerWidth - .5; }, { passive: true });

  // A change always runs to its end, slowly. The next one starts only after that.
  function go(n) { want = n; if (calm) { from = to = n; t = 1; } }
  function draw(dt) {
    const tick = hush.on ? 0 : dt; time += tick;
    if (t >= 1 && want !== to) { from = to; to = want; t = 0; }
    if (t < 1) t = Math.min(1, t + dt / 1.9);
    const now = play.draw(t < 1 ? [[from, 1, 1 - smooth(0, .36, t)], [to, smooth(.2, .72, t), smooth(.54, .98, t)]] : [[to, 1, 1]], tick);
    play.person.uBurst.value = t < 1 ? .3 * Math.sin(Math.PI * t) ** 2 : 0;
    u.uTime.value = time; u.uOn.value = now.on; lamp.uSize.value = .52 * now.size; lamp.uBeat.value = calm ? .2 : (time * .34) % 1;
    mouse.x += (mouse.gx - mouse.x) * Math.min(1, dt * 2.5);
    const sway = calm ? 0 : Math.sin(time * .22) * .05 + mouse.x * .1, free = room(W, H), k = smooth(.12, .92, t);
    const a = frame(play.views[from], free, H, camera.fov, sway, eyes[0]), b = frame(play.views[to], free, H, camera.fov, sway, eyes[1]);
    camera.position.copy(a.pos.lerp(b.pos, k)); camera.lookAt(a.at.lerp(b.at, k)); camera.setViewOffset(W, H, W / 2 - mix(a.x, b.x, k), H / 2 - mix(a.y, b.y, k), W, H); camera.updateMatrixWorld();
    u.uPix.value = H * renderer.getPixelRatio() / (2 * Math.tan(camera.fov * Math.PI / 360));
    renderer.render(scene, camera);
  }

  // Draws by itself for as long as it can be seen
  let id = 0, last = 0;
  const loop = (now) => { id = requestAnimationFrame(loop); draw(Math.min(.05, (now - last) / 1000)); last = now; };
  new IntersectionObserver((list) => { const seen = list.at(-1).isIntersecting; if (seen && !id) { last = performance.now(); id = requestAnimationFrame(loop); } else if (!seen) { cancelAnimationFrame(id); id = 0; } }).observe(canvas);
  return { go };
}
