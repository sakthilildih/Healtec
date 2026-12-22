// The product list: search, and the person who does the movement of the open group.
import './turn.js';
import { pause } from './pause.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width: 901px)');
const panel = document.querySelector('.guide'), nav = panel.querySelector('nav'), links = [...nav.querySelectorAll('a')];
const sections = [...document.querySelectorAll('.shelf-group')], cards = [...document.querySelectorAll('.shelf .card')];

/* ---------- search ---------- */
const form = document.querySelector('.find'), box = form.querySelector('input'), found = form.querySelector('.found'), none = document.querySelector('.none');
function search() {
  const words = box.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let hits = 0;
  for (const c of cards) { const ok = words.every((w) => c.dataset.find.includes(w)); c.parentElement.hidden = !ok; hits += ok; }
  for (const el of document.querySelectorAll('.shelf-sub, .shelf-group')) el.hidden = !el.querySelector('.cards > li:not([hidden])');
  document.documentElement.classList.toggle('searching', words.length > 0);
  none.hidden = hits > 0; found.textContent = words.length ? (hits === 1 ? '1 product' : `${hits} products`) : '';
}
form.hidden = false; form.addEventListener('submit', (e) => { e.preventDefault(); box.blur(); }); box.addEventListener('input', search);
const start = new URLSearchParams(location.search).get('q'); if (start) box.value = start; if (box.value) search();

/* ---------- where the reader is ---------- */
// The person keeps doing one movement. They change to another only after the reader has settled in another group.
let near = -1, next = 0, wait = 0, stage = null;
function open(i) {
  near = next = i; links.forEach((a, n) => { if (n === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  if (!wide.matches) { const a = links[i], row = a.closest('ul'); row.scrollTo({ left: a.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft), behavior: calm ? 'auto' : 'smooth' }); }
  stage?.go(i + 1);
}
function read() { // a new group has to come well up the screen before it takes over, and well down before it lets go
  let i = 0; sections.forEach((el, n) => { if (!el.hidden && el.getBoundingClientRect().top <= innerHeight * (n > near ? .4 : .6)) i = n; });
  return i;
}
function look() { const i = read(); if (i === next) return; next = i; clearTimeout(wait); wait = setTimeout(() => { if (next !== near) open(next); }, 260); }
open(read()); addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); box.addEventListener('input', look);

// Choosing a group fades to it instead of cutting
panel.addEventListener('click', (e) => {
  const a = e.target.closest('a'); if (!a || calm || !document.startViewTransition || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); document.startViewTransition(() => { if (location.hash === a.hash) document.querySelector(a.hash).scrollIntoView(); else location.hash = a.hash; });
});

/* ---------- the person ---------- */
let asked = false;
function begin() {
  if (asked || !wide.matches) return; asked = true;
  const room = (w) => [w * .02, w * .99, 84, nav.offsetTop - 14]; // above the list of groups
  import('../stage/guide.js').then(({ createGuide }) => createGuide(document.getElementById('guide'), { calm, act: near + 1, room, hush: pause(calm) }))
    .then((g) => { stage = g; g.go(near + 1); panel.classList.add('ready'); })
    .catch((e) => { panel.classList.add('still'); console.warn('The 3D guide could not start. The list works without it.', e); });
}
begin(); wide.addEventListener('change', begin);
