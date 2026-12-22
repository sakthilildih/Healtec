// Product page: photo strip with thumbnails, and the person beside the details.
import './turn.js';
import { pause } from './pause.js';
const strip = document.querySelector('.frames'), thumbs = [...document.querySelectorAll('.thumbs a')], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const go = (i) => strip.scrollTo({ left: strip.children[i].offsetLeft - strip.offsetLeft, behavior: calm ? 'auto' : 'smooth' });
thumbs.forEach((a, i) => a.addEventListener('click', (e) => { e.preventDefault(); go(i); }));
if (thumbs.length) strip.addEventListener('scroll', () => { const n = Math.round(strip.scrollLeft / strip.clientWidth); thumbs.forEach((a, i) => { if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }, { passive: true });

// The light runs to the body part when you reach it
const fig = document.querySelector('.figure');
if (calm) fig.classList.add('lit'); else { fig.classList.add('wait'); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { fig.classList.replace('wait', 'lit'); o.disconnect(); } }, { threshold: .45 }).observe(fig); }
// On some pages the person then moves and shows how the product is used. This part loads only when the reader comes near.
if (fig.dataset.act) new IntersectionObserver((list, o) => {
  if (!list.at(-1).isIntersecting) return; o.disconnect();
  const canvas = fig.querySelector('canvas'), words = fig.querySelector('.doing'), room = (w, h) => [0, w, 12, h - words.offsetHeight - 44];
  import('../stage/guide.js').then(({ createGuide }) => createGuide(canvas, { calm, act: +fig.dataset.act, room, hush: pause(calm) })).then(() => fig.classList.add('ready'))
    .catch((e) => console.warn('The moving figure could not start. The still one stays.', e));
}, { rootMargin: '700px' }).observe(fig);

// On phones the fixed bar steps aside when the same buttons are on screen at the end of the page
const bar = document.querySelector('.bar'); bar.classList.add('smart'); new IntersectionObserver(([e]) => { bar.classList.toggle('away', e.isIntersecting); bar.inert = e.isIntersecting; }, { rootMargin: '0px 0px -80px' }).observe(document.querySelector('#ask .actions'));
