// The seven groups, in the order of the story. `title` says what the person on screen is doing. Products live in ./products, one file per group.
// Prices are left out on purpose.
import { moves } from './moves.js';
import neuro from './products/neuro.js';
import pain from './products/pain.js';
import cardio from './products/cardio.js';
import occupational from './products/occupational.js';
import fitness from './products/fitness.js';
import specialised from './products/specialised.js';
import assessment from './products/assessment.js';

// What a product can work on, shown on its page. `spot`: where the light ends, if it is not a place of its own in figure.json.
export const parts = {
  brain: { label: 'Brain' }, throat: { label: 'Throat and swallowing' }, spine: { label: 'Back and spine' }, heart: { label: 'Heart and lungs' }, hand: { label: 'Hand and arm' },
  thigh: { label: 'Legs' }, cycle: { label: 'Legs, heart and lungs', spot: 'thigh' }, whole: { label: 'Whole body' }, foot: { label: 'Feet and walking' }
};

const raw = [
  { id: 'neuro', at: 'brain', name: 'Neuro rehabilitation', short: 'Neuro', title: 'Held up, guided, and practising every step.', show: ['robowalker', 'r-touch-elite', 'magrex-t', 'zevya', 'aura-xr'], data: neuro,
    text: 'When the message from the brain to the legs is interrupted, repeated and guided practice is how people work on it again. This is our largest range, from bedside trainers to walking robots.' },
  { id: 'pain', at: 'spine', name: 'Pain management', short: 'Pain', title: 'On the table, working where it hurts.', show: ['raphael-707', 'g-box-plus', 'trueshock-pro', 'magrex-p', 'game-ready'], data: pain,
    text: 'Pain stops movement before it starts. These are the treatment tables, laser, shockwave and magnetic units physiotherapists use on the back, joints and soft tissue.' },
  { id: 'cardio', at: 'heart', name: 'Cardio pulmonary rehab', short: 'Cardio', title: 'Pedalling, while heart and lungs are measured.', show: ['biopt-cpet', 'btl-cpet', 'btl-spiro', 'spirotech-plus', 'g5-therassist'], data: cardio,
    text: 'Movement needs breath. See how the heart and lungs respond to effort, then train them from there.' },
  { id: 'occupational', at: 'hand', name: 'Occupational therapies', short: 'Occupational', title: 'Picking up a cup. Putting it down again.', show: ['activity-workstation', 'vestibular-swings', 'flashfit', 'stepping-stones', 'accu-climber'], data: occupational,
    text: 'Equipment and activities for practising everyday tasks with the hands, the eyes and balance, for adults and children.' },
  { id: 'fitness', at: 'thigh', name: 'Fitness and exercise therapy', short: 'Fitness', title: 'The whole body at work.', show: ['rehab-treadmill', 'recumbent-bike', 'multigym-5-station', 'parallel-bars', 'staircase'], data: fitness,
    text: 'Walking faster, standing longer, lifting a little more. Rehab treadmills, strength machines and the gym basics every therapy room uses daily.' },
  { id: 'specialised', at: 'whole', name: 'Specialised therapies', short: 'Specialised', title: 'One chamber, and all of the body inside it.', show: ['cryo-hybrid', 'hydrozen', 'oxyzen', 'prothera-table', 'mini-press-960'], data: specialised,
    text: 'Cold, water, oxygen and pressure. Larger installations that need planning for space, power and plumbing.' },
  { id: 'assessment', at: 'foot', name: 'Assessment', short: 'Assessment', title: 'Every step, measured.', show: ['axelero', 'fitmust', 'inbody-270', 'mobee-spine', 'exar'], data: assessment,
    text: 'Posture, strength, balance and the way someone walks. Find out what the body is ready for before training begins, and see what has changed later.' }
];

// Every photo sits in src/assets/products as <slug>-<number>.webp
const files = import.meta.glob('../assets/products/*.webp', { eager: true, import: 'default' });
const photo = (slug, n) => files[`../assets/products/${slug}-${n}.webp`];
const id = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const products = [];
export const groups = raw.map(({ data, show, ...g }) => {
  const group = { ...g };
  group.subs = data.map(([name, list]) => {
    const sub = { name, id: `${g.id}-${id(name)}` };
    sub.items = list.map((p) => {
      const photos = p.img.map((v, i) => {
        const src = photo(p.slug, i + 1), alt = v.alt ?? v, ratio = src.width / src.height;
        return { src, alt, ratio, room: Boolean(v.room) };
      });
      const act = raw.findIndex((r) => moves[r.id].includes(p.slug)) + 1; // the movement this page shows, 0 for none
      const item = { ...p, photos, act, at: p.at ?? g.at, group, sub, href: `/products/${p.slug}/` };
      products.push(item); return item;
    });
    return sub;
  });
  group.items = group.subs.flatMap((s) => s.items);
  group.show = show.map((slug) => group.items.find((p) => p.slug === slug));
  return group;
});
export const find = (slug) => products.find((p) => p.slug === slug);
