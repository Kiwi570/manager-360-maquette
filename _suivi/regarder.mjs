// Captures de travail : node _suivi/regarder.mjs /chemin largeur hauteur [positions en écrans séparées par des virgules]
import { chromium } from '/usr/local/lib/node_modules_global/playwright/index.mjs';
const [,, chemin = '/', w = '1440', h = '900', pos = '0'] = process.argv;
const b = await chromium.launch();
const mobile = +w < 760;
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
const erreurs = [];
p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.type() + ': ' + m.text()); });
p.on('pageerror', (e) => erreurs.push('page: ' + e.message));
await p.goto('http://localhost:4360' + chemin, { waitUntil: 'load' });
await p.waitForTimeout(3300);
const H = await p.evaluate(() => document.documentElement.scrollHeight);
const nom = chemin.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'accueil';
// défilement complet pour déclencher les apparitions
for (let y = 0; y < H; y += +h * 0.6) { await p.mouse.wheel(0, +h * 0.6); await p.waitForTimeout(120); }
await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600);
let i = 0;
for (const e of pos.split(',').map(Number)) {
  await p.evaluate((y) => window.scrollTo(0, y), e * +h); await p.waitForTimeout(900);
  await p.screenshot({ path: `/tmp/cap-${nom}-${w}-${i++}.jpg`, type: 'jpeg', quality: 70 });
}
console.log('hauteur', H, 'écrans', (H / +h).toFixed(1), 'largeur doc', await p.evaluate(() => document.documentElement.scrollWidth));
console.log(erreurs.slice(0, 12).join('\n') || 'aucune erreur');
await b.close();
