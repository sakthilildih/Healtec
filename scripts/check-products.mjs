// Checks the product list against the photo folder. Run with: npm run check
import { readdirSync } from 'node:fs';
import { moves } from '../src/data/moves.js';
const names = ['neuro', 'pain', 'cardio', 'occupational', 'fitness', 'specialised', 'assessment'], bad = [], seen = new Map(), used = new Set();
const files = new Set(readdirSync(new URL('../src/assets/products/', import.meta.url)).filter((f) => f.endsWith('.webp')));
const places = ['brain', 'throat', 'spine', 'heart', 'hand', 'thigh', 'cycle', 'whole', 'foot'];
let count = 0, photos = 0;
for (const n of names) {
  const { default: subs } = await import(`../src/data/products/${n}.js`);
  for (const [sub, list] of subs) for (const p of list) {
    count++; const say = (m) => bad.push(`${n} / ${p.slug}: ${m}`);
    if (seen.has(p.slug)) say(`same slug as in ${seen.get(p.slug)}`); seen.set(p.slug, n);
    for (const k of ['slug', 'name', 'kind', 'line', 'text']) if (!p[k]) say(`${k} is missing`);
    for (const k of ['good', 'spec', 'use', 'img']) if (!p[k]?.length) say(`${k} is missing`);
    if (p.at && !places.includes(p.at)) say(`unknown body part "${p.at}"`);
    if (p.line.length > 88) say(`line is long (${p.line.length})`);
    p.img.forEach((v, i) => { const f = `${p.slug}-${i + 1}.webp`; photos++; if (!files.has(f)) say(`photo ${f} is missing`); used.add(f); if (!(v.alt ?? v)) say(`photo ${i + 1} has no caption`); });
    const all = JSON.stringify(p);
    if (/₹|\bRs\b|lakh|crore|\bprice/i.test(all)) say('mentions a price');
    if (/\bcures?\b|\bcured\b|\bheals?\b|guarantee|clinically proven|painless|100% safe|\bsafest\b|world.?s (first|best)/i.test(all)) say('uses a word we avoid');
    if (/—|–/.test(all)) say('has a dash we avoid');
    if (!sub) say('no sub-category');
  }
}
for (const [group, list] of Object.entries(moves)) for (const slug of list) if (!seen.has(slug)) bad.push(`moves.js, ${group}: there is no product "${slug}"`);
for (const f of files) if (!used.has(f)) bad.push(`photo ${f} is not used by any product`);
console.log(`${count} products, ${photos} photos`); console.log(bad.length ? bad.join('\n') : 'Everything matches.'); process.exitCode = bad.length ? 1 : 0;
