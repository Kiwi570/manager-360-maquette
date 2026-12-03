// Visuels provisoires aux noms exacts du plan d'images, en attendant les images Grok.
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('/usr/local/lib/node_modules_global/sharp');
import { readFileSync, existsSync } from 'node:fs';
const plan = JSON.parse(readFileSync('plan-images.json', 'utf8'));
const svg = (w, h, graine) => {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><radialGradient id="g" cx="${30 + graine * 7 % 50}%" cy="45%" r="80%"><stop offset="0" stop-color="#0d4ea9"/><stop offset=".55" stop-color="#083272"/><stop offset="1" stop-color="#04112e"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>`;
  const n = 9 + graine % 5;
  for (let i = 0; i < n; i++) {
    const x = (i + .5) * w / n, hh = h * (.35 + ((i * 37 + graine * 11) % 40) / 100);
    s += `<rect x="${x - w / n * .32}" y="${h - hh}" width="${w / n * .64}" height="${hh}" fill="#0b2b63" stroke="#21c7ed" stroke-opacity=".25"/>`;
    for (let k = 1; k < 5; k++) s += `<line x1="${x - w / n * .32}" x2="${x + w / n * .32}" y1="${h - hh + k * hh / 5}" y2="${h - hh + k * hh / 5}" stroke="#21c7ed" stroke-opacity=".35" stroke-width="2"/>`;
  }
  s += `<circle cx="${w * .68}" cy="${h * .42}" r="${Math.min(w, h) * .18}" fill="none" stroke="#21c7ed" stroke-opacity=".5" stroke-width="6"/></svg>`;
  return Buffer.from(s);
};
let i = 0;
for (const e of plan) for (const src of [e.source, e.source_mobile].filter(Boolean)) {
  i++;
  const portrait = /mobile/.test(src);
  const [w, h] = portrait ? [784, 1168] : [1168, 784];
  if (existsSync(src) && !process.argv.includes('--forcer')) continue;
  await sharp(svg(w, h, i)).resize(portrait ? 1300 : 1600).jpeg({ quality: 82 }).toFile(src);
  console.log('provisoire', src);
}
