// Links the scroll position to the story position (S), then lets the stage draw it.
import './turn.js';
import { UPRIGHT } from '../stage/layout.js';
import { pause } from './pause.js';
const root = document.documentElement, canvas = document.getElementById('stage');
const scenes = [...document.querySelectorAll('.scene')], paper = document.getElementById('how');
const stops = [...document.querySelectorAll('.rail a')];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
let keys = [], spans = [];

// Each scene holds still on screen for a while. The light travels between holds.
function measure() {
  const vh = innerHeight; keys = []; spans = [];
  for (const el of scenes) {
    const s = +el.dataset.s, to = el.dataset.to, top = el.getBoundingClientRect().top + scrollY, end = top + Math.max(1, el.offsetHeight - vh);
    if (s === 11) keys.push([paper.getBoundingClientRect().top + scrollY + 2, 10], [paper.getBoundingClientRect().top + scrollY + 3, 10.6]);
    keys.push([top, s < 0 || to ? s : s - .06], [end, to ? +to : s < 0 ? -.9 : s === 11 ? 11 : s + .1]);
    spans.push([el, top, end]);
  }
}
function storyAt(y) {
  if (y <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) if (y < keys[i + 1][0]) { const [a, s] = keys[i], [b, t] = keys[i + 1]; return s + (t - s) * (y - a) / Math.max(1, b - a); }
  return keys.at(-1)[1];
}
function words(y) {
  const vh = innerHeight;
  for (const [el, a, b] of spans) el.style.setProperty('--show', y < a ? clamp(1.25 - (a - y) / vh * 2.2) : el.id === 'contact' ? 1 : clamp(1.25 - (y - b) / vh * 2.6));
}
function status(S) {
  const day = S > 7.655;
  root.classList.toggle('day', day);
  const near = Math.round(S);
  root.classList.toggle('on-body', S > .55 && S < 7.4);
  stops.forEach((a) => { const n = +a.dataset.stop; a.classList.toggle('past', S >= n - .1); if (n === near) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}

measure(); addEventListener('resize', measure); new ResizeObserver(measure).observe(document.body);

/* ---------- the opening: the person shows what each product group is for ---------- */
const hero = document.getElementById('start'), hold = hero.firstElementChild, names = [...hero.querySelectorAll('.parts a')], web = hero.querySelector('.tie');
let ends = [];
const right = (q) => Math.max(...[...hero.querySelectorAll(q)].map((e) => e.getBoundingClientRect().right));
const range = document.createRange(), lines = (q) => [...hero.querySelectorAll(q)].flatMap((el) => { range.selectNodeContents(el); return [...range.getClientRects()]; });
const edge = () => Math.max(...lines('h1, .lead').map((r) => r.right), right('.btn')); // where the words really end
function anchor() {
  const b = hold.getBoundingClientRect(); ends = names.map((a) => { const r = a.getBoundingClientRect(); return [r.left - b.left - 10, r.top - b.top + r.height / 2]; });
  if (!stage || !matchMedia(UPRIGHT).matches) return;
  // Phones: the person stands to the right of the words, as tall as the free space allows
  const side = Math.max(...lines('.lead').map((r) => r.right), right('.btn')), x = (side + innerWidth) / 2 - 2, floor = names[0].getBoundingClientRect().top - b.top - 22;
  const title = lines('h1').map((r) => ({ right: r.right, bottom: r.bottom - b.top })), over = title.filter((r) => r.right > x - 28), left = over.length ? side : Math.max(side, ...title.map((r) => r.right));
  const h = Math.min(floor - (over.length ? Math.max(...over.map((r) => r.bottom)) : 78), (innerWidth - left) / .27); stage.fit(x, floor - h, floor);
}
// At each stop: the free space beside the words, or above them on an upright screen. The same for the opening and the last scene.
function rooms() {
  const up = matchMedia(UPRIGHT).matches, top = document.querySelector('.top').offsetHeight + 6;
  const bye = document.querySelector('#contact .hold'), over = bye.querySelector('.copy').getBoundingClientRect().top - bye.getBoundingClientRect().top;
  stage?.room([...document.querySelectorAll('.stop .hold')].map((h) => {
    const b = h.getBoundingClientRect(), c = h.querySelector('.copy').getBoundingClientRect(), pad = parseFloat(getComputedStyle(h).paddingLeft);
    return up ? [0, b.width, top, c.top - b.top + 6] : [Math.max(c.right, h.querySelector('.tiles').getBoundingClientRect().right) + innerWidth * .032, b.width - (innerWidth > 1100 ? pad + 26 : 14), top + b.height * .02, b.height * .94];
  }), [edge() + innerWidth * .014, names[0].getBoundingClientRect().left - innerWidth * .01, top + 8, hold.offsetHeight * .95], up ? [0, innerWidth, top - 2, Math.max(over - 12, top + 210)] : null); // on low phones the person fades out behind the words
}
const settle = () => { anchor(); rooms(); };
addEventListener('resize', settle); document.fonts?.ready.then(settle);
let tied = 0;
function tie({ act, x: px, y: py }) { // a line from the group name to the place on the body
  const n = S > -.88 ? 0 : act; if (n !== tied) { tied = n; web.classList.toggle('on', n > 0); } if (!n) return;
  const [x, y] = ends[n - 1], bend = Math.min(x - 14, px + Math.abs(py - y) * .75 + 26), dx = px - bend, dy = py - y, k = 1 - 5.5 / (Math.hypot(dx, dy) || 1);
  web.firstElementChild.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)}H${bend.toFixed(1)}L${(bend + dx * k).toFixed(1)} ${(y + dy * k).toFixed(1)}`);
  web.lastElementChild.setAttribute('cx', px.toFixed(1)); web.lastElementChild.setAttribute('cy', py.toFixed(1));
}
// The groups are shown slowly, one after another. Resting the pointer on a name shows that group and keeps it.
// Phones have no room for this beside the words: there the person stands, and scrolling shows each group.
let turn = 0, plan = 0; const hush = pause(calm);
const free = () => !matchMedia(UPRIGHT).matches;
function show(n) { turn = n; stage?.show(n); names.forEach((a, i) => a.classList.toggle('now', i === n - 1)); }
function later(ms, fn) { clearTimeout(plan); plan = setTimeout(fn, ms); }
function next() {
  if (calm) return show(0);
  if (S > -.88 && turn) show(0); // the reader has scrolled on
  if (hush.on || S > -.88 || document.hidden || !free()) return later(1200, next);
  show(turn % 7 + 1); later(turn === 4 ? 8600 : 7200, next); // the cup takes a little longer
}
names.forEach((a, i) => {
  const hold = () => { if (free()) later(160, () => show(i + 1)); }, leave = () => { if (free()) later(calm ? 400 : 3200, next); };
  a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(); }); a.addEventListener('pointerleave', leave); a.addEventListener('focus', hold); a.addEventListener('blur', leave);
});

/* ---------- drawing ---------- */
let S = storyAt(scrollY), stage = null, last = 0;
const test = import.meta.env.DEV ? (window.story = Object.fromEntries(new URLSearchParams(location.search))) : {}; // tests only: ?s=3&t=2 holds the story at one place and moment

function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  const y = scrollY, goal = test.s === undefined ? storyAt(y) : +test.s;
  // Glide between nearby positions; jump when a link skips far ahead
  if (calm || Math.abs(goal - S) > 2.5 || (goal > 10.5) !== (S > 10.5)) S = goal; else S += (goal - S) * (1 - Math.exp(-dt * (test.s === undefined ? 6 : 60)));
  words(y); status(S);
  const box = paper.getBoundingClientRect(), covered = box.top <= 0 && box.bottom >= innerHeight;
  if (stage && test.t !== undefined) stage.freeze(+test.t - dt);
  if (stage && !covered) { const at = stage.draw(S, dt, hush.on); if (S < -.5) tie(at); }
  hush.button.classList.toggle('away', covered || S > 10.3 || (S < .4 && !free())); // on phones the first screen has no room for it
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

import('../stage/stage.js').then(({ createStage }) => createStage(canvas, { calm })).then((s) => { stage = s; settle(); root.classList.add('ready'); if (!calm) later(5400, next); })
  .catch((e) => { console.warn('The 3D story could not start, showing the plain page.', e); root.classList.add('plain'); });
